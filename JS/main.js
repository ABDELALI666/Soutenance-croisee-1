import { chargerPlantes } from "./api.js";
import { afficherPlantes, afficherKPIs } from "./ui.js";

let plants = [];

async function init() {
    try {
        plants = await chargerPlantes();
        afficherPlantes(plants);
        afficherKPIs(plants);
    } catch (error) {
        console.error(error.message);
    }
}

init();