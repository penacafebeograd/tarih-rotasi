import {portraits} from './dynasty-portraits';

export const historySource = 'https://ttk.gov.tr/osmanli-padisahlari/';
export const treeSource = 'https://collections.louvre.fr/en/ark:/53355/cl010420643';
export const orhanSource = 'https://belleten.gov.tr/tam-metin/80/tur';

// IDs follow first accession. Parent IDs describe descent, independent of succession.
const rulers = [
  [1, null, 'Osman Gazi', 'yak. 1299–1324'],
  [2, 1, 'Orhan Gazi', 'yak. 1324–1362'],
  [3, 2, 'I. Murad', '1362–1389'],
  [4, 3, 'Yıldırım Bayezid', '1389–1402'],
  [5, 4, 'I. Mehmed (Çelebi)', '1413–1421'],
  [6, 5, 'II. Murad', '1421–1444 ve 1446–1451'],
  [7, 6, 'Fatih Sultan Mehmed', '1444–1446 ve 1451–1481'],
  [8, 7, 'II. Bayezid', '1481–1512'],
  [9, 8, 'Yavuz Sultan Selim', '1512–1520'],
  [10, 9, 'Kanuni Sultan Süleyman', '1520–1566'],
  [11, 10, 'II. Selim', '1566–1574'],
  [12, 11, 'III. Murad', '1574–1595'],
  [13, 12, 'III. Mehmed', '1595–1603'],
  [14, 13, 'I. Ahmed', '1603–1617'],
  [15, 13, 'I. Mustafa', '1617–1618 ve 1622–1623'],
  [16, 14, 'II. Osman', '1618–1622'],
  [17, 14, 'IV. Murad', '1623–1640'],
  [18, 14, 'Sultan İbrahim', '1640–1648'],
  [19, 18, 'IV. Mehmed', '1648–1687'],
  [20, 18, 'II. Süleyman', '1687–1691'],
  [21, 18, 'II. Ahmed', '1691–1695'],
  [22, 19, 'II. Mustafa', '1695–1703'],
  [23, 19, 'III. Ahmed', '1703–1730'],
  [24, 22, 'I. Mahmud', '1730–1754'],
  [25, 22, 'III. Osman', '1754–1757'],
  [26, 23, 'III. Mustafa', '1757–1774'],
  [27, 23, 'I. Abdülhamid', '1774–1789'],
  [28, 26, 'III. Selim', '1789–1807'],
  [29, 27, 'IV. Mustafa', '1807–1808'],
  [30, 27, 'II. Mahmud', '1808–1839'],
  [31, 30, 'Abdülmecid', '1839–1861'],
  [32, 30, 'Abdülaziz', '1861–1876'],
  [33, 31, 'V. Murad', '1876'],
  [34, 31, 'II. Abdülhamid', '1876–1909'],
  [35, 31, 'V. Mehmed (Reşad)', '1909–1918'],
  [36, 31, 'VI. Mehmed (Vahdeddin)', '1918–1922'],
];

export const sultans = rulers.map(([id, parentId, name, reign]) => ({
  id, parentId, name, reign, portrait: portraits[id],
}));
export const rulerById = new Map(sultans.map(ruler => [ruler.id, ruler]));
export const childrenOf = id => sultans.filter(ruler => ruler.parentId === id);

export function ancestorsOf(id) {
  const ancestors = [];
  for (let parent = rulerById.get(rulerById.get(id)?.parentId); parent; parent = rulerById.get(parent.parentId)) {
    ancestors.unshift(parent);
  }
  return ancestors;
}
