const BASE_URL = "http://localhost:8081";

// 🔒 PROTECT ADMIN PAGE
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.addEventListener("DOMContentLoaded", () => {
        document.querySelector(".logo").innerText += ` | ${user.name}`;
    });
}

if (!user || user.role !== "ADMIN") {
    alert("Access Denied");
    window.location.href = "login.html";
}


// 📂 LOAD MOVIES
function loadMovies() {

    fetch("http://localhost:8081/movies")
        .then(res => {
            if (!res.ok) throw new Error("API error");
            return res.json();
        })
        .then(data => displayMovies(data))
        .catch(err => {
            alert("Failed to load movies");
            console.error(err);
        });
}

function showAddReview() {
    document.getElementById("addReviewForm").classList.toggle("hidden");
    loadMoviesDropdown();
}

function loadMoviesDropdown() {

    fetch(`${BASE_URL}/movies`)
        .then(res => res.json())
        .then(data => {

            const dropdown = document.getElementById("reviewMovieId");
            dropdown.innerHTML = `<option value="">Select Movie</option>`;

            data.forEach(movie => {
                dropdown.innerHTML += `
                    <option value="${movie.id}">${movie.title}</option>
                `;
            });
        });
}

function addReview() {

    const username = document.getElementById("reviewUser").value;
    const movieId = document.getElementById("reviewMovieId").value;
    const reviewText = document.getElementById("reviewText").value;
    const rating = document.getElementById("reviewRating").value;

    if (!username || !movieId || !reviewText || !rating) {
        alert("Fill all fields");
        return;
    }

    fetch(`${BASE_URL}/reviews`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: username,
            reviewText: reviewText,
            rating: parseInt(rating),
            movie: { id: movieId }
        })
    })
    .then(() => {
        alert("Review Added ✅");

        // Clear fields
        document.getElementById("reviewUser").value = "";
        document.getElementById("reviewText").value = "";
        document.getElementById("reviewRating").value = "";

        loadMovies(); // refresh
    })
    .catch(err => console.error(err));
}


// 🎬 DISPLAY MOVIES
function displayMovies(movies) {
    const container = document.getElementById("moviesContainer");
    container.innerHTML = "";

    movies.forEach(movie => {

        const div = document.createElement("div");
        div.className = "movie-card";

        div.innerHTML = `
            <h3>${movie.title}</h3>
            <p>${movie.genre} | ${movie.language}</p>

            <button onclick="deleteMovie(${movie.id})">Delete</button>
            <button onclick="editMovie(${movie.id}, '${movie.title}')">Edit</button>
            <button onclick="loadReviews(${movie.id})">View Reviews</button>

            <div id="reviews-${movie.id}"></div>
        `;

        container.appendChild(div);
    });
}


// ➕ SHOW FORM
function showAddMovie() {
    document.getElementById("addMovieForm").classList.toggle("hidden");
}


// ➕ ADD MOVIE
function addMovie() {

    const movie = {
        title: document.getElementById("title").value,
        genre: document.getElementById("genre").value,
        language: document.getElementById("language").value,
        cast: document.getElementById("cast").value,
        duration: document.getElementById("duration").value,
        image: document.getElementById("image").value,
        description: document.getElementById("description").value,
        rating: parseFloat(document.getElementById("rating").value)
    };

    fetch(`${BASE_URL}/movies`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(movie)
    })
    .then(() => {
        alert("Movie Added ✅");
        loadMovies();
    });
}


// ❌ DELETE MOVIE
function deleteMovie(id) {
    fetch(`${BASE_URL}/movies/${id}`, {
        method: "DELETE"
    })
    .then(() => loadMovies());
}


// ✏️ EDIT MOVIE
function editMovie(id, oldTitle) {
    const newTitle = prompt("Enter new title:", oldTitle);

    fetch(`${BASE_URL}/movies/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title: newTitle })
    })
    .then(() => loadMovies());
}


// 📖 LOAD REVIEWS
function loadReviews(movieId) {

    fetch(`${BASE_URL}/reviews/${movieId}`)
        .then(res => res.json())
        .then(data => {

            const box = document.getElementById(`reviews-${movieId}`);
            box.innerHTML = "";

            data.forEach(r => {
                box.innerHTML += `
                    <div class="review-box">
                        <b>${r.username}</b> ⭐${r.rating}
                        <p>${r.reviewText}</p>

                        <button onclick="editReview(${r.id}, ${movieId}, '${r.reviewText}', ${r.rating})">
                            Edit
                        </button>

                        <button onclick="deleteReview(${r.id}, ${movieId})">
                            Delete
                        </button>
                    </div>
                `;
            });
        });
}


// 🗑️ DELETE REVIEW
function deleteReview(reviewId, movieId) {
    fetch(`${BASE_URL}/reviews/${reviewId}`, {
        method: "DELETE"
    })
    .then(() => loadReviews(movieId));
}


// 🚪 LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

function editReview(reviewId, movieId, oldText, oldRating) {

    const newText = prompt("Edit review:", oldText);
    if (!newText) return;

    const newRating = prompt("Enter rating (1-5):", oldRating);
    if (!newRating) return;

    fetch(`${BASE_URL}/reviews/${reviewId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            reviewText: newText,
            rating: parseInt(newRating)
        })
    })
    .then(() => {
        alert("Review Updated ✅");
        loadReviews(movieId);
    })
    .catch(err => console.error(err));
}

// LOAD ON START
loadMovies();