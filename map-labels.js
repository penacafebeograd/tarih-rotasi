import countryLabels from './globe-labels-tr.json';
import placeLabels from './map-places-en.json';
import {translate} from './localization';

const established = {
  'Ottoman Empire': 'Osmanlı İmparatorluğu',
  'Ottoman Tripolitania': 'Osmanlı Trablusgarbı',
  'Kingdom of the Two Sicilies': 'İki Sicilya Krallığı',
  'Byzantine Empire': 'Doğu Roma İmparatorluğu',
  'Russian Empire': 'Rusya İmparatorluğu',
  'Austrian Empire': 'Avusturya İmparatorluğu',
  'Northern Song': 'Kuzey Song',
  'Joseon': 'Joseon Krallığı',
  'Tibet': 'Tibet',
  'Scandinavian minor kingdoms': 'İskandinav küçük krallıkları',
  'Ghaznavid Empire': 'Gazneliler',
  'Habsburg Monarchy': 'Habsburg Monarşisi',
  'Anglo-Saxon England': 'Anglosakson İngiltere',
  'Georgia': 'Gürcistan',
  'White Huns': 'Akhunlar',
  'Turk Shahis': 'Türk Şahîler',
  'Danish Gold Coast': 'Danimarka Altın Sahili',
  'Denmark-England': 'Danimarka-İngiltere',
  'Dutch Cape Colony': 'Hollanda Kap Kolonisi',
  'Dutch Ceylon': 'Hollanda Seylanı',
  'Portuguese Ceylon': 'Portekiz Seylanı',
  'French Africa': 'Fransız Afrikası',
  'German Africa': 'Alman Afrikası',
  'Portuguese Africa': 'Portekiz Afrikası',
  'Icelandic Commonwealth': 'İzlanda Özgür Devleti',
  'Tangier International Zone': 'Tanca Uluslararası Bölgesi',
  'Kashmir and Jammu': 'Keşmir ve Cammu',
  'Samo\'s Empire': 'Samo İmparatorluğu',
  'Bavarians': 'Bavyeralılar',
  'Zululand': 'Zulu Ülkesi',
  'Classic Veracruz Culture': 'Klasik Veracruz Kültürü',
  'Water Chenla': 'Deniz Çenla',
  'Land Chenla': 'Kara Çenla',
  'Later Western Liang': 'Sonraki Batı Liang',
  'Early Lý Dynasty': 'Erken Lý Hanedanı',
  'Nayaks of Madurai': 'Madurai Nayakları',
  'Jesuit Reducciones': 'Cizvit Misyon Yerleşimleri',
  'Provisional Priamurye Government': 'Geçici Priamurye Hükûmeti',
  'Western Satraps': 'Batı Satrapları',
  'Duchies of Poland': 'Polonya Dükalıkları',
  'Patriarchate of Aquileia': 'Aquileia Patrikliği',
  'Nayaks of Thanjavur': 'Thanjavur Nayakları',
  'Sultan of Yogyakarta': 'Yogyakarta Sultanlığı',
  'Nawabs of Bengal': 'Bengal Nevvabları',
  'Nawab of Awadh': 'Avadh Nevvablığı',
  'Aetolian League': 'Aetolia Birliği',
  'Alodia': 'Alodiya',
  'Angles': 'Angluslar',
  'Asir': 'Asîr',
  'Burgundians': 'Burgundlar',
  'Burkina Faso': 'Burkina Faso',
  'Carantania': 'Karantanya',
  'Chenla': 'Çenla',
  'Comtat Venaissin': 'Venaissin Kontluğu',
  'Cornwall': 'Korniş Bölgesi',
  'Dauphiné': 'Dauphiné',
  'Dumnonia': 'Dumnonya',
  'Dál Riata': 'Dal Riada',
  'Early Cheras': 'Erken Çeralar',
  'Early Cholas': 'Erken Çolalar',
  'Early Pandyas': 'Erken Pandyalar',
  'Elam': 'Elam',
  'Estado Novo': 'Yeni Devlet (Portekiz)',
  'French Consulate': 'Fransız Konsüllüğü',
  'Funan': 'Funan Krallığı',
  'Gojoseon': 'Gojoseon Krallığı',
  'Goryeo': 'Goryeo Krallığı',
  'Haripuñjaya': 'Haripuncaya',
  'Later Liang': 'Sonraki Liang',
  'Later Qin': 'Sonraki Qin',
  'Later Yan': 'Sonraki Yan',
  'Magna Frisia': 'Büyük Frizya',
  'Majapahit': 'Majapahit İmparatorluğu',
  'Mauretania': 'Moritanya (Antik)',
  'Mitanni': 'Mitanni Krallığı',
  'Norse': 'İskandinavlar',
  'Norse Greenland': 'İskandinav Grönland’ı',
  'Nobatia': 'Nobatya',
  'Paphlagonia': 'Paflagonya',
  'Philistia': 'Filistia',
  'Ripuarian Franks': 'Ripuaryen Franklar',
  'Russian-occupied territories': 'Rus işgali altındaki topraklar',
  'Saint Kitts': 'Saint Kitts',
  'Saint Lucia': 'Saint Lucia',
  'Salian Franks': 'Sali Frankları',
  'Srivijaya': 'Srivijaya İmparatorluğu',
  'Strathclyde': 'Strathclyde Krallığı',
  'Surakarta Sunanate': 'Surakarta Sunanlığı',
  'Teotihuacan': 'Teotihuacán',
  'Tenochtitlan': 'Tenoktitlan',
  'Tver': 'Tver Prensliği',
  'Zaire': 'Zaire',
  'Éire': 'İrlanda',
  'Đại Việt': 'Dai Viet',
  'Kuomintang': 'Kuomintang',
  'Chimor': 'Çimor Krallığı',
  'Chüzan': 'Çuzan Krallığı',
  'Lan Na': 'Lan Na Krallığı',
  'Tamna': 'Tamna Krallığı',
  'Tuyuhun': 'Tuyuhun Hanlığı',
  'Tümed': 'Tümed Moğolları',
  'Nanzhao': 'Nançao Krallığı',
  'Nanyue': 'Nanyue Krallığı',
  'Wey': 'Wey Devleti',
  'Jin': 'Jin Devleti',
  'Chu': 'Çu Devleti',
  'Cai': 'Cai Devleti',
  'Chen': 'Çen Devleti',
  'Teng': 'Teng Devleti',
  'Xu': 'Xu Devleti',
  'Zhu': 'Zhu Devleti',
  'Zhongshan': 'Zhongshan Devleti',
  'Minyue': 'Minyue Devleti',
  'Cao Cao': 'Cao Cao Yönetimi',
};
const terms = {
  County: 'Kontluğu', Kingdom: 'Krallığı', Empire: 'İmparatorluğu', Dynasty: 'Hanedanı', Duchy: 'Dükalığı',
  Emirate: 'Emirliği', Principality: 'Prensliği', Sultanate: 'Sultanlığı', Khanate: 'Hanlığı',
  Republic: 'Cumhuriyeti', Electorate: 'Elektörlüğü', 'Free City': 'Serbest Şehri',
  House: 'Hanedanı', Giudicato: 'Yönetimi', Rajahnate: 'Rajahlığı', Taifa: 'Tâifesi',
  Monarchy: 'Monarşisi', States: 'Devletleri', Lords: 'Beyleri', Janapada: 'Janapada Yönetimi',
  League: 'Birliği', Sunanate: 'Sunanlığı', Consulate: 'Konsüllüğü',
};
const qualifiers = {Eastern:'Doğu', Western:'Batı', Northern:'Kuzey', Southern:'Güney', Late:'Geç', Early:'Erken', Later:'Sonraki'};
const nameParts = {
  Aragon: 'Aragon', Brittany: 'Bretonya', Croatia: 'Hırvatistan', Savoy: 'Savoy',
  Sicily: 'Sicilya', Naples: 'Napoli', Sardinia: 'Sardinya', Mongol: 'Moğol',
  'Muscat and Oman': 'Maskat ve Umman', Tangier: 'Tanca', 'Muhammad Ali': 'Mehmed Ali',
  French: 'Fransız',
};
const typePrefix = new RegExp('^(' + Object.keys(terms).join('|') + ') of (.+)$', 'i');
const typeSuffix = new RegExp('^(.+) (' + Object.keys(terms).join('|') + ')$', 'i');
const termByCase = Object.fromEntries(Object.entries(terms).map(([key, value]) => [key.toLowerCase(), value]));

export const mapLanguage = language => language === 'tr' ? 'tr' : 'en';
export const mapTerm = (language, text) => translate(mapLanguage(language), text);
export const placeName = (language, name) => mapLanguage(language) === 'tr' ? name : (placeLabels[name] || name);

export function polityName(language, name) {
  if (mapLanguage(language) !== 'tr') return name;
  const base = name.replace(/^\((.*)\)$/, '$1');
  const match = base.match(typePrefix) || base.match(typeSuffix);
  const imported = countryLabels[name] || countryLabels[base];
  let result = established[base] || (imported === name || imported === base ? null : imported);
  if (!result && match) {
    const prefix = typePrefix.test(base);
    const noun = match[prefix ? 2 : 1];
    const localNoun = nameParts[noun] || noun.replace(/^\w+/, word => qualifiers[word] || word);
    result = localNoun.replace(/ and /g, ' ve ') + ' ' + termByCase[match[prefix ? 1 : 2].toLowerCase()];
  }
  result ??= base;
  return name === base ? result : '(' + result + ')';
}
