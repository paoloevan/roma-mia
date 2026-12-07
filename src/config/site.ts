export type Lang = 'it' | 'en';

export const SITE = {
  name: 'Roma Mia',
  url: 'https://roma-mia.vercel.app',
  // Imposta showSupport: true quando vuoi riattivare il collegamento PayPal
  showSupport: false,
  // Sostituisci con il tuo link PayPal.me reale (es. https://www.paypal.me/tuonome)
  paypalUrl: 'https://www.paypal.me/TUO_NOME_PAYPAL',
  it: {
    tagline: '48 itinerari a piedi a Roma',
    description:
      'Guida indipendente e gratuita di Roma: 48 itinerari a piedi divisi in quattro volumi tra grandi classici, rioni storici, chiese con capolavori gratuiti, ville storiche e architetture del Novecento.',
    locale: 'it_IT',
    altLocale: 'en_US',
    inLanguage: 'it-IT',
    coffeeTitle: 'Sostieni questo progetto editoriale',
    coffeeText:
      'Roma Mia è una guida indipendente, gratuita e priva di pubblicità. Se questi itinerari ti hanno accompagnato alla scoperta della città, puoi offrire un caffè tramite PayPal.',
    coffeeBtn: 'Offri un caffè (PayPal)',
  },
  en: {
    tagline: '48 walking itineraries in Rome',
    description:
      'Independent, free editorial guide to Rome: 48 walking itineraries organized into four volumes covering iconic landmarks, historic districts, free church masterpieces, historic villas and 20th-century architecture.',
    locale: 'en_US',
    altLocale: 'it_IT',
    inLanguage: 'en-US',
    coffeeTitle: 'Support this independent guide',
    coffeeText:
      'Roma Mia is an independent, ad-free cultural guide. If these walking itineraries helped you discover Rome, you can support the project with a coffee via PayPal.',
    coffeeBtn: 'Buy me a coffee (PayPal)',
  },
};

export const COLLECTIONS = [
  {
    id: 'classici',
    roman: 'I',
    it: {
      name: 'I Grandi Classici',
      shortName: 'Classici',
      description: 'Colosseo, Pantheon, Fontana di Trevi, San Pietro, Piazza Navona, Caracalla e Galleria Borghese.',
    },
    en: {
      name: 'The Great Classics',
      shortName: 'Classics',
      description: 'The Colosseum, Pantheon, Trevi Fountain, St. Peter’s, Piazza Navona, Baths of Caracalla and Borghese Gallery.',
    },
  },
  {
    id: 'segreta',
    roman: 'II',
    it: {
      name: 'Roma Segreta e Rioni Storici',
      shortName: 'Roma Segreta',
      description: 'Vicoli intatti, chiese con capolavori gratuiti di Caravaggio e Bernini, illusioni ottiche barocche e statue parlanti.',
    },
    en: {
      name: 'Hidden Rome & Historic Rioni',
      shortName: 'Hidden Rome',
      description: 'Intact ancient lanes, churches holding free Caravaggio and Bernini masterpieces, Baroque optical illusions and talking statues.',
    },
  },
  {
    id: 'ville-natura',
    roman: 'III',
    it: {
      name: 'Ville, Parchi e Via Appia',
      shortName: 'Ville e Parchi',
      description: 'Acquedotti monumentali, ville nobiliari con musei sempre gratuiti, la Valle della Caffarella e i grandi belvedere.',
    },
    en: {
      name: 'Villas, Parks & Appian Way',
      shortName: 'Villas & Parks',
      description: 'Monumental aqueducts, historic villas with permanently free museums, Caffarella Valley and panoramic viewpoints.',
    },
  },
  {
    id: 'moderna',
    roman: 'IV',
    it: {
      name: 'Architettura del Novecento e Borghi',
      shortName: 'Novecento e Borghi',
      description: 'Garbatella, Quartiere Coppedè, EUR razionalista, Flaminio contemporaneo, Testaccio industriale, Pigneto e Ostia Antica.',
    },
    en: {
      name: '20th-Century Rome & Borghi',
      shortName: 'Modern & Borghi',
      description: 'Garbatella, Coppedè, Rationalist EUR, contemporary Flaminio, industrial Testaccio, Pigneto and the medieval borgo of Ostia Antica.',
    },
  },
] as const;

export function getAlternatePaths(currentPath: string): { it: string; en: string } {
  const p = currentPath.endsWith('/') ? currentPath : `${currentPath}/`;

  if (p === '/' || p === '/en/') {
    return { it: '/', en: '/en/' };
  }
  if (p === '/itinerari/' || p === '/en/itineraries/') {
    return { it: '/itinerari/', en: '/en/itineraries/' };
  }
  if (p === '/guide/musei-gratis/' || p === '/en/guides/free-museums/') {
    return { it: '/guide/musei-gratis/', en: '/en/guides/free-museums/' };
  }
  if (p.startsWith('/itinerari/')) {
    const slug = p.replace('/itinerari/', '');
    return { it: `/itinerari/${slug}`, en: `/en/itineraries/${slug}` };
  }
  if (p.startsWith('/en/itineraries/')) {
    const slug = p.replace('/en/itineraries/', '');
    return { it: `/itinerari/${slug}`, en: `/en/itineraries/${slug}` };
  }
  return { it: '/', en: '/en/' };
}
