import { fetchPosterIndex, changeThemeDark, changerPage } from "./general.js";
//index.html

async function loadPoster(numList) {

    const films = [
        [
            "Inception",
            "Titanic",
            "Avatar",
        ],
        [
            "Interstellar",
            "Joker",
            "The Matrix",
            "Gladiator",
            "Shrek",
            "Batman",
            "Deadpool",
        ],
    ];

    for (const film of films[numList]) {

        const data = await fetchPosterIndex(film);

        if (data && data.Poster !== "N/A") {

            const movieItem = document.createElement("div");

            const titre = document.createElement("h3");
            titre.textContent = data.Title;

            const img = document.createElement("img");
            img.src = data.Poster;
            img.alt = "Poster de " + data.Title;
            img.width = 200;

            const lien = document.createElement("button");
            lien.textContent = "Voir le film";

            lien.addEventListener("click", function () {

                console.log("Film sélectionné :", data);
                console.log("Identifiant IMDb :", data.imdbID);

                if (!data.imdbID) {
                    console.log("Erreur : identifiant IMDb introuvable");
                    return;
                }

                window.location.href = "movie.html?id=" + data.imdbID;

            });
            lien.addEventListener("click", function () {
                fetchPosterSearch(data.Poster);
            });

            const description = document.createElement("p");
            description.textContent = data.Plot;

            movieItem.appendChild(titre);
            movieItem.appendChild(img);
            movieItem.appendChild(description);
            movieItem.appendChild(lien);

            movieList.appendChild(movieItem);
        }
    }
}

if (movieList) {
    loadPoster(0);
}

const showMore = document.getElementById("more");

if (showMore) {
    showMore.addEventListener("click", function () {
        loadPoster(1);
        this.style.display = "none";
    });
}
const monBouton = document.getElementById('sous-button');

if (monBouton) {
    monBouton.addEventListener('click', changeThemeDark);
}