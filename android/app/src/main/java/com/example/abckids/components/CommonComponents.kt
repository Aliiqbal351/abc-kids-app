package com.example.abckids.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

@Composable
fun KidFriendlyButton(
    text: String,
    onClick: () -> Unit,
    color: Color,
    modifier: Modifier = Modifier
) {
    var isPressed by remember { mutableStateOf(false) }
    val scale by animateFloatAsState(
        targetValue = if (isPressed) 0.92f else 1.0f,
        animationSpec = springSpec(),
        label = "ButtonScale"
    )

    Button(
        onClick = onClick,
        colors = ButtonDefaults.buttonColors(containerColor = color),
        shape = RoundedCornerShape(24.dp),
        elevation = ButtonDefaults.buttonElevation(
            defaultElevation = 6.dp,
            pressedElevation = 2.dp
        ),
        modifier = modifier
            .scale(scale)
            .height(58.dp)
    ) {
        Text(
            text = text,
            fontSize = 20.sp,
            fontWeight = FontWeight.Bold,
            color = Color.White
        )
    }
}

private fun <T> springSpec(): SpringSpec<T> = spring(
    dampingRatio = Spring.DampingRatioMediumBouncy,
    stiffness = Spring.StiffnessLow
)

@Composable
fun AlphabetIllustration(letter: String, modifier: Modifier = Modifier) {
    val uppercase = letter.uppercase()
    
    Canvas(modifier = modifier.aspectRatio(1f)) {
        val center = Offset(size.width / 2f, size.height / 2f)
        val radius = size.minDimension / 3f

        when (uppercase) {
            "A" -> { // Apple
                drawCircle(color = Color(0xFFEF4444), radius = radius, center = center)
                // Stem
                drawLine(
                    color = Color(0xFF78350F),
                    start = Offset(center.x, center.y - radius),
                    end = Offset(center.x + 10f, center.y - radius - 20f),
                    strokeWidth = 8f
                )
                // Leaf
                drawCircle(
                    color = Color(0xFF22C55E),
                    radius = radius * 0.3f,
                    center = Offset(center.x + 14f, center.y - radius - 20f)
                )
            }
            "B" -> { // Beach Ball
                drawCircle(color = Color(0xFF3B82F6), radius = radius, center = center)
                // Colorful striping
                drawLine(
                    color = Color(0xFFEF4444),
                    start = Offset(center.x - radius, center.y),
                    end = Offset(center.x + radius, center.y),
                    strokeWidth = 14f
                )
                drawCircle(color = Color.White, radius = radius * 0.25f, center = center)
            }
            "C" -> { // Cat face
                drawCircle(color = Color(0xFFFBBF24), radius = radius, center = center)
                // Ears
                val path = Path().apply {
                    moveTo(center.x - radius, center.y - radius * 0.2f)
                    lineTo(center.x - radius * 0.8f, center.y - radius * 1.1f)
                    lineTo(center.x - radius * 0.3f, center.y - radius * 0.7f)
                    close()
                }
                drawPath(path = path, color = Color(0xFFFBBF24))
                val rightEar = Path().apply {
                    moveTo(center.x + radius, center.y - radius * 0.2f)
                    lineTo(center.x + radius * 0.8f, center.y - radius * 1.1f)
                    lineTo(center.x + radius * 0.3f, center.y - radius * 0.7f)
                    close()
                }
                drawPath(path = rightEar, color = Color(0xFFFBBF24))
                // Eyes
                drawCircle(color = Color.DarkGray, radius = 8f, center = Offset(center.x - radius * 0.35f, center.y - 10f))
                drawCircle(color = Color.DarkGray, radius = 8f, center = Offset(center.x + radius * 0.35f, center.y - 10f))
            }
            "D" -> { // Dog face
                drawCircle(color = Color(0xFFD97706), radius = radius, center = center)
                // Floppy ears
                drawCircle(color = Color(0xFF78350F), radius = radius * 0.31f, center = Offset(center.x - radius, center.y))
                drawCircle(color = Color(0xFF78350F), radius = radius * 0.31f, center = Offset(center.x + radius, center.y))
                // Nose
                drawCircle(color = Color.Black, radius = 10f, center = Offset(center.x, center.y + 10f))
            }
            "E" -> { // Elephant
                drawCircle(color = Color(0xFFD1D5DB), radius = radius, center = center)
                // Huge Ears
                drawCircle(color = Color(0xFF9CA3AF), radius = radius * 0.6f, center = Offset(center.x - radius, center.y))
                drawCircle(color = Color(0xFF9CA3AF), radius = radius * 0.6f, center = Offset(center.x + radius, center.y))
                // Trunk line
                drawLine(
                    color = Color(0xFFD1D5DB),
                    start = Offset(center.x, center.y),
                    end = Offset(center.x, center.y + radius),
                    strokeWidth = 14f
                )
            }
            "F" -> { // Fish
                drawCircle(color = Color(0xFF06B6D4), radius = radius, center = center)
                val tailPath = Path().apply {
                    moveTo(center.x + radius * 0.8f, center.y)
                    lineTo(center.x + radius * 1.4f, center.y - radius * 0.4f)
                    lineTo(center.x + radius * 1.4f, center.y + radius * 0.4f)
                    close()
                }
                drawPath(path = tailPath, color = Color(0xFFF97316))
                drawCircle(color = Color.White, radius = radius * 0.15f, center = Offset(center.x - radius * 0.4f, center.y - radius * 0.15f))
            }
            "G" -> { // Grapes
                drawCircle(color = Color(0xFFA855F7), radius = radius * 0.4f, center = Offset(center.x, center.y - radius * 0.3f))
                drawCircle(color = Color(0xFF9333EA), radius = radius * 0.4f, center = Offset(center.x - radius * 0.3f, center.y + radius * 0.1f))
                drawCircle(color = Color(0xFF9333EA), radius = radius * 0.4f, center = Offset(center.x + radius * 0.3f, center.y + radius * 0.1f))
                drawCircle(color = Color(0xFF7C3AED), radius = radius * 0.4f, center = Offset(center.x, center.y + radius * 0.5f))
            }
            "H" -> { // House
                val wall = Path().apply {
                    moveTo(center.x - radius * 0.7f, center.y - radius * 0.2f)
                    lineTo(center.x + radius * 0.7f, center.y - radius * 0.2f)
                    lineTo(center.x + radius * 0.7f, center.y + radius * 0.8f)
                    lineTo(center.x - radius * 0.7f, center.y + radius * 0.8f)
                    close()
                }
                drawPath(wall, Color(0xFFF43F5E))
                val roof = Path().apply {
                    moveTo(center.x - radius * 0.9f, center.y - radius * 0.2f)
                    lineTo(center.x, center.y - radius * 0.9f)
                    lineTo(center.x + radius * 0.9f, center.y - radius * 0.2f)
                    close()
                }
                drawPath(roof, Color(0xFFD97706))
            }
            "I" -> { // Ice cream
                val cone = Path().apply {
                    moveTo(center.x - radius * 0.5f, center.y)
                    lineTo(center.x, center.y + radius * 1.1f)
                    lineTo(center.x + radius * 0.5f, center.y)
                    close()
                }
                drawPath(cone, Color(0xFFD97706))
                drawCircle(color = Color(0xFFEC4899), radius = radius * 0.5f, center = Offset(center.x, center.y))
            }
            "J" -> { // Juice cup
                drawCircle(color = Color(0xFFF97316), radius = radius, center = center)
                drawLine(
                    color = Color.White,
                    start = Offset(center.x - radius * 0.5f, center.y - radius * 1.2f),
                    end = Offset(center.x, center.y + radius * 0.5f),
                    strokeWidth = 10f
                )
            }
            "K" -> { // Kite diamond
                val kite = Path().apply {
                    moveTo(center.x, center.y - radius * 1.1f)
                    lineTo(center.x + radius * 0.8f, center.y)
                    lineTo(center.x, center.y + radius * 1.1f)
                    lineTo(center.x - radius * 0.8f, center.y)
                    close()
                }
                drawPath(kite, Color(0xFF14B8A6))
            }
            "L" -> { // Lion mane
                drawCircle(color = Color(0xFFF59E0B), radius = radius * 0.95f, center = center)
                drawCircle(color = Color(0xFFFCD34D), radius = radius * 0.7f, center = center)
                drawCircle(color = Color.Black, radius = 6f, center = Offset(center.x - radius * 0.25f, center.y - 5f))
                drawCircle(color = Color.Black, radius = 6f, center = Offset(center.x + radius * 0.25f, center.y - 5f))
            }
            "M" -> { // Mango
                drawCircle(color = Color(0xFFEAB308), radius = radius, center = center)
                drawCircle(color = Color(0xFF22C55E), radius = radius * 0.3f, center = Offset(center.x + radius * 0.4f, center.y - radius * 0.7f))
            }
            "N" -> { // Nest
                drawCircle(color = Color(0xFF93C5FD), radius = radius * 0.35f, center = center)
                drawCircle(color = Color(0xFF854D0E), radius = radius, center = center, style = Stroke(width = 16f))
            }
            "O" -> { // Orange
                drawCircle(color = Color(0xFFEA580C), radius = radius, center = center)
                drawCircle(color = Color(0xFF15803D), radius = radius * 0.25f, center = Offset(center.x, center.y - radius * 0.9f))
            }
            "P" -> { // Parrot
                drawCircle(color = Color(0xFF22C55E), radius = radius, center = center)
                drawCircle(color = Color(0xFFEF4444), radius = radius * 0.3f, center = Offset(center.x + radius * 0.4f, center.y - radius * 0.2f))
            }
            "Q" -> { // Queen crown
                drawCircle(color = Color(0xFF8B5CF6), radius = radius, center = center)
                val crown = Path().apply {
                    moveTo(center.x - radius * 0.6f, center.y + radius * 0.4f)
                    lineTo(center.x - radius * 0.6f, center.y - radius * 0.3f)
                    lineTo(center.x - radius * 0.2f, center.y + radius * 0.1f)
                    lineTo(center.x, center.y - radius * 0.5f)
                    lineTo(center.x + radius * 0.2f, center.y + radius * 0.1f)
                    lineTo(center.x + radius * 0.6f, center.y - radius * 0.3f)
                    lineTo(center.x + radius * 0.6f, center.y + radius * 0.4f)
                    close()
                }
                drawPath(crown, Color(0xFFFBBF24))
            }
            "R" -> { // Rabbit ears
                drawCircle(color = Color(0xFFF4F4F5), radius = radius, center = center)
                drawCircle(color = Color(0xFFF9A8D4), radius = radius * 0.3f, center = Offset(center.x - radius * 0.4f, center.y - radius * 1.1f))
                drawCircle(color = Color(0xFFF9A8D4), radius = radius * 0.3f, center = Offset(center.x + radius * 0.4f, center.y - radius * 1.1f))
            }
            "S" -> { // Smiling Sun
                drawCircle(color = Color(0xFFFBBF24), radius = radius * 0.9f, center = center)
                drawCircle(color = Color.DarkGray, radius = 5f, center = Offset(center.x - radius * 0.3f, center.y - 10f))
                drawCircle(color = Color.DarkGray, radius = 5f, center = Offset(center.x + radius * 0.3f, center.y - 10f))
            }
            "T" -> { // Tiger
                drawCircle(color = Color(0xFFF97316), radius = radius, center = center)
                drawLine(color = Color.Black, start = Offset(center.x - radius, center.y), end = Offset(center.x - radius * 0.4f, center.y), strokeWidth = 10f)
                drawLine(color = Color.Black, start = Offset(center.x + radius, center.y), end = Offset(center.x + radius * 0.4f, center.y), strokeWidth = 10f)
            }
            "U" -> { // Umbrella dome
                val dome = Path().apply {
                    moveTo(center.x - radius, center.y)
                    quadraticBezierTo(center.x, center.y - radius * 1.8f, center.x + radius, center.y)
                    close()
                }
                drawPath(dome, Color(0xFF06B6D4))
                drawLine(
                    color = Color.DarkGray,
                    start = Offset(center.x, center.y),
                    end = Offset(center.x, center.y + radius * 0.7f),
                    strokeWidth = 6f
                )
            }
            "V" -> { // Van body
                val box = Path().apply {
                    moveTo(center.x - radius, center.y - radius * 0.3f)
                    lineTo(center.x + radius * 0.8f, center.y - radius * 0.3f)
                    lineTo(center.x + radius * 0.8f, center.y + radius * 0.6f)
                    lineTo(center.x - radius, center.y + radius * 0.6f)
                    close()
                }
                drawPath(box, Color(0xFF3B82F6))
                drawCircle(color = Color.Black, radius = radius * 0.22f, center = Offset(center.x - radius * 0.5f, center.y + radius * 0.6f))
                drawCircle(color = Color.Black, radius = radius * 0.22f, center = Offset(center.x + radius * 0.5f, center.y + radius * 0.6f))
            }
            "W" -> { // Watch dial
                drawCircle(color = Color(0xFFEC4899), radius = radius, center = center)
                drawCircle(color = Color.White, radius = radius * 0.75f, center = center)
                drawLine(color = Color.Black, start = center, end = Offset(center.x, center.y - radius * 0.5f), strokeWidth = 5f)
                drawLine(color = Color.Black, start = center, end = Offset(center.x + radius * 0.4f, center.y), strokeWidth = 4f)
            }
            "X" -> { // Xylophone bars
                drawLine(color = Color(0xFFEF4444), start = Offset(center.x - radius, center.y - 20f), end = Offset(center.x + radius, center.y - 20f), strokeWidth = 15f)
                drawLine(color = Color(0xFFEAB308), start = Offset(center.x - radius * 0.8f, center.y), end = Offset(center.x + radius * 0.8f, center.y), strokeWidth = 15f)
                drawLine(color = Color(0xFF3B82F6), start = Offset(center.x - radius * 0.6f, center.y + 20f), end = Offset(center.x + radius * 0.6f, center.y + 20f), strokeWidth = 15f)
            }
            "Y" -> { // Yo-Yo
                drawCircle(color = Color(0xFFEF4444), radius = radius * 0.9f, center = Offset(center.x - 10f, center.y))
                drawCircle(color = Color(0xFFEF4444), radius = radius * 0.9f, center = Offset(center.x + 10f, center.y))
            }
            "Z" -> { // Zebra stripe pattern
                drawCircle(color = Color.LightGray, radius = radius, center = center)
                drawLine(color = Color.Black, start = Offset(center.x - radius, center.y - 20f), end = Offset(center.x - radius * 0.1f, center.y), strokeWidth = 8f)
                drawLine(color = Color.Black, start = Offset(center.x + radius, center.y + 20f), end = Offset(center.x + radius * 0.1f, center.y), strokeWidth = 8f)
            }
            else -> {
                drawCircle(color = Color.White, radius = radius, center = center)
            }
        }
    }
}
