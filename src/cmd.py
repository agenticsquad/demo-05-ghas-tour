# ⚠️ DEMO FILE — Contains intentional vulnerabilities for GHAS workshop.
# DO NOT USE IN PRODUCTION.

import os
import subprocess
from flask import Flask, request

app = Flask(__name__)


# ❌ Command Injection — user input passed to shell.
# CodeQL rule: py/command-line-injection
@app.route("/ping")
def ping():
    host = request.args.get("host", "localhost")
    output = subprocess.check_output("ping -c 1 " + host, shell=True)
    return output


# ❌ Path traversal — user input used in file path without sanitization.
# CodeQL rule: py/path-injection
@app.route("/read")
def read_file():
    name = request.args.get("name", "default.txt")
    with open(os.path.join("/var/data", name), "r") as f:
        return f.read()


# ❌ Hardcoded credential placeholder.
AWS_SECRET_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE"


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
