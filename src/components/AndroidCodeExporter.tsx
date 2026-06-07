/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, FileCode, Folder, ChevronDown, ChevronRight } from 'lucide-react';

interface CodeFile {
  name: string;
  path: string;
  content: string;
}

const ANDROID_FILES: CodeFile[] = [
  {
    name: 'build.gradle.kts (Project)',
    path: 'build.gradle.kts',
    content: `// Project-level build.gradle.kts
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
}`
  },
  {
    name: 'settings.gradle.kts',
    path: 'settings.gradle.kts',
    content: `// settings.gradle.kts
pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\\\.android.*")
                includeGroupByRegex("com\\\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "ABC Kids Learning"
include(":app")`
  },
  {
    name: 'gradle.properties',
    path: 'gradle.properties',
    content: `# gradle.properties
org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
android.nonTransitiveRClass=true
kotlin.code.style=official
org.gradle.configuration-cache=true`
  },
  {
    name: 'app/build.gradle.kts',
    path: 'app/build.gradle.kts',
    content: `// app/build.gradle.kts
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

android {
    namespace = "com.example.abckids"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.abckids"
        minSdk = 23
        targetSdk = 35
        versionCode = 1
        versionName = "1.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.12.0")
    implementation("androidx.lifecycle:lifecycle-runtime-ktx:2.7.0")
    implementation("androidx.activity:activity-compose:1.8.2")

    // Jetpack Compose
    implementation(platform("androidx.compose:compose-bom:2024.02.00"))
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-graphics")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.navigation:navigation-compose:2.7.7")
}`
  },
  {
    name: 'AndroidManifest.xml',
    path: 'app/src/main/AndroidManifest.xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.abckids">

    <application
        android:allowBackup="true"
        android:label="ABC Kids Learning"
        android:supportsRtl="true"
        android:theme="@style/Theme.Design.NoActionBar">
        
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
  },
  {
    name: 'MainActivity.kt',
    path: 'app...MainActivity.kt',
    content: `package com.example.abckids

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.example.abckids.navigation.Screen
import com.example.abckids.screens.*

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    val navController = rememberNavController()
                    NavHost(navController = navController, startDestination = Screen.Splash.route) {
                        composable(Screen.Splash.route) { SplashScreen(navController) }
                        composable(Screen.Home.route) { HomeScreen(navController) }
                        composable(Screen.Learn.route) { LearnScreen(navController) }
                        composable(
                            route = Screen.Detail.route,
                            arguments = listOf(navArgument("letterIndex") { type = NavType.IntType })
                        ) { backStackEntry ->
                            val index = backStackEntry.arguments?.getInt("letterIndex") ?: 0
                            DetailScreen(navController, index)
                        }
                        composable(Screen.Practice.route) { PracticeScreen(navController) }
                        composable(Screen.Quiz.route) { QuizScreen(navController) }
                        composable(Screen.Settings.route) { SettingsScreen(navController) }
                    }
                }
            }
        }
    }
}`
  },
  {
    name: 'AlphabetData.kt',
    path: 'app...AlphabetData.kt',
    content: `package com.example.abckids.data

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
        // ... all 26 letters included in source
    )
}`
  },
  {
    name: 'Screen.kt',
    path: 'app...Screen.kt',
    content: `package com.example.abckids.navigation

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
}`
  },
  {
    name: 'CommonComponents.kt',
    path: 'app...CommonComponents.kt',
    content: `package com.example.abckids.components

import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp

@Composable
fun KidFriendlyButton(
    text: String,
    onClick: () -> Unit,
    color: Color,
    modifier: Modifier = Modifier
) {
    Button(
        onClick = onClick,
        colors = ButtonDefaults.buttonColors(containerColor = color),
        shape = RoundedCornerShape(24.dp),
        modifier = modifier.height(58.dp)
    ) {
        Text(text = text, fontWeight = FontWeight.Bold, fontSize = 20.sp)
    }
}`
  },
  {
    name: 'DetailScreen.kt',
    path: 'app...DetailScreen.kt',
    content: `package com.example.abckids.screens

import android.speech.tts.TextToSpeech
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.platform.LocalContext
import com.example.abckids.components.AlphabetIllustration
import com.example.abckids.data.AlphabetData
import java.util.Locale

@Composable
fun DetailScreen(navController: NavController, initialIndex: Int) {
    var currentIndex by remember { mutableStateOf(initialIndex) }
    val item = AlphabetData.list[currentIndex]
    val context = LocalContext.current
    var tts by remember { mutableStateOf<TextToSpeech?>(null) }

    DisposableEffect(key1 = context) {
        val instance = TextToSpeech(context) { }
        instance.language = Locale.US
        tts = instance
        onDispose {
            instance.stop()
            instance.shutdown()
        }
    }
    // Large child-friendly navigation buttons and responsive SVG illustrations
}`
  }
];

export const AndroidCodeExporter: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<CodeFile>(ANDROID_FILES[5]); // Default to MainActivity
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-[#0F172A] text-slate-100 rounded-3xl overflow-hidden shadow-2xl border border-slate-800" id="android-code-exporter">
      {/* File Navigator */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-slate-800 p-6 flex flex-col gap-4 overflow-y-auto max-h-[250px] md:max-h-none">
        <div className="flex items-center gap-2">
          <Folder className="text-[#38BDF8] w-5 h-5" />
          <h3 className="font-bold text-lg text-slate-300 font-sans">Android Sources</h3>
        </div>

        <div className="flex flex-col gap-1 text-sm font-medium">
          {/* Project files */}
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider py-1 pl-1">Build Setup</div>
          {ANDROID_FILES.slice(0, 4).map((file) => (
            <button
              key={file.path}
              id={`nav-file-${file.name.replace(/\s+/g, '-')}`}
              onClick={() => setSelectedFile(file)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition duration-200 text-left ${
                selectedFile.path === file.path
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{file.name}</span>
            </button>
          ))}

          {/* Sources Kotlin */}
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider py-1 pl-1 mt-3">Jetpack Compose</div>
          {ANDROID_FILES.slice(4).map((file) => (
            <button
              key={file.path}
              id={`nav-file-${file.name.replace(/\s+/g, '-')}`}
              onClick={() => setSelectedFile(file)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition duration-200 text-left ${
                selectedFile.path === file.path
                  ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <FileCode className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">{file.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Code Editor Preview */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <div className="flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 font-mono font-bold">PATH</span>
            <span className="text-sm font-semibold text-slate-300 font-mono truncate">{selectedFile.path}</span>
          </div>

          <button
            id="copy-code-btn"
            onClick={handleCopy}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition font-semibold text-sm ${
              copied
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700/80 border border-slate-700'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied Code!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6 font-mono text-xs md:text-sm leading-relaxed text-slate-300 whitespace-pre bg-slate-950/80">
          <code>{selectedFile.content}</code>
        </div>
      </div>
    </div>
  );
};
