
(function() {

  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');

  var machine = (window.sgaMachines || []).find(function(m) {
    return m.id === id;
  });

  function setText(id, value) {
    document.getElementById(id).textContent = value;
  }

  function renderFields(id, fields) {

    var container = document.getElementById(id);
    container.replaceChildren();

    fields.forEach(function(field) {

      var label = document.createElement('dt');
      label.textContent = field.label;

      var value = document.createElement('dd');
      value.textContent = field.value ?? 'Not Documented';

      container.append(label, value);

    });

  }

  // Missing record handling
  if (!machine) {

    setText('record-title', 'Machine Record Not Found');
    setText('record-id', id || 'No Record ID');
    setText(
      'record-verification',
      'The requested machine record could not be located.'
    );

    document.querySelector('.record-main').hidden = true;
    document.querySelector('.record-secondary').hidden = true;

    return;

  }

  // Record heading
  document.title = machine.id + ' — SGA';

  setText(
    'record-title',
    machine.title || machine.type + ' Vending Machine'
  );

  setText('record-id', machine.id);

  // Machine information
  renderFields('record-fields', [

    {
      label: 'Location',
      value: machine.city + ', ' + machine.state
    },
    {
      label: 'Machine Type',
      value: machine.type
    },
    {
      label: 'Status',
      value: machine.status
    },
    {
      label: 'Date Documented',
      value: machine.date
    }

  ]);

 // Machine specifications
renderFields('record-specifications', [

  {
    label: 'Total Slots',
    value: machine.slots
  },
  {
    label: 'Sticker Slots',
    value: machine.stickerSlots
  },
  {
    label: 'Vend Price',
    value: machine.price
  }

]);

  // Observations
  setText(
    'record-observations',
    machine.notes || 'No observations recorded.'
  );

  // Machine location map
var mapElement = document.getElementById('machine-location-map');
var directions = document.getElementById('machine-directions');

var validLocation =
  machine.lat != null &&
  machine.lon != null &&
  machine.lat !== '' &&
  machine.lon !== '' &&
  Number.isFinite(Number(machine.lat)) &&
  Number.isFinite(Number(machine.lon)) &&
  Math.abs(Number(machine.lat)) <= 90 &&
  Math.abs(Number(machine.lon)) <= 180;

if (validLocation) {

  var lat = Number(machine.lat);
  var lon = Number(machine.lon);

  var exactLocation = machine.locationAccuracy === 'exact';

  setText(
    'machine-location-accuracy',
    exactLocation
      ? 'Documented machine location'
      : 'Approximate machine location'
  );

  directions.href =
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent(lat + ',' + lon);

  directions.hidden = false;

  if (typeof L !== 'undefined') {

    var locationMap = L.map('machine-location-map', {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true
    }).setView(
      [lat, lon],
      exactLocation ? 17 : 14
    );

L.tileLayer(
  'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }
).addTo(locationMap);

    var spiderIcon = L.divIcon({
      className: 'machine-location-marker',
      html: '<img src="assets/icons/SGA-spider.svg" alt="Machine location">',
      iconSize: [40, 50],
      iconAnchor: [20, 25]
    });

    var marker = L.marker([lat, lon], {
      icon: spiderIcon,
      title: machine.id
    }).addTo(locationMap);

    // Load independently animated spider components
    fetch('assets/icons/SGA-spider-animated.svg')
      .then(function(response) {
        if (!response.ok) throw new Error('SVG unavailable');
        return response.text();
      })
      .then(function(source) {

        var parsed = new DOMParser()
          .parseFromString(source, 'image/svg+xml');

        if (parsed.querySelector('parsererror')) {
          throw new Error('Invalid SVG');
        }

        var spider = document.importNode(
          parsed.documentElement,
          true
        );

        spider.setAttribute('width', '40');
        spider.setAttribute('height', '50');
        spider.setAttribute('class', 'sga-animated-spider');
        spider.setAttribute('overflow', 'visible');

        spider.querySelectorAll('defs, title')
          .forEach(function(el) {
            el.remove();
          });

        spider.querySelectorAll('g[id]')
          .forEach(function(part) {
            part.setAttribute(
              'class',
              'spider-part ' + part.id
            );
            part.removeAttribute('id');
          });

        spider.querySelectorAll('path')
          .forEach(function(path) {
            path.removeAttribute('class');
            path.setAttribute('fill', '#FFD700');
          });

        var markerElement = marker.getElement();

        if (markerElement) {
          markerElement.replaceChildren(spider);
        }

      })
      .catch(function(err) {
        console.warn('Using static location marker:', err);
      });

  } else {

    mapElement.textContent = 'Map temporarily unavailable.';

  }

} else {

  mapElement.textContent = 'Location not documented.';

  setText(
    'machine-location-accuracy',
    'Coordinates are not available for this record.'
  );

}

  // Development verification
  setText(
    'record-verification',
    'Development preview only. This is not an officially verified machine record.'
  );

  // Photograph viewer
  var lightbox = document.getElementById('record-lightbox');
  var lightboxImage = document.getElementById('record-lightbox-image');

  function openPhoto(photo) {

    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt || 'Machine photograph';

    setText(
      'record-lightbox-caption',
      photo.caption || ''
    );

    lightbox.showModal();

  }

  document.getElementById('record-lightbox-close')
    .addEventListener('click', function() {
      lightbox.close();
    });

  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.close();
    }
  });

  function createPhoto(photo) {

    var img = document.createElement('img');

    img.src = photo.src;
    img.alt = photo.alt || 'Machine photograph';
    img.style.cursor = 'zoom-in';
    img.tabIndex = 0;

    img.addEventListener('click', function() {
      openPhoto(photo);
    });

    img.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPhoto(photo);
      }
    });

    return img;

  }

  // Primary photograph
  if (machine.primaryPhoto && machine.primaryPhoto.src) {

    document.getElementById('record-primary-photo')
      .replaceChildren(createPhoto(machine.primaryPhoto));

    setText(
      'record-photo-caption',
      machine.primaryPhoto.caption || 'Primary Machine Photograph'
    );

  }

  // Additional photographs
  if (machine.detailImages && machine.detailImages.length) {

    document.getElementById('record-details-panel').hidden = false;

    var grid = document.getElementById('record-detail-grid');

    machine.detailImages.forEach(function(photo) {
      grid.appendChild(createPhoto(photo));
    });

  }

})();
