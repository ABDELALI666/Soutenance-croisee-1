function afficherPlantes(liste) {
    const conteneur = document.getElementById("listePlantes");

    const cartes = liste.map(plante => {
        const badge = plante.quantity <= 5
            ? '<span class="rounded bg-red-600 px-2 py-1 text-xs text-white">Stock critique</span>'
            : "";

        return `
            <article class="rounded border border-gray-300 p-3">
                <img src="${plante.image}" alt="${plante.name}" class="h-40 w-full rounded object-cover">
                <h3 class="mt-2 font-semibold">${plante.name}</h3>
                <p class="text-sm text-gray-500">${plante.scientificName}</p>
                <p>${plante.category}</p>
                <p>${plante.price} DH | Stock : ${plante.quantity}</p>
                ${badge}
            </article>
        `;
    });

    conteneur.innerHTML = cartes.join("");
}