package com.example.abckids.screens

import android.speech.tts.TextToSpeech
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowBack
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.example.abckids.components.AlphabetIllustration
import com.example.abckids.data.AlphabetData
import com.example.abckids.data.LetterItem
import java.util.*

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun QuizScreen(navController: NavController) {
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
            tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "quiz_speech")
        }
    }

    // Quiz State
    var questionNumber by remember { mutableStateOf(1) }
    val totalQuestions = 5
    var currentTarget by remember { mutableStateOf<LetterItem?>(null) }
    var options by remember { mutableStateOf<List<LetterItem>>(emptyList()) }
    var score by remember { mutableStateOf(0) }
    var answered by remember { mutableStateOf(false) }
    var selectedOption by remember { mutableStateOf<LetterItem?>(null) }
    var isQuizFinished by remember { mutableStateOf(false) }

    fun generateQuestion() {
        val list = AlphabetData.list
        val target = list.random()
        val distractors = list.filter { it.letter != target.letter }.shuffled().take(3)
        val combined = (distractors + target).shuffled()

        currentTarget = target
        options = combined
        answered = false
        selectedOption = null

        speak("What is the first letter for ${target.word}?")
    }

    LaunchedEffect(key1 = isTtsReady) {
        if (isTtsReady) {
            generateQuestion()
        }
    }

    fun onOptionSelected(option: LetterItem) {
        if (answered) return
        selectedOption = option
        answered = true
        if (option.letter == currentTarget?.letter) {
            score++
            speak("Correct! ${option.letter} is for ${currentTarget?.word}")
        } else {
            speak("Oops! ${currentTarget?.letter} is for ${currentTarget?.word}")
        }
    }

    fun handleNext() {
        if (questionNumber < totalQuestions) {
            questionNumber++
            generateQuestion()
        } else {
            isQuizFinished = true
            speak("Quiz finished! You scored $score out of $totalQuestions stars!")
        }
    }

    fun restartQuiz() {
        score = 0
        questionNumber = 1
        isQuizFinished = false
        generateQuestion()
    }

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("ABC Kids Quiz", fontWeight = FontWeight.Bold) },
                navigationIcon = {
                    IconButton(onClick = { navController.popBackStack() }) {
                        Icon(imageVector = Icons.Default.ArrowBack, contentDescription = "Back")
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
            if (!isQuizFinished) {
                Column(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.SpaceBetween
                ) {
                    // Header progress indicators
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Question $questionNumber of $totalQuestions",
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold,
                            color = Color.Gray
                        )
                        Surface(
                            color = Color(0xFFFFD700).copy(alpha = 0.2f),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Icon(
                                    imageVector = Icons.Default.Star,
                                    contentDescription = "Score",
                                    tint = Color(0xFFFBBF24),
                                    modifier = Modifier.size(20.dp)
                                )
                                Spacer(modifier = Modifier.width(4.dp))
                                Text(
                                    text = "$score",
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFFB45309)
                                )
                            }
                        }
                    }

                    // Main Illustration Card
                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .weight(1f)
                            .padding(vertical = 16.dp),
                        shape = RoundedCornerShape(32.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
                    ) {
                        Column(
                            modifier = Modifier.fillMaxSize().padding(16.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.Center
                        ) {
                            Text(
                                text = "What starts with...",
                                fontSize = 18.sp,
                                fontWeight = FontWeight.SemiBold,
                                color = Color.Gray
                            )

                            currentTarget?.let { target ->
                                Spacer(modifier = Modifier.height(16.dp))
                                Box(
                                    modifier = Modifier
                                        .size(130.dp)
                                        .clip(CircleShape)
                                        .background(target.color.copy(alpha = 0.1f))
                                        .padding(16.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    AlphabetIllustration(
                                        letter = target.letter,
                                        modifier = Modifier.fillMaxSize()
                                    )
                                }
                                Spacer(modifier = Modifier.height(16.dp))
                                Text(
                                    text = target.word,
                                    fontSize = 36.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF1F2937)
                                )
                            }
                        }
                    }

                    // Choices buttons
                    Column(
                        modifier = Modifier.fillMaxWidth().padding(bottom = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        options.chunked(2).forEach { row ->
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(12.dp)
                            ) {
                                row.forEach { option ->
                                    val isCurrentOptionSelected = selectedOption == option
                                    val isCorrectOption = option.letter == currentTarget?.letter
                                    
                                    val buttonBg = if (answered) {
                                        if (isCorrectOption) Color(0xFF10B981) // Green
                                        else if (isCurrentOptionSelected) Color(0xFFEF4444) // Red
                                        else option.color.copy(alpha = 0.1f)
                                    } else {
                                        option.color.copy(alpha = 0.15f)
                                    }

                                    val buttonTextColor = if (answered && (isCorrectOption || isCurrentOptionSelected)) {
                                        Color.White
                                    } else {
                                        option.color
                                    }

                                    Card(
                                        shape = RoundedCornerShape(20.dp),
                                        colors = CardDefaults.cardColors(containerColor = buttonBg),
                                        modifier = Modifier
                                            .weight(1f)
                                            .height(64.dp)
                                            .clickable { onOptionSelected(option) }
                                    ) {
                                        Box(
                                            modifier = Modifier.fillMaxSize(),
                                            contentAlignment = Alignment.Center
                                        ) {
                                            Text(
                                                text = option.letter,
                                                fontSize = 28.sp,
                                                fontWeight = FontWeight.ExtraBold,
                                                color = buttonTextColor
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }

                    // Bottom Navigation Progress button
                    Button(
                        onClick = { handleNext() },
                        enabled = answered,
                        shape = RoundedCornerShape(20.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF3B82F6)),
                        modifier = Modifier.fillMaxWidth().height(56.dp)
                    ) {
                        Text(
                            text = if (questionNumber == totalQuestions) "Finish Quiz ➔" else "Next Question ➔",
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            } else {
                // Results screen with gorgeous high contrast stars
                Column(
                    modifier = Modifier.fillMaxSize().padding(32.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    Text(
                        text = "Quiz Completed!",
                        fontSize = 32.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = Color(0xFF1D4ED8)
                    )

                    Spacer(modifier = Modifier.height(24.dp))

                    // Sparkly stars
                    Row(
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier.padding(bottom = 24.dp)
                    ) {
                        val starsCount = when {
                            score >= 5 -> 3
                            score >= 3 -> 2
                            score >= 1 -> 1
                            else -> 0
                        }

                        for (i in 1..3) {
                            val tint = if (i <= starsCount) Color(0xFFFBBF24) else Color(0xFFE5E7EB)
                            Icon(
                                imageVector = Icons.Default.Star,
                                contentDescription = "Star",
                                tint = tint,
                                modifier = Modifier.size(64.dp)
                            )
                        }
                    }

                    Text(
                        text = "Your Score: $score / $totalQuestions",
                        fontSize = 24.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF374151)
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Text(
                        text = if (score >= 4) "Fantastic Job, Scholar!" else "Keep learning and practicing!",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Medium,
                        color = Color.Gray,
                        textAlign = TextAlign.Center
                    )

                    Spacer(modifier = Modifier.height(48.dp))

                    Button(
                        onClick = { restartQuiz() },
                        shape = RoundedCornerShape(24.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color(0xFF10B981)),
                        modifier = Modifier.fillMaxWidth().height(58.dp)
                    ) {
                        Text("Play Quiz Again ⭐", fontSize = 18.sp, fontWeight = FontWeight.Bold)
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    Button(
                        onClick = { navController.popBackStack() },
                        shape = RoundedCornerShape(24.dp),
                        colors = ButtonDefaults.buttonColors(containerColor = Color.LightGray),
                        modifier = Modifier.fillMaxWidth().height(58.dp)
                    ) {
                        Text("Go Back to Home", fontSize = 18.sp, fontWeight = FontWeight.Bold, color = Color(0xFF374151))
                    }
                }
            }
        }
    }
}
