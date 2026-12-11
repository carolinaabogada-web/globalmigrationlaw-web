/**
 * Official company data, shown in the footer and the legal pages.
 * BBVA's TPV validation requires the name, email and phone shown on
 * the site to match the merchant contract exactly, so this is the one
 * place to change them.
 */
export const COMPANY = {
  legalName: 'Global Migration Law, S.L.',
  cif: 'B05838545',
  address: 'C/ del Ave, 7, bloque 2, 3.º C, 28770 Colmenar Viejo (Madrid)',
  email: 'carolina.abogada@globalmigrationlaw.es',
  phone: '+34 621 058 576',
  phoneHref: 'tel:+34621058576',
  website: 'www.globalmigrationlaw.es',
  registrySheet: 'M-901662',
  lawyer: 'Carolina Díaz Calderón',
  icamNumber: '97778',
} as const;
