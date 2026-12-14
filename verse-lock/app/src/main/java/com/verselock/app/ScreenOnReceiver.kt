package com.verselock.app

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class ScreenOnReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_SCREEN_ON) {
            if (!Prefs.isEnabled(context)) return
            val mode = Prefs.getMode(context)
            val verse = VerseRepository.random(mode)
            val i = Intent(context, VerseActivity::class.java).apply {
                putExtra("verse_text", verse.text)
                putExtra("verse_source", verse.source)
                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            }
            context.startActivity(i)
        }
    }
}