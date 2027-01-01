/* --------------------------------------------
   SGA Archive — Development Test Data
   Not official archive records
   -------------------------------------------- */

window.sgaRecords = [
  {
    id: 'TEST-000001',
    title: 'Sticker-Covered Door',
    category: 'urban',
    publicLocation: {
  lat: 40.14,
  lon: -74.82,
  radius: 750
},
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
  },
  {
    id: 'TEST-000002',
    title: 'Grading Template Test',
    category: 'graded',
    classification: 'Graded Specimens',
    status: 'Development Preview',

    primaryPhoto: {
      src: 'assets/images/featured-specimen.jpeg',
      alt: 'Temporary specimen photograph',
      caption: 'Temporary primary photograph'
    },

    fields: [
      { label: 'Classification', value: 'Graded Specimens' },
      { label: 'Specimen Type', value: 'Development Test' },
      { label: 'Artist / Brand', value: 'Not Applicable' },
      { label: 'Year', value: 'Not Applicable' },
      { label: 'Dimensions', value: 'Not Applicable' },
      { label: 'Record Type', value: 'Grading Test' }
    ],

    provenance: 'Temporary development record created to test the graded specimen template.',

    observations: 'All scores and photographs are illustrative placeholders.',

    grading: {
      criteria: [
        { label: 'Test Criterion A', score: '9.50' },
        { label: 'Test Criterion B', score: '9.00' },
        { label: 'Test Criterion C', score: '8.50' },
        { label: 'Test Criterion D', score: '9.00' }
      ],
      finalGrade: '9 MINT'
    },

    detailImages: [
      {
        src: 'assets/images/featured-specimen.jpeg',
        alt: 'Detail photograph test one',
        caption: 'Detail Photograph 01'
      },
      {
        src: 'assets/images/featured-specimen.jpeg',
        alt: 'Detail photograph test two',
        caption: 'Detail Photograph 02'
      }
    ],

    verification: 'Development preview only. No official inspection, grading or certification has been performed.'
  }
];