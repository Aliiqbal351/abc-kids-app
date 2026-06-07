package com.example.abckids.screens

import android.speech.tts.TextToSpeech
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.example.abckids.data.AlphabetData
import com.example.abckids.data.LetterItem
import java.util.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun PracticeScreen(navController: NavController) {
    val context = LocalContext.current
    var tts by remember { mutableStateOf<TextToSpeech?>(null) }
    var isTtsReady by remember { mutableStateOf(false) }

    DisposableEffect(key1 = context) {
        val ttsInstance = TextToSpeech(context) { status ->
            if (status == TextToSpeech.SUCCESS) {
                isTtsReady = true
            }
        }
        ttsInstance.language = Locale.US
        tts = ttsInstance
        onDispose {
            ttsInstance.stop()
            ttsInstance.shutdown()
        }
    }

    fun speak(text: String) {
        if (isTtsReady) {
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "practice_speech")
        }
    }

    // Practice game structures
    var currentTarget by remember { mutableStateOf<LetterItem?>(null) }
    var options by remember { mutableStateOf<List<LetterItem>>(emptyList()) }
    var clickedOption by remember { mutableStateOf<LetterItem?>(null) }
    var showCheerFeedback by remember { mutableStateOf(false) }
    var isCorrect by remember { mutableStateOf(false) }

    fun generateNewQuestion() {
        val list = AlphabetData.list
        val target = list.random()
        val distractors = list.filter { it.letter != target.letter }.shuffled().take(3)
        val combined = (distractors + target).shuffled()

        currentTarget = target
        options = combined
        clickedOption = null
        showCheerFeedback = false
        isCorrect = false

        speak("Can you find... the letter... ${target.letter}?")
    }

    LaunchedEffect(key1 = isTtsReady) {
        if (isTtsReady) {
            generateNewQuestion()
        }
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Letter Practice", fontWeight = FontWeight.Bold) },
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(imageVector = Icons.Default.ArrowBack, contentDescription = "Back")
                    }
                },
                actions = {
                    IconButton(onClick = { generateNewQuestion() }) {
                        Icon(imageVector = Icons.Default.Refresh, contentDescription = "Refresh")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = Color(0xFFF3F4F6))
            )
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color(0xFFFEFDFB))
                .padding(innerPadding)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                // Topic card
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(bottom = 16.dp),
                    shape = RoundedCornerShape(24.dp),
                    colors = CardDefaults.cardColors(containerColor = Color(0xFFFEF3C7))
                ) {
                    Column(
                        modifier = Modifier.padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Text(
                            text = "Find the Big Letter!",
                            fontSize = 24.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFFB45309)
                        )
                        Spacer(modifier = Modifier.height(12.dp))
                        
                        currentTarget?.let { target ->
                            Text(
                                text = "TAP:  ${target.letter}",
                                fontSize = 56.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = target.color
                            )
                        }
                    }
                }

                // Cheer Feedback banner
                Box(
                    modifier = Modifier
                        .height(80.dp)
                        .fillMaxWidth(),
                    contentAlignment = Alignment.Center
                ) {
                    if (showCheerFeedback) {
                        val cardBg = if (isCorrect) Color(0xFFD1FAE5) else Color(0xFFFEE2E2)
                        val textColor = if (isCorrect) Color(0xFF065F46) else Color(0xFF991B1B)
                        val scaleLabel = if (isCorrect) "🌟 Great job!" else "❌ Try again!"

                        Surface(
                            color = cardBg,
                            shape = RoundedCornerShape(16.dp),
                            modifier = Modifier
                        ) {
                            Text(
                                text = scaleLabel,
                                fontSize = 28.sp,
                                fontWeight = FontWeight.ExtraBold,
                                color = textColor,
                                modifier = Modifier.padding(horizontal = 32.dp, vertical = 12.dp)
                            )
                        }
                    }
                }

                // Distractors options grid
                Column(
                    modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(16.dp)
                ) {
                    val groupedOptions = options.chunked(2)
                    for (row in groupedOptions) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(16.dp)
                        ) {
                            for (option in row) {
                                Card(
                                    modifier = Modifier
                                        .weight(1f)
                                        .aspectRatio(1.2f)
                                        .clickable {
                                            clickedOption = option
                                            showCheerFeedback = true
                                            if (option.letter == currentTarget?.letter) {
                                                isCorrect = true
                                                speak("Great job! That is ${option.letter}")
                                            } else {
                                                isCorrect = false
                                                speak("Oops! Try again!")
                                            }
                                        },
                                    shape = RoundedCornerShape(24.dp),
                                    colors = CardDefaults.cardColors(
                                        containerColor = if (clickedOption == option) {
                                            if (option.letter == currentTarget?.letter) Color(0xFF10B981) else Color(0xFFEF4444)
                                        } else {
                                            option.color.copy(alpha = 0.15f)
                                        }
                                    )
                                ) {
                                    Box(
                                        modifier = Modifier.fillMaxSize(),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            text = option.letter,
                                            fontSize = 44.sp,
                                            fontWeight = FontWeight.ExtraBold,
                                            color = if (clickedOption == option) Color.White else option.color
                                        )
                                    }
                                }
                            }
                        }
                    }
                }

                // Action Bar
                Button(
                    onClick = { generateNewQuestion() },
                    shape = RoundedCornerShape(20.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF3B82F6)),
                    modifier = Modifier.fillMaxWidth().height(56.dp)
                ) {
                    Text("Next Letter ➔", fontSize = 18.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}
