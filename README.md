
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
