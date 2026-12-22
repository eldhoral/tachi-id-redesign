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
    title: 'Tachi Group | Logistik, iklan, website, dan mobil bekas',
    description:
      'Tachi Group menaungi Tachi Logistics, Tachi Ads, Tachi Tech, dan Tachi Garage. Kirim satu pesan WhatsApp, kami teruskan ke tim yang menangani kebutuhan Anda.',
  },
  skip: 'Langsung ke konten',
  nav: { label: 'Utama', footer: 'Bawah', units: 'Unit bisnis', services: 'Layanan', allServices: 'Semua layanan', legal: 'Legalitas', org: 'Organisasi', clients: 'Klien', contact: 'Kontak', cta: 'Chat WhatsApp', menu: 'Menu', close: 'Tutup' },
  // Only for visitors who have not picked a unit; every other button names its unit.
  waGroup: 'Halo Tachi Group, saya ingin bertanya soal layanan Anda.',
  // Unit choice in the home hero and the group contact blocks.
  choose: { label: 'Chat WhatsApp soal', logistics: 'Logistik', ads: 'Iklan', tech: 'Website', garage: 'Mobil bekas' },
  heroLead: 'Logistik, periklanan, website, dan mobil bekas dari satu grup. Satu pesan WhatsApp, tim yang tepat membalas.',
  dark: {
    title: 'Kami kirim ke seluruh Indonesia dan ke luar negeri, dan mengurus dokumennya sampai barang diterima.',
    unitsLabel: 'Unit yang sudah beroperasi',
    unitWord: 'unit',
    soon: '1 segera hadir: Tachi Foodworks',
    stats: [
      { label: 'Layanan logistik', value: '24/7' },
      { label: 'Darat, laut, udara', value: '3 moda' },
    ],
    reachLabel: 'Jangkauan',
    reach: 'Domestik & internasional',
    clients: 'Perusahaan yang sudah bekerja dengan unit kami',
    proof: ['SK pendirian, NIB, NPWP, dan sertifikat kepabeanan kami bisa Anda baca.', 'Lihat dokumen legalitas'],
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
  // The picker lists the services of each unit page (pages.*.services), so names always match.
  services: {
    title: 'Pilih layanan yang Anda butuhkan',
    ask: 'Tanya via WhatsApp',
    message: (unit: string, label: string) => `Halo ${unit}, saya ingin bertanya soal ${label}.`,
    garage: { title: 'Mobil bekas', text: 'SUV, MPV, sedan, hatchback, dan city car. Tiap unit diperiksa dulu, kondisi dan suratnya kami tunjukkan.' },
  },
  units: {
    title: 'Empat unit, satu manajemen',
    more: (unit: string) => `Selengkapnya tentang ${unit}`,
    items: [
      { name: 'Tachi Logistics', tag: 'Logistik', alt: 'Truk melintas di jalan tol di bawah jalan layang', text: 'Freight darat, laut, dan udara, gudang dan distribusi, pengantaran door-to-door, customs clearance, dan logistik korporat untuk kebutuhan industri.' },
      { name: 'Tachi Ads', tag: 'Kreatif', alt: 'Desainer bekerja dengan tablet gambar dan kartu warna', text: 'Strategi merek, identitas visual, iklan digital, dan produksi konten untuk perusahaan yang ingin dikenal pembelinya.' },
      { name: 'Tachi Garage', tag: 'Otomotif', alt: 'MPV perak dilihat dari depan', text: 'Mobil bekas siap pakai, dari SUV sampai city car. Kondisi dan surat kendaraan kami buka sebelum Anda membayar.' },
      { name: 'Tachi Tech', tag: 'IT & website', alt: 'Laptop dan monitor berisi kode di meja kerja', text: 'Konsultan IT dan pembuat website: situs perusahaan dan yayasan, profil profesional, sampai aplikasi web dengan akun pengguna.' },
      { name: 'Tachi Foodworks', tag: 'Segera hadir', alt: 'Sate, soto, dan nasi di sebuah rumah makan di Yogyakarta', text: 'Unit makanan dan minuman yang sedang kami siapkan. Calon mitra dan pemasok bisa menghubungi kami sekarang.' },
    ],
    alt: {
      sabang: 'Pelabuhan Balohan, Sabang',
      logistics: {
        sea: 'Kapal kontainer bersandar di pelabuhan dengan derek bongkar muat',
        air: 'Kargo udara di samping pesawat di apron bandara',
        loading: 'Forklift memindahkan kardus di depan kontainer merah',
        warehouse: 'Forklift membawa palet di gudang dengan rak tinggi',
        yard: 'Lapangan peti kemas dan derek pelabuhan dilihat dari atas',
        racks: 'Kardus di atas palet tersusun di rak gudang',
        van: 'Mobil van putih terparkir di tepi jalan kota',
        dock: 'Forklift memindahkan palet, dilihat dari dalam bak truk',
        pallets: 'Palet kargo udara di apron bandara',
      },
      tugu: 'Tugu 0 km Merauke–Sabang',
    },
    chat: 'Belum yakin unit mana? Chat kami',
    dock: (unit: string) => `Chat ${unit}`,
    ship: ['Kirim ke seluruh Indonesia', 'dan ke luar negeri'],
  },
  reel: { label: 'Video truk di jalan tol Indonesia, dengan rute dari Sabang sampai Merauke', play: 'Putar video', pause: 'Jeda video' },
  // Company profile slides 8 and 9, plus the SK and NIB documents (first pages only) and the NPWP card.
  // The customs certificate belongs to the director personally, so the copy names the holder.
  legal: {
    metaTitle: 'Legalitas dan Sertifikasi PT Tantra Hachi Group',
    metaDescription: 'Dokumen legalitas PT Tantra Hachi Group: SK Menteri Hukum, Nomor Induk Berusaha (NIB), NPWP, dan sertifikat Ahli Kepabeanan.',
    title: 'Legalitas',
    lead: 'Dokumen perusahaan dan sertifikasi PT Tantra Hachi Group.',
    items: [
      { doc: 'sk', label: 'SK Menteri Hukum', value: 'AHU-0091903.AH.01.01.<wbr>TAHUN&nbsp;2025', text: 'Keputusan Menteri Hukum tentang pengesahan pendirian PT Tantra Hachi Group, ditetapkan 24 Oktober 2025. Dasarnya Akta Nomor 190 tanggal 23 Oktober 2025 yang dibuat oleh Notaris Gufi Laura Patricia, S.H., M.Kn.', alt: 'Halaman pertama SK Menteri Hukum tentang pengesahan pendirian PT Tantra Hachi Group', note: 'Halaman pertama dari 2.' },
      { doc: 'nib', label: 'Nomor Induk Berusaha (NIB)', value: '2710250030682', text: 'Perizinan Berusaha Berbasis Risiko atas nama PT Tantra Hachi Group. Terbit 27 Oktober 2025, perubahan pertama 28 Oktober 2025.', alt: 'Halaman pertama NIB atas nama PT Tantra Hachi Group', note: 'Halaman pertama dari 3. Email kontak kami sekarang tantrahachigroup@tachi.group.' },
      { doc: 'npwp', label: 'NPWP', value: '1000 0000 0649 1734', text: 'Terdaftar 27 Oktober 2025 di KPP Pratama Bekasi Utara.', alt: 'Kartu NPWP atas nama Tantra Hachi Group', note: 'Sisi depan kartu.' },
      { doc: 'cert', label: 'Ahli Kepabeanan', value: 'Dhio Tantra, Direktur Utama', text: 'Lulus Ujian Sertifikasi Ahli Kepabeanan dari Pusdiklat Bea dan Cukai, Kementerian Keuangan, pada 24 Oktober 2024. Materi ujian: klasifikasi barang berdasarkan BTKI, nilai pabean dan penerimaan negara, prosedur impor dan ekspor, serta larangan, pembatasan, dan fasilitas kepabeanan.', alt: 'Sertifikat Ahli Kepabeanan atas nama Dhio Tantra, dinyatakan lulus', note: 'Nomor sertifikat, kode QR, NPP, data kelahiran, dan NIP penanda tangan sengaja ditutup.' },
    ],
    overview: 'Daftar dokumen',
    open: 'Buka PDF di tab baru',
    copy: 'Salin nomor',
    copied: 'Nomor tersalin',
    ask: {
      closing: 'Butuh dokumen lengkap?',
      hint: 'Sebutkan nama perusahaan Anda dan dokumen yang diperlukan.',
      cta: 'Minta dokumen lengkap',
      wa: 'Halo Tachi Group, saya ingin meminta dokumen legalitas PT Tantra Hachi Group. Nama perusahaan saya: ',
    },
  },
  // Company profile slide 7.
  org: {
    metaTitle: 'Struktur Organisasi PT Tantra Hachi Group | Tachi Group',
    metaDescription: 'Struktur organisasi PT Tantra Hachi Group: Direktur Utama serta manajer operasional, keuangan, SDM, dan pemasaran.',
    title: 'Struktur organisasi',
    lead: 'Tim yang mengelola semua unit bisnis Tachi Group.',
    head: { role: 'Direktur Utama', name: 'Dhio Tantra', proof: 'Lihat sertifikat Ahli Kepabeanan' },
    team: [
      { role: 'Manajer Operasional', name: 'Lusiana' },
      { role: 'Manajer Keuangan', name: 'Ghofar Izah' },
      { role: 'Manajer SDM', name: 'Elman Afkani' },
      { role: 'Manajer Pemasaran', name: 'Eldho Rizcky Al Risyad' },
    ],
  },
  cta: 'Ceritakan kebutuhan Anda.',
  contact: { hint: 'Sebutkan kebutuhan, kota, dan jadwal Anda di pesan pertama.', map: 'Buka di Google Maps', call: 'Telepon', legal: 'Periksa dokumen legalitas kami' },
  address: 'Jl. Perum Villa Indah Permai Blok E6 No.33, Kota Bekasi 17121',
  footer: {
    chat: 'Chat WhatsApp',
    rights: '© 2026 PT Tantra Hachi Group · NIB 2710250030682. All rights reserved',
  },
  unitPage: {
    servicesTitle: 'Layanan',
    othersTitle: 'Unit lain di Tachi Group',
    soon: 'Segera hadir',
    proof: 'Lihat sertifikatnya',
    crumbs: 'Navigasi lokasi',
  },
  pages: {
    logistics: {
      name: 'Tachi Logistics',
      title: 'Freight Forwarding dan Ekspedisi Bekasi | Tachi Logistics',
      description: 'Pengiriman darat, laut, dan udara, gudang, pengantaran door-to-door, dan customs clearance, domestik dan internasional. Minta penawaran via WhatsApp.',
      lead: 'Pengiriman darat, laut, dan udara, domestik dan internasional, lengkap dengan dokumen ekspor dan impor yang kami urus.',
      servicesTitle: '',
      services: [
        { title: 'Freight forwarding', text: 'Kirim lewat darat, laut, atau udara, dan pantau posisi barang secara real-time.' },
        { title: 'Gudang dan distribusi', text: 'Pengelolaan gudang dan distribusi berbasis sistem digital.' },
        { title: 'Solusi rantai pasok', text: 'Alur barang yang efisien dari pemasok sampai pelanggan, untuk meningkatkan produktivitas.' },
        { title: 'Customs clearance', proof: 'cert', text: 'Pengurusan dokumen ekspor dan impor secara cepat dan akurat, dibantu ahli kepabeanan bersertifikat.' },
        { title: 'Pengantaran door-to-door', text: 'Kami ambil dari gudang Anda dan antar sampai penerima, termasuk dokumen ekspor dan impor.' },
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
      cta: 'Minta penawaran via WhatsApp',
      hint: 'Sertakan kota asal, kota tujuan, jenis barang, dan perkiraan berat.',
      wa: 'Halo Tachi Logistics, saya ingin minta penawaran pengiriman.',
      closing: 'Ceritakan rute dan muatan Anda. Kami kirim penawarannya.',
    },
    ads: {
      name: 'Tachi Ads',
      title: 'Agensi Branding dan Iklan Digital Bekasi | Tachi Ads',
      description: 'Tachi Ads mengerjakan strategi merek, identitas visual, iklan digital, dan produksi konten untuk perusahaan di Indonesia. Kirim brief lewat WhatsApp.',
      lead: 'Strategi merek, identitas visual, iklan digital, dan produksi konten, dikerjakan satu tim dari brief sampai materi siap tayang.',
      servicesTitle: '',
      services: [
        { title: 'Strategi dan identitas merek', text: 'Positioning, cerita merek, dan identitas visual yang dipakai sama di semua kanal.' },
        { title: 'Iklan digital', text: 'Kami rancang, jalankan, dan laporkan kampanye iklan berbayar di kanal digital.' },
        { title: 'Konten dan media sosial', text: 'Konten rutin untuk media sosial perusahaan Anda, dari ide sampai unggahan.' },
        { title: 'Produksi kreatif', text: 'Desain grafis, foto produk, dan materi audio visual siap tayang.' },
      ],
      whyTitle: 'Kenapa Tachi Ads',
      reasons: [
        { title: 'Mulai dari audiens', text: 'Kampanye dirancang dari riset audiens, lalu diukur hasilnya.' },
        { title: 'Satu tim', text: 'Strategist, desainer, dan copywriter bekerja dalam satu alur.' },
        { title: 'Dari konsep sampai file final', text: 'Ide besar dan materi harian ditangani tim yang sama.' },
      ],
      cta: 'Kirim brief via WhatsApp',
      hint: 'Sertakan nama merek, target, dan tenggat Anda.',
      wa: 'Halo Tachi Ads, saya ingin mengirim brief.',
      closing: 'Ceritakan merek dan target Anda. Kami siapkan langkah pertamanya.',
    },
    garage: {
      name: 'Tachi Garage',
      title: 'Jual Mobil Bekas Terperiksa di Bekasi | Tachi Garage',
      description: 'SUV, MPV, sedan, hatchback, dan city car bekas yang sudah diperiksa. Kondisi dan surat ditunjukkan terbuka. Tanya stok Tachi Garage via WhatsApp.',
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
      cta: 'Tanya stok via WhatsApp',
      hint: 'Sertakan jenis mobil, kisaran tahun, dan anggaran Anda.',
      wa: 'Halo Tachi Garage, saya ingin tanya stok mobil.',
      closing: 'Sebutkan jenis mobil dan anggaran Anda. Kami kirim pilihan yang ada.',
    },
    tech: {
      name: 'Tachi Tech',
      title: 'Konsultan IT dan Pembuatan Website | Tachi Tech',
      description: 'Website perusahaan, yayasan, dan profil profesional, serta aplikasi web. Lihat portofolio Tachi Tech, lalu konsultasi via WhatsApp.',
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
      cta: 'Konsultasi via WhatsApp',
      hint: 'Sertakan jenis situs, contoh yang Anda suka, dan tenggat.',
      wa: 'Halo Tachi Tech, saya ingin konsultasi soal website.',
      closing: 'Ceritakan website yang Anda butuhkan. Kami balas dengan langkah pertamanya.',
    },
    foodworks: {
      name: 'Tachi Foodworks',
      title: 'Tachi Foodworks, unit makanan dan minuman Tachi Group',
      description: 'Tachi Foodworks adalah unit makanan dan minuman Tachi Group yang sedang disiapkan. Calon mitra dan pemasok bisa menghubungi kami lewat WhatsApp.',
      lead: 'Unit makanan dan minuman yang sedang kami siapkan. Calon mitra dan pemasok bisa menghubungi kami sekarang.',
      servicesTitle: '',
      services: [] as { title: string; text: string }[],
      whyTitle: '',
      reasons: [] as { title: string; text: string }[],
      cta: 'Tanya kemitraan via WhatsApp',
      hint: 'Sertakan nama usaha, kota, dan produk Anda.',
      wa: 'Halo Tachi Foodworks, saya tertarik menjadi mitra.',
      closing: 'Tertarik jadi mitra atau pemasok? Ceritakan bisnis Anda.',
    },
  },
  notFound: {
    title: 'Halaman tidak ditemukan',
    text: 'Alamat ini tidak ada atau sudah dipindahkan.',
    home: 'Kembali ke beranda',
    units: 'Atau buka unit yang Anda cari:',
  },
};

const en: typeof id = {
  meta: {
    title: 'Tachi Group | Logistics, ads, websites and used cars',
    description:
      'Tachi Group runs Tachi Logistics, Tachi Ads, Tachi Tech and Tachi Garage. Send one WhatsApp message and we pass it to the team that handles your request.',
  },
  skip: 'Skip to content',
  nav: { label: 'Main', footer: 'Footer', units: 'Business units', services: 'Services', allServices: 'All services', legal: 'Documents', org: 'Organisation', clients: 'Clients', contact: 'Contact', cta: 'Chat on WhatsApp', menu: 'Menu', close: 'Close' },
  waGroup: 'Hello Tachi Group, I would like to ask about your services.',
  choose: { label: 'Chat on WhatsApp about', logistics: 'Logistics', ads: 'Advertising', tech: 'Websites', garage: 'Used cars' },
  heroLead: 'Logistics, advertising, websites and used cars from one group. One WhatsApp message, and the right team replies.',
  dark: {
    title: 'We ship across Indonesia and overseas, and handle the paperwork until your goods arrive.',
    unitsLabel: 'Units in operation',
    unitWord: 'units',
    soon: '1 coming soon: Tachi Foodworks',
    stats: [
      { label: 'Logistics service', value: '24/7' },
      { label: 'Land, sea, air', value: '3 modes' },
    ],
    reachLabel: 'Coverage',
    reach: 'Domestic & international',
    clients: 'Companies that already work with our units',
    proof: ['You can read our establishment decree, NIB, tax number and customs certificate.', 'See the company documents'],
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
    title: 'Pick the service you need',
    ask: 'Ask on WhatsApp',
    message: (unit: string, label: string) => `Hello ${unit}, I would like to ask about ${label}.`,
    garage: { title: 'Used cars', text: 'SUVs, MPVs, sedans, hatchbacks and city cars. Every car is inspected first, and we show you its condition and papers.' },
  },
  units: {
    title: 'Four units, one management',
    more: (unit: string) => `More about ${unit}`,
    items: [
      { name: 'Tachi Logistics', tag: 'Logistics', alt: 'Trucks on a toll road beneath a flyover', text: 'Land, sea and air freight, warehousing and distribution, door-to-door delivery, customs clearance and corporate logistics for industrial needs.' },
      { name: 'Tachi Ads', tag: 'Creative', alt: 'A designer working with a drawing tablet and colour swatches', text: 'Brand strategy, visual identity, digital ads and content production for companies that want buyers to know their name.' },
      { name: 'Tachi Garage', tag: 'Automotive', alt: 'Silver MPV seen from the front', text: 'Road-ready used cars, from SUVs to city cars. We show you the condition and papers before you pay.' },
      { name: 'Tachi Tech', tag: 'IT & web', alt: 'A laptop and a monitor showing code on a work desk', text: 'IT and website consultants: company and foundation sites, professional profiles, and web apps with user accounts.' },
      { name: 'Tachi Foodworks', tag: 'Coming soon', alt: 'Satay, soto and rice at a restaurant in Yogyakarta', text: 'A food and beverage unit we are preparing now. Future partners and suppliers can contact us today.' },
    ],
    alt: {
      sabang: 'Balohan Port, Sabang',
      logistics: {
        sea: 'Container ship docked at a port beneath loading cranes',
        air: 'Air cargo beside an aircraft on the airport apron',
        loading: 'Forklift moving cartons in front of a red container',
        warehouse: 'Forklift carrying a pallet in a warehouse with tall racks',
        yard: 'Container yard and port cranes seen from above',
        racks: 'Cartons on pallets stacked on warehouse racks',
        van: 'White delivery van parked on a city street',
        dock: 'Forklift moving a pallet, seen from inside a truck trailer',
        pallets: 'Air cargo pallets on an airport apron',
      },
      tugu: 'Kilometre zero monument, Merauke–Sabang',
    },
    chat: 'Not sure which unit? Chat with us',
    dock: (unit: string) => `Chat with ${unit}`,
    ship: ['Ship across Indonesia', 'and overseas'],
  },
  reel: { label: 'Video of trucks on Indonesian toll roads, with a route from Sabang to Merauke', play: 'Play video', pause: 'Pause video' },
  // Company profile slides 8 and 9, plus the SK and NIB documents (first pages only) and the NPWP card.
  // The customs certificate belongs to the director personally, so the copy names the holder.
  legal: {
    metaTitle: 'Company Documents of PT Tantra Hachi Group',
    metaDescription: 'Documents of PT Tantra Hachi Group: establishment decree, business number (NIB), tax number (NPWP) and customs expert certificate.',
    title: 'Company documents',
    lead: 'Registration papers and certification of PT Tantra Hachi Group.',
    items: [
      { doc: 'sk', label: 'Ministry of Law decree', value: 'AHU-0091903.AH.01.01.<wbr>TAHUN&nbsp;2025', text: 'Decree of the Minister of Law approving the establishment of PT Tantra Hachi Group, issued 24 October 2025. It is based on Deed Number 190 of 23 October 2025, drawn up by notary Gufi Laura Patricia, S.H., M.Kn.', alt: 'First page of the Minister of Law decree approving the establishment of PT Tantra Hachi Group', note: 'First page of 2, in Indonesian.' },
      { doc: 'nib', label: 'Business Identification Number (NIB)', value: '2710250030682', text: 'Risk-based business licence in the name of PT Tantra Hachi Group. Issued 27 October 2025, first amended 28 October 2025.', alt: 'First page of the NIB in the name of PT Tantra Hachi Group', note: 'First page of 3, in Indonesian. Our contact email is now tantrahachigroup@tachi.group.' },
      { doc: 'npwp', label: 'Tax number (NPWP)', value: '1000 0000 0649 1734', text: 'Registered on 27 October 2025 at the Bekasi Utara tax office (KPP Pratama).', alt: 'NPWP tax card in the name of Tantra Hachi Group', note: 'Front of the card, in Indonesian.' },
      { doc: 'cert', label: 'Customs expert (Ahli Kepabeanan)', value: 'Dhio Tantra, President Director', text: 'Passed the customs expert certification exam of the Customs and Excise Training Centre, Ministry of Finance, on 24 October 2024. Exam topics: goods classification under the Indonesian customs tariff (BTKI), customs value and state revenue, import and export procedures, and customs prohibitions, restrictions and facilities.', alt: 'Customs expert certificate in the name of Dhio Tantra, marked as passed', note: 'Certificate number, QR code, registration number, birth details and the signing official’s staff number are covered on purpose.' },
    ],
    overview: 'Document list',
    open: 'Open PDF in a new tab',
    copy: 'Copy number',
    copied: 'Number copied',
    ask: {
      closing: 'Need the full documents?',
      hint: 'Include your company name and the documents you need.',
      cta: 'Request full documents',
      wa: 'Hello Tachi Group, I would like to request the company documents of PT Tantra Hachi Group. My company is: ',
    },
  },
  // Company profile slide 7.
  org: {
    metaTitle: 'Organisation Structure of PT Tantra Hachi Group',
    metaDescription: 'Organisation structure of PT Tantra Hachi Group: the President Director and the operations, finance, human resources and marketing managers.',
    title: 'Organisation structure',
    lead: 'The team that manages every Tachi Group business unit.',
    head: { role: 'President Director', name: 'Dhio Tantra', proof: 'See the customs expert certificate' },
    team: [
      { role: 'Operations Manager', name: 'Lusiana' },
      { role: 'Finance Manager', name: 'Ghofar Izah' },
      { role: 'HR Manager', name: 'Elman Afkani' },
      { role: 'Marketing Manager', name: 'Eldho Rizcky Al Risyad' },
    ],
  },
  cta: 'Tell us what you need.',
  contact: { hint: 'Include what you need, your city and your schedule in the first message.', map: 'Open in Google Maps', call: 'Call', legal: 'Check our company documents' },
  address: 'Jl. Perum Villa Indah Permai Blok E6 No.33, Kota Bekasi 17121',
  footer: {
    chat: 'Chat on WhatsApp',
    rights: '© 2026 PT Tantra Hachi Group · NIB 2710250030682. All rights reserved',
  },
  unitPage: {
    servicesTitle: 'Services',
    othersTitle: 'Other Tachi Group units',
    soon: 'Coming soon',
    proof: 'See the certificate',
    crumbs: 'Breadcrumb',
  },
  pages: {
    logistics: {
      name: 'Tachi Logistics',
      title: 'Freight Forwarding from Bekasi | Tachi Logistics',
      description: 'Land, sea and air shipping, warehousing, door-to-door delivery and customs clearance, domestic and international. Request a quote on WhatsApp.',
      lead: 'Land, sea and air shipping, domestic and international, with the export and import paperwork handled for you.',
      servicesTitle: '',
      services: [
        { title: 'Freight forwarding', text: 'Ship by land, sea or air, and follow your cargo in real time.' },
        { title: 'Warehousing and distribution', text: 'Warehouse and distribution management run on a digital system.' },
        { title: 'Supply chain solutions', text: 'An efficient flow of goods from supplier to customer, to raise productivity.' },
        { title: 'Customs clearance', proof: 'cert', text: 'Fast, accurate export and import paperwork, with a certified customs specialist on the team.' },
        { title: 'Door-to-door delivery', text: 'We collect from your warehouse and deliver to the recipient, export and import documents included.' },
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
      cta: 'Get a quote on WhatsApp',
      hint: 'Include the origin, destination, type of goods and estimated weight.',
      wa: 'Hello Tachi Logistics, I would like a shipping quote.',
      closing: 'Tell us the route and the load. We will send you a quote.',
    },
    ads: {
      name: 'Tachi Ads',
      title: 'Branding and Digital Ads Agency in Bekasi | Tachi Ads',
      description: 'Tachi Ads handles brand strategy, visual identity, digital ads and content production for companies in Indonesia. Send a brief on WhatsApp.',
      lead: 'Brand strategy, visual identity, digital ads and content production, run by one team from brief to broadcast-ready files.',
      servicesTitle: '',
      services: [
        { title: 'Brand strategy and identity', text: 'Positioning, brand story and a visual identity used the same way on every channel.' },
        { title: 'Digital advertising', text: 'We plan, run and report on paid advertising campaigns across digital channels.' },
        { title: 'Content and social media', text: 'Regular content for your company’s social media, from idea to published post.' },
        { title: 'Creative production', text: 'Graphic design, product photography and broadcast-ready audio visual assets.' },
      ],
      whyTitle: 'Why Tachi Ads',
      reasons: [
        { title: 'Audience first', text: 'Campaigns start from audience research, and their results are measured.' },
        { title: 'One team', text: 'Strategists, designers and copywriters work in a single workflow.' },
        { title: 'Concept to final file', text: 'The big idea and the daily assets are handled by the same team.' },
      ],
      cta: 'Send a brief on WhatsApp',
      hint: 'Include your brand name, goals and deadline.',
      wa: 'Hello Tachi Ads, I would like to send a brief.',
      closing: 'Tell us about your brand and your goals. We will plan the first step.',
    },
    garage: {
      name: 'Tachi Garage',
      title: 'Inspected Used Cars for Sale in Bekasi | Tachi Garage',
      description: 'Inspected used SUVs, MPVs, sedans, hatchbacks and city cars, with condition and papers shown openly. Ask Tachi Garage about stock on WhatsApp.',
      lead: 'Road-ready used cars, from SUVs to city cars. We show you the condition and the papers before you pay.',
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
        { title: 'Condition disclosed', text: 'We are upfront about each car’s condition and paperwork.' },
        { title: 'Fair pricing', text: 'Offers follow the market, with no hidden charges.' },
      ],
      cta: 'Ask about stock on WhatsApp',
      hint: 'Include the type of car, year range and your budget.',
      wa: 'Hello Tachi Garage, I would like to ask what cars are in stock.',
      closing: 'Tell us the type of car and your budget. We will send what we have.',
    },
    tech: {
      name: 'Tachi Tech',
      title: 'IT Consulting and Website Development | Tachi Tech',
      description: 'Websites for companies, foundations and professionals, and web apps. See the Tachi Tech portfolio, then talk to us on WhatsApp.',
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
      cta: 'Talk to us on WhatsApp',
      hint: 'Include the type of site, examples you like and your deadline.',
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
      cta: 'Ask about partnering on WhatsApp',
      hint: 'Include your business name, city and products.',
      wa: 'Hello Tachi Foodworks, I am interested in becoming a partner.',
      closing: 'Interested in partnering or supplying? Tell us about your business.',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'This address does not exist or has moved.',
    home: 'Back to home',
    units: 'Or open the unit you were looking for:',
  },
};

// Address link for the contact blocks.
export const MAP = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Jl. Perum Villa Indah Permai Blok E6 No.33, Kota Bekasi 17121');

// Path of the legality page in a language.
export const legalHref = (lang: Lang) => (lang === 'id' ? '/legalitas/' : '/en/legality/');
// Path of the organisation structure page in a language.
export const orgHref = (lang: Lang) => (lang === 'id' ? '/struktur-organisasi/' : '/en/organisation-structure/');

export const copy = { id, en };

// Units that already operate, in the order the WhatsApp choice shows them.
export const LIVE_UNITS = ['logistics', 'ads', 'tech', 'garage'] as const;
export const UNIT_SLUGS = ['logistics', 'ads', 'garage', 'tech', 'foodworks'] as const;
export type UnitSlug = (typeof UNIT_SLUGS)[number];
