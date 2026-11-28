import {earlyTurkicArticles} from './early-turkic-articles';

const tdv = (name, page) => ['TDV · ' + name, 'https://islamansiklopedisi.org.tr/' + page];
const orkhon = ['UNESCO · Orhun Vadisi Kültürel Peyzajı', 'https://whc.unesco.org/en/list/1081'];
const silk = ['UNESCO · Chang’an–Tanrı Dağları ticaret koridoru', 'https://whc.unesco.org/en/list/1442'];
const steppe = ['Jeong ve diğerleri · Doğu Avrasya bozkırında 6.000 yıl', 'https://www.sciencedirect.com/science/article/pii/S0092867420313210'];
const xiongnu = ['Lee ve diğerleri · Xiongnu mezarlarında nüfus çeşitliliği', 'https://doi.org/10.1126/sciadv.adf3904'];
const beringia = ['Moreno-Mayar ve diğerleri · Upward Sun River genomu', 'https://doi.org/10.1038/nature25173'];
const languages = ['Alaska Native Language Center · Dene–Yenisey araştırmaları',
  'https://www.uaf.edu/anlc/research-and-resources/resources/archives/dene_yeniseian_languages.php'];
const sakha = ['Brigitte Pakendorf · Saha dilinde ve geçmişinde temas', 'https://scholarlypublications.universiteitleiden.nl/handle/1887/12492'];
const seljuk = tdv('Selçuklular', 'selcuklular');
const anatolia = ['Metropolitan Museum of Art · Anadolu Selçuklu sanatı', 'https://www.metmuseum.org/es/essays/the-art-of-the-seljuq-period-in-anatolia-1081-1307'];
const ottoman = tdv('Osmanlılar', 'osmanlilar');

export const historyArticles = {
  ...earlyTurkicArticles,
  'Bozkırda bir göç günü': {
    years: 'İç Asya · Çeşitli dönemler',
    introduction: 'Mevsimlik hareket, sürüler için su ve otlak bulmanın bir yoluydu. Bozkırda bir hanenin nereye, ne zaman ve ne kadar uzağa gideceği çevreye, hayvanlarına ve komşularıyla ilişkilerine bağlıydı.',
    sections: [
      ['Kışlak ve yazlak', 'Sürülerin yazın ve kışın yararlandığı alanların koşulları farklıydı. Kar, rüzgâr ve su kaynakları hangi yolun kullanılabileceğini belirlerdi. Haneler taşınma sırasında hayvanları bir arada tutmak, yiyecek ve eşyayı yüklemek ve bir sonraki konak yerini hazırlamak zorundaydı. Bu iş bölümü aile yapısına ve bölgeye göre değişirdi.', orkhon],
      ['Hayvancılık, beslenme ve üretim', 'At ulaşımda, koyun ve keçi et, süt ve lif üretiminde, daha büyük hayvanlar ise bölgeye göre farklı işlerde kullanılırdı. Arkeolojik çalışmalar, aynı ekonomik faaliyetin farklı kökenlerden topluluklar arasında yayılabildiğini gösteriyor. Bronz Çağı’nın sonlarında Moğolistan’daki farklı nüfus gruplarının sütçülük yaptığına dair bulgular var.', steppe],
      ['Yerleşik komşularla değiş tokuş', 'Göçerlerle çiftçiler ve şehirli tüccarlar yan yana yaşadı. Sürü ürünleri, tahıl, dokuma ve metal eşya gibi ihtiyaçların değiş tokuşu pazarları ve geçitleri değerli kılıyordu. Orhun vadisinde yönetim merkezleri ve yerleşik yapıların bulunması, geniş hareket alanlarıyla kalıcı merkezlerin aynı siyasî düzen içinde birlikte yaşayabildiğini gösterir.', silk],
    ], sources: [orkhon],
  },
  'Asya Hunları (Xiongnu)': {
    years: 'MÖ 3. yüzyıl sonu ve sonrası',
    introduction: 'Çin kaynaklarının Xiongnu dediği siyasî birlik, İç Asya’da geniş bir alanı ve farklı toplulukları kapsıyordu. Birlik içinde konuşulan diller ve sonraki bozkır topluluklarıyla ilişkiler, yazılı ve arkeolojik kanıtların sınırları içinde inceleniyor.',
    sections: [
      ['Han sınırında savaş ve anlaşma', 'Xiongnu ile Han yönetimleri sınır boyunca mücadele etti. İki taraf arasında evlilik ve armağan alışverişi gibi diplomatik düzenlemeler de vardı. At, dokuma ve diğer malların dolaşımı siyasî pazarlıklarla bağlantılıydı. Çin hanedan kayıtları bu ilişkiler için önemlidir ve çoğunlukla sınırın güneyindeki yönetimin bakışını aktarır.', silk],
      ['Mezarlar kimi temsil ediyor?', 'Batı Moğolistan’daki iki mezarlıkta yapılan araştırma, küçük bir örneklemde bile farklı genetik kökenlerin ve aile içinde çeşitliliğin bulunduğunu gösterdi. Mezar armağanları toplumsal statü ve uzun mesafeli bağlantılar hakkında ipucu verir. Bu bulgular, mezarlardaki kişilerin konuştuğu dili doğrudan belirlemez.', xiongnu],
      ['Avrupa Hunlarıyla bağlantı', '2025 tarihli bir genom araştırması, bazı Avrupa Hun dönemi mezarları ile Xiongnu çevresinden bireyler arasında uzun mesafeli soy bağlantıları saptadı. Bu bağlantı belirli kişiler ve soy hatları için kanıttır. Aradaki yüzyıllarda bütün topluluğun tek bir güzergâh izlediği veya dilini değiştirmeden koruduğu sonucuna tek başına ulaştırmaz.', ['Gnecchi-Ruscone ve diğerleri · Avrupa Hunları ve Xiongnu', 'https://pubmed.ncbi.nlm.nih.gov/39993190/']],
    ], sources: [steppe],
  },
  'Beringia': {
    years: 'Geç Buzul Çağı',
    introduction: 'Deniz seviyesi daha düşükken Kuzeydoğu Asya ile Alaska arasında bugün büyük bölümü sular altında olan geniş bir kara alanı vardı. Beringia’nın insanlık tarihindeki önemi, Amerika kıtalarının erken iskânını anlamaya yardım etmesidir.',
    sections: [
      ['Bir köprüden geniş bir bölge', 'Beringia, yalnızca geçilip gidilen dar bir boğaz olarak düşünülmemeli. İklim, hayvanların yayılışı ve yaşanabilir alanlar değiştikçe burada yaşama ve ilerleme imkânları da değişiyordu. Alaska’daki arkeolojik kalıntılar bu geniş coğrafyanın doğu ucundaki topluluklar hakkında bilgi verir.', beringia],
      ['Alaska’daki antik DNA ne gösteriyor?', 'Upward Sun River’da bulunan yaklaşık 11.500 yıllık kalıntılardan elde edilen genom, çalışmanın Antik Beringialılar adını verdiği bir soy kolunu tanımlamasını sağladı. Araştırmacılar ortak atalara ve ayrışma zamanlarına ilişkin modeller kurdu. Sonuçlar örnek sayısına, tarihleme ve model varsayımlarına bağlıdır.', beringia],
      ['Göç tarihini nasıl okuyoruz?', 'Arkeolojik tarihleme insanların belirli bir yerde ne zaman bulunduğunu, genetik karşılaştırmalar ise biyolojik akrabalık ilişkilerini araştırır. Bu iki kanıt bir arada kullanılabilir. Bir genom veya tek yerleşim yeri, ilk geçişin bütün güzergâhlarını ve insanların konuştuğu dilleri belirleyemez.', ['Tackney ve diğerleri · Doğu Beringia mezarları', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4653186/']],
    ], sources: [beringia],
  },
  'Navajoca, Ketçe ve Yakutça': {
    years: 'Karşılaştırmalı dilbilim',
    introduction: 'Navajoca Kuzey Amerika’daki Na-Dené ailesinin Atabask kolundadır. Ketçe Yenisey dillerindendir. Yakutça, yani Sahaca, Türk dilleri ailesindedir. Üç dilin aynı bağlamda anılması, üçünü tek bir aileye yerleştiren bir kanıt oluşturmaz.',
    sections: [
      ['Na-Dené ile Yenisey arasındaki öneri', 'Edward Vajda, Ketçe ve diğer Yenisey dilleriyle Na-Dené dilleri arasında düzenli ses ve fiil yapısı benzerlikleri önerdi. Öneri, derin zamanlarda bağımsız olarak değişmiş dil ailelerinin nasıl karşılaştırılacağına dair bir araştırma konusudur. Akrabalık önerisinin tarihini ve göçle ilişkisini sınamak ayrı bir çalışmadır.', languages],
      ['Diller temas ettiğinde', 'Komşu topluluklar kelime, ifade ve kimi dilbilgisi kalıplarını ödünç alabilir. Sahacanın Sibirya’da başka dillerle temasını inceleyen araştırmalar bu sürecin bir örneğidir. Ortak kökeni göstermek için birkaç benzer sözcüğün ötesinde düzenli karşılıklar ve tarihsel açıklama gerekir.', sakha],
      ['Genetik kanıt ile dil kanıtı', 'Beringia araştırması nüfusların biyolojik geçmişiyle ilgilidir. Bir topluluk zamanla dil değiştirebildiğinden, antik DNA doğrudan bir dil ailesini teşhis etmez. Bu yüzden Amerika’nın erken iskânı, Dene–Yenisey önerisi ve Sahacanın Türk dilleri içindeki konumu ayrı sorular olarak incelenir.', beringia],
    ], sources: [languages],
  },
  'Göktürkler ve Orhun Yazıtları': {
    years: '552–744 · İç Asya',
    introduction: 'Göktürkler, Türk adını taşıyan ilk belgelenmiş siyasî yapılardan birini kurdu. Kağanlık zaman içinde bölündü, Tang karşısında hâkimiyet kaybetti ve ikinci bir kağanlık olarak yeniden ortaya çıktı.',
    sections: [
      ['Birlik, genişleme ve yeniden kuruluş', 'Bumın Kağan’ın 552’de Juan-juan hâkimiyetini yıkmasından sonra doğu ve batı kanatları farklı siyasî ilişkiler geliştirdi. 630’da doğudaki kağanlık Tang egemenliği karşısında çöktü. Kutluk önderliğindeki yeniden kuruluş 682’de başladı. Her tarihte etkili olunan alanın yönetim biçimi aynı değildi.', tdv('Türk', 'turk')],
      ['Saray ile tüccar arasındaki ilişki', 'Soğd tüccarları, Çin’den batıya giden ticaret yollarında aracıydı. İpek vergisi ve geçiş hakkı üzerindeki anlaşmazlıklar, Göktürklerin Sâsânî ve Doğu Roma yönetimleriyle diplomatik ilişkilerini etkiledi. Kağanlık merkezinin gücü kervanlar ve yerleşik komşularla kurulan ağlardan da besleniyordu.', tdv('İpek Yolu', 'ipek-yolu')],
      ['Yazıtlar kimin sesi?', 'Kül Tegin, Bilge Kağan ve Tonyukuk anıtları iktidar çevresinden anlatılar sunar. Kağanlık geçmişini, bağlılığı ve askerî başarıları anlamak için değerlidir. Sıradan hanelerin gündelik hayatı bu metinlerde sınırlı görünür. Yazıtları yerleşim izleri ve başka dillerdeki kaynaklarla karşılaştırmak bu boşluğu kısmen kapatır.', tdv('Orhon Yazıtları', 'orhon-yazitlari')],
    ], sources: [orkhon],
  },
  'Uygurlar': {
    years: '744 sonrası · Orhun, Turfan ve Gansu',
    introduction: 'Orhun’daki Uygur Kağanlığı, bozkır hayvancılığı ile yönetim merkezi ve uzun mesafeli ticareti bir araya getirdi. 840 sonrasındaki hareketler, Turfan ve Gansu’da birbirinden farklı siyasî ve kültürel çevreler doğurdu.',
    sections: [
      ['Orhun’da saray ve şehir', 'Karabalgasun’un arkeolojik kalıntıları, kağanlığın büyük bir yerleşik merkezi olduğunu gösterir. Şehir ile çevredeki yaylalar aynı ekonomik ve siyasî çevrenin parçalarıydı. Sarayda Soğdca ve Çinceyle karşılaşan Eski Türkçe, bölgenin çok dilli ilişkilerini de yansıtır.', orkhon],
      ['Tang ile at ve ipek pazarlığı', 'Tang, An Lushan ayaklanması sırasında Uygur askerî desteğinden yararlandı. Sonraki ilişkilerde at ve ipek alışverişi öne çıktı. Karabalgasun yazıtı hükümdarların başarıları ve Maniheizmin saraydaki yeri hakkında bilgi verir. Üç dildeki yazıt, farklı okurlara hitap eden bir devlet anıtıdır.', ['Encyclopaedia Iranica · Karabalgasun yazıtı', 'https://www.iranicaonline.org/articles/karabalgasun-the-inscription/']],
      ['Vahalara doğru yeni hayat', 'Yenisey Kırgızlarının saldırısının ardından bazı gruplar Turfan’a, bazıları Gansu’ya yöneldi. Vahalarda sulama, bağcılık, şehir zanaatları ve kervan ticareti gündelik hayatın önemli parçalarıydı. Bölgede çeşitli inançlara ait yazılı ve maddi izler kaldı. Göç kollarının yerel topluluklarla ilişkileri aynı biçimde gelişmedi.', tdv('Uygurlar', 'uygurlar')],
    ], sources: [silk],
  },
  'Yakutlar (Sahalar)': {
    years: 'Orta Lena havzası · Sibirya',
    introduction: 'Sahalar, Lena havzasında at ve sığır yetiştiriciliğini soğuk çevre koşullarına uyarlayan Türk dilli bir topluluktur. Bölgenin geçmişi, güneyden gelen hareketlerle uzun süreli komşulukların birleşiminden oluşur.',
    sections: [
      ['Güneyden Lena’ya hareket', 'Dil karşılaştırmaları, arkeoloji ve sözlü anlatılar Saha atalarının daha güneydeki bölgelerle bağlantısını destekliyor. Lena’ya gelişin tarihi ve hangi toplulukların bu sürece katıldığı tek bir kanıtla belirlenemez. Köken anlatıları da toplulukların geçmişlerini nasıl hatırladığını gösteren ayrı bir kaynaktır.', sakha],
      ['Soğukta at ve sığır yetiştirmek', 'Yazın otlak, kışın yem ve barınak düzeni sürülerin devamı için önem taşıyordu. Lena çevresindeki açık çayırlar ve yerel yetiştirme bilgisi bu ekonomiye imkân verdi. Hayvancılık deneyimi, bölgedeki avcılık ve balıkçılık gibi diğer geçim biçimleriyle de temas içindeydi.', ['University of Arizona Press · Saha geçim düzeni ve çevre', 'https://open.uapress.arizona.edu/read/6772bcfe-f373-4c02-bfcd-52ce3bb079a1/section/4f9e6fa1-aea5-406a-953c-35cc5bf7876e']],
      ['Dil, komşuluk ve temas', 'Sahaca bir Türk dilidir. Evenki ve diğer Sibirya dilleriyle uzun süreli temas, kelime dağarcığı ve yapı karşılaştırmalarına yansır. Dilin ayrı özelliklerini incelemek, bu temasları ve toplumsal ilişkileri anlamaya yardım eder. Dil ve soy geçmişi her ayrıntıda birlikte ilerlemez.', sakha],
    ], sources: [['Pakendorf · Saha dilinde temas, açık metin', 'https://www.lotpublications.nl/Documents/170_fulltext.pdf']],
  },
  'Oğuz göçleri': {
    years: '10.–12. yüzyıllar · Seyhun, Horasan ve Anadolu',
    introduction: 'Oğuz göçleri, farklı boy ve hanelerin uzun bir dönem boyunca gerçekleştirdiği hareketlerdi. Selçuklu hanedanının askerî yayılması bu hareketlerin bir parçasıydı. Her Oğuz topluluğunun rotası, geçimi veya siyasî bağlılığı aynı değildi.',
    sections: [
      ['Seyhun kıyılarında otlak ve pazar', 'Aşağı Seyhun ve Aral çevresinde göçerler, nehir boyundaki yerleşimler ve ticaret yollarıyla temas kurdu. Boyların örgütlenmesi ve liderlik ilişkileri zamanla değişti. Sonraki yüzyıllarda yazıya geçirilen boy listeleri, daha erken dönemin birebir nüfus kaydı olarak okunamaz.', tdv('Oğuzlar', 'oguzlar')],
      ['Horasan’a giriş ve Dandanakan', 'Horasan’daki otlaklara erişim, yerleşme ve vergi meseleleri Gaznelilerle gerilimi büyüttü. 1040 Dandanakan zaferi Selçukluların Merv ve Horasan çevresinde devlet kurmasını sağladı. Ardından bazı Oğuz topluluklarının Horasan’a yönelmesi hızlandı. Yerleşik çiftçilerle göçer grupların çıkarları her yerde örtüşmüyordu.', tdv('Dandanakan Savaşı', 'dandanakan-savasi')],
      ['Anadolu’da çok aşamalı yerleşim', 'Anadolu’ya yöneliş keşif, akın, askerî hizmet ve yerleşme gibi farklı süreçler içeriyordu. Malazgirt sonrasında Bizans’taki siyasî mücadele ve yerel beyliklerin oluşumu yeni hareket alanları açtı. Anadolu’nun tümü tek bir savaşın ardından aynı anda el değiştirmedi.', tdv('Malazgirt Muharebesi', 'malazgirt-muharebesi')],
    ], sources: [seljuk],
  },
  'Selçuklular ve Anadolu': {
    years: '11.–14. yüzyıllar',
    introduction: 'Büyük Selçuklular ile Anadolu Selçukluları akraba hanedan kollarıydı ve farklı siyasî merkezlerde hüküm sürdü. Anadolu’da yeni yönetim, mevcut kentler, zanaat gelenekleri ve komşu güçlerle kurulan ilişkiler içinde biçimlendi.',
    sections: [
      ['Horasan’dan Konya’ya farklı merkezler', 'Büyük Selçuklu düzeni Horasan ve İran merkezliydi. Anadolu’daki kol Bizans ve Türkmen beylikleriyle değişen ilişkiler içinde gelişti. Konya’nın yönetim merkezi olarak yükselişi, Malazgirt zaferinden sonraki uzun siyasî oluşumun parçalarından biriydi.', seljuk],
      ['Kervansaray, vakıf ve kent ekonomisi', 'Kervansaraylar tüccarların, yük hayvanlarının ve malların konakladığı yapılardı. Anıtsal girişler ve taş işçiliği aynı zamanda hükümdar ve banilerin görünürlüğünü artırıyordu. Kentlerde zanaat, ticaret, eğitim ve hayır kurumları farklı kaynaklara dayanıyordu. Yapı kitabeleri, kimin hangi kurumu desteklediğine dair somut belge sağlar.', anatolia],
      ['Kösedağ sonrası', '1243 Kösedağ yenilgisi sonrasında Anadolu Selçukluları Moğol üstünlüğünü kabul edip vergi ödemek zorunda kaldı. Hanedan yönetimi ve kent ekonomileri hemen sona ermedi. Değişen güç dengesi, yerel beyliklerin daha fazla hareket alanı elde ettiği yeni bir dönem açtı.', ['Metropolitan Museum of Art · Anadolu ve Kafkasya kronolojisi', 'https://www.metmuseum.org/fr/toah/ht/07/waa']],
    ], sources: [seljuk],
  },
  'Beylikten imparatorluğa': {
    years: '13. yüzyıl sonu–16. yüzyıl',
    introduction: 'Osmanlı siyasî oluşumu, Batı Anadolu’da Bizans ve başka beyliklerle temas eden bir uç çevresinde gelişti. Büyüme savaş, ittifak, iskân, ticaret ve idare kurmanın birlikte ilerlediği, kesintilere açık bir süreçti.',
    sections: [
      ['Kuruluşu nereden biliyoruz?', 'Erken Osmanlı dönemine dair anlatıların bir bölümü olaylardan sonra yazıldı. Kuruluş tarihini tek bir günle ilişkilendirmek bu yüzden zordur. Bursa’nın alınması ve Orhan döneminde şehir merkezli kurumların gelişmesi, uç beyliğinden kalıcı yönetim düzenine geçişi belgeleyen daha görünür aşamalardır.', ottoman],
      ['Rumeli, 1402 kırılması ve yeniden birlik', 'Marmara’nın iki kıyısı arasındaki askerî ve ticari ilişkiler Rumeli’ye geçişi mümkün kıldı. 1402 Ankara Savaşı sonrasında hanedan içinde taht mücadelesi yaşandı. I. Mehmed döneminde yeniden birlik sağlandı. Bu kırılma, genişlemenin sürekli ve tek yönlü olmadığını gösterir.', ottoman],
      ['1453 ve 1516–1517 sonrasında', 'İstanbul’un fethi, Boğaz’ın iki yakasındaki bölgeler için büyük bir merkez oluşturdu. Suriye ve Mısır’ın alınmasıyla yönetim, yeni şehir ekonomileri, yerel seçkinler ve ticaret güzergâhlarıyla karşılaştı. Osmanlı eyaletlerinin vergi ve idare düzeni, her bölgede aynı şekilde kurulmadı.', tdv('İstanbul', 'istanbul')],
    ], sources: [ottoman],
  },
  'Hanedan ve devlet yönetimi': {
    years: 'Osmanlı İmparatorluğu · Değişen kurumlar',
    introduction: 'Padişah hanedanın başıydı. Devlet işleri divan üyeleri, yazı ve maliye görevlileri, ilmiye ve taşra idarecileri aracılığıyla yürütüldü. Kurumların işleyişi yüzyıllar içinde değişti.',
    sections: [
      ['Divan ve kararların dolaşımı', 'Dîvân-ı Hümâyun’da siyaset, maliye, atama ve bazı davalar ele alınırdı. Sadrazam, kazasker ve defterdar gibi görevlilerin farklı sorumlulukları vardı. Kararların defterlere geçirilmesi ve hükümlerin taşraya gönderilmesi, merkezde alınan kararın nasıl uygulamaya dönüşebildiğini gösterir.', tdv('Dîvân-ı Hümâyun', 'divan-i-humayun')],
      ['Taşra idaresi ve kadılar', 'Beylerbeyi veya vali, sancak yöneticileri ve kadılar birbirinden farklı görevler yürüttü. Kadı kayıtları satış, miras ve borç gibi gündelik işlemlerin izini sürmeye imkân verir. Bir şehirdeki uygulamayı bütün imparatorluk için genellemek yerine kayıtların tarihine ve bölgesine bakmak gerekir.', tdv('Kazâ ve yargı', 'kaza--yargi')],
      ['Hanedan, veraset ve değişim', 'Tahta geçişin usulleri yüzyıllar içinde değişti. Erken dönemde şehzadelerin sancaklarda tecrübe edinmesi yaygınken sonraki dönemde saray içindeki yetişme ve veraset düzeni farklılaştı. Hanedan soy ağacı akrabalığı gösterir. Siyasî otoritenin nasıl devredildiğini anlamak için veraset ve saray kurumlarını da incelemek gerekir.', ottoman],
    ], sources: [ottoman],
  },
  'Şehirler, ticaret ve gündelik hayat': {
    years: 'Osmanlı şehirleri · 15.–19. yüzyıllar',
    introduction: 'Osmanlı şehirlerinde haneler, çarşılar, limanlar, ibadethaneler ve vakıflar iç içeydi. İstanbul, Selânik ve Şam gibi merkezlerin ölçeği, ticaret bağlantıları ve nüfusu birbirinden farklıydı.',
    sections: [
      ['Mahalle ve vakıf', 'Vakıf gelirleri kimi yerlerde çeşme, imaret, okul veya ibadethanelerin bakımını sağlardı. Bir dükkânın veya arazinin geliri, belirli bir hizmete tahsis edilebilirdi. Vakfiyeler hizmetin kimin için, hangi koşullarda ve hangi gelirle yürütüleceğini anlamamıza yardım eder.', tdv('Vakıf', 'vakif')],
      ['Çarşı, tedarik ve fiyat', 'Büyük şehirlere tahıl, et, odun ve başka ihtiyaçlar çevredeki üretim bölgelerinden taşınıyordu. Tedarikin aksaması hanelerin geçimini ve esnafın üretimini etkilerdi. Fiyat, kalite ve tedarik konularında idarenin müdahalesi döneme ve mala göre değişiyordu.', tdv('İstanbul', 'istanbul')],
      ['Liman ve iç bölgelerin ilişkisi', 'Selânik gibi limanlar kırsal üretimi, iç pazarları ve deniz ticaretini birleştirdi. Tüccarlar, aracılar, hamallar ve zanaatkârlar aynı ticaret çevriminin farklı aşamalarında çalışıyordu. Liman gelirlerindeki artışın her meslek ve mahalleye aynı biçimde yansıdığını varsayamayız.', tdv('Selânik', 'selanik')],
    ], sources: [ottoman],
  },
  'Savaşlar ve isyanlar': {
    years: '16.–17. yüzyıllar · Örnek olaylar',
    introduction: 'Dış savaş, taşradaki iktidar mücadeleleri ve köylünün geçim koşulları birbirini etkiliyordu. Celâlî isyanları ile 1683 sonrasındaki savaşlar bu ilişkiyi farklı ölçeklerde gösterir.',
    sections: [
      ['Celâlî adı hangi olayları kapsar?', 'Celâlî adı farklı dönemlerde farklı hareketler için kullanıldı. 16. yüzyıl sonu ve 17. yüzyıl başında uzun savaşlar, silahlı grupların geçim arayışı ve taşra yöneticileri arasındaki çekişmeler belirleyici oldu. Bütün hareketleri tek bir inanç veya siyasî hedefle açıklamak kaynakların gösterdiği çeşitliliği kaybettirir.', tdv('Celâlî İsyanları', 'celali-isyanlari')],
      ['Savaşın köylere maliyeti', 'Ordu için erzak ve hayvan istenmesi, vergi tahsili ve silahlı grupların hareketi kırsal geçimi etkiledi. Yerinden ayrılan aileler üretim ve mülkiyet ilişkilerinin değişmesine yol açtı. Devlet kayıtları gelir kaybını görünür kılarken, insanların yaşadığı kayıplar her zaman aynı ayrıntıyla belgelenmedi.', tdv('Celâlî İsyanları', 'celali-isyanlari')],
      ['Viyana’dan Karlofça’ya', '1683 Viyana kuşatmasının başarısızlığından sonra Osmanlılar birden çok rakiple savaştı. Karlofça’da Habsburg, Lehistan ve Venedik ile farklı barış şartları imzalandı. Yeni sınırlar gümrük, pazar ve güvenlik düzenini de değiştirdi. Rusya ile sonraki anlaşma ayrı bir diplomatik süreçti.', tdv('Karlofça', 'karlofca')],
    ], sources: [ottoman],
  },
  'Reformlar ve imparatorluğun sonu': {
    years: '1839–1922',
    introduction: 'Osmanlı reformları maliye, askerlik, eğitim ve eyalet yönetimini yeniden düzenlemeye çalıştı. Bu dönüşüm, borç krizleri, yeni temsil talepleri, savaş ve kitlesel göçle birlikte yaşandı.',
    sections: [
      ['Tanzimat taşrada nasıl uygulandı?', '1839 Gülhane Hattı, vergi ve askerlik işlerinin yeni usullere bağlanmasını öngördü. İstanbul’daki kararlar her eyalette aynı zamanda ve aynı biçimde yürürlüğe girmedi. Bosna gibi örneklerde merkez ile yerel ileri gelenler arasındaki ilişkiler, reformun uygulanmasında belirleyiciydi.', tdv('Tanzimat', 'tanzimat')],
      ['Borç, anayasa ve temsil', '1876’da Kanûn-ı Esâsî ilan edildi, Meclis açıldı ve 1878’de çalışmaları durduruldu. 1881’de Düyûn-ı Umûmiyye belirli gelirleri alacaklılar adına yönetmeye başladı. 1908’de meşrutiyetin yeniden yürürlüğe girmesiyle siyasî örgütlenme ve basın canlandı. Temsil kurumlarının gelişimi, bütçe ve devlet gelirlerini kimin denetlediği sorusuyla da bağlantılıydı.', tdv('Meşrutiyet', 'mesrutiyet')],
      ['Savaş, yerinden edilme ve saltanatın kaldırılması', 'Balkan Savaşları, sınır değişikliği ve geniş çaplı zorunlu göçler getirdi. Birinci Dünya Savaşı ve ardından gelen işgaller, sivil hayatı ve Anadolu’daki siyasî düzeni derinden etkiledi. Ankara’da TBMM’nin kurulmasıyla yeni bir yönetim merkezi ortaya çıktı. Saltanat 1 Kasım 1922’de kaldırıldı.', tdv('Millî Mücadele', 'milli-m%C3%BCcadele')],
    ], sources: [tdv('Düyûn-ı Umûmiyye', 'duyun-i-umumiyye'), tdv('Balkan Savaşı', 'balkan-savasi')],
  },
  'Peçenekler ve Kuman-Kıpçaklar': {
    years: '9.–13. yüzyıllar · Karadeniz’in kuzeyi ve Balkanlar',
    introduction: 'Peçenekler ile Kuman-Kıpçaklar farklı zamanlarda Karadeniz’in kuzeyindeki bozkırlarda güç kazandı. Komşularıyla savaşın yanı sıra ticaret, askerî hizmet ve ittifak yoluyla da ilişki kurdular.',
    sections: [
      ['Peçenekler, Rus knezlikleri ve Bizans', 'Peçenek toplulukları Dinyeper ve Tuna çevresindeki geçitlerin yakınında etkiliydi. Rus knezlikleri ve Bizans’la ilişkileri zamanla değişti. 1091’de Levunion’da Bizans, Kuman desteğiyle Peçenek kuvvetlerini yendi. Bunun ardından Peçenek adıyla anılan grupların tamamı ortadan kalkmadı.', tdv('Peçenekler', 'pecenekler')],
      ['Kuman-Kıpçak hareketleri', 'Kıpçak ve Kuman adları kaynaklarda farklı biçimlerde kullanılır. 11. yüzyıldan itibaren bazı gruplar Karadeniz’in kuzeyinden Tuna ve Balkanlar’a yöneldi. Moğol yayılmasıyla yeni göç dalgaları gerçekleşti. Bir kısmı Macaristan’a yerleşti, bir kısmı bölge devletlerine askerî hizmet verdi.', tdv('Kıpçaklar', 'kipcaklar')],
      ['Okların anlattığı ve anlatmadığı', 'Göç şeması, farklı toplulukların yüzyıllara yayılan hareketlerinin genel yönünü özetler. Yerleşik komşularla temas, mevsimlik otlak hareketi ve sınır geçişi aynı tür hareket değildir. Tek bir ok, bütün ailelerin aynı yoldan veya aynı tarihte ilerlediği anlamına gelmez.', tdv('Kıpçaklar', 'kipcaklar')],
    ], sources: [tdv('Peçenekler', 'pecenekler')],
  },
};
