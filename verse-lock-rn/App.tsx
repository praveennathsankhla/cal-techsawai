import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Animated,
  Share,
  Modal,
  Switch,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";
import * as Clipboard from "expo-clipboard";
import * as Haptics from "expo-haptics";
import { Ionicons } from "@expo/vector-icons";
import {
  MODES,
  randomVerse,
  versesForMode,
  RELIGION_COLORS,
  type Verse,
} from "./data/verses";

const { width } = Dimensions.get("window");

const GRADIENTS: Record<string, [string, string]> = {
  random: ["#667eea", "#764ba2"],
  geeta: ["#f7971e", "#ffd200"],
  ramayana: ["#11998e", "#38ef7d"],
  motivation: ["#fc4a1a", "#f7b733"],
  christian: ["#2193b0", "#6dd5ed"],
  other: ["#834d9b", "#d04ed6"],
};

export default function App() {
  const [mode, setMode] = useState("random");
  const [verse, setVerse] = useState<Verse>(() => randomVerse("random"));
  const [favorites, setFavorites] = useState<Verse[]>([]);
  const [showFavs, setShowFavs] = useState(false);
  const [dark, setDark] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [intervalSec, setIntervalSec] = useState(8);
  const [viewed, setViewed] = useState(1);

  const fade = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const animateIn = useCallback(() => {
    fade.setValue(0);
    scale.setValue(0.92);
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, friction: 6, useNativeDriver: true }),
    ]).start();
  }, [fade, scale]);

  const nextVerse = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const v = randomVerse(mode);
    setVerse(v);
    setViewed((n) => n + 1);
    animateIn();
  }, [mode, animateIn]);

  useEffect(() => {
    animateIn();
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const id = setInterval(() => {
      const v = randomVerse(mode);
      setVerse(v);
      setViewed((n) => n + 1);
      animateIn();
    }, intervalSec * 1000);
    return () => clearInterval(id);
  }, [autoPlay, intervalSec, mode, animateIn]);

  useEffect(() => {
    // reset verse when mode changes
    const v = randomVerse(mode);
    setVerse(v);
    animateIn();
  }, [mode]);

  const toggleFavorite = () => {
    Haptics.selectionAsync();
    setFavorites((prev) =>
      prev.find((f) => f.id === verse.id)
        ? prev.filter((f) => f.id !== verse.id)
        : [verse, ...prev]
    );
  };

  const isFav = favorites.some((f) => f.id === verse.id);

  const copyVerse = async () => {
    await Clipboard.setStringAsync(`${verse.text}\n— ${verse.source}`);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const shareVerse = async () => {
    try {
      await Share.share({ message: `"${verse.text}"\n— ${verse.source}` });
    } catch {}
  };

  const grad = GRADIENTS[mode] || GRADIENTS.random;
  const accent = RELIGION_COLORS[verse.religion] || "#fff";
  const bg = dark ? "#0f0f1a" : "#f5f6fa";
  const cardBg = dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.04)";
  const textColor = dark ? "#ffffff" : "#1a1a2e";
  const subColor = dark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)";

  return (
    <View style={[styles.root, { backgroundColor: bg }]}>
      <StatusBar style={dark ? "light" : "dark"} />
      <LinearGradient colors={grad} style={styles.header} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.appTitle}>VerseLock</Text>
            <Text style={styles.appSub}>Sacred words, every moment</Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity onPress={() => setDark((d) => !d)} style={styles.iconBtn}>
              <Ionicons name={dark ? "sunny" : "moon"} size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setShowFavs(true)} style={styles.iconBtn}>
              <Ionicons name="heart" size={20} color="#fff" />
              {favorites.length > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{favorites.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipsScroll} contentContainerStyle={{ paddingHorizontal: 16 }}>
          {MODES.map((m) => (
            <TouchableOpacity
              key={m.key}
              onPress={() => setMode(m.key)}
              style={[styles.chip, mode === m.key && styles.chipActive]}
            >
              <Ionicons name={m.icon as any} size={16} color={mode === m.key ? "#000" : "#fff"} />
              <Text style={[styles.chipText, mode === m.key && { color: "#000" }]}>{m.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View style={[styles.card, { backgroundColor: cardBg, opacity: fade, transform: [{ scale }] }]}>
          <View style={[styles.religionBadge, { backgroundColor: accent + "33", borderColor: accent }]}>
            <Text style={[styles.religionText, { color: accent }]}>{verse.religion}</Text>
          </View>

          <Text style={[styles.verseText, { color: textColor }]}>{verse.text}</Text>

          <View style={styles.divider} />
          <Text style={[styles.sourceText, { color: subColor }]}>{verse.source}</Text>

          <View style={styles.statsRow}>
            <Text style={[styles.stat, { color: subColor }]}>Viewed: {viewed}</Text>
            <Text style={[styles.stat, { color: subColor }]}>Mode: {MODES.find((m) => m.key === mode)?.label}</Text>
          </View>
        </Animated.View>

        <View style={styles.actions}>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: grad[0] }]} onPress={nextVerse}>
            <Ionicons name="refresh" size={20} color="#fff" />
            <Text style={styles.actionText}>Next Verse</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: cardBg }]} onPress={toggleFavorite}>
            <Ionicons name={isFav ? "heart" : "heart-outline"} size={20} color={isFav ? "#ff4d6d" : textColor} />
            <Text style={[styles.actionText, { color: textColor }]}>Favorite</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: cardBg }]} onPress={copyVerse}>
            <Ionicons name="copy-outline" size={20} color={textColor} />
            <Text style={[styles.actionText, { color: textColor }]}>Copy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: cardBg }]} onPress={shareVerse}>
            <Ionicons name="share-outline" size={20} color={textColor} />
            <Text style={[styles.actionText, { color: textColor }]}>Share</Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.settingsCard, { backgroundColor: cardBg }]}>
          <Text style={[styles.settingsTitle, { color: textColor }]}>Auto-play</Text>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: subColor }]}>Cycle verses automatically</Text>
            <Switch value={autoPlay} onValueChange={setAutoPlay} trackColor={{ true: grad[0] }} />
          </View>
          <View style={styles.settingRow}>
            <Text style={[styles.settingLabel, { color: subColor }]}>Interval: {intervalSec}s</Text>
            <View style={styles.intervalBtns}>
              {[5, 8, 12, 20].map((s) => (
                <TouchableOpacity
                  key={s}
                  onPress={() => setIntervalSec(s)}
                  style={[styles.intervalBtn, intervalSec === s && { backgroundColor: grad[0] }]}
                >
                  <Text style={{ color: intervalSec === s ? "#fff" : subColor, fontSize: 12 }}>{s}s</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      <Modal visible={showFavs} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalCard, { backgroundColor: dark ? "#1a1a2e" : "#fff" }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: textColor }]}>Favorites ({favorites.length})</Text>
              <TouchableOpacity onPress={() => setShowFavs(false)}>
                <Ionicons name="close" size={24} color={textColor} />
              </TouchableOpacity>
            </View>
            <ScrollView>
              {favorites.length === 0 ? (
                <Text style={[styles.empty, { color: subColor }]}>No favorites yet. Tap the heart on a verse.</Text>
              ) : (
                favorites.map((f) => (
                  <View key={f.id} style={[styles.favItem, { borderColor: subColor + "33" }]}>
                    <Text style={[styles.favText, { color: textColor }]}>{f.text}</Text>
                    <Text style={[styles.favSource, { color: subColor }]}>{f.source}</Text>
                    <TouchableOpacity
                      onPress={() => setFavorites((p) => p.filter((x) => x.id !== f.id))}
                      style={{ alignSelf: "flex-end", marginTop: 6 }}
                    >
                      <Ionicons name="trash-outline" size={16} color="#ff4d6d" />
                    </TouchableOpacity>
                  </View>
                ))
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingTop: 50, paddingBottom: 12 },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 20 },
  appTitle: { fontSize: 26, fontWeight: "800", color: "#fff" },
  appSub: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 2 },
  headerActions: { flexDirection: "row", gap: 8 },
  iconBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  badge: { position: "absolute", top: -4, right: -4, backgroundColor: "#ff4d6d", borderRadius: 10, minWidth: 18, height: 18, alignItems: "center", justifyContent: "center" },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },
  chipsScroll: { marginTop: 14 },
  chip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.18)", marginRight: 8 },
  chipActive: { backgroundColor: "#fff" },
  chipText: { color: "#fff", fontWeight: "600", fontSize: 13 },
  content: { padding: 20 },
  card: { borderRadius: 24, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.15, shadowRadius: 16, elevation: 6 },
  religionBadge: { alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12, borderWidth: 1, marginBottom: 16 },
  religionText: { fontSize: 12, fontWeight: "700", letterSpacing: 0.5 },
  verseText: { fontSize: 20, lineHeight: 30, fontWeight: "500", fontStyle: "italic" },
  divider: { height: 1, backgroundColor: "rgba(128,128,128,0.2)", marginVertical: 16 },
  sourceText: { fontSize: 14, fontWeight: "600" },
  statsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  stat: { fontSize: 11 },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 20 },
  actionBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 14, flex: 1, minWidth: (width - 60) / 2, justifyContent: "center" },
  actionText: { fontWeight: "600", fontSize: 13 },
  settingsCard: { borderRadius: 20, padding: 20, marginTop: 20 },
  settingsTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  settingRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  settingLabel: { fontSize: 13, flex: 1 },
  intervalBtns: { flexDirection: "row", gap: 6 },
  intervalBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: "rgba(128,128,128,0.15)" },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalCard: { borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, maxHeight: "80%" },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: "700" },
  empty: { textAlign: "center", marginTop: 40, fontSize: 14 },
  favItem: { paddingVertical: 12, borderBottomWidth: 1 },
  favText: { fontSize: 15, lineHeight: 22, fontStyle: "italic" },
  favSource: { fontSize: 12, marginTop: 4, fontWeight: "600" },
});