import {earlyHumanArticle, earlyHumanTitle, preStateTimeline} from './early-human-history';

const met = (title, url) => ['Metropolitan Museum of Art · ' + title, 'https://www.metmuseum.org/' + url];
const unesco = (title, id) => ['UNESCO · ' + title, 'https://whc.unesco.org/en/list/' + id + '/'];
const uruk = met('Uruk ve ilk şehirler', 'essays/uruk-the-first-city');
const firstCities = met('İlk Şehirlerin Sanatı', 'exhibitions/listings/2003/art-of-the-first-cities');
const indus = unesco('Mohenjo-daro',138);
const caral = unesco('Caral-Supe',1269);
const maya = unesco('Tikal',64);
const qinHan = met('Qin ve Han dönemleri', 'exhibitions/listings/2017/age-of-empires/exhibition-galleries');
const rome = met('Roma ve Asya arasındaki ticaret', 'essays/trade-between-the-romans-and-the-empires-of-asia');
const silk = unesco('Chang’an–Tanrı Dağları İpek Yolu koridoru',1442);
const timbuktu = unesco('Timbuktu',119);
const kilwa = unesco('Kilwa Kisiwani ve Songo Mnara',144);
const canoes = ['Te Papa Müzesi · Pasifik kanoları','https://collections.tepapa.govt.nz/topic/2354'];
const maori = ['Te Papa Müzesi · Māori dünyası','https://www.tepapa.govt.nz/digital-museum/explore-digital-museum/maori/treaty-waitangi/maori-and-british/maori-world'];
const voyages = ['SlaveVoyages · Atlantik köle ticareti veri tabanı','https://www.slavevoyages.org/'];
const atlantic = met('Atlantik çağında Orta Afrika', 'es/toah/ht/08/afc.html');
const steam = ['Science Museum · Buhar ve sanayi','https://blog.sciencemuseum.org.uk/steaming-through-the-centuries/'];
const panama = ['ABD diplomatik arşivi · Panama Kanalı','https://history.state.gov/milestones/1899-1913/panama-canal'];
const ww = ['Imperial War Museums · Birinci Dünya Savaşı galerileri rehberi','https://www.iwm.org.uk/sites/default/files/files/2023-10/first_world_war_large_print_guide.pdf'];
const un = ['Birleşmiş Milletler · BM Şartı','https://www.un.org/en/about-us/un-charter/full-text'];
const independence = ['Birleşmiş Milletler · Sömürgesizleşme','https://www.un.org/dppa/decolonization/en/about'];
const abbasids = met('Abbâsî dönemi sanatı','ja/essays/the-art-of-the-abbasid-period-750-1258');
const ming = met('1400–1600 Çin kronolojisi','es/toah/ht/08/eac.html');
const andes = unesco('Qhapaq Ñan ve And yol ağı',1459);
const partition = ['Birleşik Krallık Ulusal Arşivi · Britanya Hindistanı’nın bölünmesi',
  'https://www.nationalarchives.gov.uk/education/teaching-resources/partition-of-british-india/'];

export const worldArticles = {
  [earlyHumanTitle]: earlyHumanArticle,
  'Mezopotamya’da ilk şehirler': {
    years:'yak. MÖ 3400–2000', introduction:'Dicle ve Fırat havzasında Uruk, Ur ve başka merkezlerin büyümesi; gıda üretimi, iş bölümü, yazı ve siyasî otoriteyi yeni ölçekte bir araya getirdi.',
    sections:[
      ['Irmaklar, tarım ve kent', 'Güney Mezopotamya’nın alüvyonlu arazilerinde kanallar, suyun tarlalara ulaşmasını sağlıyordu. Kentlerde yaşayan zanaatkârlar ve görevliler, gıdayı üreten köylerle ilişki içindeydi. Uruk’taki kerpiç yapıların ölçeği, malzeme taşıyabilen ve farklı işlerde uzmanlaşmış insanları bir araya getirebilen kurumların varlığını düşündürür.',uruk],
      ['Yazı neyin kaydını tuttu?', 'Uruk çevresinden erken tabletler, malları ve miktarları kaydetmek için işaretlerin ve sayıların kullanıldığını gösterir. Her işaretin nasıl okunduğu bilinmez. Tabletlerin idareyle ilişkili olması, gündelik konuşma, hikâyeler veya şehirdeki bütün sosyal gruplar hakkında eşit ayrıntı sağladıkları anlamına gelmez.',uruk],
      ['Şehir devletleri ve Akkad', 'Ur, Uruk ve Lagaş gibi merkezlerin rekabeti, tarlaların, suların ve ticaret yollarının yönetimiyle ilişkiliydi. Akkad hükümdarları birkaç şehir üzerinde kalıcı siyasî denetim kurmaya çalıştı. Yine de tek bir harita rengi, her yerin aynı süreyle ve aynı idare usulüyle yönetildiğini göstermez.',firstCities],
      ['Uzak pazarlardan gelen malzeme', 'Kerpiç yapılarda yerel kil kullanılırdı. Saray ve tapınak çevreleri maden, değerli taş veya büyük kereste için daha uzak ağlara dayanıyordu. Ur mezarlarından çıkan bazı malzemelerin kökeni, kentin İran, Körfez ve daha doğudaki üretim bölgeleriyle dolaylı ticaret bağlantılarını incelemeye yardım eder.',firstCities],
    ],sources:[firstCities],
  },
  'İndus ve Andlar’da kentleşme': {
    years:'yak. MÖ 3000–1800', introduction:'İndus havzasındaki şehirler ve Andlar’ın Pasifik kıyısındaki Caral-Supe, büyük yerleşimlerin birbirinden uzak coğrafyalarda farklı ekonomik ve toplumsal düzenlerle gelişebildiğini gösterir.',
    sections:[
      ['Mohenjo-daro’da su ve sokaklar', 'İndus kentlerinden Mohenjo-daro’da tuğla yapılar, sokaklar ve drenaj düzeni arkeolojik kazılarda ortaya çıkarıldı. Yapıların düzeni, suyun kent yaşamındaki önemini gösterir. Bir yapının işlevini anlamak için kökeni, konumu ve içinden çıkan buluntular birlikte değerlendirilir.',indus],
      ['Mühürler ve ticaret', 'İndus yerleşimlerinde mühürler ve standart ağırlıklar, üretim ve değiş tokuş hakkında bilgi verir. Kısa işaret dizileri henüz güvenle okunamadığı için sakinlerin dili ve siyasî kurumları konusunda sınırlar var. Mezopotamya ile temas, bölgelerin aynı devlet veya kültür olduğu anlamına gelmez.',firstCities],
      ['Supe Vadisi ve okyanus', 'Caral’ın anıtsal yapıları ve tören alanları, vadi boyunca örgütlenmiş bir yerleşim dünyasına işaret eder. İç kesimlerin tarım ürünleriyle kıyıdan gelen deniz ürünleri arasında değiş tokuş vardı. Okyanus yakınlığı, sulama yapılan vadinin yerleşim ekonomisine katkıda bulunuyordu.',caral],
      ['Aynı sorular, farklı kanıtlar', 'İndus ve Caral’da evleri, kamusal alanları ve üretim kalıntılarını karşılaştırabiliriz. Kentin ne kadar kalabalık olduğu veya yöneticinin tam olarak ne yaptığı için farklı kanıt gerekir. Arkeolojik bir nokta, çevresinde kesin bir siyasî sınır çizmek için tek başına yeterli olmaz.',caral],
    ],sources:[indus,caral],
  },
  'Akdeniz’den Han Çin’ine': {
    years:'MÖ 3. yüzyıl–MS 3. yüzyıl', introduction:'Roma, Part ve Han gibi büyük siyasî oluşumlar farklı bölgeleri yönetiyor, tüccarlar ve aracılar onların arasındaki mesafeleri kara ve deniz yollarıyla aşıyordu.',
    sections:[
      ['Qin’den Han’a iktidar', 'Qin yönetimi MÖ 221’de savaşan devletleri birleştirdi. Han hanedanı onu izledi ve daha uzun süreli bir yönetim düzeni kurdu. Mezarlar, mühürler ve yazılı kayıtlar memurların, üretimin ve sarayın işleyişine farklı pencereler açar. Kuzey sınırında Xiongnu ile savaş ve diplomasi birlikte yürüdü.',qinHan],
      ['Sınırı aşan mallar', 'Roma dünyasında Asya kökenli ipek, baharat ve değerli ürünler satılıyordu. Çölleri, nehir vadilerini ve dağ geçitlerini birbirine bağlayan yollar çoğu zaman farklı tüccarlar ve devletler tarafından kullanılırdı. Malın Doğu Asya’dan gelmesi, üreticiyle son alıcının doğrudan karşılaştığı anlamına gelmez.',rome],
      ['Deniz yolları', 'Kızıldeniz, Hint Okyanusu ve Güney Asya kıyılarındaki limanlar uzun mesafeli alışverişin başka bir koluydu. Denizcilik mevsimlere ve limanlarda sağlanan erzak ile güvenliğe bağlıydı. Tek bir kara hattına çizilen “İpek Yolu” oku, deniz ağlarının, aktarma noktalarının ve yerel pazarların yerini tutamaz.',rome],
    ],sources:[silk],
  },
  'Maya şehirleri ve Pasifik denizcileri': {
    years:'MS ilk binyıl ve sonrası', introduction:'Maya kentleri ve Pasifik’teki ada toplulukları, yerleşim ve üretim sistemlerinin, ormanlardan açık okyanusa kadar farklı çevrelere nasıl uyarlanabildiğini gösterir.',
    sections:[
      ['Tikal ve Maya kentleri', 'Tikal’de anıtsal yapılar, konut alanları ve yazıtlar farklı toplumsal katmanların izlerini taşır. Klasik dönemde Maya dünyasının birçok siyasî merkezi vardı. Yazıtlar yöneticilerin ilişkilerini ve savaşları kaydederken arkeoloji daha geniş bir nüfusun gündelik düzenini araştırır.',maya],
      ['Okyanusta araç ve bilgi', 'Pasifik kanolarının tasarımı bölgenin farklı koşullarına göre değişti. Açık deniz yolculuğu, uygun tekne ve erzak kadar rüzgâr, yıldızlar ve dalga hakkında kuşaktan kuşağa aktarılan bilgi gerektiriyordu. Kanoların maddi izleri, göç ve ada toplulukları arasındaki ilişkileri incelemeye yardım eder.',canoes],
      ['Yerleşme kadar bağlantı', 'Polinezya’da yeni adalara yerleşen topluluklar bitki, hayvan ve üretim bilgilerini de taşıdı. Aotearoa’da Māori topluluklarının oluşumu daha geç bir aşamadadır. Her ada aynı tarihte yerleşilmedi ve bir harita üzerindeki yön çizgisi belirli bir teknenin izlediği kesin rota değildir.',maori],
    ],sources:[maya,canoes],
  },
  'Sahra ve Hint Okyanusu ticaret ağları': {
    years:'13.–16. yüzyıllar', introduction:'Timbuktu ve Kilwa, Afrika’nın farklı bölgelerinde yaşayan insanların uzun mesafeli ticaret, kentleşme ve bilgi dolaşımı yoluyla nasıl bağlandığını gösterir.',
    sections:[
      ['Timbuktu’da ticaret ve ilim', 'Sahra’nın güney kenarındaki Timbuktu, çöl rotalarıyla Nijer havzasındaki üretim alanları arasında bir pazar merkeziydi. Tuz, altın, tahıl ve el yazmaları farklı ticaret ağlarında dolaşıyordu. Cami ve medreseler, kentin ilim hayatını ve bağış yoluyla desteklenen kurumlarını görünür kılar.',timbuktu],
      ['Svahili kıyısında Kilwa', 'Kilwa ve Songo Mnara’nın limanları, Doğu Afrika’nın iç bölgelerinden gelen malları Arabistan, Güney Asya ve Çin’e uzanan deniz ağlarıyla birleştirdi. İthal seramikler ve yerel taş yapılar birlikte incelendiğinde, ticaretin yerel ustalık ve şehir yaşamıyla nasıl birleştiği daha iyi anlaşılır.',kilwa],
      ['Mallar, aracılar ve toplumsal farklar', 'Bir malın haritada uzun bir mesafe kat etmesi çoğu zaman bir dizi aracının ve taşıyıcının çalışmasıyla mümkün oluyordu. Kentteki tüccarın geliri, kervan işçisinin geçimi ve üretim alanındaki gündelik hayat aynı değildi. Arkeolojik bulgular bunların bir bölümünü gösterir. Korunan büyük yapılardan topluluğun tamamının refahını çıkarmak güçtür.',kilwa],
    ],sources:[timbuktu,kilwa],
  },
  'Bağdat, Chang’an ve kıtalararası dolaşım': {
    years:'8.–10. yüzyıllar', introduction:'Abbâsî ve Tang dünyaları birbirinden uzak merkezlerdi. Tüccarların, dinî toplulukların ve zanaatkârların dolaşımı bu merkezleri çok sayıda ara durak üzerinden birbirine bağladı.',
    sections:[
      ['Bağdat ve Sâmerrâ’da üretim', 'Bağdat, Abbâsî iktidarının ve şehir ekonomisinin merkezlerinden biri hâline geldi. Sâmerrâ’daki saray ve yapı kalıntıları, malzeme ve zanaatkârların nasıl seferber edildiğini gösterir. Irak’ta geliştirilen bazı seramik teknikleri, farklı zamanlarda Suriye, İran, Mısır ve daha batıya yayıldı.',abbasids],
      ['Chang’an’a giden yollar', 'Çin’in iç kesimlerinden Tanrı Dağları’na uzanan koridor; dağ geçitleri, vahalar, yerleşimler ve güvenlik noktalarından oluşuyordu. Kentlerde yerleşik tarım ve zanaat, uzaktaki pazarlara bağlanan tüccarlarla ilişki içindeydi. Bu ağlarda farklı diller ve inançlar da dolaşıyordu.',silk],
      ['İki merkez arasındaki mesafe', 'Bir çanağın bezemesi veya bir dokumanın malzemesi, tek bir yolcunun iki başkent arasında seyahat ettiğini kanıtlamaz. Nesneler el değiştirir, teknikler başka atölyelerde yeniden yorumlanır. Bir kaynak, buluntu ve tarih birlikte okunduğunda bu dolaşım hakkında daha somut sonuçlara varılabilir.',abbasids],
    ],sources:[silk,abbasids],
  },
  'And yolları ve Ming deniz seferleri': {
    years:'14.–16. yüzyıllar', introduction:'And dağlarındaki yol ağı ile Ming dönemindeki büyük deniz seferleri, büyük siyasî oluşumların ulaşımı nasıl örgütlediğini iki farklı çevrede gösterir.',
    sections:[
      ['Cusco’dan uzanan yollar', 'İnka yönetimi var olan güzergâhların bir bölümünü yeni yollar, depolar ve konaklama yerleriyle bir ağda topladı. Yollar yüksek dağları, vadileri ve kıyı bölgelerini birbirine bağladı. Yiyecek, dokuma, haber ve insan hareketi farklı yükümlülükler ve yerel bilgiye dayanıyordu.',andes],
      ['Ming filosunun Hint Okyanusu seferleri', 'Zheng He’nin 15. yüzyıl başındaki seferleri Çin kıyılarından Güneydoğu Asya, Hindistan ve daha batıdaki limanlara uzandı. Büyük filolar liman diplomasisi ve erzak düzeni gerektiriyordu. Seferler, yerel tüccarların ve denizcilerin uzun süredir kullandığı mevcut ağlar üzerinde gerçekleşti.',ming],
      ['Ulaşımı kim sürdürüyor?', 'Hükümdar adına sefer düzenlenmesi veya yol inşa edilmesi arkasındaki iş bölümünü açıklamaz. Depoda çalışan, tekne yapan, köprü bakımını üstlenen ya da limanda mal indiren insanların katkısı, ulaşım ağlarını işler hâle getiriyordu. İki örnek aynı çağda farklı bölgelerde ortaya çıkan ayrı örgütlenme biçimleridir.',andes],
    ],sources:[andes,ming],
  },
  'Atlantik’te imparatorluklar ve zorunlu göç': {
    years:'15.–19. yüzyıllar', introduction:'Atlantik’in iki yakasının bağlanması, kıyı kentlerini, üretim alanlarını ve imparatorlukları dönüştürdü. Köleleştirilen Afrikalıların zorla taşınması, bu dönüşümün merkezindeydi.',
    sections:[
      ['Avrupa, Afrika ve Amerika arasında yeni bağlantılar', 'Avrupa krallıkları Atlantik’teki konumlarını genişletirken Afrika kıyılarında mevcut devlet ve ticaret ağlarıyla karşılaştı. Kongo Krallığı gibi siyasî merkezler diplomasi yürüttü. Dış ilişkilerdeki değişim, bölge devletleri arasındaki güç dengelerini ve yerel toplumların güvenliğini etkiledi.',atlantic],
      ['Zorla taşınan insanların izleri', 'SlaveVoyages araştırmacıları liman, gemi ve sefer kayıtlarını bir araya getiriyor. Çıkış ve varış bölgelerinden hareketin yönü ve yaklaşık ölçeği izlenebiliyor. Kayıtlar yolculukları belgelemeye yardım eder ve kişilerin hayatlarının tamamını kapsamaz. Veride görünmeyen seferler ve gemiye binmeden önceki zorunlu hareketler de vardı.',voyages],
      ['Emek, üretim ve direniş', 'Plantasyon ekonomileri köleleştirilen insanların emeğine dayanıyor, şeker ve başka ürünleri uzak pazarlara bağlıyordu. Bu düzen yürürken aileler parçalandı ve yeni topluluklar oluştu. Tarihî kayıtlar mal sahiplerinin kayıtlarından ibaret olmadığında kişilerin kaçış, direniş ve dayanışma yolları da daha görünür hâle gelir.',voyages],
    ],sources:[atlantic,voyages],
  },
  'Sanayileşme ve ulaşım ağları': {
    years:'18. yüzyıl sonu–1914', introduction:'Makineli üretim, fabrika ve yeni ulaştırma ağları farklı coğrafyalara farklı hızlarda yayıldı. Değişim, enerji ve sermaye kadar insanların çalışma koşullarını ve şehir hayatını da etkiledi.',
    sections:[
      ['Maden, makine ve üretim', 'Buhar gücü önce madenlerde ve başka belirli işlerde kullanıldı, ardından fabrikalarda ve ulaştırmada daha geniş uygulama buldu. Makinenin varlığı tek başına değişimi açıklamaz. Kömüre, sermayeye, işgücüne, suya ve pazarlara erişim hangi yerlerde üretimin yoğunlaşacağını etkiledi.',steam],
      ['Şehir ve çalışma zamanı', 'Fabrika düzeninde iş zamanı daha sıkı ölçülebilir hâle geldi. Kente gelenler konut, sağlık ve geçim sorunlarıyla karşılaştı. Sanayileşme ülkenin her bölgesine eşit biçimde yayılmadığı için kırsal üretimle kentlerdeki ücretli iş uzun süre yan yana var oldu.',steam],
      ['Kanal ve limanların değiştirdiği mesafe', '1914’te açılan Panama Kanalı Atlantik ve Pasifik arasındaki deniz taşımacılığına yeni bir geçiş sundu. İnşaat ve işletme, devletler arası antlaşmaların yanı sıra binlerce çalışanın emeğine dayanıyordu. Haritada kısalan bir rota, bunun nasıl bir çalışma ve egemenlik düzeniyle gerçekleştiği sorusunu da açar.',panama],
    ],sources:[panama],
  },
  'Dünya savaşları ve bağımsızlıklar': {
    years:'1914–20. yüzyıl sonu', introduction:'İki dünya savaşı ve ardından gelen sömürgesizleşme, devlet sınırlarını ve uluslararası kurumları değiştirdi. Kayıpların, göçlerin ve bağımsızlık hareketlerinin etkileri kıtalara ve topluluklara göre farklılaştı.',
    sections:[
      ['1914’te Avrupa krizinin yayılması', 'Saraybosna suikastını izleyen diplomatik kriz, hükümetlerin seferberlik ve savaş kararlarıyla büyüdü. Avrupa devletlerinin imparatorlukları nedeniyle cepheler ve insan gücü Avrupa’yla sınırlı kalmadı. Bir savaş haritası çatışma alanlarını gösterir. Seferber edilen işçilerin, ailelerin ve ilhak edilen bölgelerin deneyimleri için başka kaynaklar da gerekir.',ww],
      ['1945 ve uluslararası kurumlar', 'İkinci Dünya Savaşı sonrasında Birleşmiş Milletler Şartı imzalandı. Yeni kurum barış ve güvenlik için bir çerçeve oluşturdu. Güvenlik Konseyi’nin yapısı, savaş sonrası güç dağılımını da yansıtıyordu. Aynı dönemde sınırların yeniden çizilmesi birçok yerde nüfus hareketi ve yeniden yerleşimle birlikte yaşandı.',un],
      ['Bağımsızlık ve uygulamadaki farklılıklar', 'Asya ve Afrika’da bağımsızlık süreçleri farklı tarihlerde ve farklı yollarla gelişti. Bazı yerlerde müzakere, başka yerlerde savaş ve uzun siyasî mücadele belirleyiciydi. Yeni devlet olmak kayıtlara belli bir tarihle geçebilir. Eğitim, geçim, sınır ilişkileri ve kurumların dönüşümü aynı tarihte tamamlanmaz.',independence],
    ],sources:[un,independence],
  },
  '1947’de Hindistan ve Pakistan': {
    years:'1947 ve sonrası', introduction:'Britanya yönetiminin sona ermesiyle Hindistan ve Pakistan bağımsız devletler oldu. Bölünme süreci, siyasî temsil tartışmalarını yeni sınırlar ve geniş çaplı göçlerle birleştirdi.',
    sections:[
      ['Bağımsızlığın biçimi neden tartışıldı?', 'Britanya yönetimine karşı kampanyalar zamanla siyasî temsil ve bağımsız devletin nasıl kurulacağı sorularıyla birleşti. Kongre Partisi ile Müslüman Birliği’nin talepleri her konuda örtüşmedi. Savaş sonrası koşullarda devir takvimi hızlandı ve iki ayrı devlet kurulması kabul edildi.',partition],
      ['Çizilen sınırın hanelerdeki etkisi', 'Pencap ve Bengal’de sınırların yeniden çizilmesi, insanların yaşadıkları ev ve köylerde kalma kararını derinden etkiledi. Birçok aile şiddet ve korku nedeniyle sınırın diğer tarafına geçti. Mülk, iş, güvenlik ve kayıp yakınları arama gibi meseleler devletlerin kuruluş tarihlerinden çok daha uzun sürdü.',partition],
      ['Arşiv kimin gözünden konuşuyor?', 'Britanya’nın karar belgeleri, idarenin gerekçelerini ve zaman baskısını anlamak için değerlidir. Yerinden edilmiş kişilerin tanıklıkları farklı soruları yanıtlar. Aynı değişim, devlet belgelerinde bir yetki devri, bir aile için ise yeniden bir hayat kurma zorunluluğu olarak görünür.',partition],
    ],sources:[partition,independence],
  },
};

const period = (id, title, date, year, entries) => ({
  id, title, date, year, topics: entries.map(name => [name, worldArticles[name].introduction, worldArticles[name].sources[0][1]]),
});
export const worldPeriods = [
  period('world-origins','İlk şehirler ve uygarlıklar','İnsan geçmişinden ilk kentlere',-3400,
    [earlyHumanTitle,'Mezopotamya’da ilk şehirler','İndus ve Andlar’da kentleşme']),
  period('world-classical','Antik dünyanın toplumları','MÖ 600–MS 800',200,['Akdeniz’den Han Çin’ine','Maya şehirleri ve Pasifik denizcileri']),
  period('world-networks','Kıtalar arası ticaret ve göç','800–1800',1400,['Bağdat, Chang’an ve kıtalararası dolaşım','Sahra ve Hint Okyanusu ticaret ağları','And yolları ve Ming deniz seferleri','Atlantik’te imparatorluklar ve zorunlu göç']),
  period('world-modern','Sanayi ve modern dünyanın dönüşümü','1750’den günümüze',1850,['Sanayileşme ve ulaşım ağları','Dünya savaşları ve bağımsızlıklar','1947’de Hindistan ve Pakistan']),
];

export const worldMapPlaces = {
  '-3400': [{name:'Uruk', coordinates:[45.64,31.32], text:worldArticles['Mezopotamya’da ilk şehirler'].sections[0][1], sources:[uruk]}],
  '-2500': [{name:'Mohenjo-daro', coordinates:[68.14,27.33], text:worldArticles['İndus ve Andlar’da kentleşme'].sections[0][1], sources:[indus]},
    {name:'Caral', coordinates:[-77.52,-10.89], text:worldArticles['İndus ve Andlar’da kentleşme'].sections[2][1], sources:[caral]}],
  '200': [{name:'Roma', coordinates:[12.49,41.90], text:worldArticles['Akdeniz’den Han Çin’ine'].sections[1][1], sources:[rome]}],
  '400': [{name:'Tikal', coordinates:[-89.62,17.22], text:worldArticles['Maya şehirleri ve Pasifik denizcileri'].sections[0][1], sources:[maya]}],
  '1400': [{name:'Timbuktu', coordinates:[-3,16.77], text:worldArticles['Sahra ve Hint Okyanusu ticaret ağları'].sections[0][1], sources:[timbuktu]},
    {name:'Kilwa Kisiwani', coordinates:[39.52,-8.96], text:worldArticles['Sahra ve Hint Okyanusu ticaret ağları'].sections[1][1], sources:[kilwa]}],
};

export const worldMapRoutes = {
  '1400': {
    title: 'Sahra ve Hint Okyanusu ticaret bağlantıları', titleEn:'Trans-Saharan and Indian Ocean trading connections',
    lines: [[[-3,16.77],[-4,24],[-5,31]],[[39.52,-8.96],[51,7],[58,18],[72,19]]],
    sources:[timbuktu,kilwa],
  },
  '1750': {
    title: 'Atlantik’te zorunlu göç yönleri', titleEn:'Forced migration across the Atlantic',
    lines: [[[0,5],[-28,9],[-61,15]],[[12,-8],[-13,-13],[-39,-13]]],
    sources:[voyages],
  },
};

export const worldTimeline = [
  ...preStateTimeline,
  [-3400, 'Uruk ve erken kentleşme', 'Uruk and early urbanization'],
  [-2500, 'İndus ve Andlar’da kentler', 'Cities of the Indus and the Andes'],
  [-200, 'Han Çin’i ve Akdeniz dünyası', 'Han China and the Mediterranean world'],
  [200, 'Roma, Asya ve ticaret ağları', 'Rome, Asia and trade networks'],
  [400, 'Klasik Maya kentleri', 'Classic Maya cities'],
  [840, 'Abbâsî ve Tang dünyaları', 'The Abbasid and Tang worlds'],
  [1400, 'Timbuktu, Kilwa ve kıtalar arası ticaret', 'Timbuktu, Kilwa and intercontinental trade'],
  [1500, 'And yol ağı ve Ming denizciliği', 'Andean roads and Ming seafaring'],
  [1750, 'Atlantik’te zorunlu göç', 'Forced migration across the Atlantic'],
  [1913, 'Birinci Dünya Savaşı öncesinde dünya', 'The world before the First World War'],
  [1945, 'İkinci Dünya Savaşı sonrası dünya', 'The postwar world'],
  [1960, 'Bağımsızlıklar ve sömürgesizleşme', 'Independence and decolonization'],
];

export const worldTopicYears = {
  [earlyHumanTitle]:-310000,
  'Mezopotamya’da ilk şehirler':-3400, 'İndus ve Andlar’da kentleşme':-2500,
  'Akdeniz’den Han Çin’ine':200, 'Maya şehirleri ve Pasifik denizcileri':400,
  'Bağdat, Chang’an ve kıtalararası dolaşım':840, 'Sahra ve Hint Okyanusu ticaret ağları':1400,
  'And yolları ve Ming deniz seferleri':1500, 'Atlantik’te imparatorluklar ve zorunlu göç':1750,
  'Sanayileşme ve ulaşım ağları':1850, 'Dünya savaşları ve bağımsızlıklar':1945,
  '1947’de Hindistan ve Pakistan':1960,
};
