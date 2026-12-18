export const ingredients = [
  {
    name: "Susu Kambing Etawa",
    category: "Basis",
    description:
      "Memberi tekstur creamy dan rasa lembut sebagai dasar minuman hangat.",
    icon: "milk",
  },
  {
    name: "Kunyit",
    category: "Rempah",
    description:
      "Rempah berwarna keemasan dengan cita rasa hangat yang khas.",
    icon: "sun",
  },
  {
    name: "Jahe Merah",
    category: "Rempah",
    description:
      "Menghadirkan sensasi hangat dan aroma rempah yang nyaman.",
    icon: "flame",
  },
  {
    name: "Kayu Manis",
    category: "Rempah",
    description:
      "Aroma manis alami yang menyeimbangkan rasa susu dan rempah.",
    icon: "sparkles",
  },
  {
    name: "Kapulaga",
    category: "Rempah",
    description:
      "Menambah sentuhan wangi aromatik pada racikan golden milk.",
    icon: "flower",
  },
  {
    name: "Habbatussauda",
    category: "Botani",
    description:
      "Bahan botani pilihan dengan karakter rasa yang khas dan bersahaja.",
    icon: "leaf",
  },
  {
    name: "Chamomile",
    category: "Botani",
    description:
      "Aroma floral lembut yang pas dinikmati sebagai ritual santai.",
    icon: "moon",
  },
] as const;

export const products = [
  {
    id: "coba",
    name: "Paket Coba",
    subtitle: "Mulai dari satu tegukan",
    sachets: 5,
    price: "Hubungi kami",
    badge: "",
    saving: "",
    netWeight: "5 saset · berat per saset mengikuti label kemasan",
    description:
      "Pilihan pas untuk mengenal rasa creamy dan hangat Zoi Golden Milk.",
    image: "/images/zoi-golden-milk-hero.jpeg",
    imageAlt: "Sajian Zoi Golden Milk dan kemasan produk",
    tone: "sage",
  },
  {
    id: "favorit",
    name: "Paket Favorit",
    subtitle: "Beli 5, gratis 5",
    sachets: 10,
    price: "Rp69.950",
    badge: "Paling diminati",
    saving: "Bundling 10 saset",
    netWeight: "10 saset · berat per saset mengikuti label kemasan",
    description:
      "Teman rutinitas harian yang praktis, dengan 5 saset bonus.",
    image: "/images/zoi-golden-milk-favorit.jpeg",
    imageAlt: "Kemasan Zoi Golden Milk dan saset satuan",
    tone: "amber",
  },
  {
    id: "keluarga",
    name: "Paket Keluarga",
    subtitle: "Beli 10, gratis 10",
    sachets: 20,
    price: "Rp137.950",
    badge: "Lebih hemat",
    saving: "Bundling 20 saset",
    netWeight: "20 saset · berat per saset mengikuti label kemasan",
    description:
      "Stok lebih banyak untuk dinikmati bersama di rumah.",
    image: "/images/zoi-golden-milk-family.jpeg",
    imageAlt: "Kemasan paket Zoi Golden Milk dengan saset satuan",
    tone: "olive",
  },
] as const;

export const faqs = [
  {
    question: "Apakah susu kambingnya berbau prengus?",
    answer:
      "Zoi Golden Milk diracik bersama kunyit dan rempah aromatik seperti kayu manis, kapulaga, dan jahe merah untuk menghasilkan rasa creamy dengan aroma rempah yang hangat. Persepsi rasa setiap orang bisa berbeda.",
  },
  {
    question: "Bagaimana aturan minum Zoi Golden Milk?",
    answer:
      "Seduh satu saset dengan 150 ml air hangat, aduk hingga larut, lalu nikmati. Ikuti petunjuk penyajian pada label kemasan dan sesuaikan dengan kebutuhan pribadi.",
  },
  {
    question: "Apakah aman dikonsumsi setiap hari?",
    answer:
      "Produk ini merupakan minuman herbal pendukung kesehatan, bukan obat. Periksa komposisi pada label, terutama jika memiliki alergi atau pantangan bahan tertentu. Bila sedang hamil, menyusui, memiliki kondisi medis, atau mengonsumsi obat, konsultasikan dengan tenaga kesehatan sebelum konsumsi rutin.",
  },
  {
    question: "Apakah produk ini bisa menggantikan obat?",
    answer:
      "Tidak. Zoi Golden Milk bukan obat dan tidak ditujukan untuk mendiagnosis, mengobati, menyembuhkan, atau mencegah penyakit. Tetap ikuti saran tenaga kesehatan untuk perawatan medis.",
  },
] as const;

export const whatsappUrl =
  "https://wa.me/6281234567890?text=Halo%20Zoi%2C%20saya%20ingin%20bertanya%20tentang%20produk.";
