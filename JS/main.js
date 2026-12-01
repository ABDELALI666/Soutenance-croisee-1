let plants = [];

async function init() {
    plants = await chargerPlantes();
    console.log(plants);
    afficherPlantes(plants);
}

init();
