# Password Strength Checker

## Project Overview

Password Strength Checker is a cybersecurity web application developed using Python, Flask, HTML, CSS, and JavaScript. It evaluates password strength, identifies common weaknesses, estimates resistance to password guessing, and provides security recommendations.

## Features

- Real-time password strength evaluation.
- Password score out of 100.
- Weak, Medium, and Strong classifications.
- Password length and character-type analysis.
- Common password detection using a local password list.
- Repeated character detection.
- Predictable sequence and keyboard pattern detection.
- Repeated word and phrase detection.
- Estimated password guessing time using the zxcvbn estimator.
- Online rate-limited and offline fast-hashing attack estimates.
- Security recommendations.
- Show and hide password functionality.
- Clear password input.
- Cryptographically secure random password generation using the Web Crypto API.
- Copy generated passwords.
- Responsive user interface.
- Flask-based application and common-password API.

## Technologies Used

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Regular Expressions
- Fetch API
- Web Crypto API
- zxcvbn password strength estimator

## Project Structure

```text
Password-Strength-Checker/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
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

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open the terminal in the project directory.
4. Create a virtual environment:

```bash
python -m venv venv
```

5. Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate
```

6. Install the required dependencies:

```bash
pip install -r requirements.txt
```

7. Start the Flask application:

```bash
python app.py
```

8. Open the application in your browser:

```text
http://127.0.0.1:5000
```

The zxcvbn estimator is loaded from a CDN, so an internet connection is required for guessing-time estimates.

## Password Analysis

The application evaluates passwords using two complementary methods.

### 1. Rule-Based Analysis

The application checks password length, uppercase and lowercase letters, numbers, special characters, common passwords, repeated characters, predictable sequences, and repeated phrases.

It calculates a score out of 100 and classifies the password as Weak, Medium, or Strong.

### 2. Password Guessing-Time Estimation

The application uses the zxcvbn password strength estimator to evaluate password patterns and estimate resistance to guessing.

It displays:
- An estimator score from 0 to 4.
- An estimated time for online attacks with rate limiting.
- An estimated time for offline attacks using fast hashing.
- Additional feedback and recommendations.

These are estimates, not guarantees. Actual attack times depend on the attacker's resources and the password-storage and authentication mechanisms.

## Security and Privacy

- Password strength analysis takes place in the browser.
- Actual passwords are not intentionally sent to the Flask backend.
- Passwords are not stored in a database by this application.
- Password generation uses the browser's Web Crypto API.
- The zxcvbn library is downloaded from a CDN; the password is evaluated locally rather than sent to the CDN.
- The application is intended for educational and demonstration purposes.

Use fictional passwords when testing the application.

## Testing

The following features were manually tested:

- Weak and strong password evaluation.
- Password length and character checks.
- Common password detection.
- Repeated character and predictable pattern detection.
- Repeated phrase detection.
- Password guessing-time estimation.
- Show and hide password controls.
- Clear input functionality.
- Password generation.
- Copy password functionality.
- Flask homepage, About page, and common-password API.

No automated test suite is currently included.

## Limitations

- The common-password dataset contains a limited demonstration list.
- Guessing-time estimates are heuristic estimates and not guaranteed cracking times.
- The application does not perform a live breached-password database check.
- The zxcvbn estimator requires an internet connection to load from its CDN.

## Future Enhancements

- Expand the common-password dataset.
- Add automated unit and integration tests.
- Improve accessibility.
- Add optional breached-password checking using a privacy-preserving method.
- Expand password pattern detection.

## Project Domain

Cybersecurity

## Author

Anishitha Erapuram