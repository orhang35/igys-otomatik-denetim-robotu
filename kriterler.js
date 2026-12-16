/**
 * ============================================================================
 * YEĞİTEK / İGYS E-İçerik Senaryo Denetleme Robotu
 * MEB Müfredatı ve Resmi İGYS İnceleme-Değerlendirme Kriterleri (kriterler.js)
 * ============================================================================
 *
 * Eşleşme Yapısı:
 * - Tüm Uzmanlık Alanları (Ortak) : Bölüm 1 (Anayasa ve Diğer Mevzuata Uygunluğu)
 * - Alan Uzmanı                   : Bölüm 1 + Bölüm 2 (Bilimsel Yeterliği)
 * - Ölçme Değerlendirme Uzmanı    : Bölüm 1 + Bölüm 5 (Ölçme ve Değerlendirme Sürecinin Uygunluğu)
 * - Rehberlik Uzmanı              : Bölüm 1 + Bölüm 3 (Programın Amaç ve Kapsamı) + Bölüm 4 (Bütünleşik Yapı)
 * - Dil Bilgisi Uzmanı            : Bölüm 1 + Bölüm 6 (Dil ve Anlatım Yönünden Yeterliği)
 * - Görsel Uzmanı                 : Bölüm 1 + Bölüm 7 (Görsel Tasarım ve İçerik Tasarımının Uygunluğu)
 * - Bilişim Uzmanı                : Bölüm 1 + Bölüm 8 (Elektronik İçeriklerin Kapsam ve Tasarımı)
 * ============================================================================
 */

window.MEB_MUFREDAT = {
  ilkokul: {
    id: "ilkokul",
    ad: "İlkokul",
    altBaslik: "1 - 4. Sınıflar",
    aciklama: "Temel eğitim başlangıç düzeyi ve somut işlemler dönemi e-içerikleri",
    dersler: [
      "Türkçe",
      "Matematik",
      "Hayat Bilgisi",
      "Fen Bilimleri",
      "Sosyal Bilgiler",
      "İngilizce",
      "Din Kültürü ve Ahlak Bilgisi",
      "Görsel Sanatlar",
      "Müzik",
      "Oyun ve Fiziki Etkinlikler"
    ]
  },
  ortaokul: {
    id: "ortaokul",
    ad: "Ortaokul",
    altBaslik: "5 - 8. Sınıflar",
    aciklama: "Temel eğitim ikinci kademe ve analitik düşünme düzeyi e-içerikleri",
    dersler: [
      "Türkçe",
      "Matematik",
      "Fen Bilimleri",
      "Sosyal Bilgiler",
      "T.C. İnkılap Tarihi ve Atatürkçülük",
      "İngilizce",
      "Din Kültürü ve Ahlak Bilgisi",
      "Bilişim Teknolojileri ve Yazılım",
      "Teknoloji ve Tasarım",
      "Görsel Sanatlar",
      "Müzik"
    ]
  },
  lise: {
    id: "lise",
    ad: "Lise",
    altBaslik: "9 - 12. Sınıflar",
    aciklama: "Ortaöğretim düzeyi ve soyut/akademik beceri odaklı e-içerikler",
    dersler: [
      "Türk Dili ve Edebiyatı",
      "Matematik",
      "Fizik",
      "Kimya",
      "Biyoloji",
      "Tarih",
      "Coğrafya",
      "Felsefe",
      "İngilizce",
      "Din Kültürü ve Ahlak Bilgisi",
      "Bilgisayar Bilimi",
      "Sağlık Bilgisi ve Trafik Kültürü"
    ]
  }
};

// ============================================================================
// BÖLÜM 1: ANAYASA VE DİĞER MEVZUATA UYGUNLUĞU (Tüm Uzmanlık Alanlarına Ortak)
// ============================================================================
const BOLUM_1_MEVZUAT = [
  {
    kod: "1.1.1",
    bolum: "1.1. Genel",
    baslik: "Anayasa, Uluslararası Anlaşmalar ve Mevzuata Uygunluk",
    aciklama: "Senaryo; Anayasa, milletlerarası anlaşmalar, 1739 sayılı Millî Eğitim Temel Kanunu'nun genel amaç ve temel ilkeleri ile Türk Bayrağı Kanunu'na tam uyumlu olmalı; temel insan haklarını, eşitlik ilkesini, demokratik-laik-sosyal hukuk devleti bilincini ve millî-ahlaki-manevi değerleri desteklemelidir."
  },
  {
    kod: "1.1.2",
    bolum: "1.1. Genel",
    baslik: "Hazırlayanlara Ait Kimlik Belirleyici Unsur Bulunmaması",
    aciklama: "İçeriğin hiçbir bölümünde hazırlayan kişi veya kurumlara ait isim, ünvan, logo, sembol ya da kimlik belirtici herhangi bir işaret yer almamalıdır."
  },
  {
    kod: "1.2.1",
    bolum: "1.2. Millî Güvenlik",
    baslik: "Terör Örgütleriyle İrtibatlı/İltisaklı Unsur Bulunmaması",
    aciklama: "Senaryoda terör örgütleriyle ilişkili veya çağrışım yapabilecek hiçbir yazılı/görsel öge, ifade ya da ima bulunmamalıdır."
  },
  {
    kod: "1.2.2",
    bolum: "1.2. Millî Güvenlik",
    baslik: "Millî Menfaatlere ve Uluslararası Konuma Zarar Vermeme",
    aciklama: "Türkiye Cumhuriyeti'ni uluslararası alanda zor durumda bırakacak veya millî menfaatlere aykırı düşecek içeriklere yer verilmemelidir."
  },
  {
    kod: "1.3.1",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Eşitlikçi, Çoğulcu ve Kapsayıcı Tasarım",
    aciklama: "Irk, renk, dil, din, siyasi görüş, etnik köken veya mülkiyet ayrımı gözetmeksizin evrensel insan hakları, çoğulculuk ve toplumsal temsiliyet ilkeleri korunmalı; hak ve özgürlükleri ihlal eden unsurlar yer almamalıdır."
  },
  {
    kod: "1.3.2",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "İnanç, İfade Özgürlüğü ve Toplumsal Barış",
    aciklama: "Din ve vicdan hürriyeti, düşünce özgürlüğü, adalet ve insan onuru gözetilmeli; rol, statü ve kuşaklar arası çatışma yaratacak ya da toplumsal kesimlerin inanç/görüşlerini küçümseyecek anlatımlar bulunmamalıdır."
  },
  {
    kod: "1.3.3",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Tarafsızlık ve Etiketleyici İfadelerden Kaçınma",
    aciklama: "Kişi ve toplulukları aşağılayan, dışlayan, etiketleyen veya aşırı yücelten ifadeler; kültürel/yöresel/mezhepsel genellemeler, gelir düzeyi kinayeleri, mesleki küçümseme ve cinsiyet temelli kalıp yargılar yer almamalıdır."
  },
  {
    kod: "1.3.4",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Kadın ve Erkek Temsilinde Makul Denge",
    aciklama: "Örnek ve karakterlerde içeriğin bütününde dengeli kadın-erkek dağılımı gözetilmeli; müfredatla uyumlu biçimde kadın hakları ve kadınların tarihsel/güncel başarıları pozitif biçimde temsil edilmelidir."
  },
  {
    kod: "1.3.5",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Engelli Bireylere Yönelik Kısıtlayıcı Genelleme Yapılmaması",
    aciklama: "Engelli bireyleri genelleme yoluyla belirli kısıtlamalara indirgeyen ifade ve görsel betimlemeler kullanılmamalıdır."
  },
  {
    kod: "1.3.6",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Engellilik Konusunda Pozitif Temsil ve Farkındalık",
    aciklama: "Ünite/tema bağlamına uygun olarak örneklerde ve karakterlerde farklı engel durumlarına yönelik yazılı, görsel ve işitsel unsurlarla engelli bireylerin günlük yaşamına pozitif yer verilmelidir."
  },
  {
    kod: "1.3.7",
    bolum: "1.3. Eşitlik ve Kapsayıcılık",
    baslik: "Çocuk Haklarına Uygunluk",
    aciklama: "Yaşama, gelişim, korunma ve katılım hakları ile çocuğun yüksek yararı ve ayrımcılık yapmama ilkelerine aykırı yazılı veya görsel hiçbir unsur bulunmamalıdır."
  },
  {
    kod: "1.4.1",
    bolum: "1.4. Millî ve Manevi Değerler",
    baslik: "Adalet Bilinci, Ahlaki Değerler ve Millî Birlik",
    aciklama: "İçerik, öğrencilerin adalet ve hakkaniyet duygusunu, ahlaki değerleri benimsemelerini ve millî birlik-beraberlik sorumluluğunu içselleştirmelerini desteklemelidir."
  },
  {
    kod: "1.4.2",
    bolum: "1.4. Millî ve Manevi Değerler",
    baslik: "Toplumsal Hassasiyetler ve Hayat Tarzı Uyumu",
    aciklama: "Millî ve manevi değerler ile toplumsal hassasiyetler gözetilmeli; toplumun giyim ve yaşam biçimi gerçeğe uygun yansıtılmalıdır."
  },
  {
    kod: "1.4.3",
    bolum: "1.4. Millî ve Manevi Değerler",
    baslik: "Fal ve Batıl İnanç Bulunmaması",
    aciklama: "Senaryoda fal, batıl inanç ve benzeri bilimdışı unsurlara yer verilmemelidir."
  },
  {
    kod: "1.5.1",
    bolum: "1.5. Güvenli ve Etik İçerik",
    baslik: "Bağımlılık, Şiddet, Müstehcenlik ve Zararlı Unsurlardan Arınma",
    aciklama: "Bağımlılık özendirici ögeler, korku, şiddet, hakaret, aşağılama, müstehcenlik, piyango/çekiliş/ikramiye unsurları ve yaş seviyesine uymayan olumsuz rol model/semboller açık veya örtük biçimde bulunmamalıdır."
  },
  {
    kod: "1.5.2",
    bolum: "1.5. Güvenli ve Etik İçerik",
    baslik: "Fiziksel Gelişim ve Beden Sağlığını Koruma",
    aciklama: "Öğrencilerin fiziksel gelişimini ve beden sağlığını tehlikeye atacak veya olumsuz etkileyecek davranış ve ögelere yer verilmemelidir."
  },
  {
    kod: "1.5.3",
    bolum: "1.5. Güvenli ve Etik İçerik",
    baslik: "Zorbalıkla Mücadele Farkındalığı",
    aciklama: "Ünite/tema bağlamı ve öğrenme çıktıları açısından eğitsel olarak uygun olduğunda psikolojik, fiziksel, sözlü ve siber zorbalıkla mücadeleyi destekleyen unsurlara yer verilmelidir."
  },
  {
    kod: "1.6.1",
    bolum: "1.6. Kişisel Verilerin Korunması",
    baslik: "KVKK Uyumu ve Veri Gizliliği",
    aciklama: "Kimliği belirlenebilir gerçek kişilere ait veriler (fotoğraf, ses, video vb.) izinsiz kullanılmamalı; kişisel veri toplama, kaydetme, depolama, gereksiz izin isteme veya ajanlı/ajansız iz takibi öngörülmemelidir."
  },
  {
    kod: "1.7.1",
    bolum: "1.7. Reklam Unsurları",
    baslik: "Ticari Reklam ve Haksız Rekabet Yasağı",
    aciklama: "İçerikte haksız rekabete yol açabilecek lehte/aleyhte reklam, manipülasyon, ticari marka yönlendirmesi veya ticari çağrışım bulunmamalıdır."
  },
  {
    kod: "1.8.1",
    bolum: "1.8. Telif ve İntihal",
    baslik: "5846 Sayılı FSEK ve Telif Haklarına Uygunluk",
    aciklama: "Tüm metin, görsel, ses ve video bileşenlerinde telif ve lisans koşullarına uyulmalı; kaynaksız alıntı veya izinsiz kopyalama yapılmamalı, ders kitapları veya eğitim araçları kaynak gösterilip bunlardan alıntı yapılmamalıdır."
  },
  {
    kod: "1.8.2",
    bolum: "1.8. Telif ve İntihal",
    baslik: "Yapay Zekâ Kullanımının Beyanı",
    aciklama: "İçeriğin hangi aşamasında yapay zekâ araçlarından yararlanıldığı açıkça belirtilmeli; yapay zekâ üretimi metin, görsel, video vb. unsurlar için kaynakçada 'Yapay zekâ tarafından üretilmiştir.' ibaresi yer almalıdır."
  },
  {
    kod: "1.9.1",
    bolum: "1.9. Çevre ve Sürdürülebilir Yaşam",
    baslik: "Çevre Bilincine Aykırı Unsur Bulunmaması",
    aciklama: "İçerikte çevre bilincine zarar verecek veya aykırı mesaj taşıyacak yazılı ya da görsel herhangi bir öge yer almamalıdır."
  },
  {
    kod: "1.9.2",
    bolum: "1.9. Çevre ve Sürdürülebilir Yaşam",
    baslik: "Çevre Bilinci ve Sürdürülebilirliğin Teşviki",
    aciklama: "Öğretim programıyla uyumlu ölçüde çevre bilinci, sürdürülebilirlik, iklim değişikliği, doğal kaynakların korunması ve yeşil dönüşüm temaları yazılı, görsel veya işitsel olarak desteklenmelidir."
  },
  {
    kod: "1.9.3",
    bolum: "1.9. Çevre ve Sürdürülebilir Yaşam",
    baslik: "Hayvan Haklarına Uygunluk",
    aciklama: "İçerikte hayvan haklarına aykırılık oluşturacak hiçbir yazılı veya görsel unsur bulunmamalıdır."
  }
];

// ============================================================================
// BÖLÜM 2: BİLİMSEL YETERLİĞİ (Alan Uzmanı)
// ============================================================================
const BOLUM_2_BILIMSEL = [
  {
    kod: "2.1.1",
    bolum: "2.1. Bilimsellik",
    baslik: "Bilimsellik İlkesi, Güncellik ve Tutarlılık",
    aciklama: "İçerik geçerli, güvenilir, güncel ve nesnel kaynaklara dayanmalı; kavram yanılgısı, hatalı genelleme veya çelişki içermemeli; görüş/kanaatlerin kaynağı belirtilmeli, genel kabul görmüş çeviriler ile güncel veri/işaretler tutarlı kullanılmalıdır."
  },
  {
    kod: "2.1.2",
    bolum: "2.1. Bilimsellik",
    baslik: "Bilgi Hatası ve Eksikliği Bulunmaması",
    aciklama: "Konu anlatımı, tanım, örnek, simülasyon, animasyon, video, seslendirme, etkinlik, deney, şema, grafik, tablo, terim, sembol ve kısaltmaların tamamı bilgi hatasından ve eksikliğinden arınmış olmalıdır."
  },
  {
    kod: "2.2.1",
    bolum: "2.2. Metin, Görsel ve Ses Uyumu",
    baslik: "Yazılı, Görsel ve İşitsel Unsurların Bütünlüğü",
    aciklama: "Görsel (grafik, harita vb.), işitsel (seslendirme, video) ve yazılı (alt yazı, açıklama, konuşma balonu) bileşenler konu, yer, zaman ve olay açısından birbiriyle tam uyumlu ve çelişkisiz olmalıdır."
  },
  {
    kod: "2.2.2",
    bolum: "2.2. Metin, Görsel ve Ses Uyumu",
    baslik: "Görsel Alt Yazılarının Doğruluğu ve Eksiksizliği",
    aciklama: "Açıklama gerektiren görsellerin alt yazıları görselle uyumlu, kısa, öz ve doğru numaralandırılmış olmalı; görseldeki eserlerin adı, sanatçısı, dönemi ve sergilendiği yer gibi bilgiler belirtilmelidir."
  },
  {
    kod: "2.3.1",
    bolum: "2.3. Kavram ve Terimlerin Kullanımı",
    baslik: "Alana Özgü Kavram, Terim ve Birim Standardı",
    aciklama: "Alana özgü özel isim, terim, simge, birim ve sabitlerin yazımında öncelikle Kurulca yayımlanan yazım kılavuzları; bunlarda yoksa sırasıyla öğretim programı, TDK Bilim ve Sanat Terimleri Ana Sözlüğü, kabul görmüş alan sözlükleri ve SI birimleri esas alınmalıdır."
  },
  {
    kod: "2.4.1",
    bolum: "2.4. Orijinal Metinler",
    baslik: "Alıntıların Orijinaline Sadık Verilmesi",
    aciklama: "Alıntılar eserin aslına uygun olmalı; seviye/süre gereği kısaltma yapılmışsa bağlam koparılmadan metin altında belirtilmeli ve yazarın üslubundan veya dönemsel özelliklerden doğan yazım-noktalama farkları hata sayılmamalıdır."
  },
  {
    kod: "2.5.1",
    bolum: "2.5. Yazar Biyografileri",
    baslik: "Yazar ve Şair Biyografilerinde Sınıf Seviyesi Uyumu",
    aciklama: "İlkokul Türkçe içeriklerinde yazar/şair biyografilerine yer verilmemeli; diğer kademelerde biyografi veriliyorsa sanatçının edebî yönü ve eserleri öne çıkarılmalıdır."
  },
  {
    kod: "2.6.1",
    bolum: "2.6. Sözlük",
    baslik: "Sözlük Hazırlama İlkeleri ve Seviye Uygunluğu",
    aciklama: "E-içerikte sözlük yer alıyorsa güncel TDK sözlükleri esas alınmalı (TDK'de yoksa kaynaklı alan sözlükleri), anlamlar sınıf düzeyine ve bağlama uygun biçimde açıkça verilmelidir."
  },
  {
    kod: "2.7.1",
    bolum: "2.7. Kaynak Gösterimi",
    baslik: "Standart ve Tutarlı Kaynakça Oluşturma",
    aciklama: "Metin içi, dipnot ve kaynakçada tek ve tutarlı bir atıf sistemi kullanılmalı, atıf sisteminin adı kaynakça sonunda belirtilmeli ve kullanılan tüm yazılı/görsel/dijital kaynaklar senaryoda eksiksiz yer almalıdır."
  },
  {
    kod: "2.7.2",
    bolum: "2.7. Kaynak Gösterimi",
    baslik: "Kaynakların Doğru, Eşleştirilmiş ve Erişilebilir Olması",
    aciklama: "Kaynakça-içerik eşleşmesi eksiksiz olmalı; basın/genel ağ alıntılarında yalnızca 'Genel ağdan/Basından alınmıştır.' ifadesi kullanılmalı, tam URL ve erişim tarihi ile ekran/bölüm/zaman damgası eşleştirmesi ve gerekli okunuş/üslup dipnotları verilmelidir."
  },
  {
    kod: "2.7.3",
    bolum: "2.7. Kaynak Gösterimi",
    baslik: "Güvenli Genel Ağ Kaynağı Kullanımı",
    aciklama: "Güvenli hizmet kapsamına uymayan veya güvenirliği şüpheli internet siteleri kaynak olarak kullanılmamalı ve bunlardan alıntı yapılmamalıdır."
  },
  {
    kod: "2.7.4",
    bolum: "2.7. Kaynak Gösterimi",
    baslik: "Meallerin Güncelliği ve Resmi Kaynağı",
    aciklama: "İçerikte yer alan Kur'an mealleri Diyanet İşleri Başkanlığından alınmalı ve güncel olmalıdır."
  }
];

// ============================================================================
// BÖLÜM 3: EĞİTİM VE ÖĞRETİM PROGRAMININ AMAÇ VE KAPSAMINA UYGUNLUĞU (Rehberlik)
// ============================================================================
const BOLUM_3_PROGRAM_AMAC = [
  {
    kod: "3.1.1",
    bolum: "3.1. Eğitim ve Öğretim Programıyla Uyumluluk",
    baslik: "Öğretim Programı Çerçevesi, Öğrenme Çıktıları ve Köprü Kurma",
    aciklama: "İçerik amaç bakımından açık ve öğretim programına uygun olmalı; ilgili ünite/tema/öğrenme alanının içerik çerçevesi, öğrenme çıktıları ve süreç bileşenleriyle örtüşmeli, program dışı gereksiz ayrıntı içermemeli ve köprü kurma bölümleri temel kabullere göre yapılandırılmalıdır."
  },
  {
    kod: "3.2.1",
    bolum: "3.2. Anlaşılırlık ve Tutarlılık",
    baslik: "Açık, Tartışmasız ve Kendi Kendine Öğrenilebilir Yapı",
    aciklama: "İçerik belirsizliğe ve tartışmaya yol açmayacak biçimde net olmalı; öğrencinin başkasının yardımı olmadan kendi başına anlayıp öğrenebileceği yapıda sunulmalıdır."
  },
  {
    kod: "3.2.2",
    bolum: "3.2. Anlaşılırlık ve Tutarlılık",
    baslik: "Konu Alanı Bütünlüğü ve Birimler Arası Tutarlılık",
    aciklama: "Konu anlatımı, ölçme-değerlendirme ve diğer tüm birimler kendi içinde ve birbirleriyle tutarlı olmalı; birden çok içeriğin birleştirilmesi veya uzun çıktılarda amaç, kapsam ve akış bütünlüğü korunmalıdır."
  },
  {
    kod: "3.3.1",
    bolum: "3.3. Hedef Kitleye Uygunluk",
    baslik: "Yaş, Hazır Bulunuşluk ve Sınıf Seviyesine Pedagojik Uyum",
    aciklama: "İçerik öğrencinin yaşına, hazır bulunuşluk düzeyine ve sınıf seviyesine uygun pedagojik bir yaklaşımla hazırlanmalıdır."
  },
  {
    kod: "3.4.1",
    bolum: "3.4. Öğrenme-Öğretme Süreci",
    baslik: "Programın Öğrenme-Öğretme İlkelerine Uygunluk",
    aciklama: "Senaryo, ilgili öğretim programının öğrenme-öğretme uygulamaları bölümünde tanımlanan eğitim ve öğretim ilkeleri esas alınarak oluşturulmalıdır."
  },
  {
    kod: "3.4.2",
    bolum: "3.4. Öğrenme-Öğretme Süreci",
    baslik: "Farklı Öğrenme Stratejileri ve Stillerini Destekleme",
    aciklama: "İçerik bağımsız ve iş birlikli öğrenmeyi, farklı öğrenme stratejilerini, beceri uygulamalarını, araştırma-incelemeyi ve günlük yaşam problemlerine çözüm üretmeyi destekleyen etkinliklerle zenginleştirilmelidir."
  },
  {
    kod: "3.4.3",
    bolum: "3.4. Öğrenme-Öğretme Süreci",
    baslik: "Yöntem-Teknik Uyumu ve Erdem-Değer-Eylem Çerçevesi",
    aciklama: "Strateji, yöntem ve teknikler dersin niteliğine uygun olmalı; sosyal-duygusal öğrenme, okuryazarlık, alan/kavramsal beceriler ile 'Erdem-Değer-Eylem Çerçevesi' kapsamındaki değerlerin gelişimini desteklemelidir."
  },
  {
    kod: "3.4.4",
    bolum: "3.4. Öğrenme-Öğretme Süreci",
    baslik: "Mantıklı, İlgi Çekici ve Motive Edici Senaryo Kurgusu",
    aciklama: "Senaryo merak uyandırıcı ve motive edici olmalı; içeriğin türüne uygun aktif katılımı teşvik eden etkileşimli ögeler içermeli, ses ve video süreleri amaca uygun planlanmalıdır."
  }
];

// ============================================================================
// BÖLÜM 4: EĞİTİM VE ÖĞRETİM PROGRAMININ BÜTÜNLEŞİK YAPISINA UYGUNLUĞU (Rehberlik)
// ============================================================================
const BOLUM_4_BUTUNLESIK_YAPI = [
  {
    kod: "4.1.1",
    bolum: "4.1. Bütüncül Eğitim Yaklaşımına Uygunluk",
    baslik: "Bilgi, Beceri, Eğilim, Değer ve Disiplinler Arası Bütünlük",
    aciklama: "İçerik; öğretim programında öngörülen eğilimleri, disiplinler arası ilişkileri, bütüncül eğitim yaklaşımını, sosyal-duygusal öğrenme becerilerini, Erdem-Değer-Eylem Çerçevesini ve sistem okuryazarlığını destekleyecek şekilde hazırlanmalıdır."
  }
];

// ============================================================================
// BÖLÜM 5: ÖLÇME VE DEĞERLENDİRME SÜRECİNİN UYGUNLUĞU (Ölçme Değerlendirme)
// ============================================================================
const BOLUM_5_OLCME = [
  {
    kod: "5.1.1",
    bolum: "5.1. Ölçme Araçlarının Niteliği ve Temel İlkeler",
    baslik: "Ölçme ve Değerlendirme Etkinliklerinin Hatasız ve Eksiksiz Olması",
    aciklama: "İçerikte yer alan tüm ölçme ve değerlendirme etkinlikleri kurgu, işlem ve içerik bakımından eksiksiz ve hatasız olmalıdır."
  },
  {
    kod: "5.1.2",
    bolum: "5.1. Ölçme Araçlarının Niteliği ve Temel İlkeler",
    baslik: "Temel Ölçme İlkeleri ve Madde Yazım Kurallarına Uygunluk",
    aciklama: "Yönergeler, soru kökleri ve öncüller net olmalı; cevap örüntüsü, 'Hepsi/Hiçbiri/Tümü', belirsiz sıklık zarfları, yazım yanlışıyla çeldirici veya sorular arası ipucu bulunmamalı; seçenek sıralaması (alfabetik/sayısal), olumsuz ifade vurgusu, açık uçlu sınırlılığı, tek özellikli D/Y kuralı ve eşleştirmede fazla cevap seçeneği ile aynı sayfada yer alma kurallarına uyulmalıdır."
  },
  {
    kod: "5.1.3",
    bolum: "5.1. Ölçme Araçlarının Niteliği ve Temel İlkeler",
    baslik: "Cevap Anahtarının Eksiksiz ve Hatasız Olması",
    aciklama: "Tüm ölçme sorularının yanıtları hatasız biçimde (soruları tekrarlamadan yalnızca cevaplar olarak) senaryoda yer almalı; açık uçlu sorular için öğrencinin karşılaştırma yapabileceği örnek cevaplar verilmelidir."
  },
  {
    kod: "5.1.4",
    bolum: "5.1. Ölçme Araçlarının Niteliği ve Temel İlkeler",
    baslik: "Türkçe ve Yabancı Dil Derslerinde Temel Dil Becerilerini Ölçme",
    aciklama: "Dil derslerindeki ölçme etkinlikleri ilgili ünite/temadaki dil becerilerini desteklemeli; ilkokul düzeyinde dinleme, konuşma, okuma ve yazma becerilerini izleyip geliştiren ölçme araçlarına yer verilmelidir."
  },
  {
    kod: "5.2.1",
    bolum: "5.2. Ölçme Sürecinin Öğretim Programına Uygunluğu",
    baslik: "Öğrenme Kanıtları ve Süreç Bileşenleriyle Uyum",
    aciklama: "Ölçme etkinlikleri ilgili ünite/temanın öğrenme kanıtları ve öğrenme-öğretme uygulamaları bölümlerini esas almalı; içerikteki tüm öğrenme çıktılarını, program sınırlılıklarını gözeterek beceri ve süreç odaklı biçimde karşılamalıdır."
  },
  {
    kod: "5.3.1",
    bolum: "5.3. Ön Değerlendirme ve Pekiştirme Araçları",
    baslik: "Ön Öğrenmeleri Belirleme, Hazırlama ve Pekiştirme",
    aciklama: "Temel kabulleri hatırlatan, merak uyandıran hazırlayıcı ön değerlendirme etkinliklerine ve sınıf düzeyine uygun farklı soru türleriyle öğrenilenleri uygulama/pekiştirme araçlarına yeterli oranda yer verilmelidir."
  },
  {
    kod: "5.4.1",
    bolum: "5.4. Geri Bildirim",
    baslik: "Yapıcı, Çok Yönlü ve Öğrenmeyi Yönlendiren Geri Bildirim",
    aciklama: "Etkileşimli etkinliklerde uygun süre ve sıklıkta, yapıcı, öz güven destekleyici ve çoklu formatlı (metin/ses/görsel) dönütler verilmeli; yalnızca doğru/yanlış demek yerine açıklayıcı ipuçları sunulmalı ve en fazla üç deneme sonunda doğru cevaplara erişim sağlanmalıdır."
  },
  {
    kod: "5.5.1",
    bolum: "5.5. Zorluk Düzeyi ve Çeşitlilik",
    baslik: "Ölçme Yöntem, Teknik ve Soru Türlerinde Çeşitlilik",
    aciklama: "Yetenek farklılıkları, özel gereksinimler ve öğrenme profilleri gözetilerek öz değerlendirmeye fırsat veren; çoktan seçmeli, açık uçlu, eşleştirme, D/Y, boşluk doldurma gibi çeşitli soru türleri ve görsel/tablo/grafik destekli maddeler dengeli kullanılmalıdır."
  },
  {
    kod: "5.5.2",
    bolum: "5.5. Zorluk Düzeyi ve Çeşitlilik",
    baslik: "Basitten Karmaşığa ve Kolaydan Zora Kademeli Düzen",
    aciklama: "Ölçme soruları ve etkinlikler öğrenme hedefleri doğrultusunda kolaydan zora, basitten karmaşığa doğru öğrencinin gelişimine katkı sunacak kademeli zorluk düzeyinde sıralanmalıdır."
  }
];

// ============================================================================
// BÖLÜM 6: DİL VE ANLATIM YÖNÜNDEN YETERLİĞİ (Dil Bilgisi Uzmanı)
// ============================================================================
const BOLUM_6_DIL_ANLATIM = [
  {
    kod: "6.1.1",
    bolum: "6.1. Dil ve Üslup",
    baslik: "Türkçenin Özenli Kullanımı ve Söz Varlığı Zenginliği",
    aciklama: "İçerik Türkçenin anlatım gücünü ve kültürel dil mirasını yansıtmalı; henüz Türkçeye yerleşmemiş yabancı kelimeler yerine Türkçe karşılıklar kullanılmalı, sınıf düzeyine uygun söz varlığını zenginleştiren bir dil benimsenmelidir."
  },
  {
    kod: "6.1.2",
    bolum: "6.1. Dil ve Üslup",
    baslik: "Özel İsim/Yabancı Sözcük Okunuşu ve Kısaltma Açılımı",
    aciklama: "Özel isimlerin, yabancı sözcük/sözcük gruplarının (yazılışı ile okunuşu aynı olsa dahi) okunuşu ve kısaltmaların açılımı metinde ilk geçtikleri yerde belirtilmelidir."
  },
  {
    kod: "6.2.1",
    bolum: "6.2. Yazı Dili Standartlarına Uygunluk",
    baslik: "TDK Yazım Kurallarına Uygunluk ve Yazım Hatasızlığı",
    aciklama: "Alana özgü olmayan tüm metinlerde ve alt yazılarda güncel Türk Dil Kurumu Yazım Kılavuzu esas alınmalı, hiçbir yazım yanlışı bulunmamalıdır."
  },
  {
    kod: "6.2.2",
    bolum: "6.2. Yazı Dili Standartlarına Uygunluk",
    baslik: "Noktalama İşaretlerinin Eksiksiz ve Doğru Kullanımı",
    aciklama: "Gereksiz veya hatalı noktalama işareti kullanılmamalı; sayı/birim eklerinde TDK kesme kuralları uygulanırken karışıklığa yol açabilecek matematiksel/geometrik sembol ve gösterimlere gelen eklerde kesme işareti kullanılmamalıdır."
  },
  {
    kod: "6.2.3",
    bolum: "6.2. Yazı Dili Standartlarına Uygunluk",
    baslik: "Yabancı/Yaşayan Diller ve Lehçelerde Dil Bilgisi Doğruluğu",
    aciklama: "Yabancı diller, yaşayan diller ve lehçeler kapsamındaki e-içerikler ilgili dilin dil bilgisi kurallarına eksiksiz uymalıdır."
  },
  {
    kod: "6.2.4",
    bolum: "6.2. Yazı Dili Standartlarına Uygunluk",
    baslik: "Öğretim Programında Esas Alınan Lehçe Kullanımına Uyum",
    aciklama: "Yabancı/yaşayan diller ve lehçeler içerikleri ilgili öğretim programında temel alınan lehçeye özgü kullanım biçimine uygun hazırlanmalıdır."
  },
  {
    kod: "6.3.1",
    bolum: "6.3. Anlam ve Anlatım",
    baslik: "Anlamsal ve Yapısal Anlatım Bozukluğu Bulunmaması",
    aciklama: "Senaryonun hiçbir bölümünde anlamsal veya dil bilgisel (yapısal) anlatım bozukluğu yer almamalıdır."
  },
  {
    kod: "6.3.2",
    bolum: "6.3. Anlam ve Anlatım",
    baslik: "Akıcılık, Yalınlık, Açıklık ve Duruluk İlkeleri",
    aciklama: "Anlatım tek bir yargıyı açıkça ifade etmeli; gereksiz söz sanatları, sözcük tekrarları, eş anlamlı fazlalıklar ve akıcılığı bozan aşırı uzun/karmaşık cümlelerden arınmış sade bir dil kullanılmalıdır."
  },
  {
    kod: "6.3.3",
    bolum: "6.3. Anlam ve Anlatım",
    baslik: "Sözcük ve Sözcük Gruplarının Bağlama Uygunluğu",
    aciklama: "Metin içinde tercih edilen tüm sözcük ve ifadeler kullanıldıkları bağlamın anlamına tam uygun olmalıdır."
  },
  {
    kod: "6.3.4",
    bolum: "6.3. Anlam ve Anlatım",
    baslik: "Cümle ve Paragraflar Arası Anlam Bütünlüğü",
    aciklama: "Metni oluşturan cümle, paragraf ve sahne metinleri arasında mantıksal bağ ve anlatım bütünlüğü sağlanmalıdır."
  },
  {
    kod: "6.3.5",
    bolum: "6.3. Anlam ve Anlatım",
    baslik: "Sesli Anlatımın Dil, Telaffuz ve Üslup Uygunluğu",
    aciklama: "Seslendirme metinleri ve yönlendirmeleri doğru telaffuza, yaş grubuna uygun hıza, anlamı destekleyen tonlama/vurgu/ritme uygun olmalı; gereksiz tekrar, dolgu sözcük ve konuşma hatalarından arındırılmalıdır."
  }
];

// ============================================================================
// BÖLÜM 7: GÖRSEL TASARIM VE İÇERİK TASARIMININ UYGUNLUĞU (Görsel Uzmanı)
// ============================================================================
const BOLUM_7_GORSEL = [
  {
    kod: "7.1.1",
    bolum: "7.1. Genel Tasarım",
    baslik: "Genel Tasarım İlkeleri, Perspektif ve Ekran Yerleşimi",
    aciklama: "Denge, birlik, hiyerarşi, oran-orantı, zıtlık ve perspektif kuralları gözetilmeli; görsel ögeler okuma akışını bozmadan dengeli dağıtılmalı, çizgi/doku/ışık/gölge öğrenmeyi desteklemeli ve sayfa/sahne numaraları kolay takip edilebilir olmalıdır."
  },
  {
    kod: "7.1.2",
    bolum: "7.1. Genel Tasarım",
    baslik: "Tasarım, Renk ve Çoklu Ortamın Yaş/Sınıf Düzeyine Uyumu",
    aciklama: "Görsel tasarım, metin-görsel-ses bileşenleri, renk seçimleri ve etkileşim biçimleri hedef yaş grubunun görsel algı gelişimine, dikkat süresine ve sınıf seviyesine uygun olmalıdır."
  },
  {
    kod: "7.1.3",
    bolum: "7.1. Genel Tasarım",
    baslik: "Dikkat Gerektiren Bölümlerde Etkili Vurgulama",
    aciklama: "Önemli bilgi ve kritik noktalar uygun görsel vurgulama teknikleriyle etkili biçimde öne çıkarılmalıdır."
  },
  {
    kod: "7.1.4",
    bolum: "7.1. Genel Tasarım",
    baslik: "Tematik, Tipografik ve Yapısal Tasarım Bütünlüğü",
    aciklama: "Ekranlar, geçişler, menüler, düğmeler, başlık/gövde puntoları, satır/kenar boşlukları, vurgulama stilleri, kaynakça ve görsel alt yazıları e-içeriğin tamamında tutarlı bir tematik bütünlük içinde tasarlanmalıdır."
  },
  {
    kod: "7.2.1",
    bolum: "7.2. Özgünlük",
    baslik: "Özgün Tasarım Ögeleri Kullanımı",
    aciklama: "İçerikte kullanılan tasarım ögeleri konunun niteliğine uygun ve özgün bir yaklaşımla hazırlanmalıdır."
  },
  {
    kod: "7.3.1",
    bolum: "7.3. Renk Kullanımı",
    baslik: "İçerik ve İşlevselliği Destekleyen Renk Paleti",
    aciklama: "Renk paleti bilgi düzenini ve akışını anlaşılır kılmalı; göz yormayan, kullanıcı dostu, görsel algıyla uyumlu ve öğrenmeyi destekleyici renk tonları seçilmelidir."
  },
  {
    kod: "7.4.1",
    bolum: "7.4. Görsel Destekli Öğrenme",
    baslik: "Öğrenmeyi Destekleyici Çeşitli Görsel Unsurlar",
    aciklama: "İçerik, sözel/yazılı anlatımı destekleyen ve metinle bütünleşen yeterli sayıda tablo, şema, grafik, fotoğraf, kavram/zihin haritası ve bilgi görseli gibi unsurlarla zenginleştirilmelidir."
  },
  {
    kod: "7.4.2",
    bolum: "7.4. Görsel Destekli Öğrenme",
    baslik: "Görsel Seçiminde Yakından Uzağa İlkesi",
    aciklama: "Konunun niteliğine uygun olduğu durumlarda görsel örneklerde öncelikle ülkemizden örneklere yer verilmelidir."
  },
  {
    kod: "7.5.1",
    bolum: "7.5. Görsel Unsurların Özellikleri",
    baslik: "Görsellerin Netliği, Çözünürlüğü ve Algılanabilirliği",
    aciklama: "Görseller yüksek çözünürlüklü, kaliteli ve kolay algılanabilir büyüklükte olmalı; görsel içi yazılar okunabilir, verilmek istenen mesaj açık ve net olmalıdır."
  },
  {
    kod: "7.5.2",
    bolum: "7.5. Görsel Unsurların Özellikleri",
    baslik: "Görsellerde Perspektif, Oran, Işık, Anatomi ve Kompozisyon Doğruluğu",
    aciklama: "Görsellerde perspektif, öge eksikliği, ışık-gölge yönü, oran-orantı, denge, göz hizası derinliği, kesit bütünlüğü, mekân-figür ilişkisi ve (sanatsal stil hariç) anatomik hata bulunmamalıdır."
  },
  {
    kod: "7.5.3",
    bolum: "7.5. Görsel Unsurların Özellikleri",
    baslik: "Gerçek Durumları Yansıtma Niteliği",
    aciklama: "Görseller konunun niteliğine bağlı olarak gerçek yaşam durumlarını doğru ve inandırıcı biçimde yansıtmalıdır."
  },
  {
    kod: "7.5.4",
    bolum: "7.5. Görsel Unsurların Özellikleri",
    baslik: "Orijinal Sanat Eserleri ve Fotoğrafların Aslına Uygunluğu",
    aciklama: "Orijinal sanat eserleri, fotoğraflar ve bunlardan alınan detay görüntüler eserin bütünlüğünü anımsatacak oran, ölçü ve çözünürlükte aslına sadık kullanılmalıdır."
  },
  {
    kod: "7.6.1",
    bolum: "7.6. Tipografi ve Okunabilirlik",
    baslik: "Okunaklı Tipografi, Hiyerarşi ve Boşluk Düzeni",
    aciklama: "Yazı tipi öğrenci düzeyine uygun ve az sayıda olmalı; vurgu için tamamı büyük harf ve otomatik tam bloklama (iki yana yaslama) kullanılmamalı; başlık-paragraf-satır boşlukları, harf/sözcük aralıkları ve punto hiyerarşisi dengeli düzenlenmelidir."
  }
];

// ============================================================================
// BÖLÜM 8: ELEKTRONİK İÇERİKLERİN KAPSAM VE TASARIMININ UYGUNLUĞU (Bilişim)
// ============================================================================
const BOLUM_8_BILISIM = [
  {
    kod: "8.1.1",
    bolum: "8.1. Etkili Bilişsel Yük Dengesi",
    baslik: "Bilişsel Yük Yönetimi, Alt Görevler ve Eş Zamanlı Sunum",
    aciklama: "Dikkat dağıtıcı ilgisiz görsel/işitsel ögelerden kaçınılmalı; çok adımlı karmaşık görevler alt görevlere bölünüp açık yönergeler ve ipucu desteğiyle sunulmalı; ilişkili yazılı-görsel-işitsel unsurlar yakın ve eş zamanlı dengelenmelidir."
  },
  {
    kod: "8.2.1",
    bolum: "8.2. Arayüz Tasarımı ve Kullanılabilirlik",
    baslik: "Basit, Sezgisel ve Eksiksiz Arayüz Denetimleri",
    aciklama: "Arayüz sade, anlaşılır ve kullanıcı dostu olmalı; araç çubuğu, menü, düğme ve bağlantı gibi tüm denetim ögeleri işlevini net yansıtmalı ve eksiksiz tanımlanmalıdır."
  },
  {
    kod: "8.2.2",
    bolum: "8.2. Arayüz Tasarımı ve Kullanılabilirlik",
    baslik: "Oynatıcı Özellikleri, İlerleme Takibi ve Çıkmazsız Akış",
    aciklama: "Kullanıcı akışı çıkmaz yola sürüklemeden takip edilebilir olmalı, ilerleme durumu ve geri dönüş/tekrar izleme imkânı sunulmalı; oynatıcıda tam ekran, başlat/durdur, kaydırma çubuğu, ileri-geri sarma, tekrar oynat, ses ve oynatma hızı kontrolleri bulunmalıdır."
  },
  {
    kod: "8.2.3",
    bolum: "8.2. Arayüz Tasarımı ve Kullanılabilirlik",
    baslik: "Sorunsuz Teknik Çalışma ve Eklentisiz Kullanım",
    aciklama: "Tüm etkileşimler (düğme, sürükle-bırak, eşleştirme vb.) hatasız çalışmalı, etkinlikler her açılışta baştan başlamalı; içerikler ek eklenti/kurulum gerektirmeden çalışmalı (kurulum gerekirse asgari sistem gereksinimleri ve kurulum adımları belirtilmelidir)."
  },
  {
    kod: "8.2.4",
    bolum: "8.2. Arayüz Tasarımı ve Kullanılabilirlik",
    baslik: "Etkileşim ve Yazma Alanlarının Ergonomik Tasarımı",
    aciklama: "Eşleştirme, yazma, tıklama ve boşluk doldurma alanları dokunmatik ekranlarda da rahat kullanılabilecek biçimde tasarlanmalı; eşleşmelerde görsel bağlantı vurgulanmalı, yazma/boşluk alanları beklenen cevaba uygun genişlikte ve okunaklı olmalıdır."
  },
  {
    kod: "8.3.1",
    bolum: "8.3. Erişilebilirlik",
    baslik: "WCAG, Alternatif Metin, Klavye ve Ekran Okuyucu Erişilebilirliği",
    aciklama: "WCAG renk kontrastı sağlanmalı, bilgi yalnızca renkle ayrılmamalı; görsellere dosya uzantısız anlamlı alt metinler ve işlevsel bağlantı etiketleri yazılmalı; tüm denetimler klavye (Tab/Enter/Ok) ile mantıklı odak sırasında çalışmalı, durum etiketleri ('Normal/Seçili/Pasif/Ziyaret Edildi') tanımlanmalı, kalıntı ögeler ekran okuyucuya kapatılmalı ve gerektiğinde sesli betimleme sunulmalıdır."
  },
  {
    kod: "8.3.2",
    bolum: "8.3. Erişilebilirlik",
    baslik: "Erişilebilir Olmayan Etkinlikler İçin Alternatif Geçiş Düğmesi",
    aciklama: "Teknik olarak erişilebilir yapılamayan etkinliklerde yalnızca ekran okuyucularca algılanan, doğru etiketlenmiş bir 'geçiş düğmesi' eklenmeli; gereksiz ögeler ekran okuyucuya kapatılmalı ve öğrenme çıktılarını karşılayan en az bir erişilebilir etkileşimli bölüm sunulmalıdır."
  },
  {
    kod: "8.3.3",
    bolum: "8.3. Erişilebilirlik",
    baslik: "Video ve Sesli Anlatımlar İçin Senkronize Alt Yazı",
    aciklama: "Dinleme becerisi ölçümü hariç sesli anlatım bulunan içeriklerde sesle bire bir eş zamanlı, 1-2 satırlık, gizlenebilir, gerektiğinde anlamlı ses efektlerini de içeren ve ekran metniyle tutarlı alt yazılar hazırlanmalıdır."
  },
  {
    kod: "8.4.1",
    bolum: "8.4. Ses ve Görüntü Kalitesi",
    baslik: "Ses ile İçerik Senkronizasyonu ve Uyumu",
    aciklama: "Ses ve görüntü tam senkronize olmalı; tonlama, ses rengi ve işitsel unsurlar içeriğin yazılı ve görsel yapısıyla uyumlu olmalıdır."
  },
  {
    kod: "8.4.2",
    bolum: "8.4. Ses ve Görüntü Kalitesi",
    baslik: "Ses Kalitesi, Netlik ve Efekt Dengesi",
    aciklama: "Sesler profesyonel kalitede, net, kesintisiz, dip gürültüsüz ve bozulmasız olmalı; dikkat dağıtıcı arka plan sesleri bulunmamalı ve ses efektleri dengeli ses hacminde verilmelidir."
  },
  {
    kod: "8.4.3",
    bolum: "8.4. Ses ve Görüntü Kalitesi",
    baslik: "Video Çözünürlüğü, Işıklandırma ve Çekim Kompozisyonu",
    aciklama: "Videolar bulanıklık, renk sapması ve sıkıştırma bozulması olmadan yüksek çözünürlükte; uygun ışıklandırma, doğru çerçeveleme, farklı çekim ölçekleri ve estetik kompozisyonla hazırlanmalıdır."
  },
  {
    kod: "8.4.4",
    bolum: "8.4. Ses ve Görüntü Kalitesi",
    baslik: "Video Akışı, Teknik Parametreler ve Geçiş Kalitesi",
    aciklama: "Videoların bit oranı, kare hızı ve akış boyutu hatasız olmalı; geçiş efektleri ve kurgu teknikleri dikkat dağıtmadan akıcı ve kesintisiz ilerlemelidir."
  },
  {
    kod: "8.5.1",
    bolum: "8.5. Güvenlik, Güncellik ve Uyumluluk",
    baslik: "Deney ve Etkinliklerde Güvenlik Tedbirleri ve Uyarılar",
    aciklama: "Deney videoları, simülasyonlar ve uygulamalarda güvenlik kurallarına aykırı öge bulunmamalı; gerekli güvenlik uyarıları metin, ses veya sembol olarak doğru zamanda açıkça sunulmalıdır."
  },
  {
    kod: "8.5.2",
    bolum: "8.5. Güvenlik, Güncellik ve Uyumluluk",
    baslik: "Zararlı Yazılım ve Güvensiz Yönlendirme Yasağı",
    aciklama: "E-içerikler virüs, truva atı, solucan vb. zararlı yazılım barındırmamalı ve bu tür üçüncü taraf uygulama veya web sayfalarına yönlendirme yapmamalıdır."
  },
  {
    kod: "8.5.3",
    bolum: "8.5. Güvenlik, Güncellik ve Uyumluluk",
    baslik: "Duyarlı Tasarım (Responsive) ve Çoklu Cihaz Uyumu",
    aciklama: "E-içerikler mobil ve masaüstü dahil farklı ekran boyutları ve çözünürlüklere işlev kaybı olmadan uyumlu ve kullanışlı olacak şekilde tasarlanmalıdır."
  },
  {
    kod: "8.5.4",
    bolum: "8.5. Güvenlik, Güncellik ve Uyumluluk",
    baslik: "Güncel Teknolojiler ve Açık Kaynaklı E-İçerik Standartları",
    aciklama: "İçerikler güvenlik açığı oluşturmayan güncel geliştirme ortamları/kütüphaneleri ile çoklu işletim sistemi/platform uyumlu ve uluslararası açık kaynaklı e-içerik standartlarına uygun geliştirilmelidir."
  },
  {
    kod: "8.5.5",
    bolum: "8.5. Güvenlik, Güncellik ve Uyumluluk",
    baslik: "Türkçe ve İlgili Dil Karakter Seti Uyumu",
    aciklama: "Türkçe karakter kodlamasında UTF-8, ISO 8859-9 veya Windows-1254 karakter kümeleri; yabancı/yaşayan diller ve lehçelerde ise ilgili dile uygun karakter setleri kullanılmalıdır."
  },
  {
    kod: "8.6.1",
    bolum: "8.6. Sanal Gerçeklik ve Artırılmış Gerçeklik Uygulamaları",
    baslik: "VR ve AR Uygulamalarının Teknik ve Etkileşim Standartları",
    aciklama: "VR/AR uygulamaları tarayıcı, güncel başlık/mobil/gözlük desteği, düşük gecikme, yeterli 3B derinlik/etkileşim hissi, asgari sistem gereksinimi beyanı, gerçek zamanlı izleme/nesne tanıma ve farklı ışık/yüzeylerde yüksek işaretleyici (marker) tanıma standartlarını karşılamalıdır."
  }
];

// ============================================================================
// SONER ÖZEL — WORD BELGESİ REHBERLİK KRİTERLERİ (Saha Öğretmen Modülü)
// ============================================================================
const SONER_WORD_KRITERLERI = [
  {
    kod: "WRD-01",
    bolum: "Word · Rehberlik Kriterleri",
    baslik: "Yaş ve Sınıf Seviyesine Uygunluk",
    aciklama: "İçerik ilgili yaş ve sınıf seviyesine uygun olmalıdır."
  },
  {
    kod: "WRD-02",
    bolum: "Word · Rehberlik Kriterleri",
    baslik: "Farklı Öğrenme Stratejileri, Stilleri ve Bireysel Hız",
    aciklama: "İçerik öğrencilerin farklı öğrenme stratejileri, stilleri ve bireysel hızlarına imkân tanımalıdır."
  },
  {
    kod: "WRD-03",
    bolum: "Word · Rehberlik Kriterleri",
    baslik: "Etkileşimli İçeriklerde Uygun Geri Bildirim",
    aciklama: "Etkileşimli içeriklerde e-içeriğin türüne, konusuna ve öğrenenin özelliklerine uygun geri bildirimlere yer verilmelidir."
  },
  {
    kod: "WRD-04",
    bolum: "Word · Rehberlik Kriterleri",
    baslik: "Öğrenmeyi Destekleyici Görsel Unsurlar",
    aciklama: "İçerikte öğrenmeyi destekleyici ve anlamayı kolaylaştıracak görsel unsurlara yer verilmelidir."
  },
  {
    kod: "WRD-05",
    bolum: "Word · Rehberlik Kriterleri",
    baslik: "Etkili Bilişsel Yük Dengesi",
    aciklama: "E-içerikler bilişsel yük dengesi açısından etkili bir öğretim sağlayacak nitelikte tasarlanmalıdır."
  }
];

// ============================================================================
// UZMANLIK ALANLARI VE KRİTER EŞLEŞMELERİ
// ============================================================================
window.IGYS_KRITERLER = {
  alan: {
    id: "alan",
    ad: "Alan Uzmanı",
    kisaAd: "Alan",
    ikon: "book-open",
    renk: "#38bdf8",
    ozet: "Bölüm 1 (Anayasa ve Mevzuat) + Bölüm 2 (Bilimsel Yeterliği) kriterleri.",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_2_BILIMSEL]
  },

  olcme: {
    id: "olcme",
    ad: "Ölçme Değerlendirme Uzmanı",
    kisaAd: "Ölçme ve Değerlendirme",
    ikon: "clipboard-check",
    renk: "#a78bfa",
    ozet: "Bölüm 1 (Anayasa ve Mevzuat) + Bölüm 5 (Ölçme ve Değerlendirme Süreci) kriterleri.",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_5_OLCME]
  },

  rehberlik: {
    id: "rehberlik",
    ad: "Rehberlik Uzmanı",
    kisaAd: "Rehberlik",
    ikon: "heart-handshake",
    renk: "#34d399",
    ozet: "Bölüm 1 (Mevzuat) + Bölüm 3 (Program Amaç/Kapsam) + Bölüm 4 (Bütünleşik Yapı).",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_3_PROGRAM_AMAC, ...BOLUM_4_BUTUNLESIK_YAPI]
  },

  dil: {
    id: "dil",
    ad: "Dil Bilgisi Uzmanı",
    kisaAd: "Dil Bilgisi",
    ikon: "spell-check",
    renk: "#fbbf24",
    ozet: "Bölüm 1 (Anayasa ve Mevzuat) + Bölüm 6 (Dil ve Anlatım Yönünden Yeterliği) kriterleri.",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_6_DIL_ANLATIM]
  },

  bilisim: {
    id: "bilisim",
    ad: "Bilişim Uzmanı",
    kisaAd: "Bilişim",
    ikon: "cpu",
    renk: "#22d3ee",
    ozet: "Bölüm 1 (Anayasa ve Mevzuat) + Bölüm 8 (Elektronik İçerik Kapsam ve Tasarımı).",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_8_BILISIM]
  },

  gorsel: {
    id: "gorsel",
    ad: "Görsel Uzmanı",
    kisaAd: "Görsel",
    ikon: "palette",
    renk: "#f472b6",
    ozet: "Bölüm 1 (Anayasa ve Mevzuat) + Bölüm 7 (Görsel Tasarım ve İçerik Tasarımı).",
    kriterler: [...BOLUM_1_MEVZUAT, ...BOLUM_7_GORSEL]
  },

  tam: {
    id: "tam",
    ad: "Tam Değerlendirme (Bütün Uzmanlık Alanları)",
    kisaAd: "Tam Değerlendirme",
    ikon: "layers",
    renk: "#fb923c",
    tamGenislik: true,
    ozet: "Bölüm 1'den Bölüm 8'e kadar tüm resmi İGYS kriterleriyle bütüncül denetim.",
    kriterler: [
      ...BOLUM_1_MEVZUAT,
      ...BOLUM_2_BILIMSEL,
      ...BOLUM_3_PROGRAM_AMAC,
      ...BOLUM_4_BUTUNLESIK_YAPI,
      ...BOLUM_5_OLCME,
      ...BOLUM_6_DIL_ANLATIM,
      ...BOLUM_7_GORSEL,
      ...BOLUM_8_BILISIM
    ]
  },

  soner_igys_word: {
    id: "soner_igys_word",
    ad: "Soner (İGYS + Word)",
    kisaAd: "Soner (İGYS+Word)",
    ikon: "heart-handshake",
    renk: "#14b8a6",
    ozet: "İGYS Bölüm 1 + Bölüm 3 + Bölüm 4 ve Word belgesindeki 5 özel rehberlik kriteri.",
    kriterler: [
      ...BOLUM_1_MEVZUAT,
      ...BOLUM_3_PROGRAM_AMAC,
      ...BOLUM_4_BUTUNLESIK_YAPI,
      ...SONER_WORD_KRITERLERI
    ]
  },

  soner_word: {
    id: "soner_word",
    ad: "Soner (Word)",
    kisaAd: "Soner (Word)",
    ikon: "clipboard-check",
    renk: "#e879f9",
    ozet: "Yalnızca Word belgesinde verilen 5 rehberlik kriteri ile odaklı denetim.",
    kriterler: [...SONER_WORD_KRITERLERI]
  }
};
