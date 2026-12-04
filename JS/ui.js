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
                <p>${plante.exposition}</p>
                <p>${plante.price} DH | Stock : ${plante.quantity}</p>
                <div class="mt-3 flex gap-2">
                <button data-action="modifier" data-id="${plante.id}" class="flex-1 flex items-center justify-center rounded bg-green-800 px-3 py-1.5 text-white hover:bg-green-400 hover:text-black"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 pointer-events-none"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" /></svg></button>
                <button data-action="supprimer" data-id="${plante.id}" class="flex-1 flex items-center justify-center rounded bg-red-700 px-3 py-1.5 text-white hover:bg-red-500 hover:text-black"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-5 h-5 pointer-events-none"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" /></svg></button>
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
        <p class="mb-3 text-lg font-bold text-neutral-800">${meteo.ville}</p>
        
        <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
            <!-- Carte Température -->
            <div class="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-100 p-4 shadow-sm">
                <div class="rounded-full bg-orange-100 p-3 text-orange-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                    </svg>
                </div>
                <span class="text-2xl font-bold text-neutral-900">${meteo.temperature} °C</span>
            </div>

            <!-- Carte Vent -->
            <div class="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-100 p-4 shadow-sm">
                <div class="rounded-full bg-teal-100 p-3 text-teal-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 9h10.5a2.25 2.25 0 1 0-2.12-3M3.75 12h13.5a2.25 2.25 0 1 1-2.12 3M3.75 15h6.75a2.25 2.25 0 1 1-2.12 3" />
                    </svg>
                </div>
                <span class="text-2xl font-bold text-neutral-900">${meteo.vent} km/h</span>
            </div>

            <!-- Carte Précipitations -->
            <div class="flex items-center gap-4 rounded-lg border border-gray-200 bg-gray-100 p-4 shadow-sm">
                <div class="rounded-full bg-blue-100 p-3 text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="h-10 w-10">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 0 0 4.5 4.5H18a3.75 3.75 0 0 0 1.332-7.257 3 3 0 0 0-3.758-3.848 5.25 5.25 0 0 0-10.233 2.33A4.502 4.502 0 0 0 2.25 15Zm6.75 4.5v2.25m3-2.25v2.25m3-2.25v2.25" />
                    </svg>
                </div>
                <span class="text-2xl font-bold text-neutral-900">${meteo.pluie} mm</span>
            </div>
        </div>

        <p class="mt-4 rounded bg-green-100 p-3 font-medium text-green-900">${conseilMeteo(meteo.temperature, meteo.pluie)}</p>
    `;
}
function afficherErreurMeteo(message) {
    document.getElementById("meteo").innerHTML = `<p class="rounded bg-red-100 p-2 text-red-700">${message}</p>`;
}
function conseilMeteo(temperature, pluie) {
    if (pluie > 0) return "Risque de pluie : réduire l'arrosage extérieur";
    if (temperature >= 32) return "Forte chaleur : surveiller l'hydratation";
    return "Conditions normales : arrosage habituel";
}