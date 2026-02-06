
mapboxgl.accessToken = "";
const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: [80.2707, 13.0827], 
  zoom: 10
});

const properties = [
  {
    title: "Luxury Apartment",
    type: "apartment",
    city: "Chennai",
    price: "₹75L",
    coords: [80.2707, 13.0827],
    image: "https://via.placeholder.com/400x250"
  },
  {
    title: "Beach Villa",
    type: "villa",
    city: "Chennai",
    price: "₹2Cr",
    coords: [80.2907, 13.0427],
    image: "https://via.placeholder.com/400x250"
  }
];

let markers = [];

// Load Properties
function loadProperties(data) {

  document.getElementById("propertyList").innerHTML = "";

  markers.forEach(m => m.remove());
  markers = [];

  data.forEach(p => {

    // Gallery Card
    document.getElementById("propertyList").innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card property-card">
          <img src="${p.image}" class="card-img-top">
          <div class="card-body">
            <h5>${p.title}</h5>
            <p>${p.city} | ${p.price}</p>
          </div>
        </div>
      </div>
    `;

    // Map Marker
    const marker = new mapboxgl.Marker()
      .setLngLat(p.coords)
      .setPopup(new mapboxgl.Popup().setHTML(`<h6>${p.title}</h6><p>${p.price}</p>`))
      .addTo(map);

    markers.push(marker);
  });

}

// Filter Function
function filterProperties() {

  const city = document.getElementById("searchInput").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;

  const filtered = properties.filter(p => {

    const matchCity = p.city.toLowerCase().includes(city);
    const matchType = type === "all" || p.type === type;

    return matchCity && matchType;
  });

  loadProperties(filtered);
}

// Initial Load
loadProperties(properties);
