import type { CaseStudyProject } from "@/data/projects";
import type { CmsProject } from "@/lib/cms/types";
import type { Locale } from "./config";

export interface ProjectIdTranslation {
  title: string;
  sector: string;
  summary: string;
  overview: string;
  deliverables?: string[];
  galleryCaptions?: Record<number, string>;
}

export const PROJECT_ID_TRANSLATIONS: Record<string, ProjectIdTranslation> = {
  "bni-loyalty-golf-tournament": {
    title: "BNI Asset Management — Turnamen Golf 2022",
    sector: "Jasa Keuangan & Acara Korporasi",
    summary:
      "Identitas acara lengkap, backdrop pameran lengkung, meja registrasi, dan paket merchandise turnamen untuk BNI Asset Management Golf Tournament 2022 di Sentul Highlands Golf Club.",
    overview:
      "PT Warna Timur Kreasindo mengembangkan identitas visual terpadu serta seluruh titik sentuh fisik untuk BNI Asset Management Golf Tournament 2022 — menyatukan signage acara, meja registrasi pop-up, apparel golf khusus, handuk bordir, payung, sarung tangan golf, dan paper bag VIP.",
    deliverables: [
      "Sistem Identitas Acara",
      "Backdrop Lengkung & Meja Registrasi Pop-Up",
      "Polo & Apparel Golf",
      "Handuk Bordir & Payung",
      "Paper Bag VIP & Sarung Tangan Golf",
    ],
    galleryCaptions: {
      0: "Backdrop Acara Lengkung & Meja Registrasi",
      1: "Paper Bag VIP (Edisi Putih & Oranye Korporasi)",
      2: "Detail Handuk Golf Bordir",
      3: "Paket Polo Turnamen, Payung, Sarung Tangan & Handuk Golf",
    },
  },
  "birdie-exhibition-booth-commercial-photography": {
    title: "Birdie — Booth Pameran & Lookbook Produk Komersial",
    sector: "Gaya Hidup & Produk Konsumen",
    summary:
      "Booth pameran, meja aktivasi pop-up, dan fotografi gaya hidup editorial 16:9 untuk koleksi ransel urban Birdie.",
    overview:
      "WTK memproduksi aset aktivasi merek fisik Birdie sekaligus fotografi gaya hidup komersial yang menampilkan edisi ransel Biru, Cokelat, dan Hitam dalam latar ruang urban Indonesia yang autentik.",
    deliverables: [
      "Booth Pameran 3×3",
      "Meja Aktivasi Pop-Up",
      "Fotografi Gaya Hidup Komersial",
      "Visual Lookbook Editorial",
    ],
    galleryCaptions: {
      0: "Booth Pameran 3×3 & Aktivasi Ritel",
      1: "Meja Aktivasi Pop-Up di Klub Golf",
      2: "Lookbook Komersial — Edisi Biru",
      3: "Lookbook Komersial — Edisi Cokelat",
      4: "Lookbook Komersial — Edisi Hitam",
    },
  },
  "pt-masmindo-dwi-area-corporate-identity": {
    title: "PT Masmindo Dwi Area — Identitas Korporasi & Sistem Digital",
    sector: "Pertambangan & Sumber Daya Alam",
    summary:
      "Penerapan identitas korporasi menyeluruh meliputi signage lobi arsitektural, booth pameran, sistem template media sosial, alat tulis eksekutif, merchandise lapangan, dan branding armada operasional.",
    overview:
      "PT Warna Timur Kreasindo bermitra dengan PT Masmindo Dwi Area untuk menyatukan komunikasi korporasi lintas ruang kantor fisik, pameran, kanal digital, alat tulis perusahaan, perlengkapan keselamatan, dan kendaraan operasional.",
    deliverables: [
      "Signage Dinding Lobi",
      "Desain Booth Pameran",
      "Sistem Visual Media Sosial",
      "Paket Alat Tulis Korporasi",
      "Merchandise & Perlengkapan Keselamatan",
      "Branding Armada Operasional",
    ],
    galleryCaptions: {
      0: "Logo Dinding Lobi Arsitektural 3D",
      1: "Booth Pameran Korporasi",
      2: "Sistem Visual Media Sosial (Grid 8 Unggahan)",
      3: "Alat Tulis Korporasi — Kartu Nama, Kop Surat, Map & Amplop",
      4: "Merchandise Korporasi & Perlengkapan Keselamatan Lapangan",
      5: "Branding Armada Operasional & Helikopter",
    },
  },
  "one-six-two-brand-identity-apparel": {
    title: "ONE SIX TWO — Identitas Merek Streetwear & Kampanye Sosial",
    sector: "Streetwear & Gaya Hidup Anak Muda",
    summary:
      "Identitas merek streetwear yang tegas mencakup signage toko arsitektural, emblem emboss, grid kampanye media sosial, grafis apparel, papan skateboard, dan kemasan pengiriman.",
    overview:
      "WTK merancang bahasa visual khas ONE SIX TWO di seluruh titik sentuh ritel fisik, apparel streetwear, papan skateboard kustom, kotak pengiriman bermerek, serta kampanye media sosial yang energik.",
    deliverables: [
      "Identitas Merek & Emblem",
      "Signage Bangunan",
      "Grid Kampanye Media Sosial",
      "Grafis Apparel & Skateboard",
      "Kemasan & Lakban Bermerek",
    ],
    galleryCaptions: {
      0: "Signage Ritel Arsitektural",
      1: "Eksplorasi Emblem Merek 3D",
      2: "Grid Visual Kampanye Media Sosial",
      3: "Apparel Streetwear & Papan Skateboard Kustom",
      4: "Kotak Pengiriman, Lakban Bermerek & Hangtag Tenun",
    },
  },
  "aspgi-golf-superintendent-seminar-identity": {
    title: "ASPGI — Identitas Acara, Backdrop Panggung & Materi Peserta",
    sector: "Asosiasi Golf & Olahraga",
    summary:
      "Identitas acara lengkap, backdrop panggung ballroom, buku prosiding seminar, sertifikat, brosur, serta merchandise resmi peserta untuk ASPGI.",
    overview:
      "PT Warna Timur Kreasindo merancang sistem branding acara dan materi cetak terpadu untuk Asosiasi Superintendent Padang Golf Indonesia (ASPGI), menyatukan panggung ballroom berskala besar dengan publikasi cetak dan merchandise peserta.",
    deliverables: [
      "Backdrop Panggung Ballroom",
      "Materi Cetak Acara (Buku, Sertifikat & Brosur)",
      "Apparel & Topi Resmi Peserta",
      "Sistem Tote Bag & Lanyard ID",
    ],
    galleryCaptions: {
      0: "01 — Instalasi backdrop panggung utama ballroom",
      1: "02 — Polo resmi peserta, topi, tote bag & lanyard ID",
      2: "03 — Sertifikat resmi, buku prosiding & brosur lipat tiga",
      3: "04 — Aplikasi apparel & merchandise peserta saat acara",
    },
  },
  "pdam-tirta-pakuan-corporate-calendars": {
    title: "PDAM Tirta Pakuan Kota Bogor — Kalender Meja & Dinding Korporasi",
    sector: "Utilitas Publik & Institusi Pemerintah",
    summary:
      "Fotografi editorial, sentuhan ilustrasi cat air, dan desain publikasi cetak untuk Kalender Meja 20×20 cm serta Kalender Dinding Dwibulanan 40×60 cm PDAM Tirta Pakuan Kota Bogor.",
    overview:
      "WTK memproduksi seri kalender korporasi lengkap untuk PDAM Tirta Pakuan Kota Bogor, menonjolkan dedikasi pegawai, program Rencana Pengamanan Air Minum (RPAM), dan kualitas layanan pelanggan dalam format meja 20×20 cm serta dinding 40×60 cm.",
    deliverables: [
      "Kalender Meja Persegi 20×20 cm",
      "Kalender Dinding Dwibulanan 40×60 cm",
      "Fotografi Editorial Pegawai & Sentuhan Cat Air",
      "Persiapan Produksi Cetak",
    ],
    galleryCaptions: {
      0: "Kalender Meja Persegi 20×20 cm — Presentasi Meja Eksekutif",
      1: "Kalender Dinding Dwibulanan 40×60 cm — Instalasi Ruang Kantor",
      2: "Kalender Meja 20×20 cm — Sampul & Halaman Jan–Feb",
      3: "Kalender Dinding 40×60 cm — Sampul & Halaman Jan–Feb",
    },
  },
  "bri-sustainability-report-2021": {
    title: "PT Bank Rakyat Indonesia (BRI) — Laporan Keberlanjutan 2021",
    sector: "Perbankan & Jasa Keuangan",
    summary:
      "Tata letak editorial dan desain publikasi eksekutif untuk Laporan Keberlanjutan BRI 2021, menerjemahkan komitmen ESG ke dalam publikasi korporasi yang jernih dan berwibawa.",
    overview:
      "WTK merancang presentasi visual dan arsitektur editorial untuk Laporan Keberlanjutan BRI 2021, menyeimbangkan kredibilitas institusional dengan kejelasan editorial yang hangat.",
    deliverables: [
      "Desain Editorial Laporan Keberlanjutan",
      "Narasi Visual ESG",
      "Tata Letak Cetak Eksekutif",
    ],
    galleryCaptions: {
      0: "Laporan Keberlanjutan BRI 2021 — Presentasi Cetak Eksekutif",
    },
  },
  "bank-indonesia-anugerah-jurnalistik": {
    title: "Bank Indonesia — Signage Digital Anugerah Jurnalistik",
    sector: "Bank Sentral & Institusi",
    summary:
      "Desain key visual dan presentasi totem digital berdiri untuk program penghargaan korporasi Anugerah Jurnalistik Bank Indonesia.",
    overview:
      "WTK merancang key visual institusional dan tampilan signage digital lobi untuk acara Anugerah Jurnalistik Bank Indonesia, memastikan wibawa visual yang rapi di ruang korporasi formal.",
    deliverables: [
      "Key Visual Institusional",
      "Signage Digital & Tampilan Totem",
      "Materi Komunikasi Acara",
    ],
    galleryCaptions: {
      0: "Anugerah Jurnalistik — Totem Digital Lobi Institusional",
    },
  },
  "erfina-kencana-regency-exhibition-booth": {
    title: "Erfina Kencana Regency — Booth Pameran Properti",
    sector: "Properti & Real Estat",
    summary:
      "Booth pameran atrium mal kustom dan branding ruang untuk pameran hunian Erfina Kencana Regency di Indonesia.",
    overview:
      "WTK merancang dan memvisualisasikan booth pameran properti yang bersih dan ramah untuk Erfina Kencana Regency dengan pencahayaan display terpadu, area konsultasi, dan signage merek arsitektural.",
    deliverables: [
      "Booth Pameran Mal Kustom",
      "Grafis Ruang & Lingkungan",
      "Area Display Properti & Konsultasi",
    ],
    galleryCaptions: {
      0: "Booth Pameran Properti Atrium Mal",
    },
  },
  "perumda-pasar-pakuan-jaya-environmental-graphics": {
    title: "Perumda Pasar Pakuan Jaya — Interior Kantor & Grafis Lingkungan",
    sector: "BUMD & Pengelolaan Pasar Daerah",
    summary:
      "Branding interior lingkungan kerja, panel dinding visi-misi, bingkai fotografi pasar tematik, dan grafis koridor untuk kantor pusat Perumda Pasar Pakuan Jaya.",
    overview:
      "PT Warna Timur Kreasindo merancang dan memvisualisasikan grafis lingkungan kantor untuk Perumda Pasar Pakuan Jaya di Kota Bogor — mengubah lobi resepsionis dan koridor kantor menjadi ruang institusional yang ramah.",
    deliverables: [
      "Grafis Dinding Lobi Resepsionis",
      "Panel Display Visi & Misi",
      "Seri Fotografi Berbingkai Tematik",
      "Grafis Koridor & Penunjuk Arah",
    ],
    galleryCaptions: {
      0: "01 — Grafis Dinding Lobi & Resepsionis Utama",
      1: "02 — Perspektif Area Tunggu Resepsionis",
      2: "03 — Detail Bingkai Dinding Lingkungan Kerja",
      3: "04 — Grafis Koridor Kantor & Penunjuk Arah",
      4: "05 — Grafis Koridor Sayap Eksekutif",
    },
  },
  "royal-hotel-bogor-lounge-bar-spatial": {
    title: "Royal Hotel Bogor — Desain Ruang & Interior Lounge Bar",
    sector: "Perhotelan & Hospitality",
    summary:
      "Desain interior perhotelan kontemporer yang hangat dan konsep ruang meja bar kustom untuk area lounge Royal Hotel Bogor.",
    overview:
      "WTK mengembangkan konsep desain ruang dan arahan material untuk Lounge Bar Royal Hotel Bogor, memadukan kehangatan kayu, pencahayaan arsitektural, dan zonasi hospitality yang akrab.",
    deliverables: [
      "Desain Ruang Hospitality",
      "Konsep Meja Bar Kustom",
      "Arahan Pencahayaan & Material Interior",
    ],
    galleryCaptions: {
      0: "Meja Lounge Bar & Interior Hospitality",
    },
  },
  "omron-robotics-event-backwall": {
    title: "OMRON — Backwall Acara Robotika Industri",
    sector: "Otomasi Industri & Teknologi",
    summary:
      "Identitas visual acara dan desain backwall panggung format besar untuk seminar otomasi industri dan robotika OMRON.",
    overview:
      "WTK memproduksi grafis backwall panggung yang bersih dan berdampak tinggi serta branding acara teknis untuk pameran robotika korporasi OMRON Indonesia.",
    deliverables: [
      "Desain Backwall Acara",
      "Branding Seminar Korporasi",
      "Artwork Produksi Format Besar",
    ],
    galleryCaptions: {
      0: "Seminar Robotika Industri — Backwall Panggung",
    },
  },
  "samdhana-institute-jambore-nusantara": {
    title: "The Samdhana Institute — Panggung & Acara Jambore Nusantara",
    sector: "Lembaga Lingkungan & Sosial",
    summary:
      "Backdrop panggung utama dan sistem visual acara institusional untuk pertemuan Jambore Nusantara The Samdhana Institute.",
    overview:
      "WTK menciptakan backdrop panggung utama dan grafis komunikasi acara untuk Jambore Nusantara, menyatukan kehangatan budaya Indonesia dengan pesan institusional yang jernih.",
    deliverables: [
      "Backdrop Panggung Utama (5×3 m)",
      "Key Visual Acara",
      "Standing Banner & Materi Cetak",
    ],
    galleryCaptions: {
      0: "Jambore Nusantara — Backdrop Panggung Utama Ballroom",
    },
  },
  "pisangnoona-fnb-branding-social-content": {
    title: "Pisangnoona — Visual Merek F&B, Materi Kafe & Media Sosial",
    sector: "Makanan & Minuman (F&B)",
    summary:
      "Branding visual F&B yang segar meliputi signage menu akrilik kafe, selebaran meja promosi A5, tata letak fotografi makanan, dan kampanye promo Instagram untuk Pisangnoona.",
    overview:
      "WTK mengembangkan visual pemasaran F&B lengkap untuk Pisangnoona — mulai dari papan menu akrilik gerai dan selebaran meja hingga kartu fotografi produk yang menggugah selera serta promo media sosial.",
    deliverables: [
      "Signage Menu Akrilik Kafe",
      "Selebaran Promosi A5",
      "Kartu Fotografi Produk & Makanan",
      "Kampanye Instagram Story & Promo",
    ],
    galleryCaptions: {
      0: "Signage Menu Akrilik di Gerai",
      1: "Selebaran Meja Promosi A5 & Pengalaman Kafe",
      2: "Fotografi Produk & Sistem Promo Media Sosial",
    },
  },
  "hospitality-wood-brass-sign-system": {
    title: "Hospitality Wayfinding — Sistem Signage Kayu & Kuningan",
    sector: "Perhotelan & Signage Arsitektural",
    summary:
      "Sistem signage penunjuk arah arsitektural khusus berbahan kayu mahoni gelap dan pelat kuningan brushed untuk ruang perhotelan premium di Indonesia.",
    overview:
      "WTK merancang keluarga penunjuk arah arsitektural yang serasi memadukan tekstur kayu hangat, pelat kuningan brushed berpotongan presisi, dan piktogram universal yang tajam untuk koridor hotel serta resor kelas atas.",
    deliverables: [
      "Desain Sistem Signage Penunjuk Arah",
      "Keluarga Piktogram Khusus",
      "Spesifikasi Material & Fabrikasi",
    ],
    galleryCaptions: {
      0: "Instalasi Koridor Arsitektural — Plakat Kayu Mahoni & Kuningan Brushed",
      1: "Seri Lengkap Plakat Penunjuk Arah Kayu & Kuningan",
    },
  },
  "hm-sampoerna-corporate-ramadan-gathering": {
    title: "PT HM Sampoerna Tbk. — Desain Panggung Buka Puasa Bersama Media",
    sector: "FMCG & Acara Korporasi",
    summary:
      "Backdrop panggung ballroom format besar dan lingkungan visual acara korporasi untuk Buka Puasa Bersama Media PT HM Sampoerna Tbk. di Jakarta.",
    overview:
      "WTK merancang backdrop panggung utama ('Mitra Setara Sukses Bersama') serta atmosfer visual untuk acara silaturahmi media korporasi PT HM Sampoerna Tbk. di Jakarta.",
    deliverables: [
      "Backdrop Panggung Ballroom Format Besar",
      "Arahan Visual Acara Korporasi",
      "Artwork Siap Produksi",
    ],
    galleryCaptions: {
      0: "Buka Puasa Bersama Media — Instalasi Panggung Utama Ballroom",
    },
  },
  "pt-yasunli-palm-hill-golf-cart-branding": {
    title: "PT Yasunli Abadi Utama Plastik — Branding Armada Golf Cart",
    sector: "Manufaktur Industri & Branding Luar Ruang",
    summary:
      "Branding armada luar ruang pada golf cart di Palm Hill Golf Club Sentul, menampilkan kapabilitas manufaktur palet plastik industri PT Yasunli.",
    overview:
      "WTK merancang dan memproduksi stiker kaca depan 80×20 cm berdampak visual tinggi yang dipasang pada armada golf cart di Palm Hill Golf Club Sentul untuk PT Yasunli Abadi Utama Plastik.",
    deliverables: [
      "Desain Stiker Kaca Depan Armada 80×20 cm",
      "Penempatan Merek Luar Ruang",
      "Supervisi Cetak & Pemasangan",
    ],
    galleryCaptions: {
      0: "Branding Armada Golf Cart — Instalasi Palm Hill Golf Club",
      1: "Master Artwork Stiker Kaca Depan 80×20 cm",
    },
  },
  "sumbawa-timur-mining-world-environment-day-2022": {
    title: "PT Sumbawa Timur Mining — Hari Lingkungan Hidup Sedunia 2022",
    sector: "Pertambangan & Keberlanjutan ESG",
    summary:
      "Identitas visual acara, plakat penghargaan akrilik bulat, apparel kampanye, dan tumbler metalik ramah lingkungan untuk Hari Lingkungan Hidup Sedunia 2022 (#OnlyOneEarth) PT Sumbawa Timur Mining.",
    overview:
      "WTK mengembangkan identitas kampanye dan paket merchandise fisik untuk peringatan Hari Lingkungan Hidup Sedunia 2022 PT Sumbawa Timur Mining, menyatukan pesan lingkungan '#OnlyOneEarth' dengan ketelitian produksi korporasi.",
    deliverables: [
      "Plakat Penghargaan Akrilik Bulat",
      "Desain Kaos Kampanye",
      "Tumbler Metalik Khusus (3 Warna)",
      "Identitas Visual Acara ESG",
    ],
    galleryCaptions: {
      0: "Hari Lingkungan Hidup Sedunia 2022 (#OnlyOneEarth) — Plakat, Apparel & Tumbler",
      1: "Plakat Penghargaan Akrilik Bulat Kustom — Lomba Pupuk Cair",
    },
  },
  "pt-sumbawa-timur-mining-corporate-identity": {
    title: "PT Sumbawa Timur Mining (STM) — Sistem Identitas Merek Terpadu",
    sector: "Pertambangan & Eksplorasi Mineral",
    summary:
      "Penerapan identitas korporasi menyeluruh untuk PT Sumbawa Timur Mining ('Copper Powers Progress') meliputi alat tulis, situs web digital, majalah Bune Haba, media sosial, seragam lapangan, helm keselamatan, dan armada operasional.",
    overview:
      "PT Warna Timur Kreasindo bermitra dengan PT Sumbawa Timur Mining untuk merancang sistem visual korporasi berstandar internasional yang terpadu meliputi alat tulis eksekutif, situs web responsif, publikasi editorial, template media sosial, pakaian kerja lapangan, perlengkapan K3 (HSE), dan kendaraan operasional.",
    deliverables: [
      "Paket Alat Tulis Korporasi",
      "Sistem UI Situs Web Responsif",
      "Majalah Editorial Bune Haba",
      "Sistem Visual Media Sosial",
      "Seragam Lapangan & Perlengkapan K3",
      "Armada Operasional & Merchandise",
    ],
    galleryCaptions: {
      0: "Paket Alat Tulis & Identitas Korporasi",
      1: "Sistem Situs Web Korporasi — Desktop, Tablet & Mobile",
      2: "Desain Editorial Majalah Korporasi Bune Haba",
      3: "Sistem Konten & Story Media Sosial",
      4: "Sistem Seragam & Pakaian Kerja Operasional Lapangan",
      5: "Armada Operasional, Helm Keselamatan & Merchandise Korporasi",
    },
  },
  "pt-sumbawa-timur-geothermal-corporate-identity": {
    title: "PT Sumbawa Timur Geothermal (STG) — Identitas Merek Energi Bersih",
    sector: "Panas Bumi & Energi Terbarukan",
    summary:
      "Sistem identitas korporasi menyeluruh untuk PT Sumbawa Timur Geothermal ('Nature Energizing Progress'), menyatukan alat tulis eksekutif, platform digital, seragam lapangan, perlengkapan K3, dan branding armada lokasi.",
    overview:
      "WTK mengembangkan identitas korporasi energi bersih yang khas untuk PT Sumbawa Timur Geothermal mencakup alat tulis eksekutif, situs web digital, template media sosial, seragam teknis lapangan, helm dan rompi keselamatan, kendaraan operasional Hilux, serta merchandise korporasi.",
    deliverables: [
      "Paket Alat Tulis Korporasi",
      "Sistem Situs Web & Media Sosial",
      "Seragam Lapangan & Rompi Keselamatan",
      "Branding Helm K3 (HSE)",
      "Livery Kendaraan Operasional",
      "Merchandise Korporasi & Editorial",
    ],
    galleryCaptions: {
      0: "Paket Alat Tulis & Identitas Korporasi",
      1: "Sistem Situs Web Korporasi — Desktop, Tablet & Mobile",
      2: "Konten & Grid Visual Media Sosial",
      3: "Sistem Seragam Teknis & Pakaian Kerja Lapangan",
      4: "Helm Keselamatan K3 & Rompi Lapangan Visibilitas Tinggi",
      5: "Armada Operasional, Editorial & Merchandise Korporasi",
    },
  },
  "vale-base-metals-exhibition-booth-2025": {
    title: "Vale Base Metals — Booth Pameran & Desain Ruang 2025",
    sector: "Pertambangan Global & Ketahanan Mineral",
    summary:
      "Paviliun pameran arsitektural khusus untuk Vale Base Metals ('Providing Mineral Security'), memadukan dinding display pelet nikel lengkung, taman botani vertikal hidup, dan lengkungan konsultasi bercahaya.",
    overview:
      "PT Warna Timur Kreasindo merancang paviliun pameran utama Vale Base Metals 2025 — memadukan kehijauan vertikal biofilik, etalase sampel mineral, dan lengkungan konsultasi cyan arsitektural menjadi ruang pameran berstandar internasional yang mengundang.",
    deliverables: [
      "Arsitektur Booth Pameran 3D",
      "Desain Ruang & Dinding Biofilik",
      "Grafis Lingkungan & Signage",
      "Tata Letak Lounge Konsultasi VIP",
    ],
    galleryCaptions: {
      0: "Perspektif Lorong Pameran — Dinding Botani & Lengkungan Konsultasi Vale",
      1: "Elevasi Arsitektural 3D — Tampak Depan",
      2: "Detail Ruang 3D — Lengkungan Bercahaya & Lounge VIP",
    },
  },
  "mining-exploration-field-photography": {
    title: "Fotografi Eksplorasi Pertambangan & Operasi Lapangan",
    sector: "Pertambangan, Energi & Sumber Daya Alam",
    summary:
      "Fotografi dokumenter dan industri langsung di lokasi yang merekam eksplorasi geologi, logistik helikopter, kru pengeboran, gudang sampel inti, dan tim teknik lapangan di Indonesia.",
    overview:
      "PT Warna Timur Kreasindo mendokumentasikan eksplorasi pertambangan dan operasi lapangan berskala penuh — memadukan keaslian dokumenter lapangan dengan disiplin pencahayaan editorial untuk laporan korporasi, pustaka merek, dan komunikasi eksekutif.",
    deliverables: [
      "Fotografi Dokumenter Lapangan Industri",
      "Liputan Operasi Udara & Helikopter",
      "Potret K3 & Tim Lapangan",
      "Pustaka Gambar Korporasi Resolusi Tinggi",
    ],
    galleryCaptions: {
      0: "Logistik Udara & Dukungan Helikopter Lokasi",
      1: "Briefing Keselamatan Operasional di Lapangan",
      2: "Operasi Kru Pengeboran Inti Aktif",
      3: "Potret Geolog Eksplorasi Lapangan",
      4: "Gudang Penyimpanan Inti & Inspeksi Sampel",
      5: "Pengukuran Presisi Sampel Inti Geologi",
      6: "Operasi Alat Berat & Pekerjaan Tanah",
    },
  },
  "industrial-fabrication-engineering-photography": {
    title: "Fotografi Fabrikasi Industri, Permesinan & Korporasi",
    sector: "Rekayasa Berat & Fabrikasi",
    summary:
      "Fotografi industri berkontras tinggi yang merekam fabrikasi baja, keahlian pengelasan, bengkel rekondisi pompa, tim teknik permesinan, dan kolaborasi ruang kantor korporasi.",
    overview:
      "WTK memproduksi pustaka dokumentasi visual lengkap untuk fasilitas rekayasa berat dan fabrikasi — menyeimbangkan pencahayaan bengkel yang dramatis dengan potret korporasi yang bersih untuk company profile serta komunikasi B2B.",
    deliverables: [
      "Fotografi Bengkel & Pengelasan",
      "Dokumentasi Permesinan & Rekondisi Pompa",
      "Potret Editorial Tim Teknik",
      "Fotografi Aktivitas Kantor Korporasi",
    ],
    galleryCaptions: {
      0: "Pengelasan Presisi Bengkel Industri",
      1: "Potret Tim Teknik Industri & Permesinan",
      2: "Operasi Rekondisi & Perawatan Pompa Industri",
      3: "Kolaborasi Tim Teknik Korporasi",
    },
  },
  "commercial-product-studio-photography": {
    title: "Fotografi Produk Komersial Skincare & Kecantikan",
    sector: "Kecantikan, Kosmetik & Produk Konsumen",
    summary:
      "Fotografi produk studio komersial yang tajam dan menonjolkan tekstur untuk lini skincare, kosmetik, dan perawatan diri — siap pakai untuk e-commerce, iklan digital, dan katalog ritel.",
    overview:
      "WTK mengeksekusi pencahayaan studio terukur dan retouching akurat warna untuk koleksi kecantikan dan skincare, menonjolkan detail finishing kemasan, kejernihan, dan daya tarik komersial di etalase.",
    deliverables: [
      "Packshot Studio Komersial",
      "Retouching Produk Akurat Warna",
      "Aset E-Commerce & Kampanye Digital",
    ],
    galleryCaptions: {
      0: "01 — Avotte Sweet Peach Pudding Pack · Kampanye Editorial",
      1: "02 — D'CIE Skin Revolution 5D & MOEL Rizette · Seri Kosmetik Mewah",
      2: "03 — Around Me Strawberry Enriched Lip Essence · Iklan Studio",
    },
  },
  "koni-kota-bogor-indoor-action-film": {
    title: "KONI Kota Bogor — Film Aksi Olahraga Indoor",
    sector: "Olahraga & Institusi",
    summary:
      "Film aksi indoor sinematik berkontras tinggi yang menangkap disiplin, intensitas, dan semangat juang atlet KONI Kota Bogor.",
    overview:
      "Diproduksi oleh PT Warna Timur Kreasindo untuk KONI Kota Bogor, film aksi indoor berdurasi 60 detik ini memadukan pencahayaan studio dramatis, pergerakan kamera kinetis, dan tata suara ritmis untuk menyoroti dedikasi para atlet.",
    deliverables: [
      "Film Komersial & Korporasi",
      "Produksi Video",
      "Sinematografi",
      "Color Grading",
      "Tata Suara",
    ],
  },
  "birdie-brand-commercial-film": {
    title: "Birdie — Film Komersial Merek & Produk",
    sector: "Apparel Golf & Gaya Hidup",
    summary:
      "Film merek komersial yang menampilkan identitas gaya hidup dan apparel golf Birdie melalui sinematografi tajam serta ritme editorial modern.",
    overview:
      "PT Warna Timur Kreasindo menyutradarai dan memproduksi video komersial untuk Birdie, menyatukan narasi gaya hidup, detail produk apparel, dan suasana merek yang berkelas.",
    deliverables: [
      "Film Komersial & Korporasi",
      "Produksi Video",
      "Narasi Digital",
      "Color Grading",
    ],
  },
  "elti-gramedia-english-curriculum-books": {
    title: "ELTI Gramedia — Sistem Penerbitan Kurikulum Bahasa Inggris 49 Volume",
    sector: "Pendidikan & Penerbitan Akademik",
    summary:
      "Arsitektur sampul menyeluruh, ilustrasi karakter khusus, sistem pengkodean warna berjenjang, dan tata letak editorial akademik untuk 49 volume buku pembelajaran bahasa Inggris dari TK hingga persiapan TOEFL®.",
    overview:
      "PT Warna Timur Kreasindo bermitra dengan ELTI Gramedia untuk merancang dan memproduksi seri buku pembelajaran bahasa Inggris terpadu sebanyak 49 volume di tujuh jenjang pendidikan — Taman Kanak-Kanak (STARS), Usia Dini (EC), Anak Sekolah Dasar (EFK), SMP (SLTP), SMA (GESS), Komunikasi Aktif Dewasa (EAC), hingga buku panduan utama TOEFL® Test Guidebook.",
    deliverables: [
      "Arsitektur Sampul 49 Volume",
      "Sistem Kode Warna & Punggung Buku 7 Jenjang",
      "Ilustrasi Karakter & Ikon Khusus",
      "Tata Letak Isi Akademik & Diagram",
      "Produksi Pracetak Siap Cetak",
    ],
    galleryCaptions: {
      0: "01 — Jajaran Lengkap Kurikulum 49 Volume di 6 Jenjang Pendidikan",
      1: "02 — Seri Akademik Utama: The TOEFL® Test Guidebook",
      2: "03 — Jenjang Usia Dini: TK STARS (6 Volume) & SD Kids EFK (7 Volume)",
      3: "04 — Pendidikan Menengah: SMP (9 Volume) & SMA GESS (12 Volume)",
      4: "05 — Dewasa & Profesional: English for Active Communication EAC (8 Volume)",
      5: "06 — Arsitektur Sistem Kurikulum 49 Volume, Halaman Isi TOEFL® & Aset Ilustrasi",
    },
  },
  "stm-stg-cultural-heritage-desk-calendar-2027": {
    title: "PT Sumbawa Timur Mining & Geothermal — Kalender Meja Budaya 2027",
    sector: "Pertambangan, Energi Terbarukan & Publikasi Korporasi",
    summary:
      "Kalender meja korporasi 2027 format A5 potret jilid spiral yang mengangkat Khazanah Bumi Nggahi Rawi Pahu (Dompu) melalui 12 ilustrasi garis indigo dan aksen matahari emas khusus.",
    overview:
      "PT Warna Timur Kreasindo merancang dan mengilustrasikan kalender meja korporasi 2027 untuk PT Sumbawa Timur Mining (STM) dan PT Sumbawa Timur Geothermal (STG) — merayakan kekayaan budaya, tradisi kuliner, serta bentang alam Kabupaten Dompu melalui 12 karya ilustrasi tinta indigo dan matahari emas.",
    deliverables: [
      "Kalender Meja Spiral A5 Potret (26 Halaman)",
      "12 Ilustrasi Budaya Indigo-Emas Khusus",
      "Narasi Budaya & Tata Letak Editorial",
      "Spesifikasi Pracetak & Produksi Cetak",
    ],
    galleryCaptions: {
      0: "01 — Sampul 2027: Khazanah Bumi Nggahi Rawi Pahu (Tampilan Meja Eksekutif)",
      1: "02 — Tata Letak Dua Sisi: Ilustrasi Pacoa Jara & Grid Kalender Januari 2027",
      2: "03 — Ikon Alam Dompu: Ilustrasi Gunung Tambora & Pantai Lakey",
      3: "04 — Sistem Editorial Budaya 12 Bulan Lengkap (26 Halaman)",
    },
  },
};

function localizeGallery(
  gallery: CaseStudyProject["gallery"] | undefined,
  captions?: Record<number, string>
): CaseStudyProject["gallery"] {
  if (!gallery) return [];
  if (!captions) return gallery;
  return gallery.map((item, idx) =>
    captions[idx] ? { ...item, caption: captions[idx] } : item
  );
}

export function localizeCmsProject(
  project: CmsProject,
  locale: Locale
): CmsProject {
  if (locale !== "id") return project;
  const tr = PROJECT_ID_TRANSLATIONS[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title,
    sector: tr.sector,
    summary: tr.summary,
    overview: tr.overview,
    deliverables: tr.deliverables ?? project.deliverables,
    gallery: localizeGallery(project.gallery, tr.galleryCaptions),
  };
}

export function localizeCaseStudyProject(
  project: CaseStudyProject,
  locale: Locale
): CaseStudyProject {
  if (locale !== "id") return project;
  const tr = PROJECT_ID_TRANSLATIONS[project.slug];
  if (!tr) return project;
  return {
    ...project,
    title: tr.title,
    sector: tr.sector,
    summary: tr.summary,
    overview: tr.overview,
    deliverables: tr.deliverables ?? project.deliverables,
    gallery: localizeGallery(project.gallery, tr.galleryCaptions),
  };
}
