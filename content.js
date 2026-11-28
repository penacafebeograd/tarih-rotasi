const tdv = 'https://islamansiklopedisi.org.tr/';
export const periods = [
  {id:'steppe', title:'Göktürklerden Önce İç Asya', date:'Tarihöncesi ve İlk Çağ', topics:[
    ['Bozkırda bir göç günü','Mevsimlik göç, bazı bozkır topluluklarında sürülere otlak ve su sağlamak için yapılan düzenli bir hareketti.','https://www.britannica.com/topic/nomadism'],
    ['Asya Hunları (Xiongnu)','İç Asya’da farklı toplulukları bir araya getiren bir bozkır imparatorluğuydu. Birlik içinde konuşulan diller tartışmalı.', 'https://academic.oup.com/edited-volume/61799/chapter-abstract/546289184'],
    ['Beringia','Antik DNA çalışmaları, Amerika’nın ilk halklarının atalarının Kuzeydoğu Asya ile bağlantısını destekliyor.', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4733658/'],
    ['Navajoca, Ketçe ve Yakutça','Na-Dené ve Yenisey dilleri arasında akrabalık öneriliyor. Navajoca Na-Dené ailesinde, Ketçe Yenisey ailesinde, Yakutça Türk dilleri ailesinde yer alır.', 'https://academic.oup.com/edited-volume/61882/chapter-abstract/547738014']]},
  {id:'early', title:'Erken Türk Tarihi', date:'6. yüzyıldan itibaren', topics:[
    ['İslamiyet öncesi Türklerde yaşam','İç Asya’da gündelik hayat, inanç, töre ve hanedan kadınları.','https://altaica.ru/monuments/e_runic_orkhon.html'],
    ['Göktürkler ve Orhun Yazıtları','Göktürk Kağanlığı, Türk adını taşıdığı bilinen ilk devlettir. Orhun Yazıtları, Göktürklerin kendi dillerinde bıraktığı tarihî kaynaklardandır.', tdv+'gokturkler'],
    ['Uygurlar','Uygur Kağanlığı’nın dağılmasından sonra bazı topluluklar Turfan ve Gansu yönüne yerleşti.', tdv+'uygurlar'],
    ['Yakutlar (Sahalar)','Sibirya’da konuşulan Sahaca, Türk dilleri ailesindedir.', 'https://academic.oup.com/book/41762/chapter-abstract/354239759']]},
  {id:'anatolia', title:'Türk-İslam Devletleri ve Anadolu', date:'10. yüzyıldan itibaren', topics:[
    ['Türk topluluklarının İslamlaşması','Karahanlılar üzerinden inanç, kurumlar, aile ve gündelik hayattaki değişim.','https://www.cambridge.org/core/books/islam-and-asia/islam-across-the-oxus-seventh-to-seventeenth-centuries/A8C0B8A95E9A6049D6EC0B098784A287'],
    ['Oğuz göçleri','Oğuz toplulukları 11. yüzyılda İran ve Anadolu’ya doğru yayıldı.',tdv+'oguzlar'],
    ['Selçuklular ve Anadolu','Selçuklu tarihini devlet kuruluşları, göçler ve şehir yaşamı üzerinden keşfet.',tdv+'selcuklular']]},
  {id:'ottoman', title:'Osmanlı’ya Genel Bakış', date:'Kuruluştan 1922’ye', topics:[
    ['Beylikten imparatorluğa','Osmanlı Beyliği Batı Anadolu’da ortaya çıktı ve zamanla üç kıtaya yayılan bir devlete dönüştü.',tdv+'osmanlilar'],
    ['Hanedan ve devlet yönetimi','Padişahın yanı sıra divan, sadrazam, ilmiye ve taşra yöneticileri devletin işleyişinde rol oynuyordu.',tdv+'divan-i-humayun'],
    ['Şehirler, ticaret ve gündelik hayat','Çarşılar, vakıflar ve mahalleler Osmanlı şehir yaşamını anlamak için bir başlangıç noktası.',tdv+'osmanlilar'],
    ['Savaşlar ve isyanlar','Osmanlı tarihini saray, cephe ve Anadolu taşrası gibi farklı yerlerden okuyabiliriz.',tdv+'celali-isyanlari'],
    ['Reformlar ve imparatorluğun sonu','Tanzimat ve meşrutiyet, Osmanlı yönetiminde farklı değişim dönemlerini anlamak için iki başlangıç noktası.',tdv+'tanzimat']]},
  {id:'republic', title:'Millî Mücadele ve Cumhuriyet', date:'1919’dan günümüze', topics:[
    ['Millî Mücadele','Yerel direnişler, kongreler ve TBMM’nin açılması mücadelenin farklı aşamalarını oluşturdu.', 'https://www.atam.gov.tr/'],
    ['Mustafa Kemal mücadeleyi nasıl örgütledi?','Müfettişlik, kongreler, Heyet-i Temsiliye, telgraf ağı ve düzenli ordu.', 'https://ata.msb.gov.tr/Sayfa/SayfaGoster/ataturk-kronolojisi'],
    ['Anadolu kadınlarının seferberliği','Sivas’tan İstiklâl Yolu’na kadınların siyasî örgütlenmesi ve cephe gerisindeki emeği.', 'https://cankiri.ktb.gov.tr/TR-242668/tarihi-istiklal-yolu.html'],
    ['1915, sivil kayıplar ve Doğu Cephesi','1915–1916 tehciri, 1918’de sivillere yönelik saldırılar ve 1920–1921 sınır antlaşmaları.', tdv+'kazim-karabekir'],
    ['Cumhuriyet’in kuruluşu','Cumhuriyet 29 Ekim 1923’te ilan edildi.', 'https://www.tbmm.gov.tr/'],
    ['Çok partili hayat ve yakın tarih','Bu bölüm, siyasi gelişmelerin yanı sıra toplum ve kültürdeki değişimlerle genişleyecek.', 'https://www.tbmm.gov.tr/']]}
];
export const migrations = [
  {name:'Uygurlar', from:'Orhun bölgesi', to:'Turfan ve Gansu', date:'840 sonrasında', why:'Uygur Kağanlığı dağıldı.', result:'Farklı kollara ayrılan topluluklar yeni siyasi merkezler kurdu.'},
  {name:'Oğuzlar', from:'Orta Asya', to:'İran ve Anadolu', date:'11. yüzyıl', why:'Göçler Selçuklu yayılmasıyla birlikte farklı aşamalarda gerçekleşti.', result:'Yeni yerleşimler kuruldu ve Anadolu’daki siyasi yapı değişti.'},
  {name:'Peçenekler ve Kuman-Kıpçaklar', from:'Karadeniz’in kuzeyindeki bozkırlar', to:'Doğu Avrupa ve Balkanlar', date:'Farklı dönemlerde', why:'Farklı toplulukların batıya doğru yayılması tek bir hareket değildi.', result:'Bölgedeki komşularıyla ittifaklar kurdular ve çatışmalara girdiler.'}
];
