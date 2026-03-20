const container = document.getElementById("moviesContainer");

const BASE_URL = "http://localhost:8081";


// 🎬 FETCH ACTION MOVIES
fetch(`${BASE_URL}/movies/genre/Action`)
    .then(res => res.json())
    .then(data => displayMovies(data));


// 🎬 DISPLAY MOVIES
function displayMovies(movies) {

    container.innerHTML = "";

    if (!movies || movies.length === 0) {
        container.innerHTML = "<h2>No movies found</h2>";
        return;
    }

    movies.forEach(movie => {

        const movieItem = document.createElement("div");
        movieItem.className = "movie-item";

        // 🎬 CARD
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${movie.image}">
            <h3>${movie.title}</h3>
            <p>${movie.rating}/10</p>
        `;

        card.onclick = () => openModal(movie);

        // 📖 REVIEW DISPLAY ONLY
        const reviewSection = document.createElement("div");
        reviewSection.className = "review-section";

        reviewSection.innerHTML = `
            <p class="review-count" id="count-${movie.id}">0 Reviews</p>
            <div class="review-box" id="reviews-${movie.id}"></div>
        `;

        movieItem.appendChild(card);
        movieItem.appendChild(reviewSection);
        container.appendChild(movieItem);

        // Load reviews
        loadReviews(movie.id);
    });
}


// 📖 LOAD REVIEWS FROM BACKEND
function loadReviews(movieId) {
    fetch(`${BASE_URL}/reviews/${movieId}`)
        .then(res => res.json())
        .then(data => displayReviews(movieId, data))
        .catch(err => console.error(err));
}


// 📦 DISPLAY REVIEWS
function displayReviews(movieId, reviews) {

    const box = document.getElementById(`reviews-${movieId}`);
    const count = document.getElementById(`count-${movieId}`);

    box.innerHTML = "";
    count.innerText = `${reviews.length} Reviews`;

    reviews.forEach(r => {

        const div = document.createElement("div");
        div.className = "review-item";

        div.innerHTML = `
            <b>${r.username}</b> ${"⭐".repeat(r.rating)}
            <p>${r.reviewText}</p>
        `;

        box.appendChild(div);
    });
}


// 🎬 MODAL
function openModal(movie) {
    document.getElementById("movieModal").style.display = "block";

    document.getElementById("modalTitle").innerText = movie.title;
    document.getElementById("modalLang").innerText = movie.language;
    document.getElementById("modalCast").innerText = movie.cast;
    document.getElementById("modalDuration").innerText = movie.duration;
    document.getElementById("modalDesc").innerText = movie.description;
}


// ❌ CLOSE MODAL
function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

function goToGenre(page) {
    if (page) {
        window.location.href = page;
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}