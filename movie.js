import { fetchPosterById, changeThemeDark, changerPage } from "./general.js";

// Récupérer l'identifiant du film dans l'URL
const params = new URLSearchParams(window.location.search);
const idFilm = params.get("id");

// Récupérer les éléments HTML
const titre = document.getElementById("titre");
const poster = document.getElementById("poster");

const annee = document.getElementById("annee");
const genre = document.getElementById("genre");
const realisateur = document.getElementById("realisateur");
const acteurs = document.getElementById("acteurs");
const duree = document.getElementById("duree");
const synopsis = document.getElementById("synopsis");
const note = document.getElementById("note");

// Charger les informations du film
async function afficherFilm() {

    if (!idFilm) {
        titre.textContent = "Aucun film sélectionné.";
        return;
    }

    const data = await fetchPosterById(idFilm);

    if (!data) {
        titre.textContent = "Film introuvable.";
        return;
    }

    titre.textContent = data.Title;

    if (data.Poster !== "N/A") {
        poster.src = data.Poster;
    } else {
        poster.src = "";
    }

    poster.alt = "Affiche de " + data.Title;

    annee.textContent = "Année : " + data.Year;
    genre.textContent = "Genre : " + data.Genre;
    realisateur.textContent = "Réalisateur : " + data.Director;
    acteurs.textContent = "Acteurs : " + data.Actors;
    duree.textContent = "Durée : " + data.Runtime;
    synopsis.textContent = "Synopsis : " + data.Plot;
    note.textContent = "Note IMDb : " + data.imdbRating;

}

afficherFilm();