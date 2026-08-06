import {QuizQuestion} from '../types';

export const questionBank: QuizQuestion[] = [
  {
    id: 'q-deepest-us',
    topic: 'Records',
    prompt: 'Which lake is the deepest in the United States?',
    options: ['Lake Tahoe', 'Crater Lake', 'Yellowstone Lake', 'Lake McDonald'],
    answerIndex: 1,
    explanation:
      'Crater Lake reaches about 594 m, making it the deepest lake in the USA.',
  },
  {
    id: 'q-biwa-country',
    topic: 'Geography',
    prompt: 'In which country would you find Lake Biwa?',
    options: ['China', 'Japan', 'South Korea', 'Vietnam'],
    answerIndex: 1,
    explanation: 'Lake Biwa is the largest freshwater lake in Japan.',
  },
  {
    id: 'q-taupo-formation',
    topic: 'Formation',
    prompt: 'Lake Taupō in New Zealand fills the caldera of a…',
    options: ['Glacier', 'Meteor crater', 'Supervolcano', 'Sinkhole'],
    answerIndex: 2,
    explanation:
      'Taupō sits in a supervolcano caldera formed by the Oruanui eruption ~26,500 years ago.',
  },
  {
    id: 'q-eu-largest',
    topic: 'Records',
    prompt: 'Which lake is the largest in the European Union?',
    options: ['Lake Geneva', 'Loch Lomond', 'Vänern', 'Lake Garda'],
    answerIndex: 2,
    explanation: 'Sweden’s Vänern is the largest lake in the EU by surface area.',
  },
  {
    id: 'q-thingvalla-plates',
    topic: 'Formation',
    prompt: 'Þingvallavatn in Iceland sits on the boundary of which two plates?',
    options: [
      'Pacific & Nazca',
      'North American & Eurasian',
      'African & Arabian',
      'Indian & Australian',
    ],
    answerIndex: 1,
    explanation:
      'It lies in a rift where the North American and Eurasian plates drift apart.',
  },
  {
    id: 'q-garda-country',
    topic: 'Geography',
    prompt: 'Lake Garda is the largest lake in which country?',
    options: ['Switzerland', 'Austria', 'Italy', 'Slovenia'],
    answerIndex: 2,
    explanation: 'Garda is the largest lake in Italy.',
  },
  {
    id: 'q-bled-feature',
    topic: 'Landmarks',
    prompt: 'What famously sits on the island in Lake Bled?',
    options: ['A lighthouse', 'A church', 'A castle', 'A weather station'],
    answerIndex: 1,
    explanation:
      'A pilgrimage church stands on Bled’s island; ringing its bell is said to grant a wish.',
  },
  {
    id: 'q-inari-region',
    topic: 'Geography',
    prompt: 'Lake Inari lies above the Arctic Circle in which region?',
    options: ['Siberia', 'Lapland', 'Alaska', 'Greenland'],
    answerIndex: 1,
    explanation: 'Lake Inari is in Finnish Lapland and is sacred to the Sámi people.',
  },
  {
    id: 'q-reservoir',
    topic: 'Formation',
    prompt: 'Which of these lakes is a human-made reservoir?',
    options: ['Nahuel Huapi', 'Lake Powell', 'Jenny Lake', 'Lake Bohinj'],
    answerIndex: 1,
    explanation:
      'Lake Powell was created by the Glen Canyon Dam on the Colorado River.',
  },
  {
    id: 'q-geneva-river',
    topic: 'Geography',
    prompt: 'Which river flows through Lake Geneva?',
    options: ['The Danube', 'The Rhône', 'The Rhine', 'The Po'],
    answerIndex: 1,
    explanation:
      'The Rhône flows into and out of Lake Geneva, leaving far clearer than it enters.',
  },
  {
    id: 'q-lomond-country',
    topic: 'Geography',
    prompt: 'Loch Lomond is the largest lake by area in…',
    options: ['Ireland', 'Great Britain', 'Norway', 'Wales'],
    answerIndex: 1,
    explanation: 'Loch Lomond is the largest lake by surface area in Great Britain.',
  },
  {
    id: 'q-yellowstone-elev',
    topic: 'Records',
    prompt: 'Yellowstone Lake is notable as the largest lake in North America that is…',
    options: [
      'Below sea level',
      'At high elevation',
      'Entirely frozen',
      'Saltwater',
    ],
    answerIndex: 1,
    explanation:
      'At over 2,300 m, it is the largest high-elevation lake on the continent.',
  },
];
