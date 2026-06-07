package com.example.abckids.navigation

sealed class Screen(val route: String) {
    object Splash : Screen("splash")
    object Home : Screen("home")
    object Learn : Screen("learn")
    object Detail : Screen("detail/{letterIndex}") {
        fun createRoute(index: Int) = "detail/$index"
    }
    object Practice : Screen("practice")
    object Quiz : Screen("quiz")
    object Settings : Screen("settings")
}
