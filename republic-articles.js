import {independenceArticles} from './independence-articles';

const parliament = ['TBMM · Birinci Meclis tutanakları', 'https://www5.tbmm.gov.tr/develop/owa/tutanak_dergisi_pdfler.yasama_yillari?v_donem=1&v_meclis=1'];
const constitution = ['TBMM · 1921, 1923 ve 1924 anayasal düzenlemeleri', 'https://tbmm.gov.tr/anayasa/yirmi-dort-teskilati-esasiye-kanunu'];
const independence = ['Atatürk Araştırma Merkezi · Türkiye Cumhuriyeti Tarihi I', 'https://atam.gov.tr/wp-content/uploads/2024/05/TURKIYE-CUMHURIYETI-TARIHI-1-1.pdf'];
const losses = ['Atatürk Araştırma Merkezi · Savaşlar ve insan kayıpları', 'https://atam.gov.tr/wp-content/uploads/2024/10/SEHITLER.pdf'];
const women = ['Atatürk Ansiklopedisi · Anadolu Kadınları Müdafaa-i Vatan Cemiyeti',
  'https://ataturkansiklopedisi.gov.tr/detay/214/Anadolu-Kad%C4%B1nlar%C4%B1-M%C3%BCdafaa-i-Vatan-Cemiyeti'];
const lausanne = ['TDV · Lozan Antlaşması', 'https://islamansiklopedisi.org.tr/lozan-antlasmasi'];
const exchange = ['TDV · Mübadele', 'https://islamansiklopedisi.org.tr/mubadele'];
const elections = ['YSK / TÜİK · 1923–2011 milletvekili seçimleri', 'https://www.ysk.gov.tr/doc/dosyalar/1923-2011-MVSecimleri-Tuik.pdf'];
const parliament46 = ['TBMM yayını · 1946–1950 döneminin değerlendirilmesi',
  'https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/3e57390d-8e52-4bbf-b9cf-01866e9387dc.pdf'];

export const republicArticles = {
  ...independenceArticles,
  'Millî Mücadele': {
    years: '1918–1923',
    introduction: 'Osmanlı Devleti’nin savaştan yenik çıkmasıyla başlayan işgaller, Anadolu ve Trakya’da farklı direniş odakları doğurdu. Mustafa Kemal Paşa’nın önderlik ettiği hareket, yerel girişimleri ortak bir siyasî hedef etrafında birleştirdi. Mücadelenin sonucunu cephedeki savaşlar kadar Meclis’in kurulması, halkın seferber edilmesi ve uluslararası müzakereler belirledi.',
    sections: [
      ['Mütareke ve işgaller · 1918–1919',
        '30 Ekim 1918’de imzalanan Mondros Mütarekesi’nden sonra İtilaf kuvvetleri stratejik noktaları işgal etti. 15 Mayıs 1919’da Yunan ordusu İzmir’e çıktı. Batı Anadolu, Trakya ve güneyde direnişin örgütlenişi yerel şartlara göre farklılaştı. İşgal, şehirlerin idaresini olduğu kadar kırsalda ulaşımı, güvenliği ve geçimi de etkiledi.', independence],
      ['Samsun’dan kongrelere · 1919',
        'Mustafa Kemal Paşa 19 Mayıs’ta Samsun’a çıktı. 22 Haziran tarihli Amasya Genelgesi, kurtuluş mücadelesinin örgütlenmesini ve millî iradeyi öne çıkardı. Erzurum Kongresi doğu vilâyetlerinin güvenliği etrafında toplandı. Eylül’deki Sivas Kongresi, çeşitli Müdafaa-i Hukuk teşkilâtlarını ortak bir örgütlenmede buluşturdu. Trakya ve Batı Anadolu’daki kongreler de bölgesel direnişin kendi karar merkezlerini gösterir.', independence],
      ['Ankara’da Meclis ve egemenlik · 1920–1921',
        'İstanbul’un 16 Mart 1920’de resmen işgalinin ardından Meclis 23 Nisan’da Ankara’da açıldı. İstanbul’dan gelebilen eski mebuslar ile yeni seçilmiş temsilciler bir araya geldi. Meclis hükûmeti savaşın sevkini, bütçeyi ve diplomatik ilişkileri yürüttü. 20 Ocak 1921 tarihli Teşkilât-ı Esasiye Kanunu, egemenliği millete dayandırdı. 1920’de İstanbul hükûmetinin imzaladığı Sevr Antlaşması yürürlüğe girmedi ve Ankara tarafından reddedildi.', parliament],
      ['Doğu, güney ve batı cepheleri',
        'Doğuda Kâzım Karabekir’in komutasındaki harekâtı 1920’de Gümrü Antlaşması, 1921’de ise Moskova ve Kars düzenlemeleri izledi. Güneyde Maraş, Urfa ve Antep’te yerel direniş belirleyici oldu. Fransa ile 20 Ekim 1921’de Ankara Antlaşması imzalandı. Batıda Kuvâ-yi Milliye birliklerinden düzenli orduya geçiş, askerî komutanlık ile yerel kuvvetlerin yetkisini de yeniden şekillendirdi.', independence],
      ['Sakarya’dan Büyük Taarruz’a · 1921–1922',
        'İnönü muharebelerinin ardından Kütahya ve Eskişehir’deki kayıplar Türk ordusunu Sakarya’nın doğusuna çekilmeye zorladı. 23 Ağustos–13 Eylül 1921 arasındaki Sakarya Muharebesi Yunan taarruzunu durdurdu. Ordu yaklaşık bir yıl yeniden hazırlandı. 26 Ağustos 1922’de başlayan Büyük Taarruz, 30 Ağustos’taki Başkomutanlık Meydan Muharebesi ve 9 Eylül’de İzmir’e girişle sonuçlandı.', ['Atatürk Araştırma Merkezi · Büyük Taarruz', 'https://atam.gov.tr/buyuk-taarruzun-baslangicinin-100-yil-donumu-kutlu-olsun/']],
      ['Cephe gerisi ve savaşın insani bedeli',
        'Ordunun yiyecek, giyecek, taşıma ve hayvan ihtiyacı büyük ölçüde ülke içinden karşılandı. Ağustos 1921’de Tekâlif-i Milliye emirleri bu kaynakların seferber edilmesini düzenledi. Kadınlar cemiyetler kurdu, yardım topladı, cephane taşıdı ve bazıları doğrudan mücadeleye katıldı. Uzun savaş yılları boyunca aileler kayıplar, yaralanmalar, yerinden edilme ve geçim darlığı yaşadı. Bu emeğin ve kayıpların kapsamı askerî harekât çizelgesinden çok daha genişti.', women],
      ['Mudanya’dan Lozan’a · 1922–1923',
        '11 Ekim 1922’deki Mudanya Mütarekesi silahlı çatışmayı sona erdiren diplomatik aşamayı başlattı ve Doğu Trakya’nın devrinin yolunu açtı. Meclis 1 Kasım’da saltanatı kaldırdı. Lozan’daki görüşmeler, savaşta elde edilen sonucu sınırlar, kapitülasyonlar, borçlar ve uluslararası tanınma başlıklarında müzakere etti. Barış antlaşması 24 Temmuz 1923’te imzalandı.', lausanne],
    ],
    sources: [losses, constitution],
  },
  'Cumhuriyet’in kuruluşu': {
    years: '1923–1938',
    introduction: '29 Ekim 1923, yeni yönetim biçiminin anayasal olarak ilan edildiği gündür. Cumhuriyet’in kurulması aynı zamanda savaşın ardından ülkeyi yeniden işler hâle getirme, devlet kurumlarını biçimlendirme ve yurttaşlığın kapsamını belirleme süreciydi.',
    sections: [
      ['Lozan, Ankara ve 29 Ekim',
        'Lozan Antlaşması 24 Temmuz 1923’te imzalandı. 13 Ekim’de Ankara başkent oldu. Hükûmetin oluşturulmasında yaşanan güçlüklerin ardından TBMM, 29 Ekim’de 1921 Anayasası’nı değiştiren 364 sayılı Kanun’u kabul ederek devletin yönetim şeklinin Cumhuriyet olduğunu ilan etti. Mustafa Kemal Paşa ilk cumhurbaşkanı seçildi. İsmet Paşa ilk Cumhuriyet hükûmetini kurdu.', constitution],
      ['Kurumların yeniden düzenlenmesi · 1924',
        '3 Mart 1924’te halifelik kaldırıldı ve Tevhid-i Tedrisat Kanunu ile eğitim kurumlarının idaresi yeniden düzenlendi. 20 Nisan’da yeni anayasa kabul edildi. Cumhurbaşkanlığı, Meclis ve hükûmet arasındaki ilişkiler daha ayrıntılı hükümlerle tanımlandı. Kurumların hukukî olarak değişmesiyle bu değişimin bütün ülkeye yayılması farklı zamanlar aldı.', constitution],
      ['Ekonomi, köy ve yeniden üretim',
        'Şubat 1923’te toplanan İzmir İktisat Kongresi’nde çiftçi, tüccar, sanayici ve işçi grupları savaş sonrası ekonominin önceliklerini tartıştı. Kırsal kesimin başlıca yüklerinden olan aşar 1925’te kaldırıldı. Bu karar tarımsal vergi yükünü azaltırken devlet gelirlerinin başka kaynaklarla karşılanmasını gerektirdi. Demiryolu, kredi ve sanayi yatırımları sonraki yıllarda yeniden yapılanmanın parçaları oldu.',
        ['Atatürk Ansiklopedisi · Aşarın kaldırılması', 'https://ataturkansiklopedisi.gov.tr/detay/11019/A%C5%9Far-Vergisinin-Kald%C4%B1r%C4%B1lmas%C4%B1']],
      ['Mübadele ve yeni hayatlar',
        '30 Ocak 1923 tarihli ayrı Türk-Yunan sözleşmesi, din esasına göre zorunlu nüfus mübadelesi öngördü. İstanbul Rumları ve Batı Trakya Müslümanları sözleşmedeki istisnalardı. Mübadele, ailelerin evlerini ve mesleklerini geride bırakmasını, yeni yerleşim yerlerinde barınma ve geçim kurmasını gerektirdi. Devletler arası bir düzenleme, limanların, kasabaların ve tarım bölgelerinin gündelik hayatını değiştirdi.', exchange],
      ['Yurttaşlık, eğitim ve siyasî haklar',
        'Türk Medenî Kanunu 1926’da kabul edildi. 1928’de yeni Türk harflerine geçildi ve yetişkinlere yönelik öğretim çalışmaları yürütüldü. Kadınlar 1930’da belediye seçimlerinde, 1934’te milletvekili seçimlerinde seçme ve seçilme hakkı kazandı. Okula, mesleğe ve siyasete erişimin gündelik hayatta yayılması ise yasaların kabulünden daha uzun bir süreçti.',
        ['TBMM · Kadınlara seçme ve seçilme hakkı veren kanunlar', 'https://cdn.tbmm.gov.tr/TbmmWeb/Yayinlar/Dosya/28b701d2-3d8a-4050-abf6-01866e9383db.pdf']],
      ['1930’larda diplomasi',
        'Cumhuriyet hükûmetleri komşularla ilişkileri barış antlaşmaları ve bölgesel anlaşmalarla düzenlemeye çalıştı. 1936 Montrö Boğazlar Sözleşmesi, Lozan’da kurulmuş Boğazlar rejimini değiştirdi ve Türkiye’nin askerî denetimini güçlendirdi. Göç, ticaret ve sınır güvenliği, diplomasinin iç hayatı doğrudan etkilediği alanlardı.',
        ['Dışişleri Bakanlığı · Montrö Boğazlar Sözleşmesi metni', 'https://diad.mfa.gov.tr/diad/50yil/montreux-ve-savas-oncesi-yillari-1935-1939.pdf']],
    ],
    sources: [parliament],
  },
  'Çok partili hayat ve yakın tarih': {
    years: '1924–1961 · Çok partili siyasetin erken dönemi',
    introduction: 'Cumhuriyet döneminde muhalefet partileri 1920’lerden itibaren ortaya çıktı. Sürekli ve rekabetçi çok partili siyasetin yerleşmesi ise seçim kurallarının, örgütlenme alanının ve iktidar-muhalefet ilişkilerinin değiştiği daha uzun bir süreçti.',
    sections: [
      ['İlk muhalefet girişimleri',
        'Terakkiperver Cumhuriyet Fırkası 1924’te kuruldu ve 1925’te kapatıldı. Serbest Cumhuriyet Fırkası 1930’da kuruldu, aynı yıl kendini feshetti. Bu iki deneyim, erken Cumhuriyet’te iktidar dışındaki siyasî örgütlenmenin imkânlarını ve sınırlarını görünür kıldı.', parliament46],
      ['Savaş yılları ve gündelik ekonomi',
        'Türkiye, İkinci Dünya Savaşı’nın büyük bölümünde savaş dışında kalırken geniş bir seferberlik sürdürdü. İşgücünün ve kamu kaynaklarının seferberliğe ayrılması, arz sıkıntıları ve fiyat artışları kentli ve kırsal aileleri farklı biçimlerde etkiledi. Savaş sonrasındaki siyasî rekabet, geçim ve ekonomik politika tartışmalarını da seçim gündemine taşıdı.', parliament46],
      ['1946 seçimleri',
        'Demokrat Parti 1946’da kuruldu. 21 Temmuz’daki genel seçime CHP’nin yanı sıra DP ve başka adaylar katıldı. Seçim tek dereceliydi fakat oyların açık verilmesi, sayımın kapalı yapılması ve denetimin idarî birimlerde kalması sonuçların tartışılmasına yol açtı.', elections],
      ['1950’de sandıkla iktidar değişimi',
        '14 Mayıs 1950 seçimi gizli oy, açık sayım ve yargı denetimiyle yapıldı. Demokrat Parti Meclis çoğunluğunu kazandı ve iktidar seçimle el değiştirdi. Bu dönüm noktasını anlamak için parti sonuçları kadar seçmenin oy kullanırken sahip olduğu güvenceler de önemlidir.', elections],
      ['1960 askerî müdahalesi ve yeni anayasa',
        '27 Mayıs 1960 askerî müdahalesi seçilmiş hükûmeti görevden uzaklaştırdı. Yassıada yargılamalarını ve 1961’de Adnan Menderes, Fatin Rüştü Zorlu ve Hasan Polatkan’ın idamlarını izleyen anayasal düzen, iki meclisli parlamento kurdu. Bu dönem, seçimle gerçekleşen iktidar değişiminin askerî vesayet tartışmalarını sona erdirmediğini gösterir.', elections],
    ],
    sources: [constitution],
  },
};
