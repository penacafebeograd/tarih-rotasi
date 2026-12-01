const mughalHistory = 'https://islamansiklopedisi.org.tr/baburluler';
const earlyMughals = 'https://www.metmuseum.org/essays/the-art-of-the-mughals-before-1600';
const mughalChronology = 'https://www.archnet.org/collections/2349';
const safavidHistory = 'https://islamansiklopedisi.org.tr/safeviler';
const safavidIranica = 'https://www.iranicaonline.org/articles/safavids/';
const seljukHistory = 'https://islamansiklopedisi.org.tr/selcuklular';
const timuridHistory = 'https://islamansiklopedisi.org.tr/timurlular';
const timuridGenealogy = 'https://uodiyala.edu.iq/uploads/PDF%20ELIBRARY%20UODIYALA/EL45/A%20History%20of%20Inner%20Asia%20%282000%20ebook%29.pdf';

function timuridPerson(id, parentId, name, reign, tr, en) {
  return {id, parentId, name, reign, life: {tr, en}, sources: [timuridHistory, timuridGenealogy]};
}

function seljukPerson(id, parentId, name, reign, tr, en, source = seljukHistory) {
  return {id, parentId, name, reign, life: {tr, en}, sources: [source]};
}

const mapDynasties = {
  'Ottoman Empire': 'ottoman',
  'Seljuk Dynasty': 'seljuk',
  'Great Seljuk Empire': 'seljuk',
  'Timurid Empire': 'timurid',
  'Safavid Dynasty': 'safavid',
  'Mughal Empire': 'mughal',
  'Ming Dynasty': 'ming',
  'House of Habsburg': 'habsburg',
  'Habsburg Monarchy': 'habsburg',
  '(Habsburg Monarchy)': 'habsburg',
};

export const dynastyForPolity = name => Object.hasOwn(mapDynasties, name) ? mapDynasties[name] : undefined;

export const worldDynasties = [{
  id: 'mughal',
  name: {tr: 'Bâbürlüler', en: 'Mughal dynasty'},
  span: '1526–1858',
  mapYear: 1600,
  rootId: 'babur',
  overview: {
    tr: 'Timurlu hükümdarı Bâbür, Kâbil’i üs edindikten sonra 1526’da Panipat’ta Delhi Sultanı İbrahim Lûdî’yi yendi. Hümâyun’un sürgün yıllarında hâkimiyet kesintiye uğradı. Ekber’in eyalet, askerî hizmet ve gelir düzenlemeleri, Racpût hanedanlarıyla kurduğu ittifaklarla birlikte yeni imparatorluğun temellerini güçlendirdi. Sarayın resim, mimarlık ve yazma eser atölyeleri farklı bölgelerin sanat geleneklerini bir araya getirdi. On sekizinci yüzyılda bölgesel güçlerin ve Doğu Hindistan Şirketi’nin etkisi arttı. Son hükümdar II. Bahadır Şah’ın sürgün edilmesiyle hanedan yönetimi sona erdi.',
    en: 'Babur, a Timurid ruler based in Kabul, defeated Delhi Sultan Ibrahim Lodi at Panipat in 1526. Mughal control was interrupted during Humayun’s exile. Akbar consolidated the empire through provincial, military and revenue administration, as well as alliances with Rajput houses. Court workshops brought together artistic traditions in painting, architecture and manuscript production. Regional powers and the East India Company gained influence in the eighteenth century. Dynastic rule ended with the exile of the last emperor, Bahadur Shah II.',
  },
  succession: {
    tr: 'Hanedanda veraset en büyük oğula otomatik olarak geçmiyordu. Şehzadelerin eyaletlerde topladığı askerî ve siyasi destek, taht mücadelelerinde belirleyici olabiliyordu. 1657’de Şah Cihan hastalanınca oğulları arasında savaş çıktı. Evrengzîb rakiplerini yenip 1658’de iktidarı aldı ve babasını Agra Kalesi’nde gözetim altında tuttu.',
    en: 'Succession did not automatically pass to the eldest son. Princes built military and political support in the provinces, which mattered when rivals contested the throne. Shah Jahan’s illness in 1657 triggered a war among his sons. Aurangzeb defeated his rivals, assumed power in 1658 and kept his father under guard in Agra Fort.',
  },
  sources: [mughalHistory, earlyMughals, mughalChronology],
  people: [
    {
      id: 'babur', name: 'Bâbür / Babur', reign: '1526–1530',
      life: {
        tr: 'Ömer Şeyh Mirza’nın oğlu Bâbür, genç yaşta Fergana’da hüküm sürmeye başladı. Orta Asya’daki mücadelelerin ardından 1504’te Kâbil’i ele geçirdi. Panipat zaferi ona Delhi ve Agra yolunu açtı. Seferlerini ve gözlemlerini Çağatay Türkçesiyle kaleme aldığı Bâbürnâme’de anlattı. 1530’da Agra’da öldü ve ardından yerine oğlu Hümâyun geçti.',
        en: 'Babur, son of Umar Shaykh Mirza, began ruling Ferghana at a young age. After struggles in Central Asia he took Kabul in 1504. His victory at Panipat opened the way to Delhi and Agra. He recorded his campaigns and observations in the Chagatai Turkic Baburnama. He died at Agra in 1530 and was succeeded by his son Humayun.',
      },
      sources: [mughalHistory, earlyMughals],
    },
    {
      id: 'humayun', parentId: 'babur', name: 'Hümâyun / Humayun', reign: '1530–1540, 1555–1556',
      life: {
        tr: 'Bâbür’ün oğlu Hümâyun, babasının ölümünden sonra tahta çıktı. Şîr Şah Sûrî karşısındaki yenilgiler üzerine Hindistan’daki iktidarını kaybetti ve Safevî Şahı Tahmasb’ın desteğine başvurdu. Kâbil’i geri aldıktan sonra 1555’te Delhi’ye döndü. Ertesi yıl bir merdivenden düşerek öldü. Hâmide Bânû Begüm’den doğan oğlu Ekber onun ardından tahta çıktı.',
        en: 'Humayun succeeded his father Babur. Defeats by Sher Shah Suri cost him power in India, and he sought the support of the Safavid shah Tahmasp. After retaking Kabul, he returned to Delhi in 1555. He died after falling down a staircase the following year. Akbar, his son by Hamida Banu Begum, succeeded him.',
      },
      sources: [mughalHistory, earlyMughals],
    },
    {
      id: 'akbar', parentId: 'humayun', name: 'Ekber Şah / Akbar', reign: '1556–1605',
      life: {
        tr: 'Hümâyun ile Hâmide Bânû Begüm’ün oğlu Ekber çocuk yaşta hükümdar oldu. İlk yıllarda Bayram Han devlet yönetiminde etkiliydi. Ekber eyalet yönetimini, gelir tahsilatını ve devlet hizmetindeki rütbe sistemini yeniden düzenledi. Racpût aileleriyle kurduğu ittifaklar imparatorluğun genişlemesinde rol oynadı. 1605’te öldüğünde yerine oğlu Selim, Cihangir unvanıyla geçti.',
        en: 'Akbar, the son of Humayun and Hamida Banu Begum, took the throne as a child. Bairam Khan held considerable power in the early years. Akbar reorganized provincial government, taxation and the ranking of imperial officers. Alliances with Rajput houses helped the empire expand. When he died in 1605, his son Salim succeeded him under the title Jahangir.',
      },
      sources: [mughalHistory, earlyMughals, mughalChronology],
    },
    {
      id: 'jahangir', parentId: 'akbar', name: 'Cihangir / Jahangir', reign: '1605–1627',
      life: {
        tr: 'Ekber ile Meryemüzzamânî’nin oğlu Selim, Cihangir unvanıyla hüküm sürdü. Oğlu Hüsrev saltanatının başında ayaklandı. 1611’de evlendiği Nurcihan Begüm saray siyasetinde etkili oldu. Cihangir hatıratında seferlerin yanı sıra bitkiler, hayvanlar ve resim hakkında gözlemler kaydetti. 1627’de öldü. Ardından yaşanan mücadeleyi oğlu Şah Cihan kazandı.',
        en: 'Salim, the son of Akbar and Mariam-uz-Zamani, ruled as Jahangir. His son Khusrau rebelled early in his reign. Nur Jahan, whom he married in 1611, became influential in court politics. His memoirs record observations on plants, animals and painting alongside political and military events. He died in 1627. His son Shah Jahan won the ensuing contest.',
      },
      sources: ['https://islamansiklopedisi.org.tr/cihangir', mughalHistory],
    },
    {
      id: 'shah-jahan', parentId: 'jahangir', name: 'Şah Cihan / Shah Jahan', reign: '1628–1658',
      life: {
        tr: 'Cihangir’in oğlu Hürrem, babasının ölümünü izleyen taht mücadelesinden Şah Cihan unvanıyla çıktı. 1631’de ölen eşi Mümtaz Mahal için Agra’da Taç Mahal’i yaptırdı. Delhi’de kurduğu yeni başkent Şahcihanâbâd’da Kızıl Kale saray ve yönetim merkezi oldu. Hastalığının ardından başlayan veraset savaşını oğlu Evrengzîb kazandı. Şah Cihan 1666’da Agra Kalesi’nde öldü.',
        en: 'Jahangir’s son Khurram emerged from the struggle after his father’s death and ruled as Shah Jahan. He built the Taj Mahal in Agra for his wife Mumtaz Mahal, who died in 1631. The Red Fort became the palace and administrative center of his new capital, Shahjahanabad. His son Aurangzeb won the succession war that followed his illness. Shah Jahan died in Agra Fort in 1666.',
      },
      sources: [mughalHistory, mughalChronology],
    },
    {
      id: 'dara', parentId: 'shah-jahan', name: 'Dârâ Şükûh / Dara Shikoh', reign: '1615–1659',
      life: {
        tr: 'Şah Cihan ile Mümtaz Mahal’in oğlu Dârâ, babasının gözdesi ve taht adaylarından biriydi. Hint düşüncesiyle İslâm tasavvufu arasındaki benzerlikleri araştırdı ve Upanişadların Farsçaya çevrilmesine öncülük etti. Veraset savaşında kardeşi Evrengzîb’e yenildi. Yakalandıktan sonra 1659’da öldürüldü.',
        en: 'Dara, a son of Shah Jahan and Mumtaz Mahal, was his father’s favored contender for the throne. He explored parallels between Indian thought and Islamic mysticism and led a Persian translation of the Upanishads. His brother Aurangzeb defeated him in the succession war. Dara was captured and executed in 1659.',
      },
      sources: [mughalHistory, 'https://islamansiklopedisi.org.tr/dara-sukuh'],
    },
    {
      id: 'aurangzeb', parentId: 'shah-jahan', name: 'Evrengzîb / Aurangzeb', reign: '1658–1707',
      life: {
        tr: 'Şah Cihan ile Mümtaz Mahal’in oğlu Evrengzîb, kardeşlerini yenerek Âlemgîr unvanıyla hüküm sürdü. Bîcâpûr ve Golkonda’nın alınması imparatorluğu Dekken’de genişletti. Marathalarla uzun savaşlar askerî ve mali kaynaklar üzerinde baskı yarattı. 1707’de ölünce oğulları arasında yeni bir taht mücadelesi başladı.',
        en: 'Aurangzeb, son of Shah Jahan and Mumtaz Mahal, defeated his brothers and ruled under the title Alamgir. The annexation of Bijapur and Golconda expanded the empire in the Deccan. Prolonged wars with the Marathas strained its military and finances. His death in 1707 prompted a new contest among his sons.',
      },
      sources: [mughalHistory, 'https://islamansiklopedisi.org.tr/evrengzib'],
    },
  ],
}, {
  id: 'safavid',
  name: {tr: 'Safevîler', en: 'Safavid dynasty'},
  span: '1501–1736',
  mapYear: 1600,
  rootId: 'ismail-i',
  overview: {
    tr: 'Erdebil merkezli Safeviyye tarikatından doğan hanedan, Kızılbaş oymaklarının desteğiyle 1501’de Tebriz’de iktidar kurdu. Şah İsmâil On İki İmam Şiîliğini devletin mezhebi olarak ilan etti. Osmanlılar, Özbekler ve Bâbürlülerle savaş, diplomasi ve ticaret ilişkileri sınırları ve şehirlerin gelişimini etkiledi. I. Abbas döneminde İsfahan başkent oldu. Saray, çarşı ve ibadet mekânları Nakş-ı Cihan çevresinde toplandı. 1722’de İsfahan’ın düşmesi Safevî iktidarını sarstı. Nâdir 1736’da şah ilan edilince hanedan yönetimi sona erdi.',
    en: 'The dynasty grew out of the Ardabil-based Safavid order and took power at Tabriz in 1501 with the support of Qizilbash tribes. Shah Ismail proclaimed Twelver Shiism the state religion. War, diplomacy and trade with the Ottomans, Uzbeks and Mughals shaped frontiers and cities. Under Abbas I, Isfahan became the capital, with royal, commercial and religious buildings grouped around Naqsh-e Jahan. The fall of Isfahan in 1722 shattered Safavid power. Dynastic rule ended when Nader was proclaimed shah in 1736.',
  },
  succession: {
    tr: 'I. Tahmasb 1576’da öldüğünde saray ve Kızılbaş ileri gelenleri farklı adayları destekledi. II. İsmâil’in kısa saltanatını kardeşi Muhammed Hudâbende izledi. Hudâbende’nin oğlu Abbas, Horasan’daki destekçileriyle 1587’de iktidarı aldı. Abbas’tan sonra tahta oğlu değil torunu Safî çıktı.',
    en: 'After Tahmasp I died in 1576, court figures and Qizilbash leaders backed rival candidates. Ismail II’s brief rule was followed by his brother Mohammad Khodabanda. Khodabanda’s son Abbas took power in 1587 with backing from Khorasan. Abbas was succeeded by his grandson Safi.',
  },
  sources: [safavidHistory, safavidIranica],
  people: [
    {
      id: 'ismail-i', name: 'I. İsmâil / Ismail I', reign: '1501–1524',
      life: {
        tr: 'Şeyh Haydar ile Âlemşah Halime Begüm’ün oğlu İsmâil, babasının ölümünden sonra ailesinin tarikat mirasını devraldı. 1501’de Akkoyunlu Elvend’i yenip Tebriz’de şah oldu. 1514’te Osmanlı ordusuna Çaldıran’da yenildi. Hatâyî mahlasıyla şiir yazdı. 1524’te öldüğünde oğlu Tahmasb çocuk yaşta tahta çıktı.',
        en: 'Ismail, son of Shaykh Haydar and Alamshah Halima Begum, inherited his family’s religious following after his father’s death. In 1501 he defeated the Aq Qoyunlu ruler Alvand and took the throne at Tabriz. He lost to the Ottomans at Chaldiran in 1514 and wrote poetry under the name Khatai. When he died in 1524, his young son Tahmasp succeeded him.',
      },
      sources: ['https://islamansiklopedisi.org.tr/sah-ismail', safavidIranica],
    },
    {
      id: 'tahmasp-i', parentId: 'ismail-i', name: 'I. Tahmasb / Tahmasp I', reign: '1524–1576',
      life: {
        tr: 'İsmâil’in oğlu Tahmasb çocuk yaşta tahta çıktı. Saltanatının başında Kızılbaş emirleri arasında rekabet yaşandı. Sürgündeki Bâbürlü hükümdarı Hümâyun’a destek verdi. Osmanlı seferlerinin ardından 1555 Amasya Antlaşması imzalandı. Başkenti Kazvin’e taşıyan Tahmasb’ın 1576’daki ölümü bir veraset mücadelesi başlattı.',
        en: 'Tahmasp, Ismail’s son, inherited the throne as a child. Rival Qizilbash commanders competed for power during his early reign. He supported the exiled Mughal ruler Humayun. Ottoman campaigns ended with the Peace of Amasya in 1555. Tahmasp moved the capital to Qazvin, and his death in 1576 set off a succession dispute.',
      },
      sources: ['https://islamansiklopedisi.org.tr/tahmasb', safavidIranica],
    },
    {
      id: 'ismail-ii', parentId: 'tahmasp-i', name: 'II. İsmâil / Ismail II', reign: '1576–1577',
      life: {
        tr: 'Tahmasb’ın oğlu İsmâil şehzadeliğinde Osmanlı sınırında görev yaptı ve uzun süre kalede hapsedildi. Babasının ölümünün ardından destekçileri onu tahta çıkardı. Kısa saltanatında bir dizi hanedan üyesini öldürttü. 1577’de ölünce kardeşi Muhammed Hudâbende tahta geçti.',
        en: 'Tahmasp’s son Ismail served on the Ottoman frontier as a prince and spent years confined in a fortress. His supporters secured the throne for him after his father died. During his brief reign he ordered the deaths of several members of the royal family. He died in 1577 and was succeeded by his brother Mohammad Khodabanda.',
      },
      sources: [safavidHistory, safavidIranica],
    },
    {
      id: 'khodabanda', parentId: 'tahmasp-i', name: 'Muhammed Hudâbende / Mohammad Khodabanda', reign: '1578–1587',
      life: {
        tr: 'Tahmasb’ın oğlu Muhammed, kardeşi II. İsmâil’in ölümünden sonra şah oldu. Eşi Hayrünnisâ Begüm sarayda etkiliydi ve 1579’da öldürüldü. Kızılbaş gruplarının mücadelesi ve Osmanlı ilerleyişi döneminde merkezî iktidar zayıfladı. Oğlu Abbas 1587’de tahta çıktı.',
        en: 'Mohammad, son of Tahmasp, became shah after his brother Ismail II died. His wife Khayr al-Nisa Begum exercised influence at court and was killed in 1579. Rivalry among Qizilbash factions and Ottoman advances weakened central authority. His son Abbas took the throne in 1587.',
      },
      sources: [safavidHistory, safavidIranica],
    },
    {
      id: 'abbas-i', parentId: 'khodabanda', name: 'I. Abbas / Abbas I', reign: '1587–1629',
      life: {
        tr: 'Muhammed Hudâbende ile Hayrünnisâ Begüm’ün oğlu Abbas, Horasan’daki destekçilerinin yardımıyla tahta çıktı. Saraya bağlı birliklerin ağırlığını artırdı, Özbeklerle ve Osmanlılarla savaşlarda kaybedilmiş toprakların bir bölümünü geri aldı. İsfahan’ın imarı ile ipek ticaretine yönelik düzenlemeler saltanatının önemli parçalarıydı. 1629’da öldü ve torunu Safî tahta çıktı.',
        en: 'Abbas, the son of Mohammad Khodabanda and Khayr al-Nisa Begum, took the throne with support from Khorasan. He strengthened royal troops and recovered some lost territories in wars against the Uzbeks and Ottomans. The rebuilding of Isfahan and measures affecting the silk trade were central to his reign. He died in 1629 and was succeeded by his grandson Safi.',
      },
      sources: [safavidHistory, safavidIranica],
    },
    {
      id: 'safi-mirza', parentId: 'abbas-i', name: 'Safî Mirza / Safi Mirza', reign: '1587–1615',
      life: {
        tr: 'Muhammed Bâkır adıyla da bilinen Safî Mirza, I. Abbas’ın oğluydu. Tahta çıkmadan 1615’te babasının emriyle öldürüldü. Oğlu Sâm Mirza daha sonra I. Safî adıyla şah oldu.',
        en: 'Safi Mirza, also known as Mohammad Baqir, was a son of Abbas I. He was killed on his father’s orders in 1615 before coming to the throne. His son Sam Mirza later ruled as Safi I.',
      },
      sources: [safavidHistory, safavidIranica],
    },
    {
      id: 'safi-i', parentId: 'safi-mirza', name: 'I. Safî / Safi I', reign: '1629–1642',
      life: {
        tr: 'Safî Mirza’nın oğlu Sâm Mirza, dedesi I. Abbas’ın ölümünden sonra I. Safî adıyla hüküm sürdü. IV. Murad 1638’de Bağdat’ı aldı. Ertesi yıl imzalanan Kasr-ı Şirin Antlaşması Osmanlılarla süren savaşı bitirdi. Safî 1642’de öldü ve oğlu II. Abbas tahta çıktı.',
        en: 'Sam Mirza, son of Safi Mirza, took the throne as Safi I after the death of his grandfather Abbas I. Ottoman Sultan Murad IV captured Baghdad in 1638. The Treaty of Zuhab ended the war the following year. Safi died in 1642 and was succeeded by his son Abbas II.',
      },
      sources: [safavidHistory, safavidIranica],
    },
  ],
}, {
  id: 'seljuk',
  name: {tr: 'Selçuklular', en: 'Seljuk dynasty'},
  span: '11.–14. yy / 11th–14th c.',
  mapYear: 1071,
  rootId: 'seljuk-beg',
  overview: {
    tr: 'Oğuzların Kınık boyuna mensup Selçuk Bey’in ailesi, Cend çevresindeki göç ve ittifaklardan sonra Horasan’da güç kazandı. Tuğrul ve Çağrı’nın Gaznelilere karşı 1040 Dandanakan zaferi Büyük Selçuklu iktidarını kurdu. Bağdat’taki Abbâsî halifeliğiyle ilişkiler sultanların meşruiyetini besledi. İran bürokrasisi, askerî hizmet karşılığında gelir tahsisi ve Nizâmiye medreseleri devlet hayatını biçimlendirdi. Anadolu’da Kutalmışoğlu Süleyman Şah’ın kurduğu kol, İznik ve ardından Konya merkezli ayrı bir siyasi çizgi izledi. Bu kolun ticaret ağları ve kervansarayları Anadolu şehirlerini birbirine bağladı. 1243 Kösedağ yenilgisinden sonra Moğol baskısı ve veraset mücadeleleri merkezî otoriteyi aşındırdı.',
    en: 'The family of Seljuk, from the Qiniq branch of the Oghuz, gained power in Khorasan after migrations and alliances around Jand. Tughril and Chaghri established Great Seljuk rule with their victory over the Ghaznavids at Dandanqan in 1040. Relations with the Abbasid caliph in Baghdad strengthened the sultans’ legitimacy. Persian administrative practice, the assignment of revenues in return for military service and the Nizamiyya colleges shaped the state. In Anatolia, Sulayman son of Qutalmish founded a separate branch centered first on Nicaea and later Konya. Its trading networks and caravanserais linked Anatolian towns. After the defeat at Köse Dağ in 1243, Mongol pressure and succession conflicts weakened central authority.',
  },
  succession: {
    tr: 'Hanedanın birden fazla kolu aynı anda hüküm sürebiliyordu. Tuğrul Bey’in ölümü üzerine yeğeni Alp Arslan ile kuzeni Kutalmış Büyük Selçuklu tahtı için karşılaştı. Kutalmış yenildi. Oğlu Süleyman Şah daha sonra Anadolu kolunu kurdu. I. Melikşah’ın 1092’deki ölümü de oğulları ve onları destekleyen saray çevreleri arasında yeni bir mücadeleye yol açtı.',
    en: 'Several branches of the dynasty could rule at the same time. When Tughril died, his nephew Alp Arslan and his cousin Qutalmish contested the Great Seljuk throne. Qutalmish lost, but his son Sulayman later founded the Anatolian branch. Malik-Shah I’s death in 1092 also prompted a struggle among his sons and their supporters at court.',
  },
  sources: [seljukHistory, 'https://islamansiklopedisi.org.tr/suleyman-sah-i'],
  people: [
    seljukPerson('seljuk-beg', null, 'Selçuk Bey / Seljuk', '† 11. yy başı / early 11th c.',
      'Dukak’ın oğlu Selçuk, Oğuz çevresinden Cend’e giderek bir güç odağı kurdu. İslâm’ı benimsedi ve ailesinin Sâmânîlerle kurduğu ilişkiler nüfuzunu artırdı. Oğulları Mîkâil ile Arslan Yabgu’nun soyundan Büyük Selçuklu ve Anadolu Selçuklu kolları çıktı.',
      'Seljuk, son of Duqaq, moved from the Oghuz lands to Jand and built a following there. He adopted Islam, and relations with the Samanids extended the family’s influence. The lines of his sons Mikail and Arslan Yabghu produced the Great Seljuk and Anatolian branches.',
      'https://islamansiklopedisi.org.tr/selcuk-bey'),
    seljukPerson('mikail', 'seljuk-beg', 'Mîkâil / Mikail', '10.–11. yy / 10th–11th c.',
      'Selçuk Bey’in oğlu Mîkâil bir çatışmada öldü. Oğulları Tuğrul ve Çağrı, dedelerinin çevresinde yetişti ve daha sonra Horasan’daki Selçuklu hâkimiyetini kurdu.',
      'Mikail, a son of Seljuk, died in fighting. His sons Tughril and Chaghri grew up in their grandfather’s household and later established Seljuk power in Khorasan.'),
    seljukPerson('arslan-yabghu', 'seljuk-beg', 'Arslan Yabgu / Arslan Yabghu', '† 1032',
      'Selçuk Bey’in İsrâil adıyla da anılan oğlu Arslan, ailenin Sâmânîlerle ilişkilerinde rol oynadı. Gazneli Mahmud onu yakalattı ve Kālincâr Kalesi’nde hapsettirdi. Orada öldü. Oğlu Kutalmış daha sonra Büyük Selçuklu tahtına aday oldu.',
      'Seljuk’s son Arslan, also called Israil, took part in the family’s relations with the Samanids. Mahmud of Ghazna imprisoned him at Kalinjar fortress, where he died. His son Qutalmish later laid claim to the Great Seljuk throne.',
      'https://islamansiklopedisi.org.tr/arslan-b-selcuk'),
    seljukPerson('tughril', 'mikail', 'Tuğrul Bey / Tughril', '1040–1063',
      'Mîkâil’in oğlu Tuğrul, kardeşi Çağrı ile Dandanakan’da Gaznelileri yendi. Batıya yönelerek Rey’i merkez edindi ve 1055’te Bağdat’a girdi. Abbâsî halifesiyle kurduğu ilişki Büyük Selçuklu saltanatının konumunu güçlendirdi. Çocuğu olmadan ölünce taht için mücadele başladı.',
      'Tughril, son of Mikail, defeated the Ghaznavids at Dandanqan with his brother Chaghri. He expanded west, made Rayy his base and entered Baghdad in 1055. His relationship with the Abbasid caliph strengthened Great Seljuk rule. His death without children opened a succession dispute.'),
    seljukPerson('chaghri', 'mikail', 'Çağrı Bey / Chaghri', '† 1059–1060',
      'Mîkâil’in oğlu Çağrı, Horasan’da kardeşi Tuğrul’la ortak hareket etti ve Dandanakan zaferinde rol oynadı. Merv merkezli doğu bölgelerini yönetti. Oğullarından Alp Arslan Büyük Selçuklu sultanı, Kavurd ise Kirman kolunun hükümdarı oldu.',
      'Chaghri, son of Mikail, worked with his brother Tughril in Khorasan and helped win the battle of Dandanqan. He governed the eastern territories from Merv. His son Alp Arslan became Great Seljuk sultan, and another son, Qavurt, ruled the Kerman branch.'),
    seljukPerson('alp-arslan', 'chaghri', 'Alp Arslan', '1063–1072',
      'Çağrı Bey’in oğlu Alp Arslan, Tuğrul’un ölümünden sonra Kutalmış’ın taht iddiasını yendi. 1071’de Malazgirt’te Bizans İmparatoru IV. Romanos’u esir aldı. Ertesi yıl Orta Asya seferinde öldürüldü ve yerine oğlu Melikşah geçti.',
      'Alp Arslan, son of Chaghri, defeated Qutalmish’s claim after Tughril’s death. At Manzikert in 1071 he captured Byzantine emperor Romanos IV. He was killed on campaign in Central Asia the following year and succeeded by his son Malik-Shah.'),
    seljukPerson('malik-shah', 'alp-arslan', 'I. Melikşah / Malik-Shah I', '1072–1092',
      'Alp Arslan’ın oğlu Melikşah, saltanatının başında amcası Kavurd’un isyanını bastırdı. Vezir Nizâmülmülk yönetimde etkiliydi. Melikşah’ın 1092’de ölümü üzerine Terken Hatun’un desteklediği Mahmud ile Berkyaruk’un çevresi taht için karşı karşıya geldi.',
      'Malik-Shah, son of Alp Arslan, put down the revolt of his uncle Qavurt early in his reign. The vizier Nizam al-Mulk played a major role in government. When Malik-Shah died in 1092, Mahmud, backed by Terken Khatun, and Barkiyaruq’s faction contested the throne.'),
    seljukPerson('qutalmish', 'arslan-yabghu', 'Kutalmış / Qutalmish', '† 1063',
      'Arslan Yabgu’nun oğlu Kutalmış, Büyük Selçuklular adına çeşitli seferlerde görev aldı. Tuğrul’un ölümünden sonra sultanlık iddiasıyla Alp Arslan’a karşı savaştı. Yenilgiden sonra kaçarken öldü. Oğlu Süleyman Şah Anadolu’da ayrı bir iktidar kurdu.',
      'Qutalmish, son of Arslan Yabghu, served on several Great Seljuk campaigns. After Tughril died he claimed the throne and fought Alp Arslan. He died while fleeing defeat. His son Sulayman established a separate center of power in Anatolia.',
      'https://islamansiklopedisi.org.tr/kutalmis'),
    seljukPerson('sulayman', 'qutalmish', 'I. Süleyman Şah / Sulayman I', '† 1086',
      'Kutalmış’ın oğlu Süleyman, Bizans iç mücadeleleri sırasında Batı Anadolu’da güç kazandı ve İznik’i merkez edindi. Antakya’yı aldı. 1086’da Suriye’de Tutuş’a karşı savaşta öldü. Oğlu Kılıcarslan daha sonra Anadolu’da hanedanın yönetimini yeniden kurdu.',
      'Sulayman, son of Qutalmish, gained power in western Anatolia amid Byzantine civil conflict and ruled from Nicaea. He captured Antioch and died fighting Tutush in Syria in 1086. His son Kilij Arslan later restored the family’s rule in Anatolia.',
      'https://islamansiklopedisi.org.tr/suleyman-sah-i'),
    seljukPerson('kilij-arslan', 'sulayman', 'I. Kılıcarslan / Kilij Arslan I', '1092–1107',
      'Süleyman Şah’ın oğlu Kılıcarslan, Melikşah’ın ölümünden sonra Anadolu’ya dönüp İznik’te tahta çıktı. Birinci Haçlı Seferi sırasında İznik’i kaybetti. Doğuya doğru genişleme girişimi sırasında, 1107’de Habur’u geçmeye çalışırken boğuldu.',
      'Kilij Arslan, son of Sulayman, returned to Anatolia after Malik-Shah’s death and took power in Nicaea. He lost the city during the First Crusade. During a later eastern campaign, he drowned trying to cross the Khabur River in 1107.'),
  ],
}, {
  id: 'timurid',
  name: {tr: 'Timurlular', en: 'Timurid dynasty'},
  span: '1370–1507',
  mapYear: 1400,
  rootId: 'timur',
  overview: {
    tr: 'Timur 1370’te Mâverâünnehir’de iktidarı ele geçirip Semerkant’ı merkez edindi. İran, Kafkasya, Hindistan ve Anadolu’ya uzanan seferleri geniş bir hâkimiyet alanı kurdu. Fetihlerin yıkımı ve zorunlu nüfus nakilleri, Semerkant’a taşınan zanaat ve bilgi birikiminin de arka planını oluşturdu. Şâhruh döneminde Herat yönetim ve sanat merkezi olurken Uluğ Bey Semerkant’ta astronomi çalışmalarını destekledi. Şâhruh’un ardından çeşitli Timurlu kolları birbirine rakip oldu. Özbek Şeybânîlerin 1507’de Herat’ı alması Orta Asya ve Horasan’daki Timurlu saltanatının sonunu getirdi. Hanedan mirası, Bâbür’ün Güney Asya’da kurduğu devletle sürdü.',
    en: 'Timur seized power in Transoxiana in 1370 and made Samarkand his base. Campaigns into Iran, the Caucasus, India and Anatolia established a wide sphere of control. Conquest brought destruction and forced population transfers, including artisans whose skills reshaped Samarkand. Under Shah Rukh, Herat became a center of government and art, while Ulugh Beg supported astronomy in Samarkand. After Shah Rukh, rival Timurid branches fought for power. The Uzbek Shaybanid capture of Herat in 1507 ended Timurid rule in Central Asia and Khorasan. The dynastic legacy continued in the state Babur founded in South Asia.',
  },
  succession: {
    tr: 'Timur’un 1405’teki ölümünden sonra hanedan üyeleri farklı merkezlerde iktidar iddia etti. Miranşah’ın oğlu Halil Sultan Semerkant’ta güç kazandı. Timur’un oğlu Şâhruh 1409’da Semerkant’ı ele geçirerek oğlu Uluğ Bey’e bıraktı ve Herat’tan hükmetti. Şâhruh sonrasında iktidar yeniden bölündü. Mîrân Şah soyundan Ebû Saîd’in 1451’de Semerkant’ı alması, saltanatın başka bir aile koluna geçmesinin örneğidir.',
    en: 'After Timur’s death in 1405, relatives asserted power in different centers. Miran Shah’s son Khalil Sultan gained control of Samarkand. Timur’s son Shah Rukh took the city in 1409 and entrusted it to his son Ulugh Beg while ruling from Herat. Authority fragmented again after Shah Rukh. Abu Sa’id’s capture of Samarkand in 1451 brought a different branch, descended from Miran Shah, to power there.',
  },
  sources: [timuridHistory, timuridGenealogy],
  people: [
    timuridPerson('timur', null, 'Timur', '1370–1405',
      'Barlas boyundan Timur, Mâverâünnehir’de rakip emirleri yenerek iktidara geldi. Semerkant’ı merkez edindi ve nüfuzunu seferlerle genişletti. 1402’de Ankara’da Osmanlı Sultanı I. Bayezid’i yendi. Çin seferine giderken 1405’te Otrar’da öldü.',
      'Timur, of the Barlas tribe, defeated rival amirs in Transoxiana and ruled from Samarkand. He expanded his power through campaigns and defeated Ottoman sultan Bayezid I at Ankara in 1402. He died at Otrar in 1405 while heading toward China.'),
    timuridPerson('shah-rukh', 'timur', 'Şâhruh / Shah Rukh', '1405–1447',
      'Timur’un oğlu Şâhruh, babasının ölümünden sonra Herat’taki iktidarını genişletti. 1409’da Semerkant’ı alıp oğlu Uluğ Bey’e bıraktı. Eşi Gevher Şad, mimari ve vakıflarıyla Horasan’da etkili oldu. Şâhruh 1447’de ölünce veraset mücadelesi yeniden başladı.',
      'Shah Rukh, Timur’s son, expanded his authority from Herat after his father’s death. He took Samarkand in 1409 and entrusted it to his son Ulugh Beg. His wife Gawhar Shad shaped architectural patronage in Khorasan through her foundations. Shah Rukh’s death in 1447 reopened the contest for power.'),
    timuridPerson('ulugh-beg', 'shah-rukh', 'Uluğ Bey / Ulugh Beg', '1447–1449',
      'Şâhruh ile Gevher Şad’ın oğlu Uluğ Bey, gençliğinden itibaren Semerkant’ı yönetti. Rasathane ve medreseleriyle matematik ve astronomi çalışmalarını destekledi. Babasının ölümünden sonra iktidar mücadelesine girdi ve 1449’da oğlu Abdüllatif’in iktidarı ele geçirmesinin ardından öldürüldü.',
      'Ulugh Beg, the son of Shah Rukh and Gawhar Shad, governed Samarkand from a young age. His observatory and colleges supported mathematics and astronomy. He fought to retain authority after his father’s death and was killed in 1449 after his son Abd al-Latif seized power.'),
    timuridPerson('miran-shah', 'timur', 'Mîrân Şah / Miran Shah', '† 1408',
      'Timur’un oğlu Mîrân Şah, babasının batıdaki topraklarında yönetim görevleri üstlendi. Oğullarından Halil Sultan, Timur’un ölümünün ardından Semerkant’ta hüküm sürdü. Mîrân Şah 1408’de Karakoyunlularla savaşta öldü. Diğer oğlu Sultan Muhammed üzerinden gelen kol, ileride Ebû Saîd ile yeniden iktidara ulaştı.',
      'Miran Shah, a son of Timur, held governing responsibilities in his father’s western territories. His son Khalil Sultan ruled Samarkand after Timur’s death. Miran Shah was killed fighting the Qara Qoyunlu in 1408. The line through another son, Sultan Muhammad, later returned to power under Abu Sa’id.'),
    timuridPerson('sultan-muhammad', 'miran-shah', 'Sultan Muhammed / Sultan Muhammad', '15. yy / 15th c.',
      'Mîrân Şah’ın oğlu Sultan Muhammed, daha sonra Semerkant’ı ele geçiren Ebû Saîd’in babasıydı. Aile çizelgeleri onu Timur ile Ebû Saîd arasındaki soy bağı içinde kaydeder.',
      'Sultan Muhammad, son of Miran Shah, was the father of Abu Sa’id, who later took Samarkand. Dynastic genealogies record him in the line between Timur and Abu Sa’id.'),
    timuridPerson('abu-said', 'sultan-muhammad', 'Ebû Saîd / Abu Sa’id', '1451–1469',
      'Sultan Muhammed’in oğlu Ebû Saîd, Özbek hükümdarı Ebülhayr’ın yardımıyla 1451’de Semerkant’ı aldı. Ardından Herat üzerinde hâkimiyet kurdu. Batıya düzenlediği sefer başarısız oldu ve 1469’da öldürüldü. Oğullarından Ömer Şeyh Mirza Fergana’da hüküm sürdü.',
      'Abu Sa’id, son of Sultan Muhammad, took Samarkand in 1451 with help from the Uzbek ruler Abu al-Khayr. He later gained control of Herat. His western campaign failed and he was killed in 1469. His son Umar Shaykh Mirza ruled Ferghana.'),
    timuridPerson('umar-shaykh', 'abu-said', 'Ömer Şeyh Mirza / Umar Shaykh Mirza', '† 1494',
      'Ebû Saîd’in oğlu Ömer Şeyh Mirza, Fergana’da hüküm sürdü. 1494’te bir kazada ölümünün ardından oğlu Bâbür genç yaşta onun yerine geçti.',
      'Umar Shaykh Mirza, son of Abu Sa’id, ruled Ferghana. After his accidental death in 1494, his young son Babur succeeded him.'),
    timuridPerson('babur', 'umar-shaykh', 'Bâbür / Babur', '1483–1530',
      'Ömer Şeyh Mirza’nın oğlu Bâbür, Fergana’yı devraldı ve Semerkant’ı ele geçirmek için mücadele etti. Orta Asya’daki mücadelenin ardından Kâbil’e yerleşti. 1526 Panipat zaferiyle Güney Asya’daki Bâbürlü iktidarının temelini attı.',
      'Babur, son of Umar Shaykh Mirza, inherited Ferghana and contested control of Samarkand. After setbacks in Central Asia he established himself in Kabul. His victory at Panipat in 1526 laid the foundation of Mughal power in South Asia.'),
  ],
}, {
  id: 'ming',
  name: {tr: 'Ming Hanedanı', en: 'Ming dynasty'},
  span: '1368–1644',
  mapYear: 1453,
  rootId: 'hongwu',
  overview: {
    tr: 'Zhu Yuanzhang, Yuan yönetimine karşı ayaklanmalar içinde yükseldi ve 1368’de Nanjing merkezli Ming devletini kurdu. Yongle döneminde başkent Pekin’e taşındı. Zheng He’nin filoları Güneydoğu Asya, Hint Okyanusu ve Doğu Afrika limanlarına ulaştı. Saray himayesi, Jingdezhen’in porselen üretimi ve uzun mesafeli ticaret Ming döneminin kültürel ve ekonomik hayatında etkili oldu. On yedinci yüzyılda mali sıkıntılar, isyanlar ve kuzeydoğudaki savaşlar yönetimi zayıflattı. Pekin’in 1644’te düşmesinden sonra güneyde Ming adına direniş sürdü.',
    en: 'Zhu Yuanzhang rose amid revolts against Yuan rule and founded the Ming state at Nanjing in 1368. The capital moved to Beijing under Yongle. Zheng He’s fleets reached ports in Southeast Asia, the Indian Ocean and East Africa. Court patronage, porcelain production at Jingdezhen and long-distance trade helped shape Ming cultural and economic life. Fiscal strain, rebellion and war in the northeast weakened the state in the seventeenth century. After Beijing fell in 1644, resistance in the Ming name continued in the south.',
  },
  succession: {
    tr: 'Hongwu, veliaht oğlu Zhu Biao’nun ölümünden sonra torunu Zhu Yunwen’i varis seçti. Jianwen adıyla hüküm süren Zhu Yunwen, amcası Yongle tarafından devrildi. Daha sonra Zhu Qizhen’in 1449’da esir düşmesi üzerine kardeşi Jingtai tahta çıktı. Zhu Qizhen 1457’de iktidarı geri aldı ve Tianshun dönem adını kullandı.',
    en: 'After his heir Zhu Biao died, Hongwu designated his grandson Zhu Yunwen as successor. Zhu Yunwen ruled as Jianwen until his uncle Yongle overthrew him. When Zhu Qizhen was captured in 1449, his brother Jingtai took the throne. Zhu Qizhen recovered power in 1457 and adopted the era name Tianshun.',
  },
  sources: [
    'https://hk.history.museum/documents/Collections-and-Services/Resources/Teaching-Kits/Ming-Edu-pamphlet.pdf',
    'https://www.cambridge.org/core/books/cambridge-history-of-china/185D55101E4AF1E50007CA4773605CEF',
  ],
  people: [
    ['hongwu', null, 'Hongwu · Zhu Yuanzhang', '1368–1398',
      'Zhu Yuanzhang, Yuan’a karşı ayaklanan kuvvetler içinde yükselip 1368’de Ming’i kurdu. Nanjing’den yönetimi merkezîleştirdi. Veliahtı Zhu Biao kendisinden önce ölünce torunu Zhu Yunwen’i varis seçti. 1398’de öldü.',
      'Zhu Yuanzhang rose among rebels against the Yuan and founded the Ming in 1368. He centralized government from Nanjing. When his heir Zhu Biao died before him, he designated his grandson Zhu Yunwen as successor. He died in 1398.'],
    ['zhu-biao', 'hongwu', 'Zhu Biao', '1355–1392',
      'Hongwu’nun oğlu Zhu Biao veliahttı. Babasından önce öldüğü için tahta çıkmadı. Oğlu Zhu Yunwen, Hongwu’nun ardından Jianwen adıyla hüküm sürdü.',
      'Hongwu’s son Zhu Biao was crown prince. He died before his father and never took the throne. His son Zhu Yunwen succeeded Hongwu as the Jianwen emperor.'],
    ['jianwen', 'zhu-biao', 'Jianwen · Zhu Yunwen', '1398–1402',
      'Zhu Biao’nun oğlu Zhu Yunwen, dedesi Hongwu’nun ardından imparator oldu. Hanedan prenslerinin gücünü sınırlama girişimi amcası Zhu Di’nin isyanıyla karşılaştı. 1402’de Nanjing düştüğünde Jianwen’in akıbeti kesinleşmedi.',
      'Zhu Yunwen, son of Zhu Biao, succeeded his grandfather Hongwu. His effort to curb the power of imperial princes met a rebellion led by his uncle Zhu Di. Jianwen’s fate after the fall of Nanjing in 1402 remains uncertain.'],
    ['yongle', 'hongwu', 'Yongle · Zhu Di', '1402–1424',
      'Hongwu’nun oğlu ve Yan prensi olan Zhu Di, yeğeni Jianwen’e karşı iç savaşı kazanarak tahta çıktı. Pekin’i başkent yaptı ve Zheng He’nin deniz seferlerini destekledi. 1424’te kuzeydeki bir seferin dönüşünde öldü.',
      'Zhu Di, Hongwu’s son and Prince of Yan, gained the throne after winning a civil war against his nephew Jianwen. He made Beijing the capital and sponsored Zheng He’s voyages. He died in 1424 while returning from a northern campaign.'],
    ['hongxi', 'yongle', 'Hongxi · Zhu Gaochi', '1424–1425',
      'Yongle’nin oğlu Zhu Gaochi, babasının seferleri sırasında yönetim görevleri üstlendi. Tahta çıktıktan sonra yeni deniz seferlerini durdurdu. Kısa saltanatının ardından 1425’te öldü ve yerine oğlu Zhu Zhanji geçti.',
      'Zhu Gaochi, son of Yongle, took on government duties during his father’s campaigns. After his accession he halted further maritime expeditions. He died after a short reign in 1425 and was succeeded by his son Zhu Zhanji.'],
    ['xuande', 'hongxi', 'Xuande · Zhu Zhanji', '1425–1435',
      'Hongxi’nin oğlu Zhu Zhanji, Xuande adıyla hüküm sürdü. Güneydoğu Asya’daki işgalin maliyeti karşısında Ming kuvvetleri Vietnam’dan çekildi. Zheng He’nin son seferi bu dönemde yapıldı. 1435’te ölünce oğlu Zhu Qizhen tahta çıktı.',
      'Zhu Zhanji, son of Hongxi, ruled as Xuande. Faced with the cost of the occupation, Ming forces withdrew from Vietnam. Zheng He’s final voyage took place during his reign. His son Zhu Qizhen succeeded him in 1435.'],
    ['zhengtong', 'xuande', 'Zhengtong / Tianshun · Zhu Qizhen', '1435–1449, 1457–1464',
      'Xuande’nin oğlu Zhu Qizhen çocuk yaşta tahta çıktı. 1449’da Tumu bozgununda Oyratlar tarafından esir alındı ve kardeşi Zhu Qiyu tahta geçirildi. Serbest bırakıldıktan sonra bir süre gözetim altında kaldı. 1457’de iktidarı geri aldı ve 1464’te öldü.',
      'Zhu Qizhen, son of Xuande, took the throne as a child. The Oirats captured him at the Tumu defeat of 1449, and his brother Zhu Qiyu became emperor. Zhu Qizhen was kept under guard for a time after his release. He regained power in 1457 and died in 1464.'],
    ['jingtai', 'xuande', 'Jingtai · Zhu Qiyu', '1449–1457',
      'Xuande’nin oğlu Zhu Qiyu, kardeşi Zhu Qizhen esir düşünce imparator oldu. Pekin’in savunulması saltanatının ilk büyük sınavıydı. Zhu Qizhen 1457’de saray darbesiyle iktidarı geri aldı. Zhu Qiyu aynı yıl öldü.',
      'Zhu Qiyu, son of Xuande, became emperor after his brother Zhu Qizhen was captured. The defense of Beijing was the first major test of his reign. Zhu Qizhen recovered power in a palace coup in 1457, and Zhu Qiyu died that year.'],
  ].map(([id, parentId, name, reign, tr, en]) => ({id, parentId, name, reign, life: {tr, en},
    sources: ['https://hk.history.museum/documents/Collections-and-Services/Resources/Teaching-Kits/Ming-Edu-pamphlet.pdf',
      'https://www.cambridge.org/core/books/cambridge-history-of-china/185D55101E4AF1E50007CA4773605CEF'],
  })),
}, {
  id: 'habsburg',
  name: {tr: 'Habsburg Hanedanı', en: 'House of Habsburg'},
  span: '1273–1918',
  mapYear: 1600,
  rootId: 'maximilian-i',
  overview: {
    tr: 'Habsburgların Avrupa siyasetindeki yükselişi, Rudolf’un 1273’te Roma-Alman kralı seçilmesiyle hızlandı. Avusturya’daki toprakları hanedanın kalıcı gücünün temelini oluşturdu. Burgonya ve İspanya hanedanlarıyla evlilikler yeni miraslar ve taht iddiaları getirdi. On altıncı yüzyılda İspanya ve Orta Avrupa kolları ayrı yönetimler oluşturdu. İspanya kolu 1700’de sona erdi. Orta Avrupa’da Maria Theresia ile Franz Stephan’ın çocukları Habsburg-Lorraine çizgisini sürdürdü. Birinci Dünya Savaşı sonunda, 1918’de Avusturya-Macaristan dağıldı.',
    en: 'The Habsburgs rose in European politics after Rudolf was elected King of the Romans in 1273. Their Austrian lands became the durable base of their power. Marriages with the Burgundian and Spanish royal houses brought new inheritances and claims. In the sixteenth century the Spanish and Central European branches formed distinct governments. The Spanish line ended in 1700. In Central Europe, the descendants of Maria Theresa and Francis Stephen continued as Habsburg-Lorraine. Austria-Hungary broke apart in 1918 at the end of the First World War.',
  },
  succession: {
    tr: 'V. Karl’ın 1550’lerde çekilmesiyle oğlu II. Felipe İspanya, Hollanda ve denizaşırı mülkleri devraldı. Kardeşi I. Ferdinand’ın Orta Avrupa’daki konumu, imparatorluk unvanını devralmasıyla pekişti. Kutsal Roma İmparatorluğu tahtı seçimle veriliyordu. İspanya’da II. Carlos’un çocuksuz ölümü veraset savaşına yol açtı. VI. Karl’ın kızı Maria Theresia’nın 1740’ta hanedan topraklarını devralması da Avusturya Veraset Savaşı’na neden oldu.',
    en: 'As Charles V stepped down in the 1550s, his son Philip II inherited Spain, the Netherlands and overseas possessions. His brother Ferdinand I’s position in Central Europe was strengthened when he succeeded to the imperial title. The Holy Roman imperial office was elective. The childless death of Charles II of Spain triggered a war of succession. Maria Theresa’s inheritance of her father Charles VI’s dynastic lands in 1740 likewise provoked the War of the Austrian Succession.',
  },
  sources: ['https://assets.cambridge.org/97805217/80346/frontmatter/9780521780346_frontmatter.pdf',
    'https://highmuseum-redesign.s3.amazonaws.com/uploads/2023/04/Family-Tree-2.pdf'],
  people: [
    ['maximilian-i', null, 'I. Maximilian / Maximilian I', '1493–1519',
      'III. Friedrich’in oğlu Maximilian, Burgonyalı Maria ile evlenerek Burgonya mirası için hanedanın konumunu güçlendirdi. Oğlu Felipe’nin Kastilyalı Juana ile evliliği, torunları Karl ile Ferdinand’ın Avrupa’daki veraset ağını şekillendirdi. 1519’da öldü.',
      'Maximilian, son of Frederick III, strengthened the dynasty’s claim to the Burgundian inheritance by marrying Mary of Burgundy. The marriage of his son Philip to Joanna of Castile shaped the European inheritances of his grandsons Charles and Ferdinand. He died in 1519.'],
    ['philip-i', 'maximilian-i', 'I. Felipe / Philip I', '1506',
      'Maximilian ve Burgonyalı Maria’nın oğlu Felipe, annesinden Burgonya mirasını devraldı. Eşi Juana’nın Kastilya tahtına çıkmasıyla Kastilya yönetiminde hak iddia etti ve 1506’da kral oldu. Aynı yıl öldü. Oğulları Karl ve Ferdinand, hanedanın iki ana kolunun başına geçti.',
      'Philip, son of Maximilian and Mary of Burgundy, inherited the Burgundian lands through his mother. When his wife Joanna inherited Castile, he asserted a governing role there and became king in 1506. He died that year. His sons Charles and Ferdinand headed the two main branches.'],
    ['charles-v', 'philip-i', 'V. Karl / Charles V', '1519–1556',
      'Felipe ile Juana’nın oğlu Karl, İspanya tahtlarını ve Burgonya mirasını bir araya getirdi. 1519’da imparator seçildi. Saltanatı, Reform, Fransa ile savaşlar ve Osmanlılarla rekabetle şekillendi. Mülk ve unvanlarından aşamalı olarak çekildi ve 1558’de Yuste’de öldü.',
      'Charles, son of Philip and Joanna, brought together the Spanish crowns and Burgundian inheritance. He was elected emperor in 1519. The Reformation, wars with France and rivalry with the Ottomans shaped his reign. He relinquished his possessions and titles in stages and died at Yuste in 1558.'],
    ['ferdinand-i', 'philip-i', 'I. Ferdinand / Ferdinand I', '1556–1564',
      'Felipe ile Juana’nın oğlu Ferdinand, Avusturya topraklarını yönetti. Eşi Anna’nın ailesiyle kurduğu bağ ve 1526 Mohaç Savaşı’nda II. Lajos’un ölümü, Bohemya ve Macaristan tahtlarına giden yolu açtı. Kardeşi Karl’dan sonra imparator oldu ve 1564’te öldü.',
      'Ferdinand, son of Philip and Joanna, governed the Austrian lands. His marriage to Anna and the death of Louis II at Mohács in 1526 opened the way to the Bohemian and Hungarian thrones. He succeeded his brother Charles as emperor and died in 1564.'],
    ['philip-ii', 'charles-v', 'II. Felipe / Philip II', '1556–1598',
      'V. Karl ile Portekizli Isabel’in oğlu Felipe, babasından İspanya ve ona bağlı toprakları devraldı. Hollanda İsyanı ve İngiltere ile savaş saltanatının önemli çatışmalarıydı. 1580’de Portekiz tahtını da aldı. 1598’de öldüğünde oğlu III. Felipe kral oldu.',
      'Philip, son of Charles V and Isabella of Portugal, inherited Spain and its possessions from his father. The Dutch Revolt and war with England were major conflicts in his reign. He also took the Portuguese throne in 1580. His son Philip III succeeded him in 1598.'],
    ['maximilian-ii', 'ferdinand-i', 'II. Maximilian / Maximilian II', '1564–1576',
      'Ferdinand ile Anna’nın oğlu Maximilian, 1564’te babasının ardından imparator oldu. Katolikler ve Protestanlar arasındaki gerilimler ile Osmanlı sınırındaki savaş, yönetiminin başlıca meseleleriydi. 1576’da ölünce oğlu Rudolf imparator oldu.',
      'Maximilian, son of Ferdinand and Anna, succeeded his father as emperor in 1564. Confessional tensions between Catholics and Protestants and war on the Ottoman frontier were central to his rule. His son Rudolf succeeded him in 1576.'],
  ].map(([id, parentId, name, reign, tr, en]) => ({id, parentId, name, reign, life: {tr, en},
    sources: ['https://assets.cambridge.org/97805217/80346/frontmatter/9780521780346_frontmatter.pdf',
      'https://highmuseum-redesign.s3.amazonaws.com/uploads/2023/04/Family-Tree-2.pdf'],
  })),
}];
