//arriere plan
function changeThemeDark() {
    const body = document.body;
    body.classList.toggle('mode-clair');
}

// changer de page
function changerPage(page) {
    window.location.href = page;
}

// recherche d'info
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

//search.html
$(document).ready(async function() {

    for (let i = 0; i < 5; i++) {

        const movieItem1 = document.createElement("div");
        movieItem1.classList.add("movie-item");
    }

    // BARRE DE RECHERCHE
    $(".resultats-recherche").hide();

    // Afficher les résultats au clic
    $("#recherche").focus(function() {
        $(".resultats-recherche").stop(true, true).slideDown(300);
    });

    // Filtrer les résultats pendant la saisie

    const recherche = await fetchPoster("input");

    $("#recherche").on("input", function() {

        let recherche = $(this).val().toLowerCase();

        $(".resultats-recherche").each(function() {

            let texte = $(this).text().toLowerCase();

            if (texte.includes(recherche)) {
                $(this).show();
            } else {
                $(this).hide();
            }

        });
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

        $(".resultats-recherche").show();

        $(".resultats-recherche").slideUp(300);

    });

});

const poster = document.getElementById("poster");

const movieList = document.getElementById("movieList");

//index.html

async function loadPoster(numList) {

    const films = [[
        "Inception",
        "Titanic",
        "Avatar",
    ],[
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
            
            const lien = document.createElement("button");

            lien.textContent = "Voir le film";

            lien.addEventListener("click", function() {
                changerPage("movie.html");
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

const showMore = document.getElementById('more');

if (showMore) {
    showMore.addEventListener('click', function() {
        loadPoster(1);
        this.style.display = "none";
    });
}
const monBouton = document.getElementById('sous-button');

if (monBouton) {
    monBouton.addEventListener('click', changeThemeDark);
}