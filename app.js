const LC = (() => {
  const providers = [
    {
      id: 'sarah-mitchell',
      name: 'Sarah Mitchell',
      category: 'Cleaning',
      title: 'Home cleaning specialist',
      location: 'Mississauga, ON',
      price: 35,
      rating: 4.9,
      reviews: 128,
      availability: 'Today',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
      bio: 'Sarah handles recurring cleans, move-out resets, and deep cleaning for busy households. She brings eco-friendly supplies and confirms the checklist before every job.',
      services: [
        { name: 'Standard home cleaning', price: 35, duration: '2 hr' },
        { name: 'Deep cleaning', price: 55, duration: '3 hr' },
        { name: 'Move-out cleaning', price: 75, duration: '4 hr' }
      ],
      reviewList: [
        ['Rachel T.', 'Spotless kitchen and bathrooms. Sarah was on time and very easy to coordinate with.'],
        ['Mina P.', 'Booked a deep clean before guests arrived and the place looked excellent.']
      ]
    },
    {
      id: 'david-chen',
      name: 'David Chen',
      category: 'Tutoring',
      title: 'Math and science tutor',
      location: 'Toronto, ON',
      formats: ['Online', 'In person'],
      price: 45,
      rating: 4.8,
      reviews: 96,
      availability: 'Tomorrow',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
      bio: 'David helps middle school, high school, and first-year students build confidence in math, physics, and chemistry with practical lesson plans.',
      services: [
        { name: 'High school math tutoring', price: 45, duration: '1 hr' },
        { name: 'Exam prep session', price: 60, duration: '90 min' },
        { name: 'Weekly study plan', price: 50, duration: '1 hr' }
      ],
      reviewList: [
        ['Marcus B.', 'Clear explanations and patient coaching. My son finally feels ready for calculus.'],
        ['Priya S.', 'Great structure and useful homework between sessions.']
      ]
    },
    {
      id: 'maya-patel',
      name: 'Maya Patel',
      category: 'Photography',
      title: 'Portrait and event photographer',
      location: 'Brampton, ON',
      price: 90,
      rating: 5.0,
      reviews: 74,
      availability: 'This week',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      bio: 'Maya photographs families, small events, and professional portraits with fast delivery and a calm, organized shooting style.',
      services: [
        { name: 'Portrait session', price: 90, duration: '1 hr' },
        { name: 'Family photos', price: 125, duration: '90 min' },
        { name: 'Small event coverage', price: 160, duration: '2 hr' }
      ],
      reviewList: [
        ['Angela K.', 'Beautiful photos and relaxed direction. We loved the whole session.'],
        ['Noah R.', 'Professional, fast, and the gallery was easy to download.']
      ]
    },
    {
      id: 'omar-wilson',
      name: 'Omar Wilson',
      category: 'Lawn & Garden',
      title: 'Lawn care and garden cleanup',
      location: 'Etobicoke, ON',
      price: 40,
      rating: 4.7,
      reviews: 61,
      availability: 'Friday',
      image: 'https://images.unsplash.com/photo-1599685315640-0e7f3b5f3f1f?auto=format&fit=crop&w=900&q=80',
      bio: 'Omar offers mowing, seasonal yard cleanup, hedge trimming, and garden refreshes for townhomes and detached homes.',
      services: [
        { name: 'Lawn mowing', price: 40, duration: '1 hr' },
        { name: 'Garden cleanup', price: 65, duration: '2 hr' },
        { name: 'Hedge trimming', price: 55, duration: '90 min' }
      ],
      reviewList: [
        ['Lisa M.', 'Fast yard cleanup and very fair pricing.'],
        ['Trevor J.', 'Reliable weekly mowing with great communication.']
      ]
    },
    {
      id: 'ella-brooks',
      name: 'Ella Brooks',
      category: 'Pet Care',
      title: 'Dog walking and pet sitting',
      location: 'Toronto, ON',
      price: 28,
      rating: 4.9,
      reviews: 112,
      availability: 'Today',
      image: 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=900&q=80',
      bio: 'Ella provides dog walks, cat visits, and overnight pet sitting with photo updates and flexible neighbourhood routes.',
      services: [
        { name: 'Dog walk', price: 28, duration: '45 min' },
        { name: 'Cat visit', price: 25, duration: '30 min' },
        { name: 'Overnight pet sitting', price: 85, duration: 'Night' }
      ],
      reviewList: [
        ['Sofia V.', 'Reliable updates and our dog came home happy.'],
        ['Ben C.', 'Trusted Ella with our cats for a long weekend. Excellent care.']
      ]
    },
    {
      id: 'kevin-ng',
      name: 'Kevin Ng',
      category: 'Tech Help',
      title: 'Computer repair and setup',
      location: 'Mississauga, ON',
      price: 50,
      rating: 4.8,
      reviews: 88,
      availability: 'Tomorrow',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
      bio: 'Kevin fixes laptops, removes malware, sets up home Wi-Fi, and helps families get devices running smoothly again.',
      services: [
        { name: 'Laptop tune-up', price: 50, duration: '1 hr' },
        { name: 'Home Wi-Fi setup', price: 65, duration: '90 min' },
        { name: 'Virus removal', price: 70, duration: '90 min' }
      ],
      reviewList: [
        ['Grace H.', 'Solved our Wi-Fi dead zones and explained everything clearly.'],
        ['Tom W.', 'Laptop is much faster now. Quick and professional.']
      ]
    },
    {
      id: 'nia-cole',
      name: 'Nia Cole',
      category: 'Makeup',
      title: 'Makeup artist for events and photos',
      location: 'Toronto, ON',
      price: 70,
      rating: 4.9,
      reviews: 83,
      availability: 'This week',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
      bio: 'Nia creates soft glam, bridal looks, event makeup, and camera-ready makeup for photoshoots. She can travel locally or host appointments from her studio.',
      services: [
        { name: 'Soft glam makeup', price: 70, duration: '75 min' },
        { name: 'Bridal makeup trial', price: 95, duration: '90 min' },
        { name: 'Photoshoot makeup', price: 85, duration: '90 min' }
      ],
      reviewList: [
        ['Jasmine R.', 'My makeup lasted all night and photographed beautifully.'],
        ['Talia M.', 'Calm, clean, professional, and exactly the look I wanted.']
      ]
    },
    {
      id: 'amari-james',
      name: 'Amari James',
      category: 'Hair',
      title: 'Mobile hairstylist and braider',
      location: 'Brampton, ON',
      price: 65,
      rating: 4.8,
      reviews: 109,
      availability: 'Tomorrow',
      image: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
      bio: 'Amari offers blowouts, protective styles, trims, and event styling with a focus on healthy hair and clear appointment timing.',
      services: [
        { name: 'Blowout and style', price: 65, duration: '90 min' },
        { name: 'Braids consultation', price: 40, duration: '45 min' },
        { name: 'Event hairstyling', price: 95, duration: '2 hr' }
      ],
      reviewList: [
        ['Monique S.', 'Clean parts, neat style, and very gentle.'],
        ['Arielle P.', 'Booked for an event and got compliments all night.']
      ]
    },
    {
      id: 'lena-ross',
      name: 'Lena Ross',
      category: 'Nails',
      title: 'Gel nails and nail art',
      location: 'Mississauga, ON',
      price: 45,
      rating: 4.9,
      reviews: 71,
      availability: 'Today',
      image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
      bio: 'Lena provides gel manicures, structured overlays, simple nail art, and soak-offs from a clean home studio.',
      services: [
        { name: 'Gel manicure', price: 45, duration: '1 hr' },
        { name: 'Structured gel overlay', price: 65, duration: '90 min' },
        { name: 'Nail art add-on', price: 25, duration: '30 min' }
      ],
      reviewList: [
        ['Kim A.', 'Perfect shape and the polish lasted weeks.'],
        ['Danielle F.', 'Loved the detail on my nail art.']
      ]
    },
    {
      id: 'kiara-banks',
      name: 'Kiara Banks',
      category: 'Lash Tech',
      title: 'Lash extensions and fills',
      location: 'Mississauga, ON',
      price: 75,
      rating: 4.9,
      reviews: 68,
      availability: 'This week',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c0357?auto=format&fit=crop&w=900&q=80',
      bio: 'Kiara offers classic, hybrid, and volume lash sets with clean application, careful isolation, and aftercare guidance.',
      services: [
        { name: 'Classic lash set', price: 75, duration: '2 hr' },
        { name: 'Hybrid lash set', price: 95, duration: '2 hr' },
        { name: 'Lash fill', price: 55, duration: '75 min' }
      ],
      reviewList: [
        ['Brianna C.', 'My lashes looked full but still natural.'],
        ['Naomi W.', 'Clean setup and great retention after two weeks.']
      ]
    },
    {
      id: 'marcus-king',
      name: 'Marcus King',
      category: 'Barber',
      title: 'Cuts, fades, and beard grooming',
      location: 'Etobicoke, ON',
      price: 38,
      rating: 4.7,
      reviews: 64,
      availability: 'Friday',
      image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
      bio: 'Marcus handles sharp fades, classic cuts, lineups, and beard trims with mobile appointments available in the west end.',
      services: [
        { name: 'Fade haircut', price: 38, duration: '45 min' },
        { name: 'Beard trim', price: 22, duration: '25 min' },
        { name: 'Cut and beard combo', price: 55, duration: '1 hr' }
      ],
      reviewList: [
        ['Jay V.', 'Clean fade and on time.'],
        ['Owen D.', 'Great attention to detail on the beard lineup.']
      ]
    },
    {
      id: 'sofia-mendes',
      name: 'Sofia Mendes',
      category: 'Massage',
      title: 'Mobile relaxation massage',
      location: 'Toronto, ON',
      price: 80,
      rating: 4.9,
      reviews: 58,
      availability: 'This week',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
      bio: 'Sofia offers relaxation and wellness massage for stress relief and recovery. She brings a portable table for mobile bookings.',
      services: [
        { name: 'Relaxation massage', price: 80, duration: '1 hr' },
        { name: 'Deep tissue massage', price: 95, duration: '75 min' },
        { name: 'Post-workout recovery', price: 90, duration: '1 hr' }
      ],
      reviewList: [
        ['Rina K.', 'Professional setup and very relaxing session.'],
        ['Daniel C.', 'Helped a lot with shoulder tension.']
      ]
    },
    {
      id: 'travis-bell',
      name: 'Travis Bell',
      category: 'Personal Training',
      title: 'Strength and fitness coach',
      location: 'Mississauga, ON',
      formats: ['Online', 'In person'],
      price: 60,
      rating: 4.8,
      reviews: 52,
      availability: 'Tomorrow',
      image: 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=900&q=80',
      bio: 'Travis builds beginner-friendly strength plans, mobility routines, and accountability programs online or in person.',
      services: [
        { name: 'Personal training session', price: 60, duration: '1 hr' },
        { name: 'Fitness assessment', price: 45, duration: '45 min' },
        { name: 'Online coaching plan', price: 75, duration: 'Weekly' }
      ],
      reviewList: [
        ['Hannah L.', 'Clear plan and great form corrections.'],
        ['Samir N.', 'Helped me stay consistent without overdoing it.']
      ]
    },
    {
      id: 'andre-miles',
      name: 'Andre Miles',
      category: 'Handyman',
      title: 'Repairs, mounting, and assembly',
      location: 'Brampton, ON',
      price: 55,
      rating: 4.8,
      reviews: 91,
      availability: 'Today',
      image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80',
      bio: 'Andre helps with furniture assembly, wall mounting, minor repairs, caulking, and small household fixes.',
      services: [
        { name: 'Furniture assembly', price: 55, duration: '1 hr' },
        { name: 'TV wall mounting', price: 85, duration: '90 min' },
        { name: 'Minor home repairs', price: 60, duration: '1 hr' }
      ],
      reviewList: [
        ['Patricia G.', 'Mounted shelves perfectly and cleaned up after.'],
        ['Eli B.', 'Fast assembly and fair pricing.']
      ]
    },
    {
      id: 'chloe-adams',
      name: 'Chloe Adams',
      category: 'Moving Help',
      title: 'Packing and small move help',
      location: 'Toronto, ON',
      price: 50,
      rating: 4.7,
      reviews: 77,
      availability: 'This week',
      image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
      bio: 'Chloe helps with packing, condo moves, loading, unloading, and organizing small spaces after a move.',
      services: [
        { name: 'Packing help', price: 50, duration: '1 hr' },
        { name: 'Load and unload help', price: 60, duration: '1 hr' },
        { name: 'Move-in organizing', price: 55, duration: '1 hr' }
      ],
      reviewList: [
        ['Melissa T.', 'Made our condo move much less stressful.'],
        ['Ryan P.', 'Careful with boxes and very efficient.']
      ]
    }
  ];

  const categories = [
    'Cleaning',
    'Tutoring',
    'Lawn & Garden',
    'Pet Care',
    'Photography',
    'Tech Help',
    'Makeup',
    'Hair',
    'Nails',
    'Lash Tech',
    'Barber',
    'Massage',
    'Personal Training',
    'Handyman',
    'Moving Help',
    'Software Development',
    'Web Design',
    'App Development',
    'IT Support',
    'Graphic Design',
    'Electrician',
    'Plumbing',
    'Painting',
    'Appliance Repair',
    'Catering',
    'Bookkeeping',
    'Childcare',
    'Music Lessons'
  ];
  const times = ['9:00 AM', '11:00 AM', '2:00 PM', '4:00 PM', '6:00 PM'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const params = new URLSearchParams(location.search);
  const money = value => `$${Number(value).toFixed(0)}`;
  const today = () => new Date().toISOString().slice(0, 10);
  const db = window.LocalConnectDB;
  const providerById = id => providers.find(provider => provider.id === id) || providers[0];
  const normalizeRole = role => {
    const value = String(role || 'customer').toLowerCase();
    if (value.includes('admin')) return 'admin';
    if (value.includes('provider')) return 'provider';
    return 'customer';
  };
  const safeReturnTo = () => {
    const returnTo = params.get('returnTo');
    if (!returnTo) return 'dashboard.html';
    if (/^(index|services|provider|booking|dashboard)\.html(\?[-\w=&%.]+)?$/.test(returnTo)) return returnTo;
    return 'dashboard.html';
  };
  let activeChatBooking = null;
  let activeChatRole = 'customer';

  async function init() {
    setupMenu();
    setupThemeToggle();
    await loadPublicProviderProfiles();
    await refreshNavAuth();
    setupNotifications();
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    if (page === 'services') initServices();
    if (page === 'provider') initProvider();
    if (page === 'booking') initBooking();
    if (page === 'login') initLogin();
    if (page === 'dashboard') initDashboard();
    if (page === 'settings') initSettings();
    if (page === 'admin') initAdmin();
  }

  function setupMenu() {
    const toggle = $('[data-menu-toggle]');
    const panel = $('[data-nav-panel]');
    if (!toggle || !panel) return;
    const setOpen = open => {
      panel.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => setOpen(!panel.classList.contains('open')));
    panel.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('click', event => {
      if (!panel.classList.contains('open')) return;
      if (panel.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  function setupThemeToggle() {
    $$('[data-theme-toggle]').forEach(button => {
      button.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('lc_theme', next); } catch (e) { /* storage unavailable */ }
      });
    });
  }

  async function refreshNavAuth() {
    const panel = $('[data-nav-panel]');
    if (!panel) return;
    const user = await db.getUser();
    const authLinks = panel.querySelectorAll('a[href^="login.html"]');
    authLinks.forEach(link => link.remove());
    panel.querySelectorAll('[data-nav-signout]').forEach(button => button.remove());
    const existingDashboard = panel.querySelector('a[href="dashboard.html"]');
    const existingAdmin = panel.querySelector('a[href="admin.html"]');
    const existingSettings = panel.querySelector('a[href="settings.html"]');
    const notifWrap = $('[data-notif-wrap]', panel);
    if (user.id) {
      if (!existingDashboard) {
        panel.insertAdjacentHTML('beforeend', '<a href="dashboard.html">Dashboard</a>');
      }
      if (normalizeRole(user.role) === 'provider' && !existingSettings) {
        panel.insertAdjacentHTML('beforeend', '<a href="settings.html">Settings</a>');
      }
      if (normalizeRole(user.role) !== 'provider') existingSettings?.remove();
      if (user.role === 'admin' && !existingAdmin) {
        panel.insertAdjacentHTML('beforeend', '<a href="admin.html">Admin</a>');
      }
      if (user.role !== 'admin') existingAdmin?.remove();
      if (!panel.querySelector('[data-signout]')) {
        panel.insertAdjacentHTML('beforeend', '<button class="btn ghost" type="button" data-nav-signout>Sign out</button>');
        panel.querySelector('[data-nav-signout]').addEventListener('click', async () => {
          await db.signOut();
          location.href = 'login.html?force=1';
        });
      }
      if (notifWrap) notifWrap.hidden = false;
    } else {
      if (document.body.dataset.page !== 'dashboard') existingDashboard?.remove();
      existingAdmin?.remove();
      existingSettings?.remove();
      panel.insertAdjacentHTML('beforeend', '<a class="btn ghost" href="login.html">Log in</a><a class="btn primary" href="login.html?mode=register">Sign up</a>');
      if (notifWrap) notifWrap.hidden = true;
    }
  }

  let notifPollTimer = null;

  function setupNotifications() {
    const wrap = $('[data-notif-wrap]');
    if (!wrap) return;
    const toggle = $('[data-notif-toggle]', wrap);
    const dropdown = $('[data-notif-dropdown]', wrap);
    const markAllButton = $('[data-notif-mark-all]', wrap);
    const setOpen = open => {
      dropdown.classList.toggle('hidden', !open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) renderNotifications();
    };
    toggle.addEventListener('click', () => setOpen(dropdown.classList.contains('hidden')));
    document.addEventListener('click', event => {
      if (dropdown.classList.contains('hidden')) return;
      if (wrap.contains(event.target)) return;
      setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') setOpen(false);
    });
    markAllButton.addEventListener('click', async () => {
      await db.markAllNotificationsRead();
      await renderNotifications();
    });
    renderNotifications();
    if (notifPollTimer) clearInterval(notifPollTimer);
    notifPollTimer = setInterval(() => {
      if (!wrap.hidden) renderNotifications();
    }, 30000);
  }

  async function renderNotifications() {
    const wrap = $('[data-notif-wrap]');
    if (!wrap || wrap.hidden) return;
    let notifications = [];
    try {
      notifications = await db.listNotifications();
    } catch (error) {
      console.warn('Could not load notifications:', error.message);
      return;
    }
    const unread = notifications.filter(item => !item.read).length;
    const badge = $('[data-notif-badge]', wrap);
    badge.textContent = unread > 9 ? '9+' : String(unread);
    badge.hidden = unread === 0;
    const list = $('[data-notif-list]', wrap);
    list.innerHTML = notifications.length ? notifications.map(item => `
      <button class="notif-row${item.read ? '' : ' unread'}" type="button" data-notif-id="${item.id}">
        <strong>${escapeHtml(item.title)}</strong>
        <span>${escapeHtml(item.body)}</span>
        <time>${formatMessageTime(item.createdAt)}</time>
      </button>
    `).join('') : '<div class="notif-empty">No notifications yet.</div>';
    $$('[data-notif-id]', list).forEach(button => {
      button.addEventListener('click', async () => {
        const notification = notifications.find(item => String(item.id) === button.dataset.notifId);
        if (!notification) return;
        if (!notification.read) await db.markNotificationRead(notification.id);
        await renderNotifications();
        $('[data-notif-dropdown]', wrap)?.classList.add('hidden');
        $('[data-notif-toggle]', wrap)?.setAttribute('aria-expanded', 'false');
        if (!notification.bookingId) return;
        if (document.body.dataset.page === 'dashboard') {
          openBookingFromNotification(notification.bookingId);
        } else {
          location.href = `dashboard.html?bookingId=${encodeURIComponent(notification.bookingId)}`;
        }
      });
    });
  }

  async function openBookingFromNotification(bookingId) {
    const user = await db.getUser();
    const role = normalizeRole(user.role);
    const bookings = role === 'provider' ? await db.listProviderBookings() : await db.listBookings();
    const booking = bookings.find(item => String(item.id) === String(bookingId));
    if (booking) openChat(booking, role === 'provider' ? 'provider' : 'customer');
  }

  async function loadPublicProviderProfiles() {
    try {
      const publicProfiles = await db.listPublicProviderProfiles();
      publicProfiles.map(profileToProvider).forEach(provider => {
        const index = providers.findIndex(item => item.id === provider.id);
        if (index >= 0) providers[index] = provider;
        else providers.unshift(provider);
      });
    } catch (error) {
      console.warn('Could not load public provider profiles:', error.message);
    }
  }

  function profileToProvider(profile) {
    const serviceNames = (profile.services || `${profile.category} service`)
      .split(/\n|,/)
      .map(item => item.trim())
      .filter(Boolean);
    const serviceMode = profile.serviceMode || 'In person';
    return {
      id: `provider-${profile.userId || profile.businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      userId: profile.userId,
      name: profile.businessName,
      category: profile.category,
      title: serviceNames[0] || `${profile.category} provider`,
      location: profile.location,
      formats: serviceMode === 'Online or in person' ? ['Online', 'In person'] : [serviceMode],
      price: Number(profile.hourlyRate || 0),
      rating: 5.0,
      reviews: 0,
      availability: 'Available',
      availabilityDays: splitList(profile.availabilityDays, days),
      availabilityTimes: splitList(profile.availabilityTimes, times),
      blockedDates: splitList(profile.blockedDates, []),
      image: categoryImage(profile.category),
      bio: profile.bio || `${profile.businessName} offers ${profile.category.toLowerCase()} services in ${profile.location}.`,
      services: serviceNames.map(name => ({
        name,
        price: Number(profile.hourlyRate || 0),
        duration: '1 hr'
      })),
      reviewList: [
        ['LocalConnect', 'This provider profile was published by a registered service provider.']
      ]
    };
  }

  function categoryImage(category) {
    const images = {
      Cleaning: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
      Tutoring: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
      'Lawn & Garden': 'https://images.unsplash.com/photo-1599685315640-0e7f3b5f3f1f?auto=format&fit=crop&w=900&q=80',
      'Pet Care': 'https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=900&q=80',
      Photography: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
      'Tech Help': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
      Makeup: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
      Hair: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80',
      Nails: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80',
      'Lash Tech': 'https://images.unsplash.com/photo-1560066984-138dadb4c0357?auto=format&fit=crop&w=900&q=80',
      Barber: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80',
      Massage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
      'Personal Training': 'https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=900&q=80',
      Handyman: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80',
      'Moving Help': 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=900&q=80',
      'Software Development': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
      'Web Design': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
      'App Development': 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
      'IT Support': 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
      'Graphic Design': 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
      Electrician: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80',
      Plumbing: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=900&q=80',
      Painting: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80',
      'Appliance Repair': 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=900&q=80',
      Catering: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80',
      Bookkeeping: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
      Childcare: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?auto=format&fit=crop&w=900&q=80',
      'Music Lessons': 'https://images.unsplash.com/photo-1552422535-c45813c61732?auto=format&fit=crop&w=900&q=80'
    };
    return images[category] || images.Cleaning;
  }

  function card(provider) {
    return `
      <a class="provider-card" href="provider.html?id=${provider.id}" data-provider-id="${provider.id}">
        <img src="${provider.image}" alt="${provider.title}">
        <div class="provider-body">
          <p class="eyebrow">${provider.category}</p>
          <h3>${provider.name}</h3>
          <p>${provider.title} in ${provider.location}</p>
          ${provider.formats ? `<p class="format-note">${provider.formats.join(' or ')}</p>` : ''}
          <div class="provider-footer">
            <span class="rating">${provider.rating.toFixed(1)} rating</span>
            <span class="price">from ${money(provider.price)}/hr</span>
          </div>
        </div>
      </a>
    `;
  }

  function initHome() {
    $('[data-home-search]').addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      location.href = `services.html?q=${encodeURIComponent(data.get('q'))}&location=${encodeURIComponent(data.get('location'))}`;
    });
    $('[data-category-grid]').innerHTML = categories.map(category => {
      const count = providers.filter(provider => provider.category === category).length;
      return `<a class="category-card" href="services.html?category=${encodeURIComponent(category)}"><strong>${category}</strong><span>${count} provider${count === 1 ? '' : 's'} available</span></a>`;
    }).join('');
    $('[data-featured-providers]').innerHTML = providers.slice(0, 3).map(card).join('');
    const openings = providers.map(provider => `${provider.name}: ${provider.availability}`).join(' | ');
    $('[data-next-opening]').textContent = openings.split(' | ')[0];
  }

  function initServices() {
    const state = {
      q: params.get('q') || '',
      location: params.get('location') || '',
      category: params.get('category') || '',
      minPrice: Number(params.get('minPrice')) || 0,
      maxPrice: Number(params.get('maxPrice')) || 120,
      rating: Number(params.get('rating')) || 0,
      date: params.get('date') || '',
      sort: params.get('sort') || 'recommended'
    };
    const search = $('[data-service-search]');
    search.q.value = state.q;
    search.location.value = state.location;
    const categorySelect = $('[data-filter-category]');
    categorySelect.innerHTML += categories.map(category => `<option>${category}</option>`).join('');
    categorySelect.value = state.category;
    $('[data-filter-min-price]').value = state.minPrice;
    $('[data-filter-max-price]').value = state.maxPrice;
    $('[data-filter-rating]').value = state.rating;
    $('[data-filter-date]').min = today();
    $('[data-filter-date]').value = state.date;
    $('[data-sort]').value = state.sort;
    updateRatingLabel(state.rating);
    renderPills(state);
    syncFiltersToUrl(state);

    const rerender = () => { renderResults(state); syncFiltersToUrl(state); };
    const debouncedRerender = debounce(rerender, 250);

    search.addEventListener('submit', event => {
      event.preventDefault();
      state.q = search.q.value.trim();
      state.location = search.location.value;
      rerender();
    });
    $('[data-filter-min-price]').addEventListener('input', event => {
      state.minPrice = Number(event.target.value) || 0;
      debouncedRerender();
    });
    $('[data-filter-max-price]').addEventListener('input', event => {
      state.maxPrice = Number(event.target.value) || 0;
      debouncedRerender();
    });
    $('[data-filter-rating]').addEventListener('input', event => {
      state.rating = Number(event.target.value);
      updateRatingLabel(state.rating);
      debouncedRerender();
    });
    $('[data-filter-date]').addEventListener('change', event => {
      state.date = event.target.value;
      rerender();
    });
    $('[data-sort]').addEventListener('change', event => {
      state.sort = event.target.value;
      rerender();
    });
    categorySelect.addEventListener('change', event => {
      state.category = event.target.value;
      renderPills(state);
      rerender();
    });
    $('[data-clear-filters]').addEventListener('click', () => {
      Object.assign(state, { q: '', location: '', category: '', minPrice: 0, maxPrice: 120, rating: 0, date: '', sort: 'recommended' });
      search.q.value = '';
      search.location.value = '';
      categorySelect.value = '';
      $('[data-filter-min-price]').value = 0;
      $('[data-filter-max-price]').value = 120;
      $('[data-filter-rating]').value = 0;
      $('[data-filter-date]').value = '';
      $('[data-sort]').value = 'recommended';
      updateRatingLabel(0);
      renderPills(state);
      rerender();
    });
    setupFiltersDrawer();
    renderResults(state);
  }

  function debounce(fn, wait) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  function updateRatingLabel(rating) {
    const label = $('[data-rating-label]');
    if (label) label.textContent = rating > 0 ? `${Number(rating).toFixed(1)}+` : 'Any';
  }

  function syncFiltersToUrl(state) {
    const query = new URLSearchParams();
    if (state.q) query.set('q', state.q);
    if (state.location) query.set('location', state.location);
    if (state.category) query.set('category', state.category);
    if (state.minPrice) query.set('minPrice', state.minPrice);
    if (state.maxPrice && state.maxPrice !== 120) query.set('maxPrice', state.maxPrice);
    if (state.rating) query.set('rating', state.rating);
    if (state.date) query.set('date', state.date);
    if (state.sort && state.sort !== 'recommended') query.set('sort', state.sort);
    const queryString = query.toString();
    history.replaceState(null, '', queryString ? `${location.pathname}?${queryString}` : location.pathname);
  }

  function setupFiltersDrawer() {
    const filters = $('[data-filters]');
    const toggle = $('[data-filters-toggle]');
    const close = $('[data-filters-close]');
    const backdrop = $('[data-filters-backdrop]');
    if (!filters || !toggle) return;
    const setOpen = open => {
      filters.classList.toggle('open', open);
      backdrop?.classList.toggle('open', open);
    };
    toggle.addEventListener('click', () => setOpen(true));
    close?.addEventListener('click', () => setOpen(false));
    backdrop?.addEventListener('click', () => setOpen(false));
  }

  function renderPills(state) {
    $('[data-category-pills]').innerHTML = [''].concat(categories).map(category => {
      const label = category || 'All';
      return `<button type="button" class="${state.category === category ? 'active' : ''}" data-pill="${category}">${label}</button>`;
    }).join('');
    $$('[data-pill]').forEach(button => button.addEventListener('click', () => {
      state.category = button.dataset.pill;
      $('[data-filter-category]').value = state.category;
      renderPills(state);
      renderResults(state);
      syncFiltersToUrl(state);
    }));
  }

  function renderResults(state) {
    let results = providers.filter(provider => {
      const q = `${provider.name} ${provider.category} ${provider.title} ${provider.location}`.toLowerCase();
      return (!state.q || q.includes(state.q.toLowerCase()))
        && (!state.location || provider.location === state.location)
        && (!state.category || provider.category === state.category)
        && provider.price >= (state.minPrice || 0)
        && provider.price <= (state.maxPrice || Infinity)
        && provider.rating >= state.rating
        && (!state.date || isProviderAvailableOnDate(provider, state.date));
    });
    if (state.sort === 'rating') results.sort((a, b) => b.rating - a.rating);
    if (state.sort === 'price-low') results.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-high') results.sort((a, b) => b.price - a.price);
    $('[data-result-count]').textContent = results.length;
    const summaryParts = [state.q, state.category, state.location, state.date ? `available ${state.date}` : ''].filter(Boolean);
    $('[data-active-summary]').textContent = summaryParts.length
      ? `Filtered by ${summaryParts.join(', ')}.`
      : 'Showing trusted providers near you.';
    $('[data-results]').innerHTML = results.length ? results.map(card).join('') : '<div class="empty">No providers match those filters. Try clearing one filter.</div>';
  }

  function initProvider() {
    const provider = providerById(params.get('id') || localStorage.getItem('lc_selected_provider'));
    localStorage.setItem('lc_selected_provider', provider.id);
    $('[data-provider-image]').src = provider.image;
    $('[data-provider-image]').alt = provider.title;
    $('[data-provider-category]').textContent = provider.category;
    $('[data-provider-name]').textContent = provider.name;
    $('[data-provider-meta]').textContent = `${provider.location} | ${provider.rating.toFixed(1)} rating | ${provider.reviews} reviews`;
    $('[data-provider-format]').textContent = provider.formats ? `${provider.formats.join(' or ')} sessions available` : 'On-site service';
    $('[data-provider-bio]').textContent = provider.bio;
    $('[data-provider-services]').innerHTML = provider.services.map(service => `
      <div class="service-row" data-service="${service.name}">
        <div><strong>${service.name}</strong><p class="fine-print">${service.duration}</p></div>
        <strong class="price">${money(service.price)}/hr</strong>
      </div>
    `).join('');
    $('[data-review-summary]').textContent = `${provider.rating.toFixed(1)} average from ${provider.reviews} completed bookings.`;
    $('[data-review-list]').innerHTML = provider.reviewList.map(([name, text]) => `<div class="review-row"><strong>${name}</strong><span class="rating">${provider.rating.toFixed(1)} rating</span><p>${text}</p></div>`).join('');
    const serviceSelect = $('[data-widget-service]');
    serviceSelect.innerHTML = provider.services.map(service => `<option>${service.name}</option>`).join('');
    $('[data-widget-format-field]').classList.toggle('hidden', provider.category !== 'Tutoring');
    $('[data-widget-date]').min = today();
    $('[data-widget-date]').value = nextAvailableDate(provider);
    populateTimeOptions($('[data-widget-time]'), provider, localStorage.getItem('lc_selected_time'));
    const renderWidgetCalendar = () => renderAvailabilityCalendar($('[data-widget-calendar]'), provider, $('[data-widget-date]').value, date => {
      $('[data-widget-date]').value = date;
      populateTimeOptions($('[data-widget-time]'), provider, $('[data-widget-time]').value);
      renderWidgetCalendar();
    });
    renderWidgetCalendar();
    updateWidgetPrice(provider);
    serviceSelect.addEventListener('change', () => updateWidgetPrice(provider));
    $('[data-widget-date]').addEventListener('change', () => {
      populateTimeOptions($('[data-widget-time]'), provider, $('[data-widget-time]').value);
      delete $('[data-widget-calendar]').dataset.calendarMonth;
      renderWidgetCalendar();
    });
    $$('[data-service]').forEach(row => row.addEventListener('click', () => {
      serviceSelect.value = row.dataset.service;
      updateWidgetPrice(provider);
      continueToBooking(provider);
    }));
    $('[data-provider-book]').addEventListener('click', () => continueToBooking(provider));
    const saveButton = $('[data-save-provider]');
    const refreshSaveButtonState = async () => {
      try {
        const saved = await db.listSavedProviders();
        const isSaved = saved.some(item => item.providerId === provider.id);
        saveButton.textContent = isSaved ? 'Remove from saved' : 'Save provider';
        saveButton.classList.toggle('saved', isSaved);
      } catch (error) {
        console.warn('Could not load saved providers:', error.message);
      }
    };
    refreshSaveButtonState();
    saveButton.addEventListener('click', async () => {
      try {
        const saved = await db.listSavedProviders();
        const isSaved = saved.some(item => item.providerId === provider.id);
        if (isSaved) {
          await db.removeSavedProvider(provider.id);
          showToast(`${provider.name} removed from saved providers.`, {
            type: 'info',
            actionLabel: 'Undo',
            onAction: async () => { await db.saveProvider(provider.id); refreshSaveButtonState(); }
          });
        } else {
          await db.saveProvider(provider.id);
          showToast(`${provider.name} saved to your dashboard.`, { type: 'success' });
        }
        refreshSaveButtonState();
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
  }

  function updateWidgetPrice(provider) {
    const service = provider.services.find(item => item.name === $('[data-widget-service]').value) || provider.services[0];
    $('[data-widget-price]').textContent = `${money(service.price)}/hr`;
  }

  function splitList(value, fallback = []) {
    const items = Array.isArray(value) ? value : String(value || '').split(',');
    const cleaned = items.map(item => String(item).trim()).filter(Boolean);
    return cleaned.length ? cleaned : fallback;
  }

  function setCheckedValues(form, name, values) {
    const selected = new Set(values);
    $$(`input[name="${name}"]`, form).forEach(input => {
      input.checked = selected.has(input.value);
    });
  }

  function providerAvailableDays(provider) {
    return splitList(provider.availabilityDays, days);
  }

  function providerAvailableTimes(provider) {
    return splitList(provider.availabilityTimes, times);
  }

  function providerBlockedDates(provider) {
    return splitList(provider.blockedDates, []);
  }

  function dayForDate(dateValue) {
    const date = new Date(`${dateValue}T12:00:00`);
    return days[date.getDay()];
  }

  function isProviderAvailableOnDate(provider, dateValue) {
    if (!dateValue) return false;
    return providerAvailableDays(provider).includes(dayForDate(dateValue))
      && !providerBlockedDates(provider).includes(dateValue);
  }

  function isProviderAvailableAt(provider, dateValue, timeValue) {
    return isProviderAvailableOnDate(provider, dateValue) && providerAvailableTimes(provider).includes(timeValue);
  }

  function nextAvailableDate(provider) {
    const start = new Date(`${today()}T12:00:00`);
    for (let offset = 0; offset < 30; offset += 1) {
      const date = new Date(start);
      date.setDate(start.getDate() + offset);
      const value = date.toISOString().slice(0, 10);
      if (isProviderAvailableOnDate(provider, value)) return value;
    }
    return today();
  }

  function populateTimeOptions(select, provider, preferredTime = '') {
    const availableTimes = providerAvailableTimes(provider);
    const dateInput = select.closest('form, aside')?.querySelector('input[type="date"]');
    const dateValue = dateInput?.value || today();
    const isAvailableDay = isProviderAvailableOnDate(provider, dateValue);
    select.innerHTML = isAvailableDay
      ? availableTimes.map(time => `<option>${escapeHtml(time)}</option>`).join('')
      : '<option value="">No times available</option>';
    select.disabled = !isAvailableDay;
    if (isAvailableDay && preferredTime && availableTimes.includes(preferredTime)) select.value = preferredTime;
  }

  function renderAvailabilityCalendar(container, provider, selectedDate, onSelect) {
    if (!container) return;
    const selected = new Date(`${selectedDate || nextAvailableDate(provider)}T12:00:00`);
    const monthValue = container.dataset.calendarMonth || selected.toISOString().slice(0, 7);
    const [year, month] = monthValue.split('-').map(Number);
    const first = new Date(year, month - 1, 1, 12);
    const last = new Date(year, month, 0, 12);
    const todayValue = today();
    const blanks = Array.from({ length: first.getDay() }, () => '<span class="calendar-empty"></span>').join('');
    const cells = Array.from({ length: last.getDate() }, (_, index) => {
      const date = new Date(year, month - 1, index + 1, 12);
      const value = date.toISOString().slice(0, 10);
      const available = isProviderAvailableOnDate(provider, value) && value >= todayValue;
      const selectedClass = value === selectedDate ? ' selected' : '';
      const availableClass = available ? ' available' : ' unavailable';
      const disabled = available ? '' : 'disabled';
      return `<button type="button" class="${availableClass}${selectedClass}" data-calendar-date="${value}" ${disabled}>${date.getDate()}</button>`;
    }).join('');
    container.dataset.calendarMonth = monthValue;
    container.innerHTML = `
      <div class="calendar-head">
        <button type="button" data-calendar-prev aria-label="Previous month">&lsaquo;</button>
        <strong>${first.toLocaleString([], { month: 'long', year: 'numeric' })}</strong>
        <button type="button" data-calendar-next aria-label="Next month">&rsaquo;</button>
      </div>
      <div class="calendar-weekdays">${days.map(day => `<span>${day}</span>`).join('')}</div>
      <div class="calendar-grid">${blanks}${cells}</div>
    `;
    $('[data-calendar-prev]', container).addEventListener('click', () => {
      const previous = new Date(year, month - 2, 1, 12);
      container.dataset.calendarMonth = previous.toISOString().slice(0, 7);
      renderAvailabilityCalendar(container, provider, selectedDate, onSelect);
    });
    $('[data-calendar-next]', container).addEventListener('click', () => {
      const next = new Date(year, month, 1, 12);
      container.dataset.calendarMonth = next.toISOString().slice(0, 7);
      renderAvailabilityCalendar(container, provider, selectedDate, onSelect);
    });
    $$('[data-calendar-date]', container).forEach(button => {
      button.addEventListener('click', () => {
        if (onSelect) onSelect(button.dataset.calendarDate);
      });
    });
  }

  function renderProviderBlockCalendar(form, profile) {
    const container = $('[data-provider-block-calendar]', form);
    const input = form.blockedDates;
    if (!container) return;
    const blocked = new Set(splitList(input.value || profile.blockedDates, []));
    const monthValue = container.dataset.calendarMonth || today().slice(0, 7);
    const [year, month] = monthValue.split('-').map(Number);
    const first = new Date(year, month - 1, 1, 12);
    const last = new Date(year, month, 0, 12);
    const todayValue = today();
    const blanks = Array.from({ length: first.getDay() }, () => '<span class="calendar-empty"></span>').join('');
    const baseProvider = {
      ...profile,
      blockedDates: ''
    };
    const cells = Array.from({ length: last.getDate() }, (_, index) => {
      const date = new Date(year, month - 1, index + 1, 12);
      const value = date.toISOString().slice(0, 10);
      const regularDay = isProviderAvailableOnDate(baseProvider, value) && value >= todayValue;
      const isBlocked = blocked.has(value);
      const className = isBlocked ? 'blocked' : regularDay ? 'available' : 'unavailable';
      const disabled = regularDay || isBlocked ? '' : 'disabled';
      return `<button type="button" class="${className}" data-block-date="${value}" ${disabled}>${date.getDate()}</button>`;
    }).join('');
    container.dataset.calendarMonth = monthValue;
    container.innerHTML = `
      <div class="calendar-head">
        <button type="button" data-block-prev aria-label="Previous month">&lsaquo;</button>
        <strong>${first.toLocaleString([], { month: 'long', year: 'numeric' })}</strong>
        <button type="button" data-block-next aria-label="Next month">&rsaquo;</button>
      </div>
      <div class="calendar-weekdays">${days.map(day => `<span>${day}</span>`).join('')}</div>
      <div class="calendar-grid">${blanks}${cells}</div>
    `;
    $('[data-block-prev]', container).addEventListener('click', () => {
      const previous = new Date(year, month - 2, 1, 12);
      container.dataset.calendarMonth = previous.toISOString().slice(0, 7);
      renderProviderBlockCalendar(form, profile);
    });
    $('[data-block-next]', container).addEventListener('click', () => {
      const next = new Date(year, month, 1, 12);
      container.dataset.calendarMonth = next.toISOString().slice(0, 7);
      renderProviderBlockCalendar(form, profile);
    });
    $$('[data-block-date]', container).forEach(button => {
      button.addEventListener('click', () => {
        const value = button.dataset.blockDate;
        if (blocked.has(value)) blocked.delete(value);
        else blocked.add(value);
        input.value = [...blocked].sort().join(',');
        profile.blockedDates = input.value;
        renderProviderBlockCalendar(form, profile);
      });
    });
  }

  function availabilityLabel(provider) {
    const blocked = providerBlockedDates(provider);
    return `${providerAvailableDays(provider).join(', ')} at ${providerAvailableTimes(provider).join(', ')}${blocked.length ? `; ${blocked.length} date${blocked.length === 1 ? '' : 's'} blocked` : ''}`;
  }

  function continueToBooking(provider) {
    const serviceName = $('[data-widget-service]').value;
    const date = $('[data-widget-date]').value;
    const time = $('[data-widget-time]').value;
    if (!isProviderAvailableAt(provider, date, time)) {
      showToast(`${provider.name} is not available at that date and time.`, { type: 'error' });
      return;
    }
    localStorage.setItem('lc_selected_provider', provider.id);
    localStorage.setItem('lc_selected_service', serviceName);
    localStorage.setItem('lc_selected_date', date);
    localStorage.setItem('lc_selected_time', time);
    if (provider.category === 'Tutoring') localStorage.setItem('lc_selected_format', $('[data-widget-format]').value);
    location.href = 'booking.html';
  }

  function initBooking() {
    const providerSelect = $('[data-booking-provider]');
    const serviceSelect = $('[data-booking-service]');
    const form = $('[data-booking-form]');
    const authNote = $('[data-booking-auth-note]');
    providerSelect.innerHTML = providers.map(provider => `
      <option value="${escapeHtml(provider.id)}">${escapeHtml(provider.name)}${provider.userId ? '' : ' (sample)'}</option>
    `).join('');
    providerSelect.value = localStorage.getItem('lc_selected_provider') || providers[0].id;
    form.date.min = today();
    form.date.value = localStorage.getItem('lc_selected_date') || nextAvailableDate(providerById(providerSelect.value));
    form.sessionFormat.value = localStorage.getItem('lc_selected_format') || 'Online';
    restorePendingBookingForm(form);
    db.getUser().then(user => {
      form.customerName.value = user.name === 'Guest' ? '' : user.name || '';
      form.email.value = user.email || '';
      if (authNote) {
        authNote.textContent = user.id
          ? `Signed in as ${user.email || user.name}. This request will be saved to your account.`
          : 'Sign in before confirming so the provider can receive and reply to your request.';
      }
    });
    providerSelect.addEventListener('change', () => populateBookingServices(true));
    serviceSelect.addEventListener('change', renderBookingSummary);
    form.date.addEventListener('change', () => {
      populateBookingTimes(form.time.value);
      delete $('[data-booking-calendar]').dataset.calendarMonth;
      renderBookingCalendar();
      renderBookingSummary();
    });
    form.time.addEventListener('change', renderBookingSummary);
    form.sessionFormat.addEventListener('change', renderBookingSummary);
    form.paymentMethod.addEventListener('change', renderBookingSummary);
    populateBookingServices();
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const provider = providerById(data.providerId);
      const service = provider.services.find(item => item.name === data.serviceName);
      const user = await db.getUser();
      if (!user.id) {
        savePendingBookingForm(data);
        showToast('Please sign in first. We will bring you back to this booking.');
        setTimeout(() => {
          location.href = `login.html?returnTo=${encodeURIComponent('booking.html')}`;
        }, 800);
        return;
      }
      if (normalizeRole(user.role) !== 'customer') {
        showToast(`Please use a customer account to book services. Current role: ${user.role || 'unknown'}.`);
        return;
      }
      if (db.isSupabaseEnabled && !provider.userId) {
        showToast('This sample provider cannot receive real requests. Choose a verified public provider account.');
        return;
      }
      if (!isProviderAvailableAt(provider, data.date, data.time)) {
        showToast(`${provider.name} is not available at that date and time.`);
        return;
      }
      const booking = {
        id: `BK-${Date.now()}`,
        providerId: provider.id,
        providerName: provider.name,
        serviceName: service.name,
        price: service.price,
        date: data.date,
        time: data.time,
        sessionFormat: provider.category === 'Tutoring' ? data.sessionFormat : '',
        customerName: data.customerName,
        email: data.email,
        address: data.address,
        notes: data.notes,
        status: 'Request sent',
        paymentMethod: data.paymentMethod,
        paymentStatus: 'Unpaid'
      };
      try {
        await db.createBooking(booking);
        localStorage.removeItem('lc_pending_booking_form');
        showToast('Booking request sent. Opening your dashboard...');
        setTimeout(() => location.href = 'dashboard.html', 800);
      } catch (error) {
        showToast(error.message);
      }
    });
  }

  function populateBookingServices(resetDate = false) {
    const provider = providerById($('[data-booking-provider]').value);
    $('[data-booking-service]').innerHTML = provider.services.map(service => `<option>${escapeHtml(service.name)}</option>`).join('');
    const selected = localStorage.getItem('lc_selected_service');
    if (selected && provider.services.some(service => service.name === selected)) $('[data-booking-service]').value = selected;
    if (resetDate || !isProviderAvailableOnDate(provider, $('[data-booking-form]').date.value)) {
      $('[data-booking-form]').date.value = nextAvailableDate(provider);
      delete $('[data-booking-calendar]').dataset.calendarMonth;
    }
    populateBookingTimes($('[data-booking-form]').time.value || localStorage.getItem('lc_selected_time'));
    renderBookingCalendar();
    toggleFormatField();
    renderBookingSummary();
  }

  function populateBookingTimes(preferredTime = '') {
    const form = $('[data-booking-form]');
    const provider = providerById(form.providerId.value);
    populateTimeOptions(form.time, provider, preferredTime);
  }

  function renderBookingCalendar() {
    const form = $('[data-booking-form]');
    const provider = providerById(form.providerId.value);
    renderAvailabilityCalendar($('[data-booking-calendar]'), provider, form.date.value, date => {
      form.date.value = date;
      populateBookingTimes(form.time.value);
      renderBookingCalendar();
      renderBookingSummary();
    });
  }

  function savePendingBookingForm(data) {
    localStorage.setItem('lc_pending_booking_form', JSON.stringify(data));
    localStorage.setItem('lc_selected_provider', data.providerId);
    localStorage.setItem('lc_selected_service', data.serviceName);
    localStorage.setItem('lc_selected_date', data.date);
    localStorage.setItem('lc_selected_time', data.time);
    localStorage.setItem('lc_selected_format', data.sessionFormat || 'Online');
  }

  function restorePendingBookingForm(form) {
    const saved = JSON.parse(localStorage.getItem('lc_pending_booking_form') || 'null');
    if (!saved) return;
    if (saved.providerId) form.providerId.value = saved.providerId;
    if (saved.date) form.date.value = saved.date;
    if (saved.time) form.time.value = saved.time;
    if (saved.sessionFormat) form.sessionFormat.value = saved.sessionFormat;
    if (saved.customerName) form.customerName.value = saved.customerName;
    if (saved.email) form.email.value = saved.email;
    if (saved.address) form.address.value = saved.address;
    if (saved.notes) form.notes.value = saved.notes;
    if (saved.paymentMethod) form.paymentMethod.value = saved.paymentMethod;
  }

  function renderBookingSummary() {
    const form = $('[data-booking-form]');
    const provider = providerById(form.providerId.value);
    const service = provider.services.find(item => item.name === form.serviceName.value) || provider.services[0];
    toggleFormatField();
    $('[data-summary-title]').textContent = service.name;
    $('[data-summary-details]').innerHTML = `
      <div class="summary-row"><span>Provider</span><strong>${escapeHtml(provider.name)}</strong></div>
      ${provider.category === 'Tutoring' ? `<div class="summary-row"><span>Format</span><strong>${escapeHtml(form.sessionFormat.value)}</strong></div>` : ''}
      <div class="summary-row"><span>When</span><strong>${form.date.value || 'Pick a date'} at ${form.time.value}</strong></div>
      <div class="summary-row"><span>Availability</span><strong>${availabilityLabel(provider)}</strong></div>
      <div class="summary-row"><span>Payment</span><strong>${escapeHtml(form.paymentMethod?.value || 'Pay after service')}</strong></div>
      <div class="summary-row"><span>Duration</span><strong>${escapeHtml(service.duration)}</strong></div>
      <div class="summary-row"><span>Estimated rate</span><strong>${money(service.price)}/hr</strong></div>
    `;
  }

  function toggleFormatField() {
    const form = $('[data-booking-form]');
    const row = $('[data-format-field]');
    if (!form || !row) return;
    const provider = providerById(form.providerId.value);
    row.classList.toggle('hidden', provider.category !== 'Tutoring');
  }

  function initLogin() {
    const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));
    const isRecovery = params.get('type') === 'recovery'
      || params.get('mode') === 'reset-password'
      || hashParams.get('type') === 'recovery'
      || hashParams.has('access_token');
    const mode = isRecovery ? 'update-password' : params.get('mode') === 'register' ? 'register' : 'login';
    const returnTo = safeReturnTo();
    switchAuth(mode);
    db.getUser().then(user => {
      if (user.id && !params.has('force') && !isRecovery) location.href = returnTo;
    });
    $$('[data-auth-tab]').forEach(button => button.addEventListener('click', () => switchAuth(button.dataset.authTab)));
    $('[data-login-form]').addEventListener('submit', async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      try {
        await db.signIn(data.email, data.password);
        location.href = returnTo;
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-reset-form]').addEventListener('submit', async event => {
      event.preventDefault();
      const email = new FormData(event.currentTarget).get('email');
      try {
        await db.resetPassword(email);
        showToast('Password reset link sent. Open the link in your email, then enter your new password.', { type: 'success' });
        switchAuth('login');
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-update-password-form]').addEventListener('submit', async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      if (data.password !== data.confirmPassword) {
        showToast('Passwords do not match.', { type: 'error' });
        return;
      }
      try {
        await db.updatePassword(data.password);
        showToast('Password updated. Please sign in.', { type: 'success' });
        setTimeout(() => { location.href = 'login.html?force=1'; }, 900);
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-register-form]').addEventListener('submit', async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      try {
        await db.signUp(data);
        location.href = returnTo;
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
  }

  function switchAuth(mode) {
    $$('[data-auth-tab]').forEach(button => button.classList.toggle('active', button.dataset.authTab === mode));
    $$('[data-auth-panel]').forEach(panel => panel.classList.toggle('hidden', panel.dataset.authPanel !== mode));
  }

  async function initDashboard() {
    const user = await db.getUser();
    const role = normalizeRole(user.role);
    $('[data-dashboard-greeting]').textContent = role === 'provider'
      ? `${user.name}'s provider dashboard`
      : `${user.name}'s local services`;
    $('[data-account-role]').textContent = role === 'provider' ? 'Service provider account' : 'Customer account';
    $('[data-signout]').addEventListener('click', async () => {
      await db.signOut();
      location.href = 'login.html';
    });
    if (role === 'provider') {
      initProviderDashboard(user);
      return;
    }
    $('[data-seed-bookings]').addEventListener('click', async () => {
      const sample = {
        id: `BK-${Date.now()}`,
        providerId: providers[0].id,
        providerName: providers[0].name,
        serviceName: providers[0].services[0].name,
        price: providers[0].services[0].price,
        date: today(),
        time: '2:00 PM',
        customerName: user.name,
        email: user.email || 'demo@localconnect.ca',
        address: '123 Demo Street, Mississauga',
        notes: 'Sample booking',
        status: 'Request sent',
        paymentMethod: 'Pay after service',
        paymentStatus: 'Unpaid'
      };
      try {
        await db.createBooking(sample);
        renderDashboard();
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-chat-close]').addEventListener('click', closeChat);
    $('[data-chat-form]').addEventListener('submit', sendChatMessage);
    $('[data-refresh-customer-inbox]')?.addEventListener('click', renderCustomerInbox);
    await renderDashboard();
    await renderCustomerInbox();
    const notifBookingId = params.get('bookingId');
    if (notifBookingId) openBookingFromNotification(notifBookingId);
  }

  async function initSettings() {
    const user = await db.getUser();
    if (!user.id) {
      location.href = 'login.html';
      return;
    }
    if (normalizeRole(user.role) !== 'provider') {
      location.href = 'dashboard.html';
      return;
    }
    $('[data-settings-greeting]').textContent = `${user.name}'s provider settings`;
    $('[data-signout]').addEventListener('click', async () => {
      await db.signOut();
      location.href = 'login.html';
    });
    await initProviderSettings(user);
  }

  function defaultProviderProfile(user) {
    return {
      businessName: user.name === 'Guest' ? '' : user.name,
      category: 'Cleaning',
      location: '',
      serviceMode: 'In person',
      hourlyRate: 0,
      services: '',
      bio: '',
      availabilityDays: 'Mon,Tue,Wed,Thu,Fri',
      availabilityTimes: '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM',
      blockedDates: '',
      listingStatus: 'Draft',
      verificationStatus: 'Not verified',
      subscriptionStatus: 'inactive',
      subscriptionCurrentPeriodEnd: null
    };
  }

  async function initProviderDashboard(user) {
    $('[data-customer-action]').textContent = 'View public providers';
    $('[data-customer-dashboard]').classList.add('hidden');
    $('.dashboard-grid').classList.add('hidden');
    $('[data-customer-inbox-panel]')?.classList.add('hidden');
    $('[data-provider-dashboard]').classList.remove('hidden');

    const profile = await db.getProviderProfile() || defaultProviderProfile(user);
    renderProviderStats(profile);
    $('[data-chat-close]').addEventListener('click', closeChat);
    $('[data-chat-form]').addEventListener('submit', sendChatMessage);
    $('[data-refresh-provider-bookings]').addEventListener('click', renderProviderBookings);
    $('[data-refresh-provider-inbox]')?.addEventListener('click', renderProviderInbox);
    await renderProviderBookings();
    await renderProviderInbox();
    await renderProviderEarnings();
    const notifBookingId = params.get('bookingId');
    if (notifBookingId) openBookingFromNotification(notifBookingId);
  }

  async function initProviderSettings(user) {
    const form = $('[data-provider-profile-form]');
    const profile = await db.getProviderProfile() || defaultProviderProfile(user);
    const verification = await db.getProviderVerification();
    fillProviderProfileForm(form, profile);
    fillVerificationForm(verification);
    renderVerificationStatus(profile, verification);
    renderSubscriptionStatus(profile);
    renderProviderBlockCalendar(form, profile);
    $$('input[name="availabilityDays"]', form).forEach(input => {
      input.addEventListener('change', () => {
        profile.availabilityDays = new FormData(form).getAll('availabilityDays').join(',');
        renderProviderBlockCalendar(form, profile);
      });
    });
    const subscriptionParam = params.get('subscription');
    if (subscriptionParam === 'success') {
      showToast('Subscription activated! Confirming with Stripe…', { type: 'success' });
      setTimeout(async () => {
        const refreshed = await db.getProviderProfile();
        if (refreshed) renderSubscriptionStatus(refreshed);
      }, 3000);
    } else if (subscriptionParam === 'cancelled') {
      showToast('Checkout cancelled. You can subscribe anytime from this dashboard.');
    }
    $('[data-subscribe-button]')?.addEventListener('click', async () => {
      try {
        const { url } = await db.createCheckoutSession();
        window.location.href = url;
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-manage-billing-button]')?.addEventListener('click', async () => {
      try {
        const { url } = await db.createBillingPortalSession();
        window.location.href = url;
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      const availabilityDays = formData.getAll('availabilityDays');
      const availabilityTimes = formData.getAll('availabilityTimes');
      if (!availabilityDays.length || !availabilityTimes.length) {
        showToast('Choose at least one working day and one available time.', { type: 'error' });
        return;
      }
      const saved = {
        businessName: data.businessName,
        category: data.category,
        location: data.location,
        serviceMode: data.serviceMode,
        hourlyRate: Number(data.hourlyRate || 0),
        services: data.services,
        bio: data.bio,
        availabilityDays: availabilityDays.join(','),
        availabilityTimes: availabilityTimes.join(','),
        blockedDates: data.blockedDates || '',
        verificationStatus: profile.verificationStatus || 'Not verified',
        listingStatus: data.businessName && data.location && Number(data.hourlyRate) > 0 && isVerifiedStatus(profile.verificationStatus) ? 'Active' : 'Draft'
      };
      try {
        const profile = await db.saveProviderProfile(saved);
        fillProviderProfileForm(form, profile);
        renderVerificationStatus(profile, verification);
        renderProviderBlockCalendar(form, profile);
        showToast(profile.listingStatus === 'Active'
          ? 'Provider profile saved and published to Providers.'
          : 'Provider profile saved as a draft. You must be verified before it can publish.', { type: 'success' });
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
    $('[data-verification-form]').addEventListener('submit', async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(event.currentTarget));
      try {
        const verification = await db.submitProviderVerification(data);
        const profile = await db.getProviderProfile();
        fillVerificationForm(verification);
        renderVerificationStatus(profile, verification);
        showToast('Verification submitted. Your listing will publish after you are marked verified.', { type: 'success' });
      } catch (error) {
        showToast(error.message, { type: 'error' });
      }
    });
  }

  function fillProviderProfileForm(form, profile) {
    form.businessName.value = profile.businessName || '';
    form.category.value = profile.category || 'Cleaning';
    form.location.value = profile.location || '';
    form.serviceMode.value = profile.serviceMode || 'In person';
    form.hourlyRate.value = profile.hourlyRate || '';
    form.services.value = profile.services || '';
    form.bio.value = profile.bio || '';
    setCheckedValues(form, 'availabilityDays', splitList(profile.availabilityDays, ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']));
    setCheckedValues(form, 'availabilityTimes', splitList(profile.availabilityTimes, times));
    form.blockedDates.value = splitList(profile.blockedDates, []).join(',');
  }

  function renderProviderStats(profile) {
    const services = (profile.services || '').split(',').map(item => item.trim()).filter(Boolean);
    $('[data-provider-stat-status]').textContent = profile.listingStatus || 'Draft';
    $('[data-provider-stat-services]').textContent = services.length;
    $('[data-provider-stat-mode]').textContent = profile.serviceMode || 'Unset';
    $('[data-provider-stat-verification]').textContent = verificationLabel(profile.verificationStatus);
  }

  function fillVerificationForm(verification) {
    if (!verification) return;
    const form = $('[data-verification-form]');
    form.legalName.value = verification.legalName || '';
    form.phone.value = verification.phone || '';
    form.idType.value = verification.idType || "Driver's licence";
    form.idReference.value = verification.idReference || '';
    form.proofLink.value = verification.proofLink || '';
    form.experience.value = verification.experience || '';
  }

  function renderVerificationStatus(profile, verification) {
    const status = verificationLabel(profile?.verificationStatus);
    const verified = isVerifiedStatus(profile?.verificationStatus);
    $('[data-verification-status]').textContent = status;
    $('[data-verification-section]')?.classList.toggle('hidden', verified);
    $('[data-verified-provider-panel]')?.classList.toggle('hidden', !verified);
  }

  function renderSubscriptionStatus(profile) {
    const active = isSubscriptionActive(profile?.subscriptionStatus);
    $('[data-subscription-status]').textContent = subscriptionLabel(profile?.subscriptionStatus);
    $('[data-subscription-renewal]').textContent = profile?.subscriptionCurrentPeriodEnd
      ? new Date(profile.subscriptionCurrentPeriodEnd).toLocaleDateString()
      : '—';
    $('[data-subscription-inactive-panel]')?.classList.toggle('hidden', active);
    $('[data-subscription-active-panel]')?.classList.toggle('hidden', !active);
  }

  async function renderProviderBookings() {
    const bookings = await db.listProviderBookings();
    const target = $('[data-provider-bookings]');
    if (!target) return;
    $('[data-provider-stat-requests]').textContent = bookings.length;
    target.innerHTML = bookings.length ? bookings.map(booking => `
      <div class="booking-row">
        <div class="booking-row-top">
          <strong>${escapeHtml(booking.serviceName)}</strong>
          <span class="status-badge ${statusClass(booking.status)}">${escapeHtml(booking.status || 'Request sent')}</span>
        </div>
        <time>${booking.date} at ${booking.time}</time>
        <span>${escapeHtml(booking.customerName)} | ${escapeHtml(booking.email)} | ${money(booking.price)}/hr</span>
        ${booking.address ? `<span>${escapeHtml(booking.address)}</span>` : ''}
        <span>Payment: ${escapeHtml(booking.paymentMethod || 'Pay after service')} | <strong class="payment-badge ${paymentClass(booking.paymentStatus)}">${escapeHtml(booking.paymentStatus || 'Unpaid')}</strong></span>
        ${booking.notes ? `<p class="fine-print">${escapeHtml(booking.notes)}</p>` : ''}
        <div class="booking-row-actions">
          ${providerBookingActions(booking)}
          <button class="btn secondary" type="button" data-open-provider-chat="${booking.id}">Chat with customer</button>
        </div>
      </div>
    `).join('') : '<div class="empty">No incoming booking requests yet. Verified public listings receive customer requests here.</div>';
    $$('[data-provider-booking-status]').forEach(button => {
      button.addEventListener('click', () => updateBookingStatus(button.dataset.providerBookingStatus, button.dataset.statusValue, renderProviderBookings));
    });
    $$('[data-open-provider-chat]').forEach(button => {
      button.addEventListener('click', () => {
        const booking = bookings.find(item => String(item.id) === String(button.dataset.openProviderChat));
        if (booking) openChat(booking, 'provider');
      });
    });
  }

  async function renderProviderInbox() {
    const bookings = await db.listProviderBookings();
    await renderInbox($('[data-provider-inbox]'), bookings, 'provider');
  }

  async function renderProviderEarnings() {
    const grid = $('[data-earnings-grid]');
    const chartContainer = $('[data-earnings-chart]');
    if (!grid || !chartContainer) return;
    const bookings = await db.listProviderBookings();
    const paidBookings = bookings.filter(booking => booking.paymentStatus === 'Paid');
    const pendingBookings = bookings.filter(booking => ['Accepted', 'Completed'].includes(booking.status) && booking.paymentStatus !== 'Paid');
    const completedJobs = bookings.filter(booking => booking.status === 'Completed').length;
    const totalEarnings = paidBookings.reduce((sum, booking) => sum + Number(booking.price || 0), 0);
    const pendingEarnings = pendingBookings.reduce((sum, booking) => sum + Number(booking.price || 0), 0);
    const averageJobValue = paidBookings.length ? totalEarnings / paidBookings.length : 0;

    $('[data-earnings-total]').textContent = money(totalEarnings);
    $('[data-earnings-pending]').textContent = money(pendingEarnings);
    $('[data-earnings-jobs]').textContent = completedJobs;
    $('[data-earnings-average]').textContent = money(averageJobValue);

    renderEarningsChart(chartContainer, paidBookings);
  }

  function renderEarningsChart(container, paidBookings) {
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, index) => {
      const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      return { key: date.toISOString().slice(0, 7), label: date.toLocaleString([], { month: 'short' }) };
    });
    const totals = months.map(month => paidBookings
      .filter(booking => String(booking.paidAt || booking.date || '').slice(0, 7) === month.key)
      .reduce((sum, booking) => sum + Number(booking.price || 0), 0));
    if (!totals.some(Boolean)) {
      container.innerHTML = '<div class="earnings-empty">No paid bookings yet. Earnings will chart here once customers pay.</div>';
      return;
    }
    const max = Math.max(...totals, 1);
    const width = 320;
    const height = 150;
    const trackHeight = 100;
    const trackTop = height - 26 - trackHeight;
    const barWidth = width / months.length;
    const bars = months.map((month, index) => {
      const value = totals[index];
      const barHeight = value > 0 ? Math.max((value / max) * trackHeight, 6) : 0;
      const x = index * barWidth + barWidth * 0.2;
      const barW = barWidth * 0.6;
      const y = trackTop + trackHeight - barHeight;
      return `
        <rect class="bar-track" x="${x}" y="${trackTop}" width="${barW}" height="${trackHeight}" rx="3"></rect>
        <rect class="bar" x="${x}" y="${y}" width="${barW}" height="${barHeight}" rx="3"></rect>
        <text class="bar-label" x="${x + barW / 2}" y="${height - 8}" text-anchor="middle">${month.label}</text>
        ${value ? `<text class="bar-value" x="${x + barW / 2}" y="${Math.max(y - 4, 10)}" text-anchor="middle">${money(value)}</text>` : ''}
      `;
    }).join('');
    container.innerHTML = `<svg class="earnings-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Monthly paid earnings for the last 6 months">${bars}</svg>`;
  }

  async function renderDashboard() {
    const bookings = await db.listBookings();
    const saved = await db.listSavedProviders();
    $('[data-stat-bookings]').textContent = bookings.length;
    $('[data-stat-upcoming]').textContent = bookings.filter(booking => booking.date >= today()).length;
    $('[data-stat-saved]').textContent = saved.length;
    $('[data-stat-spend]').textContent = money(bookings.reduce((sum, booking) => sum + Number(booking.price || 0), 0));
    $('[data-dashboard-bookings]').innerHTML = bookings.length ? bookings.map(booking => `
      <div class="booking-row">
        <div class="booking-row-top">
          <strong>${escapeHtml(booking.serviceName)}</strong>
          <span class="status-badge ${statusClass(booking.status)}">${escapeHtml(booking.status || 'Request sent')}</span>
        </div>
        <time>${booking.date} at ${booking.time}</time>
        <span>${escapeHtml(booking.providerName)}${booking.sessionFormat ? ` | ${escapeHtml(booking.sessionFormat)}` : ''} | ${money(booking.price)}/hr</span>
        <span>Payment: ${escapeHtml(booking.paymentMethod || 'Pay after service')} | <strong class="payment-badge ${paymentClass(booking.paymentStatus)}">${escapeHtml(booking.paymentStatus || 'Unpaid')}</strong></span>
        <div class="booking-row-actions">
          ${customerBookingActions(booking)}
          ${customerPaymentActions(booking)}
          <button class="btn secondary" type="button" data-open-chat="${booking.id}">Chat with provider</button>
        </div>
      </div>
    `).join('') : '<div class="empty">No bookings yet. Find a provider to create your first one.</div>';
    $$('[data-customer-booking-status]').forEach(button => {
      button.addEventListener('click', () => updateBookingStatus(button.dataset.customerBookingStatus, button.dataset.statusValue, renderDashboard));
    });
    $$('[data-mark-paid]').forEach(button => {
      button.addEventListener('click', () => markBookingPaid(button.dataset.markPaid, button.dataset.paymentMethod, renderDashboard));
    });
    $$('[data-open-chat]').forEach(button => {
      button.addEventListener('click', () => {
        const booking = bookings.find(item => String(item.id) === String(button.dataset.openChat));
        if (booking) openChat(booking, 'customer');
      });
    });
    $('[data-saved-providers]').innerHTML = saved.length ? saved.map(item => {
      const provider = providerById(item.providerId);
      return `
        <div class="saved-row">
          <div class="saved-row-head">
            <a href="provider.html?id=${provider.id}"><strong>${escapeHtml(provider.name)}</strong></a>
            <span>${escapeHtml(provider.category)} in ${escapeHtml(provider.location)}</span>
          </div>
          <textarea class="saved-note" data-saved-note="${escapeHtml(item.providerId)}" placeholder="Add a note (e.g. ask about availability)">${escapeHtml(item.notes || '')}</textarea>
          <div class="saved-row-actions">
            <button class="btn secondary" type="button" data-remove-saved="${escapeHtml(item.providerId)}">Remove</button>
          </div>
        </div>
      `;
    }).join('') : '<div class="empty">Save providers from their profile pages.</div>';
    $$('[data-remove-saved]').forEach(button => {
      button.addEventListener('click', async () => {
        const providerId = button.dataset.removeSaved;
        const provider = providerById(providerId);
        try {
          await db.removeSavedProvider(providerId);
          showToast(`${provider.name} removed from saved providers.`, {
            type: 'info',
            actionLabel: 'Undo',
            onAction: async () => { await db.saveProvider(providerId); await renderDashboard(); }
          });
          await renderDashboard();
        } catch (error) {
          showToast(error.message, { type: 'error' });
        }
      });
    });
    $$('[data-saved-note]').forEach(field => {
      field.addEventListener('change', async () => {
        try {
          await db.updateSavedProviderNote(field.dataset.savedNote, field.value);
          showToast('Note saved.', { type: 'success' });
        } catch (error) {
          showToast(error.message, { type: 'error' });
        }
      });
    });
  }

  async function renderCustomerInbox() {
    const bookings = await db.listBookings();
    await renderInbox($('[data-customer-inbox]'), bookings, 'customer');
  }

  async function renderInbox(target, bookings, role) {
    if (!target) return;
    if (!bookings.length) {
      target.innerHTML = '<div class="empty">No conversations yet. Book a service to start chatting.</div>';
      return;
    }
    const rows = await Promise.all(bookings.map(async booking => {
      const messages = await db.listBookingMessages(booking.id);
      const latest = messages[messages.length - 1];
      const name = role === 'provider' ? booking.customerName : booking.providerName;
      const title = role === 'provider' ? booking.serviceName : `${booking.serviceName} with ${booking.providerName}`;
      const preview = latest ? latest.body : 'No messages yet';
      const when = latest ? formatMessageTime(latest.createdAt) : `${booking.date} at ${booking.time}`;
      return `
        <button class="inbox-row" type="button" data-inbox-open="${booking.id}">
          <span>
            <strong>${escapeHtml(name || 'Conversation')}</strong>
            <small>${escapeHtml(title)}</small>
            <em>${escapeHtml(preview)}</em>
          </span>
          <time>${escapeHtml(when)}</time>
        </button>
      `;
    }));
    target.innerHTML = rows.join('');
    $$('[data-inbox-open]', target).forEach(button => {
      button.addEventListener('click', () => {
        const booking = bookings.find(item => String(item.id) === String(button.dataset.inboxOpen));
        if (booking) openChat(booking, role);
      });
    });
  }

  function providerBookingActions(booking) {
    const status = booking.status || 'Request sent';
    if (status === 'Request sent') {
      return `
        <button class="btn primary" type="button" data-provider-booking-status="${booking.id}" data-status-value="Accepted">Accept</button>
        <button class="btn danger" type="button" data-provider-booking-status="${booking.id}" data-status-value="Declined">Decline</button>
      `;
    }
    if (status === 'Accepted') {
      return '<button class="btn primary" type="button" data-provider-booking-status="' + booking.id + '" data-status-value="Completed">Mark complete</button>';
    }
    return '';
  }

  function customerBookingActions(booking) {
    const status = booking.status || 'Request sent';
    if (status === 'Request sent' || status === 'Accepted') {
      return `<button class="btn danger" type="button" data-customer-booking-status="${booking.id}" data-status-value="Cancelled">Cancel booking</button>`;
    }
    return '';
  }

  function customerPaymentActions(booking) {
    const status = booking.status || 'Request sent';
    const paymentStatus = booking.paymentStatus || 'Unpaid';
    if ((status === 'Accepted' || status === 'Completed') && paymentStatus !== 'Paid') {
      return `<button class="btn primary" type="button" data-mark-paid="${booking.id}" data-payment-method="${escapeHtml(booking.paymentMethod || 'Manual payment')}">Mark paid</button>`;
    }
    return '';
  }

  async function updateBookingStatus(bookingId, status, afterUpdate) {
    try {
      await db.updateBookingStatus(bookingId, status);
      showToast(`Booking marked ${status.toLowerCase()}.`);
      await afterUpdate();
    } catch (error) {
      showToast(error.message);
    }
  }

  async function markBookingPaid(bookingId, paymentMethod, afterUpdate) {
    try {
      await db.markBookingPaid(bookingId, paymentMethod || 'Manual payment');
      showToast('Payment marked paid.');
      await afterUpdate();
    } catch (error) {
      showToast(error.message);
    }
  }

  function statusClass(status = 'Request sent') {
    return `status-${status.toLowerCase().replace(/\s+/g, '-')}`;
  }

  function paymentClass(status = 'Unpaid') {
    return `payment-${status.toLowerCase().replace(/\s+/g, '-')}`;
  }

  async function openChat(booking, role = 'customer') {
    activeChatBooking = booking;
    activeChatRole = role;
    $('[data-chat-title]').textContent = role === 'provider'
      ? `${booking.customerName} - ${booking.serviceName}`
      : `${booking.providerName} - ${booking.serviceName}`;
    $('[data-chat-form] input[name="message"]').placeholder = role === 'provider'
      ? 'Write a message to your customer'
      : 'Write a message to your provider';
    $('[data-chat-panel]').classList.remove('hidden');
    await renderChatThread();
    $('[data-chat-panel]').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function closeChat() {
    activeChatBooking = null;
    activeChatRole = 'customer';
    $('[data-chat-panel]').classList.add('hidden');
    $('[data-chat-thread]').innerHTML = '';
    $('[data-chat-form]').reset();
  }

  async function renderChatThread() {
    if (!activeChatBooking) return;
    const messages = await db.listBookingMessages(activeChatBooking.id);
    const thread = $('[data-chat-thread]');
    thread.innerHTML = messages.length ? messages.map(message => `
      <div class="chat-message ${message.senderRole}">
        <strong>${chatSenderLabel(message.senderRole)}</strong>
        <div>${escapeHtml(message.body)}</div>
        <time>${formatMessageTime(message.createdAt)}</time>
      </div>
    `).join('') : '<div class="empty">Start the conversation about this booking.</div>';
    thread.scrollTop = thread.scrollHeight;
  }

  async function sendChatMessage(event) {
    event.preventDefault();
    if (!activeChatBooking) return;
    const input = event.currentTarget.message;
    const body = input.value.trim();
    if (!body) return;
    input.value = '';
    try {
      const previousMessages = await db.listBookingMessages(activeChatBooking.id);
      await db.sendBookingMessage(activeChatBooking.id, activeChatRole, body);
      if (activeChatRole === 'customer' && !previousMessages.some(message => message.senderRole === 'provider')) {
        await db.sendBookingMessage(
          activeChatBooking.id,
          'provider',
          `Thanks for reaching out. I received your booking for ${activeChatBooking.date} at ${activeChatBooking.time} and will confirm any details here.`
        );
      }
      await renderChatThread();
      if (activeChatRole === 'provider') await renderProviderInbox();
      else await renderCustomerInbox();
    } catch (error) {
      showToast(error.message, { type: 'error' });
    }
  }

  function chatSenderLabel(senderRole) {
    if (!activeChatBooking) return senderRole;
    if (activeChatRole === 'provider') {
      return senderRole === 'provider' ? 'You' : activeChatBooking.customerName || 'Customer';
    }
    return senderRole === 'customer' ? 'You' : activeChatBooking.providerName;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[char]));
  }

  function formatMessageTime(value) {
    return new Date(value).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  function isVerifiedStatus(status) {
    return status === 'Verified' || status === 'Approved';
  }

  function verificationLabel(status) {
    return isVerifiedStatus(status) ? 'Verified' : 'Not verified';
  }

  function isSubscriptionActive(status) {
    return status === 'active';
  }

  function subscriptionLabel(status) {
    if (status === 'active') return 'Active';
    if (status === 'past_due') return 'Payment past due';
    if (status === 'canceled') return 'Canceled';
    return 'Not subscribed';
  }

  function requestStatusLabel(status) {
    if (status === 'Approved') return 'Verified';
    if (status === 'Rejected') return 'Not verified';
    return 'Pending review';
  }

  async function initAdmin() {
    const user = await db.getUser();
    if (user.role !== 'admin') {
      $('[data-admin-status]').textContent = 'Admin access required';
      $('[data-admin-verifications]').innerHTML = '<div class="empty">You need an admin account to review verification requests.</div>';
      $$('[data-admin-content]').forEach(section => section.classList.add('hidden'));
      $('[data-admin-denied]')?.classList.remove('hidden');
      return;
    }
    $('[data-admin-status]').textContent = 'Admin account';
    $('[data-admin-denied]')?.classList.add('hidden');
    $$('[data-admin-content]').forEach(section => section.classList.remove('hidden'));
    $('[data-signout]').addEventListener('click', async () => {
      await db.signOut();
      location.href = 'login.html?force=1';
    });
    $('[data-refresh-verifications]').addEventListener('click', renderAdminVerifications);
    await renderAdminVerifications();
  }

  async function renderAdminVerifications() {
    let requests = [];
    try {
      requests = await db.listVerificationRequests();
    } catch (error) {
      $('[data-admin-verifications]').innerHTML = `<div class="empty">Could not load verification requests: ${escapeHtml(error.message)}. Check that supabase-schema.sql has been rerun and your profile role is admin.</div>`;
      return;
    }
    $('[data-admin-stat-pending]').textContent = requests.filter(request => request.status === 'Pending').length;
    $('[data-admin-stat-approved]').textContent = requests.filter(request => request.status === 'Approved').length;
    $('[data-admin-stat-rejected]').textContent = requests.filter(request => request.status === 'Rejected').length;
    $('[data-admin-stat-total]').textContent = requests.length;
    $('[data-admin-verifications]').innerHTML = requests.length ? requests.map(request => `
      <article class="admin-request">
        <div class="admin-request-top">
          <div>
            <p class="eyebrow">${requestStatusLabel(request.status)}</p>
            <h3>${escapeHtml(request.legalName)}</h3>
          </div>
          <span class="role-badge">${requestStatusLabel(request.status)}</span>
        </div>
        <dl>
          <div><dt>Phone</dt><dd>${escapeHtml(request.phone)}</dd></div>
          <div><dt>ID type</dt><dd>${escapeHtml(request.idType)}</dd></div>
          <div><dt>ID reference</dt><dd>${escapeHtml(request.idReference)}</dd></div>
          <div><dt>Submitted</dt><dd>${formatMessageTime(request.updatedAt)}</dd></div>
          <div><dt>Proof link</dt><dd>${request.proofLink ? `<a href="${escapeHtml(request.proofLink)}" target="_blank" rel="noreferrer">Open link</a>` : 'None'}</dd></div>
          <div><dt>User ID</dt><dd>${escapeHtml(request.userId)}</dd></div>
        </dl>
        <div>
          <strong>Experience and credentials</strong>
          <p class="fine-print">${escapeHtml(request.experience)}</p>
        </div>
        ${request.adminNotes ? `<p class="fine-print"><strong>Admin notes:</strong> ${escapeHtml(request.adminNotes)}</p>` : ''}
        <label class="admin-reject-reason">Reason if marking not verified
          <textarea data-reject-reason="${request.id}" placeholder="Marked not verified by admin."></textarea>
        </label>
        <div class="admin-actions">
          <button class="btn primary" type="button" data-approve-verification="${request.id}" data-user-id="${request.userId}">Mark verified</button>
          <button class="btn secondary" type="button" data-reject-verification="${request.id}" data-user-id="${request.userId}">Mark not verified</button>
        </div>
      </article>
    `).join('') : '<div class="empty">No verification requests yet.</div>';

    $$('[data-approve-verification]').forEach(button => {
      button.addEventListener('click', () => reviewVerification(button.dataset.approveVerification, button.dataset.userId, 'Approved'));
    });
    $$('[data-reject-verification]').forEach(button => {
      button.addEventListener('click', () => {
        const reasonField = $(`[data-reject-reason="${button.dataset.rejectVerification}"]`);
        const notes = reasonField?.value.trim() || 'Marked not verified by admin.';
        reviewVerification(button.dataset.rejectVerification, button.dataset.userId, 'Rejected', notes);
      });
    });
  }

  async function reviewVerification(id, userId, status, notes = '') {
    try {
      await db.reviewProviderVerification(id, userId, status, notes);
      await renderAdminVerifications();
      showToast(status === 'Approved' ? 'Provider marked verified.' : 'Provider marked not verified.', { type: 'success' });
    } catch (error) {
      showToast(error.message, { type: 'error' });
    }
  }

  function showToast(message, options = {}) {
    const stack = $('[data-toast-stack]');
    if (!stack) return;
    const { type = 'info', actionLabel = '', onAction = null, duration = 4200 } = options;
    const item = document.createElement('div');
    item.className = type && type !== 'info' ? `toast-item ${type}` : 'toast-item';
    const text = document.createElement('span');
    text.textContent = message;
    item.appendChild(text);
    const dismiss = () => {
      item.classList.add('leaving');
      setTimeout(() => item.remove(), 220);
    };
    if (actionLabel && onAction) {
      const action = document.createElement('button');
      action.type = 'button';
      action.textContent = actionLabel;
      action.addEventListener('click', () => {
        onAction();
        dismiss();
      });
      item.appendChild(action);
    }
    stack.appendChild(item);
    setTimeout(dismiss, duration);
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', LC.init);
