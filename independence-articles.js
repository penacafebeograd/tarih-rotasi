const chronology = ['Millî Savunma Bakanlığı · Atatürk kronolojisi', 'https://ata.msb.gov.tr/Sayfa/SayfaGoster/ataturk-kronolojisi'];
const organization = ['Atatürk Ansiklopedisi · Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti',
  'https://www.ataturkansiklopedisi.gov.tr/detay/568/Anadolu-ve-Rumeli-M%C3%BCdafaa-i-Hukuk-Cemiyeti'];
const parliament = ['TBMM · Birinci Meclis tutanakları',
  'https://www5.tbmm.gov.tr/develop/owa/tutanak_dergisi_pdfler.yasama_yillari?v_donem=1&v_meclis=1'];
const war = ['TDV · Millî Mücadele', 'https://islamansiklopedisi.org.tr/milli-m%C3%BCcadele'];
const requisitions = ['Mehmet Kayıran · Tekâlif-i Milliye Emirleri ve Uygulanışı', 'https://dergipark.org.tr/tr/pub/aamd/article/750893'];
const women = ['Atatürk Ansiklopedisi · Anadolu Kadınları Müdafaa-i Vatan Cemiyeti',
  'https://ataturkansiklopedisi.gov.tr/detay/214/Anadolu-Kad%C4%B1nlar%C4%B1-M%C3%BCdafaa-i-Vatan-Cemiyeti'];
const dispatch = ['ABD diplomatik arşivi · 1 Kasım 1916 tarihli yazışma', 'https://history.state.gov/historicaldocuments/frus1916Supp/d1123'];
const genocide = ['ABD Holokost Anı Müzesi · 1915–1916 Ermeni Soykırımı',
  'https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth'];
const tverdokhlebov = ['Türk Tarih Kurumu kataloğu · Tverdohlebov’un Erzurum tanıklığı',
  'https://kutuphane.ttk.gov.tr/details?detailType=modal&id=547398&materialType=KT'];
const harbord = ['ABD diplomatik arşivi · Harbord heyetinin 1919 raporu',
  'https://history.state.gov/historicaldocuments/frus1919v02/d828'];

export const independenceArticles = {
  'Mustafa Kemal mücadeleyi nasıl örgütledi?': {
    years: '1919–1922',
    introduction: 'Mustafa Kemal Paşa, yerel direniş örgütleriyle askerî birlikleri ortak karar alabilen bir siyasî yapıda buluşturmaya çalıştı. Bunun için elindeki teftiş yetkisini, telgraf ağını, kongreleri, temsil heyetini ve ardından Meclis’in verdiği yetkileri farklı aşamalarda kullandı.',
    sections: [
      ['Müfettişlikten sivil önderliğe',
        '19 Mayıs 1919’da Samsun’a çıktığında Dokuzuncu Ordu Kıtaatı Müfettişi sıfatıyla askerî ve sivil makamlara ulaşabiliyordu. Havza’da işgallere karşı tepkilerin örgütlenmesini istedi. Amasya Genelgesi, yerel direnişi ülke çapında bir kongreye çağrıyla birleştirdi. İstanbul’la yetki çatışması derinleşince Temmuz’da askerlik görevinden ayrıldı. Erzurum Kongresi’ne sivil olarak katılması, örgütlenmenin artık makamından ziyade delegelerin ve komutanların desteğine dayandığını gösterir.', chronology],
      ['Erzurum ve Sivas’ta ortak temsil',
        'Erzurum Kongresi, doğu vilâyetlerinin güvenliği ve geleceği için kurulan örgütlerin girişimiyle toplandı. Burada bir Heyet-i Temsiliye seçildi. Sivas Kongresi’nde çeşitli Müdafaa-i Hukuk örgütleri Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti çatısı altında birleştirildi ve heyetin temsil alanı genişledi. Birleşme her yerde aynı hızda gerçekleşmedi. Örgütlerin yetkileri ve tüzükleri konusunda itirazlar çıktı, yerel kadrolarla görüşmeler sürdü.', organization],
      ['Telgraf, seçimler ve Ankara',
        'Heyet-i Temsiliye telgrafla vilâyetlere, kolordu komutanlarına ve yerel örgütlere ulaşıyor, kararları duyuruyor ve haber topluyordu. Ekim 1919’da İstanbul hükûmetiyle yapılan Amasya görüşmelerinde seçim ve Meclis’in toplanması ele alındı. Aralıkta Ankara’ya gelen heyet, Batı Anadolu cephesini ve İstanbul’daki gelişmeleri buradan izledi. İstanbul’un resmen işgalinden sonra yeni temsilcilerin seçilmesi çağrısı yapıldı ve 23 Nisan 1920’de Ankara’da Meclis açıldı.', parliament],
      ['Haberin örgütlenmesi',
        'Halide Edip ve Yunus Nadi Anadolu’ya geçerken haber ajansı fikrini geliştirdi. Mustafa Kemal’in talimatıyla Anadolu Ajansı 6 Nisan 1920’de çalışmaya başladı. Ajansın haberleri telgrafla Anadolu’ya dağıtıldı. İşgal altındaki İstanbul’dan gelen haberlerle cephede ve Ankara’da yaşananların halka ulaştırılması, askerî ve siyasî örgütlenmenin ayrı bir parçasıydı.',
        ['Anadolu Ajansı · Halide Edip, Yunus Nadi ve ajansın kuruluşu', 'https://www.aa.com.tr/tr/kurumsal-haberler/aanin-temelini-atan-iki-isim-halide-edip-adivar-ve-yunus-nadi-abalioglu/2198353']],
      ['Düzenli ordu, Meclis yetkisi ve ikmal',
        'Yerel birlikler işgalin ilk evresinde direnişi taşıdı. Düzenli orduya geçiş, birliklerin ortak komuta, eğitim ve ikmal düzenine alınmasını gerektirdi. Kütahya–Eskişehir yenilgisinden sonra Meclis, 5 Ağustos 1921’de Mustafa Kemal’e başkomutanlık yetkisi verdi. Tekâlif-i Milliye emirleri ile ilçelerde malzeme toplama ve taşıma düzeni oluşturuldu. Sakarya’dan sonra Büyük Taarruz’a kadar geçen süre, orduyu yeniden hazırlamak ve kaynak yaratmak için kullanıldı.', requisitions],
    ],
    sources: [war],
  },
  'Anadolu kadınlarının seferberliği': {
    years: '1919–1922',
    introduction: 'Kadınlar işgallere karşı kamuoyu oluşturdular, cemiyetler kurdular, hanelerin geçimini sürdürdüler ve cephenin taşıma, sağlık ve giyim ihtiyaçlarına katkıda bulundular. Örgütlü yardım, zorunlu seferberlik ve bireysel girişimler aynı savaşın farklı deneyimleriydi.',
    sections: [
      ['Miting kürsüsünden siyasî örgütlenmeye',
        'İzmir’in işgalinden sonra İstanbul’da Fatih, Kadıköy ve Sultanahmet’te yapılan mitinglerde Halide Edip konuştu. Mitingler işgalin protesto edilmesini ve farklı çevrelerin ortak bir talep etrafında toplanmasını sağladı. Kadınların kürsüde görünmesi, savaş haberlerinin ve siyasî taleplerin kamusal alanda nasıl yayıldığını gösterir.',
        ['Atatürk Ansiklopedisi · Millî Mücadele’de mitingler', 'https://ataturkansiklopedisi.gov.tr/detay/337/Mill%C3%AE-M%C3%BCcadele%E2%80%99de-Mitingler']],
      ['Sivas merkezli cemiyet ve taşra ağı',
        'Anadolu Kadınları Müdafaa-i Vatan Cemiyeti Sivas’ta kuruldu. Üyeleri işgalleri protesto eden telgraflar gönderdi, başka merkezlerde şubeler oluşturdu, bağış topladı ve askerler ile ihtiyaç sahibi aileler için yardım örgütledi. Bu ağ, kadınların yerel çevrelerini kullanarak bir şehirde toplanan parayı, malzemeyi ve bilgiyi başka merkezlere ulaştırabilmesini sağladı.', women],
      ['İnebolu’dan Ankara’ya cephane',
        'Denizden İnebolu’ya ulaşan cephane ve malzeme Kastamonu ve Çankırı üzerinden Ankara’ya taşındı. Kağnılar ve yük hayvanlarıyla yapılan nakliyeye kadınlar, çocuklar ve yaşlılar da katıldı. Yükü iskelede teslim almak, hava ve yol şartlarında korumak ve bir sonraki noktaya ulaştırmak, depo ile cephe arasında düzenli emek gerektiriyordu.',
        ['Kültür ve Turizm Bakanlığı · Tarihî İstiklâl Yolu', 'https://cankiri.ktb.gov.tr/TR-242668/tarihi-istiklal-yolu.html']],
      ['Ev, atölye ve cephe arasındaki emek',
        'Kadınlar yiyecek ve giyecek hazırladı, yardım cemiyetlerinde ve cephane imalathanelerinde çalıştı, göçmenlere ve yetimlere destek oldu. Bazıları silahlı mücadeleye de katıldı. Ağustos 1921 emirlerinin hanelere giyecek verme yükümlülüğü getirmesi, ev içindeki üretimin savaş ekonomisine nasıl bağlandığının somut bir örneğidir. Hanelerin yoksulluk ve işgücü kaybı altında yürüttüğü bu işlerin tamamı kayıtlarda isim isim görünmez.', requisitions],
    ],
    sources: [women, ['Atatürk Ansiklopedisi · Halide Edip Adıvar', 'https://ataturkansiklopedisi.gov.tr/detay/600/Halide-Edip-Ad%C4%B1var-%281882-1964%29']],
  },
  '1915, sivil kayıplar ve Doğu Cephesi': {
    years: '1914–1921',
    introduction: 'Doğu Anadolu ve Kafkasya’da 1915 tehciri, Rus ordusunun çekilişi sonrasındaki sivil saldırıları ve 1920 Ankara–Ermenistan savaşı farklı yıllarda, farklı karar vericiler ve güçler eliyle yaşandı. Olayların bağlantısını anlamak için kaynakların hangi yeri, tarihi ve failleri anlattığına bakmak gerekir.',
    sections: [
      ['1915–1916 · Tehcir ve Ermeni sivillerin kitlesel ölümü',
        'Osmanlı İttihat ve Terakki yönetimi savaş sırasında Ermeni nüfusu hedef alan bir zorunlu sevk politikası uyguladı. Kadınlar, çocuklar ve yaşlılar da konvoylara çıkarıldı. Katliamlar, saldırılar, açlık, susuzluk ve hastalık kitlesel ölümlere yol açtı. Osmanlı arşiv belgeleri, çağdaş diplomatik raporlar ve hayatta kalanların tanıklıklarını birlikte değerlendiren geniş tarihçilik literatürü bu süreci Ermeni Soykırımı olarak nitelendirir.', genocide],
      ['Belgeler ve resmî tutum',
        'ABD Dışişleri’nin 1 Kasım 1916 tarihli yazışması, sistematik sevki ve ölümleri kayda geçiriyor, Osmanlı hükûmetinin niyetine ilişkin dönemin diplomatik değerlendirmesini aktarıyor. Türkiye Cumhuriyeti Dışişleri Bakanlığı ise tehciri savaş güvenliği gerekçesiyle açıklıyor ve soykırım nitelemesini reddediyor. Diplomatik belge, devletin bugünkü resmî tutumu ve tarihçilerin çok sayıda belgeyi karşılaştırarak ulaştığı değerlendirme farklı kaynak türleridir.', dispatch],
      ['1917 sonu–1918 · Müslüman sivillere saldırılar',
        'Rus ordusunun geri çekilmesiyle Erzincan ve Erzurum çevresinde askerî denetim değişti. Bölgede görev yapan Rus subayı Vladimir Tverdohlebov’un tanıklığı, bazı Ermeni silahlı birliklerinin Müslüman sivilleri öldürdüğünü ve yağmalamaları anlatır. Erzincan ve Erzurum saldırılarına ilişkin Osmanlı kayıtları da araştırmalarda yayımlanmıştır. Tanıklıklar belirli yer ve olayları belgelemek için kullanılır. Bölgenin tamamına ilişkin kesin kayıp sayısı bu kayıtlardan tek başına çıkarılamaz.',
        ['Atatürk Üniversitesi yayını · 1918’de Erzincan ve Erzurum üzerine arşiv çalışması', 'https://dergipark.org.tr/en/pub/ataunisosbil/article/38741']],
      ['1919 · Yerinden edilenler ve yetimler',
        'Doğu Anadolu ve Kafkasya üzerinden geçen Amerikan Harbord heyeti, 1919’da Ermeni mültecilerin yaşadığı ağır koşulları ve hem Türk hem Ermeni yetimlerin yardım kurumlarında bulunduğunu kaydetti. Rapor, heyetin gördüklerini, kendisine aktarılan bilgileri ve tahminlerini bir araya getirir. Bu gözlemler savaşın sivil sonuçlarını gösterir. Saldırılara ilişkin sorumluluk ise somut olay ve failler üzerinden değerlendirilir.', harbord],
      ['1920–1921 · Ankara, Ermenistan ve sınır antlaşmaları',
        '1920’de TBMM hükûmeti ile o dönemin Ermenistan Cumhuriyeti arasında savaş yaşandı. Kâzım Karabekir’in komuta ettiği Doğu Cephesi kuvvetleri Sarıkamış ve Kars’ı aldı. Aralık 1920’de Gümrü Antlaşması imzalandı. Ermenistan’ın Sovyetleşmesinden sonra Ankara, 1921’de Moskova ve Kars antlaşmalarıyla doğu sınırının hukukî çerçevesini belirledi. Bu askerî ve diplomatik süreç, 1915’te Osmanlı Ermeni sivillerine uygulanan politikanın sorumluluğundan ayrı incelenir.',
        ['TDV · Kâzım Karabekir ve Doğu Cephesi', 'https://islamansiklopedisi.org.tr/kazim-karabekir']],
    ],
    sources: [tverdokhlebov,
      ['1914–1918 Online · Osmanlı İmparatorluğu’nda azınlıklar ve savaş',
        'https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/960936/pdf/1914-1918-Online-minorities_ottoman_empiremiddle_east-2019-03-19-V1.1.pdf'],
      war, ['T.C. Dışişleri Bakanlığı · 1915 olaylarına ilişkin resmî tutum', 'https://www.mfa.gov.tr/questions.en.mfa']],
  },
};
