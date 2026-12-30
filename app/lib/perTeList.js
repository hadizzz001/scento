import { withBrand } from './brand';
import { NEW_YEAR_2027, now } from './money';
// Per Te fragrances customers can choose from (35 mL EDP).
// Source: the final Per Te catalogue of January 2027 (received on 28 December 2026).
// Names only: the PT codes are staff-only and live in perTeCodes.js (server).
// The brand is put in front of every name at the end of this file.
// Five fragrances are on the list twice: they are shown as "A" and "B".
//
// Out of stock for now: add `out: true` to its line; it stays on the list, greyed out.
// Not out yet: `soon: true` shows "Coming soon"; delete it when the stock is there.
// Discontinued: delete its line here, but keep its code in perTeCodes.js, because old
// orders still show it. Already off the list: PT118, and since 27 December 2026 PT002
// (Montblanc Legend Black) and PT058 (Christian Dior Sauvage).
// PT150–PT153 are not on it yet: their names are still pending in the catalogue.
export const PER_TE_PRODUCT_ID = '6942dc0632f32d9e9c3e5165';
export const PER_TE_MINIMUM = 3;

// PT120–PT139: "Coming soon" until midnight on 1 January 2027 in Beirut, then
// they can be chosen by themselves; no code change or redeploy is needed.
const NEW_ON_1_JAN_2027 = { from: NEW_YEAR_2027, fromLabel: '1 January 2027' };

// What to show while a fragrance is not on sale yet ("Coming soon · 1 January 2027"), otherwise null.
export const comingSoon = (f) =>
  f?.soon ? 'Coming soon' : f?.from && now() < f.from ? `Coming soon · ${f.fromLabel}` : null;

const LIST = [
  { name: "Acqua di Parma Ladies Rosa" },
  { name: "Azzaro Chrome A" },
  { name: "Azzaro Chrome B" },
  { name: "Azzaro The Most Wanted A" },
  { name: "Azzaro The Most Wanted B" },
  { name: "BDK Parfums Rouge Smoking" },
  { name: "BDK Parfums Tabac Rose" },
  { name: "Bond No. 9" },
  { name: "Burberry Hero" },
  { name: "Bvlgari Le Gemme Azaran" },
  { name: "Carolina Herrera 212 VIP" },
  { name: "Carolina Herrera for Men" },
  { name: "Carolina Herrera Saffron Lazuli" },
  { name: "Caron" },
  { name: "Chopard Oud Malaki" },
  { name: "Christian Dior Addict" },
  { name: "Christian Dior Addict 2" },
  { name: "Christian Dior Fahrenheit" },
  { name: "Christian Dior Gris Dior" },
  { name: "Christian Dior Oud Ispahan" },
  { name: "Christian Dior Sauvage Elixir A" },
  { name: "Christian Dior Sauvage Elixir B" },
  { name: "Creed Viking" },
  { name: "Dunhill Desire Blue" },
  { name: "Dunhill Icon for Men" },
  { name: "Elie Saab Girl of Now" },
  { name: "Emporio Armani Stronger With You Amber" },
  { name: "Fendi Life Essence Eau de Toilette" },
  { name: "Ghubar Al Dhahab (Gold Dust)" },
  { name: "Giardini di Toscana Bianco Latte" },
  { name: "Giorgio Armani Armani Code Elixir" },
  { name: "Giorgio Armani Privé Essence Satin", out: true },
  { name: "Giorgio Armani Privé Gold" },
  { name: "Giorgio Armani Privé Oud Royal" },
  { name: "Giorgio Armani Privé Rose d’Arabie" },
  { name: "Giorgio Armani Privé Vert Malachite" },
  { name: "Givenchy Pour Homme Blue Label" },
  { name: "Gucci Envy 2" },
  { name: "Gucci Oud" },
  { name: "Gucci Uomo" },
  { name: "Guerlain Aqua Allegoria Rosa Rossa", out: true },
  { name: "Guerlain Shalimar", out: true },
  { name: "Hermès Terre d’Hermès" },
  { name: "Hermès Voyage d’Hermès" },
  { name: "Issey Miyake L’Eau d’Issey Pour Homme" },
  { name: "Jacomo de Jacomo" },
  { name: "Jean Paul Gaultier La Belle" },
  { name: "Jean Paul Gaultier Le Male Elixir" },
  { name: "Jo Malone London Oud & Bergamot" },
  { name: "JOOP! Nightflight" },
  { name: "Kayali Eden Sparkling Lychee 39" },
  { name: "Kayali Fleur Majesty Rose Royale 31" },
  { name: "Kayali Maui in a Bottle Sweet Banana 37" },
  { name: "Kayali The Wedding Silk Santal 36" },
  { name: "Kayali Yum Pistachio Gelato 33" },
  { name: "Kenzo Jungle", out: true },
  { name: "Kenzo Parfum d’Été" },
  { name: "Kilian Paris Good Girl Gone Bad" },
  { name: "Lalique Encre Noire Pour Homme" },
  { name: "Lattafa Ameer Al Oudh" },
  { name: "Lattafa Anfas Al Oud" },
  { name: "Lattafa Bade’e Al Oud Oud for Glory" },
  { name: "Lattafa Khamrah" },
  { name: "Lattafa Khamrah Qahwa" },
  { name: "Lattafa Yara" },
  { name: "Louis Vuitton Afternoon Swim" },
  { name: "Louis Vuitton Imagination" },
  { name: "Louis Vuitton Stellar Times" },
  { name: "Maison Francis Kurkdjian 724" },
  { name: "Mancera Black Vanilla" },
  { name: "Mancera Coco Vanille" },
  { name: "Mancera Gold Intense Aoud" },
  { name: "Mancera Red Tobacco" },
  { name: "Mancera Roses Aoud" },
  { name: "Mancera Roses Vanille A" },
  { name: "Mancera Roses Vanille B" },
  { name: "Mancera Tonka Cola" },
  { name: "Montale Arabians Tonka" },
  { name: "Montale Black Aoud" },
  { name: "Montale Crazy in Love" },
  { name: "Montale Intense Café" },
  { name: "Montale Louban" },
  { name: "Montale New Rose" },
  { name: "Montale White Oud Edition" },
  { name: "Montale Wood & Spices" },
  { name: "Montblanc Explorer" },
  { name: "Montblanc Legend" },
  { name: "Narciso Rodriguez For Her (black bottle)" },
  { name: "Narciso Rodriguez For Her (pink bottle)" },
  { name: "Narciso Rodriguez For Her Fleur Musc" },
  { name: "Narciso Rodriguez For Her Musc Noir" },
  { name: "Narciso Rodriguez For Her Musc Noir Rose" },
  { name: "Narciso Rodriguez For Her Musc Nude" },
  { name: "Narciso Rodriguez For Her Pure Musc" },
  { name: "Narciso Rodriguez Narciso Poudrée" },
  { name: "Narciso Rodriguez Narciso Rouge" },
  { name: "Nasomatto Black Afgano" },
  { name: "Nina Ricci Ricci Ricci" },
  { name: "Nishane Ege" },
  { name: "Nishane Shem" },
  { name: "Paco Rabanne Olympéa" },
  { name: "Parfums de Marly Althaïr" },
  { name: "Parfums de Marly Delina Exclusif" },
  { name: "Parfums de Marly Haltane" },
  { name: "Parfums de Marly Layton A" },
  { name: "Parfums de Marly Layton B" },
  { name: "Penhaligon’s Halfeti Leather" },
  { name: "Prada Paradigme" },
  { name: "Rasasi Shuhrah" },
  { name: "Roberto Cavalli Eau de Parfum (2012)" },
  { name: "Sospiro Accento" },
  { name: "Tom Ford Ombré Leather" },
  { name: "Versace Dylan Blue Pour Femme" },
  { name: "Victoria’s Secret Bombshell" },
  { name: "Visconti di Modrone Acqua di Selva" },
  { name: "Xerjoff Erba Gold" },
  { name: "Yves Saint Laurent Supreme Bouquet" },
  { name: "Yves Saint Laurent Tuxedo" },
  { name: "BDK Parfums Impadia", ...NEW_ON_1_JAN_2027 },
  { name: "BDK Parfums Nectar Oud", ...NEW_ON_1_JAN_2027 },
  { name: "BDK Parfums Vanille Caviar", ...NEW_ON_1_JAN_2027 },
  { name: "Byredo Bal d’Afrique", ...NEW_ON_1_JAN_2027 },
  { name: "Cartier Déclaration Parfum", ...NEW_ON_1_JAN_2027 },
  { name: "Chanel Allure Homme", ...NEW_ON_1_JAN_2027 },
  { name: "Christian Dior Purple Oud", ...NEW_ON_1_JAN_2027 },
  { name: "Christian Dior Tobacolor", ...NEW_ON_1_JAN_2027 },
  { name: "Dolce & Gabbana The One Royal Night", ...NEW_ON_1_JAN_2027 },
  { name: "Emporio Armani Stronger With You Sandalwood", ...NEW_ON_1_JAN_2027 },
  { name: "Estée Lauder Pleasures", ...NEW_ON_1_JAN_2027 },
  { name: "Givenchy Very Irrésistible", ...NEW_ON_1_JAN_2027 },
  { name: "Lancôme Poème", ...NEW_ON_1_JAN_2027 },
  { name: "Louis Vuitton Pacific Chill", ...NEW_ON_1_JAN_2027 },
  { name: "Mancera Juicy Flowers", ...NEW_ON_1_JAN_2027 },
  { name: "Tom Ford Lavender Extreme", ...NEW_ON_1_JAN_2027 },
  { name: "Tom Ford Lost Cherry", ...NEW_ON_1_JAN_2027 },
  { name: "Tom Ford Oud Wood", ...NEW_ON_1_JAN_2027 },
  { name: "Victoria’s Secret Very Sexy Orchid", ...NEW_ON_1_JAN_2027 },
  { name: "Yves Saint Laurent Black Opium Extreme", ...NEW_ON_1_JAN_2027 },
  { name: "Amouage Homage Woman", soon: true },
  { name: "Amouage Honour Woman", soon: true },
  { name: "Amouage Interlude Black Iris Man", soon: true },
  { name: "Amouage Sunshine Man", soon: true },
  { name: "Azzaro Chrome Legend", soon: true },
  { name: "Clive Christian Blonde Amber", soon: true },
  { name: "Jacques Bogart Silver Scent", soon: true },
  { name: "Kayali Lovefest Burning Cherry 48", soon: true },
  { name: "Lancôme Trésor Midnight Rose", soon: true },
  { name: "Paradiso", soon: true },
  { name: "Penhaligon’s The Coveted Duchess Rose", soon: true },
];

export const PER_TE_FRAGRANCES = LIST.map((f) => ({ ...f, name: withBrand(f.name) }));

const BY_NAME = new Map(PER_TE_FRAGRANCES.map((f) => [f.name, f]));

/** Why a fragrance cannot be ordered today ("out of stock"…), or null when it can. A bag filled before 1 January holds the names without the brand. */
export const notOnSale = (name) => {
  const f = BY_NAME.get(withBrand(name));
  if (!f) return 'discontinued';
  if (f.out) return 'out of stock';
  return comingSoon(f) ? 'not released yet' : null;
};

export const isPerTe = (product) =>
  !!product && String(product._id || product.id || '') === PER_TE_PRODUCT_ID;
