/* --------------------------------------------
   SGA Archive — Development Test Data
   Not official archive records
   -------------------------------------------- */

window.sgaRecords = [
  {
    id: 'TEST-000001',
    title: 'Sticker-Covered Door',
    category: 'urban',
    classification: 'Urban Relics',
    status: 'Development Preview',

    primaryPhoto: {
      src: 'assets/images/featured-specimen.jpeg',
      alt: 'Sticker-covered door',
      caption: 'Primary field observation photograph'
    },

    fields: [
      { label: 'Classification', value: 'Urban Relics' },
      { label: 'Specimen Type', value: 'Sticker-Covered Surface' },
      { label: 'Location', value: 'Pending Documentation' },
      { label: 'Date Documented', value: 'Pending Documentation' },
      { label: 'Artist / Brand', value: 'Multiple / Unidentified' },
      { label: 'Record Type', value: 'Field Observation' }
    ],

    provenance: 'Photograph supplied by SGA for development of the Archive record template. Historical and location information has not yet been entered.',

    observations: 'Multiple layers of applied stickers exhibiting varying degrees of deterioration, peeling and overlap.',

    grading: null,

    detailImages: [],

    verification: 'Development preview only. This is not an officially accessioned or verified archive record.'
  }
];