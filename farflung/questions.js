/*
  Farflung question bank and rules.
  Each set has five tiers, from the answers most people think of first to the ones
  few people do. Tiers are hand-graded estimates, not player statistics.
  Entries are separated by commas; "Name=alias=alias" accepts other spellings.
*/
(function (root) {
const PACES = [10, 25, 45, 70, 100];

const SETS = [
  { id: 'elements', ask: 'Name a chemical element', tiers: [
    'Hydrogen, Oxygen, Gold, Carbon, Helium, Iron, Silver',
    'Nitrogen, Copper, Sodium, Lead, Zinc, Calcium, Neon, Aluminium=Aluminum, Potassium, Uranium, Nickel, Tin, Mercury, Lithium, Chlorine, Magnesium',
    'Titanium, Silicon, Sulfur=Sulphur, Phosphorus, Platinum, Fluorine, Iodine, Argon, Plutonium, Cobalt, Krypton, Xenon, Radon, Radium, Boron, Arsenic, Chromium, Tungsten=Wolfram, Beryllium, Manganese',
    'Bromine, Bismuth, Palladium, Cadmium, Barium, Strontium, Selenium, Caesium=Cesium, Polonium, Einsteinium, Gallium, Germanium, Vanadium, Antimony, Rhodium, Iridium, Osmium, Zirconium, Thorium, Americium, Neodymium, Francium, Molybdenum, Rubidium, Tellurium, Curium, Californium, Thallium, Indium',
    'Scandium, Yttrium, Niobium, Technetium, Ruthenium, Lanthanum, Cerium, Praseodymium, Promethium, Samarium, Europium, Gadolinium, Terbium, Dysprosium, Holmium, Erbium, Thulium, Ytterbium, Lutetium, Hafnium, Tantalum, Rhenium, Astatine, Actinium, Protactinium, Neptunium, Berkelium, Fermium, Mendelevium, Nobelium, Lawrencium, Rutherfordium, Dubnium, Seaborgium, Bohrium, Hassium, Meitnerium, Darmstadtium, Roentgenium, Copernicium, Nihonium, Flerovium, Moscovium, Livermorium, Tennessine, Oganesson'] },
  { id: 'states', ask: 'Name a US state', tiers: [
    'California, Texas, New York, Florida',
    'Washington, Hawaii, Alaska, Nevada, Arizona, Colorado, Illinois, Georgia, Ohio, Michigan',
    'Oregon, Utah, Pennsylvania, New Jersey, Massachusetts, Virginia, North Carolina, Tennessee, Louisiana, Minnesota, Wisconsin, New Mexico, Maine, Indiana, Alabama',
    'South Carolina, Kentucky, Missouri, Kansas, Oklahoma, Mississippi, Montana, Idaho, Iowa, Maryland, Connecticut, Vermont, Wyoming',
    'Nebraska, Arkansas, Delaware, Rhode Island, New Hampshire, West Virginia, North Dakota, South Dakota'] },
  { id: 'africa', ask: 'Name a country in Africa', tiers: [
    'South Africa, Egypt, Nigeria, Kenya',
    'Morocco, Ethiopia, Ghana, Algeria, Libya, Madagascar, Tunisia, Zimbabwe, Somalia, Uganda',
    'Sudan, Tanzania, Senegal, Rwanda, Cameroon, Mali, Angola, Namibia, Zambia, Botswana, Ivory Coast=Cote dIvoire, Democratic Republic of the Congo=DR Congo=DRC=Congo Kinshasa',
    'Chad, Niger, Mozambique, Republic of the Congo=Congo=Congo Brazzaville, Liberia, Sierra Leone, Gambia, Malawi, South Sudan, Eritrea, Gabon, Mauritius, Seychelles, Burkina Faso, Togo, Benin, Central African Republic=CAR, Guinea',
    'Burundi, Lesotho, Eswatini=Swaziland, Djibouti, Comoros, Cape Verde=Cabo Verde, Equatorial Guinea, Guinea-Bissau, Mauritania, Sao Tome and Principe=Sao Tome'] },
  { id: 'europe', ask: 'Name a country in Europe', tiers: [
    'France, Germany, Italy, Spain, United Kingdom=UK=Great Britain=Britain=England',
    'Portugal, Ireland, Greece, Poland, Sweden, Norway, Switzerland, Netherlands=Holland, Belgium, Russia, Ukraine',
    'Austria, Denmark, Finland, Iceland, Hungary, Romania, Croatia, Czechia=Czech Republic, Turkey=Turkiye, Serbia, Vatican City=Vatican=Holy See',
    'Bulgaria, Slovakia, Slovenia, Estonia, Latvia, Lithuania, Albania, Luxembourg, Malta, Monaco, Cyprus, Belarus, Bosnia and Herzegovina=Bosnia',
    'North Macedonia=Macedonia, Montenegro, Moldova, Kosovo, Andorra, San Marino, Liechtenstein, Georgia, Armenia, Azerbaijan, Kazakhstan'] },
  { id: 'asia', ask: 'Name a country in Asia', tiers: [
    'China, Japan, India, South Korea=Korea',
    'Thailand, Vietnam, North Korea, Russia, Indonesia, Philippines, Pakistan, Singapore, Malaysia, Iran, Iraq',
    'Afghanistan, Saudi Arabia, Israel, Mongolia, Bangladesh, Nepal, Taiwan, Cambodia, Sri Lanka, Turkey=Turkiye, Syria, United Arab Emirates=UAE, Qatar, Laos',
    'Myanmar=Burma, Kazakhstan, Uzbekistan, Lebanon, Jordan, Yemen, Kuwait, Oman, Bhutan, Maldives, Palestine, Georgia, Armenia, Azerbaijan',
    'Kyrgyzstan, Tajikistan, Turkmenistan, Brunei, Bahrain, Timor-Leste=East Timor, Cyprus'] },
  { id: 'americas', ask: 'Name a country in the Americas', tiers: [
    'United States=USA=US=America=United States of America, Canada, Mexico, Brazil',
    'Argentina, Chile, Peru, Colombia, Cuba, Venezuela, Jamaica',
    'Bolivia, Ecuador, Uruguay, Paraguay, Costa Rica, Panama, Guatemala, Haiti, Dominican Republic, Bahamas',
    'Honduras, Nicaragua, El Salvador, Barbados, Trinidad and Tobago=Trinidad, Belize, Guyana',
    'Suriname, Dominica, Grenada, Saint Lucia, Antigua and Barbuda=Antigua, Saint Kitts and Nevis=Saint Kitts, Saint Vincent and the Grenadines=Saint Vincent'] },
  { id: 'capitals', ask: 'Name a US state capital', tiers: [
    'Austin, Sacramento, Boston, Phoenix, Denver',
    'Atlanta, Honolulu, Albany, Nashville, Salt Lake City, Columbus',
    'Indianapolis, Juneau, Tallahassee, Little Rock, Oklahoma City, Santa Fe, Richmond, Saint Paul, Baton Rouge, Raleigh',
    'Olympia, Salem, Boise, Des Moines, Lansing, Madison, Springfield, Harrisburg, Trenton, Hartford, Providence, Lincoln, Montgomery, Carson City, Annapolis, Columbia',
    'Topeka, Cheyenne, Helena, Bismarck, Pierre, Jefferson City, Jackson, Frankfort, Charleston, Dover, Concord, Montpelier, Augusta'] },
  { id: 'presidents', ask: 'Name a US president by surname', tiers: [
    'Washington=George Washington, Lincoln=Abraham Lincoln, Obama=Barack Obama, Trump=Donald Trump, Biden=Joe Biden',
    'Bush=George Bush=George W Bush=George HW Bush, Clinton=Bill Clinton, Kennedy=JFK=John F Kennedy, Reagan=Ronald Reagan, Roosevelt=FDR=Theodore Roosevelt=Teddy Roosevelt=Franklin Roosevelt, Jefferson=Thomas Jefferson, Nixon=Richard Nixon',
    'Adams=John Adams=John Quincy Adams, Carter=Jimmy Carter, Ford=Gerald Ford, Johnson=Lyndon Johnson=LBJ=Andrew Johnson, Eisenhower=Dwight Eisenhower, Truman=Harry Truman, Jackson=Andrew Jackson, Grant=Ulysses Grant=Ulysses S Grant, Madison=James Madison',
    'Wilson=Woodrow Wilson, Hoover=Herbert Hoover, Monroe=James Monroe, Taft=William Howard Taft, McKinley=William McKinley, Garfield=James Garfield, Coolidge=Calvin Coolidge, Harrison=Benjamin Harrison=William Henry Harrison, Polk=James Polk=James K Polk',
    'Van Buren=Martin Van Buren, Tyler=John Tyler, Taylor=Zachary Taylor, Fillmore=Millard Fillmore, Pierce=Franklin Pierce, Buchanan=James Buchanan, Hayes=Rutherford Hayes=Rutherford B Hayes, Arthur=Chester Arthur=Chester A Arthur, Cleveland=Grover Cleveland, Harding=Warren Harding'] },
  { id: 'shakespeare', ask: 'Name a play by Shakespeare', tiers: [
    'Romeo and Juliet, Hamlet, Macbeth',
    'Othello, King Lear=Lear, A Midsummer Nights Dream=Midsummer Nights Dream, Julius Caesar, The Tempest',
    'Much Ado About Nothing, The Taming of the Shrew, Twelfth Night, The Merchant of Venice, As You Like It, Richard III=Richard the Third, Antony and Cleopatra',
    'Henry V=Henry the Fifth, The Comedy of Errors, The Winters Tale, Richard II=Richard the Second, Titus Andronicus, Coriolanus, Alls Well That Ends Well, Measure for Measure, Henry IV=Henry IV Part 1=Henry IV Part 2=Henry the Fourth, The Merry Wives of Windsor',
    'Loves Labours Lost, The Two Gentlemen of Verona, Troilus and Cressida, Timon of Athens, Cymbeline, Pericles=Pericles Prince of Tyre, King John, Henry VI=Henry VI Part 1=Henry VI Part 2=Henry VI Part 3=Henry the Sixth, Henry VIII=Henry the Eighth, The Two Noble Kinsmen'] },
  { id: 'greek', ask: 'Name a letter of the Greek alphabet', tiers: [
    'Alpha, Beta, Omega',
    'Gamma, Delta, Pi, Sigma',
    'Theta, Epsilon, Lambda, Zeta',
    'Kappa, Phi, Psi, Omicron, Iota, Eta, Chi',
    'Mu, Nu, Xi, Rho, Tau, Upsilon'] },
  { id: 'constellations', ask: 'Name one of the 88 constellations', tiers: [
    'Orion, Ursa Major=Great Bear, Ursa Minor=Little Bear, Leo',
    'Gemini, Scorpius=Scorpio, Taurus, Aquarius, Pisces, Cancer, Virgo, Libra, Aries, Sagittarius, Capricornus=Capricorn, Cassiopeia',
    'Andromeda, Pegasus, Hercules, Draco, Cygnus, Perseus, Phoenix, Crux=Southern Cross, Centaurus, Hydra',
    'Lyra, Aquila, Canis Major, Canis Minor, Bootes, Cepheus, Auriga, Delphinus, Ophiuchus, Corvus, Lynx, Lupus, Serpens, Lepus, Cetus, Eridanus, Monoceros, Corona Borealis, Carina, Vela, Pavo',
    'Antlia, Apus, Ara, Caelum, Camelopardalis, Canes Venatici, Chamaeleon, Circinus, Columba, Coma Berenices, Corona Australis, Crater, Dorado, Equuleus, Fornax, Grus, Horologium, Hydrus, Indus, Lacerta, Leo Minor, Mensa, Microscopium, Musca, Norma, Octans, Pictor, Piscis Austrinus, Puppis, Pyxis, Reticulum, Sagitta, Sculptor, Scutum, Sextans, Telescopium, Triangulum, Triangulum Australe, Tucana, Volans, Vulpecula'] },
  { id: 'nba', ask: 'Name an NBA team by nickname', tiers: [
    'Lakers=Los Angeles Lakers=LA Lakers, Bulls=Chicago Bulls, Celtics=Boston Celtics, Warriors=Golden State Warriors',
    'Heat=Miami Heat, Knicks=New York Knicks, Nets=Brooklyn Nets, Spurs=San Antonio Spurs, Mavericks=Dallas Mavericks=Mavs, Rockets=Houston Rockets, Cavaliers=Cleveland Cavaliers=Cavs',
    '76ers=Philadelphia 76ers=Sixers, Suns=Phoenix Suns, Bucks=Milwaukee Bucks, Raptors=Toronto Raptors, Clippers=Los Angeles Clippers=LA Clippers, Nuggets=Denver Nuggets, Thunder=Oklahoma City Thunder',
    'Hawks=Atlanta Hawks, Magic=Orlando Magic, Pistons=Detroit Pistons, Jazz=Utah Jazz, Timberwolves=Minnesota Timberwolves, Pacers=Indiana Pacers, Grizzlies=Memphis Grizzlies',
    'Trail Blazers=Portland Trail Blazers=Blazers, Kings=Sacramento Kings, Hornets=Charlotte Hornets, Pelicans=New Orleans Pelicans, Wizards=Washington Wizards'] },
  { id: 'nfl', ask: 'Name an NFL team by nickname', tiers: [
    'Cowboys=Dallas Cowboys, Patriots=New England Patriots, Chiefs=Kansas City Chiefs, Packers=Green Bay Packers, Eagles=Philadelphia Eagles',
    'Steelers=Pittsburgh Steelers, 49ers=San Francisco 49ers=Niners, Giants=New York Giants, Bears=Chicago Bears, Dolphins=Miami Dolphins, Raiders=Las Vegas Raiders, Seahawks=Seattle Seahawks',
    'Vikings=Minnesota Vikings, Bills=Buffalo Bills, Jets=New York Jets, Ravens=Baltimore Ravens, Lions=Detroit Lions, Broncos=Denver Broncos, Saints=New Orleans Saints, Rams=Los Angeles Rams=LA Rams',
    'Browns=Cleveland Browns, Bengals=Cincinnati Bengals, Falcons=Atlanta Falcons, Buccaneers=Tampa Bay Buccaneers=Bucs, Commanders=Washington Commanders, Chargers=Los Angeles Chargers=LA Chargers, Colts=Indianapolis Colts',
    'Panthers=Carolina Panthers, Cardinals=Arizona Cardinals, Texans=Houston Texans, Titans=Tennessee Titans, Jaguars=Jacksonville Jaguars'] },
  { id: 'eurocaps', ask: 'Name a capital city in Europe', tiers: [
    'London, Paris, Rome, Berlin, Madrid',
    'Dublin, Lisbon, Athens, Amsterdam, Vienna, Moscow, Brussels, Kyiv=Kiev',
    'Stockholm, Oslo, Copenhagen, Helsinki, Warsaw, Prague, Budapest, Reykjavik, Bern=Berne, Edinburgh, Cardiff, Belfast',
    'Bucharest, Sofia, Belgrade, Zagreb, Minsk, Bratislava, Riga, Tallinn, Vilnius, Sarajevo, Monaco, Vatican City, Luxembourg=Luxembourg City',
    'Ljubljana, Skopje, Podgorica, Pristina, Chisinau, Tirana, Valletta, Andorra la Vella, San Marino, Vaduz, Nicosia, Tbilisi, Yerevan, Baku'] },
  { id: 'bones', ask: 'Name a bone in the human body', tiers: [
    'Femur=Thigh bone, Rib=Ribs, Humerus=Funny bone, Tibia=Shin bone=Shin',
    'Fibula, Radius, Ulna, Patella=Kneecap, Clavicle=Collarbone, Scapula=Shoulder blade, Hip bone=Pelvis=Hip, Vertebra=Vertebrae',
    'Sternum=Breastbone, Mandible=Jawbone=Jaw, Coccyx=Tailbone, Metatarsal=Metatarsals, Metacarpal=Metacarpals, Phalanx=Phalanges, Stapes=Stirrup, Calcaneus=Heel bone=Heel, Zygomatic=Cheekbone=Zygoma',
    'Sacrum, Maxilla, Malleus=Hammer, Incus=Anvil, Atlas, Talus=Ankle bone, Ilium, Scaphoid, Hyoid, Frontal bone=Frontal, Occipital bone=Occipital, Temporal bone=Temporal, Parietal bone=Parietal, Nasal bone=Nasal, Pubis=Pubic bone',
    'Axis, Ischium, Lunate, Triquetrum=Triquetral, Pisiform, Trapezium, Trapezoid, Capitate, Hamate, Navicular, Cuboid, Cuneiform, Sphenoid, Ethmoid, Vomer, Lacrimal bone=Lacrimal, Palatine bone=Palatine, Inferior nasal concha=Nasal concha'] }
];

const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ')
  .replace(/['\u2018\u2019.]/g, '').replace(/\bst\b/g, 'saint').replace(/^\s*(the|a)\s+/, '').replace(/[^a-z0-9]/g, '');

for (const s of SETS) {
  s.items = s.tiers.flatMap((t, tier) => t.split(',').map(e => {
    const names = e.trim().split('=');
    return { name: names[0], key: norm(names[0]), keys: names.map(norm), tier, paces: PACES[tier] };
  }));
}

// Twists are judged on the name as shown, ignoring spaces and a leading "The".
const TWISTS = [
  { text: 'that starts with a vowel', ok: k => /^[aeiou]/.test(k) },
  { text: 'that ends in a vowel', ok: k => /[aeiou]$/.test(k) },
  { text: 'with six letters or fewer', ok: k => k.length <= 6 },
  { text: 'with nine letters or more', ok: k => k.length >= 9 },
  { text: 'with no letter A in it', ok: k => !k.includes('a') },
  { text: 'with no letter E in it', ok: k => !k.includes('e') },
  { text: 'with a double letter in it', ok: k => /([a-z])\1/.test(k) },
  { text: 'with the letter O in it', ok: k => k.includes('o') },
  { text: 'with the letter R in it', ok: k => k.includes('r') },
  { text: 'that starts with B, C or M', ok: k => /^[bcm]/.test(k) },
  { text: 'that starts with S, T or P', ok: k => /^[stp]/.test(k) }
];

const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const makeRound = (set, twist) => {
  const items = twist ? set.items.filter(i => twist.ok(i.key)) : set.items;
  return { id: set.id, ask: set.ask, twist: twist ? twist.text : '', set, items };
};
const fair = round => round.items.length >= 8 && round.items.filter(i => i.tier >= 3).length >= 3 && round.items.some(i => i.tier <= 1);
const buildRounds = (sets, r) => sets.map((set, i) => {
  if (i === 0 || r() < .3) return makeRound(set);
  return shuffle(TWISTS, r).map(t => makeRound(set, t)).find(fair) || makeRound(set);
});
// Three days use all fifteen sets once, then the order is reshuffled.
const daily = day => { const c = Math.floor(day / 3), at = (day % 3) * 5;
  return buildRounds(shuffle(SETS, rng(c * 7919 + 11)).slice(at, at + 5), rng(day * 104729 + 3)); };
const practice = (r = Math.random) => buildRounds(shuffle(SETS, r).slice(0, 5), r);

const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++)
    q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return p[b.length]; };

// Returns {item} | {offTwist:item} | {none:true}. Small typos pass when only one answer is closest.
const judge = (round, text) => {
  const k = norm(text); if (!k) return { none: true };
  let hit = round.set.items.find(i => i.keys.includes(k));
  if (!hit && k.length >= 5) {
    const max = k.length >= 9 ? 2 : 1; let best = max + 1, tie = false;
    for (const i of round.set.items) { const d = Math.min(...i.keys.filter(x => x.length >= 5).map(x => dist(k, x)), 99);
      if (d < best) { best = d; hit = i; tie = false; } else if (d === best) tie = true; }
    if (best > max || tie) hit = null;
  }
  if (!hit) return { none: true };
  return round.items.includes(hit) ? { item: hit } : { offTwist: hit };
};

// A second throw must land farther: +10 if it does, half the first throw if not.
const rethrow = (first, second) => second && second.paces > first.paces ? second.paces + 10 : Math.floor(first.paces / 2);

const api = { PACES, SETS, TWISTS, norm, daily, practice, judge, rethrow, fair, makeRound };
if (typeof module !== 'undefined') module.exports = api; else root.FF = api;
})(this);
