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

