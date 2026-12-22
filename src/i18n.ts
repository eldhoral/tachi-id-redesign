// Page copy for both locales. Indonesian is canonical; English is a translation
// awaiting client review.
export type Lang = 'id' | 'en';

const PHONE = '6281111840091';
export const PHONE_DISPLAY = '+62 811 1184 0091';
export const EMAIL = 'tantrahachigroup@tachi.group';
// The message is required, so no button can open an empty chat.
export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

const id = {
  meta: {
    title: 'Tachi Group | Logistik, periklanan, website, dan mobil bekas dari Bekasi',
    description:
      'Tachi Group menaungi Tachi Logistics, Tachi Ads, Tachi Tech, dan Tachi Garage. Kirim satu pesan WhatsApp, kami teruskan ke tim yang menangani kebutuhan Anda.',
  },
  skip: 'Langsung ke konten',
  nav: { label: 'Utama', footer: 'Bawah', units: 'Unit bisnis', services: 'Layanan', legal: 'Legalitas', org: 'Organisasi', clients: 'Klien', contact: 'Kontak', cta: 'Chat WhatsApp' },
  // Opening message for buttons that belong to no single unit: the visitor keeps the need that applies.
  waGroup: 'Halo Tachi Group, saya butuh bantuan untuk (pilih salah satu): logistik / iklan / website / mobil bekas.',
  heroLead: 'Logistik, periklanan, website, dan mobil bekas dari satu grup. Satu pesan WhatsApp, tim yang tepat membalas.',
  statement: 'Satu kontak untuk logistik, periklanan, website, dan kendaraan.',
  slides: { label: 'Foto unit bisnis', prev: 'Foto sebelumnya', next: 'Foto berikutnya' },
  dark: {
    title: 'Kami kirim ke seluruh Indonesia dan ke luar negeri, dan mengurus dokumennya sampai barang diterima.',
    unitsLabel: 'Unit bisnis, satu manajemen',
    unitWord: 'unit',
    stats: [
      { label: 'Layanan logistik', value: '24/7' },
      { label: 'Darat, laut, udara', value: '3 moda' },
    ],
    reachLabel: 'Jangkauan',
    reach: 'Domestik & internasional',
    clients: 'Perusahaan yang sudah bekerja dengan unit kami',
  },
  // Vision: the group vision recorded in PRODUCT.md. Mission: drafted from the five group values there
  // (integrity, customer focus, speed, collaboration, innovation, in that order).
  vision: {
    unit: 'Tachi Group',
    title: 'Visi',
    text: 'Menjadi perusahaan holding nasional yang unggul, inovatif, dan berkelanjutan, dengan jaringan distribusi terintegrasi di seluruh Indonesia.',
    missionTitle: 'Misi',
    mission: [
      'Menyampaikan harga, kondisi, dan perkembangan pekerjaan apa adanya.',
      'Memberi setiap pelanggan satu kontak ke tim yang tepat.',
      'Menanggapi dan mengerjakan kebutuhan pelanggan dengan cepat.',
      'Menyatukan keahlian semua unit untuk kebutuhan yang lebih luas.',
      'Mengembangkan layanan dan unit usaha baru dengan teknologi.',
    ],
  },
  services: {
    title: 'Pilih layanan, kami hubungkan ke tim yang menanganinya',
    ask: 'Tanya soal ini via WhatsApp',
    message: (unit: string, label: string) => `Halo ${unit}, saya ingin bertanya soal ${label}.`,
    items: [
      { label: 'Freight', unit: 'Tachi Logistics', text: 'Kirim lewat darat, laut, atau udara, dan pantau posisi barang secara real-time.' },
      { label: 'Gudang dan distribusi', unit: 'Tachi Logistics', text: 'Pengelolaan gudang dan distribusi berbasis sistem digital.' },
      { label: 'Door-to-door', unit: 'Tachi Logistics', text: 'Pengantaran langsung ke pelanggan akhir. Kami ambil dari gudang Anda dan antar sampai penerima.' },
      { label: 'Supply chain', unit: 'Tachi Logistics', text: 'Solusi rantai pasok yang efisien untuk meningkatkan produktivitas: alur barang dari pemasok sampai pelanggan.' },
      { label: 'Branding', unit: 'Tachi Ads', text: 'Positioning, cerita merek, dan identitas visual yang dipakai sama di semua kanal.' },
      { label: 'Digital', unit: 'Tachi Ads', text: 'Kami rancang, jalankan, dan laporkan kampanye iklan berbayar di kanal digital.' },
      { label: 'Konten', unit: 'Tachi Ads', text: 'Konten rutin untuk media sosial perusahaan Anda, dari ide sampai unggahan.' },
      { label: 'Mobil bekas', unit: 'Tachi Garage', text: 'SUV, MPV, sedan, dan city car. Tiap unit diperiksa dulu, kondisi dan suratnya kami tunjukkan.' },
      { label: 'Website', unit: 'Tachi Tech', text: 'Situs perusahaan, yayasan, atau profil pribadi, dan aplikasi web dengan login. Contohnya bisa Anda buka di halaman Tachi Tech.' },
      { label: 'F&B', unit: 'Tachi Foodworks', text: 'Unit food and beverage yang sedang kami siapkan. Kami mencari mitra dan pemasok pertama.' },
    ],
    extras: [['Customs', 'clearance'], ['Produksi', 'kreatif'], ['Mobil bekas', 'terperiksa']],
  },
  gallery: {
    title: 'Satu pesan, langsung ke tim yang tepat.',
    alt: {
      showroom: 'Penjual dan pembeli berjabat tangan di ruang pamer mobil',
      website: 'Laptop menampilkan halaman depan sebuah website',
      dimsumMix: 'Aneka dimsum warna-warni di kukusan bambu besar',
      dimsumBao: 'Pangsit kukus dengan lipatan di atas kukusan bambu',
    },
  },
  units: {
    title: 'Lima unit, satu manajemen',
    more: (unit: string) => `Selengkapnya tentang ${unit}`,
    items: [
      { name: 'Tachi Logistics', tag: 'Logistik', alt: 'Truk melintas di jalan tol di bawah jalan layang', cta: 'Minta penawaran pengiriman', text: 'Freight darat, laut, dan udara, gudang dan distribusi, pengiriman door to door, customs clearance, dan logistik korporat untuk kebutuhan industri.' },
      { name: 'Tachi Ads', tag: 'Kreatif', alt: 'Desainer bekerja dengan tablet gambar dan kartu warna', cta: 'Kirim brief ke Tachi Ads', text: 'Strategi merek, identitas visual, iklan digital, dan produksi konten untuk perusahaan yang ingin dikenal pembelinya.' },
      { name: 'Tachi Garage', tag: 'Otomotif', alt: 'MPV perak dilihat dari depan', cta: 'Tanya stok mobil', text: 'Mobil bekas siap pakai, dari SUV sampai city car. Kondisi dan surat kendaraan kami buka sebelum Anda membayar.' },
      { name: 'Tachi Tech', tag: 'IT & website', alt: 'Laptop dan monitor berisi kode di meja kerja', cta: 'Konsultasi website', text: 'Konsultan IT dan pembuat website: situs perusahaan dan yayasan, profil profesional, sampai aplikasi web dengan akun pengguna.' },
      { name: 'Tachi Foodworks', tag: 'Segera hadir', alt: 'Sate, soto, dan nasi di sebuah rumah makan di Yogyakarta', cta: 'Daftar jadi mitra', text: 'Unit food and beverage yang sedang kami siapkan. Calon mitra dan pemasok bisa menghubungi kami sekarang.' },
    ],
    alt: {
      sabang: 'Pelabuhan Balohan, Sabang',
      dimsum: 'Dimsum kukus diambil dengan penjepit dari kukusan bambu besar',
      logistics: {
        sea: 'Kapal kontainer bersandar di pelabuhan dengan derek bongkar muat',
        air: 'Kargo udara di samping pesawat di apron bandara',
        loading: 'Forklift memindahkan kardus di depan kontainer merah',
        warehouse: 'Forklift membawa palet di gudang dengan rak tinggi',
        truck: 'Truk melaju di jalan tol saat matahari terbenam',
        yard: 'Lapangan peti kemas dan derek pelabuhan dilihat dari atas',
        racks: 'Kardus di atas palet tersusun di rak gudang',
        van: 'Mobil van putih terparkir di tepi jalan kota',
        dock: 'Forklift memindahkan palet, dilihat dari dalam bak truk',
        pallets: 'Palet kargo udara di apron bandara',
      },
      tugu: 'Tugu 0 km Merauke–Sabang',
    },
    chat: 'Chat via WhatsApp',
    ship: ['Kirim ke seluruh Indonesia', 'dan ke luar negeri'],
  },
  reel: { label: 'Video truk di jalan tol Indonesia, dengan rute dari Sabang sampai Merauke', play: 'Putar video', pause: 'Jeda video' },
  // Company profile slides 8 and 9, plus the SK and NIB documents (first pages only) and the NPWP card.
  // The customs certificate belongs to the director personally, so the copy names the holder.
  legal: {
    metaTitle: 'Legalitas dan Sertifikasi PT Tantra Hachi Group | Tachi Group',
    metaDescription: 'Dokumen legalitas PT Tantra Hachi Group: SK Menteri Hukum dan akta notaris, Nomor Induk Berusaha (NIB), NPWP, dan sertifikat Ahli Kepabeanan.',
    title: 'Legalitas',
    lead: 'Dokumen perusahaan dan sertifikasi PT Tantra Hachi Group.',
    items: [
      { doc: 'sk', label: 'SK Kemenkumham dan akta notaris', value: 'AHU-0091903.AH.01.01.<wbr>TAHUN 2025', text: 'Keputusan Menteri Hukum tentang pengesahan pendirian PT Tantra Hachi Group, ditetapkan 24 Oktober 2025. Dasarnya Akta Nomor 190 tanggal 23 Oktober 2025 yang dibuat oleh Notaris Gufi Laura Patricia, S.H., M.Kn.', alt: 'Halaman pertama SK Menteri Hukum tentang pengesahan pendirian PT Tantra Hachi Group', note: 'Halaman pertama.' },
      { doc: 'nib', label: 'Nomor Induk Berusaha (NIB)', value: '2710250030682', text: 'Perizinan Berusaha Berbasis Risiko atas nama PT Tantra Hachi Group. Terbit 27 Oktober 2025, perubahan pertama 28 Oktober 2025.', alt: 'Halaman pertama NIB atas nama PT Tantra Hachi Group', note: 'Halaman pertama.' },
      { doc: 'cert', label: 'Ahli Kepabeanan', value: 'Dhio Tantra, Direktur Utama', text: 'Lulus Ujian Sertifikasi Ahli Kepabeanan dari Pusdiklat Bea dan Cukai, Kementerian Keuangan, pada 24 Oktober 2024. Materi ujian: klasifikasi barang berdasarkan BTKI, nilai pabean dan penerimaan negara, prosedur impor dan ekspor, serta larangan, pembatasan, dan fasilitas kepabeanan.', alt: 'Sertifikat Ahli Kepabeanan atas nama Dhio Tantra, dinyatakan lulus', note: 'Nomor sertifikat, kode QR, NPP, dan data kelahiran sengaja disamarkan.' },
      { doc: 'npwp', label: 'NPWP', value: '1000 0000 0649 1734', text: 'Terdaftar 27 Oktober 2025 di KPP Pratama Bekasi Utara.', alt: 'Kartu NPWP atas nama Tantra Hachi Group', note: 'Sisi depan kartu.' },
    ],
    open: 'Buka gambar ukuran penuh',
  },
  // Company profile slide 7.
  org: {
    metaTitle: 'Struktur Organisasi PT Tantra Hachi Group | Tachi Group',
    metaDescription: 'Struktur organisasi PT Tantra Hachi Group: Direktur Utama serta manajer operasional, keuangan, SDM, dan pemasaran.',
    title: 'Struktur organisasi',
    lead: 'Direktur Utama dan empat manajer PT Tantra Hachi Group.',
    head: { role: 'Direktur Utama', name: 'Dhio Tantra' },
    team: [
      { role: 'Manajer Operasional', name: 'Lusiana' },
      { role: 'Manajer Keuangan', name: 'Ghofar Izah' },
      { role: 'Manajer SDM', name: 'Elman Afkani' },
      { role: 'Manajer Pemasaran', name: 'Eldho Rizcky Al Risyad' },
    ],
  },
  cta: 'Ceritakan kebutuhan Anda. Tim yang tepat akan membalas.',
  address: 'Jl. Perum Villa Indah Permai Blok E6 No.33, Kota Bekasi 17121',
  footer: {
    chat: 'Chat WhatsApp ↗',
    rights: '© 2026 PT Tantra Hachi Group · NIB 2710250030682. All rights reserved',
  },
  unitPage: {
    servicesTitle: 'Layanan',
    othersTitle: 'Unit lain di Tachi Group',
    soon: 'Segera hadir',
    crumbs: 'Navigasi lokasi',
  },
  pages: {
    logistics: {
      name: 'Tachi Logistics',
      title: 'Jasa Freight Forwarding dan Ekspedisi dari Bekasi | Tachi Logistics',
      description: 'Tachi Logistics melayani pengiriman darat, laut, dan udara, domestik dan internasional, pergudangan dan distribusi, door to door, customs clearance, dan logistik korporat. Minta penawaran lewat WhatsApp.',
      lead: 'Delivering beyond distance. Pengiriman darat, laut, dan udara, domestik dan internasional, lengkap dengan dokumen ekspor dan impor yang kami urus.',
      servicesTitle: '',
      services: [
        { title: 'Freight forwarding', text: 'Kirim lewat darat, laut, atau udara, dan pantau posisi barang secara real-time.' },
        { title: 'Warehouse dan distribution management', text: 'Pengelolaan gudang dan distribusi berbasis sistem digital.' },
        { title: 'Supply chain solution', text: 'Solusi rantai pasok yang efisien untuk meningkatkan produktivitas.' },
        { title: 'Customs clearance dan handling', text: 'Pengurusan dokumen ekspor dan impor secara cepat dan akurat, dibantu ahli kepabeanan bersertifikat.' },
        { title: 'Last mile delivery', text: 'Pengantaran langsung ke pelanggan akhir (door to door), termasuk dokumen ekspor dan impor.' },
        { title: 'Logistik korporat', text: 'Solusi logistik khusus untuk kebutuhan perusahaan dan industri.' },
      ],
      whyTitle: 'Kenapa Tachi Logistics',
      reasons: [
        { title: 'Domestik dan internasional', text: 'Jaringan kami menjangkau kota dan daerah terpencil di seluruh Indonesia, juga pengiriman ke luar negeri lengkap dengan dokumen ekspor-impor.' },
        { title: 'Armada lengkap', text: 'Mobil box, truk, kontainer, dan motor ekspedisi, dipilih sesuai ukuran dan jenis muatan Anda.' },
        { title: 'Tarif kompetitif dan transparan', text: 'Harga kompetitif dengan sistem tarif yang jelas dan tanpa biaya tersembunyi.' },
        { title: 'Layanan pelanggan 24 jam', text: 'Kami siap melayani Anda kapan pun dibutuhkan.' },
        { title: 'Tim profesional dan berpengalaman', text: 'Setiap proses logistik ditangani tim yang kompeten dan berpengalaman di bidangnya.' },
      ],
      cta: 'Minta penawaran pengiriman',
      wa: 'Halo Tachi Logistics, saya ingin minta penawaran pengiriman.',
      closing: 'Ceritakan rute dan muatan Anda. Kami kirim penawarannya.',
    },
    ads: {
      name: 'Tachi Ads',
      title: 'Agensi Branding dan Digital Marketing dari Bekasi | Tachi Ads',
      description: 'Tachi Ads mengerjakan strategi merek, identitas visual, iklan digital, dan produksi konten untuk perusahaan di Indonesia. Kirim brief lewat WhatsApp.',
      lead: 'Strategi merek, identitas visual, iklan digital, dan produksi konten, dikerjakan satu tim dari brief sampai materi siap tayang.',
      servicesTitle: '',
      services: [
        { title: 'Strategi dan identitas merek', text: 'Positioning, cerita merek, dan identitas visual yang dipakai sama di semua kanal.' },
        { title: 'Digital marketing', text: 'Kami rancang, jalankan, dan laporkan kampanye iklan berbayar di kanal digital.' },
        { title: 'Konten dan media sosial', text: 'Konten rutin untuk media sosial perusahaan Anda, dari ide sampai unggahan.' },
        { title: 'Produksi kreatif', text: 'Desain grafis, foto produk, dan materi audio visual siap tayang.' },
      ],
      whyTitle: 'Kenapa Tachi Ads',
      reasons: [
        { title: 'Mulai dari audiens', text: 'Kampanye dirancang dari riset audiens, lalu diukur hasilnya.' },
        { title: 'Satu tim', text: 'Strategist, desainer, dan copywriter bekerja dalam satu alur.' },
        { title: 'Dari konsep sampai file final', text: 'Ide besar dan materi harian ditangani tim yang sama.' },
      ],
      cta: 'Kirim brief ke Tachi Ads',
      wa: 'Halo Tachi Ads, saya ingin mengirim brief.',
      closing: 'Ceritakan merek dan target Anda. Kami siapkan langkah pertamanya.',
    },
    garage: {
      name: 'Tachi Garage',
      title: 'Jual Mobil Bekas Terperiksa di Bekasi | Tachi Garage',
      description: 'Tachi Garage menjual mobil bekas yang sudah diperiksa: SUV, MPV, sedan, hatchback, dan city car, dengan kondisi dan surat yang transparan. Tanya stok lewat WhatsApp.',
      lead: 'Mobil bekas siap pakai, dari SUV sampai city car. Kondisi dan surat kendaraan kami tunjukkan sebelum Anda membayar.',
      servicesTitle: 'Jenis mobil',
      services: [
        { title: 'SUV', text: 'Kabin lega untuk keluarga dan perjalanan jauh.' },
        { title: 'MPV', text: 'Pilihan keluarga Indonesia dengan kapasitas penumpang lebih banyak.' },
        { title: 'Sedan', text: 'Nyaman dan efisien untuk kebutuhan harian di kota.' },
        { title: 'Hatchback dan city car', text: 'Lincah dan hemat bahan bakar di lalu lintas padat.' },
      ],
      whyTitle: 'Kenapa Tachi Garage',
      reasons: [
        { title: 'Unit diperiksa', text: 'Setiap mobil melalui pemeriksaan menyeluruh sebelum ditawarkan.' },
        { title: 'Kondisi apa adanya', text: 'Kondisi kendaraan dan kelengkapan surat kami sampaikan terbuka.' },
        { title: 'Harga wajar', text: 'Penawaran mengikuti kondisi pasar, tanpa biaya tersembunyi.' },
      ],
      cta: 'Tanya stok mobil',
      wa: 'Halo Tachi Garage, saya ingin tanya stok mobil.',
      closing: 'Sebutkan jenis mobil dan anggaran Anda. Kami kirim pilihan yang ada.',
    },
    tech: {
      name: 'Tachi Tech',
      title: 'Konsultan IT dan Jasa Pembuatan Website dari Bekasi | Tachi Tech',
      description: 'Tachi Tech membuat website perusahaan, yayasan, dan profil profesional, serta aplikasi web seperti sistem informasi akademik. Lihat portofolionya, lalu konsultasi lewat WhatsApp.',
      lead: 'Konsultasi IT dan pembuatan website, dari situs profil sampai aplikasi web dengan login. Lihat hasil kerja kami di portofolio, lalu buka situsnya.',
      servicesTitle: '',
      services: [
        { title: 'Website perusahaan dan organisasi', text: 'Situs profil, program, berita, dan kontak untuk perusahaan, yayasan, dan lembaga.' },
        { title: 'Website profil profesional', text: 'Untuk akademisi, konsultan, dan penulis: riwayat kerja, publikasi, buku, dan cara menghubungi.' },
        { title: 'Aplikasi web', text: 'Sistem dengan akun pengguna dan hak akses, seperti sistem informasi akademik untuk fakultas.' },
        { title: 'Konsultasi IT', text: 'Kami bantu memilih domain, hosting, dan teknologi yang sesuai sebelum situs Anda dibangun.' },
      ],
      portfolioTitle: 'Portofolio',
      portfolio: [
        { shot: 'cohesion', name: 'COHESION Foundation', url: 'https://cohesion-foundation.org/', kind: 'Situs yayasan', text: 'Yayasan kesehatan, gizi, dan lingkungan di Indonesia. Situs dua bahasa ini memuat bidang kerja, kabar kegiatan, profil tim, dan profil organisasi yang bisa diunduh.' },
        { shot: 'fpsi-up', name: 'Sistem Informasi Akademik Psikologi', url: 'https://up-academic-schedule.vercel.app/', kind: 'Aplikasi web', text: 'Aplikasi akademik untuk Fakultas Psikologi Universitas Pancasila, program sarjana, magister, dan profesi. Hanya akun yang dibuat admin fakultas yang bisa masuk.' },
        { shot: 'marungga', name: 'Marungga Foundation', url: 'https://marungga.org/', kind: 'Situs yayasan', text: 'Yayasan di Kupang, NTT, untuk pendidikan, kesehatan ibu dan anak, ekonomi warga, dan pengurangan risiko bencana. Programnya tercatat per tahun dan lokasi, lengkap dengan galeri video dan halaman donasi.' },
        { shot: 'performacita', name: 'Performacita', url: 'https://www.performacita.id/', kind: 'Situs perusahaan', text: 'Konsultan human capital dan pengembangan organisasi sejak 1994. Calon klien memilih topik dan mengirim permintaan konsultasi langsung dari halaman utama.' },
        { shot: 'wustari', name: 'Dr. Wustari L. Mangundjaya', url: 'https://www.wustari.com/', kind: 'Profil profesional', text: 'Psikolog organisasi dan penasihat kebijakan ketenagakerjaan dengan pengalaman lebih dari 35 tahun. Riwayat akademik, riset, blog, buku, dan e-jurnalnya ada di satu situs.' },
      ],
      whyTitle: 'Kenapa Tachi Tech',
      reasons: [
        { title: 'Hasil kerja yang bisa dibuka', text: 'Setiap proyek di portofolio punya tautan ke situsnya. Buka dulu sebelum memutuskan.' },
        { title: 'Bahasa Indonesia dan Inggris', text: 'Kami sudah membuat situs dua bahasa untuk pembaca di Indonesia dan luar negeri.' },
        { title: 'Satu grup, satu nomor', text: 'Butuh logo dan konten juga? Tim Tachi Ads ada di grup yang sama, cukup satu nomor WhatsApp.' },
      ],
      cta: 'Konsultasi website',
      wa: 'Halo Tachi Tech, saya ingin konsultasi soal website.',
      closing: 'Ceritakan website yang Anda butuhkan. Kami balas dengan langkah pertamanya.',
    },
    foodworks: {
      name: 'Tachi Foodworks',
      title: 'Tachi Foodworks, unit makanan dan minuman Tachi Group',
      description: 'Tachi Foodworks adalah unit makanan dan minuman Tachi Group yang sedang disiapkan. Calon mitra dan pemasok bisa menghubungi kami lewat WhatsApp.',
      lead: 'Unit food and beverage yang sedang kami siapkan. Calon mitra dan pemasok bisa menghubungi kami sekarang.',
      servicesTitle: '',
      services: [] as { title: string; text: string }[],
      whyTitle: '',
      reasons: [] as { title: string; text: string }[],
      cta: 'Daftar jadi mitra',
      wa: 'Halo Tachi Foodworks, saya tertarik menjadi mitra.',
      closing: 'Tertarik jadi mitra atau pemasok? Ceritakan bisnis Anda.',
    },
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    text: 'Alamat ini tidak ada atau sudah dipindahkan.',
    home: 'Kembali ke beranda',
  },
};

const en: typeof id = {
  meta: {
    title: 'Tachi Group | Logistics, advertising, websites and used cars from Bekasi',
    description:
      'Tachi Group runs Tachi Logistics, Tachi Ads, Tachi Tech and Tachi Garage. Send one WhatsApp message and we pass it to the team that handles your request.',
  },
  skip: 'Skip to content',
  nav: { label: 'Main', footer: 'Footer', units: 'Business units', services: 'Services', legal: 'Legality', org: 'Organisation', clients: 'Clients', contact: 'Contact', cta: 'Chat on WhatsApp' },
  waGroup: 'Hello Tachi Group, I need help with (pick one): logistics / advertising / website / used cars.',
  heroLead: 'Logistics, advertising, websites and used cars from one group. One WhatsApp message, and the right team replies.',
  statement: 'One contact for logistics, advertising, websites and vehicles.',
  slides: { label: 'Business unit photos', prev: 'Previous photo', next: 'Next photo' },
  dark: {
    title: 'We ship across Indonesia and overseas, and handle the paperwork until your goods arrive.',
    unitsLabel: 'Business units, one management',
    unitWord: 'units',
    stats: [
      { label: 'Logistics service', value: '24/7' },
      { label: 'Land, sea, air', value: '3 modes' },
    ],
    reachLabel: 'Coverage',
    reach: 'Domestic & international',
    clients: 'Companies that already work with our units',
  },
  // Vision: the group vision recorded in PRODUCT.md. Mission: drafted from the five group values there
  // (integrity, customer focus, speed, collaboration, innovation, in that order).
  vision: {
    unit: 'Tachi Group',
    title: 'Vision',
    text: 'To be a leading, innovative and sustainable national holding company, with an integrated distribution network across Indonesia.',
    missionTitle: 'Mission',
    mission: [
      'Be open about prices, conditions and progress on every job.',
      'Give every customer one contact who connects them to the right team.',
      'Respond to and deliver what customers need quickly.',
      'Combine the skills of every unit to meet wider needs.',
      'Develop new services and business units with technology.',
    ],
  },
  services: {
    title: 'Pick a service and we connect you to the team that runs it',
    ask: 'Ask about this on WhatsApp',
    message: (unit: string, label: string) => `Hello ${unit}, I would like to ask about ${label}.`,
    items: [
      { label: 'Freight', unit: 'Tachi Logistics', text: 'Ship by land, sea or air, and follow your cargo in real time.' },
      { label: 'Warehouse and distribution', unit: 'Tachi Logistics', text: 'Warehouse and distribution management run on a digital system.' },
      { label: 'Door-to-door', unit: 'Tachi Logistics', text: 'Delivery straight to your end customer. We collect from your warehouse and deliver to the recipient.' },
      { label: 'Supply chain', unit: 'Tachi Logistics', text: 'An efficient supply chain solution that raises productivity: goods flow from supplier to customer.' },
      { label: 'Branding', unit: 'Tachi Ads', text: 'Positioning, brand story and a visual identity used the same way on every channel.' },
      { label: 'Digital', unit: 'Tachi Ads', text: 'We plan, run and report on paid advertising campaigns across digital channels.' },
      { label: 'Content', unit: 'Tachi Ads', text: 'Regular content for your company’s social media, from idea to published post.' },
      { label: 'Used cars', unit: 'Tachi Garage', text: 'SUVs, MPVs, sedans and city cars. Every car is inspected first, and we show you its condition and papers.' },
      { label: 'Website', unit: 'Tachi Tech', text: 'Company, foundation or personal sites, and web apps with sign-in. You can open examples on the Tachi Tech page.' },
      { label: 'F&B', unit: 'Tachi Foodworks', text: 'A food and beverage unit we are preparing now. We are looking for our first partners and suppliers.' },
    ],
    extras: [['Customs', 'clearance'], ['Creative', 'production'], ['Inspected', 'used cars']],
  },
  gallery: {
    title: 'One message, straight to the right team.',
    alt: {
      showroom: 'Salesperson and buyer shaking hands in a car showroom',
      website: 'A laptop showing the front page of a website',
      dimsumMix: 'Assorted colourful dim sum in a large bamboo steamer',
      dimsumBao: 'Pleated steamed dumplings in a bamboo steamer',
    },
  },
  units: {
    title: 'Five units, one management',
    more: (unit: string) => `More about ${unit}`,
    items: [
      { name: 'Tachi Logistics', tag: 'Logistics', alt: 'Trucks on a toll road beneath a flyover', cta: 'Request a shipping quote', text: 'Land, sea and air freight, warehousing and distribution, door to door delivery, customs clearance and corporate logistics for industrial needs.' },
      { name: 'Tachi Ads', tag: 'Creative', alt: 'A designer working with a drawing tablet and colour swatches', cta: 'Send Tachi Ads a brief', text: 'Brand strategy, visual identity, digital ads and content production for companies that want buyers to know their name.' },
      { name: 'Tachi Garage', tag: 'Automotive', alt: 'Silver MPV seen from the front', cta: 'Ask what is in stock', text: 'Road ready used cars, from SUVs to city cars. We show you the condition and papers before you pay.' },
      { name: 'Tachi Tech', tag: 'IT & web', alt: 'A laptop and a monitor showing code on a work desk', cta: 'Talk to us about a website', text: 'IT and website consultants: company and foundation sites, professional profiles, and web apps with user accounts.' },
      { name: 'Tachi Foodworks', tag: 'Coming soon', alt: 'Satay, soto and rice at a restaurant in Yogyakarta', cta: 'Apply as a partner', text: 'A food and beverage unit we are preparing now. Future partners and suppliers can contact us today.' },
    ],
    alt: {
      sabang: 'Balohan Port, Sabang',
      dimsum: 'Steamed dim sum lifted with tongs from a large bamboo steamer',
      logistics: {
        sea: 'Container ship docked at a port beneath loading cranes',
        air: 'Air cargo beside an aircraft on the airport apron',
        loading: 'Forklift moving cartons in front of a red container',
        warehouse: 'Forklift carrying a pallet in a warehouse with tall racks',
        truck: 'Truck on a motorway at sunset',
        yard: 'Container yard and port cranes seen from above',
        racks: 'Cartons on pallets stacked on warehouse racks',
        van: 'White delivery van parked on a city street',
        dock: 'Forklift moving a pallet, seen from inside a truck trailer',
        pallets: 'Air cargo pallets on an airport apron',
      },
      tugu: 'Kilometre zero monument, Merauke–Sabang',
    },
    chat: 'Chat on WhatsApp',
    ship: ['Ship across Indonesia', 'and overseas'],
  },
  reel: { label: 'Video of trucks on Indonesian toll roads, with a route from Sabang to Merauke', play: 'Play video', pause: 'Pause video' },
  // Company profile slides 8 and 9, plus the SK and NIB documents (first pages only) and the NPWP card.
  // The customs certificate belongs to the director personally, so the copy names the holder.
  legal: {
    metaTitle: 'Legality and Certification of PT Tantra Hachi Group | Tachi Group',
    metaDescription: 'Legal documents of PT Tantra Hachi Group: Ministry of Law decree and notarial deed, business identification number (NIB), tax number (NPWP) and customs expert certificate.',
    title: 'Legality',
    lead: 'Company documents and certification of PT Tantra Hachi Group.',
    items: [
      { doc: 'sk', label: 'Ministry of Law decree and notarial deed', value: 'AHU-0091903.AH.01.01.<wbr>TAHUN 2025', text: 'Decree of the Minister of Law approving the establishment of PT Tantra Hachi Group, issued 24 October 2025. It is based on Deed Number 190 of 23 October 2025, drawn up by notary Gufi Laura Patricia, S.H., M.Kn.', alt: 'First page of the Minister of Law decree approving the establishment of PT Tantra Hachi Group', note: 'First page, in Indonesian.' },
      { doc: 'nib', label: 'Business Identification Number (NIB)', value: '2710250030682', text: 'Risk based business licence in the name of PT Tantra Hachi Group. Issued 27 October 2025, first amended 28 October 2025.', alt: 'First page of the NIB in the name of PT Tantra Hachi Group', note: 'First page, in Indonesian.' },
      { doc: 'cert', label: 'Customs expert (Ahli Kepabeanan)', value: 'Dhio Tantra, President Director', text: 'Passed the customs expert certification exam of the Customs and Excise Training Centre, Ministry of Finance, on 24 October 2024. Exam topics: goods classification under the Indonesian customs tariff (BTKI), customs value and state revenue, import and export procedures, and customs prohibitions, restrictions and facilities.', alt: 'Customs expert certificate in the name of Dhio Tantra, marked as passed', note: 'Certificate number, QR code, registration number and birth details are blurred on purpose.' },
      { doc: 'npwp', label: 'Tax number (NPWP)', value: '1000 0000 0649 1734', text: 'Registered on 27 October 2025 at the Bekasi Utara tax office (KPP Pratama).', alt: 'NPWP tax card in the name of Tantra Hachi Group', note: 'Front of the card, in Indonesian.' },
    ],
    open: 'Open the full size image',
  },
  // Company profile slide 7.
  org: {
    metaTitle: 'Organisation Structure of PT Tantra Hachi Group | Tachi Group',
    metaDescription: 'Organisation structure of PT Tantra Hachi Group: the President Director and the operations, finance, human resources and marketing managers.',
    title: 'Organisation structure',
    lead: 'The President Director and four managers of PT Tantra Hachi Group.',
    head: { role: 'President Director', name: 'Dhio Tantra' },
    team: [
      { role: 'Operations Manager', name: 'Lusiana' },
      { role: 'Finance Manager', name: 'Ghofar Izah' },
      { role: 'Human Resources Manager', name: 'Elman Afkani' },
      { role: 'Marketing Manager', name: 'Eldho Rizcky Al Risyad' },
    ],
  },
  cta: 'Tell us what you need. The right team will reply.',
  address: 'Jl. Perum Villa Indah Permai Blok E6 No.33, Kota Bekasi 17121',
  footer: {
    chat: 'Chat on WhatsApp ↗',
    rights: '© 2026 PT Tantra Hachi Group · NIB 2710250030682. All rights reserved',
  },
  unitPage: {
    servicesTitle: 'Services',
    othersTitle: 'Other Tachi Group units',
    soon: 'Coming soon',
    crumbs: 'Breadcrumb',
  },
  pages: {
    logistics: {
      name: 'Tachi Logistics',
      title: 'Freight Forwarding and Shipping from Bekasi | Tachi Logistics',
      description: 'Tachi Logistics ships by land, sea and air, domestic and international, with warehousing and distribution, door to door delivery, customs clearance and corporate logistics. Request a quote on WhatsApp.',
      lead: 'Delivering beyond distance. Land, sea and air shipping, domestic and international, with the export and import paperwork handled for you.',
      servicesTitle: '',
      services: [
        { title: 'Freight forwarding', text: 'Ship by land, sea or air, and follow your cargo in real time.' },
        { title: 'Warehouse and distribution management', text: 'Warehouse and distribution management run on a digital system.' },
        { title: 'Supply chain solution', text: 'An efficient supply chain solution that raises productivity.' },
        { title: 'Customs clearance and handling', text: 'Fast, accurate export and import paperwork, with a certified customs specialist on the team.' },
        { title: 'Last mile delivery', text: 'Delivery straight to your end customer (door to door), export and import documents included.' },
        { title: 'Corporate logistics', text: 'Dedicated logistics for company and industrial needs.' },
      ],
      whyTitle: 'Why Tachi Logistics',
      reasons: [
        { title: 'Domestic and international', text: 'Our network reaches cities and remote areas across Indonesia, and we ship overseas with the export and import paperwork handled.' },
        { title: 'A complete fleet', text: 'Box vans, trucks, containers and courier motorbikes, matched to the size and type of your load.' },
        { title: 'Competitive, transparent rates', text: 'Competitive pricing with a clear rate system and no hidden charges.' },
        { title: '24-hour customer service', text: 'We are ready to help whenever you need us.' },
        { title: 'Professional, experienced team', text: 'Every logistics process is handled by a competent team with experience in the field.' },
      ],
      cta: 'Request a shipping quote',
      wa: 'Hello Tachi Logistics, I would like a shipping quote.',
      closing: 'Tell us the route and the load. We will send you a quote.',
    },
    ads: {
      name: 'Tachi Ads',
      title: 'Branding and Digital Marketing Agency from Bekasi | Tachi Ads',
      description: 'Tachi Ads handles brand strategy, visual identity, digital ads and content production for companies in Indonesia. Send a brief on WhatsApp.',
      lead: 'Brand strategy, visual identity, digital ads and content production, run by one team from brief to broadcast-ready files.',
      servicesTitle: '',
      services: [
        { title: 'Brand strategy and identity', text: 'Positioning, brand story and a visual identity used the same way on every channel.' },
        { title: 'Digital marketing', text: 'We plan, run and report on paid advertising campaigns across digital channels.' },
        { title: 'Content and social media', text: 'Regular content for your company’s social media, from idea to published post.' },
        { title: 'Creative production', text: 'Graphic design, product photography and broadcast-ready audio visual assets.' },
      ],
      whyTitle: 'Why Tachi Ads',
      reasons: [
        { title: 'Audience first', text: 'Campaigns start from audience research, and their results are measured.' },
        { title: 'One team', text: 'Strategists, designers and copywriters work in a single workflow.' },
        { title: 'Concept to final file', text: 'The big idea and the daily assets are handled by the same team.' },
      ],
      cta: 'Send Tachi Ads a brief',
      wa: 'Hello Tachi Ads, I would like to send a brief.',
      closing: 'Tell us about your brand and your goals. We will plan the first step.',
    },
    garage: {
      name: 'Tachi Garage',
      title: 'Inspected Used Cars for Sale in Bekasi | Tachi Garage',
      description: 'Tachi Garage sells inspected used cars: SUVs, MPVs, sedans, hatchbacks and city cars, with condition and paperwork shown openly. Ask about stock on WhatsApp.',
      lead: 'Road ready used cars, from SUVs to city cars. We show you the condition and the papers before you pay.',
      servicesTitle: 'Car types',
      services: [
        { title: 'SUV', text: 'Roomy cabins for families and longer journeys.' },
        { title: 'MPV', text: 'A popular choice for Indonesian families, with more passenger capacity.' },
        { title: 'Sedan', text: 'Comfortable, efficient driving for everyday use around town.' },
        { title: 'Hatchback and city car', text: 'Nimble and fuel efficient in heavy traffic.' },
      ],
      whyTitle: 'Why Tachi Garage',
      reasons: [
        { title: 'Inspected units', text: 'Every car goes through a thorough inspection before it is offered.' },
        { title: 'Condition as it is', text: 'We are upfront about each car’s condition and paperwork.' },
        { title: 'Fair pricing', text: 'Offers follow the market, with no hidden charges.' },
      ],
      cta: 'Ask what is in stock',
      wa: 'Hello Tachi Garage, I would like to ask what cars are in stock.',
      closing: 'Tell us the type of car and your budget. We will send what we have.',
    },
    tech: {
      name: 'Tachi Tech',
      title: 'IT Consulting and Website Development from Bekasi | Tachi Tech',
      description: 'Tachi Tech builds websites for companies, foundations and professionals, and web apps such as an academic information system. See our portfolio, then talk to us on WhatsApp.',
      lead: 'IT consulting and website development, from profile sites to web apps with sign-in. See our work in the portfolio, then open the sites.',
      servicesTitle: '',
      services: [
        { title: 'Company and organisation websites', text: 'Profile, programme, news and contact pages for companies, foundations and institutions.' },
        { title: 'Professional profile websites', text: 'For academics, consultants and authors: career history, publications, books and how to get in touch.' },
        { title: 'Web apps', text: 'Systems with user accounts and access levels, such as an academic information system for a faculty.' },
        { title: 'IT consulting', text: 'We help you choose the domain, hosting and technology before your site is built.' },
      ],
      portfolioTitle: 'Portfolio',
      portfolio: [
        { shot: 'cohesion', name: 'COHESION Foundation', url: 'https://cohesion-foundation.org/', kind: 'Foundation site', text: 'A health, nutrition and environment foundation in Indonesia. The bilingual site covers its areas of work, news from the field, the team, and a downloadable organisation profile.' },
        { shot: 'fpsi-up', name: 'Psychology Academic Information System', url: 'https://up-academic-schedule.vercel.app/', kind: 'Web app', text: 'An academic app for the Faculty of Psychology at Universitas Pancasila, covering bachelor, master and professional programmes. Only accounts created by the faculty admin can sign in.' },
        { shot: 'marungga', name: 'Marungga Foundation', url: 'https://marungga.org/', kind: 'Foundation site', text: 'A Kupang, East Nusa Tenggara foundation working on education, maternal and child health, community income and disaster risk reduction. Programmes are listed by year and location, with a video gallery and a donation page.' },
        { shot: 'performacita', name: 'Performacita', url: 'https://www.performacita.id/', kind: 'Company site', text: 'A human capital and organisational development consultancy founded in 1994. Prospective clients pick a topic and send a consultation request from the home page.' },
        { shot: 'wustari', name: 'Dr. Wustari L. Mangundjaya', url: 'https://www.wustari.com/', kind: 'Professional profile', text: 'An organisational psychologist and labour policy adviser with more than 35 years of experience. Her academic record, research, blog, books and e-journals sit on one site.' },
      ],
      whyTitle: 'Why Tachi Tech',
      reasons: [
        { title: 'Work you can open', text: 'Every project in the portfolio links to its site. Take a look before you decide.' },
        { title: 'Indonesian and English', text: 'We have built bilingual sites for readers in Indonesia and abroad.' },
        { title: 'One group, one number', text: 'Need a logo and content too? Tachi Ads is in the same group, on the same WhatsApp number.' },
      ],
      cta: 'Talk to us about a website',
      wa: 'Hello Tachi Tech, I would like to talk about a website.',
      closing: 'Tell us what website you need. We will reply with the first step.',
    },
    foodworks: {
      name: 'Tachi Foodworks',
      title: 'Tachi Foodworks, the food and beverage unit of Tachi Group',
      description: 'Tachi Foodworks is the food and beverage unit Tachi Group is preparing. Future partners and suppliers can contact us on WhatsApp.',
      lead: 'A food and beverage unit we are preparing now. Future partners and suppliers can contact us today.',
      servicesTitle: '',
      services: [] as { title: string; text: string }[],
      whyTitle: '',
      reasons: [] as { title: string; text: string }[],
      cta: 'Apply as a partner',
      wa: 'Hello Tachi Foodworks, I am interested in becoming a partner.',
      closing: 'Interested in partnering or supplying? Tell us about your business.',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'This address does not exist or has moved.',
    home: 'Back to home',
  },
};

// Path of the legality page in a language.
export const legalHref = (lang: Lang) => (lang === 'id' ? '/legalitas/' : '/en/legality/');
// Path of the organisation structure page in a language.
export const orgHref = (lang: Lang) => (lang === 'id' ? '/struktur-organisasi/' : '/en/organisation-structure/');

export const copy = { id, en };

export const UNIT_SLUGS = ['logistics', 'ads', 'garage', 'tech', 'foodworks'] as const;
export type UnitSlug = (typeof UNIT_SLUGS)[number];
