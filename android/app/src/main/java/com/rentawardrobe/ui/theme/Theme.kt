package com.rentawardrobe.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val CreamBackground = Color(0xFFF7F5F0)
val WarmStone = Color(0xFFEAE6DC)
val CharcoalPrimary = Color(0xFF222222)
val SageOlive = Color(0xFF6A7059)
val MutedText = Color(0xFF6E6A63)
val HairlineBorder = Color(0xFFDDD9D0)
val ErrorCrimson = Color(0xFF9F3A32)
val PureWhite = Color(0xFFFFFFFF)

private val RentWardrobeColors = lightColorScheme(
    primary = CharcoalPrimary,
    onPrimary = PureWhite,
    secondary = SageOlive,
    onSecondary = PureWhite,
    background = CreamBackground,
    onBackground = CharcoalPrimary,
    surface = PureWhite,
    onSurface = CharcoalPrimary,
    surfaceVariant = WarmStone,
    onSurfaceVariant = MutedText,
    outline = HairlineBorder,
    error = ErrorCrimson,
    onError = PureWhite
)

val RentWardrobeTypography = Typography(
    displayLarge = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Normal,
        fontSize = 34.sp,
        lineHeight = 40.sp,
        color = CharcoalPrimary
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Normal,
        fontSize = 26.sp,
        lineHeight = 32.sp,
        color = CharcoalPrimary
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 15.sp,
        lineHeight = 20.sp,
        color = CharcoalPrimary
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        color = CharcoalPrimary
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp,
        color = MutedText
    )
)

@Composable
fun RentAWardrobeTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = RentWardrobeColors,
        typography = RentWardrobeTypography,
        content = content
    )
}
