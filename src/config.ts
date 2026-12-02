// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Yongchivo Ltd';
export const SITE_DESCRIPTION = 'Yongchivo Ltd is an independent UK studio publishing focused mobile apps. Our first app, PHV Prep UK, is on the App Store and Google Play.';
export const GENERATE_SLUG_FROM_TITLE = false
export const TRANSITION_API = true

// Company facts, in one place. `legalName` must match Companies House exactly:
// it is what Google Play and D-U-N-S compare against. Used by the footer on
// every page, the home page (incl. its structured data) and /about/.
export const COMPANY = {
  legalName: 'YONGCHIVO LTD',
  displayName: 'Yongchivo Ltd',
  number: '17615356',
  office: { street: '61 Bridge Street', town: 'Kington', postcode: 'HR5 3DJ' },
  email: 'hello@yongchivo.com',
};

// The trading disclosure UK companies must show on their website: registered
// name, company number, place of registration and registered office.
export const COMPANY_DISCLOSURE =
  `${COMPANY.legalName} is a company registered in England and Wales, company number ${COMPANY.number}. ` +
  `Registered office: ${COMPANY.office.street}, ${COMPANY.office.town}, ${COMPANY.office.postcode}.`;

export const PHV_PREP_UK = {
  appStore: 'https://apps.apple.com/gb/app/phv-prep-uk-taxi-badge-test/id6776364932',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.phvprepuk.app',
};
