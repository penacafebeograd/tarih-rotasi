export const familySource = 'https://kutuphane.ttk.gov.tr/details?id=513131&materialType=KT';
export const familyIndex = 'https://www.simurgkitabevi.com/padisahlarin-kadinlari-ve-kizlari-1';

const divanSource = 'https://islamansiklopedisi.org.tr/divan-i-humayun';
const porteSource = 'https://islamansiklopedisi.org.tr/babiali';

export function councilFor(id) {
  if (id < 7) return [
    'Kuruluş ve erken genişleme döneminde merkezî yönetim ve divan teşkilâtı adım adım şekillendi.',
    divanSource,
  ];
  if (id < 20) return [
    'Dîvân-ı Hümâyun, sadrazam başkanlığında siyaset, maliye, atamalar ve yargıyla ilgili konuları görüşürdü.',
    divanSource,
  ];
  if (id < 30) return [
    'Dîvân-ı Hümâyun’un karar alma ağırlığı zamanla azaldı. Devlet işleri giderek sadrazamın dairesinde yürütüldü.',
    porteSource,
  ];
  return [
    'Bâbıâli, sadrazamlık ve nezâretlerin çalıştığı hükümet merkeziydi. Saray ile hükümet arasındaki yetki dengesi dönemden döneme değişti.',
    porteSource,
  ];
}

const saray = 'https://islamansiklopedisi.org.tr/saray';
const edirne = 'https://islamansiklopedisi.org.tr/saray-i-cedid';
const topkapi = 'https://www.millisaraylar.gov.tr/Lokasyon/2/Topkapi-Sarayi?culture=en';
const dolmabahce = 'https://www.millisaraylar.gov.tr/Lokasyon/3/Dolmabahce-Sarayi';
const yildiz = 'https://www.millisaraylar.gov.tr/Lokasyon/5/Yildiz-Sarayi';

const seats = {
  founding: ['Söğüt ve Yenişehir', 'Beyliğin ilk merkezleri. Bu dönem için kaynakta doğrulanan belirli bir saray adı gösterilmiyor.', 'https://islamansiklopedisi.org.tr/osman-i'],
  bursa: ['Bursa · Bey Sarayı', 'Bursa, 1326’daki fetihten sonra beyliğin merkezi oldu. TDV Bursa Sarayı’nı bilinen ilk Osmanlı sarayı olarak kaydeder.', saray],
  earlyEdirne: ['Bursa ve Edirne', 'Edirne’nin Osmanlı idare merkezi hâline geldiği dönemin sarayı, daha sonra Eski Saray adıyla anıldı.', edirne],
  returnEdirne: ['Edirne ve Bursa', 'Fetret Devri’nin ardından birleşen devletin Rumeli’deki merkezi Edirne’ydi.', 'https://islamansiklopedisi.org.tr/edirne'],
  murad: ['Edirne Sarayları', 'II. Murad, Tunca kıyısındaki Sarây-ı Cedîd’in inşasını 1450’de başlattı.', edirne],
  fatih: ['Edirne ve İstanbul', 'İstanbul’un fethinin ardından Eski Saray kullanıldı. Fatih döneminde Topkapı Sarayı inşa edildi.', topkapi],
  topkapi: ['İstanbul · Topkapı Sarayı', 'Topkapı bu dönemin başlıca saray ve idare merkeziydi.', topkapi],
  twoPalaces: ['Topkapı ve Edirne Sarayı', 'İstanbul idari merkezdi. Edirne Sarayı da bu dönemde hükümdarın kullandığı saraylardandı.', 'https://islamansiklopedisi.org.tr/edirne'],
  mahmud: ['Topkapı ve Beşiktaş Sahilsarayı', 'Dolmabahçe Sarayı yapılmadan önce aynı kıyıda Beşiktaş Sahilsarayı bulunuyordu.', dolmabahce],
  abdulmecid: ['Beşiktaş Sahilsarayı ve Dolmabahçe', 'Abdülmecid’in yaptırdığı Dolmabahçe 1856’da kullanılmaya başlandı.', dolmabahce],
  dolma: ['İstanbul · Dolmabahçe Sarayı', 'Millî Saraylar bu padişahı Dolmabahçe’de yaşayan hükümdarlar arasında gösterir.', dolmabahce],
  hamid: ['Dolmabahçe’den Yıldız Sarayı’na', 'II. Abdülhamid, Dolmabahçe’den Yıldız’a taşındı. Yıldız, saltanatının başlıca ikametgâhı ve yönetim merkeziydi.', yildiz],
  vahdeddin: ['Dolmabahçe ve Yıldız Sarayı', 'Vahdeddin’in saltanatında iki saray da kullanıldı.', 'https://www.millisaraylar.gov.tr/Kurumsal/HaberDetay/85/YILDIZ-SARAYI-KAPILARINI-HALKA-ACIYOR'],
};

// Names are drawn from TTK's biographies and Uluçay's published family index.
// The short lists are selected records, with accession-linked children shown separately.
const context = {
  1: ['founding', 'Osmanlı Beyliği’nin kurucusu.', 'Mal Hatun | Balâ Hatun', 'Alâeddin Ali Bey | Pazarlı Bey | Çoban Bey | Hamid Bey | Melik Bey | Savcı Bey | Fatma Hatun'],
  2: ['bursa', 'Bursa 1326’da, İznik 1331’de Osmanlı hâkimiyetine girdi.', 'Nilüfer Hatun | Asporça Hatun | Teodora Hatun | Eftandise Hatun', 'Süleyman Paşa | İbrahim Bey | Halil Bey | Kasım Bey | Fatma Hatun | Hatice Hatun'],
  3: ['earlyEdirne', 'Rumeli’de genişleme hızlandı. I. Murad 1389’da Kosova’da öldü.', 'Gülçiçek Hatun | Tamara Hatun | Paşa Melek Hatun', 'Yakub Çelebi | Savcı Bey | İbrahim Bey | Nefise Hatun'],
  4: ['bursa', '1402 Ankara Savaşı’nın ardından Fetret Devri başladı.', 'Devletşah Hatun | Devlet Hatun | Olivera Despina | Hafsa Hatun', 'Süleyman Çelebi | İsa Çelebi | Musa Çelebi | Mustafa Çelebi | Ertuğrul Çelebi | Kasım Çelebi | Yusuf Çelebi | Fatma Hatun | Hundi Hatun'],
  5: ['returnEdirne', 'Fetret Devri’nin ardından Osmanlı idaresini yeniden birleştirdi.', 'Emine Hatun | Kumru Hatun', 'Mustafa Çelebi | Ahmed | Yusuf | Mahmud | Selçuk Hatun | Hafsa Hatun | Ayşe Hatun | Sultan Hatun | İlaldı Hatun'],
  6: ['murad', 'Tahttan çekildikten sonra yeniden saltanata döndü. Varna ve II. Kosova savaşları bu dönemdedir.', 'Hatice Hatun | Hüma Hatun | Yeni Hatun | Mara Hatun', 'Alâeddin Ali | Ahmed | Orhan | Hasan | Erhondu Hatun | Fatma Hatun | Hatice Hatun | Şehzade Hatun'],
  7: ['fatih', '1453’te İstanbul’u fethetti. İki ayrı saltanat dönemi oldu.', 'Gülbahar Hatun | Gülşah Hatun | Sitti Hatun | Çiçek Hatun | Helen', 'Şehzade Mustafa | Cem Sultan | Gevherhan Hatun'],
  8: ['topkapi', 'Saltanatının başında Cem Sultan’la, sonunda oğulları arasındaki taht mücadelesiyle karşılaştı.', 'Ayşe Hatun | Bülbül Hatun | Ferahşad Hatun | Gülbahar Hatun | Gülruh Hatun | Hüsnüşah Hatun | Nigâr Hatun | Şirin Hatun', 'Şehzade Ahmed | Korkud | Şehinşah | Mahmud | Mehmed | Abdullah | Âlemşah | Aynışah Sultan | Gevhermülûk Sultan | Hatice Sultan | Selçuk Sultan | Hüma Sultan'],
  9: ['topkapi', '1516–1517 seferleriyle Memlük hâkimiyetindeki Suriye ve Mısır Osmanlı’ya geçti.', 'Hafsa Sultan', 'Beyhan Sultan | Fatma Sultan | Hafsa Sultan | Hatice Sultan | Şah Sultan | Hanım Hatun'],
  10: ['topkapi', 'Belgrad, Rodos ve Mohaç bu uzun saltanatın dönüm noktalarıydı.', 'Hürrem Sultan | Mahidevran Hatun | Gülfem Hatun', 'Şehzade Mustafa | Mehmed | Bayezid | Cihangir | Abdullah | Mahmud | Murad | Mihrimah Sultan | Raziye Sultan'],
  11: ['topkapi', 'Kıbrıs’ın fethi ve İnebahtı Deniz Savaşı bu dönemde gerçekleşti.', 'Nurbanu Sultan', 'Abdullah | Osman | Mustafa | Süleyman | Mehmed | Cihangir | İsmihan Sultan | Şah Sultan | Gevherhan Sultan | Fatma Sultan'],
  12: ['topkapi', 'Osmanlı–Safevî savaşı ve 1590 antlaşması döneminin önemli gelişmeleriydi.', 'Safiye Sultan | Şemsiruhsar Kadın', 'Selim | Bayezid | Mustafa | Osman | Cihangir | Ayşe Sultan | Fatma Sultan | Fahriye Sultan | Mihriban Sultan | Rukiye Sultan'],
  13: ['topkapi', '1596 Eğri ve Haçova seferine katıldı. Saltanatı Osmanlı–Habsburg savaşının bir bölümünü kapsadı.', 'Handan Sultan | Halime Sultan', 'Şehzade Mahmud | Selim | Cihangir'],
  14: ['topkapi', 'Sultanahmet Camii’nin inşası onun saltanatında tamamlandı.', 'Mahfiruz Hatun | Mahpeyker Kösem Sultan', 'Bayezid | Süleyman | Kasım | Mehmed | Hasan | Selim | Ayşe Sultan | Fatma Sultan | Atike Sultan | Hanzade Sultan | Gevherhan Sultan'],
  15: ['topkapi', '1617 ve 1622’de iki kez tahta çıktı.', '', ''],
  16: ['topkapi', '1621 Hotin seferinin ardından 1622’de tahttan indirildi.', 'Akile Hanım | Ayşe Kadın | Meylişah Hatun | Kalender Sultan', 'Şehzade Ömer | Şehzade Mustafa | Zeynep Sultan'],
  17: ['topkapi', '1638’de Bağdat’ı aldı. 1639 Kasr-ı Şirin Antlaşması saltanatının sonuna rastlar.', 'Ayşe Sultan', 'Şehzade Ahmed | Şehzade Süleyman | Şehzade Mehmed | Şehzade Alâeddin | Şehzade Mahmud | Kaya İsmihan Sultan | Rukiye Sultan | Hafize Sultan | Gevherhan Sultan | Ayşe Sultan | Fatma Sultan | Safiye Sultan | Hanzâde Sultan | Esmahan Sultan', 'https://islamansiklopedisi.org.tr/murad-iv'],
  18: ['topkapi', 'Girit seferi 1645’te onun saltanatında başladı.', 'Turhan Sultan | Saliha Dilaşub Sultan | Hatice Muazzez Sultan | Ayşe Sultan | Mahienver Sultan | Şivekâr Sultan | Hümaşah Sultan', 'Orhan | Bayezid | Cihangir | Selim | Murad | Fatma Sultan | Gevherhan Sultan | Beyhan Sultan | Atike Sultan | Ayşe Sultan | Ümmü Gülsüm Sultan'],
  19: ['twoPalaces', 'Köprülüler dönemi, 1683 Viyana kuşatması ve ardından başlayan savaşlar saltanatına rastlar.', 'Gülnuş Sultan | Gülnar Kadın | Afife Kadın', 'Şehzade Bayezid | Hatice Sultan | Fatma Sultan | Ümmü Gülsüm Sultan | Safiye Sultan'],
  20: ['topkapi', 'Saltanatı, Osmanlı ile Kutsal İttifak arasındaki savaşlar sırasında geçti.', 'Hatice Kadın | Behzad Kadın | İvaz Kadın | Süğlün Kadın | Şehsuvar Kadın | Zeynep Kadın', ''],
  21: ['twoPalaces', '1691’de tahta çıktı ve Kutsal İttifak’la süren savaş döneminde hüküm sürdü.', 'Rabia Sultan', 'İbrahim | Selim | Asiye Sultan | Atike Sultan | Hatice Sultan'],
  22: ['twoPalaces', '1699 Karlofça Antlaşması saltanatında imzalandı. 1703 Edirne Vakası ile tahttan indirildi.', 'Âlicenab Kadın | Afife Kadın | Hümaşah Kadın | Saliha Sultan | Şehsuvar Sultan | Hatice Kadın | Hanife Hatun | Bahtiyar Kadın | İvaz Kadın | Şahin Fatma Hatun', 'Ahmed | Hüseyin | Selim | Mehmed | Murad | Hasan | Süleyman | Osman | Ayşe Sultan | Emine Sultan | Safiye Sultan | Emetullah Sultan | Zeynep Sultan | Fatma Sultan | Rukiye Sultan | Rukiye İsmihan Sultan | Hatice Sultan | Ümmügülsüm Sultan | Esma Sultan'],
  23: ['twoPalaces', 'Pasarofça Antlaşması’nı izleyen Lâle Devri, 1730’da Patrona Halil ayaklanmasıyla sona erdi.', 'Emetullah Kadın | Ayşe Kadın | Emine Kadın | Fatma Kadın | Gülsen Kadın | Hatice Kadın | Hürrem Kadın | Meyli Kadın | Mihrişah Sultan | Nazife Kadın | Nejat Kadın | Rukiye Kadın | Sadık Kadın | Ümmügülsüm Kadın | Zeynep Kadın | Hanife Kadın | Rabia Şermi Kadın | Şayeste Hanım | Hatem Kadın | Hüsnüşah Kadın | Şahin Kadın', 'Süleyman | Bayezid | Mehmed (1705) | Mehmed (1712) | Mehmed (1717) | İbrahim | Numan | Selim (1706) | Selim (1715) | Ali | İsa | Murad (1707) | Murad (1708) | Seyfeddin | Abdülmecid | Abdülmelik | Abdullah | Hasan | Fatma Sultan | Ümmügülsüm Sultan | Ümmügülsüm Sultan (†1729) | Ümmügülsüm Sultan (1730–1742) | Zeynep Sultan (1708) | Zeynep Sultan (1710) | Zeynep Asıma Sultan | Ayşe Sultan | Saliha Sultan | Esma Sultan | Atike Sultan | Hatice Sultan (1707–1708) | Hatice Sultan (1710, bebek / infant) | Hatice Sultan (†1738) | Zübeyde Sultan | Emine Sultan (†1720) | Emine Sultan (†1732) | Naile Sultan | Nazife Sultan | Rabia Sultan (1719) | Rabia Sultan (1727) | Reyhan Sultan | Rukiye Sultan (1707) | Rukiye Sultan (1713) | Rukiye Sultan (†1720) | Sabiha Sultan | Beyhan Sultan | Ferdane Sultan | Ümmüseleme Sultan (†1719) | Ümmüseleme Sultan (1724–1732) | Ümmühabibe Sultan | Emetullah Sultan (1719) | Emetullah Sultan (1723) | Âkile Sultan'],
  24: ['topkapi', '1739 Belgrad Antlaşması bu dönemde imzalandı.', 'Âlicenab Kadın | Verdinaz Kadın | Rami Kadın | Meyyase Hanım | Fehmi Hanım | Sırrı Hanım | Habbabe Hanım | Vuslat Kadın | Fehime Kadın | Hatem Kadın', ''],
  25: ['topkapi', 'Kısa saltanatında Nuruosmaniye Camii ibadete açıldı.', 'Zevki Kadın | Ferhunde Emine Kadın', ''],
  26: ['topkapi', '1768’de başlayan Osmanlı–Rus savaşı saltanatının son yıllarını belirledi.', 'Adilşah Kadın | Aynülhayat Kadın | Mihrişah Kadın | Mihrişah Vâlide Sultan | Rif‘at Kadın', 'Şehzade Mehmed | Hibetullah Sultan | Mihrimah Sultan | Mihrişah Sultan | Şah Sultan | Beyhan Sultan | Hatice Sultan | Fatma Sultan | Şerife Havvâ Sultan'],
  27: ['topkapi', '1774 Küçük Kaynarca Antlaşması saltanatının ilk yılında imzalandı.', 'Ayşe Sineperver Kadın | Binnaz Kadın | Dilpezir Kadın | Hümaşah Kadın | Mehtabe Kadın | Mislinayab Kadın | Muteber Kadın | Nakşidil Sultan | Nevres Kadın | Şebsefa Kadın | Ruhşah Hatice Kadın | Nükhetsezâ Hanım | Mihriban Kadın', 'Murad | Nusret | Mehmed | Ahmed | Abdülaziz | Süleyman | Şehzade Abdullah | Şehzade Abdürrahim | Şehzade Selim (1779) | Ayşe Dürrüşehvar Hanım | Hatice Sultan (1776) | Hatice Sultan | Esma Sultan | Aynışah Sultan | Rabia Sultan (1780) | Rabia Sultan (1781–1782) | Melekşah Sultan | Fatma Sultan | Alemşah Sultan | Saliha Sultan | Hibetullah Sultan | Emine Sultan | Ayşe Sultan (1777) | Zekiye Sultan'],
  28: ['topkapi', 'Nizâm-ı Cedîd reformlarını başlattı. 1807’de tahttan indirildi.', 'Afitab Kadın | Aynısefa Kadın | Demboş Kadın | Goncanigâr Kadın | Hüsnümah Kadın | Nuruşems Kadın | Tab‘ısefa Kadın | Zibifer Kadın | Mahbube Kadın | Safizar Kadın | Refet Kadın | Meryem Hanım', ''],
  29: ['topkapi', '1807’de III. Selim’in ardından tahta çıktı ve 1808’de tahttan indirildi.', 'Seyyare Kadın | Dilpezir Kadın | Şevkinur Kadın', 'Emine Sultan'],
  30: ['mahmud', '1826’da Yeniçeri Ocağı kaldırıldı. Ordu ve devlet teşkilatında kapsamlı değişiklikler yapıldı.', 'Aşubcan Kadın | Bezmiâlem Sultan | Hoşyar Kadın | Nevfidan Kadın | Nuritab Kadın | Pertevniyal Sultan | Piruzufelek Kadın | Zernigâr Kadın | Hüsnümelek Hanım | Zeynifelek Hanım | Tiryal Hanım | Lebriz Hanım', 'Ahmed | Bayezid | Abdülhamid | Süleyman | Mehmed | Murad | Nizameddin | Abdullah | Osman | Adile Sultan | Atiye Sultan | Saliha Sultan | Mihrimah Sultan | Fatma Sultan | Hayriye Sultan | Münire Sultan | Cemile Sultan | Hatice Sultan | Şah Sultan (1812) | Şah Sultan (1814) | Zeynep Sultan | Emine Sultan (1813) | Emine Sultan (1815)'],
  31: ['abdulmecid', '1839 Tanzimat Fermanı ve 1856 Islahat Fermanı bu dönemde ilan edildi.', 'Servetseza Kadın | Tirimüjgan Kadın | Şevkefza Kadın | Düzdidil Kadın | Perestu Kadın | Gülcemal Kadın | Mahitab Kadın | Bezmara Kadın | Verdicenan Kadın | Nalandil Hanım | Ceylanyar Hanım | Serfiraz Hanım | Nergizev Hanım | Gülistu Hanım | Navekmisal Hanım | Nesrin Hanım | Şayeste Hanım | Nükhetseza Hanım | Hoşyâr Kadın', 'Mehmed Burhaneddin | Ahmed Kemaleddin | Süleyman Selim | Fatma Sultan | Mevhibe Sultan | Refia Sultan | Cemile Sultan | Münire Sultan | Seniha Sultan | Mediha Sultan | Naile Sultan | Behice Sultan'],
  32: ['dolma', '1867’de Avrupa’ya resmî gezi yaptı. 1876’da tahttan indirildi.', 'Dürrünev Kadın | Hayranıdil Kadın | Edadil Kadın | Nesrin Kadın | Gevheri Kadın', 'Yusuf İzzeddin | Abdülmecid Efendi (son halife) | Seyfeddin | Saliha Sultan | Nazime Sultan | Esma Sultan | Emine Sultan | Fatma Sultan'],
  33: ['dolma', '1876’da 93 gün hüküm sürdü. Daha sonra Çırağan’da yaşadı.', 'Mevhibe Kadın | Reftarıdil Kadın | Şayan Kadın | Meyliservet Kadın | Resan Hanım | Filizten Hanım | Gevherriz Hanım | Nevdürr Hanım | Remzşinas Hanım', 'Mehmed Selahaddin | Hatice Sultan | Fehime Sultan | Fatma Sultan | Aliye Sultan'],
  34: ['hamid', '1876’da Kanûn-ı Esâsî ilan edildi. 1908’de Meşrutiyet yeniden yürürlüğe girdi.', 'Nazikeda Kadın | Bedrifelek Kadın | Nurefsun Kadın | Bidar Kadın | Dilpesend Kadın | Mezide Kadın | Emsalinur Kadın | Müşfika Kadın | Sazkâr Hanım | Peyveste Hanım | Fatma Pesend Hanım | Behice Hanım | Saliha Naciye Hanım', 'Mehmed Selim | Mehmed Abdülkadir | Ahmed Nuri | Mehmed Burhaneddin | Abdürrahim Hayri | Ahmed Nureddin | Mehmed Bedreddin | Mehmed Abid | Ulviye Sultan | Zekiye Sultan | Naime Sultan | Naile Sultan | Şadiye Sultan | Ayşe Sultan | Refia Sultan | Hatice Sultan | Samiye Sultan', 'https://isamveri.org/pdfdrg/D00001/1981_C24/1981_c24_ATALARM.pdf'],
  35: ['dolma', 'Balkan Savaşları ve I. Dünya Savaşı bu saltanata rastladı.', 'Kamures Kadın | Mihrengiz Kadın | Dürrüaden Kadın | Nazperver Kadın | Dilfirib Kadın', 'Mehmed Ziyaeddin | Mahmud Necmeddin | Ömer Hilmi', 'https://archives.saltresearch.org/handle/123456789/111974'],
  36: ['vahdeddin', 'Son Osmanlı padişahı. Saltanat 1 Kasım 1922’de kaldırıldı.', 'Nazikeda Kadın | İnşirah Kadın | Müveddet Kadın | Nevare Kadın | Nevzad Hanım', 'Mehmed Ertuğrul | Fenire Sultan | Ulviye Sultan | Sabiha Sultan'],
};

const names = value => value ? value.split(' | ') : [];

export function contextFor(id) {
  const [seatKey, summary, partners, otherChildren, additionalSource] = context[id];
  const [seat, seatNote, seatSource] = seats[seatKey];
  return {
    summary, partners: names(partners), otherChildren: names(otherChildren),
    seat, seatNote, seatSource, additionalSource,
  };
}
