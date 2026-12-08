// The 193 Member States of the United Nations, in the English alphabetical
// order used for seating in the General Assembly Hall.
// [ISO 3166-1 alpha-2, official UN short name in English]
export const STATES = [
  ['AF', 'Afghanistan'], ['AL', 'Albania'], ['DZ', 'Algeria'], ['AD', 'Andorra'], ['AO', 'Angola'],
  ['AG', 'Antigua and Barbuda'], ['AR', 'Argentina'], ['AM', 'Armenia'], ['AU', 'Australia'], ['AT', 'Austria'],
  ['AZ', 'Azerbaijan'],
  ['BS', 'Bahamas'], ['BH', 'Bahrain'], ['BD', 'Bangladesh'], ['BB', 'Barbados'], ['BY', 'Belarus'],
  ['BE', 'Belgium'], ['BZ', 'Belize'], ['BJ', 'Benin'], ['BT', 'Bhutan'], ['BO', 'Bolivia (Plurinational State of)'],
  ['BA', 'Bosnia and Herzegovina'], ['BW', 'Botswana'], ['BR', 'Brazil'], ['BN', 'Brunei Darussalam'], ['BG', 'Bulgaria'],
  ['BF', 'Burkina Faso'], ['BI', 'Burundi'],
  ['CV', 'Cabo Verde'], ['KH', 'Cambodia'], ['CM', 'Cameroon'], ['CA', 'Canada'], ['CF', 'Central African Republic'],
  ['TD', 'Chad'], ['CL', 'Chile'], ['CN', 'China'], ['CO', 'Colombia'], ['KM', 'Comoros'],
  ['CG', 'Congo'], ['CR', 'Costa Rica'], ['CI', 'Côte d’Ivoire'], ['HR', 'Croatia'], ['CU', 'Cuba'],
  ['CY', 'Cyprus'], ['CZ', 'Czechia'],
  ['KP', 'Democratic People’s Republic of Korea'], ['CD', 'Democratic Republic of the Congo'], ['DK', 'Denmark'],
  ['DJ', 'Djibouti'], ['DM', 'Dominica'], ['DO', 'Dominican Republic'],
  ['EC', 'Ecuador'], ['EG', 'Egypt'], ['SV', 'El Salvador'], ['GQ', 'Equatorial Guinea'], ['ER', 'Eritrea'],
  ['EE', 'Estonia'], ['SZ', 'Eswatini'], ['ET', 'Ethiopia'],
  ['FJ', 'Fiji'], ['FI', 'Finland'], ['FR', 'France'],
  ['GA', 'Gabon'], ['GM', 'Gambia'], ['GE', 'Georgia'], ['DE', 'Germany'], ['GH', 'Ghana'],
  ['GR', 'Greece'], ['GD', 'Grenada'], ['GT', 'Guatemala'], ['GN', 'Guinea'], ['GW', 'Guinea-Bissau'],
  ['GY', 'Guyana'],
  ['HT', 'Haiti'], ['HN', 'Honduras'], ['HU', 'Hungary'],
  ['IS', 'Iceland'], ['IN', 'India'], ['ID', 'Indonesia'], ['IR', 'Iran (Islamic Republic of)'], ['IQ', 'Iraq'],
  ['IE', 'Ireland'], ['IL', 'Israel'], ['IT', 'Italy'],
  ['JM', 'Jamaica'], ['JP', 'Japan'], ['JO', 'Jordan'],
  ['KZ', 'Kazakhstan'], ['KE', 'Kenya'], ['KI', 'Kiribati'], ['KW', 'Kuwait'], ['KG', 'Kyrgyzstan'],
  ['LA', 'Lao People’s Democratic Republic'], ['LV', 'Latvia'], ['LB', 'Lebanon'], ['LS', 'Lesotho'], ['LR', 'Liberia'],
  ['LY', 'Libya'], ['LI', 'Liechtenstein'], ['LT', 'Lithuania'], ['LU', 'Luxembourg'],
  ['MG', 'Madagascar'], ['MW', 'Malawi'], ['MY', 'Malaysia'], ['MV', 'Maldives'], ['ML', 'Mali'],
  ['MT', 'Malta'], ['MH', 'Marshall Islands'], ['MR', 'Mauritania'], ['MU', 'Mauritius'], ['MX', 'Mexico'],
  ['FM', 'Micronesia (Federated States of)'], ['MC', 'Monaco'], ['MN', 'Mongolia'], ['ME', 'Montenegro'], ['MA', 'Morocco'],
  ['MZ', 'Mozambique'], ['MM', 'Myanmar'],
  ['NA', 'Namibia'], ['NR', 'Nauru'], ['NP', 'Nepal'], ['NL', 'Netherlands (Kingdom of the)'], ['NZ', 'New Zealand'],
  ['NI', 'Nicaragua'], ['NE', 'Niger'], ['NG', 'Nigeria'], ['MK', 'North Macedonia'], ['NO', 'Norway'],
  ['OM', 'Oman'],
  ['PK', 'Pakistan'], ['PW', 'Palau'], ['PA', 'Panama'], ['PG', 'Papua New Guinea'], ['PY', 'Paraguay'],
  ['PE', 'Peru'], ['PH', 'Philippines'], ['PL', 'Poland'], ['PT', 'Portugal'],
  ['QA', 'Qatar'],
  ['KR', 'Republic of Korea'], ['MD', 'Republic of Moldova'], ['RO', 'Romania'], ['RU', 'Russian Federation'], ['RW', 'Rwanda'],
  ['KN', 'Saint Kitts and Nevis'], ['LC', 'Saint Lucia'], ['VC', 'Saint Vincent and the Grenadines'], ['WS', 'Samoa'], ['SM', 'San Marino'],
  ['ST', 'Sao Tome and Principe'], ['SA', 'Saudi Arabia'], ['SN', 'Senegal'], ['RS', 'Serbia'], ['SC', 'Seychelles'],
  ['SL', 'Sierra Leone'], ['SG', 'Singapore'], ['SK', 'Slovakia'], ['SI', 'Slovenia'], ['SB', 'Solomon Islands'],
  ['SO', 'Somalia'], ['ZA', 'South Africa'], ['SS', 'South Sudan'], ['ES', 'Spain'], ['LK', 'Sri Lanka'],
  ['SD', 'Sudan'], ['SR', 'Suriname'], ['SE', 'Sweden'], ['CH', 'Switzerland'], ['SY', 'Syrian Arab Republic'],
  ['TJ', 'Tajikistan'], ['TH', 'Thailand'], ['TL', 'Timor-Leste'], ['TG', 'Togo'], ['TO', 'Tonga'],
  ['TT', 'Trinidad and Tobago'], ['TN', 'Tunisia'], ['TR', 'Türkiye'], ['TM', 'Turkmenistan'], ['TV', 'Tuvalu'],
  ['UG', 'Uganda'], ['UA', 'Ukraine'], ['AE', 'United Arab Emirates'], ['GB', 'United Kingdom of Great Britain and Northern Ireland'],
  ['TZ', 'United Republic of Tanzania'], ['US', 'United States of America'], ['UY', 'Uruguay'], ['UZ', 'Uzbekistan'],
  ['VU', 'Vanuatu'], ['VE', 'Venezuela (Bolivarian Republic of)'], ['VN', 'Viet Nam'],
  ['YE', 'Yemen'],
  ['ZM', 'Zambia'], ['ZW', 'Zimbabwe'],
];

// Localised names come from the build machine's CLDR data (Intl.DisplayNames),
// with these overrides so the forms match United Nations usage.
export const OVERRIDES = {
  fr: {
    MD: 'République de Moldova', RU: 'Fédération de Russie', KP: 'République populaire démocratique de Corée',
    KR: 'République de Corée', IR: 'Iran (République islamique d’)', SY: 'République arabe syrienne',
    LA: 'République démocratique populaire lao', TZ: 'République-Unie de Tanzanie',
    BO: 'Bolivie (État plurinational de)', VE: 'Venezuela (République bolivarienne du)',
    FM: 'Micronésie (États fédérés de)', GB: 'Royaume-Uni de Grande-Bretagne et d’Irlande du Nord',
    US: 'États-Unis d’Amérique', NL: 'Pays-Bas (Royaume des)', TR: 'Türkiye', CZ: 'Tchéquie', VN: 'Viet Nam',
    BN: 'Brunéi Darussalam', CD: 'République démocratique du Congo', CG: 'Congo', CV: 'Cabo Verde',
    BY: 'Bélarus', MM: 'Myanmar', TL: 'Timor-Leste', SZ: 'Eswatini', MK: 'Macédoine du Nord',
    CI: 'Côte d’Ivoire', KN: 'Saint-Kitts-et-Nevis', ST: 'Sao Tomé-et-Principe',
  },
  ro: {
    MD: 'Republica Moldova', RU: 'Federația Rusă', KP: 'Republica Populară Democrată Coreeană',
    KR: 'Republica Coreea', IR: 'Iran (Republica Islamică)', SY: 'Republica Arabă Siriană',
    LA: 'Republica Democrată Populară Laos', TZ: 'Republica Unită a Tanzaniei',
    BO: 'Bolivia (Statul Plurinațional)', VE: 'Venezuela (Republica Bolivariană)',
    FM: 'Micronezia (Statele Federate ale)', GB: 'Regatul Unit al Marii Britanii și Irlandei de Nord',
    US: 'Statele Unite ale Americii', NL: 'Țările de Jos (Regatul)', TR: 'Türkiye', CZ: 'Cehia', VN: 'Viet Nam',
    BN: 'Brunei Darussalam', CD: 'Republica Democratică Congo', CG: 'Congo', CV: 'Cabo Verde',
    BY: 'Belarus', MM: 'Myanmar', TL: 'Timor-Leste', SZ: 'Eswatini', MK: 'Macedonia de Nord',
    CI: 'Côte d’Ivoire', KN: 'Saint Kitts și Nevis', ST: 'Sao Tome și Principe',
  },
};

export function stateNames(lang) {
  if (lang === 'en') return STATES.map(([code, name]) => ({ code, name }));
  const dn = new Intl.DisplayNames([lang], { type: 'region' });
  const ov = OVERRIDES[lang] || {};
  return STATES.map(([code, en]) => ({ code, name: ov[code] || dn.of(code) || en }));
}

// The hall: 193 identical seats in eight concentric rows, the President's rostrum at the centre.
// Seats run row by row from the front, left to right, in the English alphabetical order of STATES.
export const HALL_ROWS = [13, 16, 19, 23, 26, 29, 32, 35];
export const HALL = { inner: 100, step: 25 };
export function hallSeats() {
  const seats = [];
  HALL_ROWS.forEach((count, row) => {
    const r = HALL.inner + row * HALL.step;
    for (let k = 0; k < count; k++) {
      const a = Math.PI - (k * Math.PI) / (count - 1);
      seats.push({ row, x: +(r * Math.cos(a)).toFixed(2), y: +(-r * Math.sin(a)).toFixed(2) });
    }
  });
  if (seats.length !== STATES.length) throw new Error(`The hall has ${seats.length} seats, expected ${STATES.length}`);
  return seats;
}
