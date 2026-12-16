
from flask import Flask, render_template, jsonify
from config import Config
import os

app = Flask(__name__)
app.config.from_object(Config)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/about")
def about():
    return render_template("about.html")


@app.route("/common-passwords")
def get_common_passwords():
    file_path = os.path.join(
        app.root_path,
        "data",
        "common_passwords.txt"
    )

    try:
        with open(file_path, "r", encoding="utf-8") as file:
            passwords = [
                line.strip().lower()
                for line in file
                if line.strip()
            ]

        return jsonify(passwords)

    except FileNotFoundError:
        return jsonify([]), 404


if __name__ == "__main__":
    app.run(debug=False)
