let plants = [];

async function init() {
    plants = await chargerPlantes();
    console.log(plants);
    afficherPlantes(plants);
}
init();

const regexNom = /^.{2,50}$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexImage = /^(https?:\/\/\S+)?$/;

function verifier(erreurId, estValide, message) {
    document.getElementById(erreurId).textContent = estValide ? "" : message;
    return estValide;
}

document.getElementById("formPlante").addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const categorie = document.getElementById("categorieForm").value;
    const exposition = document.getElementById("exposition").value;
    const quantite = document.getElementById("quantite").value.trim();
    const prix = document.getElementById("prix").value.trim();
    const image = document.getElementById("image").value.trim();

    const nomOk = verifier("erreurNom", regexNom.test(nom), "Nom invalide (2 à 50 caractères)");
    const categorieOk = verifier("erreurCategorie", categorie !== "", "Choisissez une catégorie");
    const expositionOk = verifier("erreurExposition", exposition !== "", "Choisissez une exposition");
    const quantiteOk = verifier("erreurQuantite", regexQuantite.test(quantite), "Quantité : nombre entier positif");
    const prixOk = verifier("erreurPrix", regexPrix.test(prix), "Prix : nombre positif");
    const imageOk = verifier("erreurImage", regexImage.test(image), "URL invalide");

    if (!(nomOk && categorieOk && expositionOk && quantiteOk && prixOk && imageOk)) {
        return;
    }

    plants.unshift({
        id: crypto.randomUUID(),
        name: nom,
        scientificName: "",
        category: categorie,
        exposition: exposition,
        quantity: Number(quantite),
        price: Number(prix),
        image: image
    });

    afficherPlantes(plants);
    event.target.reset();
});