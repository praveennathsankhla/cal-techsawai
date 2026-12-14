package com.verselock.app

object VerseRepository {

    private val geeta = listOf(
        Verse("g1", "You have the right to perform your prescribed duty, but you are not entitled to the fruits of action.", "Bhagavad Gita 2.47", "Hindu", "geeta"),
        Verse("g2", "For the soul there is neither birth nor death at any time. It has not come into being, does not come into being, and will not come into being.", "Bhagavad Gita 2.20", "Hindu", "geeta"),
        Verse("g3", "Whenever there is a decline in righteousness and an increase in unrighteousness, O Arjuna, at that time I manifest myself on earth.", "Bhagavad Gita 4.7", "Hindu", "geeta"),
        Verse("g4", "The soul is neither born, and nor does it die.", "Bhagavad Gita 2.20", "Hindu", "geeta"),
        Verse("g5", "Set thy heart upon thy work, but never on its reward.", "Bhagavad Gita 2.47", "Hindu", "geeta")
    )

    private val ramayana = listOf(
        Verse("r1", "A person should not abandon dharma even in the face of death.", "Ramayana", "Hindu", "ramayana"),
        Verse("r2", "Truth and righteousness are the highest virtues.", "Ramayana", "Hindu", "ramayana"),
        Verse("r3", "Service to others is the highest form of worship.", "Ramayana", "Hindu", "ramayana"),
        Verse("r4", "Forgiveness is the ornament of the strong.", "Ramayana", "Hindu", "ramayana")
    )

    private val christian = listOf(
        Verse("c1", "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", "John 3:16", "Christian", "christian"),
        Verse("c2", "The Lord is my shepherd; I shall not want.", "Psalm 23:1", "Christian", "christian"),
        Verse("c3", "I can do all things through Christ who strengthens me.", "Philippians 4:13", "Christian", "christian"),
        Verse("c4", "Love your neighbor as yourself.", "Matthew 22:39", "Christian", "christian"),
        Verse("c5", "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", "Joshua 1:9", "Christian", "christian")
    )

    private val other = listOf(
        Verse("o1", "Indeed, with hardship comes ease.", "Quran 94:6", "Islam", "other"),
        Verse("o2", "There is no god but God, and Muhammad is His messenger.", "Shahada", "Islam", "other"),
        Verse("o3", "Truth is high, but higher still is truthful living.", "Guru Granth Sahib", "Sikh", "other"),
        Verse("o4", "Peace comes from within. Do not seek it without.", "Buddha", "Buddhist", "other"),
        Verse("o5", "Hatred does not cease by hatred, but only by love; this is the eternal rule.", "Dhammapada", "Buddhist", "other")
    )

    private val motivation = listOf(
        Verse("m1", "Arise, awake, and stop not till the goal is reached.", "Swami Vivekananda", "Motivation", "motivation"),
        Verse("m2", "The best way to find yourself is to lose yourself in the service of others.", "Mahatma Gandhi", "Motivation", "motivation"),
        Verse("m3", "You must be the change you wish to see in the world.", "Mahatma Gandhi", "Motivation", "motivation"),
        Verse("m4", "Faith is taking the first step even when you don't see the whole staircase.", "Martin Luther King Jr.", "Motivation", "motivation")
    )

    private val all: List<Verse> = geeta + ramayana + christian + other + motivation

    fun forMode(mode: String): List<Verse> = when (mode.lowercase()) {
        "geeta" -> geeta
        "ramayana" -> ramayana
        "motivation" -> motivation
        "christian" -> christian
        "other" -> other
        "random" -> all
        else -> all
    }

    fun random(mode: String): Verse {
        val list = forMode(mode)
        return list.random()
    }

    fun allModes(): List<String> = listOf("random", "geeta", "ramayana", "motivation", "christian", "other")
}