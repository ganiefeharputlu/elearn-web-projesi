/* Efelearn - veri katmanı
   Sunucu tarafı kod yok: içerikler tarayıcının localStorage alanında tutulur.
   İlk açılışta aşağıdaki örnek (seed) veriler yüklenir; admin paneli bu veriyi günceller. */
(function (w) {
  'use strict';

  var SITE = {
    name: 'Efelearn',
    slogan: 'Online kurslar ve sertifika',
    address: 'Kocaeli Üniversitesi Teknoloji Fakültesi, Kabaoğlu, Kocaeli Ünv. Kampüsü No:2, 41000 İzmit / Kocaeli',
    phone: '+90 262 123 45 67',
    email: 'info@efelearn.example',
    crmEmail: 'musteri.iliskileri@efelearn.example',
    designer: 'Gani Efe Harputlu',
    social: {
      instagram: 'https://www.instagram.com/',
      facebook: 'https://www.facebook.com/',
      twitter: 'https://twitter.com/',
      linkedin: 'https://www.linkedin.com/',
      youtube: 'https://www.youtube.com/'
    }
  };

  var CATEGORIES = [
    { id: 'yazilim', name: 'Yazılım & Kodlama', icon: 'fa-code' },
    { id: 'veri', name: 'Veri Bilimi & Yapay Zekâ', icon: 'fa-bar-chart' },
    { id: 'dil', name: 'Yabancı Dil', icon: 'fa-language' },
    { id: 'tasarim', name: 'Tasarım & Kariyer', icon: 'fa-paint-brush' }
  ];

  var COURSES = [
    {
      id: 1, title: 'Sıfırdan Web Tasarımı (HTML, CSS, JS)', category: 'yazilim',
      price: 1490, oldPrice: 1990, duration: '48 saat', level: 'Başlangıç', instructor: 'Dr. Elif Kaya',
      image: 'images/course_1.jpg', featured: true, rating: 4.8, students: 412,
      short: 'HTML, CSS ve JavaScript ile responsive web sitesi yapmayı öğrenin.',
      description: 'HTML, CSS ve JavaScript temellerinden başlayıp Bootstrap ile responsive site yapmayı öğreniriz. Eğitim sonunda kendi sitenizi yayına alırsınız.',
      features: ['12 hafta, haftada 4 saat', 'Bootstrap ile responsive tasarım', 'Proje: kendi web siteniz', 'Sertifika']
    },
    {
      id: 2, title: 'Python ile Veri Analizi ve Görselleştirme', category: 'veri',
      price: 1890, oldPrice: 0, duration: '60 saat', level: 'Orta', instructor: 'Doç. Dr. Murat Aydın',
      image: 'images/course_2.jpg', featured: true, rating: 4.6, students: 358,
      short: 'Pandas ve Matplotlib ile veri temizleme, analiz ve grafik çizme.',
      description: 'Python ile veri temizleme, analiz ve grafik çizme adımlarını açık veri setleri üzerinde uygularız. Makine öğrenmesine girmeden önce iyi bir temel olur.',
      features: ['Pandas, NumPy, Matplotlib', 'Açık veri setleriyle çalışma', 'Haftalık canlı soru-cevap', 'Sertifika']
    },
    {
      id: 3, title: 'Yapay Zekâya Giriş ve Makine Öğrenmesi', category: 'veri',
      price: 2290, oldPrice: 2790, duration: '72 saat', level: 'Orta', instructor: 'Prof. Dr. Selin Arslan',
      image: 'images/course_3.jpg', featured: true, rating: 4.5, students: 240,
      short: 'Makine öğrenmesinin temel konularına giriş.',
      description: 'Sınıflandırma ve regresyon gibi temel konuları scikit-learn ile deneriz. Her modülün sonunda küçük bir uygulama vardır.',
      features: ['Denetimli ve denetimsiz öğrenme', 'Model değerlendirme', 'Her modülde küçük uygulama', 'Sertifika']
    },
    {
      id: 4, title: 'Akademik ve İş İngilizcesi (B1-B2)', category: 'dil',
      price: 1290, oldPrice: 0, duration: '80 saat', level: 'Orta', instructor: 'Ayşe Demir',
      image: 'images/course_4.jpg', featured: false, rating: 4.4, students: 520,
      short: 'İş hayatında kullanılan İngilizce: e-posta, toplantı, sunum.',
      description: 'Toplantı, e-posta ve mülakat gibi iş durumlarına odaklanır. B1 seviyesinden B2 seviyesine geçmek isteyenler içindir.',
      features: ['Konuşma grupları', 'İş e-postası yazımı', 'Seviye tespit sınavı', 'Sertifika']
    },
    {
      id: 5, title: 'Almanca Başlangıç (A1-A2)', category: 'dil',
      price: 990, oldPrice: 1290, duration: '64 saat', level: 'Başlangıç', instructor: 'Hans Becker',
      image: 'images/course_5.jpg', featured: false, rating: 4.3, students: 175,
      short: 'Günlük konuşma ve temel dil bilgisi.',
      description: 'Temel dil bilgisi, telaffuz ve günlük konuşma kalıplarını derslerle öğreniriz.',
      features: ['Ana dili Almanca olan eğitmen', 'Dinleme ve telaffuz çalışması', 'Sertifika']
    },
    {
      id: 6, title: 'UI/UX Tasarımına Giriş', category: 'tasarim',
      price: 1590, oldPrice: 0, duration: '40 saat', level: 'Başlangıç', instructor: 'Cem Yıldız',
      image: 'images/course_6.jpg', featured: false, rating: 4.7, students: 296,
      short: 'Figma ile ekran tasarımı ve prototip hazırlama.',
      description: 'Kullanıcı araştırması, tel kafes ve prototip adımlarını Figma ile uygularız. Sonunda bir uygulama arayüzü tasarlarsınız.',
      features: ['Figma ile prototipleme', 'Erişilebilirlik temelleri', 'Sertifika']
    },
    {
      id: 7, title: 'Mobil Uygulama Geliştirme (Flutter)', category: 'yazilim',
      price: 2090, oldPrice: 2490, duration: '56 saat', level: 'Orta', instructor: 'Burak Şahin',
      image: 'images/course_7.jpg', featured: false, rating: 4.2, students: 188,
      short: 'Flutter ile Android ve iOS için tek kodla uygulama yapın.',
      description: 'Dart diline giriş, widget yapısı ve API kullanımı ile basit bir mobil uygulama geliştiririz.',
      features: ['Dart ve Flutter temelleri', 'API kullanımı', 'Sertifika']
    },
    {
      id: 8, title: 'Dijital Pazarlama ve Sosyal Medya Yönetimi', category: 'tasarim',
      price: 1190, oldPrice: 0, duration: '36 saat', level: 'Başlangıç', instructor: 'Zeynep Koç',
      image: 'images/course_8.jpg', featured: false, rating: 4.1, students: 151,
      short: 'İçerik planı, reklam ve sosyal medya analizi.',
      description: 'SEO, içerik planlama ve reklam yönetimi konularını örnek kampanyalar üzerinden anlatırız.',
      features: ['İçerik takvimi hazırlama', 'Reklam bütçesi', 'Sertifika']
    }
  ];

  var ANNOUNCEMENTS = [
    { id: 1, date: '2026-12-01', tag: 'Kampanya', title: 'Kış dönemi kayıtlarında %30 indirim',
      content: 'Aralık ayı sonuna kadar yapılan kayıtlarda eğitim ücretlerinden %30 indirim yapılır. Kayıt sırasında KIS30 kodunu girmeniz yeterli.', attachments: [] },
    { id: 2, date: '2026-11-24', tag: 'Duyuru', title: 'Yapay Zekâ programı başvuruları başladı',
      content: '12 haftalık Yapay Zekâ programı için başvurular açıldı. Haftada 2 canlı ders ve bir bitirme projesi var. Başvuru için kısa bir özgeçmiş yeterli.', attachments: [] },
    { id: 3, date: '2026-11-15', tag: 'Fırsat', title: 'Üniversite öğrencilerine %40 indirim',
      content: 'Üniversite öğrencileri öğrenci belgesiyle bazı eğitimlerde %40 indirim alabilir. Başvurular her ayın ilk 15 günü alınır.', attachments: [] },
    { id: 4, date: '2026-11-05', tag: 'Duyuru', title: 'Sertifikalara doğrulama kodu eklendi',
      content: 'Sertifikaların üzerinde artık bir doğrulama kodu var. Kodu sitemizden girerek sertifikanın geçerli olup olmadığına bakılabilir.', attachments: [] },
    { id: 5, date: '2026-10-28', tag: 'Etkinlik', title: 'Çevrimiçi kariyer günleri',
      content: '14-15 Kasım tarihlerinde yazılım, veri ve tasarım alanından konuşmacılarla çevrimiçi kariyer günleri yapılacak. Katılım ücretsiz, kayıt gerekli.', attachments: [] },
    { id: 6, date: '2026-10-12', tag: 'Duyuru', title: 'Yeni eğitim: Flutter',
      content: 'Flutter ile mobil uygulama eğitimi kataloğa eklendi. İlk dönem kayıtlarında ders notları ücretsiz verilecek.', attachments: [] },
    { id: 7, date: '2026-09-30', tag: 'Kampanya', title: 'Arkadaşını getir, %15 indirim kazan',
      content: 'Bir arkadaşınızı getirirseniz ikinize de bir sonraki kayıtta %15 indirim yapılır.', attachments: [] }
  ];

  var UNITS = [
    { id: 'egitmenler', name: 'Eğitmen Kadrosu', icon: 'fa-users', image: 'images/teacher_1.jpg',
      summary: 'Eğitimleri veren öğretmenlerimiz.',
      content: 'Eğitmenlerimizin bir kısmı üniversitede ders veriyor, bir kısmı sektörde çalışıyor. Her eğitmen kendi dersinin planını ve sınavını hazırlar.',
      points: ['8 eğitmen', 'Haftalık soru-cevap saati', 'Dönem sonunda öğrenci anketi'] },
    { id: 'sertifika', name: 'Sertifika Birimi', icon: 'fa-certificate', image: 'images/featured.jpg',
      summary: 'Sertifikaların hazırlandığı birim.',
      content: 'Eğitimi bitirip sınavı geçen öğrencilere dijital sertifika verilir. Her sertifikada bir doğrulama kodu bulunur.',
      points: ['PDF sertifika', 'Doğrulama kodu', 'Kayıp sertifika için yeniden basım'] },
    { id: 'kariyer', name: 'Kariyer Merkezi', icon: 'fa-briefcase', image: 'images/milestones.jpg',
      summary: 'Staj ve iş başvurularında yardım.',
      content: 'Özgeçmiş hazırlama ve mülakat konusunda öğrencilere yardımcı oluruz. Bazı firmalarla staj ilanlarını paylaşırız.',
      points: ['Özgeçmiş kontrolü', 'Deneme mülakatı', 'Staj ilanları'] }
  ];

  /* ---- localStorage tabanlı depo ---- */
  var KEYS = { courses: 'efelearn_courses', announcements: 'efelearn_announcements', messages: 'efelearn_messages' };
  var SEEDS = { courses: COURSES, announcements: ANNOUNCEMENTS, messages: [] };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  var Store = {
    all: function (name) {
      try {
        var raw = localStorage.getItem(KEYS[name]);
        if (raw) { return JSON.parse(raw); }
      } catch (e) { /* localStorage kullanılamıyorsa seed'e düş */ }
      return clone(SEEDS[name]);
    },
    save: function (name, list) {
      try { localStorage.setItem(KEYS[name], JSON.stringify(list)); return true; }
      catch (e) { return false; }
    },
    nextId: function (list) {
      return list.reduce(function (m, x) { return Math.max(m, x.id || 0); }, 0) + 1;
    },
    reset: function () {
      Object.keys(KEYS).forEach(function (k) { localStorage.removeItem(KEYS[k]); });
    },
    /* en yeniden en eskiye sıralı duyurular */
    announcements: function () {
      return this.all('announcements').sort(function (a, b) {
        return (b.date || '').localeCompare(a.date || '') || b.id - a.id;
      });
    },
    course: function (id) {
      return this.all('courses').filter(function (c) { return String(c.id) === String(id); })[0];
    },
    category: function (id) {
      return CATEGORIES.filter(function (c) { return c.id === id; })[0];
    }
  };

  w.SITE = SITE; w.CATEGORIES = CATEGORIES; w.UNITS = UNITS; w.Store = Store;
})(window);
