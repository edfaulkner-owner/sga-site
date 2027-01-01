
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
      label: 'Manufacturer',
      value: machine.manufacturer
    },
    {
      label: 'Model',
      value: machine.model
    },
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
