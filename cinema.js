//arriere plan
function changeThemeDark() {
    const body = document.body;
    body.classList.toggle('mode-clair');
}


$(document).ready(function() {

    // MENU DEROULANT

    $(".sous-button").hide();

    $(".button").mouseenter(function() {
        $(".sous-button").stop(true, true).slideDown(300);
    });

    $(".menu").mouseleave(function() {
        $(".sous-button").stop(true, true).slideUp(300);
    });


    // BARRE DE RECHERCHE

    $(".resultats-recherche").hide();

    // Afficher les résultats au clic
    $("#recherche").focus(function() {
        $(".resultats-recherche").stop(true, true).slideDown(300);
    });

    // Filtrer les résultats pendant la saisie
    $("#recherche").on("input", function() {

        let recherche = $(this).val().toLowerCase();

        $(".resultats-recherche a").each(function() {

            let texte = $(this).text().toLowerCase();

            if (texte.includes(recherche)) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });

        $(".resultats-recherche").stop(true, true).slideDown(300);

    });

    // Fermer les résultats quand on clique ailleurs
    $(document).click(function(event) {

        if (!$(event.target).closest(".recherche-container").length) {
            $(".resultats-recherche").slideUp(300);
        }

    });

    // Vider la recherche après avoir cliqué sur un résultat
    $(".resultats-recherche a").click(function() {

        $("#recherche").val("");

        $(".resultats-recherche a").show();

        $(".resultats-recherche").slideUp(300);

    });

});

const poster = document.getElementById("poster");

const movieList = document.getElementById("movieList");

async function fetchPoster(titre) {

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=a0fbb01&t=${encodeURIComponent(titre)}`
    );

    const data = await response.json();

    if (data.Response === "False") {
        console.log("Erreur :", data.Error);
        return null;
    }

    return data;
}

async function loadPoster() {

    const films = [
        "Inception",
        "Titanic",
        "Avatar",
        "Interstellar",
        "Joker",
        "The Matrix",
        "Gladiator",
        "Shrek",
        "Batman",
        "Toy Story"
    ];

    for (const film of films) {

        const data = await fetchPoster(film);

        if (data && data.Poster !== "N/A") {

            const movieItem = document.createElement("div");
            movieItem.classList.add("movie-item");

            const titre = document.createElement("h3");
            titre.textContent = data.Title;

            const img = document.createElement("img");
            img.src = data.Poster;
            img.alt = "Poster de " + data.Title;
            img.width = 200;

            const description = document.createElement("p");
            description.textContent = data.Plot;

            movieItem.appendChild(titre);
            movieItem.appendChild(img);
            movieItem.appendChild(description);

            movieList.appendChild(movieItem);
        }
    }
}

loadPoster();

const monBouton = document.getElementById('sous-button');
monBouton.addEventListener('click', changeThemeDark);