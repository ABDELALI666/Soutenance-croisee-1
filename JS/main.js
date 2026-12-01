let plants = [];

async function init() {
    plants = await chargerPlantes();
    afficherPlantes(plants);
}

init();