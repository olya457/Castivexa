import {ImageSourcePropType} from 'react-native';

// Onboarding illustration deck.
const introDeck = [
  require('./cvx-intro-1.png'),
  require('./cvx-intro-2.png'),
  require('./cvx-intro-3.png'),
  require('./cvx-intro-4.png'),
  require('./cvx-intro-6.png'),
] satisfies ImageSourcePropType[];

// Lake photography keyed by lake id.
const lakePhotos = {
  crater: require('./cvx01.png'),
  tahoe: require('./cvx02.png'),
  jenny: require('./cvx03.png'),
  biwa: require('./cvx04.png'),
  bled: require('./cvx05.png'),
  bohinj: require('./cvx06.png'),
  crescent: require('./cvx07.png'),
  garda: require('./cvx08.png'),
  geneva: require('./cvx09.png'),
  inari: require('./cvx10.png'),
  jindabyne: require('./cvx11.png'),
  mcdonald: require('./cvx12.png'),
  minnewanka: require('./cvx13.png'),
  nahuel: require('./cvx14.png'),
  rotorua: require('./cvx15.png'),
  taupo: require('./cvx16.png'),
  thingvalla: require('./cvx17.png'),
  lomond: require('./cvx18.png'),
  vanern: require('./cvx19.png'),
  powell: require('./cvx20.png'),
  yellowstone: require('./cvx21.png'),
} satisfies Record<string, ImageSourcePropType>;

const brandMark = require('./cvx-mark.png');

export const media = {
  introDeck,
  lakePhotos,
  brandMark,
  fallbackLake: lakePhotos.crater,
} as const;

export const introImages = media.introDeck;
export const lakeImages: Record<string, ImageSourcePropType> = media.lakePhotos;
export const brandMarkImage = media.brandMark;
export const fallbackLakeImage = media.fallbackLake;
