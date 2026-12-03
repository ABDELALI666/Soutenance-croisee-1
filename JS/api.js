async function chargerPlantes() {
    const response = await fetch("plants.json");
    const data = await response.json();
    return data.plants;
}
async function chargerMeteo(ville) {
    const urlVille = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr`;
    const reponseVille = await fetch(urlVille);
    const dataVille = await reponseVille.json();

    if (!dataVille.results) {
        throw new Error("Ville introuvable");
    }

    const { latitude, longitude, name } = dataVille.results[0];

    const urlMeteo = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`;
    const reponseMeteo = await fetch(urlMeteo);

    if (!reponseMeteo.ok) {
        throw new Error("Erreur réseau");
    }

    const dataMeteo = await reponseMeteo.json();

    return {
        ville: name,
        temperature: dataMeteo.current.temperature_2m,
        vent: dataMeteo.current.wind_speed_10m,
        pluie: dataMeteo.current.precipitation
    };
}