export type SlideId =
  | 'kapak'
  | 'odak'
  | 'ekonomi-algi'
  | 'hiz-tuketim'
  | 'roller-denge'
  | 'birey-defter'
  | 'koruyucu-cati'
  | 'cozumler'
  | 'masa-raporu'
  | 'kaynaklar';

export interface SourceDocument {
  id: 'yonerge' | 'tablo' | 'cozum-notu' | 'el-yazisi';
  plateNumber: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  src: string;
  alt: string;
  caption: string;
  summary: string;
  aspectClass: string;
}

export interface SlideMeta {
  id: SlideId;
  index: number;
  label: string;
  navLabel: string;
  section: string;
  title: string;
  durationSeconds: number;
  speakerScript: string[];
  pacingTip: string;
  sourceDocIds: SourceDocument['id'][];
}

export const PRESENTATION_META = {
  project: "Kale’m Ailem Projesi",
  school: "Haluk Ündeğer Anadolu Lisesi",
  motto: "Vatan Müdafaasında Aile ve Nüfus",
  table: "5. Masa",
  title: "Modern Yaşam Algıları ve Aile Krizi",
  date: "25 Aralık 2026",
  targetDurationSeconds: 600,
};

export const SOURCE_DOCUMENTS: SourceDocument[] = [
  {
    id: 'yonerge',
    plateNumber: 'Belge 1',
    title: '5. Masa Çalıştay Yönerge Kağıdı',
    shortTitle: 'Çalıştay Yönergesi',
    subtitle: 'Resmî çalışma çerçevesi, tartışma soruları ve rapor başlıkları',
    src: '/assets/aistudio/image_b6fb79d5.png',
    alt: 'Kale’m Ailem Projesi 5. Masa Modern Yaşam Algıları ve Aile Krizi çalıştay yönerge kağıdı',
    caption: 'Kale’m Ailem Projesi resmî masa formu · 25 Aralık 2026',
    summary:
      'Modern yaşam biçimlerinin aile kurma, evlilik, iş yaşamı ve aile içi sorumluluklar üzerindeki etkisini inceleyen 4 tartışma sorusu ile rapor çıktı şablonunu içerir.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tablo',
    plateNumber: 'Belge 2',
    title: '5. Masa Konu Başlıkları Tablosu',
    shortTitle: 'Konu Tablosu',
    subtitle: 'Çalıştayın beş alt araştırma ekseni (9H notu)',
    src: '/assets/aistudio/image_6b99418a.png',
    alt: '5. Masa Modern Yaşam Algıları ve Aile Krizi alt konu başlıklarını gösteren tablo fotoğrafı',
    caption: 'Çalıştay konu dağılım tablosu · 5. Masa bölümü',
    summary:
      'Ekonomik gelişmişlik–doğurganlık paradoksundan kariyerizm, değişen roller, birey merkezli yaklaşım ve sahte refah algısına kadar tüm alt başlıkları tanımlar.',
    aspectClass: 'aspect-[9/20]',
  },
  {
    id: 'cozum-notu',
    plateNumber: 'Belge 3',
    title: 'Çözüm Önerileri Çalışma Notu',
    shortTitle: 'Çözüm Notu',
    subtitle: 'Sahte refah algısı ve aile krizlerine karşı beş temel adım',
    src: '/assets/aistudio/image_ee58b400.png',
    alt: 'Gerçek refah tanımından iş-aile dengesine kadar beş çözüm önerisini içeren ekran görüntüsü',
    caption: 'Beş maddelik çözüm önerisi özeti · Araştırma notu',
    summary:
      'Gerçek refah tanımı, "biz" bilinci, medya sorumluluğu, evlilik rehberliği ve esnek iş–aile dengesi üzerine somut politika ve davranış önerileri sunar.',
    aspectClass: 'aspect-[9/19]',
  },
  {
    id: 'el-yazisi',
    plateNumber: 'Belge 4',
    title: 'Öğrenci El Yazısı Defter Notu',
    shortTitle: 'Defter Notu',
    subtitle: 'Birey merkezli yaklaşımların aileye ve insana etkileri',
    src: '/assets/aistudio/image_9172e49c.png',
    alt: 'Birey merkezli yaklaşımların aileye ve insana etkilerini anlatan el yazılı defter sayfası',
    caption: 'Özgün el yazılı çalışma notu · Ailenin koruyucu niteliği',
    summary:
      'Aşırı ben odaklılığın insanı yalnız ve savunmasız bıraktığını, iletişimsizliğin ailenin koruma ve destekleme işlevini nasıl zayıflattığını yalın bir dille özetler.',
    aspectClass: 'aspect-[3/4]',
  },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 'kapak',
    index: 0,
    label: '01',
    navLabel: 'Kapak',
    section: 'Giriş',
    title: 'Modern Yaşam Algıları ve Aile Krizi',
    durationSeconds: 40,
    speakerScript: [
      'Saygıdeğer öğretmenlerim ve sevgili arkadaşlar; Kale’m Ailem Projesi 5. Masa sunumuna hoş geldiniz.',
      '“Vatan Müdafaasında Aile ve Nüfus” üst başlığı altında, dört çalışma belgemizden süzdüğümüz temel tespit ve çözüm önerilerini on dakikada özetleyeceğiz.',
      'Sunum boyunca kimseyi yargılamadan, hem ekonomik gerçekleri hem de değişen yaşam algılarını birlikte değerlendireceğiz.',
    ],
    pacingTip: 'Sakin bir giriş yapın; başlığı ve okul adını net okuyarak ilk 40 saniyeyi açılış olarak kullanın.',
    sourceDocIds: [],
  },
  {
    id: 'odak',
    index: 1,
    label: '02',
    navLabel: 'Odak',
    section: 'Çerçeve',
    title: 'Masanın Odak Noktası ve 10 Dakikalık Akış',
    durationSeconds: 50,
    speakerScript: [
      'Masamızın temel sorusu şudur: Modern yaşam biçimleri aile kurma, evlilik, iş yaşamı ve aile içi sorumlulukları nasıl etkiliyor?',
      'On dakikamızı dört dengeli bölüme ayırdık: Önce ekonomi ile yaşam algısını ayıracağız; ardından hız ve dopamin kültürünü konuşacağız.',
      'İkinci yarıda değişen rolleri ve “önce ben” yaklaşımının etkisini inceleyip, beş uygulanabilir çözüm ve masa raporu çıktılarımızla tamamlayacağız.',
    ],
    pacingTip: 'Sağdaki süre şeridini göstererek dinleyicilere on dakikanın nasıl ilerleyeceğini kısaca anlatın.',
    sourceDocIds: [],
  },
  {
    id: 'ekonomi-algi',
    index: 2,
    label: '03',
    navLabel: 'Ekonomi mi Algı mı',
    section: 'Teşhis',
    title: 'Sorun Ekonomik mi, Modern Yaşam Algısı mı?',
    durationSeconds: 75,
    speakerScript: [
      'İlk büyük çelişkimiz şu: Ekonomik gelişmişlik arttıkça neden evlilik yaşı yükseliyor ve doğurganlık düşüyor?',
      'Çalıştay yönergesinin istediği gibi ekonomik ve sosyal etkenleri ayırarak bakalım. Sol sütunda somut gerçekler var: geçim, barınma maliyeti ve gelecek belirsizliği.',
      'Sağ sütunda ise yaşam algısı yer alıyor: evliliği özgürlük kısıtlaması saymak, yüksek tüketim beklentisi ve bireysel konforu sürekli öne almak.',
      'Kısacası sorun yalnızca maddi değil; gerçek ihtiyaç ile sahte refah beklentisinin birbirine karışmasıdır.',
    ],
    pacingTip: 'Önce “Ekonomik”, ardından “Algısal” sekmesine tıklayıp her sütuna yaklaşık yarım dakika ayırın.',
    sourceDocIds: [],
  },
  {
    id: 'hiz-tuketim',
    index: 3,
    label: '04',
    navLabel: 'Hız ve Tüketim',
    section: 'Teşhis',
    title: 'Hız, Haz Ekonomisi ve Konfor Düşkünlüğü',
    durationSeconds: 70,
    speakerScript: [
      'Dört güncel alışkanlık, sabır ve ortak emek isteyen aile kurma motivasyonunu sessizce zayıflatıyor.',
      'Bunlar: başarıyı yalnızca unvanla ölçen kariyerizm, anında sonuç bekleyen haz ve hız ekonomisi, sürekli yenilik arayan dopamin kültürü ve riskten kaçınan konfor düşkünlüğü.',
      'Ekranda her şeye tek dokunuşla ulaşmaya alışan birey, uzun vadeli emek ve karşılıklı sabır gerektiren insan bağlarında daha çabuk yorulabiliyor.',
    ],
    pacingTip: 'Dört maddeyi sırayla seçip öğrencilerin günlük hayatından kısa ve sade birer örnek verin.',
    sourceDocIds: [],
  },
  {
    id: 'roller-denge',
    index: 4,
    label: '05',
    navLabel: 'Roller ve Denge',
    section: 'Gündelik Hayat',
    title: 'Değişen Roller ile İş ve Aile Dengesi',
    durationSeconds: 65,
    speakerScript: [
      'Üçüncü başlığımız değişen kadın–erkek rolleri ile çalışma hayatının aileye yansıması.',
      'Uzun mesai saatleri ve eve taşınan iş yükü, aile bireylerinin birbirini gerçek anlamda dinleyeceği ortak zamanı daraltıyor.',
      'Burada yapıcı sorumuz şu: Değişen yaşam koşullarında aile içi sorumluluklar nasıl adil ve karşılıklı anlayışla paylaşılabilir?',
      'Çözüm katı kalıplarda değil; açık iletişimde, ortak sorumlulukta ve karşılıklı emeğe duyulan saygıdadır.',
    ],
    pacingTip: 'Alt alıntı cümlesini yavaş okuyarak dinleyicilerin kendi aile deneyimlerini düşünmesini sağlayın.',
    sourceDocIds: [],
  },
  {
    id: 'birey-defter',
    index: 5,
    label: '06',
    navLabel: 'Önce “Ben” Notu',
    section: 'Bireycilik',
    title: 'Önce “Ben” Yaklaşımı İnsanı Neden Yalnızlaştırır?',
    durationSeconds: 70,
    speakerScript: [
      'Çalışma notlarımızın en duru özeti bu bölümde yer alıyor: Birey merkezli yaklaşım, kişinin kendi istek ve çıkarlarını her şeyin önüne koymasıdır.',
      'Bu bakış açısı ilk anda özgürlük gibi görünse de çevredeki insanların ihtiyaçlarını görünmez kılabiliyor.',
      'Oysa insan doğası gereği sevgiye, desteğe, yardımlaşmaya ve dayanışmaya ihtiyaç duyar.',
      'Sonuçta aşırı ben odaklı olmak insanı yalnızlaştırıyor; aile ise tam tersine güven, sevgi ve destek sağlıyor.',
    ],
    pacingTip: '“Tam Defter Metni” sekmesine geçip son cümleyi vurgulu bir tonla sesli okuyun.',
    sourceDocIds: [],
  },
  {
    id: 'koruyucu-cati',
    index: 6,
    label: '07',
    navLabel: 'Koruyucu Çatı',
    section: 'Etki Zinciri',
    title: 'Ailenin Koruyucu Niteliği Nasıl Zayıflar?',
    durationSeconds: 60,
    speakerScript: [
      'Tüm tespitlerimizi dört adımlı bir neden–sonuç zincirinde görebiliriz.',
      'Aşırı “ben” odağı yerleştiğinde önce aile içi iletişim ve karşılıklı düşünme azalıyor.',
      'Bu kopukluk bireyi yalnız ve savunmasız bırakıyor; sonunda ailenin koruma, destekleme ve bir arada tutma işlevi zayıflıyor.',
    ],
    pacingTip: 'Soldan sağa dört basamağı takip ettirin ve alttaki dört kelimede (güven, sevgi, destek, dayanışma) kısa bir es verin.',
    sourceDocIds: [],
  },
  {
    id: 'cozumler',
    index: 7,
    label: '08',
    navLabel: 'Çözüm Önerileri',
    section: 'Öneriler',
    title: 'Sahte Refah Algısına Karşı 5 Çözüm Önerisi',
    durationSeconds: 90,
    speakerScript: [
      'Sunumun en önemli bölümü çözüm önerilerimiz. Sahte refah algısına karşı beş tamamlayıcı adım öneriyoruz.',
      'Bir: Gerçek refahı yeniden tanımlamak. İki: “Ben” yerine “biz” bilincini güçlendirmek. Üç: Medyayı lüks ve tüketim yerine sağlıklı aile örnekleriyle değerlendirmek.',
      'Dört: Gençlere evlilik öncesi ve sonrası psikolojik destek, iletişim ve aile ekonomisi rehberliği sunmak. Beş: Esnek çalışma modelleriyle iş ve aile dengesini korumak.',
    ],
    pacingTip: 'En kapsamlı slayt (1:30). Beş başlığa sırayla tıklayıp her birine yaklaşık 16–18 saniye ayırın.',
    sourceDocIds: [],
  },
  {
    id: 'masa-raporu',
    index: 8,
    label: '09',
    navLabel: 'Masa Raporu',
    section: 'Çıktılar',
    title: 'Masa Raporu Çıktıları ve Tartışma Soruları',
    durationSeconds: 50,
    speakerScript: [
      'Çalıştay formunun beklediği üç somut çıktıyı burada bir araya getirdik: öne çıkan iki tespit, öncelikli bir güçlük ve uygulanabilir iki öneri.',
      'Kısaca özetlersek; yaşam algısı ekonomik kaygılarla birleşiyor, aşırı bireycilik iletişimi aşındırıyor; rehberlik eğitimleri ile “biz” bilinci ve esnek çalışma ise en gerçekçi çıkış yolu.',
      'Sunum sonunda dilerseniz “4 Tartışma Sorusu” sekmesini açıp salondan görüş alabiliriz.',
    ],
    pacingTip: 'Kapanıştan önce soru–cevap için kısaca “4 Tartışma Sorusu” sekmesine geçebilirsiniz.',
    sourceDocIds: [],
  },
  {
    id: 'kaynaklar',
    index: 9,
    label: '10',
    navLabel: 'Kapanış',
    section: 'Kapanış',
    title: 'Kapanış ve Ek Belgeler',
    durationSeconds: 30,
    speakerScript: [
      'Özetle: Modern konforun vaat ettiği yalnız özgürlük değil; sevgi, güven ve dayanışma üzerine kurulu aile bağı insanı gerçekten güçlü kılar.',
      'Sunumda özetlediğimiz dört çalışma belgesinin özgün halleri bu sayfada ek belge olarak yer alıyor; dilediğinize tıklayarak inceleyebilirsiniz.',
      'Bizi dinlediğiniz ve katkılarınız için teşekkür ederiz.',
    ],
    pacingTip: 'Teşekkür edip ek belgeler ekranında sorular için birkaç saniye bekleyin.',
    sourceDocIds: ['yonerge', 'tablo', 'cozum-notu', 'el-yazisi'],
  },
];

export const ECONOMIC_FACTORS = [
  {
    title: 'Geçim ve barınma maliyeti',
    detail: 'Ev kurma, kira ve düzenli yaşam giderlerinin gençler için ilk karar eşiğini yükseltmesi.',
  },
  {
    title: 'Gelecek ve istihdam belirsizliği',
    detail: 'Kalıcı iş ve gelir güvencesine ulaşma süresinin uzamasıyla evlilik planlarının ertelenmesi.',
  },
  {
    title: 'Ekonomik sorumluluk kaygısı',
    detail: 'Gençlerin tek başına ya da yeni bir yuva olarak mali yükü taşıyamama endişesi yaşaması.',
  },
];

export const PERCEPTION_FACTORS = [
  {
    title: 'Sahte refah beklentisi',
    detail: 'Evlilik öncesi yüksek tüketim ve lüks standartlarının “olmazsa olmaz” gibi sunulması.',
  },
  {
    title: 'Özgürlük kısıtlaması algısı',
    detail: 'Aile kurmanın bir bağ ve güç kaynağı yerine bireysel özgürlüğü daraltan bir yük sanılması.',
  },
  {
    title: 'Bireysel konfor önceliği',
    detail: 'Kariyer ve kişisel planların aile kurma motivasyonunun sürekli önüne alınması.',
  },
];

export const MODERN_HABITS = [
  {
    id: 'kariyerizm',
    num: '01',
    title: 'Kariyerizm',
    shortDesc: 'Başarının yalnızca unvan ve kazançla ölçülmesi.',
    detail:
      'Kariyer hedefleri anlamlıdır; ancak her şeyin merkezine yerleştirildiğinde aile kurma ve ortak yaşam için gereken zaman ile zihinsel yer giderek daralır.',
    tension: 'Unvan yarışı ↔ Yuva kurma zamanı',
  },
  {
    id: 'hiz',
    num: '02',
    title: 'Haz ve Hız Ekonomisi',
    shortDesc: 'Anında sonuç ve zahmetsiz tüketim beklentisi.',
    detail:
      'Hızlı tüketim alışkanlığı insan ilişkilerine de taşındığında; emek, sabır ve uzun vadeli bağlılık gerektiren evlilik süreçleri ağır ya da yorucu görünmeye başlar.',
    tension: 'Anlık tüketim ↔ Kalıcı emek',
  },
  {
    id: 'dopamin',
    num: '03',
    title: 'Dopamin Kültürü',
    shortDesc: 'Sürekli yeni uyaran arama ve çabuk sıkılma.',
    detail:
      'Ekranlarda sürekli yenilenen akışlar, sakin ve derin iletişim gerektiren aile sohbetlerine odaklanmayı zorlaştırır; istikrarlı bağ kurma sabrını azaltır.',
    tension: 'Sürekli uyaran ↔ Derin sohbet',
  },
  {
    id: 'konfor',
    num: '04',
    title: 'Konfor Düşkünlüğü',
    shortDesc: 'Risk ve ortak sorumluluktan kaçınma eğilimi.',
    detail:
      'Yalnızca rahatlık alanını korumaya odaklanmak, başka bir insanın yükünü paylaşmanın ve birlikte büyümenin getirdiği dayanışma duygusunu geri plana iter.',
    tension: 'Kişisel rahatlık ↔ Ortak sorumluluk',
  },
];

export const ROLE_BALANCE_POINTS = [
  {
    index: '01',
    heading: 'İş yükünün eve taşması',
    body: 'Uzun mesai saatleri ve sürekli ulaşılabilirlik, aile bireylerinin birbirini gerçek anlamda dinleyeceği ortak akşam zamanını daraltıyor.',
  },
  {
    index: '02',
    heading: 'Dönüşen ev içi beklentiler',
    body: 'Değişen kadın–erkek rolleriyle birlikte ev ve bakım sorumlulukları yeniden konuşulmadığında görünmez yorgunluk ve kırgınlık oluşabiliyor.',
  },
  {
    index: '03',
    heading: 'Adil ve anlayışlı paylaşım',
    body: 'Görevleri katı kalıplarla değil; karşılıklı saygı, açık iletişim ve esnek iş bölümüyle paylaşmak aile içi huzuru korumanın en sağlam yoludur.',
  },
];

export const NOTEBOOK_TRANSCRIPT = {
  heading: 'Birey Merkezli Yaklaşımların Aileye ve İnsana Etkileri',
  paragraphs: [
    'Birey merkezli yaklaşım, kişinin kendi isteklerini, düşüncelerini ve çıkarlarını her şeyden önce tutmasıdır. Bu yaklaşımda kişi bazen sadece kendini düşünür ve çevresindeki insanların ihtiyaçlarını göz ardı edebilir.',
    'Bu durum insanın kendisini yalnız ve savunmasız hissetmesine neden olabilir. Çünkü insanlar sevgiye, desteğe, yardımlaşmaya ve dayanışmaya ihtiyaç duyar.',
  ],
  subheading: 'Ailenin Koruyucu Özelliğinin Zayıflaması',
  subParagraph:
    'Aile, insanın sevgi, güven ve destek bulduğu en önemli kurumlardan biridir. Ancak aile bireyleri birbirini düşünmez, iletişim kurmaz ve sadece kendi isteklerine önem verirse aile içindeki bağlar zayıflar. Böylece ailenin insanı koruma, destekleme ve bir arada tutma özelliği zarar görür.',
  conclusion:
    'Birey merkezli yaklaşımda aşırı ben odaklı olmak, insanları yalnızlaştırabilir ve aile bağlarını zayıflatabilir. Aile ise insana güven, sevgi ve destek sağlar.',
};

export const PROTECTIVE_CHAIN = [
  {
    step: '1',
    title: 'Aşırı “Ben” Odağı',
    desc: 'Kişisel istek ve çıkarların çevredeki insanların ihtiyaçlarının önüne geçmesi.',
    kind: 'Başlangıç',
  },
  {
    step: '2',
    title: 'İletişimin Kopması',
    desc: 'Aile bireylerinin birbirini dinlememesi, düşünmemesi ve ortak paylaşımların azalması.',
    kind: 'Süreç',
  },
  {
    step: '3',
    title: 'Yalnızlık ve Savunmasızlık',
    desc: 'Sevgi, destek ve yardımlaşma ihtiyacının karşılanmamasıyla bireyin tek başına kalması.',
    kind: 'Etki',
  },
  {
    step: '4',
    title: 'Koruyucu Çatının Zafiyeti',
    desc: 'Ailenin insanı koruma, destekleme ve bir arada tutma niteliğinin zarar görmesi.',
    kind: 'Sonuç',
  },
];

export const SOLUTIONS = [
  {
    num: '01',
    title: 'Gerçek Refah Tanımının Yeniden Yapılması',
    summary: 'Refah yalnızca maddi zenginlik ve tüketim değildir.',
    detail:
      'Manevi huzur, aidiyet duygusu ve güçlü aile bağlarının gerçek mutluluğun temeli olduğu topluma anlatılmalıdır. Gösteriş ve tüketim üzerinden kurulan “başarı” ölçütleri sorgulanmalıdır.',
    actor: 'Toplum · Eğitim · Kültür',
  },
  {
    num: '02',
    title: 'Bireycilik Yerine “Biz” Bilincinin Güçlendirilmesi',
    summary: '“Önce ben” anlayışına karşı dayanışma kültürü.',
    detail:
      'Modern dünyanın dayattığı “önce ben” anlayışına karşı, paylaşmayı, fedakârlığı ve dayanışmayı merkeze alan aile içi eğitimler ve farkındalık çalışmaları yaygınlaştırılmalıdır.',
    actor: 'Aile · Okul Çalışmaları',
  },
  {
    num: '03',
    title: 'Medya ve Popüler Kültürün Doğru Kullanımı',
    summary: 'Tüketim çılgınlığı yerine sağlıklı aile örnekleri.',
    detail:
      'Dizi, film ve sosyal medya içeriklerinde sürekli öne çıkarılan lüks yaşam ve tüketim çılgınlığı yerine; sağlıklı, üretken ve dayanışma içindeki aile modellerini özendiren yayınlara ağırlık verilmelidir.',
    actor: 'Medya · İçerik Üreticileri',
  },
  {
    num: '04',
    title: 'Gençlere Yönelik Evlilik ve Aile Rehberliği',
    summary: 'Evliliği yük değil, hazırlıklı başlanan bir bağ olarak görmek.',
    detail:
      'Gençlerin evliliği maddi bir yük veya özgürlük kısıtlaması olarak görmesini engellemek amacıyla, evlilik öncesi ve sonrası psikolojik destek, iletişim becerileri ve aile ekonomisi eğitimleri verilmelidir.',
    actor: 'Gençlik · Rehberlik · Kurumlar',
  },
  {
    num: '05',
    title: 'İş ve Aile Yaşamı Dengesinin Kurulması',
    summary: 'Kariyer hırsının aile zamanını yok etmesini önlemek.',
    detail:
      'Kariyer ve daha fazla kazanma hırsının aileye ayrılan zamanı yok etmemesi için esnek çalışma modelleri desteklenmeli, kaliteli aile zamanı teşvik edilmelidir.',
    actor: 'İş Dünyası · Kamu Politikaları',
  },
];

export const DISCUSSION_QUESTIONS = [
  'Ekonomik koşullar ve gelecek kaygısı gençlerin aile kurma kararlarını nasıl etkileyebilir?',
  'Kariyer hedefleri ile aile yaşamı arasında denge kurmak için neler yapılabilir?',
  'Tüketim, hız ve konfor odaklı yaşam aile ilişkilerini nasıl etkileyebilir?',
  'Değişen yaşam koşullarında aile içi sorumluluklar nasıl adil ve karşılıklı anlayışla paylaşılabilir?',
];

export const WORKSHOP_OUTPUTS = [
  {
    heading: 'Öne çıkan 2 tespit',
    items: [
      'Evlilik yaşının yükselmesinde yalnızca ekonomik koşullar değil, tüketim ve sahte refah algısı da belirleyici rol oynuyor.',
      'Hız, haz ve dopamin odaklı yaşam alışkanlıkları uzun vadeli aile bağı ve sabır kültürünü zayıflatıyor.',
    ],
  },
  {
    heading: 'Öncelikli 1 güçlük ve olası nedeni',
    items: [
      'Aşırı bireycilik (önce “ben” yaklaşımı) nedeniyle iletişimin zayıflaması ve ailenin koruyucu niteliğinin aşınması.',
    ],
  },
  {
    heading: 'Gençleri ve aileleri destekleyecek 2 öneri',
    items: [
      'Evlilik öncesi ve sonrası psikolojik destek, iletişim becerileri ve aile ekonomisi rehberlik programlarının yaygınlaştırılması.',
      'Gerçek refah ve “biz” bilincinin eğitim ile medyada desteklenmesi; esnek çalışma modelleriyle kaliteli aile zamanının korunması.',
    ],
  },
];
