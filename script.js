// ============================================================
// Örnek not verileri
// Her not: başlık, kategori, içerik, etiketler ve tarih içerir.
// ============================================================
const notes = [
  // --- Kimya ---
  {
    title: "Periyodik Tablo Ezber Teknikleri",
    category: "Kimya",
    content:
      "İlk 20 elementi ezberlemek için gruplara ayırma yöntemi çok işe yarıyor. Soy gazları ayrı, alkali metalleri ayrı gruplarda tekrar ediyorum. Hikâye kurma tekniği hafızayı güçlendiriyor.",
    tags: ["periyodik tablo", "ezber", "elementler"],
    date: "2026-08-10",
  },
  {
    title: "Mol Kavramı Soru Çözümü",
    category: "Kimya",
    content:
      "Mol sayısı = kütle / mol kütlesi formülünü kullanarak 10 tane soru çözdüm. Avogadro sayısı 6.02x10^23 ile hesaplamalarda dikkatli olunmalı. Gazların molar hacmi sadece normal koşullarda 22.4 litre.",
    tags: ["mol", "avogadro", "formül"],
    date: "2026-08-09",
  },
  {
    title: "Asit-Baz Dengesi Özet",
    category: "Kimya",
    content:
      "pH = -log[H+] formülü ve kuvvetli/kısa asit ayrımı üzerine notlar. Brønsted-Lowry tanımı: asit proton verir, baz proton alır. Tampon çözeltiler pH değişimine direnç gösterir.",
    tags: ["asit-baz", "pH", "denge"],
    date: "2026-08-05",
  },
  {
    title: "Organik Kimya Fonksiyonel Gruplar",
    category: "Kimya",
    content:
      "Alkol (-OH), aldehit (-CHO), keton ve karboksilik asit (-COOH) gruplarının yapılarını çıkardım. Her birinin birer örnek bileşiği ve IUPAC adlandırma kuralını tabloya döktüm.",
    tags: ["organik kimya", "fonksiyonel grup", "IUPAC"],
    date: "2026-07-28",
  },

  // --- Eğitim ---
  {
    title: "Etkili Ders Çalışma Teknikleri",
    category: "Eğitim",
    content:
      "Pomodoro tekniği (25 dk çalışma + 5 dk mola) odak süremi belirgin şekilde artırdı. Aktif hatırlama ve aralıklı tekrar (spaced repetition) en verimli yöntemler arasında.",
    tags: ["çalışma", "pomodoro", "verimlilik"],
    date: "2026-08-12",
  },
  {
    title: "Sınav Öncesi Son Hafta Planı",
    category: "Eğitim",
    content:
      "Son haftada yeni konu çalışmamaya, sadece deneme ve tekrar yapmaya karar verdim. Her gün bir deneme sınavı, akşam da yanlış analizi. Uyku düzenine dikkat edilecek.",
    tags: ["sınav", "plan", "tekrar"],
    date: "2026-08-11",
  },
  {
    title: "Yabancı Dil Öğrenme Günlüğü",
    category: "Eğitim",
    content:
      "Günde 20 yeni kelime hedefi koydum. Kelimeleri cümle içinde kullanmak ezberden daha kalıcı. Dinleme pratiği için kısa podcastler dinliyorum.",
    tags: ["dil", "kelime", "pratik"],
    date: "2026-08-07",
  },

  // --- Proje fikirleri ---
  {
    title: "Not Alma Uygulaması Fikri",
    category: "Proje fikirleri",
    content:
      "Aranabilir, kategori ve etiket filtreli basit bir not uygulaması. Verileri tarayıcıda localStorage'da saklayıp tamamen bağımsız çalışmasını sağlamak ilk hedef.",
    tags: ["uygulama", "not alma", "web"],
    date: "2026-08-14",
  },
  {
    title: "Bütçe Takip Aracı",
    category: "Proje fikirleri",
    content:
      "Gelir-gider takibi yapan basit bir araç. Aylık grafiklerle harcama kategorilerini görselleştirmek. Önce temel HTML/CSS/JS ile prototip çıkarmayı planlıyorum.",
    tags: ["finans", "bütçe", "grafik"],
    date: "2026-08-06",
  },
  {
    title: "Günlük Alışkanlık Takibi",
    category: "Proje fikirleri",
    content:
      "Her gün yapılacak alışkanlıkları işaretleyip seri (streak) takibi yapan bir uygulama. Motivasyon artırıcı görsel geri bildirim eklemek önemli.",
    tags: ["alışkanlık", "takip", "motivasyon"],
    date: "2026-07-30",
  },

  // --- Günlük notlar ---
  {
    title: "08 Ağustos Günlüğü",
    category: "Günlük notlar",
    content:
      "Bugün verimli bir gündü. Sabah yürüyüşe çıktım, ardından kimya çalıştım. Öğleden sonra kütüphanede arkadaşlarımla soru çözümü yaptık. Akşam için kitap okumaya vakit ayırdım.",
    tags: ["günlük", "verimlilik", "rutin"],
    date: "2026-08-08",
  },
  {
    title: "Hafta Sonu Planları",
    category: "Günlük notlar",
    content:
      "Cumartesi günü doğa yürüyüşüne çıkmayı, Pazar gününü ise tamamen dinlenmeye ve haftalık ders programını gözden geçirmeye ayırmayı planlıyorum.",
    tags: ["hafta sonu", "plan", "dinlenme"],
    date: "2026-08-02",
  },
  {
    title: "Yeni Hedefler Listesi",
    category: "Günlük notlar",
    content:
      "Bu ay için üç hedef belirledim: bir kitabı bitirmek, düzenli egzersiz yapmak ve günlük İngilizce kelime çalışmak. İlerlemeyi her hafta değerlendireceğim.",
    tags: ["hedef", "kişisel gelişim", "aylık plan"],
    date: "2026-08-01",
  },

  // --- Araştırma ---
  {
    title: "Yapay Zekâ Nedir?",
    category: "Araştırma",
    content:
      "Yapay zekânın temel alt alanları: makine öğrenmesi, derin öğrenme ve doğal dil işleme. Yapay zekânın eğitim ve sağlık alanındaki kullanım örnekleri üzerine kaynak topladım.",
    tags: ["yapay zekâ", "makine öğrenmesi", "teknoloji"],
    date: "2026-08-13",
  },
  {
    title: "Uyku ve Verimlilik İlişkisi",
    category: "Araştırma",
    content:
      "Araştırmalar 7-8 saat uykunun öğrenme ve hafıza için kritik olduğunu gösteriyor. Uyku sırasında bilgilerin pekiştiği ve gün içinde öğrenilenlerin hafızaya aktarıldığı vurgulanıyor.",
    tags: ["uyku", "verimlilik", "sağlık"],
    date: "2026-08-04",
  },
  {
    title: "Zaman Yönetimi Yöntemleri",
    category: "Araştırma",
    content:
      "Eisenhower matrisi (önemli/acil) ve zaman bloklama yöntemleri üzerine okudum. Günü belirli bloklara ayırıp her bloğa tek bir görev atamak odaklanmayı artırıyor.",
    tags: ["zaman yönetimi", "üretkenlik", "odaklanma"],
    date: "2026-07-27",
  },

  // --- Yapılacak işler ---
  {
    title: "Bu Hafta Yapılacaklar",
    category: "Yapılacak işler",
    content:
      "1) Kimya mol sorularını bitir, 2) Proje prototipinin HTML iskeletini kur, 3) Kütüphaneden kitap al, 4) Haftalık spor programını güncelle.",
    tags: ["görev", "haftalık", "liste"],
    date: "2026-08-11",
  },
  {
    title: "Kitap Listesi",
    category: "Yapılacak işler",
    content:
      "Okunacak kitaplar: Bir bilim kurgu romanı, zaman yönetimi üzerine bir kitap ve tarih konulu bir eser. İlkini bu hafta bitirmeyi hedefliyorum.",
    tags: ["kitap", "okuma listesi", "kültür"],
    date: "2026-08-03",
  },
  {
    title: "Odadaki Düzenleme Görevleri",
    category: "Yapılacak işler",
    content:
      "Çalışma masasını topla, eski defterleri arşivle, kablo düzenleyiciler al, kitaplığı yeniden düzenle. Hafta sonuna kadar bitir.",
    tags: ["düzen", "görev", "ev işi"],
    date: "2026-07-29",
  },
  {
    title: "Spor Programı Güncellemesi",
    category: "Yapılacak işler",
    content:
      "Haftada 3 gün koşu + 2 gün kuvvet antrenmanı planı. Pazartesi, Çarşamba, Cuma koşu; Salı ve Perşembe kuvvet. Pazar tamamen dinlenme.",
    tags: ["spor", "sağlık", "program"],
    date: "2026-07-26",
  },
];

// ============================================================
// Durum ve referanslar
// ============================================================
const searchInput = document.getElementById("searchInput");
const categoryFilters = document.getElementById("categoryFilters");
const notesGrid = document.getElementById("notesGrid");
const emptyState = document.getElementById("emptyState");
const resultsMeta = document.getElementById("resultsMeta");
const clearButton = document.getElementById("clearButton");

let activeCategory = "Tümü";

// Tarih formatını Türkçe'ye çevir (YYYY-AA-GG -> GG AA YYYY)
function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  const months = [
    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık",
  ];
  return `${day} ${months[Number(month) - 1]} ${year}`;
}

// Kategorileri çıkar (görünüm sırası korunur, tekrar yok)
function getCategories() {
  const categories = ["Tümü"];
  for (const note of notes) {
    if (!categories.includes(note.category)) {
      categories.push(note.category);
    }
  }
  return categories;
}

// HTML özel karakterlerini güvenle kaçır
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Arama kelimesini vurgula
function highlight(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  return escaped.replace(regex, '<mark>$1</mark>');
}

// Kategori filtre çiplerini oluştur
function renderFilters() {
  categoryFilters.innerHTML = "";
  for (const category of getCategories()) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "filter-chip";
    chip.textContent = category;
    chip.setAttribute("role", "tab");
    chip.setAttribute("aria-selected", category === activeCategory ? "true" : "false");
    if (category === activeCategory) {
      chip.classList.add("active");
    }
    chip.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderNotes();
    });
    categoryFilters.appendChild(chip);
  }
}

// Not kartı oluştur
function createNoteCard(note, query) {
  const card = document.createElement("article");
  card.className = "note-card";

  const top = document.createElement("div");
  top.className = "note-top";

  const category = document.createElement("span");
  category.className = "note-category";
  category.textContent = note.category;

  const date = document.createElement("span");
  date.className = "note-date";
  date.textContent = formatDate(note.date);

  top.appendChild(category);
  top.appendChild(date);

  const title = document.createElement("h3");
  title.className = "note-title";
  title.innerHTML = highlight(note.title, query);

  const content = document.createElement("p");
  content.className = "note-content";
  content.innerHTML = highlight(note.content, query);

  const tags = document.createElement("div");
  tags.className = "note-tags";
  for (const tag of note.tags) {
    const tagEl = document.createElement("span");
    tagEl.className = "tag";
    tagEl.innerHTML = highlight(tag, query);
    tagEl.addEventListener("click", () => {
      searchInput.value = tag;
      renderNotes();
    });
    tags.appendChild(tagEl);
  }

  card.appendChild(top);
  card.appendChild(title);
  card.appendChild(content);
  card.appendChild(tags);
  return card;
}

// Notları filtrele ve render et
function renderNotes() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = notes.filter((note) => {
    // Kategori filtresi
    if (activeCategory !== "Tümü" && note.category !== activeCategory) {
      return false;
    }

    // Arama filtresi (başlık, içerik, kategori, etiket)
    if (query) {
      const haystack = [
        note.title,
        note.content,
        note.category,
        ...note.tags,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  // Sonuç sayısını göster
  resultsMeta.textContent = `${filtered.length} not bulundu`;

  // Listeyi temizle ve yeniden doldur
  notesGrid.innerHTML = "";
  for (const note of filtered) {
    notesGrid.appendChild(createNoteCard(note, query));
  }

  // Boş durum mesajı
  emptyState.hidden = filtered.length !== 0;
}

// Filtreleri sıfırla
function resetFilters() {
  searchInput.value = "";
  activeCategory = "Tümü";
  renderFilters();
  renderNotes();
  searchInput.focus();
}

// ============================================================
// Olay dinleyicileri ve başlangıç
// ============================================================
searchInput.addEventListener("input", renderNotes);
clearButton.addEventListener("click", resetFilters);

renderFilters();
renderNotes();
