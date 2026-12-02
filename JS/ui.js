function afficherPlantes(liste) {
    const conteneur = document.getElementById("listePlantes");

    const cartes = liste.map(plante => {
        const badge = plante.quantity <= 5
            ? '<span class="rounded bg-red-600 px-2 py-1 text-xs text-white">Stock critique</span>'
            : "";

        return `
            <article class="rounded-lg border border-gray-400 p-2 shadow transition hover:scale-105 bg-gray-100">
                <img src="${plante.image}" alt="${plante.name}" class="h-40 w-full rounded-lg object-cover">
                <h3 class="mt-2 font-semibold">${plante.name}</h3>
                <p>${plante.category}</p>
                <p>${plante.price} DH | Stock : ${plante.quantity}</p>                
                ${badge}
                <div class="mt-3 flex gap-2">
                    <button data-action="modifier" data-id="${plante.id}"
                        class="rounded bg-neutral-900 px-3 py-1 text-sm text-white hover:bg-green-700">
                        Modifier
                    </button>
                    <button data-action="supprimer" data-id="${plante.id}"
                        class="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-800">
                        Supprimer
                    </button>
                </div>
            </article>
        `;
    });

    conteneur.innerHTML = cartes.join("");
}