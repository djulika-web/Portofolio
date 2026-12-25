/* ==========================================================================
   Fahri DS Portfolio — Interactive Prototype Script
   Handles: Theme Toggle, Bilingual (EN/ID) Switcher, Mobile Menu,
            Active Nav Indicator, Project Archive Filter, Scroll Reveal
   ========================================================================== */

(function () {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navLinksContainer = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const langButtons = document.querySelectorAll('.lang-btn');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const archiveItems = document.querySelectorAll('.archive-item');

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark / Light + System Preference)
     ------------------------------------------------------------------------ */
  const savedTheme = localStorage.getItem('fahri-ds-theme');
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  const initialTheme = savedTheme || (prefersLight ? 'light' : 'dark');
  htmlEl.setAttribute('data-theme', initialTheme);

  themeToggle?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('fahri-ds-theme', next);
  });

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    navLinksContainer?.classList.remove('is-open');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = navLinksContainer?.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ------------------------------------------------------------------------
     3. Active Section Indicator on Scroll
     ------------------------------------------------------------------------ */
  const trackedSections = ['home', 'about', 'skills', 'projects', 'education', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. Project Archive Category Filter
     ------------------------------------------------------------------------ */
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));

      archiveItems.forEach((item) => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        item.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Bilingual Support (EN / ID)
     ------------------------------------------------------------------------ */
  const translations = {
    en: {
      skipLink: 'Skip to main content',
      'nav.home': 'Home',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.education': 'Education',
      'nav.contact': 'Contact',

      'hero.im': "I'M",
      'hero.connectLabel': 'Connect',
      'hero.tagline': 'Connecting Networks, Building Reliable Infrastructure.',
      'hero.summary': "Hello, I'm Fahri Djulika Saputra, a Junior Network Engineer focused on routing, switching, MikroTik RouterOS, Linux servers, and ISP field operations.",
      'hero.ctaProjects': 'View Projects',
      'hero.ctaContact': 'Contact Me',

      'about.eyebrow': '01 / Profile',
      'about.title': 'About Me',
      'about.statusPill': 'Junior Network Engineer',
      'about.focusLabel': 'Core Focus',
      'about.p1': 'I am Fahri Djulika Saputra (Fahri DS), an aspiring Junior Network Engineer currently studying Computer and Telecommunications Network Engineering (TJKT) at SMKN 1 Kademangan. My interest in networking started from understanding how devices communicate reliably across local and wide area networks.',
      'about.p2': 'Through an industry internship (PKL) at an Internet Service Provider, PT. Trisula Media Data, I gained direct field exposure to customer network installations, fiber optic cabling, router setup, and connection troubleshooting.',
      'about.p3': 'Alongside field work, I actively practice routing, switching, MikroTik RouterOS, and Linux server administration in virtualized lab environments, with a long-term goal of contributing to reliable network operations (NOC) and infrastructure engineering teams.',
      'about.h1Label': 'Current Stage',
      'about.h1Title': 'SMKN 1 Kademangan (TJKT)',
      'about.h1Desc': 'Vocational focus on computer networking, telecommunications, and system fundamentals.',
      'about.h2Label': 'Industry Practice',
      'about.h2Title': 'ISP Field Internship',
      'about.h2Desc': '~6 months hands-on installation, maintenance, and troubleshooting at PT. Trisula Media Data.',
      'about.h3Label': 'Next Planned Step',
      'about.h3Title': 'Planned S1 Study (2027–2029)',
      'about.h3Desc': "Planning to pursue a Bachelor's degree at Universitas Negeri Malang after vocational graduation.",

      'skills.eyebrow': '02 / Capabilities',
      'skills.title': 'Technical Skills',
      'skills.subtitle': 'Core areas studied and practiced through vocational coursework, virtual labs, and ISP internship tasks.',
      'skills.cat1': 'Networking Fundamentals',
      'skills.cat2': 'Network Operations',
      'skills.cat3': 'Infrastructure & Security',
      'skills.tagPracticed': 'Practiced',
      'skills.tagStudied': 'Studied',
      'skills.tagFamiliar': 'Familiar with',

      'tools.eyebrow': '03 / Stack',
      'tools.title': 'Tools & Technologies',
      'tools.subtitle': 'Software, operating systems, and platforms used across lab environments and network administration practice.',
      'tools.g1': 'Networking & Simulation',
      'tools.g1Desc': 'Topology design, CLI routing, and router administration',
      'tools.g2': 'Monitoring & Packet Analysis',
      'tools.g2Desc': 'Visibility, uptime checks, and traffic inspection',
      'tools.g3': 'Systems & Virtualization',
      'tools.g3Desc': 'Server OS, hypervisors, virtual labs, and containers',
      'tools.g4': 'Scripting & Web',
      'tools.g4Desc': 'Basic automation & web prototyping',

      'projects.eyebrow': '04 / Selected Labs',
      'projects.title': 'Featured Projects',
      'projects.subtitle': 'Core networking and server deployment labs practiced to build practical infrastructure skills.',
      'projects.statusLab': 'Lab Practice',
      'projects.practicedHeading': 'Competencies Practiced',
      'projects.featuresHeading': 'Features Practiced',
      'projects.envHeading': 'Practice Environment',
      'projects.docPending': 'Documentation pending',
      'projects.p1Cat': 'Switching & Routing',
      'projects.p1Title': 'VLAN & Inter-VLAN Routing',
      'projects.p1Desc': 'Segmented local network traffic into isolated broadcast domains and configured inter-VLAN communication using router sub-interfaces and Layer 3 switching.',
      'projects.p2Cat': 'Router Administration',
      'projects.p2Title': 'MikroTik RouterOS Configuration',
      'projects.p2Desc': 'Configured gateway routing, dynamic client addressing, NAT, firewall filtering, and bandwidth shaping for multi-client network scenarios.',
      'projects.p3Cat': 'Linux & Virtualization',
      'projects.p3Title': 'DHCP & DNS Server Deployment',
      'projects.p3Desc': 'Deployed and tested internal DHCP and DNS services inside virtual machines and lightweight LXC containers on Linux virtualization hosts.',

      'archive.eyebrow': '05 / Archive',
      'archive.title': 'Project Archive',
      'archive.subtitle': 'Additional labs, administration exercises, and exploratory builds.',
      'archive.filterAll': 'All',
      'archive.filterNet': 'Networking',
      'archive.filterSys': 'Systems & Linux',
      'archive.filterMon': 'Monitoring & Security',
      'archive.filterWeb': 'Web / Other',
      'archive.catNet': 'Networking',
      'archive.catSys': 'Systems & Linux',
      'archive.catMon': 'Monitoring & Security',
      'archive.catWeb': 'Web / Other',
      'archive.a1': 'Designing structured LAN and ISP distribution topologies using Cisco Packet Tracer.',
      'archive.a2': 'Hands-on routing, queue management, and gateway configuration exercises.',
      'archive.a3': 'Configuring local name resolution and automated IP lease allocation on Linux.',
      'archive.a4': 'Managing Ubuntu Server and Debian Linux services, SSH access, and system packages.',
      'archive.a5': 'Exploring host availability, SNMP polling, and bandwidth visibility with Zabbix.',
      'archive.a6': 'Capturing and inspecting network packets to understand protocol behavior.',
      'archive.a7': 'Building isolated multi-VM testbeds for client-server and routing simulations.',
      'archive.a8': 'Practicing basic traffic filtering rules and access control policies.',
      'archive.a9': 'Running containerized services and experimenting with lightweight server deployments.',
      'archive.a10': 'Building personal web prototypes using HTML, CSS, JavaScript, and AI-assisted workflows.',

      'journey.eyebrow': '06 / Progression',
      'journey.title': 'Learning Journey',
      'journey.subtitle': 'Structured progression from foundational networking concepts to infrastructure operations.',
      'journey.s1Tag': 'Stage 01 · Foundation',
      'journey.s1Title': 'Networking Fundamentals',
      'journey.s1Desc': 'OSI Model, TCP/IP suite, IP addressing, subnetting, and core protocols (DNS, DHCP).',
      'journey.s2Tag': 'Stage 02 · Switching',
      'journey.s2Title': 'Routing & Switching',
      'journey.s2Desc': 'VLAN segmentation, trunking, Router-on-a-Stick, SVI, and static routing in Packet Tracer.',
      'journey.s3Tag': 'Stage 03 · Routing',
      'journey.s3Title': 'MikroTik',
      'journey.s3Desc': 'RouterOS administration via Winbox, NAT, firewall filters, Simple Queue, and Hotspot setup.',
      'journey.s4Tag': 'Stage 04 · Systems',
      'journey.s4Title': 'Linux Server',
      'journey.s4Desc': 'Ubuntu & Debian server setup, SSH administration, and deploying DHCP/DNS in VMs and LXC.',
      'journey.s5Tag': 'Stage 05 · Visibility',
      'journey.s5Title': 'Network Monitoring',
      'journey.s5Desc': 'Observing traffic and device health using Zabbix, SNMP concepts, and Wireshark packet inspection.',
      'journey.s6Tag': 'Stage 06 · Operations',
      'journey.s6Title': 'Network Infrastructure',
      'journey.s6Desc': 'Virtualization with Proxmox and VirtualBox, Docker containers, and ISP field installation practice.',
      'journey.s7Tag': 'Next Horizon',
      'journey.s7Title': 'Future Learning Goals',
      'journey.s7Desc': 'Preparing for MTCNA and CCNA certifications, deeper automation scripting, and university studies.',
      'journey.tStatusGoal': 'Goal',
      'journey.tStatusPlanned': 'Planned',
      'journey.t1Desc': 'MikroTik Certified Network Associate',
      'journey.t2Desc': 'Cisco Certified Network Associate',
      'journey.t3Code': 'Automation & S1',
      'journey.t3Desc': 'Network scripting & planned S1 study (2027–2029)',

      'certs.eyebrow': '07 / Goals',
      'certs.title': 'Certifications & Training',
      'certs.subtitle': 'Currently no official industry certifications are held. The following are active certification goals in preparation.',
      'certs.goalBadge': 'Certification Goal',
      'certs.mtcnaDesc': 'Target certification to validate foundational MikroTik RouterOS configuration, routing, firewall, and bandwidth management skills.',
      'certs.ccnaDesc': 'Target certification to formalize enterprise networking, IP connectivity, security fundamentals, and network automation knowledge.',

      'edu.eyebrow': '08 / Academic',
      'edu.title': 'Education',
      'edu.vocationalBadge': 'Vocational High School',
      'edu.smkMajor': 'Major: Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
      'edu.smkNote': 'Focused on computer networking, telecommunications infrastructure, routing & switching, and server administration.',
      'edu.plannedBadge': 'Planned · 2027–2029',
      'edu.umProgram': 'S1 — Sistem Informatika (Official program name to be confirmed)',
      'edu.umNote': 'Planned higher education track following vocational school; not yet started.',

      'exp.eyebrow': '09 / Industry',
      'exp.title': 'Experience / Internship',
      'exp.type': 'Internship / PKL',
      'exp.role': 'Field Network Technician / Installation & Maintenance Technician',
      'exp.industry': 'Internet Service Provider (ISP)',
      'exp.period': 'Early April 2026 – Late September 2026',
      'exp.duration': 'Approx. 6 months',
      'exp.respHeading': 'Responsibilities',
      'exp.r1': 'Customer network installation',
      'exp.r2': 'Fiber optic cable installation',
      'exp.r3': 'Router configuration',
      'exp.r4': 'Network device installation',
      'exp.r5': 'Internet connection troubleshooting',
      'exp.r6': 'Network maintenance',
      'exp.r7': 'Network topology design using Cisco Packet Tracer',
      'exp.outHeading': 'Reported Outcomes & Supporting Materials',
      'exp.o1': 'Completed customer network installations',
      'exp.o2': 'Handled internet connection troubleshooting in the field',
      'exp.o3': 'Involved in ongoing ISP network maintenance',
      'exp.o4': 'Work photo documentation and PKL certificate available',
      'exp.disclaimer': 'Note: Specific supervisor evaluation details are pending confirmation before public release.',

      'contact.eyebrow': '10 / Connect',
      'contact.title': 'Contact',
      'contact.desc': 'Open to Junior Network Engineer, NOC, and IT Infrastructure opportunities. Reach out directly via LinkedIn or Gmail.',
      'contact.linkedinPlaceholder': 'Profile URL to be added',
      'contact.gmailPlaceholder': 'Email address to be added',

      'cv.eyebrow': '11 / Resume',
      'cv.title': 'Download CV',
      'cv.desc': 'Bilingual PDF resumes (English & Indonesian) are currently being prepared and will be available for download here soon.',
      'cv.statusBadge': 'CV Coming Soon',
      'cv.btnEn': 'Download CV (EN · PDF)',
      'cv.btnId': 'Download CV (ID · PDF)',

      'footer.rights': 'All rights reserved.'
    },

    id: {
      skipLink: 'Lewati ke konten utama',
      'nav.home': 'Beranda',
      'nav.about': 'Tentang',
      'nav.skills': 'Keahlian',
      'nav.projects': 'Proyek',
      'nav.experience': 'Pengalaman',
      'nav.education': 'Pendidikan',
      'nav.contact': 'Kontak',

      'hero.im': 'SAYA',
      'hero.connectLabel': 'Terhubung',
      'hero.tagline': 'Connecting Networks, Building Reliable Infrastructure.',
      'hero.summary': 'Halo, saya Fahri Djulika Saputra, Junior Network Engineer yang berfokus pada routing, switching, MikroTik RouterOS, server Linux, dan operasional lapangan ISP.',
      'hero.ctaProjects': 'Lihat Proyek',
      'hero.ctaContact': 'Hubungi Saya',

      'about.eyebrow': '01 / Profil',
      'about.title': 'Tentang Saya',
      'about.statusPill': 'Junior Network Engineer',
      'about.focusLabel': 'Fokus Utama',
      'about.p1': 'Saya Fahri Djulika Saputra (Fahri DS), calon Junior Network Engineer yang saat ini menempuh pendidikan Teknik Jaringan Komputer dan Telekomunikasi (TJKT) di SMKN 1 Kademangan. Ketertarikan saya pada dunia jaringan berawal dari memahami bagaimana perangkat berkomunikasi secara andal pada jaringan lokal maupun luas.',
      'about.p2': 'Melalui praktik kerja lapangan (PKL) di perusahaan Internet Service Provider, PT. Trisula Media Data, saya mendapatkan pengalaman lapangan langsung dalam instalasi jaringan pelanggan, penarikan kabel fiber optik, konfigurasi router, dan penanganan gangguan koneksi.',
      'about.p3': 'Selain praktik lapangan, saya aktif berlatih routing, switching, MikroTik RouterOS, dan administrasi server Linux di lingkungan lab virtual, dengan tujuan karier untuk berkontribusi di tim Network Operations (NOC) dan infrastruktur jaringan.',
      'about.h1Label': 'Tahap Saat Ini',
      'about.h1Title': 'SMKN 1 Kademangan (TJKT)',
      'about.h1Desc': 'Pendidikan kejuruan yang berfokus pada jaringan komputer, telekomunikasi, dan dasar sistem.',
      'about.h2Label': 'Praktik Industri',
      'about.h2Title': 'Magang / PKL Lapangan ISP',
      'about.h2Desc': 'Kurang lebih 6 bulan praktik instalasi, pemeliharaan, dan troubleshooting di PT. Trisula Media Data.',
      'about.h3Label': 'Rencana Selanjutnya',
      'about.h3Title': 'Rencana Kuliah S1 (2027–2029)',
      'about.h3Desc': 'Berencana melanjutkan pendidikan S1 di Universitas Negeri Malang setelah lulus SMK.',

      'skills.eyebrow': '02 / Kemampuan',
      'skills.title': 'Keahlian Teknis',
      'skills.subtitle': 'Bidang utama yang dipelajari dan dipraktikkan melalui pembelajaran SMK, lab virtual, dan tugas PKL ISP.',
      'skills.cat1': 'Dasar Jaringan',
      'skills.cat2': 'Operasional Jaringan',
      'skills.cat3': 'Infrastruktur & Keamanan',
      'skills.tagPracticed': 'Dipraktikkan',
      'skills.tagStudied': 'Dipelajari',
      'skills.tagFamiliar': 'Mengenal',

      'tools.eyebrow': '03 / Perangkat',
      'tools.title': 'Tools & Teknologi',
      'tools.subtitle': 'Perangkat lunak, sistem operasi, dan platform yang digunakan dalam lab serta praktik administrasi jaringan.',
      'tools.g1': 'Jaringan & Simulasi',
      'tools.g1Desc': 'Desain topologi, routing CLI, dan administrasi router',
      'tools.g2': 'Monitoring & Analisis Paket',
      'tools.g2Desc': 'Pemantauan perangkat, uptime, dan inspeksi trafik',
      'tools.g3': 'Sistem & Virtualisasi',
      'tools.g3Desc': 'OS server, hypervisor, lab virtual, dan container',
      'tools.g4': 'Scripting & Web',
      'tools.g4Desc': 'Otomatisasi dasar & prototipe web',

      'projects.eyebrow': '04 / Lab Pilihan',
      'projects.title': 'Proyek Utama',
      'projects.subtitle': 'Lab inti jaringan dan deployment server yang dipraktikkan untuk membangun keterampilan infrastruktur.',
      'projects.statusLab': 'Praktik Lab',
      'projects.practicedHeading': 'Kompetensi yang Dipraktikkan',
      'projects.featuresHeading': 'Fitur yang Dipraktikkan',
      'projects.envHeading': 'Lingkungan Praktik',
      'projects.docPending': 'Dokumentasi menyusul',
      'projects.p1Cat': 'Switching & Routing',
      'projects.p1Title': 'VLAN & Inter-VLAN Routing',
      'projects.p1Desc': 'Segmentasi lalu lintas jaringan lokal ke dalam broadcast domain terpisah serta konfigurasi komunikasi antar-VLAN menggunakan sub-interface router dan Layer 3 switch.',
      'projects.p2Cat': 'Administrasi Router',
      'projects.p2Title': 'Konfigurasi MikroTik RouterOS',
      'projects.p2Desc': 'Mengonfigurasi gateway routing, pengalamatan klien dinamis, NAT, firewall filter, dan pembagian bandwidth untuk skenario banyak klien.',
      'projects.p3Cat': 'Linux & Virtualisasi',
      'projects.p3Title': 'Deployment Server DHCP & DNS',
      'projects.p3Desc': 'Menerapkan dan menguji layanan DHCP dan DNS internal pada virtual machine serta container LXC ringan di host virtualisasi Linux.',

      'archive.eyebrow': '05 / Arsip',
      'archive.title': 'Arsip Proyek',
      'archive.subtitle': 'Daftar lab tambahan, latihan administrasi sistem, dan eksplorasi pengembangan lainnya.',
      'archive.filterAll': 'Semua',
      'archive.filterNet': 'Jaringan',
      'archive.filterSys': 'Sistem & Linux',
      'archive.filterMon': 'Monitoring & Keamanan',
      'archive.filterWeb': 'Web / Lainnya',
      'archive.catNet': 'Jaringan',
      'archive.catSys': 'Sistem & Linux',
      'archive.catMon': 'Monitoring & Keamanan',
      'archive.catWeb': 'Web / Lainnya',
      'archive.a1': 'Merancang topologi jaringan LAN dan distribusi ISP terstruktur menggunakan Cisco Packet Tracer.',
      'archive.a2': 'Latihan konfigurasi routing, manajemen queue, dan gateway pada MikroTik RouterOS.',
      'archive.a3': 'Mengonfigurasi resolusi nama lokal dan alokasi IP otomatis di sistem Linux.',
      'archive.a4': 'Mengelola layanan Ubuntu Server dan Debian Linux, akses SSH, serta paket sistem.',
      'archive.a5': 'Mempelajari pemantauan ketersediaan host, SNMP polling, dan visibilitas bandwidth dengan Zabbix.',
      'archive.a6': 'Menangkap dan memeriksa paket jaringan untuk memahami perilaku protokol.',
      'archive.a7': 'Membangun lab multi-VM terisolasi untuk simulasi client-server dan routing.',
      'archive.a8': 'Mempraktikkan aturan penyaringan lalu lintas dasar dan kebijakan kontrol akses.',
      'archive.a9': 'Menjalankan layanan berbasis container dan bereksperimen dengan deployment server ringan.',
      'archive.a10': 'Membuat prototipe web personal menggunakan HTML, CSS, JavaScript, dan alur kerja berbantuan AI.',

      'journey.eyebrow': '06 / Perkembangan',
      'journey.title': 'Perjalanan Belajar',
      'journey.subtitle': 'Tahapan pembelajaran terstruktur dari konsep dasar jaringan hingga operasional infrastruktur.',
      'journey.s1Tag': 'Tahap 01 · Fondasi',
      'journey.s1Title': 'Dasar-Dasar Jaringan',
      'journey.s1Desc': 'Model OSI, protokol TCP/IP, pengalamatan IP, subnetting, dan protokol inti (DNS, DHCP).',
      'journey.s2Tag': 'Tahap 02 · Switching',
      'journey.s2Title': 'Routing & Switching',
      'journey.s2Desc': 'Segmentasi VLAN, trunking, Router-on-a-Stick, SVI, dan static routing di Packet Tracer.',
      'journey.s3Tag': 'Tahap 03 · Routing',
      'journey.s3Title': 'MikroTik',
      'journey.s3Desc': 'Administrasi RouterOS melalui Winbox, NAT, firewall filter, Simple Queue, dan konfigurasi Hotspot.',
      'journey.s4Tag': 'Tahap 04 · Sistem',
      'journey.s4Title': 'Linux Server',
      'journey.s4Desc': 'Instalasi Ubuntu & Debian server, administrasi SSH, serta deployment DHCP/DNS di VM dan LXC.',
      'journey.s5Tag': 'Tahap 05 · Pemantauan',
      'journey.s5Title': 'Monitoring Jaringan',
      'journey.s5Desc': 'Memantau trafik dan kondisi perangkat menggunakan Zabbix, konsep SNMP, serta inspeksi paket Wireshark.',
      'journey.s6Tag': 'Tahap 06 · Operasional',
      'journey.s6Title': 'Infrastruktur Jaringan',
      'journey.s6Desc': 'Virtualisasi dengan Proxmox dan VirtualBox, container Docker, serta praktik instalasi lapangan ISP.',
      'journey.s7Tag': 'Target Berikutnya',
      'journey.s7Title': 'Target Belajar Selanjutnya',
      'journey.s7Desc': 'Persiapan sertifikasi MTCNA dan CCNA, pendalaman scripting otomatisasi, serta studi lanjut universitas.',
      'journey.tStatusGoal': 'Target',
      'journey.tStatusPlanned': 'Direncanakan',
      'journey.t1Desc': 'MikroTik Certified Network Associate',
      'journey.t2Desc': 'Cisco Certified Network Associate',
      'journey.t3Code': 'Otomatisasi & S1',
      'journey.t3Desc': 'Scripting jaringan & rencana kuliah S1 (2027–2029)',

      'certs.eyebrow': '07 / Target',
      'certs.title': 'Sertifikasi & Pelatihan',
      'certs.subtitle': 'Saat ini belum memiliki sertifikasi industri resmi. Berikut adalah target sertifikasi yang sedang dipersiapkan.',
      'certs.goalBadge': 'Target Sertifikasi',
      'certs.mtcnaDesc': 'Target sertifikasi untuk memvalidasi kemampuan dasar konfigurasi MikroTik RouterOS, routing, firewall, dan manajemen bandwidth.',
      'certs.ccnaDesc': 'Target sertifikasi untuk memperdalam jaringan enterprise, konektivitas IP, dasar keamanan, dan otomatisasi jaringan.',

      'edu.eyebrow': '08 / Akademik',
      'edu.title': 'Pendidikan',
      'edu.vocationalBadge': 'Sekolah Menengah Kejuruan',
      'edu.smkMajor': 'Jurusan: Teknik Jaringan Komputer dan Telekomunikasi (TJKT)',
      'edu.smkNote': 'Berfokus pada jaringan komputer, infrastruktur telekomunikasi, routing & switching, dan administrasi server.',
      'edu.plannedBadge': 'Direncanakan · 2027–2029',
      'edu.umProgram': 'S1 — Sistem Informatika (Nama resmi program studi perlu dikonfirmasi)',
      'edu.umNote': 'Rencana pendidikan tinggi setelah lulus SMK; belum dimulai.',

      'exp.eyebrow': '09 / Industri',
      'exp.title': 'Pengalaman / Magang (PKL)',
      'exp.type': 'Magang / PKL',
      'exp.role': 'Teknisi Jaringan Lapangan / Teknisi Instalasi & Pemeliharaan',
      'exp.industry': 'Internet Service Provider (ISP)',
      'exp.period': 'Awal April 2026 – Akhir September 2026',
      'exp.duration': 'Kurang lebih 6 bulan',
      'exp.respHeading': 'Tanggung Jawab',
      'exp.r1': 'Instalasi jaringan pelanggan',
      'exp.r2': 'Instalasi kabel fiber optik',
      'exp.r3': 'Konfigurasi router',
      'exp.r4': 'Pemasangan perangkat jaringan',
      'exp.r5': 'Troubleshooting gangguan koneksi internet',
      'exp.r6': 'Pemeliharaan jaringan (network maintenance)',
      'exp.r7': 'Perancangan topologi jaringan menggunakan Cisco Packet Tracer',
      'exp.outHeading': 'Hasil & Materi Pendukung',
      'exp.o1': 'Menyelesaikan instalasi jaringan pelanggan',
      'exp.o2': 'Menangani gangguan koneksi internet di lapangan',
      'exp.o3': 'Terlibat dalam pemeliharaan jaringan ISP',
      'exp.o4': 'Memiliki dokumentasi foto pekerjaan dan sertifikat PKL',
      'exp.disclaimer': 'Catatan: Rincian penilaian khusus dari pembimbing akan dikonfirmasi sebelum publikasi resmi.',

      'contact.eyebrow': '10 / Terhubung',
      'contact.title': 'Kontak',
      'contact.desc': 'Terbuka untuk peluang Junior Network Engineer, NOC, dan Infrastruktur IT. Hubungi langsung melalui LinkedIn atau Gmail.',
      'contact.linkedinPlaceholder': 'URL profil akan ditambahkan',
      'contact.gmailPlaceholder': 'Alamat email akan ditambahkan',

      'cv.eyebrow': '11 / Resume',
      'cv.title': 'Unduh CV',
      'cv.desc': 'CV format PDF dalam dua bahasa (Inggris & Indonesia) sedang disiapkan dan akan segera tersedia untuk diunduh di sini.',
      'cv.statusBadge': 'CV Segera Hadir',
      'cv.btnEn': 'Unduh CV (EN · PDF)',
      'cv.btnId': 'Unduh CV (ID · PDF)',

      'footer.rights': 'Hak cipta dilindungi.'
    }
  };

  function setLanguage(lang) {
    const dict = translations[lang] || translations.en;
    htmlEl.setAttribute('lang', lang);
    localStorage.setItem('fahri-ds-lang', lang);

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        // Preserve SVG children inside buttons/links if present
        const svg = el.querySelector('svg');
        if (svg) {
          el.textContent = dict[key] + ' ';
          el.appendChild(svg);
        } else {
          el.textContent = dict[key];
        }
      }
    });
  }

  const savedLang = localStorage.getItem('fahri-ds-lang') || 'en';
  setLanguage(savedLang);

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      if (lang) setLanguage(lang);
    });
  });
})();
