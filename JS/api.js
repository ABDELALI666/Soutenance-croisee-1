export async function chargerPlantes() {
    const response = await fetch("plants.json");
    if (!response.ok) {
        throw new Error("Impossible de charger plants.json");
    }
    const data = await response.json();
    return data.plants;
}