
# Password Strength Checker

## Project Overview
Password Strength Checker is a cybersecurity project developed using Python, Flask, HTML, CSS, and JavaScript. It evaluates password strength and provides recommendations to help users create stronger passwords.

## Features
- Password strength evaluation
- Show and hide password
- Clear password input
- Common password detection
- Repeated character and predictable pattern detection
- Security recommendations
- Random strong password generation
- Copy generated password
- Responsive user interface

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

## Project Structure
```text
Password-Strength-Checker/
│
├── app.py
├── config.py
├── requirements.txt
├── analyzer/
├── database/
├── data/
│   └── common_passwords.txt
├── templates/
│   ├── index.html
│   └── about.html
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
├── tests/
└── README.md
```

## How to Run the Project

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Create and activate a virtual environment.
4. Install dependencies:

```powershell
pip install -r requirements.txt
```

5. Start the Flask application:

```powershell
python app.py
```

6. Open your browser and visit:

```text
http://127.0.0.1:5000
```

## Security Note
Password analysis is performed in the browser. Actual passwords are not intentionally stored in a database or sent to the Flask backend. The strength score is an educational estimate, not a guarantee of password security.

## Future Enhancements
- Advanced password analysis
- Improved pattern detection
- Automated unit testing
- Additional security recommendations

## Author
Anishitha Erapuram

## Project Domain
Cybersecurity


## Password Strength Scoring Algorithm

The Password Strength Checker uses a rule-based scoring system to estimate password strength.

### Scoring Criteria

| Criteria | Score |
|---|---:|
| At least 8 characters | +20 |
| At least 12 characters | +20 |
| Contains uppercase letters | +10 |
| Contains lowercase letters | +10 |
| Contains numbers | +10 |
| Contains special characters | +10 |

### Penalties

- Common passwords receive a score of zero.
- Repeated characters (four or more consecutive occurrences) reduce the score by 20.
- Predictable number, alphabet, and keyboard sequences reduce the score by 20.
- Final scores are limited to the range of 0–100.

### Strength Classification

| Score | Classification |
|---|---|
| Below 40 | Weak |
| 40–69 | Medium |
| 70–100 | Strong |

This is an educational estimate, not a guarantee of password security.

## Security and Privacy

- Password analysis is performed locally in the browser using JavaScript.
- Passwords are not submitted to the Flask backend for analysis.
- The application does not save passwords in a database.
- Passwords are not stored in Local Storage or Session Storage by the application.
- The password generator uses the browser's cryptographically secure random number generator (`crypto.getRandomValues()`).
- The application provides a copy feature only when requested by the user.

## Testing and Results

The following test cases were performed:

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

## Project Limitations

- The scoring system is rule-based and does not calculate a verified password-cracking time.
- The common-password list contains a limited set of examples.
- The application does not check passwords against a live compromised-password database.
- A Strong classification does not guarantee that a password cannot be compromised.

## Future Enhancements

- Integrate a larger and regularly updated common-password database.
- Add more advanced password pattern detection.
- Improve password strength estimation using established password evaluation libraries.
- Add accessibility improvements and further security testing.
