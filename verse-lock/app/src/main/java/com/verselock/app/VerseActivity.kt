package com.verselock.app

import android.os.Build
import android.os.Bundle
import android.view.WindowManager
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class VerseActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
            setShowWhenLocked(true)
            setTurnScreenOn(true)
        } else {
            window.addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or
                    WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON or
                    WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
            )
        }
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)

        setContentView(R.layout.activity_verse)

        val text = intent.getStringExtra("verse_text") ?: VerseRepository.random(Prefs.getMode(this)).text
        val source = intent.getStringExtra("verse_source") ?: ""

        findViewById<TextView>(R.id.verseText).text = text
        findViewById<TextView>(R.id.verseSource).text = source

        findViewById<TextView>(R.id.closeBtn).setOnClickListener { finish() }
    }
}