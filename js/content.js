/* =================================================================
   VVI — Content beheer
   Pas dit bestand aan om events en nieuwsberichten toe te voegen.

   NIEUW EVENT toevoegen:
     1. Kopieer een bestaand object in VVI_EVENTS
     2. Plak het bovenaan de array (recentste eerst)
     3. Vul de velden in; verwijder velden die niet van toepassing zijn
     4. Zet past: false voor aankomende events (toont Registreren-knop)
     5. Kies een icon: pulse / briefcase / search / shield / chip / globe / newsletter

   NIEUW NIEUWSBERICHT toevoegen:
     1. Kopieer een bestaand object in VVI_NEWS
     2. Plak het bovenaan de array (recentste eerst)
     3. De eerste 3 items verschijnen automatisch als kaartjes op de homepage
     4. Voor een item met foto: stel image in op het bestandspad (bv. 'assets/foto.jpg')
        en zet gradient en icon op null
================================================================= */

const VVI_EVENTS = [

  // ── 2026 ──────────────────────────────────────────────────────
  {
    year:        2026,
    day:         '8',
    month:       'Apr',
    title:       'BTI-jaarverslag 2025 en State of Dutch Tech',
    location:    'Stibbe, Beethovenstraat 10, Amsterdam',
    time:        '16:00',
    description: 'Themabijeenkomst over het BTI-jaarverslag 2025 en de State of Dutch Tech, met bijzondere aandacht voor de rol van (publieke) investeerders bij schaalvergroting, strategische technologie en economische veiligheid.',
    speakers: [
      { name: 'Ivo Nobel',        org: 'Bureau Toetsing Investeringen', desc: 'toelichting op het jaarverslag BTI over 2025 en actuele ontwikkelingen' },
      { name: 'Rinke Zonneveld', org: 'CEO Invest-NL',                 desc: 'State of Dutch Tech en (publieke) investeringsbelangen — interview door Roos Elemans en Boyd Wolffers' },
    ],
    program: [
      { time: '16:00–16:15', activity: 'Inloop' },
      { time: '16:15–17:00', activity: 'Ivo Nobel (BTI)' },
      { time: '17:00–18:00', activity: 'Interview met Rinke Zonneveld (Invest-NL) door Roos Elemans en Boyd Wolffers' },
      { time: '18:00–19:30', activity: 'Borrel' },
    ],
    registerUrl: 'https://lnkd.in/e2pvmRm6',
    contact:     'vvi@nautadutilh.com',
    gradient:    'linear-gradient(145deg, #0c1a3a 0%, #1C3C7E 55%, #9B1C28 100%)',
    icon:        'pulse',
    past:        false,
  },

  // ── 2025 ──────────────────────────────────────────────────────
  {
    year:     2025,
    day:      '28',
    month:    'Okt',
    title:    'Private Equity en FDI-toetsing op grond van de Wet Vifo',
    location: 'Houthoff, Amsterdam',
    time:     '16:00',
    speakers: [
      { name: 'Sander van Vreumingen', org: 'IK Investments',                                            desc: 'leiding aan het Small Cap Investment team, brede ervaring in de industriële sector' },
      { name: 'Philip van der Eijk',   org: 'Partner Corporate/M&A, Houthoff',                           desc: 'internationale M&A-transacties voor private equity fondsen' },
      { name: 'Marco de Vries',        org: 'Senior Associate mededingings- en FDI-team, Loyens & Loeff', desc: 'internationale transacties voor private equity fondsen' },
    ],
    program: [
      { time: '16:00–16:30', activity: 'Inloop' },
      { time: '16:30–18:00', activity: 'Sander van Vreumingen, Philip van der Eijk en Marco de Vries – Private Equity en FDI' },
      { time: '18:00–19:00', activity: 'Borrel' },
    ],
    gradient: 'linear-gradient(145deg, #0f1a2e 0%, #1a3050 50%, #243d64 100%)',
    icon:     'briefcase',
    past:     true,
  },
  {
    year:     2025,
    day:      '21',
    month:    'Mei',
    title:    'FDI-toetsing over 2024 en screening van personen in tijden van geopolitieke druk',
    location: 'NautaDutilh, Beethovenstraat 400, Amsterdam',
    time:     '16:30',
    speakers: [
      { name: 'Ivo Nobel',                org: 'Bureau Toetsing Investeringen', desc: 'toelichting op het jaarverslag BTI over 2024' },
      { name: 'David Vonk & Rosa Voulon', org: 'Proximities',                  desc: "geopolitieke risico's en screenings in tijden van geopolitieke druk" },
    ],
    program: [
      { time: '16:15–16:30', activity: 'Inloop' },
      { time: '16:30–17:30', activity: 'Ivo Nobel – Jaarverslag BTI over 2024' },
      { time: '17:30–18:30', activity: "David Vonk en Rosa Voulon – Geopolitieke risico's en screenings" },
      { time: '18:30–19:30', activity: 'Borrel' },
    ],
    gradient: 'linear-gradient(145deg, #0d1a3a 0%, #1C3C7E 100%)',
    icon:     'search',
    past:     true,
  },

  // ── 2024 ──────────────────────────────────────────────────────
  {
    year:     2024,
    day:      '8',
    month:    'Okt',
    title:    'BTI Best Practices',
    gradient: 'linear-gradient(145deg, #1C3C7E 0%, #9B1C28 100%)',
    icon:     'shield',
    past:     true,
  },
  {
    year:     2024,
    day:      '25',
    month:    'Jun',
    title:    'Semiconductors & Zeer sensitieve technologie',
    gradient: 'linear-gradient(145deg, #0a0f1e 0%, #1C3C7E 100%)',
    icon:     'chip',
    past:     true,
  },
  {
    year:     2024,
    day:      '27',
    month:    'Feb',
    title:    'Economische veiligheid in de EU',
    gradient: 'linear-gradient(145deg, #0d1a3a 0%, #1a3a7e 100%)',
    icon:     'globe',
    past:     true,
  },

];

const VVI_NEWS = [

  // ── Recentste bovenaan ────────────────────────────────────────
  // De eerste 3 items verschijnen automatisch op de homepage

  {
    date:         '8 april 2026',
    dateShort:    '8 Apr 2026',
    title:        'BTI-jaarverslag 2025 en State of Dutch Tech',
    excerpt:      'De Vereniging voor Investeringstoetsing organiseert op woensdag 8 april 2026 (aanvang 16:00) bij Stibbe een themabijeenkomst over het BTI-jaarverslag 2025 en de State of Dutch Tech, met bijzondere aandacht voor de rol van (publieke) investeerders bij schaalvergroting, strategische technologie en economische veiligheid. Sprekers: Ivo Nobel (Bureau Toetsing Investeringen) en Rinke Zonneveld (CEO Invest-NL), geïnterviewd door Roos Elemans en Boyd Wolffers.',
    excerptShort: 'Themabijeenkomst bij Stibbe over het BTI-jaarverslag 2025 en de State of Dutch Tech. Sprekers: Ivo Nobel (BTI) en Rinke Zonneveld (CEO Invest-NL), geïnterviewd door Roos Elemans en Boyd Wolffers.',
    linkUrl:      'agenda.html',
    gradient:     'linear-gradient(145deg, #0c1a3a, #1C3C7E 60%, #9B1C28)',
    icon:         'pulse',
    image:        null,
  },
  {
    date:         '28 oktober 2025',
    dateShort:    '28 Okt 2025',
    title:        'Private Equity en FDI-toetsing op grond van de Wet Vifo',
    excerpt:      'De Vereniging voor Investeringstoetsing organiseert op dinsdag 28 oktober 2025 (aanvang 16:00) bij Houthoff een themabijeenkomst over private equity en FDI-toetsing op grond van de Wet Vifo. Sprekers: Sander van Vreumingen (IK Investments), Philip van der Eijk (Houthoff) en Marco de Vries (Loyens & Loeff).',
    excerptShort: 'Themabijeenkomst bij Houthoff over private equity en FDI-toetsing. Sprekers: Sander van Vreumingen (IK Investments), Philip van der Eijk (Houthoff) en Marco de Vries (Loyens & Loeff).',
    linkUrl:      'agenda.html',
    gradient:     'linear-gradient(145deg, #0f1a2e, #1a3050 55%, #243d64)',
    icon:         'briefcase',
    image:        null,
  },
  {
    date:         '21 mei 2025',
    dateShort:    '21 Mei 2025',
    title:        'FDI-toetsing over 2024 en screening van personen in tijden van geopolitieke druk',
    excerpt:      'De Vereniging voor Investeringstoetsing organiseert op woensdag 21 mei 2025 (16:30–19:30) bij NautaDutilh een bijeenkomst over FDI-toetsing over 2024 en screening van personen in tijden van geopolitieke druk. Sprekers: Ivo Nobel (Bureau Toetsing Investeringen) en David Vonk en Rosa Voulon (Proximities).',
    excerptShort: 'Bijeenkomst bij NautaDutilh over FDI-toetsing over 2024 en screening van personen in tijden van geopolitieke druk. Sprekers: Ivo Nobel (BTI) en David Vonk en Rosa Voulon (Proximities).',
    linkUrl:      'agenda.html',
    gradient:     'linear-gradient(145deg, #0d1a3a, #1C3C7E)',
    icon:         'search',
    image:        null,
  },
  {
    date:         '20 december 2023',
    dateShort:    '20 Dec 2023',
    title:        'Nieuwsbrief',
    excerpt:      'Beste geïnteresseerde leden, In 2023 zag zowel de Wet vifo als de Vereniging voor Investeringstoetsing het levenslicht. Wij hebben dit jaar veel geïnteresseerden mogen ontvangen tijdens onze pre-launch en officiële launch. Voor 2024 hebben wij drie bijeenkomsten in de planning: Economische veiligheid in de EU (27 februari), Semiconductors & Zeer sensitieve technologie (25 juni) en BTI Best Practices (8 oktober). Wij hopen u te mogen ontvangen op onze bijeenkomsten in 2024!',
    excerptShort: 'In 2023 zag zowel de Wet vifo als de VVI het levenslicht. Voor 2024 staan drie bijeenkomsten gepland.',
    linkUrl:      'https://verenigingvoorinvesteringstoetsing.nl/evenementen/lezing/nieuwsbrief/',
    gradient:     null,
    icon:         'newsletter',
    image:        null,
  },
  {
    date:         '3 april 2023',
    dateShort:    '3 Apr 2023',
    title:        'Launch event',
    excerpt:      'Op 6 april 2023 om 16:00 is het zover! De Vereniging voor Investeringstoetsing trapt af met een feestelijke lauch op het kantoor van Loyens & Loeff Amsterdam. Ivo Nobel, Hoofd Bureau Toetsing Investeringen, geeft een lezing. Aansluitend vindt een feestelijke borrel plaats met DJ Champagne Queen achter de draaitafel.',
    excerptShort: 'De VVI trapt af met een feestelijke launch op het kantoor van Loyens & Loeff Amsterdam.',
    linkUrl:      'https://verenigingvoorinvesteringstoetsing.nl/evenementen/launch_event/',
    gradient:     null,
    icon:         null,
    image:        'assets/launch_event.png',
  },
  {
    date:         '1 februari 2023',
    dateShort:    '1 Feb 2023',
    title:        'Pre-launch event',
    excerpt:      'Vooruitblikkend op de aanstaande inwerkingtreding van Wet Vifo organiseert de Vereniging voor Investeringstoetsing op donderdag 23 februari om 16:00u. een Pre-Launch Event. Advocaten Boyd Wolffers (Loyens & Loeff) en Stephanie The (De Brauw Blackstone Westbroek) bespreken ontwikkelingen op het gebied van FDI-screening met Ivo Nobel, hoofd van het Bureau Toetsing Investeringen.',
    excerptShort: 'Pre-Launch Event: Boyd Wolffers en Stephanie The bespreken FDI-screening ontwikkelingen met Ivo Nobel (BTI).',
    linkUrl:      'https://verenigingvoorinvesteringstoetsing.nl/uncategorized/pre-launch-event/',
    gradient:     null,
    icon:         null,
    image:        'assets/prelaunch_event.png',
  },

];
