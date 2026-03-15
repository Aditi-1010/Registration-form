const form = document.getElementById("registrationForm");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const strength = document.getElementById("strength");

password.addEventListener("input", function () {

    const value = password.value;

    if (value.length < 6) {
        strength.textContent = "Weak password";
        strength.style.color = "red";
    }
    else if (value.length < 10) {
        strength.textContent = "Medium password";
        strength.style.color = "orange";
    }
    else {
        strength.textContent = "Strong password";
        strength.style.color = "green";
    }

});

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
    }

    const userData = {
        name: name,
        email: email,
        password: password.value
    };

    try {

        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const result = await response.text();   // <-- important change

        console.log(result);
        alert("Registration Successful!");

        form.reset();

    } catch (error) {
        console.error("Fetch Error:", error);
        alert("Something went wrong!");
    }

});