
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const passwordInput = document.getElementById("password");
    const checkButton = document.getElementById("checkButton");
    const togglePassword = document.getElementById("togglePassword");
    const clearButton = document.getElementById("clearButton");
    const result = document.getElementById("result");
    const strengthBar = document.getElementById("strengthBar");
    const suggestions = document.getElementById("suggestions");

    // Check whether all required elements exist
    if (
        !passwordInput ||
        !checkButton ||
        !togglePassword ||
        !clearButton ||
        !result ||
        !strengthBar ||
        !suggestions
    ) {
        console.error("Required HTML elements are missing. Check index.html.");
        return;
    }

    let commonPasswords = [];

fetch("/common-passwords")
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to load common passwords");
        }
        return response.json();
    })
    .then(data => {
        commonPasswords = data.map(password => password.toLowerCase());
        console.log("Common password list loaded successfully!");
    })
    .catch(error => {
        console.error("Common password loading error:", error);
    });

    // Password strength checking
    function checkPassword() {

        const password = passwordInput.value;

        if (password.length === 0) {
            result.textContent = "Please enter a password.";
            strengthBar.style.width = "0%";
            suggestions.innerHTML = "";
            return;
        }

        let score = 0;
        let tips = [];

        // Length checks
        if (password.length >= 8) {
            score += 20;
        } else {
            tips.push("Use at least 8 characters.");
        }

        if (password.length >= 12) {
            score += 20;
        } else {
            tips.push("Try using 12 or more characters.");
        }

        // Character checks
        if (/[A-Z]/.test(password)) {
            score += 10;
        } else {
            tips.push("Add an uppercase letter.");
        }

        if (/[a-z]/.test(password)) {
            score += 10;
        } else {
            tips.push("Add a lowercase letter.");
        }

        if (/[0-9]/.test(password)) {
            score += 10;
        } else {
            tips.push("Include a number.");
        }

        if (/[^A-Za-z0-9]/.test(password)) {
            score += 10;
        } else {
            tips.push("Consider adding a special character.");
        }

        // Common password detection
        if (commonPasswords.includes(password.toLowerCase())) {
            score = 0;
            tips.push("This is a commonly used password. Choose another one.");
        }

        // Repeated character detection
        if (/(.)\1{3,}/.test(password)) {
            score -= 20;
            tips.push("Avoid repeating the same character.");
        }

        // Predictable sequence detection
        if (/1234|abcd|qwerty/i.test(password)) {
            score -= 20;
            tips.push("Avoid predictable sequences.");
        }

        // Keep score between 0 and 100
        score = Math.max(0, Math.min(score, 100));

        // Determine strength
        let strength = "Weak";

        if (score >= 70) {
            strength = "Strong";
        } else if (score >= 40) {
            strength = "Medium";
        }

        // Display result
        result.textContent =
            "Password Strength: " + strength + " (" + score + "/100)";

        strengthBar.style.width = score + "%";
        if (strength === "Weak") {
    strengthBar.style.backgroundColor = "#ef4444";
} else if (strength === "Medium") {
    strengthBar.style.backgroundColor = "#f59e0b";
} else {
    strengthBar.style.backgroundColor = "#22c55e";
}
        // Display recommendations
        suggestions.innerHTML = "";

        if (tips.length === 0) {
            const li = document.createElement("li");
            li.textContent = "Good! No basic improvements detected.";
            suggestions.appendChild(li);
        } else {
            tips.forEach(function (tip) {
                const li = document.createElement("li");
                li.textContent = tip;
                suggestions.appendChild(li);
            });
        }
    }

    // Check Strength button
    checkButton.addEventListener("click", checkPassword);

    // Show / Hide password button
    togglePassword.addEventListener("click", function () {

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            togglePassword.textContent = "Show";
        }

    });

    // Clear button
    clearButton.addEventListener("click", function () {

        passwordInput.value = "";
        passwordInput.type = "password";

        togglePassword.textContent = "Show";

        result.textContent = "";
        strengthBar.style.width = "0%";
        strengthBar.style.backgroundColor = "#475569";
        suggestions.innerHTML = "";

    });
// Live password strength detection
passwordInput.addEventListener("input", function () {

    if (passwordInput.value.length === 0) {
        result.textContent = "";
        strengthBar.style.width = "0%";
        suggestions.innerHTML = "";
        return;
    }

    checkPassword();

  });
});

// PASSWORD GENERATOR

const generateButton = document.getElementById("generateButton");
const copyButton = document.getElementById("copyButton");

function generateStrongPassword() {

    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=";

    const allCharacters = uppercase + lowercase + numbers + symbols;

    function randomCharacter(characters) {
        const randomValue = new Uint32Array(1);
        crypto.getRandomValues(randomValue);
        return characters[randomValue[0] % characters.length];
    }

    // Include at least one character from every category
    let password = [
        randomCharacter(uppercase),
        randomCharacter(lowercase),
        randomCharacter(numbers),
        randomCharacter(symbols)
    ];

    // Add more random characters to make it 16 characters long
    for (let i = 4; i < 16; i++) {
        password.push(randomCharacter(allCharacters));
    }

    // Shuffle the password characters
    for (let i = password.length - 1; i > 0; i--) {
        const randomValue = new Uint32Array(1);
        crypto.getRandomValues(randomValue);

        const j = randomValue[0] % (i + 1);

        [password[i], password[j]] = [password[j], password[i]];
    }

    return password.join("");
}

// Generate button
generateButton.addEventListener("click", function () {

    const newPassword = generateStrongPassword();

    passwordInput.value = newPassword;

    result.textContent = "New password generated! Click Check Strength to evaluate it.";

    suggestions.innerHTML = "";
    strengthBar.style.width = "0%";

});

// Copy button
copyButton.addEventListener("click", async function () {

    if (!passwordInput.value) {
        alert("Please generate a password first!");
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordInput.value);
        alert("Password copied successfully!");
    } catch (error) {
        alert("Unable to copy. Please copy the password manually.");
    }

});
