import { type SchemaTypeDefinition } from 'sanity';

import localeString from './objects/localeString';
import localeText from './objects/localeText';
import ctaBlock from './objects/ctaBlock';
import seo from './objects/seo';
import themeColors from './objects/themeColors';
import legalTable from './objects/legalTable';
import legalDynamic from './objects/legalDynamic';
import legalBody from './objects/legalBody';

import siteSettings from './documents/siteSettings';
import homePage from './documents/homePage';
import specialty from './documents/specialty';
import specialtiesPage from './documents/specialtiesPage';
import teamMember from './documents/teamMember';
import teamPage from './documents/teamPage';
import aboutPage from './documents/aboutPage';
import legalPage from './documents/legalPage';
import bookingAcceptance from './documents/bookingAcceptance';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // objects
    localeString,
    localeText,
    ctaBlock,
    seo,
    themeColors,
    legalTable,
    legalDynamic,
    legalBody,
    // singletons
    siteSettings,
    homePage,
    specialtiesPage,
    teamPage,
    aboutPage,
    // collections
    specialty,
    teamMember,
    // fixed legal pages (one document per slug)
    legalPage,
    // written by the site, read-only in the studio
    bookingAcceptance,
  ],
};
