/**
 * MEDSOILS Challenge interviews — the single source for /dissemination.
 *
 * To add an interview:
 *   1. Copy an object from __fixtures__/interviews-12.js into the list below
 *      and fill it in (paste the YouTube link into `mediaUrl`). Field reference:
 *      the Interview typedef in ./schema.js.
 *   2. Run `npm run dev` and open /dissemination: if anything is missing or
 *      wrong, the page shows an error and the console names the interview
 *      and the field.
 *   3. Commit and deploy. The build also writes a static page per interview
 *      so links shared on WhatsApp/LinkedIn show the title and image.
 *
 * Order does not matter (newest first is automatic). Mark one with
 * `featured: true` to choose the big block at the top; otherwise the newest
 * interview is featured.
 *
 * @type {import('./schema').Interview[]}
 */
export const INTERVIEWS = [
  {
    slug: 'manuel-pulido-mediterranean-basin',
    title: 'Manuel Pulido on the MEDSOILS Challenge approach',
    type: 'video',
    interviewee: {
      name: 'Manuel Pulido',
      role: 'Geographer and soil erosion researcher',
      institution: 'University of Extremadura',
      country: 'Spain',
    },
    date: '2026-11-12',
    duration: 117,
    language: 'es',
    cover: {
      alt: 'Manuel Pulido sitting in a dry grass field during a MEDSOILS Challenge field session, with the University of Extremadura logo',
      color: '#6f6961',
    },
    summary: 'Manuel Pulido Fernández, geographer and professor, explains why the MEDSOILS Challenge focuses on the soils of the Mediterranean basin. Recorded during the project trip to Adıyaman. In Spanish, with English subtitles.',
    description: [
      'Manuel Pulido Fernández is a lecturer in the Department of Art and Territorial Sciences at the University of Extremadura, where he has taught physical geography since 2011. His research looks at soil erosion and land degradation: soil quality in Iberian dehesa rangelands, soil organic matter, and erosion rates in Mediterranean vineyards. He has also worked on European soil initiatives.',
      'In this interview, recorded during the MEDSOILS Challenge trip to Adıyaman, he explains why the project looks so closely at the Mediterranean basin. Dry summers, scarce water and intensive land use make its soils especially vulnerable, which is why the region needs a new generation of soil experts. In Spanish, with English subtitles.',
    ],
    mediaUrl: 'https://youtu.be/AsZJ_W1gvEs',
    tags: ['soil erosion', 'Mediterranean', 'Spain'],
    featured: true,
  },
  {
    slug: 'erhan-akca-students-views-on-soil',
    title: 'Erhan Akça on the MEDSOILS Challenge approach',
    type: 'video',
    interviewee: {
      name: 'Erhan Akça',
      role: 'Professor of soil science',
      institution: 'Adıyaman University',
      country: 'Türkiye',
    },
    date: '2026-11-12',
    duration: 72,
    language: 'tr',
    cover: {
      alt: 'A lecturer and students reviewing field notes in a meadow on the Adıyaman University campus',
      color: '#72695d',
    },
    summary: 'Erhan Akça on the MEDSOILS Challenge approach',
    description: [
      'Erhan Akça is a professor at Adıyaman University, based at its School of Technical Sciences. A soil scientist, he studies how land use changes the soils of semi-arid south-eastern Türkiye: what happens to soils when rainfed fields are converted to irrigated farming, how different land uses alter soil properties across Adıyaman Province, and how altitude affects soil organic carbon in a semi-arid Mediterranean climate. He co-edited The Soils of Turkey (Springer, 2017), and has also worked on soil mapping in the Çukurova region and on soils as markers at ancient settlement mounds in the Middle East.',
      'In this interview, recorded during the MEDSOILS Challenge field work hosted in Adıyaman, he talks about the visit and how students from different countries exchange knowledge and bring their different views on soil. In Turkish, with English subtitles.',
    ],
    mediaUrl: 'https://youtu.be/gFpVRmcROFo',
    tags: ['field work', 'soil carbon', 'Türkiye'],
  },
  {
    slug: 'simone-priori-medsoils-challenge-approach',
    title: 'Simone Priori on the MEDSOILS Challenge approach',
    type: 'video',
    interviewee: {
      name: 'Simone Priori',
      role: 'Associate Professor of Pedology',
      institution: 'University of Tuscia',
      country: 'Italy',
    },
    date: '2026-11-16',
    duration: 88,
    language: 'it',
    cover: {
      alt: 'Simone Priori and students digging a soil profile in a dry grass field during the MEDSOILS Challenge trip to Adıyaman, with the University of Tuscia logo',
      color: '#8a7f62',
    },
    summary: 'Simone Priori, associate professor of pedology at the University of Tuscia (Italy), talks about the soils of the Mediterranean and the MEDSOILS Challenge. Recorded during the project trip to Adıyaman.',
    description: [
      'Simone Priori is an associate professor of pedology in the Department of Agriculture and Forest Sciences (DAFNE) at the University of Tuscia in Viterbo, Italy. Before that he spent eight years as a researcher at CREA, Italy’s Research Centre for Agriculture and Environment in Florence. His work focuses on digital soil mapping, proximal soil sensing and soil spectroscopy, soil carbon monitoring and soil evaluation for viticulture. He also led the soil mapping work in EXCALIBUR, a Horizon 2020 project on soil biodiversity in horticulture.',
      'In this interview, recorded during the MEDSOILS Challenge trip to Adıyaman, he shares his view on the soils of the Mediterranean basin and the training the next generation of soil experts will need.',
    ],
    mediaUrl: 'https://youtu.be/tk0udEgE_U0',
    tags: ['digital soil mapping', 'Mediterranean', 'Italy'],
  },
  {
    slug: 'blaz-repe-medsoils-challenge-approach',
    title: 'Blaž Repe on the MEDSOILS Challenge approach',
    type: 'video',
    interviewee: {
      name: 'Blaž Repe',
      role: 'Associate Professor of Geography',
      institution: 'University of Ljubljana',
      country: 'Slovenia',
    },
    date: '2026-11-16',
    duration: 139,
    language: 'en',
    cover: {
      alt: 'Blaž Repe standing in a dry grass field during the MEDSOILS Challenge trip to Adıyaman, with the University of Ljubljana logo',
      color: '#8c8578',
    },
    summary: 'Blaž Repe, associate professor of geography at the University of Ljubljana (Slovenia), talks about the soils of the Mediterranean and the MEDSOILS Challenge. Recorded during the project trip to Adıyaman.',
    description: [
      'Blaž Repe is an associate professor in the Department of Geography at the University of Ljubljana’s Faculty of Arts, where he has worked since 1999. A soil geographer, he works on digital soil mapping, the soils of Slovenia, soil classification and fieldwork, and trains teachers in soil science, GIS and cartography. He is a founding member of the Soil Science Society of Slovenia and led the Slovenian team of FACES (Freely Accessible Central European Soil), a project that produced a fieldwork manual, a curriculum and a soil database for Central Europe.',
      'In this interview, recorded during the MEDSOILS Challenge trip to Adıyaman, he shares his view on the soils of the Mediterranean basin and the training the next generation of soil experts will need.',
    ],
    mediaUrl: 'https://youtu.be/A2oH4KUQdDc',
    tags: ['soil geography', 'Mediterranean', 'Slovenia'],
  },
  {
    slug: 'students-medsoils-challenge-adiyaman',
    title: 'Students on the MEDSOILS Challenge master’s programme',
    type: 'video',
    interviewee: {
      name: 'MEDSOILS Challenge students',
      role: 'Master’s programme students',
      institution: 'Stavroula Zacharoudi, Ieva Erdberga and Tim Gregorčič',
    },
    date: '2026-12-03',
    duration: 130,
    language: 'en',
    cover: {
      alt: 'Ieva Erdberga, a MEDSOILS Challenge student, sitting on a sofa in front of a bamboo screen during the interviews in Adıyaman',
      color: '#6c6b5f',
    },
    summary: 'Three MEDSOILS Challenge students, from Greece, Latvia and Slovenia, talk about what makes the master’s programme special, the pressures on Mediterranean soils and why soil matters to everyone. Recorded during the project trip to Adıyaman.',
    description: [
      'Stavroula Zacharoudi is a forester and environmental scientist from Greece who is completing a PhD in forest ecophysiology. Ieva Erdberga comes from the Latvia University of Life Sciences and Technologies, where her work includes soil studies in agricultural fields and Scots pine stands. Tim Gregorčič is a PhD student and researcher in the Department of Geography at the University of Ljubljana’s Faculty of Arts, where he has worked on soil geography teaching and on climate change impacts on Slovenian forests. All three are students on the one-year MEDSOILS Challenge master’s programme.',
      'In this interview, recorded during the trip to Adıyaman, they explain why the programme stands out: lectures combined with week-long field trips every two or three months, where soil properties learned in theory are studied in practice. They point to climate change, drought and erosion as the greatest pressures on Mediterranean soils, and to soil as the foundation of our lives, something that matters not only to scientists and decision-makers but to anyone. In English, with English subtitles.',
    ],
    mediaUrl: 'https://youtu.be/-mEgGjSD__A',
    tags: ['students', 'master’s programme', 'Mediterranean'],
  },
]
