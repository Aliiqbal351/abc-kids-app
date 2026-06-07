package com.example.abckids.data

import androidx.compose.ui.graphics.Color

data class LetterItem(
    val letter: String,
    val lowercase: String,
    val word: String,
    val description: String,
    val color: Color,
    val phoneticText: String
)

object AlphabetData {
    val list = listOf(
        LetterItem("A", "a", "Apple", "A sweet and crunchy red fruit.", Color(0xFFFF4D4D), "A for Apple"),
        LetterItem("B", "b", "Ball", "A round active bouncy toy.", Color(0xFF3B82F6), "B for Ball"),
        LetterItem("C", "c", "Cat", "A cute furry meow meow pet.", Color(0xFFFBBF24), "C for Cat"),
        LetterItem("D", "d", "Dog", "A happy woof woof pet puppy.", Color(0xFF10B981), "D for Dog"),
        LetterItem("E", "e", "Elephant", "A friendly massive grey trunk giant.", Color(0xFF8B5CF6), "E for Elephant"),
        LetterItem("F", "f", "Fish", "A colorful swimmer blowing bubbles.", Color(0xFF06B6D4), "F for Fish"),
        LetterItem("G", "g", "Grapes", "A sweet bunch of purple juice balls.", Color(0xFFA855F7), "G for Grapes"),
        LetterItem("H", "h", "House", "A cozy warm family home.", Color(0xFFF43F5E), "H for House"),
        LetterItem("I", "i", "Ice Cream", "A sweet cool cherry-topped treat.", Color(0xFFEC4899), "I for Ice Cream"),
        LetterItem("J", "j", "Juice", "A yummy sweet orange juice cup.", Color(0xFFF97316), "J for Juice"),
        LetterItem("K", "k", "Kite", "A wind dancing diamond shape.", Color(0xFF14B8A6), "K for Kite"),
        LetterItem("L", "l", "Lion", "A jungle king with a fluffy mane.", Color(0xFFD97706), "L for Lion"),
        LetterItem("M", "m", "Mango", "A golden summer sweet mango.", Color(0xFFEAB308), "M for Mango"),
        LetterItem("N", "n", "Nest", "A warm home with tiny blue eggs.", Color(0xFF854D0E), "N for Nest"),
        LetterItem("O", "o", "Orange", "A juicy citrus dynamic ring fruit.", Color(0xFFEA580C), "O for Orange"),
        LetterItem("P", "p", "Parrot", "A talkative green tropical flyer.", Color(0xFF22C55E), "P for Parrot"),
        LetterItem("Q", "q", "Queen", "Wearer of a majestic crown.", Color(0xFF6366F1), "Q for Queen"),
        LetterItem("R", "r", "Rabbit", "A carrot hopper with floppy pink ears.", Color(0xFF94A3B8), "R for Rabbit"),
        LetterItem("S", "s", "Sun", "A hot day-starter smile star.", Color(0xFFEAB308), "S for Sun"),
        LetterItem("T", "t", "Tiger", "A fast strong active striped cat.", Color(0xFFF97316), "T for Tiger"),
        LetterItem("U", "u", "Umbrella", "A dome that stops rain drops.", Color(0xFF06B6D4), "U for Umbrella"),
        LetterItem("V", "v", "Van", "A family carrier on black wheels.", Color(0xFF3B82F6), "V for Van"),
        LetterItem("W", "w", "Watch", "Hands that spin counting time.", Color(0xFFEC4899), "W for Watch"),
        LetterItem("X", "x", "Xylophone", "Colorful music bars you tap.", Color(0xFF84CC16), "X for Xylophone"),
        LetterItem("Y", "y", "Yo-Yo", "Spins down and up on a string.", Color(0xFFEF4444), "Y for Yo-Yo"),
        LetterItem("Z", "z", "Zebra", "A friendly horse with stripe lines.", Color(0xFF1F2937), "Z for Zebra")
    )
}
