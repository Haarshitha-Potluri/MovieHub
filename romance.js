const container = document.getElementById("moviesContainer");
const BASE_URL = "http://localhost:8081";

fetch(`${BASE_URL}/movies/genre/Romance`)
    .then(res => res.json())
    .then(data => displayMovies(data));

function displayMovies(movies) {
    container.innerHTML = "";

    movies.forEach(movie => {

        const movieItem = document.createElement("div");
        movieItem.className = "movie-item";

        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${movie.image}">
            <h3>${movie.title}</h3>
            <p>${movie.rating}/10</p>
        `;

        card.onclick = () => openModal(movie);

        const reviewSection = document.createElement("div");
        reviewSection.className = "review-section";

        reviewSection.innerHTML = `
            <p class="review-count" id="count-${movie.id}">0 Reviews</p>
            <div class="review-box" id="reviews-${movie.id}"></div>
        `;

        movieItem.appendChild(card);
        movieItem.appendChild(reviewSection);
        container.appendChild(movieItem);

        loadReviews(movie.id);
    });
}

function loadReviews(movieId) {
    fetch(`${BASE_URL}/reviews/${movieId}`)
        .then(res => res.json())
        .then(data => displayReviews(movieId, data));
}

function displayReviews(movieId, reviews) {
    const box = document.getElementById(`reviews-${movieId}`);
    const count = document.getElementById(`count-${movieId}`);

    box.innerHTML = "";
    count.innerText = `${reviews.length} Reviews`;

    reviews.forEach(r => {
        box.innerHTML += `
            <div class="review-item">
                <b>${r.username}</b> ${"⭐".repeat(r.rating)}
                <p>${r.reviewText}</p>
            </div>
        `;
    });
}

function openModal(movie) {
    document.getElementById("movieModal").style.display = "block";

    document.getElementById("modalTitle").innerText = movie.title;
    document.getElementById("modalLang").innerText = movie.language;
    document.getElementById("modalCast").innerText = movie.cast;
    document.getElementById("modalDuration").innerText = movie.duration;
    document.getElementById("modalDesc").innerText = movie.description;
}

function goToGenre(page) {
    window.location.href = page;
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}
