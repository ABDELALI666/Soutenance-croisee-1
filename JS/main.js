let plants = [];
let idEnModification = null;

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
    if (idEnModification === null) {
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
    } else {
        const plante = plants.find(p => p.id === idEnModification);
        plante.name = nom;
        plante.category = categorie;
        plante.exposition = exposition;
        plante.quantity = Number(quantite);
        plante.price = Number(prix);
        plante.image = image;

        idEnModification = null;
        document.querySelector("#formPlante button[type='submit']").textContent = "Enregistrer";
    }
    afficherPlantes(plants);
    event.target.reset();
});

function modifierPlante(id) {
    const plante = plants.find(p => p.id === id);

    document.getElementById("nom").value = plante.name;
    document.getElementById("categorieForm").value = plante.category;
    document.getElementById("exposition").value = plante.exposition;
    document.getElementById("quantite").value = plante.quantity;
    document.getElementById("prix").value = plante.price;
    document.getElementById("image").value = plante.image;

    idEnModification = id;
    document.querySelector("#formPlante button[type='submit']").textContent = "Mettre à jour";
    document.getElementById("section-formulaire").scrollIntoView();
}

document.getElementById("listePlantes").addEventListener("click", (event) => {
    const bouton = event.target.closest("button");
    if (!bouton) return;

    const id = bouton.dataset.id;

    if (bouton.dataset.action === "supprimer") {
        supprimerPlante(id);
    }

    if (bouton.dataset.action === "modifier") {
        modifierPlante(id);
    }
});

function supprimerPlante(id) {
    const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");
    if (!confirmation) return;

    plants = plants.filter(plante => plante.id !== id);
    afficherPlantes(plants);
}