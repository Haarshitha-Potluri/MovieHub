const BASE_URL = "http://localhost:8081";

function login(role) {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        alert("Enter email and password");
        return;
    }

    fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.json())
    .then(user => {

        if (user.role !== role) {
            alert(`You are not registered as ${role}`);
            return;
        }

        localStorage.setItem("user", JSON.stringify(user));

        if (role === "ADMIN") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "home.html";
        }
    })
    .catch(() => alert("Invalid login"));
}