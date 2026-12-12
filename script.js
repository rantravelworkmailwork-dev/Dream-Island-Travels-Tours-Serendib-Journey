document.addEventListener("DOMContentLoaded", function () {
  const mapElement = document.getElementById("sri-lanka-map");
  if (!mapElement) return;

  const map = L.map("sri-lanka-map", { scrollWheelZoom: false }).setView([7.2, 80.7], 8);

  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 19,
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom'
  }).addTo(map);

  const routeStops = [
    { day: "Day 1 (11th)", title: "Bandaranaike Airport", coords: [7.1803, 79.8841],
      desc: "Meet your Dream Island Travels & Tours chauffeur and transfer to Sigiriya." },
    { day: "Days 1 – 2 (11th – 12th)", title: "Sigiriya", coords: [7.9570, 80.7603],
      desc: "Optional culture show, Habarana elephant safari, village tour and Ayurveda massage." },
    { day: "Day 3 (13th)", title: "Kandy", coords: [7.2906, 80.6337],
      desc: "Spice garden, Temple of the Tooth and a walk around Kandy Lake." },
    { day: "Days 4 – 5 (14th – 15th)", title: "Nuwara Eliya", coords: [6.9497, 80.7891],
      desc: "Botanical Garden, gem museum, tea factory, tea plantation and Ramboda Falls." },
    { day: "Days 6 – 7 (16th – 17th)", title: "Ella", coords: [6.8667, 81.0467],
      desc: "Scenic train ride, Little Adam’s Peak and Nine Arch Bridge." },
    { day: "Days 8 – 9 (18th – 19th)", title: "Yala", coords: [6.3725, 81.5160],
      desc: "Ravana Falls en route, evening leisure and an optional Yala safari." },
    { day: "Days 9 – 11 (19th – 21st)", title: "Down South", coords: [6.0100, 80.2494],
      desc: "Beach stay, Koggala Lagoon boat ride, sea turtle hatchery and Galle city tour." }
  ];

  const routeCoords = [];

  routeStops.forEach((stop, index) => {
    routeCoords.push(stop.coords);
    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<span>${index + 1}</span>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17]
    });
    const popupContent = `
      <div style="font-family: 'Jost', sans-serif; padding: 4px; max-width: 220px;">
        <span style="background:#0284c7; color:white; font-size:11px; font-weight:bold; padding:2px 8px; border-radius:10px;">${stop.day}</span>
        <h6 style="margin: 6px 0 2px 0; font-weight:800; color:#0f172a; font-size: 14px;">${stop.title}</h6>
        <p style="font-size:12px; margin-top:4px; color:#1e293b; line-height: 1.4;">${stop.desc}</p>
      </div>`;
    L.marker(stop.coords, { icon: customIcon }).addTo(map).bindPopup(popupContent);
  });

  const polyline = L.polyline(routeCoords, {
    color: '#a8843f', weight: 4, opacity: 0.9, dashArray: '6, 8'
  }).addTo(map);

  const fitMapBounds = () => {
    const paddingVal = window.innerWidth < 768 ? [15, 15] : [35, 35];
    map.fitBounds(polyline.getBounds(), { padding: paddingVal });
  };
  fitMapBounds();

  window.addEventListener('resize', () => { map.invalidateSize(); fitMapBounds(); });
});