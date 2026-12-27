export const featuredProjects = [
  {
    id: 'arthai',
    title: 'ArthAI',
    category: 'Audit software · Capstone',
    intro:
      'An end-to-end tax audit workflow for chartered accountants, from importing Tally exports to reviewing evidence and preparing workpapers.',
    details: [
      [
        'The workflow',
        'An accountant uploads a Tally export and activates a data snapshot. The pipeline builds a trial balance, classifies ledgers and runs checks across transactions and journal entries. Its outputs include balance sheets, draft Forms 3CD and 3CB, and a draft audit report.',
      ],
      [
        'Reproducible by design',
        'Each audit run records the exact data snapshot, mapping version and rule settings it used. Findings link back to the underlying records so a reviewer can retrace the result and record their own conclusion.',
      ],
      [
        'Where AI fits',
        'When enabled, agents can suggest mappings, draft explanations and help triage findings. The accountant reviews suggestions and signs off on the audit work. The capstone prepares reviewable drafts and exports.',
      ],
    ],
  },
  {
    id: 'bridge',
    title: 'Bridge Health Monitoring',
    category: 'Applied ML · Time-series analysis',
    intro:
      'A parallel neural network that uses both time- and frequency-domain information to detect anomalies in bridge accelerometer data.',
    details: [
      [
        'The problem',
        'The input is a sequence of accelerometer readings. The task is to identify anomalous patterns in how a structure vibrates.',
      ],
      [
        'The approach',
        'A causal CNN learns patterns in the time-domain signal. In parallel, FSE-LSTM learns how frequency-domain features evolve over time. The model combines the two sets of features to detect anomalies.',
      ],
      [
        'The result',
        'The model reached approximately 89–90% accuracy on the evaluation dataset.',
      ],
    ],
  },
  {
    id: 'telescope',
    title: '21 cm Radio Telescope',
    category: 'Hardware · Signal processing',
    intro:
      'A horn antenna and software-defined radio built with Saumya to detect the hydrogen line and study the Milky Way’s rotation.',
    details: [
      [
        'From sky to samples',
        'We built a 750 × 600 mm pyramidal horn. The receiver chain amplified the signal and recorded raw IQ samples near 1,420 MHz. After antenna testing, we shortened the probe and covered exposed interior edges and bolts with aluminium foil.',
      ],
      [
        'From samples to a spectrum',
        'We split recordings into short FFT windows, rejected interference and used hot and cold references to calibrate the spectra. We detected the 21 cm hydrogen line and used its high-velocity edge to estimate rotation speeds.',
      ],
      [
        'What we learned',
        'A centre-frequency spike, a spur near +800 kHz and the horn’s broad beam limited how precisely we could locate the line edge. Those limits gave us a concrete list of improvements for later measurements.',
      ],
    ],
  },
];

export const otherProjects = [
  {
    title: 'Adhyan AI',
    description:
      'A retrieval-augmented assistant for exploring research papers.',
    url: 'https://github.com/prakharraj11/AdhyanAI',
  },
  {
    title: 'Exoplanet Classification',
    description: 'GPU-accelerated K-nearest neighbors on NASA Kepler data.',
    url: 'https://github.com/prakharraj11/Exoplanet-Classification-using-KNN-CUDA',
  },
];
