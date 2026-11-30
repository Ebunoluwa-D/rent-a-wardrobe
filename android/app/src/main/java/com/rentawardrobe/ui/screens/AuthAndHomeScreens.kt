package com.rentawardrobe.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rentawardrobe.model.MockData
import com.rentawardrobe.ui.theme.*
import kotlinx.coroutines.delay

@Composable
fun SplashScreen(onFinished: () -> Unit) {
    LaunchedEffect(Unit) {
        delay(1600)
        onFinished()
    }
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(CharcoalPrimary)
            .clickable { onFinished() },
        contentAlignment = Alignment.Center
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Text(
                text = "Rent a Wardrobe",
                style = MaterialTheme.typography.displayLarge.copy(color = CreamBackground)
            )
            Spacer(modifier = Modifier.height(8.dp))
            Text(
                text = "Look good, spend less, rent smart.",
                color = Color(0xFFA8A39B),
                fontSize = 14.sp
            )
        }
    }
}

@Composable
fun WelcomeScreen(onCreateAccount: () -> Unit, onSignIn: () -> Unit) {
    Column(modifier = Modifier.fillMaxSize().background(CreamBackground)) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .weight(0.55f)
                .background(WarmStone),
            contentAlignment = Alignment.Center
        ) {
            Text("Suit & Dress Silhouettes", color = MutedText)
        }
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .weight(0.45f)
                .padding(24.dp),
            verticalArrangement = Arrangement.Center
        ) {
            Text("Interview-ready, without buying.", style = MaterialTheme.typography.displayLarge)
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                "Choose an outfit, rent it for the days you need, and return it on campus.",
                color = MutedText,
                fontSize = 14.sp
            )
            Spacer(modifier = Modifier.height(24.dp))
            Button(
                onClick = onCreateAccount,
                modifier = Modifier.fillMaxWidth().height(50.dp),
                shape = RoundedCornerShape(2.dp),
                colors = ButtonDefaults.buttonColors(containerColor = CharcoalPrimary)
            ) {
                Text("Create account")
            }
            Spacer(modifier = Modifier.height(10.dp))
            OutlinedButton(
                onClick = onSignIn,
                modifier = Modifier.fillMaxWidth().height(50.dp),
                shape = RoundedCornerShape(2.dp),
                border = BorderStroke(1.dp, CharcoalPrimary)
            ) {
                Text("Sign in", color = CharcoalPrimary)
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun SignInScreen(
    onBack: () -> Unit,
    onSignInSuccess: () -> Unit,
    onForgotPassword: () -> Unit,
    onCreateAccount: () -> Unit
) {
    var email by remember { mutableStateOf("ada.obi@trinity.edu.ng") }
    var password by remember { mutableStateOf("") }

    Scaffold(
        containerColor = CreamBackground,
        topBar = {
            TopAppBar(
                title = { Text("Sign in", fontSize = 15.sp, fontWeight = FontWeight.SemiBold) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = CreamBackground)
            )
        }
    ) { padding ->
        Column(modifier = Modifier.padding(padding).padding(24.dp)) {
            Text("Welcome back", style = MaterialTheme.typography.headlineMedium)
            Spacer(modifier = Modifier.height(24.dp))
            OutlinedTextField(
                value = email,
                onValueChange = { email = it },
                label = { Text("Email") },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true
            )
            Spacer(modifier = Modifier.height(16.dp))
            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Password") },
                visualTransformation = PasswordVisualTransformation(),
                modifier = Modifier.fillMaxWidth(),
                singleLine = true
            )
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                text = "Forgot password?",
                textDecoration = TextDecoration.Underline,
                modifier = Modifier.clickable { onForgotPassword() }
            )
            Spacer(modifier = Modifier.height(20.dp))
            Button(
                onClick = onSignInSuccess,
                modifier = Modifier.fillMaxWidth().height(50.dp),
                shape = RoundedCornerShape(2.dp),
                colors = ButtonDefaults.buttonColors(containerColor = CharcoalPrimary)
            ) {
                Text("Sign in")
            }
            Spacer(modifier = Modifier.height(16.dp))
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Center) {
                Text("New here? ", color = MutedText, fontSize = 13.sp)
                Text(
                    "Create an account",
                    fontSize = 13.sp,
                    textDecoration = TextDecoration.Underline,
                    modifier = Modifier.clickable { onCreateAccount() }
                )
            }
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun CreateAccountScreen(
    onBack: () -> Unit,
    onCreated: () -> Unit,
    onSignIn: () -> Unit
) {
    var fullName by remember { mutableStateOf("Ada Obi") }
    var email by remember { mutableStateOf("ada.obi@trinity.edu.ng") }
    var password by remember { mutableStateOf("") }
    var submitted by remember { mutableStateOf(false) }

    val nameError = if (submitted && fullName.trim().length < 2) "Enter your full name" else null
    val emailError = if (submitted && !email.contains("@")) "Enter a valid email address" else null
    val passError = if (submitted && password.length < 8) "Password must be at least 8 characters" else null

    Scaffold(
        containerColor = CreamBackground,
        topBar = {
            TopAppBar(
                title = { Text("Create account", fontSize = 15.sp, fontWeight = FontWeight.SemiBold) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(containerColor = CreamBackground)
            )
        }
    ) { padding ->
        Column(modifier = Modifier.padding(padding).padding(24.dp)) {
            Text("Your first rental is a few taps away", style = MaterialTheme.typography.headlineMedium)
            Spacer(modifier = Modifier.height(24.dp))
            OutlinedTextField(
                value = fullName,
                onValueChange = { fullName = it },
                label = { Text("Full name") },
                isError = nameError != null,
                supportingText = { nameError?.let { Text(it, color = ErrorCrimson) } },
                modifier = Modifier.fillMaxWidth()
            )
            OutlinedTextField(
                value = email,
                onValueChange = { email = it },
                label = { Text("Email") },
                isError = emailError != null,
                supportingText = { emailError?.let { Text(it, color = ErrorCrimson) } },
                modifier = Modifier.fillMaxWidth()
            )
            OutlinedTextField(
                value = password,
                onValueChange = { password = it },
                label = { Text("Password") },
                placeholder = { Text("At least 8 characters") },
                visualTransformation = PasswordVisualTransformation(),
                isError = passError != null,
                supportingText = { passError?.let { Text(it, color = ErrorCrimson) } },
                modifier = Modifier.fillMaxWidth()
            )
            Spacer(modifier = Modifier.height(16.dp))
            Button(
                onClick = {
                    submitted = true
                    if (fullName.trim().length >= 2 && email.contains("@") && password.length >= 8) {
                        onCreated()
                    }
                },
                modifier = Modifier.fillMaxWidth().height(50.dp),
                shape = RoundedCornerShape(2.dp),
                colors = ButtonDefaults.buttonColors(containerColor = CharcoalPrimary)
            ) {
                Text("Create account")
            }
            Spacer(modifier = Modifier.height(16.dp))
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Center) {
                Text("Already have an account? ", color = MutedText, fontSize = 13.sp)
                Text(
                    "Sign in",
                    fontSize = 13.sp,
                    textDecoration = TextDecoration.Underline,
                    modifier = Modifier.clickable { onSignIn() }
                )
            }
        }
    }
}

@Composable
fun HomeScreen(onBrowseSuits: () -> Unit) {
    var searchQuery by remember { mutableStateOf("") }
    val categories = listOf("Suits", "Blazers", "Dresses", "Shirts", "Sets")

    LazyColumn(
        modifier = Modifier.fillMaxSize().background(CreamBackground),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(20.dp)
    ) {
        item {
            Text("Rent a Wardrobe", color = MutedText, fontSize = 12.sp)
            Text("Good evening, Ada", style = MaterialTheme.typography.headlineMedium)
            Spacer(modifier = Modifier.height(12.dp))
            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                placeholder = { Text("Search suits, dresses, shirts") },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true
            )
        }

        item {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(WarmStone, RoundedCornerShape(2.dp))
                    .padding(20.dp)
            ) {
                Text("Interview season", style = MaterialTheme.typography.headlineMedium)
                Spacer(modifier = Modifier.height(6.dp))
                Text(
                    "Two-piece suits from ₦9,500 per day. Collect on campus, return when you're done.",
                    color = MutedText,
                    fontSize = 13.sp
                )
                Spacer(modifier = Modifier.height(14.dp))
                Button(
                    onClick = onBrowseSuits,
                    shape = RoundedCornerShape(2.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = CharcoalPrimary)
                ) {
                    Text("Browse suits")
                }
            }
        }

        item {
            Text("Categories", style = MaterialTheme.typography.titleMedium)
            Spacer(modifier = Modifier.height(10.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(categories) { cat ->
                    Surface(
                        shape = RoundedCornerShape(50),
                        border = BorderStroke(1.dp, HairlineBorder),
                        color = PureWhite
                    ) {
                        Text(cat, modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp))
                    }
                }
            }
        }

        item {
            Text("Featured outfits", style = MaterialTheme.typography.titleMedium)
            Spacer(modifier = Modifier.height(10.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                items(MockData.outfits.filter { it.featured }) { outfit ->
                    Column(modifier = Modifier.width(156.dp)) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(180.dp)
                                .background(WarmStone, RoundedCornerShape(2.dp))
                        )
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(outfit.name, fontWeight = FontWeight.SemiBold, fontSize = 13.sp)
                        Text("₦${outfit.pricePerDay} per day", fontSize = 12.sp)
                        Text(outfit.availabilityLabel, color = MutedText, fontSize = 11.sp)
                    }
                }
            }
        }
    }
}
