function afficherPlantes(liste) {
    const conteneur = document.getElementById("listePlantes");
    const cartes = liste.map(plante => {
    const badge = plante.quantity <= 5 ? '<span class="rounded-xl bg-gray-800 px-2 py-1 text-xs text-white">Stock critique</span>' : "";
    return `<article class="rounded-lg border border-gray-400 p-2 shadow transition hover:scale-105 bg-gray-100">
                <div class="relative">
                    <img src="${plante.image}" alt="${plante.name}" class="h-40 w-full rounded-lg object-cover">
                    <span class="absolute right-1 top-1 rounded-xl bg-gray-200 px-2 py-1 text-xs">${plante.category}</span>
                </div>
                <div class="mt-2 flex items-center justify-between">
                 <h3 class="font-bold">${plante.name}</h3>${badge}
                </div>
                <h1>${plante.exposition}</h1>
                <p>${plante.price} DH | Stock : ${plante.quantity}</p>
                <div class="mt-3 flex gap-2">
                <button data-action="modifier" data-id="${plante.id}" class="flex-1 rounded bg-green-800 px-3 py-1 text-sm text-white hover:bg-green-400 hover:text-black">Modifier</button>
                <button data-action="supprimer"data-id="${plante.id}" class="flex-1 rounded bg-red-700 px-3 py-1 text-sm text-white hover:bg-red-500 hover:text-black">Supprimer</button>
                </div>
            </article>` });
    conteneur.innerHTML = cartes.join("");
}
function afficherKPIs(liste) {
    const enStock = liste.filter(p => p.quantity > 0);
    const totalQuantite = liste.reduce((somme, p) => somme + p.quantity, 0);
    const valeurTotale = liste.reduce((somme, p) => somme + p.quantity * p.price, 0);
    document.getElementById("totalPlantes").textContent = enStock.length;
    document.getElementById("totalQuantite").textContent = totalQuantite;
    document.getElementById("valeurTotale").textContent = valeurTotale.toFixed(2) + " DH";
}
function conseilMeteo(temperature, pluie) {
    if (pluie > 0) return "Risque de pluie : réduire l'arrosage extérieur";
    if (temperature >= 32) return "Forte chaleur : surveiller l'hydratation";
    return "Conditions normales : arrosage habituel";
}

function afficherMeteo(meteo) {
    document.getElementById("meteo").innerHTML = `
        <p class="font-semibold">${meteo.ville}</p>
        <p>Température : ${meteo.temperature} °C</p>
        <p>Vent : ${meteo.vent} km/h</p>
        <p>Précipitations : ${meteo.pluie} mm</p>
        <p class="mt-2 rounded bg-green-100 p-2">${conseilMeteo(meteo.temperature, meteo.pluie)}</p>
    `;
}

function afficherChargementMeteo() {
    document.getElementById("meteo").innerHTML = '<p class="text-gray-500">Chargement...</p>';
}

function afficherErreurMeteo(message) {
    document.getElementById("meteo").innerHTML = `<p class="rounded bg-red-100 p-2 text-red-700">${message}</p>`;
}