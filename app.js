/**
 * SahabatKos - Core Javascript Application
 * Handles both Landing Page interactions and the interactive MVP Dashboard.
 */

// --- DUMMY DATA BASES ---

const STRESS_RELIEF_DB = {
  stres: [
    {
      title: "Teknik Pernapasan Kotak (Box Breathing 4x4)",
      desc: "Metode relaksasi Navy SEAL untuk meredakan ketegangan sistem saraf dalam hitungan menit.",
      actionText: "Mulai Timer Relaksasi",
      hasTimer: true,
      duration: 16, // seconds
      steps: ["Tarik napas selama 4 detik", "Tahan napas selama 4 detik", "Hembuskan napas selama 4 detik", "Tahan napas selama 4 detik"],
      icon: "fa-lungs"
    },
    {
      title: "Peregangan Otot Ringan 5 Menit",
      desc: "Lakukan peregangan leher, bahu, dan punggung bawah langsung di kasur kosan Anda.",
      actionText: "Lihat Panduan Gerakan",
      hasTimer: false,
      steps: [
        "Putar leher searah jarum jam 5x, lalu balikkan arah.",
        "Angkat bahu tinggi-tinggi ke telinga, tahan 3 detik, lalu lepaskan secara mendadak (ulangi 5x).",
        "Regangkan tangan lurus ke atas sambil menarik napas dalam, lalu bungkukkan badan menyentuh ujung kaki."
      ],
      icon: "fa-child"
    },
    {
      title: "Dengarkan Playlist Lo-Fi Fokus & Rileks",
      desc: "Kurasi musik instrumental penenang gelombang otak untuk meredakan kecemasan tugas perkuliahan atau pekerjaan.",
      actionText: "Buka Spotify/YouTube",
      hasTimer: false,
      externalLink: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
      steps: ["Pakai headphone Anda.", "Atur volume sekitar 30-40% saja.", "Fokuskan mata pada satu titik atau pejamkan mata sejenak."],
      icon: "fa-music"
    }
  ],
  bosan: [
    {
      title: "Eksplorasi Lingkungan Kos (Jalan Santai 15 Menit)",
      desc: "Keluar dari kamar! Berjalan kaki tanpa membuka handphone dalam radius 500 meter dari kos.",
      actionText: "Mulai Tracker Waktu",
      hasTimer: true,
      duration: 900, // 15 mins in seconds
      steps: ["Cari rute baru yang jarang dilewati.", "Perhatikan 3 detail bangunan atau tanaman yang menarik di sepanjang jalan.", "Beli air mineral dingin di warung kelontong lokal untuk menyegarkan tenggorokan."],
      icon: "fa-walking"
    },
    {
      title: "Tantangan Hobi Baru: Origami Minimalis",
      desc: "Gunakan kertas bekas, struk belanja, atau kertas buku untuk membuat bentuk burung camar.",
      actionText: "Tampilkan Instruksi Lipatan",
      hasTimer: false,
      steps: ["Lipat kertas menjadi bentuk persegi.", "Ikuti panduan lipat silang untuk membuat sayap.", "Letakkan di meja belajarmu sebagai simbol produktivitas kecil hari ini."],
      icon: "fa-paper-plane"
    },
    {
      title: "Cari Kuliner Unik Murah Sekitar Kos",
      desc: "Tantang diri Anda mencari warung makan dengan menu unik di bawah Rp 15.000 yang belum pernah Anda coba.",
      actionText: "Tulis Review Kuliner Pribadi",
      hasTimer: false,
      steps: ["Gunakan Google Maps dengan keyword 'Warung terdekat'.", "Pilih tempat dengan rating minimal 4.3 bintang.", "Coba menu rekomendasi penjual."],
      icon: "fa-utensils"
    }
  ],
  homesick: [
    {
      title: "Telepon Orang Rumah (Keluarga / Teman Lama)",
      desc: "Menghubungi orang tersayang adalah obat homesick paling mujarab. 10 menit saja sudah cukup meredakan rindu.",
      actionText: "Telepon Sekarang",
      hasTimer: false,
      steps: ["Kirim pesan singkat terlebih dahulu menanyakan apakah mereka sedang luang.", "Telepon menggunakan video call jika sinyal memungkinkan.", "Ceritakan hal lucu atau tanyakan menu makan malam mereka."],
      icon: "fa-phone-alt"
    },
    {
      title: "Memasak Makanan Khas Daerah Asal",
      desc: "Aroma kuliner kampung halaman dapat menghadirkan nuansa kehangatan rumah di dapur kosan.",
      actionText: "Cari Resep Masakan Sederhana",
      hasTimer: false,
      steps: ["Beli bahan dasar di tukang sayur pagi terdekat.", "Masak menggunakan kompor portable atau rice cooker kosan.", "Nikmati sambil mendengarkan musik santai daerah."],
      icon: "fa-mortar-pestle"
    },
    {
      title: "Tulis Jurnal Emosi (Brain Dump)",
      desc: "Keluarkan semua kecemasan, rasa rindu, dan impian Anda di atas kertas atau catatan digital.",
      actionText: "Buka Notepad Jurnal",
      hasTimer: false,
      steps: ["Tulis tanpa memikirkan ejaan atau tanda baca.", "Tuliskan 3 hal yang Anda syukuri hari ini di kota rantau.", "Akhiri dengan kalimat afirmasi positif: 'Saya kuat, saya bertumbuh di sini.'"],
      icon: "fa-book-open"
    }
  ]
};

const KULINER_HEMAT_DB = {
  under10: [
    { name: "Nasi Orek Tempe + Tahu Goreng", cost: 8000, cal: 350, desc: "Protein nabati tinggi, murah, dan sangat mudah ditemukan di warteg mana pun." },
    { name: "Bubur Kacang Ijo Kosan", cost: 7000, cal: 280, desc: "Energi karbohidrat kompleks dengan rasa manis alami untuk sarapan bergizi." },
    { name: "Indomie Rebus + Telur Setengah Matang + Sawi", cost: 9000, cal: 480, desc: "Menu legendaris anak kos. Tambahkan sawi segar untuk serat dan vitamin." }
  ],
  under15: [
    { name: "Nasi Pecel Sayur Lengkap", cost: 12000, cal: 400, desc: "Serat melimpah dari aneka sayuran rebus disiram bumbu kacang gurih gurih pedas." },
    { name: "Nasi Ayam Penyet Krispi Warung Tenda", cost: 14000, cal: 620, desc: "Protein hewani komplit dengan sambal bawang segar penambah nafsu makan." },
    { name: "Gado-Gado Siram Spesial", cost: 13000, cal: 380, desc: "Kombinasi kentang rebus, lontong, selada, kecambah, dan siraman bumbu kacang." }
  ],
  under20: [
    { name: "Nasi Campur Warteg (Ayam + Sayur + Sambal)", cost: 18000, cal: 550, desc: "Pilihan paling seimbang dengan porsi karbohidrat, protein hewani, dan serat optimal." },
    { name: "Soto Ayam Lamongan Kuah Kuning + Nasi", cost: 17000, cal: 450, desc: "Kehangatan kuah soto dengan taburan koya gurih dan suwiran ayam melimpah." },
    { name: "Nasi Goreng Gila Kosan", cost: 16000, cal: 680, desc: "Tumisan sosis, bakso, dan telur bumbu pedas di atas nasi goreng hangat." }
  ]
};

// --- INITIAL STATE ---

let currentUser = JSON.parse(localStorage.getItem('sahabatkos_user')) || null;
let tasks = JSON.parse(localStorage.getItem('sahabatkos_tasks')) || [
  { id: 1, text: "Bayar uang kos bulanan", date: "2026-06-20", completed: false },
  { id: 2, text: "Kerjakan laporan praktikum kuliah", date: "Besok", completed: true },
  { id: 3, text: "Beli token listrik bersama anak kamar sebelah", date: "Hari ini", completed: false }
];
let transactions = JSON.parse(localStorage.getItem('sahabatkos_transactions')) || [
  { id: 1, type: "income", category: "Uang Saku", amount: 1500000, date: "2026-06-15" },
  { id: 2, type: "expense", category: "Makan", amount: 25000, date: "2026-06-16" },
  { id: 3, type: "expense", category: "Kost", amount: 600000, date: "2026-06-15" },
  { id: 4, type: "expense", category: "Print/Buku", amount: 15000, date: "2026-06-16" }
];
let habits = JSON.parse(localStorage.getItem('sahabatkos_habits')) || [
  { id: 1, name: "Minum Air Putih 2L", streak: 5, lastUpdated: "2026-06-16", checked: true },
  { id: 2, name: "Bangun Pagi Jam 5", streak: 3, lastUpdated: "2026-06-16", checked: false },
  { id: 3, name: "Olahraga Ringan 10 Menit", streak: 0, lastUpdated: "2026-06-15", checked: false }
];

// --- APP INIT ---

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFaqAccordion();
  initContactForm();
  initPricingAction();
  initAuth();
  initStatisticsCounter();
  
  if (currentUser) {
    showDashboard();
  } else {
    showLandingPage();
  }
});

// --- LANDING PAGE INTERACTIONS ---

function initNavbar() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navbar = document.querySelector('nav');
  
  // Toggle mobile menu
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Sticky Navbar background blur
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow-md', 'bg-white/95', 'border-b', 'border-slate-200/50');
      navbar.classList.remove('bg-white/80');
    } else {
      navbar.classList.remove('shadow-md', 'border-b', 'border-slate-200/50');
      navbar.classList.add('bg-white/80');
    }
  });

  // Close mobile menu on click link
  const navLinks = mobileMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

function initFaqAccordion() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const content = header.nextElementSibling;
      const icon = header.querySelector('.accordion-icon');
      
      // Close others
      document.querySelectorAll('.accordion-content').forEach(otherContent => {
        if (otherContent !== content && otherContent.classList.contains('active')) {
          otherContent.classList.remove('active');
          otherContent.style.maxHeight = null;
          otherContent.previousElementSibling.querySelector('.accordion-icon').style.transform = 'rotate(0deg)';
        }
      });
      
      // Toggle current
      if (content.classList.contains('active')) {
        content.classList.remove('active');
        content.style.maxHeight = null;
        icon.style.transform = 'rotate(0deg)';
      } else {
        content.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        icon.style.transform = 'rotate(180deg)';
      }
    });
  });
}

function initContactForm() {
  const selectKeperluan = document.getElementById('contact-category');
  const conditionalFields = document.getElementById('komunal-fields');
  const form = document.getElementById('contact-form');
  
  if (!selectKeperluan || !form) return;

  // Toggle fields if Shared/Komunal package is selected
  selectKeperluan.addEventListener('change', (e) => {
    if (e.target.value === 'Komunal') {
      conditionalFields.classList.remove('hidden');
      conditionalFields.querySelectorAll('input, textarea').forEach(el => el.required = true);
    } else {
      conditionalFields.classList.add('hidden');
      conditionalFields.querySelectorAll('input, textarea').forEach(el => {
        el.required = false;
        el.value = '';
      });
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nama = document.getElementById('contact-name').value.trim();
    const wa = document.getElementById('contact-wa').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const keperluan = document.getElementById('contact-category').value;
    const pesan = document.getElementById('contact-message').value.trim();
    
    // Simulating validation
    if (!nama || !wa || !email || !pesan) {
      showToast('Harap isi semua kolom wajib!', 'error');
      return;
    }
    
    let waMessage = `Halo Admin SahabatKos, saya ${nama} (${email}). Ingin konsultasi mengenai keperluan: ${keperluan}.\n\nPesan: ${pesan}`;
    
    if (keperluan === 'Komunal') {
      const tanggal = document.getElementById('activation-date').value;
      const jumlah = document.getElementById('member-count').value;
      const alamat = document.getElementById('kos-address').value.trim();
      waMessage += `\n\nDetail Paket Komunal:\nRencana Aktivasi: ${tanggal}\nJumlah Anggota: ${jumlah} orang\nAlamat Kos: ${alamat}`;
    }
    
    showToast('Pesan berhasil diproses! Mengarahkan ke WhatsApp Admin...', 'success');
    
    setTimeout(() => {
      const encodedMessage = encodeURIComponent(waMessage);
      window.open(`https://api.whatsapp.com/send?phone=6281234567890&text=${encodedMessage}`, '_blank');
      form.reset();
      conditionalFields.classList.add('hidden');
    }, 1500);
  });
}

function initPricingAction() {
  const pricingButtons = document.querySelectorAll('.btn-price-select');
  
  pricingButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const packageType = e.target.getAttribute('data-package');
      const categoryDropdown = document.getElementById('contact-category');
      
      // Auto fill contact form and scroll to it
      if (packageType === 'komunal') {
        categoryDropdown.value = 'Komunal';
        categoryDropdown.dispatchEvent(new Event('change'));
      } else {
        categoryDropdown.value = 'Upgrade';
        categoryDropdown.dispatchEvent(new Event('change'));
      }
      
      const targetElement = document.getElementById('hubungi-kami');
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        showToast(`Form diatur untuk Paket ${packageType.toUpperCase()}!`, 'success');
      }
    });
  });
}

function initStatisticsCounter() {
  const statsSection = document.getElementById('about');
  if (!statsSection) return;

  let started = false;

  const countUp = (element, target) => {
    let count = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60 fps approx

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        element.innerText = target.toLocaleString('id-ID');
        clearInterval(timer);
      } else {
        element.innerText = Math.floor(count).toLocaleString('id-ID');
      }
    }, 16);
  };

  const checkScroll = () => {
    const rect = statsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0 && !started) {
      started = true;
      document.querySelectorAll('.counter-val').forEach(el => {
        const target = parseInt(el.getAttribute('data-target'));
        countUp(el, target);
      });
      window.removeEventListener('scroll', checkScroll);
    }
  };

  window.addEventListener('scroll', checkScroll);
  // Run once in case already visible
  checkScroll();
}

// --- AUTH SYSTEM (MODAL & LOCAL STORAGE) ---

function initAuth() {
  const loginModal = document.getElementById('login-modal');
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const triggerBtns = document.querySelectorAll('.auth-trigger');
  const closeBtns = document.querySelectorAll('.close-modal-btn');
  const switchRegisterBtn = document.getElementById('switch-to-register');
  const switchLoginBtn = document.getElementById('switch-to-login');
  
  // Modal toggle
  triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      loginModal.classList.remove('hidden');
      loginModal.classList.add('flex');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      loginModal.classList.add('hidden');
      loginModal.classList.remove('flex');
    });
  });

  // Switch between login & register inside modal
  switchRegisterBtn.addEventListener('click', () => {
    document.getElementById('login-form-wrapper').classList.add('hidden');
    document.getElementById('register-form-wrapper').classList.remove('hidden');
  });

  switchLoginBtn.addEventListener('click', () => {
    document.getElementById('register-form-wrapper').classList.add('hidden');
    document.getElementById('login-form-wrapper').classList.remove('hidden');
  });

  // Handle Login Submission
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-pass').value.trim();

    if (!email || !pass) {
      showToast('Harap masukkan email dan kata sandi!', 'error');
      return;
    }

    // Basic Mock verification
    currentUser = {
      name: email.split('@')[0],
      email: email,
      package: 'Free Tier'
    };
    
    localStorage.setItem('sahabatkos_user', JSON.stringify(currentUser));
    loginModal.classList.add('hidden');
    showToast(`Selamat datang kembali, ${currentUser.name}!`, 'success');
    showDashboard();
  });

  // Handle Register Submission
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass = document.getElementById('reg-pass').value.trim();

    if (!name || !email || !pass) {
      showToast('Harap lengkapi semua kolom pendaftaran!', 'error');
      return;
    }

    currentUser = {
      name: name,
      email: email,
      package: 'Free Tier'
    };

    localStorage.setItem('sahabatkos_user', JSON.stringify(currentUser));
    loginModal.classList.add('hidden');
    showToast(`Akun berhasil dibuat. Selamat datang, ${currentUser.name}!`, 'success');
    showDashboard();
  });
}

function logout() {
  currentUser = null;
  localStorage.removeItem('sahabatkos_user');
  showToast('Anda telah keluar dari aplikasi.', 'info');
  showLandingPage();
}

// --- SWITCHING VIEWS ---

function showLandingPage() {
  document.getElementById('landing-page').classList.remove('hidden');
  document.getElementById('dashboard-app').classList.add('hidden');
}

function showDashboard() {
  document.getElementById('landing-page').classList.add('hidden');
  document.getElementById('dashboard-app').classList.remove('hidden');
  
  // Render User Profile Information
  document.getElementById('db-user-name').innerText = currentUser.name;
  document.getElementById('db-user-email').innerText = currentUser.email;
  document.getElementById('db-user-package').innerText = currentUser.package;

  // Initialize Dashboard Tabs & Content
  initDashboardTabs();
  
  // Render Dashboard Modules
  renderOverviewTab();
  renderTodoTab();
  renderFinanceTab();
  renderRoutineTab();
  renderKulinerTab();
  renderSharedCostTab();
  renderHabitTab();
}

// --- DASHBOARD CORE FUNCTIONS ---

function initDashboardTabs() {
  const tabTriggers = document.querySelectorAll('.db-tab-trigger');
  const tabContents = document.querySelectorAll('.tab-content');

  tabTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetTab = trigger.getAttribute('data-tab');

      // Update active states for triggers
      tabTriggers.forEach(t => {
        t.classList.remove('bg-emerald-600', 'text-white');
        t.classList.add('text-slate-600', 'hover:bg-slate-100');
      });
      trigger.classList.remove('text-slate-600', 'hover:bg-slate-100');
      trigger.classList.add('bg-emerald-600', 'text-white');

      // Update active states for content
      tabContents.forEach(content => {
        content.classList.remove('active');
        if (content.id === `tab-${targetTab}`) {
          content.classList.add('active');
        }
      });
      
      // Update Overview data in case something changed in sub-modules
      if (targetTab === 'overview') {
        renderOverviewTab();
      }
    });
  });
}

// --- OVERVIEW TAB MODULE ---

function renderOverviewTab() {
  // Count urgent tasks
  const urgentTasksCount = tasks.filter(t => !t.completed).length;
  document.getElementById('overview-tasks-count').innerText = `${urgentTasksCount} Aktif`;

  // Calculate finance details
  let incomeTotal = 0;
  let expenseTotal = 0;
  transactions.forEach(t => {
    if (t.type === 'income') incomeTotal += t.amount;
    else expenseTotal += t.amount;
  });
  const remaining = incomeTotal - expenseTotal;
  document.getElementById('overview-balance').innerText = `Rp ${remaining.toLocaleString('id-ID')}`;

  // Average habits streak
  const totalStreak = habits.reduce((acc, h) => acc + h.streak, 0);
  const avgStreak = habits.length > 0 ? Math.round(totalStreak / habits.length) : 0;
  document.getElementById('overview-habits-streak').innerText = `${avgStreak} Hari`;

  // Dynamic Recent Activity list
  const recentList = document.getElementById('overview-recent-list');
  recentList.innerHTML = '';
  
  // Take last 3 transactions & tasks to show
  const recentItems = [];
  tasks.slice(-2).forEach(t => recentItems.push({ text: `Tugas: ${t.text}`, date: t.date, type: 'task' }));
  transactions.slice(-2).forEach(tr => recentItems.push({ text: `${tr.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}: Rp ${tr.amount.toLocaleString('id-ID')} (${tr.category})`, date: tr.date, type: tr.type }));
  
  if (recentItems.length === 0) {
    recentList.innerHTML = `<p class="text-slate-400 text-sm italic">Belum ada aktivitas tercatat.</p>`;
  } else {
    recentItems.forEach(item => {
      let iconColor = 'text-blue-500 bg-blue-50';
      let icon = 'fa-tasks';
      if (item.type === 'income') {
        iconColor = 'text-emerald-500 bg-emerald-50';
        icon = 'fa-arrow-down';
      } else if (item.type === 'expense') {
        iconColor = 'text-red-500 bg-red-50';
        icon = 'fa-arrow-up';
      }
      
      recentList.innerHTML += `
        <div class="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center ${iconColor}">
              <i class="fas ${icon} text-sm"></i>
            </div>
            <div>
              <p class="text-sm font-semibold text-slate-700">${item.text}</p>
              <p class="text-xs text-slate-400">${item.date}</p>
            </div>
          </div>
        </div>
      `;
    });
  }
}

// --- SMART TO-DO LIST MODULE ---

function renderTodoTab() {
  const list = document.getElementById('todo-list-items');
  list.innerHTML = '';

  tasks.forEach(task => {
    list.innerHTML += `
      <div class="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-100 shadow-sm transition-all hover:shadow-md">
        <div class="flex items-center gap-3">
          <button onclick="toggleTask(${task.id})" class="w-5 h-5 rounded-md border flex items-center justify-center transition-all ${task.completed ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 hover:border-emerald-600'}">
            ${task.completed ? '<i class="fas fa-check text-xs"></i>' : ''}
          </button>
          <div>
            <p class="text-sm font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-700'}">${task.text}</p>
            <span class="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide uppercase ${task.completed ? 'bg-slate-100 text-slate-400' : 'bg-emerald-50 text-emerald-700'}">
              <i class="far fa-calendar-alt"></i> ${task.date}
            </span>
          </div>
        </div>
        <button onclick="deleteTask(${task.id})" class="text-slate-400 hover:text-red-600 p-1">
          <i class="far fa-trash-alt"></i>
        </button>
      </div>
    `;
  });
}

function parseNLPDate(text) {
  const textLower = text.toLowerCase();
  
  // NLP Simple Rules
  if (textLower.includes('besok')) {
    return 'Besok';
  } else if (textLower.includes('hari ini')) {
    return 'Hari ini';
  } else if (textLower.includes('lusa')) {
    return 'Lusa';
  }

  // Detect time
  let timeStr = '';
  const timeRegex = /(?:jam|pukul)\s*(\d{1,2})(?::(\d{2}))?\s*(pagi|siang|sore|malam)?/i;
  const match = textLower.match(timeRegex);
  if (match) {
    timeStr = ` pukul ${match[1]}${match[2] ? ':' + match[2] : ''} ${match[3] || ''}`;
  }

  // Default to today/next target date
  return `Hari ini${timeStr}`;
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();
  if (!text) {
    showToast('Harap masukkan deskripsi tugas!', 'error');
    return;
  }

  const detectedDate = parseNLPDate(text);
  const cleanText = text
    .replace(/(?:besok|hari ini|lusa)/gi, '')
    .replace(/(?:jam|pukul)\s*\d{1,2}(?::\d{2})?\s*(pagi|siang|sore|malam)?/gi, '')
    .trim();

  const newTask = {
    id: Date.now(),
    text: cleanText || text,
    date: detectedDate,
    completed: false
  };

  tasks.push(newTask);
  localStorage.setItem('sahabatkos_tasks', JSON.stringify(tasks));
  input.value = '';
  renderTodoTab();
  showToast('Tugas pintar berhasil ditambahkan!', 'success');
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  localStorage.setItem('sahabatkos_tasks', JSON.stringify(tasks));
  renderTodoTab();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  localStorage.setItem('sahabatkos_tasks', JSON.stringify(tasks));
  renderTodoTab();
  showToast('Tugas telah dihapus.', 'info');
}

// --- FINANCIAL LEDGER MODULE ---

function renderFinanceTab() {
  const historyList = document.getElementById('finance-history');
  historyList.innerHTML = '';

  let totalIncome = 0;
  let totalExpense = 0;

  // Render transactions in reverse order (newest first)
  [...transactions].reverse().forEach(t => {
    if (t.type === 'income') totalIncome += t.amount;
    else totalExpense += t.amount;

    historyList.innerHTML += `
      <div class="flex items-center justify-between p-3 bg-white border border-slate-100 shadow-sm rounded-xl">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-full flex items-center justify-center ${t.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}">
            <i class="fas ${t.type === 'income' ? 'fa-arrow-down' : 'fa-arrow-up'}"></i>
          </div>
          <div>
            <p class="text-sm font-semibold text-slate-700">${t.category}</p>
            <p class="text-xs text-slate-400">${t.date}</p>
          </div>
        </div>
        <div class="text-right">
          <p class="text-sm font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-red-600'}">
            ${t.type === 'income' ? '+' : '-'} Rp ${t.amount.toLocaleString('id-ID')}
          </p>
          <button onclick="deleteTransaction(${t.id})" class="text-[10px] text-slate-300 hover:text-red-500 mt-1">Hapus</button>
        </div>
      </div>
    `;
  });

  const balance = totalIncome - totalExpense;
  document.getElementById('finance-balance').innerText = `Rp ${balance.toLocaleString('id-ID')}`;
  document.getElementById('finance-income').innerText = `Rp ${totalIncome.toLocaleString('id-ID')}`;
  document.getElementById('finance-expense').innerText = `Rp ${totalExpense.toLocaleString('id-ID')}`;

  checkBudgetCapAlert();
}

function addTransaction(type) {
  const categorySelect = document.getElementById('finance-category');
  const amountInput = document.getElementById('finance-amount');
  const customCatInput = document.getElementById('finance-custom-category');
  
  const category = customCatInput.value.trim() || categorySelect.value;
  const amount = parseInt(amountInput.value);

  if (!amount || amount <= 0) {
    showToast('Harap masukkan nominal yang valid!', 'error');
    return;
  }

  const newTr = {
    id: Date.now(),
    type: type,
    category: category,
    amount: amount,
    date: new Date().toISOString().split('T')[0]
  };

  transactions.push(newTr);
  localStorage.setItem('sahabatkos_transactions', JSON.stringify(transactions));
  
  // Reset fields
  amountInput.value = '';
  customCatInput.value = '';
  
  renderFinanceTab();
  showToast(`Catatan ${type === 'income' ? 'pemasukan' : 'pengeluaran'} disimpan!`, 'success');
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  localStorage.setItem('sahabatkos_transactions', JSON.stringify(transactions));
  renderFinanceTab();
  showToast('Transaksi dihapus.', 'info');
}

function checkBudgetCapAlert() {
  const alertContainer = document.getElementById('budget-cap-alert');
  const today = new Date().toISOString().split('T')[0];
  
  // Calculate today's expense
  const todayExpenses = transactions
    .filter(t => t.type === 'expense' && t.date === today)
    .reduce((acc, t) => acc + t.amount, 0);

  const budgetCap = 50000; // Limit per day
  
  if (todayExpenses > budgetCap) {
    alertContainer.innerHTML = `
      <div class="budget-warning p-4 rounded-xl shadow-sm flex items-start gap-3 animate-fade-in-up">
        <div class="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
          <i class="fas fa-exclamation-triangle text-lg"></i>
        </div>
        <div>
          <h4 class="font-bold text-red-800 text-sm">Peringatan Budget Cap Harian!</h4>
          <p class="text-xs text-red-700 mt-1">Pengeluaran hari ini telah mencapai <strong>Rp ${todayExpenses.toLocaleString('id-ID')}</strong> (Batas aman: Rp 50.000). Saatnya berhemat agar dompet tidak jebol!</p>
        </div>
      </div>
    `;
    alertContainer.classList.remove('hidden');
  } else {
    alertContainer.classList.add('hidden');
    alertContainer.innerHTML = '';
  }
}

// --- ANTI-STRES ROUTINE GENERATOR MODULE ---

let activeTimerInterval = null;

function renderRoutineTab() {
  // Clear any timers left active
  if (activeTimerInterval) {
    clearInterval(activeTimerInterval);
    activeTimerInterval = null;
  }
  document.getElementById('mood-result-card').classList.add('hidden');
}

function generateMoodTip() {
  const select = document.getElementById('mood-selector');
  const mood = select.value;
  
  if (!mood) {
    showToast('Pilih dulu kondisi mood Anda saat ini!', 'error');
    return;
  }

  const tipsList = STRESS_RELIEF_DB[mood];
  const randomTip = tipsList[Math.floor(Math.random() * tipsList.length)];

  const card = document.getElementById('mood-result-card');
  const title = document.getElementById('mood-tip-title');
  const desc = document.getElementById('mood-tip-desc');
  const steps = document.getElementById('mood-tip-steps');
  const actionContainer = document.getElementById('mood-action-container');
  const moodIcon = document.getElementById('mood-tip-icon');

  card.classList.remove('hidden');
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  moodIcon.className = `fas ${randomTip.icon} text-3xl text-emerald-600`;
  title.innerText = randomTip.title;
  desc.innerText = randomTip.desc;

  // Populate steps list
  steps.innerHTML = '';
  randomTip.steps.forEach(step => {
    steps.innerHTML += `<li class="text-xs text-slate-600 flex items-start gap-2"><i class="fas fa-check-circle text-emerald-500 mt-0.5"></i> ${step}</li>`;
  });

  // Action button logic
  actionContainer.innerHTML = '';
  if (randomTip.hasTimer) {
    actionContainer.innerHTML = `
      <button onclick="startMoodTimer(${randomTip.duration})" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
        <i class="fas fa-stopwatch mr-1"></i> <span id="mood-timer-text">${randomTip.actionText}</span>
      </button>
      <div id="countdown-display" class="hidden font-mono font-bold text-lg text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg">00:00</div>
    `;
  } else if (randomTip.externalLink) {
    actionContainer.innerHTML = `
      <a href="${randomTip.externalLink}" target="_blank" class="inline-flex items-center px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
        <i class="fab fa-spotify mr-2"></i> ${randomTip.actionText}
      </a>
    `;
  } else {
    actionContainer.innerHTML = `
      <button onclick="completeMoodTip()" class="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-md">
        Tandai Selesai & Tenangkan Diri
      </button>
    `;
  }
}

function startMoodTimer(duration) {
  const btn = document.getElementById('mood-action-container').querySelector('button');
  const display = document.getElementById('countdown-display');
  
  btn.classList.add('hidden');
  display.classList.remove('hidden');

  let remaining = duration;
  
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  display.innerText = formatTime(remaining);

  if (activeTimerInterval) clearInterval(activeTimerInterval);

  activeTimerInterval = setInterval(() => {
    remaining--;
    display.innerText = formatTime(remaining);

    if (remaining <= 0) {
      clearInterval(activeTimerInterval);
      activeTimerInterval = null;
      display.classList.add('hidden');
      
      // Success visual feedback
      document.getElementById('mood-action-container').innerHTML = `
        <div class="text-xs text-emerald-800 bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-200 font-semibold animate-fade-in">
          <i class="fas fa-star mr-1"></i> Sesi selesai! Pikiran Anda jauh lebih tenang sekarang.
        </div>
      `;
      showToast('Kerja bagus! Anda sudah menyelesaikan aktivitas relaksasi.', 'success');
    }
  }, 1000);
}

function completeMoodTip() {
  document.getElementById('mood-action-container').innerHTML = `
    <div class="text-xs text-emerald-800 bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-200 font-semibold animate-fade-in">
      <i class="fas fa-check mr-1"></i> Aktivitas selesai! Tetap semangat menjalani hari rantaumu.
    </div>
  `;
  showToast('Aktivitas ditandai selesai.', 'success');
}

// --- KULINER HEMAT PLANNER MODULE ---

function renderKulinerTab() {
  selectKulinerTier('under15');
}

function selectKulinerTier(tier) {
  // Update button active state
  const buttons = document.querySelectorAll('.kuliner-tier-btn');
  buttons.forEach(btn => {
    btn.classList.remove('bg-emerald-600', 'text-white');
    btn.classList.add('bg-slate-100', 'text-slate-700');
  });

  const activeBtn = document.querySelector(`.kuliner-tier-btn[data-tier="${tier}"]`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-slate-100', 'text-slate-700');
    activeBtn.classList.add('bg-emerald-600', 'text-white');
  }

  const container = document.getElementById('kuliner-items');
  container.innerHTML = '';

  KULINER_HEMAT_DB[tier].forEach(food => {
    container.innerHTML += `
      <div class="bg-white border border-slate-100 rounded-xl p-4 shadow-sm elevate-hover">
        <div class="flex justify-between items-start">
          <h4 class="font-bold text-slate-800 text-sm">${food.name}</h4>
          <span class="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-lg">
            Rp ${food.cost.toLocaleString('id-ID')}
          </span>
        </div>
        <p class="text-xs text-slate-500 mt-2">${food.desc}</p>
        <div class="mt-4 flex items-center justify-between">
          <span class="text-[10px] text-slate-400 font-medium uppercase"><i class="fas fa-fire-alt text-amber-500 mr-0.5"></i> Kalori: ${food.cal} Kkal</span>
          <button onclick="addWartegExpense('${food.name}', ${food.cost})" class="text-[11px] font-bold text-emerald-600 hover:text-emerald-700">
            Catat Pengeluaran
          </button>
        </div>
      </div>
    `;
  });
}

function addWartegExpense(name, cost) {
  const newTr = {
    id: Date.now(),
    type: 'expense',
    category: 'Makan',
    amount: cost,
    date: new Date().toISOString().split('T')[0]
  };

  transactions.push(newTr);
  localStorage.setItem('sahabatkos_transactions', JSON.stringify(transactions));
  showToast(`Pengeluaran Makan (${name}) berhasil dicatat!`, 'success');
}

// --- SHARED COST LEDGER (PATUNGAN) ---

function renderSharedCostTab() {
  document.getElementById('patungan-output').classList.add('hidden');
}

function calculatePatungan() {
  const name = document.getElementById('patungan-name').value.trim();
  const total = parseInt(document.getElementById('patungan-total').value);
  const peopleText = document.getElementById('patungan-people').value.trim();

  if (!name || !total || !peopleText) {
    showToast('Harap isi semua kolom untuk menghitung patungan!', 'error');
    return;
  }

  const members = peopleText.split(',').map(m => m.trim()).filter(m => m.length > 0);
  if (members.length < 2) {
    showToast('Masukkan minimal 2 nama anggota (dipisahkan koma)!', 'error');
    return;
  }

  const costPerPerson = Math.ceil(total / members.length);
  
  const output = document.getElementById('patungan-output');
  const resultList = document.getElementById('patungan-result-list');
  const details = document.getElementById('patungan-summary-details');

  output.classList.remove('hidden');
  output.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  details.innerHTML = `
    <li><strong>Tagihan:</strong> ${name}</li>
    <li><strong>Total Tagihan:</strong> Rp ${total.toLocaleString('id-ID')}</li>
    <li><strong>Jumlah Anggota:</strong> ${members.length} orang</li>
    <li><strong>Biaya per Orang:</strong> Rp ${costPerPerson.toLocaleString('id-ID')}</li>
  `;

  resultList.innerHTML = '';
  
  // Format WhatsApp Message for easy share
  let waShareText = `*💸 PENAGIHAN PATUNGAN KOS - SAHABATKOS* 💸\n\nTagihan: *${name}*\nTotal: Rp ${total.toLocaleString('id-ID')}\nIuran per orang: *Rp ${costPerPerson.toLocaleString('id-ID')}*\n\nBerikut rincian pembagian:\n`;

  members.forEach(member => {
    resultList.innerHTML += `
      <div class="flex justify-between items-center py-2 border-b border-slate-100 last:border-b-0 text-xs">
        <span class="font-medium text-slate-700">${member}</span>
        <span class="font-bold text-slate-900">Rp ${costPerPerson.toLocaleString('id-ID')}</span>
      </div>
    `;
    waShareText += `- ${member} : Rp ${costPerPerson.toLocaleString('id-ID')}\n`;
  });

  waShareText += `\nMohon segera ditransfer ya kawan-kawan! Terima kasih. 🙏`;

  // WhatsApp share action
  const shareBtn = document.getElementById('btn-patungan-share');
  shareBtn.onclick = () => {
    const encoded = encodeURIComponent(waShareText);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  // Copy to clipboard action
  const copyBtn = document.getElementById('btn-patungan-copy');
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(waShareText).then(() => {
      showToast('Rincian iuran disalin ke clipboard!', 'success');
    }).catch(err => {
      showToast('Gagal menyalin iuran.', 'error');
    });
  };
}

// --- HABIT & STREAK TRACKER ---

function renderHabitTab() {
  const container = document.getElementById('habit-list');
  container.innerHTML = '';

  habits.forEach(habit => {
    container.innerHTML += `
      <div class="flex items-center justify-between p-4 bg-white border border-slate-100 shadow-sm rounded-xl transition-all hover:shadow-md">
        <div class="flex items-center gap-3">
          <button onclick="toggleHabitCheck(${habit.id})" class="w-6 h-6 rounded-full border flex items-center justify-center transition-all ${habit.checked ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 hover:border-emerald-600'}">
            ${habit.checked ? '<i class="fas fa-check text-xs"></i>' : ''}
          </button>
          <div>
            <h4 class="font-semibold text-slate-800 text-sm">${habit.name}</h4>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                <i class="fas fa-fire"></i> ${habit.streak} Hari Streak
              </span>
              <span class="text-[9px] text-slate-400">Terakhir: ${habit.lastUpdated}</span>
            </div>
          </div>
        </div>
        <button onclick="deleteHabit(${habit.id})" class="text-slate-300 hover:text-red-500">
          <i class="far fa-trash-alt text-sm"></i>
        </button>
      </div>
    `;
  });
}

function addHabit() {
  const input = document.getElementById('habit-input');
  const name = input.value.trim();

  if (!name) {
    showToast('Harap masukkan nama kebiasaan baru!', 'error');
    return;
  }

  const newHabit = {
    id: Date.now(),
    name: name,
    streak: 0,
    lastUpdated: 'Belum pernah',
    checked: false
  };

  habits.push(newHabit);
  localStorage.setItem('sahabatkos_habits', JSON.stringify(habits));
  input.value = '';
  renderHabitTab();
  showToast('Kebiasaan baru ditambahkan!', 'success');
}

function toggleHabitCheck(id) {
  const today = new Date().toISOString().split('T')[0];

  habits = habits.map(h => {
    if (h.id === id) {
      const isChecked = !h.checked;
      let streak = h.streak;

      if (isChecked) {
        // Increment streak if not checked today
        if (h.lastUpdated !== today) {
          streak += 1;
        }
      } else {
        // Decrease streak only if checking today's done
        if (streak > 0 && h.lastUpdated === today) {
          streak -= 1;
        }
      }

      return {
        ...h,
        checked: isChecked,
        streak: streak,
        lastUpdated: isChecked ? today : h.lastUpdated
      };
    }
    return h;
  });

  localStorage.setItem('sahabatkos_habits', JSON.stringify(habits));
  renderHabitTab();
  showToast('Kebiasaan diperbarui!', 'success');
}

function deleteHabit(id) {
  habits = habits.filter(h => h.id !== id);
  localStorage.setItem('sahabatkos_habits', JSON.stringify(habits));
  renderHabitTab();
  showToast('Kebiasaan dihapus.', 'info');
}

// --- UTILITY: TOAST FEEDBACK ---

function showToast(message, type = 'info') {
  // Remove existing toast
  const existing = document.querySelector('.toast-notification');
  if (existing) existing.remove();

  let bgColor = 'bg-slate-800';
  let icon = 'fa-info-circle';
  if (type === 'success') {
    bgColor = 'bg-emerald-600';
    icon = 'fa-check-circle';
  } else if (type === 'error') {
    bgColor = 'bg-red-600';
    icon = 'fa-exclamation-circle';
  }

  const toast = document.createElement('div');
  toast.className = `toast-notification text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 text-xs font-semibold ${bgColor}`;
  toast.innerHTML = `
    <i class="fas ${icon} text-base"></i>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('transition-all', 'duration-300', 'opacity-0', 'translate-x-10');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
