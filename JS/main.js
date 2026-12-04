let plants = [];
let idEnModification = null;
function mettreAJourAffichage() {
    afficherPlantes(obtenirListeAffichee());
    afficherKPIs(plants);
}
async function init() {
    plants = await chargerPlantes();
    mettreAJourAffichage()
}init()
const boutonForm = document.querySelector("#formPlante button[type='submit']")
const regexNom = /^.{2,50}$/;
const regexQuantite = /^\d+$/;
const regexPrix = /^\d+(\.\d{1,2})?$/;
const regexImage = /^(https?:\/\/\S+)?$/;
function verifier(erreurId, estValide, message) {
    document.getElementById(erreurId).textContent = estValide ? "" : message;
    return estValide;
}
document.getElementById("formPlante").addEventListener("submit", (event) => {event.preventDefault();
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
    if (!(nomOk && categorieOk && expositionOk && quantiteOk && prixOk && imageOk)) return
    if (idEnModification === null) {
        plants.unshift({
            id: crypto.randomUUID(),
            name: nom,
            scientificName: "",
            category: categorie,
            exposition: exposition,
            quantity: Number(quantite),
            price: Number(prix),
            image: image})
    } else {
        const plante = plants.find(p => p.id === idEnModification);
        plante.name = nom;
        plante.category = categorie;
        plante.exposition = exposition;
        plante.quantity = Number(quantite);
        plante.price = Number(prix);
        plante.image = image;
        idEnModification = null;
        boutonForm.textContent = "Enregistrer";}
    ///////////////////////
    mettreAJourAffichage();
    event.target.reset()}
)
function modifierPlante(id){const plante = plants.find(p => p.id === id)
    document.getElementById("nom").value = plante.name;
    document.getElementById("categorieForm").value = plante.category;
    document.getElementById("exposition").value = plante.exposition;
    document.getElementById("quantite").value = plante.quantity;
    document.getElementById("prix").value = plante.price;
    document.getElementById("image").value = plante.image;
    idEnModification = id;
    boutonForm.textContent = "Mettre à jour";
    document.getElementById("section-formulaire").scrollIntoView();
}
function supprimerPlante(id) {
    if (!confirm("Voulez-vous vraiment supprimer cette plante ?")) return;
    plants = plants.filter(p => p.id !== id);
    ///////////////////////
    mettreAJourAffichage();
}
document.getElementById("listePlantes").addEventListener("click", (event) => {
    const bouton = event.target.closest("button");
    if (!bouton) return;
    const id = bouton.dataset.id;
    if (bouton.dataset.action === "supprimer") supprimerPlante(id);
    if (bouton.dataset.action === "modifier") modifierPlante(id);}
)
document.getElementById("chercherMeteo").addEventListener("click", async () => {
    const ville = document.getElementById("ville").value.trim();
    if(ville === "") {
        afficherErreurMeteo("Veuillez saisir une ville");
        return}
//afficherChargementMeteo()
    try{const meteo = await chargerMeteo(ville)
        afficherMeteo(meteo);
    }catch(error){
        afficherErreurMeteo(error.message);}}
)
function obtenirListeAffichee() {
    const texte = document.getElementById("recherche").value.trim().toLowerCase();
    const categorie = document.getElementById("categorie").value;
    const tri = document.getElementById("tri").value;

    const resultat = plants.filter(p => {
        const texteOk = p.name.toLowerCase().includes(texte)//|| p.scientificName.toLowerCase().includes(texte);
        const categorieOk = categorie === "" || p.category === categorie;
        return texteOk && categorieOk;
    });
    if (tri === "nom-asc") resultat.sort((a, b) => a.name.localeCompare(b.name));
    if (tri === "nom-desc") resultat.sort((a, b) => b.name.localeCompare(a.name));
    if (tri === "prix-asc") resultat.sort((a, b) => a.price - b.price);
    if (tri === "prix-desc") resultat.sort((a, b) => b.price - a.price);
    if (tri === "quantite-asc") resultat.sort((a, b) => a.quantity - b.quantity);
    if (tri === "quantite-desc") resultat.sort((a, b) => b.quantity - a.quantity);
    return resultat;
}
document.getElementById("recherche").addEventListener("input", mettreAJourAffichage);
document.getElementById("categorie").addEventListener("change", mettreAJourAffichage);
document.getElementById("tri").addEventListener("change", mettreAJourAffichage);