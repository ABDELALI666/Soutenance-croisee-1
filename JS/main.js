let plants = [];

async function init() {
    plants = await chargerPlantes();
    console.log(plants);
}

init();