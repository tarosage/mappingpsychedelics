   
   
   //load mapbox customized tiles
   mapboxgl.accessToken = 'pk.eyJ1IjoidGFyb3NhZ2UiLCJhIjoiY21semloeDZwMDc3ZzNlcTJ0ZmNvYjZ3eiJ9.gz6DoGzeLKlwzKzmeDveUQ';
    const map = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/tarosage/cmm2drdm3000301rde2le4kls',
        projection: 'globe', 
        zoom: 1, 
        center: [30, 15] 
    });

    map.addControl(new mapboxgl.NavigationControl());
    map.scrollZoom.disable();

    map.on('style.load', () => {
        map.setFog({}); // Set the default atmosphere style
    });

//custom marker icon

          var mushroomMarker = L.icon({
               iconUrl: 'mushroommarker.png',
               iconSize: [38, 38],
               iconAnchor: [19, 38],
               popupAnchor: [0, -38]
          });


//adding locations to the map, needed to troubleshoot with chatGPT here
fetch('data/researchinstitutes.json')
  .then(response => response.json())
  .then(data => {

    L.geoJSON(data, {
      // turn each Point feature into a marker
      pointToLayer: function (feature, latlng) {
        return L.marker(latlng, { icon: mushroomMarker });
      },

      // attach popups using properties from JSON file
      onEachFeature: function (feature, layer) {
  const p = feature.properties;

  const popupHTML = `
  <strong>${p.Institution}</strong><br>
    <em>${p.About}</em><br><br>
`;

  layer.bindPopup(popupHTML);
}

    }).addTo(map);

  })
  .catch(err =>
    console.error('Error', err)
  );