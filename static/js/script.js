
document.addEventListener("DOMContentLoaded", function () {

    // Get HTML elements
    const passwordInput = document.getElementById("password");
    const checkButton = document.getElementById("checkButton");
    const togglePassword = document.getElementById("togglePassword");
    const clearButton = document.getElementById("clearButton");
    const result = document.getElementById("result");
    const strengthBar = document.getElementById("strengthBar");
    const suggestions = document.getElementById("suggestions");

    // Password analysis elements
    const lengthCheck = document.getElementById("lengthCheck");
    const uppercaseCheck = document.getElementById("uppercaseCheck");
    const lowercaseCheck = document.getElementById("lowercaseCheck");
    const numberCheck = document.getElementById("numberCheck");
    const specialCheck = document.getElementById("specialCheck");

    // Password generator elements
    const generateButton = document.getElementById("generateButton");
    const copyButton = document.getElementById("copyButton");

    // Validate required HTML elements
    if (
        !passwordInput ||
        !checkButton ||
        !togglePassword ||
        !clearButton ||
        !result ||
        !strengthBar ||
        !suggestions ||
        !lengthCheck ||
        !uppercaseCheck ||
        !lowercaseCheck ||
        !numberCheck ||
        !specialCheck ||
        !generateButton ||
        !copyButton
    ) {
        console.error("Required HTML elements are missing. Check index.html.");
        return;
    }

    let commonPasswords = [];

    // Load common passwords
    fetch("/common-passwords")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to load common passwords");
            }
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data)) {
                throw new Error("Invalid common password list");
            }

            commonPasswords = data.map(password =>
                String(password).toLowerCase()
            );
        })
        .catch(error => {
            console.error("Common password loading error:", error);
        });

    // Update password analysis
    function updatePasswordAnalysis(password) {

        if (!password) {
            lengthCheck.textContent = "Length: Not checked";
            uppercaseCheck.textContent = "Uppercase letters: Not checked";
            lowercaseCheck.textContent = "Lowercase letters: Not checked";
            numberCheck.textContent = "Numbers: Not checked";
            specialCheck.textContent = "Special characters: Not checked";
            return;
        }

        lengthCheck.textContent =
            `Length: ${password.length} characters`;

        uppercaseCheck.textContent =
            `Uppercase letters: ${/[A-Z]/.test(password) ? "Yes" : "No"}`;

        lowercaseCheck.textContent =
            `Lowercase letters: ${/[a-z]/.test(password) ? "Yes" : "No"}`;

        numberCheck.textContent =
            `Numbers: ${/[0-9]/.test(password) ? "Yes" : "No"}`;

        specialCheck.textContent =
            `Special characters: ${/[^A-Za-z0-9\s]/.test(password) ? "Yes" : "No"}`;
    }

    // Detect predictable patterns
    function hasPredictablePattern(password) {

        const normalizedPassword = password.toLowerCase();

        const predictablePatterns = [
            /1234/,
            /2345/,
            /3456/,
            /4567/,
            /5678/,
            /6789/,
            /9876/,
            /8765/,
            /7654/,
            /6543/,
            /abcd/,
            /bcde/,
            /cdef/,
            /defg/,
            /fedcba/,
            /qwerty/,
            /asdfgh/,
            /zxcvbn/
        ];

        return predictablePatterns.some(pattern => {

            const match = normalizedPassword.match(pattern);

            if (!match) {
                return false;
            }

            // Penalize only when the sequence occupies
            // at least half of the password.
            return match[0].length >= normalizedPassword.length * 0.5;
        });
    }

    // Detect repeated words or phrases
    function hasRepeatedWord(password) {

        if (password.length < 4) {
            return false;
        }

        const normalizedPassword = password.toLowerCase();

        for (let size = 2; size <= normalizedPassword.length / 2; size++) {

            if (normalizedPassword.length % size !== 0) {
                continue;
            }

            const firstPart = normalizedPassword.slice(0, size);
            const repeated = firstPart.repeat(
                normalizedPassword.length / size
            );

            if (repeated === normalizedPassword) {
                return true;
            }
        }

        return false;
    }

    // Password strength checking
    function checkPassword() {

        const password = passwordInput.value;

        updatePasswordAnalysis(password);

        if (password.length === 0) {
            result.textContent = "Please enter a password.";
            strengthBar.style.width = "0%";
            strengthBar.style.backgroundColor = "#475569";
            suggestions.innerHTML = "";
            return;
        }

        let score = 0;
        let tips = [];

        // Length scoring: Maximum 40 points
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

        // Character diversity: Maximum 60 points
        if (/[A-Z]/.test(password)) {
            score += 15;
        } else {
            tips.push("Add an uppercase letter.");
        }

        if (/[a-z]/.test(password)) {
            score += 15;
        } else {
            tips.push("Add a lowercase letter.");
        }

        if (/[0-9]/.test(password)) {
            score += 15;
        } else {
            tips.push("Include a number.");
        }

        if (/[^A-Za-z0-9]/.test(password)) {
            score += 15;
        } else {
            tips.push("Consider adding a special character.");
        }

        // Common password detection
        const isCommonPassword =
            commonPasswords.includes(password.toLowerCase());

        if (isCommonPassword) {
            score = 0;
            tips.push(
                "This is a commonly used password. Choose another one."
            );
        }

        // Repeated character detection
        if (/(.)\1{3,}/.test(password)) {
            score -= 20;
            tips.push("Avoid repeating the same character.");
        }

        // Predictable sequence detection
        if (hasPredictablePattern(password)) {
            score -= 20;
            tips.push(
                "Avoid predictable number, alphabet, or keyboard sequences."
            );
        }

        // Repeated word detection
        if (hasRepeatedWord(password)) {
            score -= 20;
            tips.push(
                "Avoid repeating the same word or phrase."
            );
        }

        // Keep score between 0 and 100
        score = Math.max(0, Math.min(score, 100));

        // Determine password strength
        let strength = "Weak";

        if (score >= 70) {
            strength = "Strong";
        } else if (score >= 40) {
            strength = "Medium";
        }

        // Display password strength
        result.textContent =
            "Password Strength: " + strength + " (" + score + "/100)";

        // Update strength bar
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

    // Show / Hide password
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

        updatePasswordAnalysis("");

    });

    // Live password analysis
    passwordInput.addEventListener("input", function () {
        checkPassword();
    });

    // Secure random number generation without modulo bias
    function secureRandomIndex(max) {

        const range = 4294967296;
        const limit = Math.floor(range / max) * max;
        const randomValues = new Uint32Array(1);

        let randomValue;

        do {
            crypto.getRandomValues(randomValues);
            randomValue = randomValues[0];
        } while (randomValue >= limit);

        return randomValue % max;
    }

    // Generate strong password
    function generateStrongPassword() {

        const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lowercase = "abcdefghijklmnopqrstuvwxyz";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*()_+-=";

        const allCharacters =
            uppercase + lowercase + numbers + symbols;

        function randomCharacter(characters) {
            return characters[secureRandomIndex(characters.length)];
        }

        // Ensure one character from each category
        let password = [
            randomCharacter(uppercase),
            randomCharacter(lowercase),
            randomCharacter(numbers),
            randomCharacter(symbols)
        ];

        // Fill remaining positions
        for (let i = 4; i < 16; i++) {
            password.push(randomCharacter(allCharacters));
        }

        // Securely shuffle password characters
        for (let i = password.length - 1; i > 0; i--) {

            const j = secureRandomIndex(i + 1);

            [password[i], password[j]] =
                [password[j], password[i]];
        }

        return password.join("");
    }

    // Generate button
    generateButton.addEventListener("click", function () {

        const newPassword = generateStrongPassword();

        passwordInput.value = newPassword;

        checkPassword();

    });

    // Copy button
    copyButton.addEventListener("click", async function () {

        if (!passwordInput.value) {
            alert("Please generate or enter a password first!");
            return;
        }

        try {

            await navigator.clipboard.writeText(passwordInput.value);

            alert("Password copied successfully!");

        } catch (error) {

            passwordInput.focus();
            passwordInput.select();

            const copied = document.execCommand("copy");

            if (copied) {
                alert("Password copied successfully!");
            } else {
                alert("Unable to copy. Please copy the password manually.");
            }

        }

    });

});
