
(function() {

  const form = document.getElementById('submission-form');
  if (!form) return;

  const buttons = document.querySelectorAll('.submission-type');
  const categoryInput = document.getElementById('submission-category');
  const categoryFields = document.getElementById('category-fields');
  const locationFields = document.getElementById('location-fields');
  const gpsStatus = document.getElementById('gps-status');
  const captureButton = document.getElementById('capture-location');
  const photoInput = document.getElementById('file-input');
  const photoPreview = document.getElementById('photo-preview');
  const status = document.getElementById('submission-status');

  let previewURLs = [];
  let gpsRequest = 0;

  // DEFAULT TO TODAY'S LOCAL DATE

  const today = new Date();

  document.getElementById('submit-date').value =
    today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');

  // CATEGORY-SPECIFIC FIELDS

  const fields = {

    urban: `
      <div class="form-group">
        <label class="form-lbl" for="entry-title">
          Observation Title
        </label>
        <input type="text" id="entry-title"
               name="title" class="form-input"
               placeholder="e.g. Sticker-covered street sign"
               required>
      </div>
    `,

    forgotten: `
      <div class="form-group">
        <label class="form-lbl" for="entry-title">
          Observation Title
        </label>
        <input type="text" id="entry-title"
               name="title" class="form-input"
               placeholder="e.g. Discarded sticker fragment"
               required>
      </div>
    `,

    collection: `
      <div class="form-group">
        <label class="form-lbl" for="entry-title">
          Collection / Specimen Title
        </label>
        <input type="text" id="entry-title"
               name="title" class="form-input"
               placeholder="Collection or specimen name"
               required>
      </div>

      <div class="form-group">
        <label class="form-lbl" for="entry-artist">
          Artist / Brand
        </label>
        <input type="text" id="entry-artist"
               name="artist" class="form-input"
               placeholder="Unknown if not identified">
      </div>

      <div class="form-group">
        <label class="form-lbl" for="entry-provenance">
          Provenance
        </label>
        <textarea id="entry-provenance"
                  name="provenance"
                  class="form-input form-textarea"
                  placeholder="How was the specimen or collection acquired?"></textarea>
      </div>
    `,

    machine: `
      <div class="form-group">
        <label class="form-lbl" for="machine-type">
          Machine Type
        </label>
        <select id="machine-type" name="machineType"
                class="form-select form-input" required>
          <option value="">Select type...</option>
          <option>Sticker</option>
          <option>Sticker / Trading</option>
          <option>Mixed</option>
          <option>Other</option>
          <option>Unknown</option>
        </select>
      </div>

      <div class="form-row">

        <div class="form-group">
          <label class="form-lbl" for="total-slots">
            Total Slots
          </label>
          <input type="number" id="total-slots"
                 name="slots" class="form-input"
                 min="1" step="1"
                 placeholder="Total">
        </div>

        <div class="form-group">
          <label class="form-lbl" for="sticker-slots">
            Sticker Slots
          </label>
          <input type="number" id="sticker-slots"
                 name="stickerSlots" class="form-input"
                 min="0" step="1"
                 placeholder="Sticker slots">
        </div>

      </div>

      <div class="form-group">
        <label class="form-lbl" for="vend-price">
          Vend Price
        </label>
        <input type="text" id="vend-price"
               name="price" class="form-input"
               placeholder="e.g. $0.50 USD">
      </div>
    `

  };

  // CATEGORY SELECTION

  buttons.forEach(function(button) {

    button.setAttribute('aria-pressed', 'false');

    button.addEventListener('click', function() {

      const type = button.dataset.type;

      if (categoryInput.value === type) return;

      buttons.forEach(function(item) {
        item.classList.remove('active');
        item.setAttribute('aria-pressed', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-pressed', 'true');

      categoryInput.value = type;
      categoryFields.innerHTML = fields[type] || '';

      const needsLocation = type !== 'collection';

      locationFields.hidden = !needsLocation;

      locationFields.querySelectorAll('input, button')
        .forEach(function(input) {
          input.disabled = !needsLocation;
        });

      // Clear location when changing categories.

      gpsRequest++;

      document.getElementById('submit-location').value = '';
      document.getElementById('submit-latitude').value = '';
      document.getElementById('submit-longitude').value = '';
      document.getElementById('submit-accuracy').value = '';

      gpsStatus.textContent =
        'Capture GPS coordinates from your device.';

      captureButton.disabled = !needsLocation;
      captureButton.textContent = '⌖ Capture Current Location';

      status.textContent = '';
      form.hidden = false;

    });

  });

  // GPS LOCATION CAPTURE

  captureButton.addEventListener('click', function() {

    if (!navigator.geolocation) {

      gpsStatus.textContent =
        'Location services are unavailable on this device.';

      return;

    }

    const request = ++gpsRequest;

    document.getElementById('submit-latitude').value = '';
    document.getElementById('submit-longitude').value = '';
    document.getElementById('submit-accuracy').value = '';

    captureButton.disabled = true;

    gpsStatus.textContent =
      'Acquiring your current location...';

    navigator.geolocation.getCurrentPosition(

      function(position) {

        if (request !== gpsRequest) return;

        const coords = position.coords;

        document.getElementById('submit-latitude').value =
          coords.latitude;

        document.getElementById('submit-longitude').value =
          coords.longitude;

        document.getElementById('submit-accuracy').value =
          coords.accuracy;

        gpsStatus.textContent =
          'Location captured. Estimated accuracy: ' +
          Math.round(coords.accuracy) + ' meters.';

        captureButton.textContent = '⌖ Recapture Location';
        captureButton.disabled = false;

      },

      function(error) {

        if (request !== gpsRequest) return;

        const messages = {
          1: 'Location permission denied.',
          2: 'Current location unavailable.',
          3: 'Location request timed out.'
        };

        gpsStatus.textContent =
          (messages[error.code] || 'Unable to capture location.') +
          ' Try again or enter the location manually.';

        captureButton.disabled = false;
        captureButton.textContent = '⌖ Capture Current Location';

      },

      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0
      }

    );

  });

  // PHOTOGRAPH PREVIEWS

  photoInput.addEventListener('change', function() {

    previewURLs.forEach(function(url) {
      URL.revokeObjectURL(url);
    });

    previewURLs = [];
    photoPreview.innerHTML = '';
    photoInput.setCustomValidity('');

    const files = Array.from(photoInput.files);

    const invalidFile = files.find(function(file) {
      return !file.type.startsWith('image/') ||
             file.size > 10 * 1024 * 1024;
    });

    if (invalidFile) {

      photoInput.value = '';

      status.textContent =
        'Please select image files under 10 MB each.';

      return;

    }

    files.forEach(function(file, index) {

      const url = URL.createObjectURL(file);
      previewURLs.push(url);

      const item = document.createElement('div');
      const img = document.createElement('img');
      const caption = document.createElement('p');

      img.src = url;
      img.alt = file.name;

      caption.className = 'submission-hint';
      caption.textContent = index === 0
        ? 'Primary Photograph'
        : 'Detail Photograph ' + index;

      item.appendChild(img);
      item.appendChild(caption);

      photoPreview.appendChild(item);

    });

    status.textContent = files.length
      ? files.length + ' photograph(s) selected.'
      : '';

  });

  // FRONTEND VALIDATION

  form.addEventListener('submit', function(event) {

    event.preventDefault();

    const type = categoryInput.value;

    if (!type) {
      status.textContent = 'Select a submission category.';
      return;
    }

    if (type !== 'collection') {

      const latitude =
        document.getElementById('submit-latitude').value;

      const longitude =
        document.getElementById('submit-longitude').value;

      const location =
        document.getElementById('submit-location').value.trim();

      if ((!latitude || !longitude) && !location) {

        status.textContent =
          'Capture GPS coordinates or enter a location.';

        return;

      }

    }

    if (type === 'machine') {

      const total =
        document.getElementById('total-slots').value;

      const sticker =
        document.getElementById('sticker-slots').value;

      if (total !== '' && sticker !== '' &&
          Number(sticker) > Number(total)) {

        status.textContent =
          'Sticker slots cannot exceed total machine slots.';

        return;

      }

    }

    if (!photoInput.files.length) {

      status.textContent =
        'Please include at least one photograph.';

      return;

    }

    // DATABASE CONNECTION WILL BE ADDED LATER.

    status.textContent =
      'Validation successful. Development preview only. ' +
      'No submission has been saved or transmitted.';

  });

})();
