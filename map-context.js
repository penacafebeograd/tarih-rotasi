const tdv = 'https://islamansiklopedisi.org.tr/';
const china = ['Metropolitan Museum of Art · Çin, 500–1000', 'https://www.metmuseum.org/de/toah/ht/06/eac'];
const eastAsia = ['Metropolitan Museum of Art · Doğu Asya kronolojisi',
  'https://resources.metmuseum.org/resources/metpublications/pdf/The_Arts_of_Korea_A_Resource_for_Educators.pdf'];
const silkRoad = ['UNESCO · Chang’an–Tanrı Dağları İpek Yolu koridoru', 'https://whc.unesco.org/en/list/1442'];
const empires = ['Metropolitan Museum of Art · İslâm dünyası kronolojisi',
  'https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/chronology.pdf'];
const panama = ['ABD Dışişleri arşivi · Panama Kanalı', 'https://history.state.gov/milestones/1899-1913/panama-canal'];
const source = (title, slug) => ['TDV · ' + title, tdv + slug];

export const contextSections = ['Gündelik hayat ve toplum', 'Ekonomi ve ticaret', 'Komşular ve ilişkiler', 'Aynı dönemde dünyada'];

// Keyed by the year in map-history.json so the timeline can be reordered.
export const mapContext = {
  'yak. 550': {
    sections: [
      'Moğolistan bozkırında sürü güden haneler su ve otlağı izleyerek yıl içinde yer değiştirirdi. Kağanlığa bağlı toplulukların tamamı aynı hayatı sürdürmüyordu. Sınır kuşağındaki yerleşik çiftçilerle göçer haneler farklı geçim düzenlerine sahipti.',
      'Atlar hem ulaşım hem askerî güç için değerliydi. Hayvan, deri ve yün gibi ürünler bozkırda üretilirken tahıl ve dokuma gibi mallara komşu yerleşimlerle değiş tokuş yoluyla ulaşılabiliyordu.',
      'Juan-juan hâkimiyeti çeşitli boy ve toplulukların bağlılığına dayanıyordu. Kuzey Çin’deki hanedanlarla sınır savaşları ve diplomatik temaslar bir arada yürüdü. 552’de Bumın’ın isyanı bu güç dengesini değiştirdi.',
      '550’de Kuzey Çin’de Doğu Wei’nin yerini Kuzey Qi aldı. Batıda Batı Wei, güneyde Liang varlığını sürdürüyordu. Göktürklerin kuruluş arifesinde Çin’de tek bir merkezî yönetim yoktu.',
    ], sources: [source('Türk', 'turk'), silkRoad, china],
  },
  '570’ler': {
    sections: [
      'Bozkırdaki haneler için sürü bakımı, mevsimlik otlaklar ve atlı ulaşım gündelik hayatı belirliyordu. Semerkant çevresindeki Soğd şehirlerinde ise tarım, zanaat ve ticaret daha görünür bir yer tutuyordu.',
      'Soğd tüccarları ipeği doğudan batıya taşıyan ağın önemli aracılarındandı. Geçiş yollarının denetimi, alınan vergileri ve hangi pazarlara doğrudan ulaşılabileceğini belirliyordu.',
      'Batıdaki Göktürk yöneticileri Sâsânîlerle önce Akhunlara karşı iş birliği yaptı. İpek ticaretinde çıkarlar çatışınca Soğdlu elçi Maniakh’ın da yer aldığı diplomatik temaslar 568’de Doğu Roma’ya uzandı.',
      '581’de Sui hanedanı kuruldu ve 589’da Çin’i birleştirdi. Chang’an’ın yeniden inşası ile kanal çalışmaları, bozkırın güneyindeki şehirler ve pazarlar arasındaki bağlantıları güçlendirdi.',
    ], sources: [source('Soğd', 'sogd'), source('İpek Yolu', 'ipek-yolu'), china],
  },
  '630': {
    sections: [
      'Doğu kağanlığının yıkılması, ona bağlı aileleri aynı biçimde etkilemedi. Bazı topluluklar Tang sınır kuşağına yerleştirildi. Kağanlık seçkinlerinin bir bölümü Tang hizmetine girdi.',
      'Bozkırdaki hayvancılık devam ederken sınır geçişlerinin ve kervan yollarının güvenliği yeni yönetime bağlı hâle geldi. Soğdlu tüccarların kullandığı güzergâhlar, siyasî sınırlar yeniden çizilirken de işlemeye devam etti.',
      'Tang ordusu Doğu Göktürklerini yenip İl Kağan’ı ele geçirdi. Batı Göktürkleri ayrı bir güç olarak varlığını sürdürdü. Haritadaki kayıp yalnızca doğudaki kağanlığın durumunu gösteriyor.',
      'Hicretin 622’de gerçekleşmesini izleyen yıllarda Medine merkezli İslâm toplumu Arap Yarımadası’nda güç kazandı. 630’da Mekke Müslümanların yönetimine geçti.',
    ], sources: [source('Türk', 'turk'), source('Soğd', 'sogd'), source('Mekke', 'mekke')],
  },
  '682': {
    sections: [
      'İkinci kağanlığın çekirdeği, yeniden bir araya getirilen bozkır topluluklarından oluştu. Daha sonraki Orhun yazıtları bu kuruluşu kağan ve çevresinin bakışından anlatır. Sıradan hanelerin gündelik hayatı yazıtlarda daha az görünür.',
      'Sürüleri ve otlakları korumak geçimin temeliydi. Çin sınırındaki ticaret ve siyasî pazarlıklar, bozkırda her yerde üretilemeyen tahıl ve ipek gibi mallara erişim üzerinde etkiliydi.',
      'Kutluk Kağan’ın Tang yönetimine karşı hareketinde Tonyukuk öne çıktı. Başarı, yalnızca Tang’a karşı kazanılan çatışmalara değil, boyların ve askerî önderlerin bağlılığını yeniden kurmaya da dayanıyordu.',
      '680’de Kerbelâ’da Hüseyin ve beraberindekiler öldürüldü. Olay Emevî iktidarıyla yaşanan çatışmanın ötesinde, sonraki yüzyılların dinî hafızasında önemli yer edindi.',
    ], sources: [source('Türk', 'turk'), source('Orhon Yazıtları', 'orhon-yazitlari'), source('Kerbelâ', 'kerbela')],
  },
  '744': {
    sections: [
      'Uygur kağanlığı bozkırda hayvancılıkla geçinen toplulukları yönetirken Orhun havzasında kalıcı bir merkez de kurdu. Saray, tüccarlar ve zanaatkârlar yerleşik hayatın izlerini güçlendirdi.',
      'Tang Çin’iyle at karşılığında ipek ticareti kağanlık için önemliydi. Soğdlu tüccarlar ve kâtipler, hem malların dolaşımında hem de sarayın diplomatik temaslarında rol oynadı.',
      'Göktürk düzeninin çözülmesinde Uygurlar, Basmıllar ve Karluklar yer aldı. Uygurlar daha sonra üstün geldi. 755’te başlayan An Lushan isyanı sırasında Tang yönetimi Uygur askerî desteğine başvurdu.',
      '750’de Abbâsîler Emevîlerin yerini aldı. İktidarın ağırlık merkezi Suriye’den Irak’a kaydı. 762’de Bağdat’ın kurulması bu değişimi görünür kıldı.',
    ], sources: [source('Uygurlar', 'uygurlar'), china, empires, source('Bağdat', 'bagdat')],
  },
  '840 sonrası': {
    sections: [
      'Orhun’daki düzen dağıldığında göç eden Uygurlar farklı yerel topluluklara katıldı. Turfan vahasında yerleşik hayat, bağcılık ve sulama öne çıkarken manastırlar ve yazılı kültür de gelişti.',
      'Vahalarda tarım su kanallarına bağlıydı. Turfan ve Gansu’nun ticaret koridorları üzerindeki konumu, çiftçilere ve zanaatkârlara kervanlar aracılığıyla uzak pazarlara bağlanma olanağı verdi.',
      'Yenisey Kırgızlarının saldırısı kağanlığı sona erdirdi. Gansu ve Turfan yönüne giden gruplar farklı yönetimler kurdu. İki göç oku ortak bir güzergâhın iki ucu olarak okunmamalı.',
      '868 tarihli bir Elmas Sutra nüshası, Dunhuang’da korunan tahta kalıp baskı örneklerinden biridir. Göç güzergâhlarına yakın bu merkez, metin ve inançların nasıl dolaştığını da gösterir.',
    ], sources: [source('Uygurlar', 'uygurlar'), silkRoad, china],
  },
  '1040': {
    sections: [
      'Oğuz göçerlerinin sürüleri için otlak aradığı Horasan’da köyler, sulanan tarım alanları ve Merv ile Nişabur gibi büyük şehirler vardı. Yeni siyasî egemenlik bu farklı yaşam biçimlerini aynı yönetim içinde buluşturdu.',
      'Nişabur, Merv ve çevresi kervan yollarına, şehir pazarlarına ve tarımsal üretime dayanıyordu. Bu yerleşimleri yönetmek Selçuklulara vergi geliri ve idare tecrübesi kazandırdı.',
      'Gaznelilerle mücadelede otlak, yerleşme ve egemenlik birbirine bağlıydı. Dandanakan zaferi Gaznelilerin Horasan üzerindeki hâkimiyetini kırdı. Selçuklu hanedanının kolları daha sonra farklı bölgelere yöneldi.',
      'Doğu Asya’da Song Çin’i ile kuzeyindeki Liao aynı dönemde varlığını sürdürüyordu. Horasan’dan Çin’e uzanan ticaret ağları bir dizi farklı yönetim ve pazar üzerinden ilerliyordu.',
    ], sources: [source('Dandanakan Savaşı', 'dandanakan-savasi'), source('Selçuklular', 'selcuklular'), china, eastAsia],
  },
  '1071': {
    sections: [
      'Anadolu’da kentliler, köylüler ve mevsimlik hareket eden topluluklar yan yana yaşıyordu. Savaş ve sonraki akınlar kimi bölgelerde yer değiştirmeye yol açtı. Türkmen yerleşimi yerel nüfusla karşılaşmalar içinde, farklı hızlarda gelişti.',
      'Doğu Anadolu’nun tarım arazileri, yaylaları ve geçitleri hem geçim hem ulaşım için önemliydi. Bir kalenin veya yolun denetimi, çevredeki köylerin ve pazarların aynı anda el değiştirdiği anlamına gelmiyordu.',
      'Alparslan, Bizans imparatoru IV. Romanos’u esir aldı ve bir anlaşmayla serbest bıraktı. Bizans’taki taht mücadelesi anlaşmanın uygulanmasını etkiledi. Sonraki yayılmada çeşitli Türkmen beyleri ayrı roller oynadı.',
      '1066’da Normanlar İngiltere’yi fethetti. 1086’da hazırlanan Domesday Book, yeni iktidarın toprak, servet ve yükümlülükleri nasıl kayda geçirdiğini gösterir.',
    ], sources: [source('Malazgirt Muharebesi', 'malazgirt-muharebesi'), source('Selçuklular', 'selcuklular'),
      ['The National Archives · Domesday Book', 'https://www.nationalarchives.gov.uk/education/teaching-resources/what-does-domesday-book-tell-us/']],
  },
  '1453': {
    sections: [
      'Fetihten sonra İstanbul, farklı bölgelerden gelen Müslüman, Hristiyan ve Yahudi toplulukların yerleşimiyle yeniden nüfus kazandı. Evler, ibadethaneler, mahalleler ve vakıflar şehrin gündelik dokusunu şekillendirdi.',
      'Boğaz’dan geçen ticaret kadar şehrin ekmek, et ve yakacak ihtiyacını karşılayan düzenli tedarik önemliydi. Çarşıların gelişimi ve vakıf gelirleri, şehir ekonomisini çevredeki köylere ve limanlara bağlıyordu.',
      'Bizans başkenti Osmanlı yönetimine geçti. Galata’daki Cenevizlilerin statüsü yeniden düzenlendi. Venedik ve diğer Akdeniz güçleriyle ticaret ve rekabet sürdü.',
      'Yaklaşık 1455’te Mainz’da Gutenberg İncili basıldı. Hareketli metal harflerle büyük ölçekli kitap üretimi Batı Avrupa’da metinlerin daha geniş dolaşımına zemin hazırladı.',
    ], sources: [source('İstanbul', 'istanbul'), source('Osmanlılar', 'osmanlilar'),
      ['Library of Congress · Gutenberg İncili', 'https://guides.loc.gov/gutenberg']],
  },
  '1517': {
    sections: [
      'Kahire ve Şam’da çarşılar, mahalleler, vakıflar ve dinî kurumlar yeni yönetim altında varlığını sürdürdü. Saray değişse de kentlerin gündelik düzeni yerel zanaatkârlara, tüccarlara ve dinî önderlere dayanmaya devam etti.',
      'Mısır’ın tarımsal gelirleri ve Kızıldeniz güzergâhı önem kazandı. Hac kervanları yolcu, erzak ve ticari mal taşıyordu. Akdeniz limanları ile Hint Okyanusu ağları arasındaki bağlantı Kahire’nin konumunu güçlendiriyordu.',
      'Osmanlılar Memlük yönetimine son verdi ve Hicaz’la yeni bir siyasî bağ kurdu. Doğuda Safevîlerle rekabet, denizde ise Portekiz’in Hint Okyanusu’ndaki ilerleyişi bölgenin stratejisini etkiledi.',
      '1526’da Bâbür Kuzey Hindistan’da yeni bir imparatorluğun temelini attı. İran’daki Safevîler ve Osmanlılarla birlikte bu güç, 16. yüzyılın geniş bölgesel siyasî tablosunu değiştirdi.',
    ], sources: [source('Osmanlılar', 'osmanlilar'), source('Mısır', 'misir'), empires],
  },
  '1683': {
    sections: [
      'Seferin yükü cephedeki askerlerle sınırlı kalmadı. Kasabalar ve köyler erzak, nakliye ve hayvan sağlamak zorunda kalabiliyordu. Sınır hattında yaşayanlar için güvenlik ve geçim, hangi ordunun bölgeden geçtiğine de bağlıydı.',
      'Uzun seferler, orduya tahıl ve yem taşınmasını ve savaşın finansmanını gerektiriyordu. Uzayan savaş yıllarında vergi toplama ve taşra gelirlerinin yönetimi, merkez için giderek daha önemli oldu.',
      'Habsburg savunmasına Lehistan Kralı III. Jan Sobieski’nin de yer aldığı yardım ordusu ulaştı. Kuşatma başarısız oldu ve ardından Osmanlı, birden çok rakiple karşı karşıya kaldığı uzun bir savaş dönemine girdi.',
      'Aynı yüzyılın sonunda Çin’de Qing hanedanı geniş bir coğrafyada iktidarını sağlamlaştırırken Japonya Tokugawa yönetimindeydi. Bu iki siyasî düzen, Orta Avrupa’daki savaşlardan farklı bir Doğu Asya tablosu oluşturuyordu.',
    ], sources: [source('Osmanlılar', 'osmanlilar'), source('Karlofça', 'karlofca'), eastAsia],
  },
  '1699': {
    sections: [
      'Siyasî sınır değişince sınır boyundaki ailelerin vergi, mülkiyet ve güvenlik koşulları da değişti. Göç yaşanan yerler oldu. Kırsal köy ile tahkim edilmiş bir şehir bu değişimi aynı biçimde yaşamadı.',
      'On altı yıla yayılan savaşlar erzak tedariki ve hazine üzerinde ağır yük oluşturdu. Devirlerden sonra askerî masraflar kadar gümrükler, vergi gelirleri ve pazarların hangi yönetime bağlanacağı da önem kazandı.',
      'Osmanlılar Habsburglar, Lehistan ve Venedik ile barış yaptı. Rusya’yla önce ayrı bir ateşkes, 1700’de İstanbul Antlaşması yapıldı. Karlofça’daki muhatapların hepsi aynı şartları almadı.',
      '1700’de Büyük Kuzey Savaşı başladı. Baltık çevresindeki güç mücadelesinde İsveç’in karşısında Rusya ve başka rakipler vardı. Böylece Avrupa’nın kuzeyinde de farklı bir sınır ve ticaret mücadelesi açıldı.',
    ], sources: [source('Karlofça', 'karlofca'), source('Osmanlılar', 'osmanlilar'),
      ['Jan Glete, Stockholm Üniversitesi · Büyük Kuzey Savaşı', 'https://www2.historia.su.se/personal/jan_glete/Glete-Internat_Relations_Baltic.pdf']],
  },
  '1878': {
    sections: [
      'Savaş ve sınır değişikliği Balkanlar ile Kafkasya’dan Osmanlı topraklarına göçü hızlandırdı. Muhacirlerin barınması ve iskânı, yeni gelenleri olduğu kadar yerleştikleri köy ve mahalleleri de etkiledi.',
      'Savaş harcamaları var olan borç sorununu ağırlaştırdı. 1881’de kurulan Düyûn-ı Umûmiyye, belirli Osmanlı gelirlerinin alacaklılar adına idaresini üstlendi. Toprak kaybının etkileri devlet bütçesinin dışına da uzandı.',
      'Berlin Kongresi, Rusya ile imzalanan Ayastefanos düzenini değiştirdi. Sırbistan, Karadağ ve Romanya’nın bağımsızlığı tanındı. Bosna-Hersek’in idaresi Avusturya-Macaristan’a bırakıldı.',
      'Japonya’da Meiji dönemi sürüyordu. 1868 sonrasında merkezî kurumların dönüşümü, aynı yüzyılda hem Avrupa’nın hem de Asya’nın siyasî düzenlerinde yaşanan değişimlere bir başka örnekti.',
    ], sources: [source('Berlin Antlaşması', 'berlin-antlasmasi'), source('Düyûn-ı Umûmiyye', 'duyun-i-umumiyye'), eastAsia],
  },
  '1913': {
    sections: [
      'Balkan Savaşları, farklı toplulukları göç ve şiddetle karşı karşıya bıraktı. Osmanlı topraklarına gelen Müslüman muhacirler için barınma ve iş bulmak önemliydi. Yeni sınırların öte yanında kalan ailelerin deneyimi ise bölgeye göre değişti.',
      'Savaş işgücünü, tarımsal üretimi ve ulaşımı aksattı. Selânik gibi bir limanın kaybı, demiryolları ve iç bölgelerle kurulmuş ticaret bağlarının yeni sınırlar içinden yeniden işlemesini gerektirdi.',
      'İlk savaşta Balkan müttefikleri Osmanlı’ya karşı birlikte hareket etti. İkinci savaşta eski müttefikler Bulgaristan’la çatıştı. Osmanlı Edirne’yi geri aldı. Bu nedenle 1912 ve 1913’ün haritaları farklıdır.',
      '1914’te Panama Kanalı ticarete açıldı ve Atlantik ile Pasifik arasındaki deniz güzergâhlarını değiştirdi. Balkan sınırlarının değiştiği yıllarda küresel taşımacılıkta da büyük bir dönüşüm yaşanıyordu.',
    ], sources: [source('Balkan Savaşı', 'balkan-savasi'), source('Selânik', 'selanik'), panama],
  },
  '1923': {
    sections: [
      'Yıllarca süren savaşın ardından yerinden edilen ailelerin iskânı ve gündelik düzenin yeniden kurulması önem kazandı. Türk-Yunan nüfus mübadelesi çok sayıda haneyi etkiledi. İstanbul Rumları ve Batı Trakya Müslümanları sözleşmede istisnaydı.',
      'Yeniden üretime dönmek, tarım ve ticaret için temel meseleydi. Lozan’da kapitülasyonlar kaldırıldı. Osmanlı borçlarının paylaştırılması da yeni devletin devraldığı ekonomik sorunlardan biriydi.',
      'Lozan’da Ankara hükûmeti, Yunanistan ve diğer taraflarla yeni ilişkilerin hukukî çerçevesini müzakere etti. Musul meselesi görüşmelerde çözülemedi. Cumhuriyet 29 Ekim’de ilan edildi.',
      '1923’te Almanya’da Ruhr’un işgali ve hiperenflasyon, Birinci Dünya Savaşı sonrası barışın ekonomik sorunları çözmediğini gösterdi.',
    ], sources: [source('Lozan Antlaşması', 'lozan-antlasmasi'), source('Mübâdele', 'mubadele'),
      ['Deutsches Historisches Museum · 1923 enflasyonu', 'https://www.dhm.de/lemo/kapitel/weimarer-republik/innenpolitik/inflation']],
  },
};
