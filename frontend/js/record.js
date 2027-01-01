/* --------------------------------------------
   SGA Archive — Record Renderer
   -------------------------------------------- */

document.addEventListener('DOMContentLoaded', function () {

  var params = new URLSearchParams(window.location.search);
  var recordId = params.get('id');

  var records = window.sgaRecords || [];

  var record = records.find(function (item) {
    return item.id === recordId;
  });

  if (!record) {
    document.getElementById('record-title').textContent =
      'Record Not Found';

    document.getElementById('record-id').textContent = '';

    document.querySelector('.record-main').style.display = 'none';
    document.querySelector('.record-secondary').style.display = 'none';
    document.querySelector('.record-verification').style.display = 'none';

    document.title = 'Record Not Found — SGA';
    return;
  }

  // Record identity

  document.title = record.title + ' — SGA';

  document.getElementById('record-title').textContent =
    record.title;

  document.getElementById('record-id').textContent =
    record.id;

  // Return to collection

  var backLink = document.getElementById('record-back');

  backLink.href =
    'collection.html?cat=' + encodeURIComponent(record.category);

  backLink.textContent =
    '\u2190 Back to ' + record.classification;

  // Photograph viewer

  var lightbox = document.getElementById('record-lightbox');
  var lightboxImage = document.getElementById('record-lightbox-image');
  var lightboxCaption = document.getElementById('record-lightbox-caption');
  var lightboxClose = document.getElementById('record-lightbox-close');

  function openPhoto(photoData) {

    lightboxImage.src = photoData.src;
    lightboxImage.alt = photoData.alt || record.title;

    lightboxCaption.textContent =
      photoData.caption || record.title;

    lightbox.showModal();
  }

  lightboxClose.addEventListener('click', function () {
    lightbox.close();
  });

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  // Create an expandable photograph

  function createPhotoTrigger(photoData) {

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'record-image-trigger';

    button.setAttribute(
      'aria-label',
      'Enlarge photograph: ' + (photoData.alt || record.title)
    );

    var image = document.createElement('img');

    image.src = photoData.src;
    image.alt = photoData.alt || record.title;

    button.appendChild(image);

    button.addEventListener('click', function () {
      openPhoto(photoData);
    });

    return button;
  }

  // Primary photograph

  if (record.primaryPhoto && record.primaryPhoto.src) {

    var photoContainer =
      document.getElementById('record-primary-photo');

    photoContainer.replaceChildren(
      createPhotoTrigger(record.primaryPhoto)
    );

    document.getElementById('record-photo-caption').textContent =
      (record.primaryPhoto.caption || 'Specimen photograph') +
      ' — Click to enlarge';
  }

  // Specimen information

  var fieldsContainer = document.getElementById('record-fields');

  (record.fields || []).forEach(function (field) {

    var label = document.createElement('dt');
    var value = document.createElement('dd');

    label.textContent = field.label;
    value.textContent = field.value;

    fieldsContainer.appendChild(label);
    fieldsContainer.appendChild(value);
  });

  // Provenance and observations

  document.getElementById('record-provenance').textContent =
    record.provenance || 'Not documented.';

  document.getElementById('record-observations').textContent =
    record.observations || 'No additional observations.';
 
// Conditional observation location map

var publicLocation = record.publicLocation;

var showLocation =
  (record.category === 'urban' ||
   record.category === 'forgotten') &&
  publicLocation &&
  window.sgaLocationMap &&
  window.sgaLocationMap.validCoordinates(
    publicLocation.lat,
    publicLocation.lon
  );

if (showLocation) {

  document.getElementById(
    'record-location-panel'
  ).hidden = false;

  window.sgaLocationMap.render({

    elementId: 'record-location-map',

    lat: publicLocation.lat,
    lon: publicLocation.lon,

    approximate: true,

    radius: publicLocation.radius || 750,

    title: 'Approximate Observation Location'

  });

}

    // Conditional grading breakdown

  if (record.grading) {

    var gradingPanel =
      document.getElementById('record-grading-panel');

    var gradingContainer =
      document.getElementById('record-grading');

    var finalGrade =
      document.getElementById('record-final-grade');

    (record.grading.criteria || []).forEach(function (criterion) {

      var row = document.createElement('div');
      row.className = 'record-grade-row';

      var label = document.createElement('span');
      label.className = 'record-grade-label';
      label.textContent = criterion.label;

      var score = document.createElement('span');
      score.className = 'record-grade-score';
      score.textContent = criterion.score;

     var track = document.createElement('div');
track.className = 'record-grade-track';
track.setAttribute('aria-hidden', 'true');

var fill = document.createElement('div');
fill.className = 'record-grade-fill';

var numericScore = parseFloat(criterion.score);

if (Number.isFinite(numericScore)) {
  fill.style.width =
    Math.max(0, Math.min(100, numericScore * 10)) + '%';
}

track.appendChild(fill);

row.appendChild(label);
row.appendChild(track);
row.appendChild(score);

      gradingContainer.appendChild(row);

    });

    finalGrade.textContent =
      'Final Grade: ' + record.grading.finalGrade;

    gradingPanel.hidden = false;
  }

  // Additional detail photographs

  var detailImages = (record.detailImages || []).filter(function (photo) {
    return photo && photo.src;
  });

  if (detailImages.length > 0) {

    var detailPanel =
      document.getElementById('record-details-panel');

    var detailGrid =
      document.getElementById('record-detail-grid');

    detailImages.forEach(function (photoData) {

      var figure = document.createElement('figure');
      figure.style.margin = '0';

      figure.appendChild(createPhotoTrigger(photoData));

      if (photoData.caption) {

        var caption = document.createElement('figcaption');
        caption.className = 'record-photo-caption';
        caption.textContent = photoData.caption;

        figure.appendChild(caption);
      }

      detailGrid.appendChild(figure);

    });

    detailPanel.hidden = false;
  }

  // Archival documentation

  document.getElementById('record-verification').textContent =
    record.verification || 'Verification information unavailable.';

});