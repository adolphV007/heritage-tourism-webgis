const map = L.map('map').setView([41.89, 12.49], 13);

// Antique basemap
const baseLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'Map data © OpenStreetMap contributors'
}).addTo(map);

let heritageLayer = L.layerGroup().addTo(map);

fetch('data/heritage_sites.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(site => {
            const marker = L.marker([site.lat, site.lng]).bindPopup(`
                <h3>${site.name}</h3>
                <img src="${site.image}" width="200px"/>
                <p>${site.history}</p>
                <a href="https://www.google.com/maps/search/?api=1&query=${site.lat},${site.lng}" target="_blank">
                    <button class="navigate-btn">Navigate Here</button>
                </a>
            `);
            heritageLayer.addLayer(marker);
        });
    });

document.getElementById('toggleHeritage').addEventListener('change', function () {
    if (this.checked) {
        map.addLayer(heritageLayer);
    } else {
        map.removeLayer(heritageLayer);
    }
});
