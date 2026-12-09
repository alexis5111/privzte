import { changeThemeDark, changerPage } from "./general.js";

// Récupérer plusieurs films depuis OMDb
async function fetchPosterSearch(titre) {

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=a0fbb01&s=${encodeURIComponent(titre)}`
    );

    const data = await response.json();

    if (data.Response === "False") {
        console.log("Erreur :", data.Error);
        return [];
    }

    return data.Search || [];
}

// BARRE DE RECHERCHE
$(document).ready(function () {

    const panneau = $(".resultats-recherche");

    panneau.hide();

    // Afficher le panneau au clic
    $("#recherche").on("focus", function () {
        panneau.stop(true, true).slideDown(300);
    });

    // Rechercher pendant la saisie
    let rechercheActuelle = 0;

    $("#recherche").on("input", async function () {

        const titre = $(this).val().trim();
        const numeroRecherche = ++rechercheActuelle;

        // Vider les anciens résultats
        panneau.empty();

        if (titre.length < 2) {
            panneau.hide();
            return;
        }

        panneau.show();

        const films = await fetchPosterSearch(titre);

        // Éviter d'afficher une ancienne recherche
        if (numeroRecherche !== rechercheActuelle) return;

        if (films.length === 0) {
            panneau.html("<p>Aucun film trouvé.</p>");
            return;
        }

        // Afficher les films

        films.forEach(function (film) {

            const movieItem = $("<div>").addClass("movie-item");

            const poster = $("<img>")
            if (film.Poster !== "N/A") {
                poster.attr("src", film.Poster);
            } else {
                poster.attr("src", "https://placehold.co/100x150?text=No+Poster");
            }
            const titreFilm = $("<p>").text(film.Title);

            const annee = $("<span>").text(film.Year);

            const lien = document.createElement("button");

            lien.textContent = "Voir le film";
            lien.addEventListener("click", function () {

                console.log("Film sélectionné :", film);
                console.log("Identifiant IMDb :", film.imdbID);

                if (!film.imdbID) {
                    console.log("Erreur : identifiant IMDb introuvable");
                    return;
                }

                window.location.href = "movie.html?id=" + film.imdbID;

            });

            movieItem.append(poster, titreFilm, annee, lien);

            panneau.append(movieItem);

        });

    });


    // Fermer le panneau quand on clique ailleurs
    $(document).on("click", function (event) {

        if (!$(event.target).closest(".recherche-container").length) {
            panneau.slideUp(300);
        }

    });

});


const poster = document.getElementById("poster");

const movieList = document.getElementById("movieList");
