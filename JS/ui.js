function afficherPlantes(liste) {
    const conteneur = document.getElementById("listePlantes");
//     if (liste.length === 0) {
//     conteneur.innerHTML = '<p class="col-span-full text-center text-gray-500">Aucune plante trouvée.</p>';
//     return;
// }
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
                <button data-action="modifier" data-id="${plante.id}" title="Modifier" class="flex-1 flex items-center justify-center rounded bg-green-800 px-3 py-1.5 text-white hover:bg-green-400 hover:text-black"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 pointer-events-none"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg></button>
                <button data-action="supprimer" data-id="${plante.id}" title="Supprimer" class="flex-1 flex items-center justify-center rounded bg-red-700 px-3 py-1.5 text-white hover:bg-red-500 hover:text-black"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 pointer-events-none"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></button>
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
//function afficherChargementMeteo() {
//  document.getElementById("meteo").innerHTML = '<p class="text-gray-500">Chargement...</p>';
//}
function afficherMeteo(meteo) {
    document.getElementById("meteo").innerHTML = `
        <p class="font-semibold">${meteo.ville}</p>
        <p>Température : ${meteo.temperature} °C</p>
        <p>Vent : ${meteo.vent} km/h</p>
        <p>Précipitations : ${meteo.pluie} mm</p>
        <p class="mt-2 rounded bg-green-100 p-2">${conseilMeteo(meteo.temperature, meteo.pluie)}</p>`
}
function afficherErreurMeteo(message) {
    document.getElementById("meteo").innerHTML = `<p class="rounded bg-red-100 p-2 text-red-700">${message}</p>`;
}
function conseilMeteo(temperature, pluie) {
    if (pluie > 0) return "Risque de pluie : réduire l'arrosage extérieur";
    if (temperature >= 32) return "Forte chaleur : surveiller l'hydratation";
    return "Conditions normales : arrosage habituel";
}