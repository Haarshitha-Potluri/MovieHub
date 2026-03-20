const BASE_URL = "http://localhost:8081";

function signup(role) {

    const firstname = document.getElementById("firstname").value;
    const lastname = document.getElementById("lastname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!firstname || !lastname || !email || !password) {
        alert("Fill all required fields");
        return;
    }

    const user = {
        name: firstname + " " + lastname,
        email: email,
        password: password,
        role: role
    };

    fetch(`${BASE_URL}/auth/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(() => {
        alert(`${role} Signup successful ✅`);
        window.location.href = "login.html";
    })
    .catch(() => alert("Signup failed"));
}


// 🎂 AGE AUTO CALCULATION
document.getElementById("dob").addEventListener("change", function() {
    const dob = new Date(this.value);
    const today = new Date();

    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    document.getElementById("age").value = age;
});