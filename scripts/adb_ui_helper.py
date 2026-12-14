#!/usr/bin/env python3
"""A tiny, dependency-free UIAutomator-style helper built on plain ADB.

Works with `adb shell uiautomator dump` + `adb shell input`, so no
`uiautomator2`, no app install, and no Python packages are required.

Example:
    from adb_ui_helper import AdbUI

    ui = AdbUI()                       # auto-detects the single device
    ui.wait(text="Settings", timeout=5).click()
    ui.input_text("hello world")
    ui.press("enter")
    ui.screenshot("/tmp/screen.png")
"""

from __future__ import annotations

import re
import subprocess
import time
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from typing import Iterable


_BOUNDS_RE = re.compile(r"\[(\d+),(\d+)\]\[(\d+),(\d+)\]")


@dataclass(frozen=True)
class UiNode:
    """One node from the accessibility hierarchy."""

    raw: dict[str, str]
    index: int = 0

    @property
    def text(self) -> str:
        return self.raw.get("text", "")

    @property
    def resource_id(self) -> str:
        return self.raw.get("resource-id", "")

    @property
    def content_desc(self) -> str:
        return self.raw.get("content-desc", "")

    @property
    def class_name(self) -> str:
        return self.raw.get("class", "")

    @property
    def package(self) -> str:
        return self.raw.get("package", "")

    @property
    def clickable(self) -> bool:
        return self.raw.get("clickable") == "true"

    @property
    def enabled(self) -> bool:
        return self.raw.get("enabled") == "true"

    @property
    def bounds(self) -> tuple[int, int, int, int] | None:
        m = _BOUNDS_RE.match(self.raw.get("bounds", ""))
        if not m:
            return None
        return tuple(int(x) for x in m.groups())  # type: ignore[return-value]

    @property
    def center(self) -> tuple[int, int] | None:
        b = self.bounds
        if not b:
            return None
        return ((b[0] + b[2]) // 2, (b[1] + b[3]) // 2)

    def __str__(self) -> str:
        label = self.text or self.content_desc or self.resource_id or self.class_name
        return f"<UiNode {label!r} clickable={self.clickable} bounds={self.bounds}>"

    def short(self) -> str:
        return (
            f"text={self.text!r} desc={self.content_desc!r} "
            f"id={self.resource_id!r} cls={self.class_name!r} "
            f"clickable={self.clickable} bounds={self.bounds}"
        )


class UiElement:
    """A node bound to an AdbUI instance so you can act on it directly."""

    def __init__(self, ui: "AdbUI", node: UiNode):
        self.ui = ui
        self.node = node

    def __getattr__(self, name: str):
        return getattr(self.node, name)

    def __str__(self) -> str:
        return str(self.node)

    def click(self) -> "UiElement":
        self.ui.click_node(self.node)
        return self

    def long_click(self, duration_ms: int = 800) -> "UiElement":
        self.ui.long_click_node(self.node, duration_ms)
        return self

    def swipe_to(self, target: UiNode | "UiElement", duration_ms: int = 400) -> "UiElement":
        node = target.node if isinstance(target, UiElement) else target
        self.ui.swipe_nodes(self.node, node, duration_ms)
        return self


class AdbUI:
    """UI automation over ADB. Uses the first device unless `serial` is given."""

    def __init__(self, serial: str | None = None, adb: str = "adb"):
        self.adb_bin = adb
        self.serial = serial
        if serial is None:
            devices = self.devices()
            if len(devices) != 1:
                raise RuntimeError(
                    f"Expected exactly one device, found {devices}. Pass serial=..."
                )
            self.serial = devices[0]

    # ------------------------------------------------------------------ adb plumbing
    def devices(self) -> list[str]:
        out = subprocess.run(
            [self.adb_bin, "devices"], capture_output=True, text=True, check=True
        ).stdout
        return [
            line.split("\t")[0]
            for line in out.splitlines()[1:]
            if "\tdevice" in line
        ]

    def _run(self, *args: str, check: bool = True, timeout: int = 30) -> subprocess.CompletedProcess[str]:
        cmd = [self.adb_bin, "-s", self.serial, *args]
        return subprocess.run(cmd, capture_output=True, text=True, check=check, timeout=timeout)

    def shell(self, command: str, check: bool = True) -> str:
        return self._run("shell", command, check=check).stdout.strip()

    # ------------------------------------------------------------------- hierarchy
    def dump_xml(self, remote_path: str = "/sdcard/window.xml", retries: int = 3) -> str:
        """Dump the current window hierarchy and return the XML as a string."""
        last = ""
        for attempt in range(retries):
            res = self._run("shell", f"uiautomator dump {remote_path}", check=False)
            last = (res.stdout + res.stderr).strip()
            if "ERROR" not in last and "UI hierchary" in last:
                break
            time.sleep(0.4 * (attempt + 1))
        else:
            raise RuntimeError(f"uiautomator dump failed: {last}")
        return self.shell(f"cat {remote_path}")

    def nodes(self, remote_path: str = "/sdcard/window.xml") -> list[UiNode]:
        root = ET.fromstring(self.dump_xml(remote_path))
        result: list[UiNode] = []
        for elem in root.iter("node"):
            result.append(UiNode(raw=dict(elem.attrib), index=len(result)))
        return result

    def tree(self, limit: int = 80, remote_path: str = "/sdcard/window.xml") -> str:
        """Human-readable listing of visible-ish nodes, handy for exploring a screen."""
        lines = []
        for node in self.nodes(remote_path)[:limit]:
            if node.bounds is None:
                continue
            lines.append(node.short())
        return "\n".join(lines)

    # ---------------------------------------------------------------------- queries
    def find(
        self,
        *,
        text: str | None = None,
        content_desc: str | None = None,
        resource_id: str | None = None,
        class_name: str | None = None,
        package: str | None = None,
        clickable: bool | None = None,
        exact: bool = True,
        remote_path: str = "/sdcard/window.xml",
    ) -> UiElement | None:
        """Return the first matching node, or None. Text matches are case-insensitive."""
        def match(node: UiNode) -> bool:
            def eq(actual: str, expected: str) -> bool:
                a, e = actual.lower(), expected.lower()
                return a == e if exact else e in a

            if text is not None and not eq(node.text, text):
                return False
            if content_desc is not None and not eq(node.content_desc, content_desc):
                return False
            if resource_id is not None and not eq(node.resource_id, resource_id):
                return False
            if class_name is not None and not eq(node.class_name, class_name):
                return False
            if package is not None and not eq(node.package, package):
                return False
            if clickable is not None and node.clickable != clickable:
                return False
            return True

        for node in self.nodes(remote_path):
            if match(node):
                return UiElement(self, node)
        return None

    def find_all(self, **kwargs) -> list[UiElement]:
        """Same filters as find(), but returns every match."""
        # Reuse find's matching logic by walking nodes and calling find per-node is
        # wasteful, so replicate the small filter set here.
        exact = kwargs.pop("exact", True)
        remote_path = kwargs.pop("remote_path", "/sdcard/window.xml")
        results: list[UiElement] = []
        for node in self.nodes(remote_path):
            ok = True
            for key, expected in kwargs.items():
                actual = getattr(node, {"class_name": "class_name"}.get(key, key), "")
                if isinstance(expected, bool):
                    if bool(actual) != expected:
                        ok = False
                else:
                    a, e = str(actual).lower(), str(expected).lower()
                    if (a == e if exact else e in a) is False:
                        ok = False
                if not ok:
                    break
            if ok:
                results.append(UiElement(self, node))
        return results

    def wait(self, timeout: float = 10.0, interval: float = 0.3, **kwargs) -> UiElement:
        """Poll until find(**kwargs) succeeds, then return the element."""
        deadline = time.monotonic() + timeout
        last: UiElement | None = None
        while time.monotonic() < deadline:
            last = self.find(**kwargs)
            if last is not None:
                return last
            time.sleep(interval)
        raise TimeoutError(f"Timed out waiting for {kwargs}; last match: {last}")

    def wait_gone(self, timeout: float = 10.0, interval: float = 0.3, **kwargs) -> None:
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            if self.find(**kwargs) is None:
                return
            time.sleep(interval)
        raise TimeoutError(f"Timed out waiting for {kwargs} to disappear")

    # --------------------------------------------------------------------- actions
    def click(self, x: int, y: int) -> None:
        self.shell(f"input tap {x} {y}")

    def click_node(self, node: UiNode | UiElement) -> None:
        target = node.node if isinstance(node, UiElement) else node
        center = target.center
        if center is None:
            raise ValueError(f"Node has no usable bounds: {target}")
        self.click(*center)

    def long_click(self, x: int, y: int, duration_ms: int = 800) -> None:
        self.shell(f"input swipe {x} {y} {x} {y} {duration_ms}")

    def long_click_node(self, node: UiNode | UiElement, duration_ms: int = 800) -> None:
        target = node.node if isinstance(node, UiElement) else node
        center = target.center
        if center is None:
            raise ValueError(f"Node has no usable bounds: {target}")
        self.long_click(*center, duration_ms)

    def swipe(
        self,
        x1: int, y1: int, x2: int, y2: int,
        duration_ms: int = 400,
    ) -> None:
        self.shell(f"input swipe {x1} {y1} {x2} {y2} {duration_ms}")

    def swipe_nodes(
        self,
        source: UiNode | UiElement,
        target: UiNode | UiElement,
        duration_ms: int = 400,
    ) -> None:
        a = source.node if isinstance(source, UiElement) else source
        b = target.node if isinstance(target, UiElement) else target
        if a.center is None or b.center is None:
            raise ValueError("Both nodes need valid bounds to swipe")
        self.swipe(*a.center, *b.center, duration_ms)

    def set_text(self, target: UiNode | UiElement, text: str, clear: bool = True) -> None:
        """uiautomator2-style set_text: focus a field, clear it, then type."""
        node = target.node if isinstance(target, UiElement) else target
        center = node.center
        if center is None:
            raise ValueError(f"Node has no usable bounds: {node}")
        self.click(*center)
        if clear:
            keys = ["KEYCODE_MOVE_END"] + ["KEYCODE_DEL"] * 80
            self.shell("input keyevent " + " ".join(keys))
        self.input_text(text)

    def input_text(self, text: str) -> None:
        """Type ASCII text. Spaces are handled; unicode needs clipboard paste."""
        escaped = (
            text.replace("%", "%%")
            .replace(" ", "%s")
            .replace("&", "\\&")
            .replace("(", "\\(")
            .replace(")", "\\)")
            .replace("<", "\\<")
            .replace(">", "\\>")
        )
        self.shell(f"input text {escaped}")

    def press(self, key: str) -> None:
        """e.g. 'home', 'back', 'enter', 'power', 'recent'."""
        alias = {"recent": "recentapps", "recents": "recentapps"}
        self.shell(f"input keyevent KEYCODE_{alias.get(key, key).upper()}")

    def start_app(self, package: str, activity: str | None = None) -> None:
        if activity is None:
            # Resolve the launcher activity ourselves; `monkey` is unreliable on
            # some Waydroid/AOSP builds.
            resolved = self.shell(f"cmd package resolve-activity --brief {package}")
            lines = [ln for ln in resolved.splitlines() if "/" in ln]
            if not lines:
                raise RuntimeError(f"Could not resolve a launcher activity for {package}")
            target = lines[-1].strip()
        else:
            target = f"{package}/{activity}"
        self.shell(f"am start -n {target}")

    def stop_app(self, package: str) -> None:
        self.shell(f"am force-stop {package}")

    def screenshot(self, path: str) -> str:
        remote = "/sdcard/adb_ui_screenshot.png"
        self.shell(f"screencap -p {remote}")
        self._run("pull", remote, path)
        self.shell(f"rm -f {remote}")
        return path

    def screen_size(self) -> tuple[int, int]:
        out = self.shell("wm size")
        m = re.search(r"(\d+)x(\d+)", out)
        if not m:
            raise RuntimeError(f"Could not parse screen size: {out!r}")
        return int(m.group(1)), int(m.group(2))

    def current_activity(self) -> str:
        out = self.shell("dumpsys activity activities", check=False)
        for line in out.splitlines():
            if "ResumedActivity:" in line or "topResumedActivity=" in line:
                m = re.search(r"(?:com\.|[a-zA-Z0-9_]+(?:\.[a-zA-Z0-9_]+)+)/[^\s}]+", line)
                if m:
                    return m.group(0)
        return ""

    def current_package(self) -> str:
        return self.current_activity().split("/")[0]

    def sleep(self, seconds: float) -> "AdbUI":
        time.sleep(seconds)
        return self


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description="Inspect the connected Android device's UI")
    parser.add_argument("-s", "--serial")
    parser.add_argument("--tree", action="store_true", help="print UI hierarchy")
    parser.add_argument("--screenshot", metavar="PATH", help="save a screenshot")
    parser.add_argument("--size", action="store_true", help="print screen size")
    args = parser.parse_args()

    ui = AdbUI(serial=args.serial)
    if args.size:
        print("size:", ui.screen_size())
    if args.tree:
        print(ui.tree())
    if args.screenshot:
        print("saved:", ui.screenshot(args.screenshot))
    if not (args.size or args.tree or args.screenshot):
        print("device:", ui.serial)
        print("activity:", ui.current_activity())
        print("size:", ui.screen_size())
        print("\nUI tree:\n" + ui.tree())
