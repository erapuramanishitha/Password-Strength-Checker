# Password Strength Checker

## Project Overview

Password Strength Checker is a cybersecurity project developed using Python, Flask, HTML, CSS, and JavaScript. It evaluates password strength using a rule-based scoring system and provides recommendations to help users create stronger passwords.

The application also detects common passwords, repeated characters, and predictable patterns, and includes a secure random password generator.

## Features

- Password strength evaluation
- Show and hide password
- Clear password input and results
- Common password detection
- Repeated character detection
- Predictable number, alphabet, and keyboard pattern detection
- Repeated-word pattern detection
- Security recommendations
- Random strong password generation
- Copy generated password
- Responsive user interface
- About project page

## Project Screenshots

### 1. Homepage
![Homepage](screenshots/01-homepage.png)

### 2. Weak Password Detection
![Weak Password](screenshots/02-weak-password.png)

### 3. Strong Password Detection
![Strong Password](screenshots/03-strong-password.png)

### 4. Password Generator
![Password Generator](screenshots/04-password-generator.png)

### 5. About Project
![About Project](screenshots/05-about-project.png)

## Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Regular Expressions
- Git and GitHub

## Project Structure

```text
Password-Strength-Checker/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── data/
│   └── common_passwords.txt
│
├── screenshots/
│   ├── 01-homepage.png
│   ├── 02-weak-password.png
│   ├── 03-strong-password.png
│   ├── 04-password-generator.png
│   └── 05-about-project.png
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
└── templates/
    ├── index.html
    └── about.html
```

## How to Run the Project

### 1. Clone or Download the Repository

Download the project from GitHub or clone it using:

```bash
git clone https://github.com/erapuramanishitha/Password-Strength-Checker.git
```

### 2. Open the Project Folder

Open the downloaded project folder in VS Code or PowerShell.

### 3. Create a Virtual Environment

```powershell
python -m venv venv
```

### 4. Activate the Virtual Environment

```powershell
.\venv\Scripts\Activate.ps1
```

### 5. Install Dependencies

```powershell
pip install -r requirements.txt
```

### 6. Run the Flask Application

```powershell
python app.py
```

### 7. Open the Application

Visit the following address in your browser:

```text
http://127.0.0.1:5000
```

## Password Strength Scoring Algorithm

The application uses a rule-based scoring system to estimate password strength.

### Scoring Criteria

| Criteria | Score |
|---|---:|
| At least 8 characters | +20 |
| At least 12 characters | +20 |
| Contains uppercase letters | +15 |
| Contains lowercase letters | +15 |
| Contains numbers | +15 |
| Contains special characters | +15 |
| **Maximum score** | **100** |

### Penalties

- Common passwords receive a score of zero.
- Four or more consecutive repeated characters reduce the score by 20.
- Predictable number, alphabet, and keyboard sequences reduce the score by 20.
- Repeated-word patterns reduce the score by 20.
- The final score is limited to the range of 0–100.

### Strength Classification

| Score | Classification |
|---|---|
| Below 40 | Weak |
| 40–69 | Medium |
| 70–100 | Strong |

The strength score is an educational estimate and does not guarantee password security.

## Security and Privacy

- Password analysis is performed locally in the browser using JavaScript.
- The entered password is not intentionally submitted to the Flask backend for strength analysis.
- The Flask backend provides the common-password list through an API endpoint.
- The application does not save passwords in a database.
- Passwords are not stored in Local Storage or Session Storage by the application.
- The password generator uses the browser's cryptographically secure random number generator, `crypto.getRandomValues()`.
- The copy feature is used only when requested by the user.

## Testing and Results

The following functional test cases were performed:

| Test Case | Expected Result |
|---|---|
| Empty password | Prompt to enter a password |
| `123456` | Weak |
| `password123` | Weak |
| `abcdef` | Predictable pattern detected |
| `aaaaaa` | Repeated characters detected |
| `qwerty123` | Predictable keyboard pattern detected |
| `Tiger@2026` | Strength evaluated |
| Generated password | 16-character password generated |
| Copy password | Password copied to clipboard |
| Show/Hide | Password visibility changes |
| Clear | Password field and results reset |
| About page | Project information displayed |
| Common password API | Common-password list returned as JSON |

## Project Limitations

- The scoring system is rule-based and does not calculate verified password-cracking time.
- The common-password list contains a limited set of examples.
- The application does not check passwords against a live compromised-password database.
- Predictable-pattern detection covers selected patterns and is not exhaustive.
- A Strong classification does not guarantee that a password cannot be compromised.

## Future Enhancements

- Integrate a larger and regularly updated common-password database.
- Add more advanced password pattern detection.
- Integrate established password evaluation libraries.
- Add automated unit testing.
- Improve accessibility and conduct additional security testing.

## Author

Anishitha Erapuram

## Project Domain

Cybersecurity
