import { Key } from '@/i18n/dictionary';

export type ThemeId = 'auto' | 'light' | 'dark' | 'contrast' | 'ocean' | 'lavender' | 'deepsea' | 'violetnight';

/** sw = [latar halaman, permukaan kartu, aksen] untuk pratinjau. Nilai disalin dari globals.css. */
export const THEMES: { value: ThemeId; key: Key; sw: [string, string, string] }[] = [
  { value: 'auto', key: 'auto', sw: ['#F2F4FA', '#161B2C', '#2F5FD0'] },
  { value: 'light', key: 'light', sw: ['#F2F4FA', '#FFFFFF', '#2F5FD0'] },
  { value: 'dark', key: 'dark', sw: ['#0E1220', '#161B2C', '#8DB4FF'] },
  { value: 'contrast', key: 'contrast', sw: ['#000000', '#000000', '#FFEB3B'] },
  { value: 'ocean', key: 'tOcean', sw: ['#EEF7F7', '#FFFFFF', '#0F766E'] },
  { value: 'lavender', key: 'tLav', sw: ['#F5F2FC', '#FFFFFF', '#6D28D9'] },
  { value: 'deepsea', key: 'tDeep', sw: ['#08171B', '#0F2A30', '#5EEAD4'] },
  { value: 'violetnight', key: 'tNight', sw: ['#140E24', '#1E1635', '#C4B5FD'] },
];
