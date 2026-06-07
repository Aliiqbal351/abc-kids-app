package com.example.abckids.screens

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.navigation.NavController
import com.example.abckids.components.KidFriendlyButton
import com.example.abckids.navigation.Screen

@Composable
fun HomeScreen(navController: NavController) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(
                Brush.verticalGradient(
                    colors = listOf(
                        Color(0xFFEFF6FF), // Soft Pastel Blue
                        Color(0xFFDBEAFE)  // Darker Blue
                    )
                )
            )
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp)
                .verticalScroll(rememberScrollState()),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center
        ) {
            Text(
                text = "ABC Kids Learning",
                fontSize = 32.sp,
                fontWeight = FontWeight.ExtraBold,
                textAlign = TextAlign.Center,
                color = Color(0xFF1D4ED8),
                modifier = Modifier.padding(bottom = 8.dp)
            )

            Text(
                text = "Pick a fun game to start!",
                fontSize = 18.sp,
                fontWeight = FontWeight.Medium,
                color = Color(0xFF1E40AF),
                modifier = Modifier.padding(bottom = 32.dp)
            )

            // Dynamic Action Button Grid
            KidFriendlyButton(
                text = "📖 Learn ABC",
                onClick = { navController.navigate(Screen.Learn.route) },
                color = Color(0xFF10B981), // Emerald Green
                modifier = Modifier
                    .fill攻擊(1f).fillMaxWidth()
                    .padding(vertical = 8.dp)
            )

            KidFriendlyButton(
                text = "🎨 Practice Time",
                onClick = { navController.navigate(Screen.Practice.route) },
                color = Color(0xFFFBBF24), // Gold Yellow
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 8.dp)
            )

            KidFriendlyButton(
                text = "⭐ Play Quiz",
                onClick = { navController.navigate(Screen.Quiz.route) },
                color = Color(0xFFEC4899), // Fun Pink
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 8.dp)
            )

            KidFriendlyButton(
                text = "⚙️ Settings",
                onClick = { navController.navigate(Screen.Settings.route) },
                color = Color(0xFF8B5CF6), // Royal Purple
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 8.dp)
            )

            Spacer(modifier = Modifier.height(24.dp))

            Surface(
                color = Color.White.copy(alpha = 0.6f),
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = "Ages 2 to 5 years • Safe & Offline",
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = Color(0xFF1E3A8A),
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(12.dp)
                )
            }
        }
    }
}
