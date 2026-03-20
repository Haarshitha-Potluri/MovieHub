const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.addEventListener("DOMContentLoaded", () => {
        document.querySelector(".logo").innerText += ` | ${user.name}`;
    });
}

const movies = [
    {
        title: "Inception",
        rating: 8.8,
        language: "English",
        cast: "Leonardo DiCaprio",
        duration: "148 min",
        desc: "A thief enters dreams to steal secrets.",
        reviews: ["Amazing!", "Mind-blowing"],
        genre: "Sci-Fi",
        image: "https://image.tmdb.org/t/p/original/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg"
    },
    {
        title: "RRR",
        rating: 8.7,
        language: "Telugu",
        cast: "NTR, Ram Charan",
        duration: "182 min",
        desc: "Two revolutionaries fight British rule.",
        reviews: ["Powerful!", "Epic"],
        genre: "Action",
        image: "https://s3.amazonaws.com/nightjarprod/content/uploads/sites/192/2022/12/30115212/nEufeZlyAOLqO2brrs0yeF1lgXO-scaled.jpg"
    },
    {
        title: "Interstellar",
        rating: 8.6,
        language: "English",
        cast: "Matthew McConaughey",
        duration: "169 min",
        desc: "A journey through space and time.",
        reviews: ["Emotional", "Masterpiece"],
        genre: "Sci-Fi",
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/hd/297acd129204217.616629e21fe76.png"
    },
    {
        title: "KGF",
        rating: 8.4,
        language: "Kannada",
        cast: "Yash",
        duration: "155 min",
        desc: "Rise of a gangster.",
        reviews: ["Mass", "Super"],
        genre: "Action",
        image: "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/9214f774284099.5c2a29444db19.png"
    },
    {
        title: "Titanic",
        rating: 7.8,
        language: "English",
        cast: "Leonardo DiCaprio",
        duration: "195 min",
        desc: "A tragic love story.",
        reviews: ["Emotional", "Classic"],
        genre: "Romance",
        image: "https://www.themoviedb.org/t/p/original/As0zX43h3w6kD2NS4uVHu9HKdEh.jpg"
    }
];

const container = document.getElementById("moviesContainer");

// Display movies
function displayMovies(list) {
    container.innerHTML = "";

    list.forEach((movie, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
    <img src="${movie.image}">
    <h3>${movie.title}</h3>
    <p>${movie.rating}/10</p>
`;

        card.onclick = () => openModal(movie);
        container.appendChild(card);
    });
}

displayMovies(movies);

// Modal
function openModal(movie) {
    document.getElementById("movieModal").style.display = "block";

    document.getElementById("modalTitle").innerText = movie.title;
    document.getElementById("modalLang").innerText = movie.language;
    document.getElementById("modalCast").innerText = movie.cast;
    document.getElementById("modalDuration").innerText = movie.duration;
    document.getElementById("modalDesc").innerText = movie.desc;

    const reviewsList = document.getElementById("modalReviews");
    reviewsList.innerHTML = "";
    movie.reviews.forEach(r => {
        const li = document.createElement("li");
        li.innerText = r;
        reviewsList.appendChild(li);
    });
}

function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

function navigateGenre(page) {
    if (page !== "") {
        window.location.href = page;
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// Search
document.getElementById("search").addEventListener("input", function () {
    const value = this.value.toLowerCase();
    const filtered = movies.filter(m => m.title.toLowerCase().includes(value));
    displayMovies(filtered);
}
);