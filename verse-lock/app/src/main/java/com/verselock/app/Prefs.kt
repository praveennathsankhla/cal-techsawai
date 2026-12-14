package com.verselock.app

import android.content.Context
import android.content.SharedPreferences

object Prefs {
    private const val NAME = "verselock_prefs"
    const val KEY_MODE = "mode"
    const val KEY_ENABLED = "lock_enabled"

    private fun sp(ctx: Context): SharedPreferences =
        ctx.getSharedPreferences(NAME, Context.MODE_PRIVATE)

    fun getMode(ctx: Context): String =
        sp(ctx).getString(KEY_MODE, "random") ?: "random"

    fun setMode(ctx: Context, mode: String) {
        sp(ctx).edit().putString(KEY_MODE, mode).apply()
    }

    fun isEnabled(ctx: Context): Boolean =
        sp(ctx).getBoolean(KEY_ENABLED, false)

    fun setEnabled(ctx: Context, enabled: Boolean) {
        sp(ctx).edit().putBoolean(KEY_ENABLED, enabled).apply()
    }
}