export const services = [
  {
    slug: 'rawatan-umum',
    name: 'Rawatan Umum & Kronik',
    emoji: '🩺',
    shortDesc: 'Rawatan komprehensif penyakit biasa, demam, selsema, batuk, serta pemantauan teliti penyakit kronik.',
    category: 'Rawatan Umum',
    categoryColor: 'from-primary-700 to-primary-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-[#0c3d69]',
    for: 'Semua peringkat umur',
    price: 'Dari RM 35',
    duration: '15 – 30 minit',
    description: `Rawatan Umum & Pencegahan di Klinik Oasis Eco Grandeur (24 Jam) diuruskan oleh pengamal perubatan berpengalaman. Kami membekalkan penilaian teliti simptom kesihatan harian serta pengurusan berkualiti tinggi penyakit kronik untuk memastikan kesejahteraan berpanjangan anda.`,
    conditions: [
      'Konsultasi Perubatan Umum (General Consultation)',
      'Perubatan Keluarga (Family Medicine)',
      'Rawatan Demam, Selsema, Batuk & Flu',
      'Pemantauan Diabetes & Gula Darah',
      'Pengurusan Hipertensi (Tekanan Darah Tinggi)',
      'Kawalan Kolesterol & Gout',
      'Konsultasi Penyakit Kulit & Dermatologi Asas'
    ],
    benefits: [
      'Diagnosis klinikal teliti & dwi-bahasa',
      'Ubat-ubatan berkualiti berdaftar KKM',
      'Penyediaan kad rekod susulan berkala',
      'Kaunseling gaya hidup dan pemakanan sihat',
      'Rujukan pakar hospital jika kritikal'
    ],
    steps: [
      { title: 'Daftar Kesihatan', desc: 'Pendaftaran pesakit di kaunter utama dengan MyKad/Passport' },
      { title: 'Pemeriksaan Tanda Vital', desc: 'Timbang berat, tekanan darah & nadi oleh jururawat jika perlu' },
      { title: 'Konsultasi Doktor', desc: 'Rundingan dwi-hala bersama Doktor perubatan' },
      { title: 'Farmasi & Kaunter', desc: 'Pengambilan ubat terpilih beserta penerangan dos santun' }
    ]
  },
  {
    slug: 'saringan-pekerjaan',
    name: 'Saringan Kesihatan & Darah',
    emoji: '🏢',
    shortDesc: 'Saringan kesihatan asas (RM68), eksekutif (RM290), pemeriksaan pra-pekerjaan (Pre-Employment), dan ujian darah.',
    category: 'Saringan Kesihatan',
    categoryColor: 'from-primary-900 to-secondary-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-[#00A6A6]',
    for: 'Individu, bakal pekerja, pengurusan kesihatan preventif',
    price: 'Dari RM 68',
    duration: '30 – 60 minit',
    description: `Sebagai pusat saringan kesihatan bertauliah di Bandar Puncak Alam, Klinik Oasis menyediakan saringan perubatan komprehensif, ujian darah penuh, saringan asas dan Pre-Employment medical check-up.`,
    conditions: [
      'Basic Health Screening (RM68 - Saringan Asas)',
      'Executive Health Screening (RM290 - Saringan Eksekutif)',
      'Pemeriksaan Perubatan Sebelum Bekerja (Pre-Employment Medical Check-Up)',
      'Ujian Darah Komprehensif (Blood Testing, FBC)',
      'Ujian Air Kencing (UFEME)',
      'Saringan Kesihatan Kemasukan Universiti / Kolej',
      'Laporan Doktor Berdaftar (MMC)'
    ],
    benefits: [
      'Doktor bertauliah & mesra dalam mentafsir keputusan',
      'Keputusan saringan dan laporan makmal yang pantas',
      'Kelayakan panel insurans dikoordinasi selamat',
      'Pemeriksaan fizikal organ menyeluruh',
      'Peralatan terkini bagi penganalisaan sampel'
    ],
    steps: [
      { title: 'Pendaftaran Saringan', desc: 'Pengesahan dokumen ID, borang pemeriksaan atau keperluan pendaftaran universiti' },
      { title: 'Persampelan Makmal', desc: 'Pengambilan sampel darah (FBC) dan air kencing (UFEME)' },
      { title: 'Pemeriksaan Fizikal', desc: 'Saringan tahap penglihatan, tekanan darah, berat badan serta pemeriksaan doktor' },
      { title: 'Laporan Kesihatan', desc: 'Penerangan komprehensif keputusan analisis oleh doktor' }
    ]
  },
  {
    slug: 'diagnostik',
    name: 'Diagnostik & Ultrasound / ECG',
    emoji: '⚡',
    shortDesc: 'Ujian jantung ECG, imbasan ultrasound kandungan ibu mengandung, dan saringan jangkitan.',
    category: 'Diagnostik',
    categoryColor: 'from-secondary-600 to-primary-600',
    hero: 'bg-gradient-to-br from-[#00A6A6] to-[#0F4C81]',
    for: 'Pesakit saringan jantung, ibu hamil & pesakit akut',
    price: 'Sebut Harga',
    duration: '15 – 30 minit',
    description: `Dengan peralatan diagnostik moden di dalam klinik, kami memastikan pengimejan ultrasound kandungan bagi ibu hamil, pemeriksaan degupan jantung melalui ECG, serta diagnostik asas dijalankan dengan selamat dan segera.`,
    conditions: [
      'Ujian Jantung Kardiologi ECG (Electrocardiogram)',
      'Imbasan Ultrasound Kandungan (Pregnancy Ultrasound)',
      'Saringan Kelayakan Kandungan & Tarikh Jangkaan Bersalin',
      'Ujian Saringan Jangkitan Rapid (Flu, Influenza, Covid-19 Swab)',
      'Imbasan Abdomen & Organ Dalaman Dasar'
    ],
    benefits: [
      'Alat imbasan kandungan (Ultrasound) beresolusi tinggi',
      'Mesin ECG pantas mengesan kelainan ritma degupan jantung',
      'Penerangan imej ultrasonografi mesra pesakit dari doktor',
      'Ujian swab saringan dengan keputusan sepantas 15 minit',
      'Suasana bilik rawatan yang tertutup, selesa dan privasi'
    ],
    steps: [
      { title: 'Penetapan Rawatan', desc: 'Doktor menentukan keperluan jenis saringan berdasarkan tanda klinikal' },
      { title: 'Prosedur Diagno', desc: 'Aplikasi gel ultrasound atau pemasangan sistem probe ECG pintar' },
      { title: 'Tafsiran Langsung', desc: 'Doktor menerangkan imej scan di monitor secara realtime sewaktu pemeriksaan berlangsung' },
      { title: 'Dokumentasi Fizikal', desc: 'Pemberian laporan cetakan graf ECG atau file imej ultrasound jika perlu' }
    ]
  },
  {
    slug: 'vaksinasi',
    name: 'Imunisasi & Suntikan Vaksin',
    emoji: '💉',
    shortDesc: 'Vaksinasi influenza tahunan, pneumococcal, meningococcal, serta suntikan pencegahan dewasa dan kanak-kanak.',
    category: 'Pencegahan',
    categoryColor: 'from-emerald-500 to-secondary-500',
    hero: 'bg-gradient-to-br from-emerald-600 to-[#00A6A6]',
    for: 'Pelancong, kanak-kanak, warga emas & pelindung selsema',
    price: 'Dari RM 50',
    duration: '10 – 20 minit',
    description: `Pencegahan penyakit melalui suntikan imunisasi bertauliah. Kami membekalkan imunisasi selsema Influenza bermusim, suntikan Pneumococcal untuk paru-paru, Meningococcal, serta pelbagai program vaksinasi dewasa dan kanak-kanak.`,
    conditions: [
      'Vaksinasi Influenza (Selsema Bermusim Dewasa & Kanak-kanak)',
      'Suntikan Pencegahan Paru-Paru (Vaksin Pneumococcal)',
      'Suntikan Vaksinasi Meningococcal',
      'Suntikan Pencegahan Kancing Gigi (Tetanus)',
      'Penyediaan Kad Imunisasi Rasmi'
    ],
    benefits: [
      'Sistem log kawalan peti sejuk medis bertauliah bagi mengekalkan kestabilan vaksin',
      'Suntikan pantas melalui teknik distorsi bagi mengurangkan rasa ngilu',
      'Sesuai untuk seisi keluarga dari bayi sehingga warga emas',
      'Konsultasi risiko dan jadual suntikan susulan oleh doktor',
      'Bekalan vaksin berdaftar rasmi di bawah Bahagian Kawal Selia Farmasi Negara'
    ],
    steps: [
      { title: 'Semakan Kesihatan', desc: 'Doktor memeriksa sejarah imunisasi dan keadaan tubuh pesakit sebelum suntikan' },
      { title: 'Semakan Alahan', desc: 'Ujian saringan singkat alahan khusus terhadap struktur protein tertentu' },
      { title: 'Suntikan Vaksin', desc: 'Prosedur suntikan higienik dengan jarum steril gred premium' },
      { title: 'Pemerhatian Rehat', desc: 'Rehat pendek 10 minit bagi kawalan keselamatan dan pengesahan reaksi imunisasi' }
    ]
  },
  {
    slug: 'kesihatan-keluarga',
    name: 'Kesihatan Ibu Mengandung & Kanak-kanak',
    emoji: '🤱',
    shortDesc: 'Jagaan kesihatan kanak-kanak, antenatal care untuk ibu hamil, saringan demam kuning (jaundice), dan bayi.',
    category: 'Keluarga',
    categoryColor: 'from-[#0F4C81] to-emerald-500',
    hero: 'bg-gradient-to-br from-[#0F4C81] to-emerald-600',
    for: 'Ibu hamil, bayi, kanak-kanak & kesihatan wanita',
    price: 'Dari RM 70',
    duration: '20 – 40 minit',
    description: `Klinik Oasis Eco Grandeur (24 Jam) mengekalkan persekitaran yang selesa, mesra kanak-kanak, serta bilik penyusuan yang bersih bagi memudahkan lawatan kesihatan keluarga. Kami menyediakan jagaan antenatal rutin dan rawatan pesakit luar kanak-kanak.`,
    conditions: [
      'Antenatal Screening (Pemeriksaan Ibu Hamil Terperinci)',
      'Pregnancy Monitoring & Rundingan Perkembangan Kandungan',
      'Saringan Demam Kuning Bayi (Jaundice Screening)',
      'Paediatric Consultation (Konsultasi Kesihatan Kanak-kanak & Bayi)',
      'Women’s Health Consultation (Rundangan Kesihatan & Wanita)',
      'Khidat Kesuburan & Suplemen Ibu Hamil'
    ],
    benefits: [
      'Kemudahan Bilik Menyusu yang selesa dan mesra keluarga',
      'Dr. Teanmulie yang berpengalaman luas & penyayang dengan bayi dan anak kecil',
      'Ultrasound kehamilan beresolusi tinggi beserta panduan nutrisi terperinci',
      'Rawatan jaundice (demam kuning) dengan kaedah klinikal',
      'Persekitaran yang sanitized, bersih dan mengutamakan kesejahteraan kanak-kanak'
    ],
    steps: [
      { title: 'Persediaan', desc: 'Timbang berat tubuh, tekanan darah ibu hamil atau pengukuran kuning bayi' },
      { title: 'Rundingan Medis', desc: 'Rundingan dwi-hala mengenai pemakanan, imunisasi, dan perkembangan fizikal' },
      { title: 'Ultrasound Scan', desc: 'Imbasan kandungan langsung bagi mengenalpasti aktiviti dan kedudukan fetus' },
      { title: 'Saranan Nutrisi', desc: 'Preskripsi asid folik, vitamin khusus atau jadual suntikan preventif anak' }
    ]
  },
  {
    slug: 'prosedur-khas',
    name: 'Prosedur Rawatan, Khas & Surgeri Minor',
    emoji: '🩹',
    shortDesc: 'Pbedahan kecil, cuci dan jahit luka (suturing), rawatan kuku cengkam, pembuangan ketwat & ketumbung.',
    category: 'Prosedur Khas',
    categoryColor: 'from-slate-700 to-primary-800',
    hero: 'bg-gradient-to-br from-slate-800 to-[#0F4C81]',
    for: 'Pesakit dengan luka fizikal, kecemasan ringan atau ketumbuhan kulit minor',
    price: 'Dari RM 40',
    duration: '20 – 40 minit',
    description: `Kami menyediakan perkhidmatan surgeri minor, penjagaan luka kecemasan, jaitan, nebulizer batuk pesakit luar, pembuangan ketuat (wart), ketubung (cyst) serta rawatan kuku mencengkam (ingrown toenail).`,
    conditions: [
      'Pembedahan Minor (Minor Surgery - Cyst Removal / Wart Removal)',
      'Rawatan Kuku Mencengkam (Ingrown Toenail Treatment)',
      'Suturing & Jahitan Luka Kemalangan / Kecederaan',
      'Nebulizer Treatment (Rawatan Batuk Lelah & Asma)',
      'Cuci Luka, Balutan Steril & Saliran Abses',
      'Pengurusan & Pembersihan Telinga (Ear Syringing)'
    ],
    benefits: [
      'Peralatan in-house steril gred surgeri hospital',
      'Bilik prosedur steril yang terjaga dari jangkitan kuman (cross infection)',
      'Bantuan ubat bius lokal (Local Anaesthesia - LA) tanpa rasa sakit',
      'Doktor berpengalaman melakukan jahitan kosmetik sifar parut tebal',
      'Penjagaan susulan pembersihan balutan luka secara konsisten'
    ],
    steps: [
      { title: 'Saringan & Pembersihan', desc: 'Saringan tahap kedalaman luka atau persediaan bius ketumbuhan' },
      { title: 'Bius Setempat', desc: 'Pemberian bius mikro (Local Anaesthesia) bagi mengelakkan rasa sensitif' },
      { title: 'Pelaksanaan Prosedur', desc: 'Pembuangan cyst / wart, ingrown toenail atau tatacara menjahit kelaran luka' },
      { title: 'Pembalutan Luka', desc: 'Pemasangan pembalut steril beraliran udara serta preskripsi antibiotik pelindung' }
    ]
  }
]
