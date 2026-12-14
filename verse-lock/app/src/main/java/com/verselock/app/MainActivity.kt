package com.verselock.app

import android.content.Intent
import android.os.Bundle
import android.widget.ArrayAdapter
import android.widget.Button
import android.widget.Spinner
import android.widget.Switch
import android.widget.TextView
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    private lateinit var modeSpinner: Spinner
    private lateinit var verseText: TextView
    private lateinit var verseSource: TextView
    private var currentVerse: Verse? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        modeSpinner = findViewById(R.id.modeSpinner)
        verseText = findViewById(R.id.verseText)
        verseSource = findViewById(R.id.verseSource)

        val modes = VerseRepository.allModes()
        modeSpinner.adapter = ArrayAdapter(this, android.R.layout.simple_spinner_item, modes).apply {
            setDropDownViewResource(android.R.layout.simple_spinner_dropdown_item)
        }

        val savedMode = Prefs.getMode(this)
        val idx = modes.indexOf(savedMode).coerceAtLeast(0)
        modeSpinner.setSelection(idx)

        showVerse()

        findViewById<Button>(R.id.nextBtn).setOnClickListener { showVerse() }

        findViewById<Button>(R.id.previewBtn).setOnClickListener {
            val v = currentVerse ?: VerseRepository.random(Prefs.getMode(this))
            val i = Intent(this, VerseActivity::class.java).apply {
                putExtra("verse_text", v.text)
                putExtra("verse_source", v.source)
            }
            startActivity(i)
        }

        val enableSwitch = findViewById<Switch>(R.id.enableSwitch)
        enableSwitch.isChecked = Prefs.isEnabled(this)
        enableSwitch.setOnCheckedChangeListener { _, checked ->
            Prefs.setEnabled(this, checked)
            if (checked) LockScreenService.start(this) else LockScreenService.stop(this)
        }

        modeSpinner.setOnItemSelectedListener(object : android.widget.AdapterView.OnItemSelectedListener {
            override fun onItemSelected(parent: android.widget.AdapterView<*>?, view: android.view.View?, position: Int, id: Long) {
                val mode = modes[position]
                Prefs.setMode(this@MainActivity, mode)
                showVerse()
            }
            override fun onNothingSelected(parent: android.widget.AdapterView<*>?) {}
        })
    }

    private fun showVerse() {
        val mode = Prefs.getMode(this)
        val v = VerseRepository.random(mode)
        currentVerse = v
        verseText.text = v.text
        verseSource.text = v.source
    }
}