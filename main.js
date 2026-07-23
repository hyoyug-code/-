/**
 * Table Mate - Application Controller
 * Dynamic SPA Flow, Custom Matching Engine, Simulated Payment & Chat Room
 */

class TableMateApp {
  constructor() {
    // Application State
    this.state = {
      currentScreen: 'landing',
      formData: {
        location: '',
        food: '',
        time: '19:30',
        languages: ['English'],
        genderPref: 'mixed',
        sizePref: '3-4',
        verified: false,
        verifiedEmail: ''
      },
      currentMatch: {
        restaurantName: '',
        restaurantLoc: '',
        restaurantAddress: '',
        stationExit: '',
        mates: [],
        splitPriceWon: 18000,
        splitPriceUsd: 13.50,
        foodCostWon: 64000,
        feeWon: 8000,
        totalWon: 72000,
        size: 4
      },
      carouselIndex: 0,
      activeChatInterval: null,
      chatHistory: [],
      isReportModalActive: false,
      isSafetyModalActive: false,
      mannersIndex: 98.5,
      completedMeals: 2,
      safetyReports: 0
    };

    // Mock Databases
    this.db = {
      restaurants: {
        Hongdae: {
          Samgyeopsal: { name: 'Gogigo Premium BBQ', address: '12 Wausan-ro 21-gil, Mapo-gu, Seoul', exit: 'Hongdae Exit 9', basePrice: 64000 },
          Dakgalbi: { name: 'Hongdae Dakgalbi House', address: '8 Eoulmadang-ro, Mapo-gu, Seoul', exit: 'Hongdae Exit 8', basePrice: 52000 },
          Gamjatang: { name: 'Wauri Gamjatang', address: '45 Yanghwa-ro, Mapo-gu, Seoul', exit: 'Hongdae Exit 2', basePrice: 56000 }
        },
        Myeongdong: {
          Samgyeopsal: { name: 'Myeongdong Pork Grill', address: '15 Myeongdong 8-gil, Jung-gu, Seoul', exit: 'Myeongdong Exit 6', basePrice: 68000 },
          Dakgalbi: { name: 'Euljiro Spicy Chicken', address: '22 Eulji-ro, Jung-gu, Seoul', exit: 'Euljiro 1-ga Exit 5', basePrice: 56000 },
          Gamjatang: { name: 'Myeongdong Potato Stew', address: '30 Namdaemun-ro, Jung-gu, Seoul', exit: 'Myeongdong Exit 4', basePrice: 60000 }
        },
        Gangnam: {
          Samgyeopsal: { name: "Gangnam Butcher's", address: '18 Gangnam-daero 96-gil, Gangnam-gu, Seoul', exit: 'Gangnam Exit 11', basePrice: 72000 },
          Dakgalbi: { name: 'Sinsa Dakgalbi Co.', address: '42 Dosan-daero 11-gil, Gangnam-gu, Seoul', exit: 'Sinsa Exit 8', basePrice: 60000 },
          Gamjatang: { name: 'Nonhyeon Pork Spine', address: '25 Bongeunsa-ro, Gangnam-gu, Seoul', exit: 'Sinnonhyeon Exit 3', basePrice: 64000 }
        }
      },
      mates: [
        { name: 'Yuki', country: 'Japan', lang: 'Japanese, English', rating: '98.2%', avatar: 'Y', verified: true, desc: 'Staying in Seoul for a 2-week vacation. Loves pork belly!' },
        { name: 'John', country: 'USA', lang: 'English', rating: '97.5%', avatar: 'J', verified: true, desc: 'Digital nomad working remote. Looking forward to meeting travelers.' },
        { name: 'Minho', country: 'Korea (Local)', lang: 'Korean, English', rating: '99.1%', avatar: 'M', verified: true, desc: 'Local host! Happy to share tips about Seoul and grill pork perfectly.' },
        { name: 'Sarah', country: 'Germany', lang: 'English, German', rating: '96.8%', avatar: 'S', verified: true, desc: 'Backpacking across Asia. First time in South Korea.' },
        { name: 'Chen', country: 'China', lang: 'Chinese, English, Korean', rating: '95.9%', avatar: 'C', verified: true, desc: 'Exchange student in Seoul. K-Food lover.' },
        { name: 'Elena', country: 'Russia', lang: 'English, Russian', rating: '97.0%', avatar: 'E', verified: true, desc: 'Studying fashion design in Seoul. Very friendly!' }
      ],
      chatTemplates: [
        { sender: 'Minho', text: 'Hey guys! Ready to grill some pork belly tonight?' },
        { sender: 'Yuki', text: 'Hi! So happy to join. I was worried I couldn’t eat Samgyeopsal alone!' },
        { sender: 'John', text: 'Hey all, looking forward to meeting you at 7:30. I will be on time.' },
        { sender: 'Minho', text: 'No worries Yuki, I am a local so I will handle the grilling. Leave it to me!' },
        { sender: 'Yuki', text: 'Thank you Minho! So nice of you.' }
      ],
      rooms: [
        {
          id: 'room-1',
          title: '🥓 오늘 저녁 7시 홍대에서 삼겹살+볶음밥 찌를 사람? (2/4명)',
          food: 'Samgyeopsal',
          location: 'Hongdae',
          time: '19:00',
          current: 2,
          capacity: 4,
          languages: ['English', 'Korean'],
          hostType: 'Local Language Exchange',
          hostName: 'Minho'
        },
        {
          id: 'room-2',
          title: '🥘 성수동 감자탕 대자(L) 같이 먹고 사리 추가할 팟 구함 (3/6명)',
          food: 'Gamjatang',
          location: 'Myeongdong', // Map Seongsu close to Myeongdong for simulation
          time: '19:30',
          current: 3,
          capacity: 6,
          languages: ['English', 'Japanese'],
          hostType: 'Foreign Traveler',
          hostName: 'Yuki'
        },
        {
          id: 'room-3',
          title: '🐔 신촌 춘천닭갈비 매운맛 도전할 밥친구! (1/3명)',
          food: 'Dakgalbi',
          location: 'Hongdae',
          time: '20:00',
          current: 1,
          capacity: 3,
          languages: ['English', 'Chinese'],
          hostType: 'Local Language Exchange',
          hostName: 'Chen'
        }
      ],
      journeySteps: [
        {
          title: '1. 탐색 및 선택 (Explore & Select)',
          speaker: 'Alex (USA)',
          emotion: 'Anxious / Hungry <i class="fa-regular fa-face-frown"></i>',
          thought: '"삼겹살 1인분은 안 팔던데.. 같이 먹을 사람 없을까?" (K-BBQ restaurants require minimum 2 portions. I can\'t enter alone. How can I find local food buddies?)',
          solution: 'Location-based live dining room radar lists active local tables (like 삼겹살 밥파티) looking for mates in real time.',
          visual: 'assets/samgyeopsal.png'
        },
        {
          title: '2. 밥파티 참여 (Join Room)',
          speaker: 'Alex (USA)',
          emotion: 'Nervous / Hopeful <i class="fa-regular fa-face-smile"></i>',
          thought: '"이상한 사람 나오면 어쩌지? 영어가 통할까?" (What if I match with sketchy people? Will they speak English? Is it a dating trap?)',
          solution: 'Filter by languages (English, JP, CN), check host Manners temperature index, and agree to the strict No-Dating & Han-Sang Etiquette pledge.',
          visual: 'assets/dakgalbi.png'
        },
        {
          title: '3. 식당 방문/식사 (Dine Together)',
          speaker: 'Alex (USA)',
          emotion: 'Excited / Clueless <i class="fa-regular fa-face-grin-stars"></i>',
          thought: '"고기는 어떻게 구워야 하지? 쌈은 어떻게 싸지?" (How do I grill the pork strips? How do I wrap the lettuce leaves correctly without looking clumsy?)',
          solution: 'Dine at verified hotspots and reference the interactive "K-Food Dining Guide" for table etiquette and grilling rules.',
          visual: 'assets/samgyeopsal.png'
        },
        {
          title: '4. 깔끔한 정산 (Split & Review)',
          speaker: 'Alex (USA)',
          emotion: 'Happy / Content <i class="fa-regular fa-face-laugh-beam"></i>',
          thought: '"더치페이 눈치 안 보여서 너무 좋다! 다음엔 닭갈비 먹어야지." (Splitting cash is awkward, and my card won\'t pass local auth. The automated split saves the day!)',
          solution: 'Table Mate automates split pre-payment securely via global cards (Visa/Mastercard/PayPal). Leave manners ratings post-meal.',
          visual: 'assets/gamjatang.png'
        }
      ]
    };

    // Initialize UI Binding
    document.addEventListener('DOMContentLoaded', () => this.init());
  }

  init() {
    this.bindNavigation();
    this.bindLandingActions();
    this.bindFormActions();
    this.bindCheckoutActions();
    this.bindTicketActions();
    this.bindDashboardActions();
    this.bindModals();
    
    // Updated elements initialization
    this.renderLiveRooms('all');
    this.bindJourneyMapActions();
    this.bindLiveRoomsActions();
  }

  // ==========================================================================
  // Toast Notification System
  // ==========================================================================
  showToast(title, desc, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'danger' ? 'toast-danger' : type === 'warning' ? 'toast-warning' : type === 'info' ? 'toast-info' : ''}`;

    let icon = 'fa-circle-check';
    if (type === 'danger') icon = 'fa-circle-exclamation';
    if (type === 'warning') icon = 'fa-triangle-exclamation';
    if (type === 'info') icon = 'fa-circle-info';

    toast.innerHTML = `
      <div class="toast-icon-box">
        <i class="fa-solid ${icon}"></i>
      </div>
      <div class="toast-content">
        <div class="toast-title">${title}</div>
        <div class="toast-desc">${desc}</div>
      </div>
    `;

    container.appendChild(toast);

    // Auto-remove toast after 4s
    setTimeout(() => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
      });
    }, 4000);
  }

  // ==========================================================================
  // Navigation & Screen Controller
  // ==========================================================================
  bindNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const logo = document.getElementById('nav-logo');

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const targetScreen = link.getAttribute('data-screen');
        
        // Prevent manual entry to loading, checkout or ticket screens without proper state
        if (targetScreen === 'profile-dashboard' || targetScreen === 'guide-center' || targetScreen === 'landing') {
          this.changeScreen(targetScreen);
        } else if (targetScreen === 'matching-form') {
          this.changeScreen('matching-form');
        }
      });
    });

    logo.addEventListener('click', () => {
      this.changeScreen('landing');
    });
  }

  changeScreen(screenId) {
    this.state.currentScreen = screenId;

    // Toggle active state in Navbar
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      if (link.getAttribute('data-screen') === screenId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Toggle active screen visibility
    const screens = document.querySelectorAll('.app-screen');
    screens.forEach(screen => {
      if (screen.id === `screen-${screenId}`) {
        screen.classList.add('active');
      } else {
        screen.classList.remove('active');
      }
    });

    // Handle screen entries (specific initializations)
    if (screenId === 'profile-dashboard') {
      this.renderProfileDashboard();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================================================
  // Screen 1: Landing Page
  // ==========================================================================
  bindLandingActions() {
    const btnStart = document.getElementById('btn-start-matching');
    const btnSafety = document.getElementById('btn-view-safety');
    const hotspotCards = document.querySelectorAll('.hotspot-card');
    const foodCards = document.querySelectorAll('.food-card');

    btnStart.addEventListener('click', () => {
      this.changeScreen('matching-form');
    });

    btnSafety.addEventListener('click', () => {
      this.openModal('safety-info');
    });

    // Select Hotspot from Landing page
    hotspotCards.forEach(card => {
      card.addEventListener('click', () => {
        const location = card.getAttribute('data-location');
        this.state.formData.location = location;
        this.selectOptionCard('location-opt', location);
        
        this.changeScreen('matching-form');
        this.showToast('Location Selected', `${location} is pre-filled as your hotspot.`, 'info');
      });
    });

    // Select Food from Landing page
    foodCards.forEach(card => {
      card.addEventListener('click', () => {
        const food = card.getAttribute('data-food');
        this.state.formData.food = food;
        this.selectOptionCard('food-opt', food);

        this.changeScreen('matching-form');
        this.showToast('Menu Selected', `${food} is pre-filled. Please finish setting up preferences.`, 'info');
      });
    });
  }

  selectOptionCard(className, value) {
    const cards = document.querySelectorAll(`.${className}`);
    cards.forEach(card => {
      if (card.getAttribute('data-value') === value) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  // ==========================================================================
  // Screen 2: Preference Form
  // ==========================================================================
  bindFormActions() {
    // Custom option buttons (Location & Food)
    const locationCards = document.querySelectorAll('.location-opt');
    locationCards.forEach(card => {
      card.addEventListener('click', () => {
        const val = card.getAttribute('data-value');
        this.state.formData.location = val;
        this.selectOptionCard('location-opt', val);
      });
    });

    const foodCards = document.querySelectorAll('.food-opt');
    foodCards.forEach(card => {
      card.addEventListener('click', () => {
        const val = card.getAttribute('data-value');
        this.state.formData.food = val;
        this.selectOptionCard('food-opt', val);
      });
    });

    // Multi-step navigation
    const btnNext1 = document.getElementById('btn-next-1');
    const btnNext2 = document.getElementById('btn-next-2');
    const btnPrev2 = document.getElementById('btn-prev-2');
    const btnPrev3 = document.getElementById('btn-prev-3');
    const btnSubmit = document.getElementById('btn-submit-matching');

    btnNext1.addEventListener('click', () => {
      if (!this.state.formData.location) {
        this.showToast('Selection Missing', 'Please select a hotspot area (Hongdae, Myeongdong, Gangnam).', 'warning');
        return;
      }
      if (!this.state.formData.food) {
        this.showToast('Selection Missing', 'Please select your target sharing dish.', 'warning');
        return;
      }
      this.switchFormStep(1, 2);
    });

    btnNext2.addEventListener('click', () => {
      // Validate language selection
      const checkedLangs = document.querySelectorAll('input[name="languages"]:checked');
      if (checkedLangs.length === 0) {
        this.showToast('Selection Missing', 'Please check at least one language you can communicate in.', 'warning');
        return;
      }
      
      // Save Step 2 data
      this.state.formData.languages = Array.from(checkedLangs).map(cb => cb.value);
      this.state.formData.genderPref = document.querySelector('input[name="gender-pref"]:checked').value;
      this.state.formData.sizePref = document.querySelector('input[name="size-pref"]:checked').value;

      this.switchFormStep(2, 3);
    });

    btnPrev2.addEventListener('click', () => this.switchFormStep(2, 1));
    btnPrev3.addEventListener('click', () => this.switchFormStep(3, 2));

    // Social Identity verify simulators
    const btnGoogle = document.getElementById('btn-verify-google');
    const btnApple = document.getElementById('btn-verify-apple');
    const verificationStatus = document.getElementById('verification-status');
    const verifiedEmail = document.getElementById('verified-email');

    const handleVerify = (provider, email) => {
      this.state.formData.verified = true;
      this.state.formData.verifiedEmail = email;
      
      verificationStatus.classList.remove('hidden');
      verifiedEmail.textContent = email;
      this.showToast('Identity Verified', `Linked successfully to your verified ${provider} profile.`, 'success');
      
      this.checkPledgeCompletion();
    };

    btnGoogle.addEventListener('click', () => handleVerify('Google', 'alex.mercer@gmail.com'));
    btnApple.addEventListener('click', () => handleVerify('Apple', 'alex.traveler@icloud.com'));

    // Checkbox safety compliance validation
    const pledgeNoDating = document.getElementById('pledge-no-dating');
    const pledgeManners = document.getElementById('pledge-manners');
    const pledgePayment = document.getElementById('pledge-payment');

    [pledgeNoDating, pledgeManners, pledgePayment].forEach(cb => {
      cb.addEventListener('change', () => this.checkPledgeCompletion());
    });

    btnSubmit.addEventListener('click', () => this.startMatchingProcess());
  }

  switchFormStep(fromStep, toStep) {
    // Hide active step content
    document.getElementById(`step-${fromStep}-content`).classList.remove('active');
    // Show new step content
    document.getElementById(`step-${toStep}-content`).classList.add('active');

    // Update progress badges
    const steps = document.querySelectorAll('.progress-step');
    steps.forEach((step, idx) => {
      if (idx < toStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });
  }

  checkPledgeCompletion() {
    const pledgeNoDating = document.getElementById('pledge-no-dating').checked;
    const pledgeManners = document.getElementById('pledge-manners').checked;
    const pledgePayment = document.getElementById('pledge-payment').checked;
    const isVerified = this.state.formData.verified;
    const btnSubmit = document.getElementById('btn-submit-matching');

    if (pledgeNoDating && pledgeManners && pledgePayment && isVerified) {
      btnSubmit.removeAttribute('disabled');
    } else {
      btnSubmit.setAttribute('disabled', 'true');
    }
  }

  // ==========================================================================
  // Screen 3: Matching Simulator Process
  // ==========================================================================
  startMatchingProcess() {
    this.changeScreen('matching-loading');
    
    // Set matching info text
    document.getElementById('match-load-location').textContent = this.state.formData.location;
    document.getElementById('match-load-food').textContent = this.state.formData.food;

    const logContainer = document.getElementById('matching-logs-container');
    const matesPreview = document.getElementById('matches-preview-grid');
    logContainer.innerHTML = '';
    matesPreview.innerHTML = '';

    const logs = [
      { text: 'Scanning local hotspot logs...', delay: 500 },
      { text: 'Filtering active tables near target zone...', delay: 1300 },
      { text: 'Found dining requests matching food preferences...', delay: 2000 },
      { text: 'Analyzing language compatibility matrix...', delay: 2800 },
      { text: 'Evaluating profile manners index (Han-Sang table etiquette check)...', delay: 3500 },
      { text: 'Verifying compliance with strict No-Dating guidelines...', delay: 4200 },
      { text: 'Optimal table match found! Securing dining slots...', delay: 4900 }
    ];

    // Play logs step by step
    logs.forEach(log => {
      setTimeout(() => {
        const entry = document.createElement('div');
        entry.className = 'log-entry active';
        entry.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${log.text}`;
        
        // Mark previous active entries as done
        const activeLogs = logContainer.querySelectorAll('.log-entry.active');
        activeLogs.forEach(l => {
          l.classList.remove('active');
          l.querySelector('i').className = 'fa-solid fa-check text-green';
        });

        logContainer.appendChild(entry);
        logContainer.scrollTop = logContainer.scrollHeight;
      }, log.delay);
    });

    // Populate and pop in matched profile previews
    const targetSize = this.state.formData.sizePref === '3-4' ? 4 : 6;
    const availableMates = [...this.db.mates];
    
    // Select matched mates (excluding user, local host prioritized)
    const selectedMates = [];
    
    // Always include Minho as local host if available
    const localIdx = availableMates.findIndex(m => m.name === 'Minho');
    if (localIdx > -1) {
      selectedMates.push(availableMates.splice(localIdx, 1)[0]);
    }

    // Shuffle and pick remaining mates based on target size
    availableMates.sort(() => 0.5 - Math.random());
    while (selectedMates.length < targetSize - 1 && availableMates.length > 0) {
      selectedMates.push(availableMates.pop());
    }

    this.state.currentMatch.mates = selectedMates;
    this.state.currentMatch.size = targetSize;

    // Set restaurant details based on location and food
    const restData = this.db.restaurants[this.state.formData.location][this.state.formData.food];
    this.state.currentMatch.restaurantName = restData.name;
    this.state.currentMatch.restaurantLoc = `${this.state.formData.location}, Seoul`;
    this.state.currentMatch.restaurantAddress = restData.address;
    this.state.currentMatch.stationExit = restData.exit;

    // Settlement calculation
    const baseCost = restData.basePrice;
    const serviceFee = 8000;
    const totalWon = baseCost + serviceFee;
    const splitWon = Math.ceil(totalWon / targetSize);
    // Rough currency rate (e.g. 1 USD = 1330 KRW)
    const splitUsd = parseFloat((splitWon / 1333).toFixed(2));

    this.state.currentMatch.foodCostWon = baseCost;
    this.state.currentMatch.feeWon = serviceFee;
    this.state.currentMatch.totalWon = totalWon;
    this.state.currentMatch.splitPriceWon = splitWon;
    this.state.currentMatch.splitPriceUsd = splitUsd;

    // Pop in matched avatars sequentially
    selectedMates.forEach((mate, i) => {
      setTimeout(() => {
        const isLocalHost = mate.name === 'Minho';
        const card = document.createElement('div');
        card.className = 'preview-mate-card';
        card.innerHTML = `
          <div class="preview-avatar ${mate.verified ? 'verified' : ''} ${isLocalHost ? 'local-host' : ''}">
            ${mate.avatar}
          </div>
          <div class="preview-name">${mate.name} ${isLocalHost ? '<span class="local-host-badge">Local Host</span>' : ''}</div>
          <div class="preview-rating">
            <i class="fa-solid fa-star"></i>
            <span>${mate.rating} Manners</span>
          </div>
        `;
        matesPreview.appendChild(card);
      }, 1000 + (i * 1200));
    });

    // Move to checkout screen when complete
    setTimeout(() => {
      this.renderCheckoutScreen();
      this.changeScreen('checkout');
    }, 5500);
  }

  // ==========================================================================
  // Screen 4: Pre-Settlement Checkout
  // ==========================================================================
  renderCheckoutScreen() {
    const match = this.state.currentMatch;

    document.getElementById('chk-restaurant-name').textContent = match.restaurantName;
    document.getElementById('chk-restaurant-loc').textContent = match.restaurantLoc;
    
    // Populating mini avatar list
    const avatarList = document.getElementById('chk-mates-list');
    avatarList.innerHTML = `<div class="mini-avatar" style="background-color: var(--primary); color: var(--bg-primary); z-index: 10;">A</div>`;
    match.mates.forEach((m, idx) => {
      const el = document.createElement('div');
      el.className = 'mini-avatar';
      el.style.zIndex = 9 - idx;
      el.textContent = m.avatar;
      avatarList.appendChild(el);
    });

    // Populate billing breakdown
    document.getElementById('chk-item-name').textContent = `${this.state.formData.food} Base Table Set`;
    document.getElementById('chk-item-price').textContent = `₩${match.foodCostWon.toLocaleString()}`;
    document.getElementById('chk-total-price').textContent = `₩${match.totalWon.toLocaleString()}`;
    document.getElementById('chk-split-count').textContent = `${match.size} People`;
    document.getElementById('chk-split-price').textContent = `₩${match.splitPriceWon.toLocaleString()} / person`;
    document.getElementById('chk-final-price').innerHTML = `$${match.splitPriceUsd.toFixed(2)} <small>(₩${match.splitPriceWon.toLocaleString()})</small>`;
    
    // Set primary button text
    document.getElementById('btn-confirm-payment').innerHTML = `Pay $${match.splitPriceUsd.toFixed(2)} & Secure Table <i class="fa-solid fa-lock"></i>`;
  }

  bindCheckoutActions() {
    // Payment method selector
    const methodOpts = document.querySelectorAll('.pay-method-opt');
    methodOpts.forEach(opt => {
      opt.addEventListener('click', () => {
        const method = opt.getAttribute('data-method');
        
        methodOpts.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');

        // Hide all fields, show target fields
        document.getElementById('card-fields').classList.add('hidden');
        document.getElementById('paypal-fields').classList.add('hidden');
        document.getElementById('apple-fields').classList.add('hidden');

        document.getElementById(`${method}-fields`).classList.remove('hidden');
      });
    });

    // Confirm Payment
    const btnPay = document.getElementById('btn-confirm-payment');
    const nodatingConfirm = document.getElementById('chk-confirm-nodating');

    btnPay.addEventListener('click', () => {
      if (!nodatingConfirm.checked) {
        this.showToast('Agreement Required', 'You must reaffirm your compliance with our strict No-Dating Policy to secure booking.', 'warning');
        return;
      }

      // Start fake payment processing spinner
      btnPay.setAttribute('disabled', 'true');
      btnPay.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processing Pre-Authorization...`;

      setTimeout(() => {
        // Successful mock payment
        this.showToast('Payment Captured', `Successfully pre-authorized $${this.state.currentMatch.splitPriceUsd} with credit card.`, 'success');
        this.state.completedMeals += 1;
        this.renderTicketScreen();
        this.changeScreen('ticket-center');
        
        // Start simulated chat group interactions
        this.startSimulatedChat();
      }, 2000);
    });
  }

  // ==========================================================================
  // Screen 5: Ticket Center, Dining Pass & Chat room
  // ==========================================================================
  renderTicketScreen() {
    const match = this.state.currentMatch;
    
    // Passenger and location bindings
    document.getElementById('ticket-user-name').textContent = `Alex (Me) + ${match.size - 1} Mates`;
    document.getElementById('ticket-food-name').textContent = `${this.state.formData.food} Dining Session`;
    document.getElementById('ticket-restaurant-name').textContent = match.restaurantName;
    document.getElementById('ticket-area-name').textContent = match.stationExit;
    document.getElementById('ticket-time-val').textContent = `${this.state.formData.time} Tonight`;
    document.getElementById('ticket-address-text').textContent = match.restaurantAddress;

    document.getElementById('map-restaurant-label').textContent = match.restaurantName;
    document.getElementById('map-walk-label').innerHTML = `<i class="fa-solid fa-person-walking"></i> 5 min walk from ${match.stationExit}`;

    // QR Code generation
    const serial = `TM-${100 + Math.floor(Math.random() * 900)}-${this.state.formData.location.toUpperCase()}`;
    document.getElementById('ticket-serial-val').textContent = serial;

    // Detailed matched mates panel list
    const detailList = document.getElementById('ticket-mates-detail');
    detailList.innerHTML = '';
    
    match.mates.forEach(m => {
      const isLocalHost = m.name === 'Minho';
      const row = document.createElement('div');
      row.className = 'mate-detail-row';
      row.innerHTML = `
        <div class="mate-info-left">
          <div class="mate-avatar-med verified ${isLocalHost ? 'local-host' : ''}">${m.avatar}</div>
          <div class="mate-name-lang">
            <span class="mate-name-text">${m.name} (${m.country}) ${isLocalHost ? '<span class="local-host-badge">Local Host</span>' : ''}</span>
            <span class="mate-lang-text">Speaks: ${m.lang}</span>
          </div>
        </div>
        <div class="mate-badge-right">
          <span class="manners-index-score">${m.rating}</span>
          <span class="manners-label-small">Manners Index</span>
        </div>
      `;
      detailList.appendChild(row);
    });

    // Populate Report modal selectors
    const selectReportUser = document.getElementById('report-select-user');
    selectReportUser.innerHTML = '';
    match.mates.forEach(m => {
      const opt = document.createElement('option');
      opt.value = m.name;
      opt.textContent = `${m.name} (${m.country})`;
      selectReportUser.appendChild(opt);
    });

    // Guide slides customization based on selected food
    const guideTitle = document.getElementById('guide-slide-title');
    const guideTips = document.getElementById('guide-slide-tips');
    
    if (this.state.formData.food === 'Samgyeopsal') {
      guideTitle.textContent = 'Samgyeopsal BBQ Guide';
      guideTips.innerHTML = `
        <li><span class="step-num">1</span> Let the grill get hot before laying down pork belly strips.</li>
        <li><span class="step-num">2</span> Flip the pork only once or twice to lock in the meat juices.</li>
        <li><span class="step-num">3</span> <strong>The Ssam Rule:</strong> Take lettuce, add garlic, grilled meat, ssamjang, fold it, and eat in ONE BITE. Never bite it in half!</li>
      `;
    } else if (this.state.formData.food === 'Dakgalbi') {
      guideTitle.textContent = 'Dakgalbi Stir-fry Guide';
      guideTips.innerHTML = `
        <li><span class="step-num">1</span> <strong>Leave Stirring to Host:</strong> The restaurant staff usually does the mixing. Only stir if they ask!</li>
        <li><span class="step-num">2</span> <strong>Fried Rice (Bokkeumbap):</strong> Save some chicken and cabbage at the end. Order "bokkeumbap" to mix rice, seaweed, and sesame oil in the pan!</li>
        <li><span class="step-num">3</span> <strong>Cheese Option:</strong> Ask table mates if they want cheese. Melted cheese down the center of the pan is amazing.</li>
      `;
    } else {
      guideTitle.textContent = 'Gamjatang Hot Pot Guide';
      guideTips.innerHTML = `
        <li><span class="step-num">1</span> <strong>Separate Bones:</strong> Transfer the pork spine bones to your plate and pick the meat off gently using chopsticks or your fingers.</li>
        <li><span class="step-num">2</span> <strong>Sauce Dipping:</strong> Dip the tender meat in the yellow mustard/wasabi sauce provided. It cuts the spice and grease.</li>
        <li><span class="step-num">3</span> <strong>Noodle addition (Sari):</strong> After eating the main pork, boil Ramen or Sujebi (hand-pulled dough) in the remaining broth.</li>
      `;
    }
  }

  bindTicketActions() {
    // Copy address button helper
    const btnCopy = document.getElementById('btn-copy-address');
    btnCopy.addEventListener('click', () => {
      const addressText = this.state.currentMatch.restaurantAddress;
      navigator.clipboard.writeText(addressText).then(() => {
        this.showToast('Copied Address', 'Restaurant address copied to clipboard. Paste into Naver Map or KakaoMap!', 'info');
      }).catch(err => {
        console.error('Failed to copy text', err);
      });
    });

    // Custom Carousel Navigation
    const slides = document.querySelectorAll('.guide-slide');
    const dots = document.querySelectorAll('#carousel-dots .dot');
    const btnPrev = document.getElementById('btn-prev-slide');
    const btnNext = document.getElementById('btn-next-slide');

    const updateCarousel = (index) => {
      this.state.carouselIndex = index;
      slides.forEach((slide, i) => {
        if (i === index) slide.classList.add('active');
        else slide.classList.remove('active');
      });
      dots.forEach((dot, i) => {
        if (i === index) dot.classList.add('active');
        else dot.classList.remove('active');
      });
    };

    btnPrev.addEventListener('click', () => {
      let idx = this.state.carouselIndex - 1;
      if (idx < 0) idx = slides.length - 1;
      updateCarousel(idx);
    });

    btnNext.addEventListener('click', () => {
      let idx = this.state.carouselIndex + 1;
      if (idx >= slides.length) idx = 0;
      updateCarousel(idx);
    });

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        updateCarousel(i);
      });
    });

    // Chat submit logic
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatBox = document.getElementById('chat-messages-box');

    chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;

      // Add user message
      this.addChatMessage('Alex (Me)', text, 'outgoing');
      chatInput.value = '';

      // Auto reply simulation after 1.5 seconds
      setTimeout(() => {
        const replies = [
          "Nice! That works for me too.",
          "Awesome. See you soon at the table!",
          "Yes! Can't wait for pork belly.",
          "I will reach around 7:25 PM.",
          "See you tonight!"
        ];
        // Select random mate from match list
        const mate = this.state.currentMatch.mates[Math.floor(Math.random() * this.state.currentMatch.mates.length)];
        const replyText = replies[Math.floor(Math.random() * replies.length)];
        this.addChatMessage(mate.name, replyText, 'incoming');
      }, 1500);
    });
  }

  // ==========================================================================
  // Chat Room Simulation Logic
  // ==========================================================================
  startSimulatedChat() {
    const chatBox = document.getElementById('chat-messages-box');
    chatBox.innerHTML = '';

    // Add initial system message
    this.addChatMessage('System', 'Welcome to Table MATE-B4 Group Chat. Strict safety rules active. Report dating approaches instantly.', 'system');

    if (this.state.activeChatInterval) {
      clearInterval(this.state.activeChatInterval);
    }

    let templateIdx = 0;
    const templates = this.db.chatTemplates;

    // Send initial simulated messages sequentially
    const sendSimMessage = () => {
      if (templateIdx < templates.length) {
        const msg = templates[templateIdx];
        this.addChatMessage(msg.sender, msg.text, 'incoming');
        templateIdx++;
        // Queue next one with variation
        setTimeout(sendSimMessage, 2000 + Math.random() * 2000);
      }
    };

    setTimeout(sendSimMessage, 1500);
  }

  addChatMessage(sender, text, type) {
    const chatBox = document.getElementById('chat-messages-box');
    const msg = document.createElement('div');
    
    if (type === 'system') {
      msg.className = 'message system';
      msg.innerHTML = `<div class="system-bubble">${text}</div>`;
    } else {
      const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      msg.className = `message ${type}`;
      msg.innerHTML = `
        <span class="message-sender">${sender}</span>
        <div class="message-bubble">${text}</div>
        <span class="message-time">${time}</span>
      `;
    }

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  // ==========================================================================
  // Screen 7: Profile Dashboard
  // ==========================================================================
  renderProfileDashboard() {
    document.getElementById('profile-completed-meals').textContent = this.state.completedMeals;
    document.getElementById('profile-manners-idx').textContent = `${this.state.mannersIndex.toFixed(1)}%`;
    document.getElementById('profile-reports-count').textContent = this.state.safetyReports;
    document.getElementById('profile-email-val').textContent = this.state.formData.verifiedEmail || 'alex.traveler@gmail.com';
    document.getElementById('nav-profile-name').textContent = this.state.formData.verifiedEmail ? 'Alex' : 'Guest';
  }

  bindDashboardActions() {
    const btnReport = document.getElementById('btn-dashboard-report');
    btnReport.addEventListener('click', () => {
      this.openModal('report-user');
    });
  }

  // ==========================================================================
  // Modals & Report Submissions
  // ==========================================================================
  bindModals() {
    const btnCloseSafety = document.getElementById('btn-close-safety-modal');
    const btnAgreeClose = document.getElementById('btn-agree-close-modal');
    const btnCloseReport = document.getElementById('btn-close-report-modal');
    const btnCancelReport = document.getElementById('btn-cancel-report');
    const btnSubmitReport = document.getElementById('btn-submit-report');
    
    const btnChatReport = document.getElementById('btn-chat-report');

    // Close Safety Modal
    [btnCloseSafety, btnAgreeClose].forEach(btn => {
      btn.addEventListener('click', () => this.closeModal('safety-info'));
    });

    // Close Report Modal
    [btnCloseReport, btnCancelReport].forEach(btn => {
      btn.addEventListener('click', () => this.closeModal('report-user'));
    });

    // Open Report Modal from Chat Room
    btnChatReport.addEventListener('click', () => {
      this.openModal('report-user');
    });

    // Submit Simulated Report
    btnSubmitReport.addEventListener('click', () => {
      const selectedUser = document.getElementById('report-select-user').value;
      const details = document.getElementById('report-details').value.trim();
      const reasonType = document.querySelector('input[name="report-reason"]:checked').value;

      if (!details) {
        this.showToast('Details Required', 'Please provide detailed evidence or description of the incident.', 'warning');
        return;
      }

      this.closeModal('report-user');
      
      // Update statistics
      this.state.safetyReports += 1;
      this.showToast('Incident Report Filed', `Report against ${selectedUser} has been recorded. Admin investigation initiated.`, 'danger');
      
      // Add system note in chat
      if (this.state.currentScreen === 'ticket-center') {
        this.addChatMessage('System Alert', `A safety report has been filed against a table participant. Verification logs are under review.`, 'system');
      }

      // Reset fields
      document.getElementById('report-details').value = '';
    });
  }

  openModal(modalId) {
    document.getElementById(`modal-${modalId}`).classList.add('active');
  }

  closeModal(modalId) {
    document.getElementById(`modal-${modalId}`).classList.remove('active');
  }

  // ==========================================================================
  // UPDATED: Interactive User Journey Map & Live Rooms Logic
  // ==========================================================================
  bindJourneyMapActions() {
    const nodes = document.querySelectorAll('.journey-step-node');
    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const stepIdx = parseInt(node.getAttribute('data-journey-step'));
        this.renderJourneyStep(stepIdx);
      });
    });
  }

  renderJourneyStep(index) {
    const steps = this.db.journeySteps;
    const step = steps[index];
    if (!step) return;

    // Toggle active timeline nodes
    const nodes = document.querySelectorAll('.journey-step-node');
    nodes.forEach((node, i) => {
      if (i === index) node.classList.add('active');
      else node.classList.remove('active');
    });

    // Toggle active timeline lines
    const lines = document.querySelectorAll('.journey-line');
    lines.forEach((line, i) => {
      if (i < index) line.classList.add('active');
      else line.classList.remove('active');
    });

    // Update details panel with fade transition
    const detailsBox = document.getElementById('journey-details-box');
    detailsBox.style.opacity = '0';
    detailsBox.style.transform = 'translateY(10px)';

    setTimeout(() => {
      document.getElementById('journey-step-title').textContent = step.title;
      document.getElementById('journey-persona-thought').innerHTML = step.thought;
      document.getElementById('journey-solution-text').textContent = step.solution;
      
      const visual = document.getElementById('journey-visual-bg');
      visual.style.backgroundImage = `linear-gradient(to bottom, rgba(8, 12, 20, 0.2), rgba(8, 12, 20, 0.9)), url('${step.visual}')`;

      // Update speaker name/emotion colors based on steps
      const speakers = ['Alex (USA)', 'Alex (USA)', 'Alex (USA)', 'Alex (USA)'];
      const emotions = [
        'Anxious / Hungry <i class="fa-regular fa-face-frown"></i>',
        'Nervous / Hopeful <i class="fa-regular fa-face-smile"></i>',
        'Excited / Clueless <i class="fa-regular fa-face-grin-stars"></i>',
        'Happy / Content <i class="fa-regular fa-face-laugh-beam"></i>'
      ];
      
      const headerEl = detailsBox.querySelector('.thought-bubble-header');
      headerEl.innerHTML = `
        <span class="bubble-speaker">${speakers[index]}</span>
        <span class="bubble-emotion">${emotions[index]}</span>
      `;

      detailsBox.style.opacity = '1';
      detailsBox.style.transform = 'translateY(0)';
    }, 200);
  }

  bindLiveRoomsActions() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        this.renderLiveRooms(filter);
      });
    });
  }

  renderLiveRooms(filter) {
    const container = document.getElementById('rooms-grid-container');
    if (!container) return;

    container.innerHTML = '';

    const rooms = this.db.rooms;
    const filtered = filter === 'all' ? rooms : rooms.filter(r => r.food === filter);

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="glass-panel text-center w-full p-8" style="grid-column: 1 / -1;">
          <p class="text-muted"><i class="fa-regular fa-calendar-xmark" style="font-size: 2rem; display: block; margin-bottom: 1rem; color: var(--secondary);"></i> No active rooms matching this filter. Try creating a new table!</p>
        </div>
      `;
      return;
    }

    filtered.forEach(room => {
      const percentage = (room.current / room.capacity) * 100;
      const card = document.createElement('div');
      card.className = 'room-card animate-fade-in';
      card.innerHTML = `
        <div class="room-header">
          <span class="room-food-tag"><i class="fa-solid fa-utensils"></i> ${room.food}</span>
          <span class="room-capacity">${room.current}/${room.capacity} Joined</span>
        </div>
        <h3 class="room-title">"${room.title}"</h3>
        <div class="room-meta-info">
          <div class="room-meta-item"><i class="fa-solid fa-location-dot"></i> <span>Location: ${room.location}</span></div>
          <div class="room-meta-item"><i class="fa-regular fa-clock"></i> <span>Time: ${room.time} Tonight</span></div>
          <div class="room-meta-item"><i class="fa-solid fa-language"></i> <span>Languages: ${room.languages.join(', ')}</span></div>
          <div class="room-meta-item"><i class="fa-solid fa-user-shield"></i> <span>Host: ${room.hostName} (${room.hostType})</span></div>
        </div>
        <div class="room-capacity-bar-container">
          <div class="room-capacity-bar" style="width: ${percentage}%"></div>
        </div>
        <button class="btn btn-primary btn-block btn-join-room-card" data-room-id="${room.id}">
          Join Table <i class="fa-solid fa-door-open"></i>
        </button>
      `;

      // Attach button click event
      const joinBtn = card.querySelector('.btn-join-room-card');
      joinBtn.addEventListener('click', () => {
        this.joinSpecificRoom(room);
      });

      container.appendChild(card);
    });
  }

  joinSpecificRoom(room) {
    // Set form data according to this room
    this.state.formData.location = room.location;
    this.state.formData.food = room.food;
    this.state.formData.time = room.time;
    this.state.formData.languages = room.languages;
    
    // Auto populate selectors
    this.selectOptionCard('location-opt', room.location);
    this.selectOptionCard('food-opt', room.food);
    
    // Skip to step 3 (Safety Pledge & Identity check)
    this.changeScreen('matching-form');
    this.switchFormStep(1, 3);
    
    // Auto verify as guest to ease progress
    if (!this.state.formData.verified) {
      this.state.formData.verified = true;
      this.state.formData.verifiedEmail = 'alex.traveler@gmail.com';
      document.getElementById('verification-status').classList.remove('hidden');
      document.getElementById('verified-email').textContent = 'alex.traveler@gmail.com';
    }

    this.checkPledgeCompletion();

    this.showToast('Joined Dining Room', `Secured a pending slot for "${room.title}". Please agree to safety terms and submit.`, 'success');
  }
}

// Instantiate the application
const app = new TableMateApp();
window.app = app;
