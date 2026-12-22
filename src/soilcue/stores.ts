import appleEn from './badges/app-store-en.svg';
import appleIt from './badges/app-store-it.svg';
import playEn from './badges/google-play-en.png';
import playIt from './badges/google-play-it.png';

/*
 * TODO BEFORE PUBLISHING: set the real store links.
 * - APP_STORE_URL has a placeholder ID (id0000000000): replace it with the App Store ID.
 * - PLAY_URL uses the draft application ID: confirm it matches the published app.
 */
export const APP_STORE_URL = 'https://apps.apple.com/app/id0000000000';
export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.soilcue.app';

/** Official badges from Apple Marketing Tools and Google Play, unmodified. */
export const BADGES = {
    en: { apple: appleEn, play: playEn },
    it: { apple: appleIt, play: playIt },
};
