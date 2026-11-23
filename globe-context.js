const tdv = 'https://islamansiklopedisi.org.tr/';
const t = (name, page) => ['TDV · ' + name, tdv + page];
const china = ['The Metropolitan Museum of Art · Çin kronolojisi', 'https://www.metmuseum.org/de/toah/ht/06/eac'];
const silk = ['UNESCO · Chang’an–Tanrı Dağları ticaret koridoru', 'https://whc.unesco.org/en/list/1442'];
const records = {
  1000: {
    title: '1000 · Karahanlılar ve komşuları',
    focus: [67, 40, 2.4],
    sections: [
      'Buhara ve Semerkant gibi şehirlerde camiler, pazarlar, atölyeler ve sulanan çevre köyleri şehir hayatını besliyordu. Daha doğuda Kaşgar gibi merkezler, göçer ve yerleşik toplulukların karşılaştığı ticaret duraklarıydı. Arapça din ve ilim çevrelerinde, Farsça şehir edebiyatı ve yönetimde, Türk dilleri ise geniş bir toplumsal çevrede kullanılıyordu.',
      'Şehirlerin çevresindeki tarım, sulama ve uzak pazarlara ulaşım birbirini tamamladı. Kervanlar ipek ve başka değerli ürünleri taşırken bölgesel pazarlarda tarım ürünleri ile hayvancılığa dayalı mallar el değiştiriyordu. Sâmânî yönetiminin sona ermesi var olan şehir ve ticaret ağlarının bir anda ortadan kalkması anlamına gelmedi.',
      'Karahanlı hükümdarı İlig Han Nasr 999’da Buhara’ya girerek Sâmânî iktidarına son verdi. Horasan’da Gazneliler öne çıktı. Ceyhun, iki güç arasındaki anlaşmada bir sınır işlevi gördü. Sonraki yıllarda Horasan üzerindeki rekabet, bu düzenin siyasî pazarlığa açık olduğunu gösterdi.',
      'Doğu Asya’da Kuzey Song ve Liao yan yana varlığını sürdürüyordu. Song yönetiminin 960’ta başlamasıyla Çin’in önemli bir bölümü yeniden tek merkezde toplandı. Bu, Orta Asya’daki hanedan değişimleriyle aynı dönemin farklı bir siyasî dönüşümüydü.',
    ],
    sources: [t('Karahanlılar', 'karahanlilar'), t('Sâmânîler', 'samaniler'), silk, china],
    places: [
      {name:'Buhara', coordinates:[64.42,39.77], text:'Sâmânî başkenti 999’da Karahanlıların eline geçti. Şehir, yeni hanedan altında da Mâverâünnehir’in yerleşik kültürü ve İslâm ilim geleneğiyle ilişkilendirilen önemli merkezlerinden biriydi.', sources:[t('Buhara', 'buhara'), t('Karahanlılar', 'karahanlilar')]},
      {name:'Kaşgar', coordinates:[75.99,39.47], text:'Tarım Havzası’nın batısında yer alan Kaşgar, Orta Asya şehirlerini doğuya bağlayan rotalardan birinin üzerindeydi. Karahanlı tarihinde doğudaki siyasî ve kültürel merkezlerden biri olarak öne çıktı.', sources:[t('Kâşgar', 'kasgar'), silk]},
      {name:'Gazne', coordinates:[68.42,33.55], text:'Gazneli Mahmud döneminde Gazne, Horasan ve güneydeki seferlerle bağlantılı bir iktidar merkeziydi. Karahanlılarla ilişkiler hem Sâmânî mirasının paylaşımını hem de Horasan üzerindeki rekabeti içeriyordu.', sources:[t('Gazneliler', 'gazneliler'), t('Karahanlılar', 'karahanlilar')]},
    ],
  },
  1850: {
    title: '1850 · Tanzimat döneminde Balkanlar',
    focus: [23, 43, 3.5],
    sections: [
      'Rumeli kasabalarında esnaf, tüccar, dinî cemaatler ve devlet görevlileri yan yana yaşarken kırsalda toprak tasarrufu ile vergiler gündelik geçimi doğrudan etkiliyordu. Tanzimat’ın taşrada uygulanma hızı bölgeye göre değişti. Bosna’da yerel âyanla merkezî yönetim arasındaki çekişme, reformun taşrada nasıl bir iktidar mücadelesine dönüşebildiğini gösterir.',
      '1839 sonrasındaki düzenlemeler, vergiyi kimin hangi usulle tahsil ettiğine müdahale etti. Vidin çevresinde mesele yalnızca vergi miktarı değildi. Köylünün ektiği araziyi nasıl kullandığı ve yerel toprak sahiplerine hangi yükümlülükleri taşıdığı da tartışılıyordu. Liman kenti Selânik ise Balkan hinterlandından gelen malların deniz yoluyla başka pazarlara gönderildiği bir merkezdi.',
      '1848 devrimleri Osmanlı sınırının hemen ötesinde de hissedildi. Eflak ve Boğdan’daki gelişmeler Rusya ile Osmanlı Devleti’ni karşı karşıya getirdi ve 1849’da bir düzenlemeye bağlandı. Macar mültecilerin Osmanlı ülkesine sığınması ise Rusya ve Avusturya ile ayrı bir diplomatik kriz yarattı. Bölgenin siyasî statüsü her yerde aynı değildi.',
      '1850’de Amerika Birleşik Devletleri’nde yeni topraklarda köleliğin statüsü konusunda bir dizi yasa kabul edildi. Kaliforniya Birlik’e köleliğin yasak olduğu bir eyalet olarak katılırken kaçan köleleştirilmiş kişilerin iadesini zorlayan federal düzenleme sertleştirildi. Bu kararlar iç savaştan önceki ayrışmanın önemli bir aşamasıydı.',
    ],
    sources: [t('Tanzimat', 'tanzimat'), t('Rumeli', 'rumeli'), t('Gospodarlık', 'gospodarlik'),
      t('Selânik', 'selanik'), ['ABD Ulusal Arşivi · 1850 Uzlaşması', 'https://www.archives.gov/milestone-documents/compromise-of-1850']],
    places: [
      {name:'Saraybosna', coordinates:[18.41,43.86], text:'Bosna’da 1830’lardan beri reformlara karşı güçlü bir yerel muhalefet vardı. 1850–1851’de Ömer Lütfi Paşa, yerel âyanın siyasî nüfuzunu kırarak düzenlemeleri uygulamaya çalıştı. Saraybosna önemli bir şehir olmakla birlikte eyalet valileri 1851’e kadar Travnik’te oturuyordu.', sources:[t('Saraybosna', 'saraybosna'), t('Bosna Eyaleti', 'bosna-eyaleti')]},
      {name:'Vidin', coordinates:[22.87,43.99], text:'1849–1850 ayaklanmasının arka planında toprak tasarrufu ve vergi tahsilindeki anlaşmazlıklar vardı. Yerel ağalarla Hristiyan köylüler arasındaki anlaşmazlığın idare ve mülkiyet boyutu, olayı yalnızca kimlikler üzerinden okumayı eksik bırakır.', sources:[t('Gospodarlık', 'gospodarlik'), t('Belgradcık', 'belgradcik')]},
      {name:'Selânik', coordinates:[22.94,40.64], text:'Osmanlı Rumelisi’nin önemli limanlarından olan Selânik, çevresindeki şehir ve kırsal bölgeleri deniz ticaretine bağlıyordu. Nüfusunun ve ticaret çevrelerinin çeşitliliği, liman hayatını değerlendirmek için bölgenin idarî sınırları kadar önemlidir.', sources:[t('Selânik', 'selanik'), t('Rumeli', 'rumeli')]},
      {name:'İstanbul', coordinates:[28.98,41.01], text:'Başkentte arşiv ve yıllıklar aracılığıyla devletin işlerini kayıt altına alma çabası güçlendi. 1850’de Mekteb-i Tıbbiyye Vekāyi‘-i Tıbbiyye’yi çıkardı. Aynı yılın sonunda Boğaziçi’nde vapur işletmek üzere Şirket-i Hayriyye kuruldu.', sources:[t('Tanzimat', 'tanzimat'), t('İstanbul', 'istanbul')]},
    ],
  },
};

export const globeContext = records;
