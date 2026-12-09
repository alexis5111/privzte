//arriere plan
export function changeThemeDark() {
    const body = document.body;
    body.classList.toggle('mode-clair');
}

// changer de page
export function changerPage(page) {
    window.location.href = page;
}

window.changerPage = changerPage;

// recherche d'info
export async function fetchPosterIndex(titre) {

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

// recherche d'info par ID
export async function fetchPosterById(id) {

    const response = await fetch(
        `https://www.omdbapi.com/?apikey=a0fbb01&i=${encodeURIComponent(id)}&plot=full`
    );

    const data = await response.json();

    if (data.Response === "False") {
        console.log("Erreur OMDb :", data.Error);
        return null;
    }

    return data;
}

const monBouton = document.getElementById('sous-button');

if (monBouton) {
    monBouton.addEventListener('click', changeThemeDark);
}