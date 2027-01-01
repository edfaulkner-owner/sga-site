
(function() {

  function validCoordinates(lat, lon) {

    return (
      lat != null &&
      lon != null &&
      String(lat).trim() !== '' &&
      String(lon).trim() !== '' &&
      Number.isFinite(Number(lat)) &&
      Number.isFinite(Number(lon)) &&
      Math.abs(Number(lat)) <= 90 &&
      Math.abs(Number(lon)) <= 180
    );

  }

  function renderLocationMap(options) {

    var element = document.getElementById(options.elementId);

    if (!element) return null;

    if (!validCoordinates(options.lat, options.lon)) {
      element.textContent = 'Location not documented.';
      return null;
    }

    if (typeof L === 'undefined') {
      element.textContent = 'Map temporarily unavailable.';
      return null;
    }

    var lat = Number(options.lat);
    var lon = Number(options.lon);
    var approximate = options.approximate === true;

    var locationMap = L.map(element, {
      scrollWheelZoom: false,
      zoomControl: true,
      attributionControl: true,
      maxZoom: approximate ? 15 : 19
    }).setView(
      [lat, lon],
      approximate ? 14 : 17
    );

    L.tileLayer(
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }
    ).addTo(locationMap);

    // Approximate observation area

    if (approximate) {

      L.circle([lat, lon], {
        radius: options.radius || 750,
        color: '#C9A227',
        weight: 1,
        opacity: 0.65,
        fillColor: '#FFD700',
        fillOpacity: 0.07,
        interactive: false
      }).addTo(locationMap);

    }

    // SGA spider marker

    var spiderIcon = L.divIcon({
      className: 'machine-location-marker',
      html: '<img src="assets/icons/SGA-spider.svg" alt="Observation location">',
      iconSize: [40, 50],
      iconAnchor: [20, 25]
    });

    var marker = L.marker([lat, lon], {
      icon: spiderIcon,
      title: options.title || 'SGA Documented Location'
    }).addTo(locationMap);

    // Animated spider components

    fetch('assets/icons/SGA-spider-animated.svg')
      .then(function(response) {

        if (!response.ok) {
          throw new Error('SVG unavailable');
        }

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

        console.warn(
          'Using static location marker:',
          err
        );

      });

    return locationMap;

  }

  window.sgaLocationMap = {
    render: renderLocationMap,
    validCoordinates: validCoordinates
  };

})();
