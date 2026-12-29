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

    document.querySelector('.record-main').hidden = true;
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

  // Primary photograph

  if (record.primaryPhoto) {

    var photoContainer =
      document.getElementById('record-primary-photo');

    var photo = document.createElement('img');

    photo.src = record.primaryPhoto.src;
    photo.alt = record.primaryPhoto.alt || record.title;

    photoContainer.replaceChildren(photo);

    document.getElementById('record-photo-caption').textContent =
      record.primaryPhoto.caption || '';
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

  // Archival documentation

  document.getElementById('record-verification').textContent =
    record.verification || 'Verification information unavailable.';

});