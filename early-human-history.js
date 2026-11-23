const fossil = ['Hublin ve diğerleri · Cebel İrhud fosilleri', 'https://www.nature.com/articles/nature22336'];
const laos = ['Freidline ve diğerleri · Tam Pà Ling', 'https://www.nature.com/articles/s41467-023-38715-y'];
const australia = ['Clarkson ve diğerleri · Madjedbebe', 'https://www.nature.com/articles/nature22968'];
const americas = ['USGS · White Sands ayak izleri', 'https://www.usgs.gov/publications/independent-age-estimates-resolve-controversy-ancient-human-footprints-white-sands'];
const gobekli = ['UNESCO · Göbekli Tepe', 'https://whc.unesco.org/en/list/1572/'];
const catal = ['UNESCO · Çatalhöyük', 'https://whc.unesco.org/en/list/1405/'];
const mehrgarh = ['UNESCO · Mehrgarh arkeolojik alanı', 'https://whc.unesco.org/en/tentativelists/1876/'];
const egypt = ['Mısır Turizm ve Eski Eserler Bakanlığı · Hanedanlar öncesi dönem',
  'https://egymonuments.gov.eg/historical-periods/predynastic-period/'];
const china = ['Princeton University Art Museum · Çin kronolojisi', 'https://static.artmuseum.princeton.edu/asian-art/china/timeline'];
const brake = ['Saunders ve diğerleri · Watson Brake', 'https://aquila.usm.edu/fac_pubs/8284/'];
const uruk = ['Metropolitan Museum of Art · Uruk', 'https://www.metmuseum.org/essays/uruk-the-first-city'];

function site(name, nameEn, coordinates, text, textEn, source) {
  return {name, nameEn, coordinates, text, textEn, sources:[source], archaeological:true};
}
const irhoud = site('Cebel İrhud', 'Jebel Irhoud', [-8.87,31.86],
  'Fas’taki fosiller ve ilişkili buluntular yaklaşık 315 bin yıl öncesine tarihlendirildi. Erken Homo sapiens’in Afrika’daki uzun evrimine dair kanıttır. Tek bir nokta, türün kesin doğum yerini göstermez.',
  'Fossils and associated finds in Morocco were dated to about 315,000 years ago. They document the long evolution of early Homo sapiens in Africa without pinpointing a single birthplace for the species.', fossil);
const tam = site('Tam Pà Ling', 'Tam Pà Ling', [103.41,20.21],
  'Kuzey Laos’taki mağarada bulunan Homo sapiens kalıntıları, araştırmacılara göre yaklaşık 86–68 bin yıl önce Güneydoğu Asya’da insan varlığını gösteriyor.',
  'Fossils from a cave in northern Laos indicate a Homo sapiens presence in Southeast Asia approximately 86,000–68,000 years ago, according to the study.', laos);
const mad = site('Madjedbebe', 'Madjedbebe', [132.89,-12.5],
  'Kuzey Avustralya’daki bu kaya sığınağının kazı ekibi, en eski insan etkinliğini yaklaşık 65 bin yıl öncesine tarihlendirdi. Bu bir yerleşim kanıtıdır. Avustralya’ya varışın kesin tarihini veya izlenen rotayı tek başına belirlemez.',
  'The excavators of this northern Australian rock shelter dated its earliest occupation to about 65,000 years ago. The site provides evidence of occupation; it does not establish the exact date or route of arrival in Australia.', australia);
const white = site('White Sands', 'White Sands', [-106.18,32.82],
  'New Mexico’daki ayak izleri insanların burada yaşadığına dair doğrudan izlerdir. Bağımsız tarihleme çalışmaları izleri yaklaşık 23–21 bin yıl öncesine yerleştirdi. Buluntu, Amerika’ya girişin tek güzergâhını belirlemez.',
  'Independent dating places these New Mexico footprints at about 23,000–21,000 years ago. They document a human presence without establishing a single route into the Americas.', americas);
const gt = site('Göbekli Tepe', 'Göbekli Tepe', [38.92,37.22],
  'Çanak Çömleksiz Neolitik döneme ait anıtsal çevreler ve dikilitaşlar, şehir devletlerinden binlerce yıl önce örgütlü inşa faaliyetini gösterir.',
  'Monumental enclosures and pillars from the Pre-Pottery Neolithic show that people organized large building projects thousands of years before city-states.', gobekli);
const ch = site('Çatalhöyük', 'Çatalhöyük', [32.83,37.67],
  'Orta Anadolu’daki Doğu Höyük’te bitişik kerpiç evler, gündelik yaşamın ve erken tarım yerleşimlerinin arkeolojik izlerini taşıyor.',
  'The adjoining mud-brick houses of the East Mound preserve evidence of daily life in an early farming settlement in central Anatolia.', catal);
const mh = site('Mehrgarh', 'Mehrgarh', [67.62,29.38],
  'Bugünkü Pakistan’daki yerleşim, Güney Asya’da erken tarım, hayvancılık ve zanaatın uzun gelişimine dair kanıtlar sunar. Daha sonraki İndus kentlerinden önce burada köy yaşamı vardı.',
  'This site in present-day Pakistan documents the long development of early farming, herding and crafts in South Asia. Village life here preceded the later Indus cities.', mehrgarh);
const naq = site('Nakada', 'Naqada', [32.72,25.90],
  'Nil Vadisi’nde hanedanlar öncesi döneme ait mezarlar ve seramikler, Mısır’da siyasî birleşmeden önce gelişmiş yerel toplulukların ve üretim ağlarının varlığını gösterir.',
  'Predynastic graves and pottery in the Nile Valley document local communities and production networks before Egypt’s political unification.', egypt);
const yang = site('Yangshao', 'Yangshao', [111.80,34.81],
  'Sarı Irmak havzasındaki Yangshao geleneği, boyalı seramikler ve Neolitik köylerle tanınır. İşaret bir arkeolojik geleneği temsil eder; çevresine kesin devlet sınırı çizmez.',
  'The Yangshao tradition of the Yellow River basin is known for painted pottery and Neolithic villages. This marker identifies an archaeological tradition, without assigning it fixed state borders.', china);
const wb = site('Watson Brake', 'Watson Brake', [-92.17,32.37],
  'Bugünkü Louisiana’da yaklaşık 5.400–5.500 yıl önce insan eliyle toprak tümsekler oluşturuldu. Bu alan, Kuzey Amerika’da kent devletlerinden bağımsız olarak gelişmiş toplu yapı faaliyetinin bir örneğidir.',
  'People in present-day Louisiana built earthen mounds approximately 5,400–5,500 years ago. They show coordinated construction in North America outside a city-state setting.', brake);
const city = site('Uruk', 'Uruk', [45.64,31.32],
  'Uruk, daha eski Güney Mezopotamya yerleşimlerinin bulunduğu bir bölgede büyüdü. Binlerce yıllık tarım, su yönetimi ve bölgesel alışveriş üzerine gelişen bir kentti.',
  'Uruk grew in a region already dotted with older settlements. Its growth built on a long history of farming, water management and regional exchange.', uruk);

export const preStateSites = {
  '-310000':[irhoud], '-75000':[tam], '-63000':[mad], '-21000':[white], '-9500':[gt],
  '-6500':[ch,mh], '-3400':[city,naq,yang,mh,wb], '-3000':[city,naq,mh],
};
export const preStateFocus = {
  '-310000':[-9,32,1.35], '-75000':[103,20,1.55], '-63000':[132,-12,1.45], '-21000':[-106,33,1.45],
  '-9500':[39,37,1.65], '-6500':[49,32,1.65], '-3400':[38,30,1],
};
export const preStateTimeline = [
  [-310000,'Afrika’da erken Homo sapiens','Early Homo sapiens in Africa'],
  [-75000,'Güneydoğu Asya’da Homo sapiens','Homo sapiens in Southeast Asia'],
  [-63000,'Avustralya’da erken iskân','Early occupation of Australia'],
  [-21000,'Kuzey Amerika’da insan ayak izleri','Human footprints in North America'],
  [-9500,'Göbekli Tepe ve erken Neolitik','Göbekli Tepe and the Early Neolithic'],
  [-6500,'Erken tarım köyleri','Early farming villages'],
];
export const earlyHumanTitle = 'Uruk’tan önce insanlar nerede yaşıyordu?';
export const earlyHumanArticle = {
  years:'Geç Taş Çağı’ndan ilk kentlere',
  introduction:'Uruk bir insan kökeni noktası değil, uzun bir bölgesel dönüşümün ürünü olan bir şehirdi. Homo sapiens Afrika’da yüz binlerce yıl önce evrimleşti. İnsanlar farklı zamanlarda başka kıtalara yayıldı ve birbirinden farklı geçim düzenleri kurdu.',
  sections:[
    ['İnsanların kökeni ve yayılması','Fas’taki Cebel İrhud gibi fosiller, türümüzün Afrika’daki eski geçmişine işaret eder. Laos ve Avustralya’daki buluntular daha sonraki uzak yayılmaları belgeleyen örneklerdir. Bu tarihler farklı araştırmalara, örneklere ve tarihleme yöntemlerine dayanır. Noktalar tek bir topluluğun takip ettiği, kesintisiz bir güzergâh değildir.',fossil],
    ['Yerleşik hayatın farklı biçimleri','Kentlerden binlerce yıl önce Anadolu’da Göbekli Tepe gibi anıtsal yapılar, Çatalhöyük gibi yerleşimler, Güney Asya’da Mehrgarh gibi tarım köyleri vardı. Kuzey Amerika’da Watson Brake, farklı bir geçim ortamında yaşayan insanların ortak yapı faaliyetini gösterir. Tarıma veya kente geçiş için tek bir yol yoktu.',catal],
    ['Uruk’u kimler kurdu?','Arkeolojik buluntular güney Mezopotamya’da Uruk öncesi yerleşime ve uzun bir bölgesel gelişime işaret eder. Uruk’un ilk sakinlerinin tek bir göç dalgasıyla nereden geldiğini veya hepsinin hangi dili konuştuğunu kesin olarak söyleyemiyoruz. Sümerce daha sonraki yazılı belgelerden bilinir. Bu kayıtlar, en eski kent sakinlerinin tamamının kimliğini vermez.',uruk],
    ['MÖ 3400’de başka nerelerde insan vardı?','Nil Vadisi’nde hanedanlar öncesi topluluklar, Sarı Irmak havzasında Neolitik köyler, Mehrgarh’da tarım toplulukları ve Louisiana’da Watson Brake gibi alanlar kendi arkeolojik geçmişlerine sahipti. Küredeki arkeoloji işaretleri bu çeşitlilikten örnekler gösterir. İşaret bulunmayan bir yer, orada hayat olmadığına dair kanıt değildir.',brake],
  ],
  sources:[laos,australia,americas,gobekli,mehrgarh,egypt,china],
};
