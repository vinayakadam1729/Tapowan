// ==========================================================================
// GRAM PANCHAYAT TAPOWAN - INTERACTIVE ENGINE
// तपोवन ग्रामपंचायत पोर्टल स्क्रिप्ट
// ==========================================================================

let currentLang = 'mr';
let currentFontSize = 16;

// Mock database for tracking applications
const applicationsDb = {
  'TAP-SRV-1021': {
    name: 'रमेश विष्णू देशमुख',
    service: 'जन्म प्रमाणपत्र (Birth Certificate)',
    date: '10/10/2026',
    status: 4, // 1: Submitted, 2: Verification, 3: Approved, 4: Ready
    statusText: 'दाखला तयार आहे (Ready for Collection/Download)'
  },
  'TAP-SRV-2045': {
    name: 'सविता बाबाराव पाटील',
    service: 'नमुना ८ घरपट्टी उतारा (Property Assessment Extract)',
    date: '12/10/2026',
    status: 3,
    statusText: 'ग्रामसेवक पडताळणी पूर्ण, मंजुरी प्रक्रियेत (Under Approval)'
  },
  'TAP-SRV-3011': {
    name: 'अमोल सुरेश जाधव',
    service: 'रहिवासी दाखला (Residence Certificate)',
    date: '13/10/2026',
    status: 2,
    statusText: 'कागदपत्र पडताळणी सुरू आहे (Document Verification in Progress)'
  }
};

// Mock database for complaints
const grievancesDb = {
  'GRV-TAP-101': {
    category: 'दिवाबत्ती (Streetlight)',
    ward: 'प्रभाग क्र. २',
    status: 'निराकरण पूर्ण (Resolved)',
    date: '08/10/2026',
    remarks: 'नवीन LED दिवा बसवण्यात आला आहे.'
  },
  'GRV-TAP-102': {
    category: 'पाणी पुरवठा (Water Supply)',
    ward: 'प्रभाग क्र. ४',
    status: 'प्रगतीपथावर (In Progress)',
    date: '12/10/2026',
    remarks: 'पाईपलाईन दुरुस्तीचे काम सुरू आहे. संध्याकाळपर्यंत पाणीपुरवठा सुरळीत होईल.'
  }
};

const APPLICATIONS_STORAGE_KEY = 'tapowan_applications_v1';

function escapeHtml(val) {
  return String(val == null ? '' : val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function loadSavedApplications() {
  try {
    const raw = localStorage.getItem(APPLICATIONS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const safeList = Array.isArray(list) ? list : [];
    syncApplicationsToTrackingDb(safeList);
    updateApplicationsBadgeCount(safeList);
    return safeList;
  } catch (err) {
    console.error('Error loading saved applications:', err);
    return [];
  }
}

function saveApplicationsList(list) {
  try {
    localStorage.setItem(APPLICATIONS_STORAGE_KEY, JSON.stringify(list));
    syncApplicationsToTrackingDb(list);
    updateApplicationsBadgeCount(list);
  } catch (err) {
    console.error('Error saving applications:', err);
  }
}

function addApplicationRecord(record) {
  const list = loadSavedApplications();
  list.unshift(record);
  saveApplicationsList(list);
}

function syncApplicationsToTrackingDb(list) {
  list.forEach(app => {
    const isSuccess = app.status === 'success';
    applicationsDb[app.id] = {
      name: app.name,
      service: app.service,
      date: app.date,
      status: isSuccess ? 4 : 1,
      statusText: isSuccess
        ? 'दाखला तयार आहे (Success - Ready for Collection)'
        : 'अर्जाची नोंद झाली आहे (Submitted via WhatsApp)'
    };
  });
}

function updateApplicationsBadgeCount(listArg) {
  const list = Array.isArray(listArg) ? listArg : loadSavedApplications();
  const pendingCount = list.filter(a => a.status !== 'success').length;
  const totalCount = list.length;

  const badgeText = pendingCount > 0 ? `${pendingCount} नवीन / ${totalCount}` : `${totalCount}`;
  const mainBadge = document.getElementById('allAppsCountBadge');
  if (mainBadge) mainBadge.textContent = badgeText;

  const floatBadge = document.getElementById('floatAppsCountBadge');
  if (floatBadge) floatBadge.textContent = totalCount;

  const tabBadge = document.getElementById('tabAppsCountBadge');
  if (tabBadge) tabBadge.textContent = totalCount;
}

document.addEventListener('DOMContentLoaded', () => {
  loadSavedApplications();
  initLanguage();
  initAccessibility();
  initNavigation();
  initServiceTabs();
  initSchemeFilters();
  initModals();
  initTaxCalculator();
  initBeneficiarySearch();
  initSchemeAssistant();
  initGrievanceForm();
  initTrackingSystems();
});

/* ==========================================================================
   LANGUAGE TOGGLE
   ========================================================================== */
function initLanguage() {
  const langBtn = document.getElementById('langSwitchBtn');
  if (!langBtn) return;

  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'mr' ? 'en' : 'mr';
    updateLanguage(currentLang);
  });
}

function updateLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  const langBtn = document.getElementById('langSwitchBtn');
  if (langBtn) {
    langBtn.innerHTML = `🌐 ${dict.langBtn}`;
  }

  showToast(lang === 'mr' ? 'मराठी भाषा निवडली आहे' : 'English language selected');
}

/* ==========================================================================
   ACCESSIBILITY: FONT SIZE & HIGH CONTRAST
   ========================================================================== */
function initAccessibility() {
  const fontDec = document.getElementById('fontDec');
  const fontNorm = document.getElementById('fontNorm');
  const fontInc = document.getElementById('fontInc');
  const contrastBtn = document.getElementById('contrastToggle');

  if (fontDec) {
    fontDec.addEventListener('click', () => {
      if (currentFontSize > 14) {
        currentFontSize -= 1;
        document.documentElement.style.fontSize = `${currentFontSize}px`;
      }
    });
  }

  if (fontNorm) {
    fontNorm.addEventListener('click', () => {
      currentFontSize = 16;
      document.documentElement.style.fontSize = '16px';
    });
  }

  if (fontInc) {
    fontInc.addEventListener('click', () => {
      if (currentFontSize < 20) {
        currentFontSize += 1;
        document.documentElement.style.fontSize = `${currentFontSize}px`;
      }
    });
  }

  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      const isHc = document.body.classList.contains('high-contrast');
      showToast(isHc ? 'हाय कॉन्ट्रास्ट मोड सक्रिय' : 'सामान्य मोड');
    });
  }
}

/* ==========================================================================
   MOBILE MENU NAVIGATION
   ========================================================================== */
function initNavigation() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navList = document.getElementById('navLinksList');

  if (toggleBtn && navList) {
    toggleBtn.addEventListener('click', () => {
      navList.classList.toggle('open');
    });

    document.querySelectorAll('.nav-link-item a').forEach(link => {
      link.addEventListener('click', () => {
        navList.classList.remove('open');
      });
    });
  }
}

/* ==========================================================================
   SERVICE CATEGORY TABS
   ========================================================================== */
function initServiceTabs() {
  const tabBtns = document.querySelectorAll('.service-tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   SCHEME CATEGORY FILTERS
   ========================================================================== */
function initSchemeFilters() {
  const filterBtns = document.querySelectorAll('.scheme-filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.getAttribute('data-category');
      const schemeCards = document.querySelectorAll('.scheme-card');

      schemeCards.forEach(card => {
        const cardCategories = (card.getAttribute('data-category') || '').split(' ');
        if (cat === 'all' || cardCategories.includes(cat)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   MODAL WINDOW CONTROLLERS
   ========================================================================== */
function initModals() {
  const serviceForm = document.getElementById('serviceApplicationForm');

  // Delegated click handler for apply service buttons (both static & dynamic cards)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-apply-service');
    if (btn) {
      const serviceName = btn.getAttribute('data-service-name') || 'नागरी सेवा अर्ज';
      const inputHidden = document.getElementById('modalServiceNameInput');
      const titleSpan = document.getElementById('modalServiceTitle');

      if (inputHidden) inputHidden.value = serviceName;
      if (titleSpan) titleSpan.textContent = serviceName;

      // Reset previous receipt
      const receiptBox = document.getElementById('applicationReceiptResult');
      if (receiptBox) receiptBox.style.display = 'none';
      if (serviceForm) {
        serviceForm.style.display = 'block';
        serviceForm.reset();
      }

      openModal('serviceApplyModal');
    }

    // Delegated click handler for modal close buttons
    const closeBtn = e.target.closest('.modal-close-btn');
    if (closeBtn) {
      closeAllModals();
    }
  });

  // Close modal when clicking outside dialog
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  // Handle Application Submit -> Redirect to WhatsApp (7276700572)
  if (serviceForm) {
    serviceForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const applicantName = document.getElementById('appApplicantName').value.trim();
      const mobile = document.getElementById('appMobile').value.trim();
      const aadhaar = (document.getElementById('appAadhaar')?.value || '').trim();
      const ward = document.getElementById('appWard').value;
      const address = (document.getElementById('appAddress')?.value || '').trim();
      const purpose = (document.getElementById('appPurpose')?.value || '').trim();
      const serviceName = document.getElementById('modalServiceNameInput').value || 'नागरी सेवा अर्ज';
      const fileInput = document.getElementById('appFile');
      const attachedFileName = fileInput && fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';

      if (!applicantName || !mobile || !aadhaar || !address) {
        alert(currentLang === 'mr' ? 'कृपया आवश्यक सर्व माहिती भरा' : 'Please fill all required fields');
        return;
      }

      // Generate Reference Number
      const randomId = 'TAP-SRV-' + Math.floor(1000 + Math.random() * 9000);
      const currentDate = new Date().toLocaleDateString('en-GB');

      // Save persistently into localStorage + live tracking DB
      addApplicationRecord({
        id: randomId,
        service: serviceName,
        name: applicantName,
        mobile: mobile,
        aadhaar: aadhaar,
        ward: ward,
        address: address,
        purpose: purpose,
        attachedFileName: attachedFileName,
        date: currentDate,
        createdAt: new Date().toISOString(),
        status: 'pending',
        statusText: 'अर्जाची नोंद झाली आहे (Submitted via WhatsApp)'
      });

      // Build WhatsApp Redirect URL (91 + 7276700572)
      const whatsappLines = [
        '🏛️ *ग्रामपंचायत तपोवन - ऑनलाइन नागरी सेवा / दाखला अर्ज*',
        '----------------------------------',
        `🆔 *अर्ज संदर्भ क्र. (Ref ID):* ${randomId}`,
        `📅 *तारीख (Date):* ${currentDate}`,
        `📄 *सेवा / दाखला (Service):* ${serviceName}`,
        `👤 *अर्जदाराचे नाव (Name):* ${applicantName}`,
        `📱 *मोबाईल क्र. (Mobile):* ${mobile}`,
        `🪪 *आधार क्र. (Aadhaar):* ${aadhaar}`,
        `🏘️ *प्रभाग क्र. (Ward):* प्रभाग ${ward}`,
        `🏠 *पत्ता (Address):* ${address}`,
        `📝 *कारण / शेरा (Purpose):* ${purpose || 'लागू नाही'}`
      ];
      if (attachedFileName) {
        whatsappLines.push(`📎 *कागदपत्र फाईल:* ${attachedFileName} (कृपया येथे व्हॉट्सॲपवर पाठवा)`);
      }
      whatsappLines.push('----------------------------------');
      whatsappLines.push('कृपया माझ्या अर्जावर पुढील कार्यवाही करावी, ही विनंती.');

      const whatsappUrl = `https://wa.me/917276700572?text=${encodeURIComponent(whatsappLines.join('\n'))}`;

      // Show Receipt with direct WhatsApp button
      serviceForm.style.display = 'none';
      const receiptBox = document.getElementById('applicationReceiptResult');
      if (receiptBox) {
        receiptBox.innerHTML = `
          <div class="receipt-box">
            <div class="receipt-header">
              <h4>ग्रामपंचायत तपोवन • पावती (Receipt)</h4>
              <p>अधिकृत ई-सेवा पोचपावती (Official E-Governance Acknowledgment)</p>
            </div>
            <div class="receipt-details-grid">
              <div class="receipt-item">
                <strong>अर्ज संदर्भ क्र. (Ref ID):</strong>
                <span style="font-size: 1.15rem; font-weight:800; color:#1e40af;">${escapeHtml(randomId)}</span>
              </div>
              <div class="receipt-item">
                <strong>अर्जाची तारीख (Date):</strong>
                <span>${escapeHtml(currentDate)}</span>
              </div>
              <div class="receipt-item">
                <strong>अर्जदाराचे नाव (Applicant):</strong>
                <span>${escapeHtml(applicantName)}</span>
              </div>
              <div class="receipt-item">
                <strong>मोबाईल (Mobile):</strong>
                <span>${escapeHtml(mobile)}</span>
              </div>
              <div class="receipt-item">
                <strong>सेवेचे नाव (Service):</strong>
                <span>${escapeHtml(serviceName)}</span>
              </div>
              <div class="receipt-item">
                <strong>प्रभाग क्र. (Ward):</strong>
                <span>प्रभाग क्र. ${escapeHtml(ward)}</span>
              </div>
              <div class="receipt-item">
                <strong>पत्ता (Address):</strong>
                <span>${escapeHtml(address)}</span>
              </div>
              <div class="receipt-item">
                <strong>WhatsApp क्रमांक:</strong>
                <span>7276700572</span>
              </div>
            </div>
            <div style="margin-top: 1.25rem; padding: 0.75rem; background: #ecfdf5; border-radius: 6px; font-size: 0.82rem; color: #065f46;">
              ✓ आपला अर्ज ग्रामपंचायतीच्या अधिकृत WhatsApp (<strong>7276700572</strong>) वर पाठवला जात आहे. ३ कार्यालयीन दिवसांत दाखला तयार होईल.
            </div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; justify-content: flex-end; flex-wrap: wrap;">
              <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-green">💬 WhatsApp वर उघडा (7276700572)</a>
              <button class="btn btn-sm btn-outline-primary" onclick="window.print()">🖨️ पावती प्रिंट करा</button>
              <button class="btn btn-sm btn-primary" onclick="closeAllModals()">पूर्ण झाले (Done)</button>
            </div>
          </div>
        `;
        receiptBox.style.display = 'block';
      }

      showToast(`अर्ज दाखल! WhatsApp (7276700572) वर रीडायरेक्ट करत आहे...`);

      // Direct redirect to WhatsApp 7276700572 (not blocked by popup blockers)
      window.location.href = whatsappUrl;
    });
  }

  // Gallery Preview Modal (Delegated for dynamic Admin Gallery rendering)
  const galleryImg = document.getElementById('galleryPreviewImg');
  const galleryTitle = document.getElementById('galleryPreviewTitle');

  document.addEventListener('click', (e) => {
    if (e.target.closest('.admin-card-actions')) return;
    const item = e.target.closest('.gallery-thumbnail');
    if (item) {
      const imgEl = item.querySelector('img');
      const capEl = item.querySelector('.gallery-caption');
      const src = imgEl ? imgEl.getAttribute('src') : '';
      const caption = capEl ? capEl.textContent : '';

      if (galleryImg) galleryImg.src = src;
      if (galleryTitle) galleryTitle.textContent = caption;

      openModal('galleryPreviewModal');
    }
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.classList.remove('active');
  });
}

/* ==========================================================================
   APPLICATION & GRIEVANCE TRACKING SYSTEMS
   ========================================================================== */
function initTrackingSystems() {
  // Service Tracking
  const trackBtn = document.getElementById('btnTrackApplication');
  const trackInput = document.getElementById('trackAppInput');
  const trackModal = document.getElementById('trackingResultModal');
  const trackBody = document.getElementById('trackingModalContent');

  if (trackBtn && trackInput) {
    trackBtn.addEventListener('click', () => {
      const queryId = trackInput.value.trim().toUpperCase();
      if (!queryId) {
        alert(currentLang === 'mr' ? 'कृपया अर्ज संदर्भ क्रमांक टाका' : 'Please enter application ID');
        return;
      }

      const record = applicationsDb[queryId];
      if (!record) {
        alert(currentLang === 'mr' 
          ? `संदर्भ क्र. ${queryId} सापडला नाही. (उदा. TAP-SRV-1021 किंवा TAP-SRV-2045 तपासा)` 
          : `ID ${queryId} not found. (Try TAP-SRV-1021 or TAP-SRV-2045)`);
        return;
      }

      renderTrackingStepper(queryId, record, trackBody);
      openModal('trackingResultModal');
    });
  }

  // Grievance Tracking
  const trackGrvBtn = document.getElementById('btnTrackGrievance');
  const trackGrvInput = document.getElementById('trackGrievanceInput');

  if (trackGrvBtn && trackGrvInput) {
    trackGrvBtn.addEventListener('click', () => {
      const grvId = trackGrvInput.value.trim().toUpperCase();
      if (!grvId) {
        alert('कृपया तक्रार संदर्भ क्रमांक प्रविष्ट करा');
        return;
      }

      const rec = grievancesDb[grvId];
      if (!rec) {
        alert(`तक्रार क्र. ${grvId} सापडली नाही. (उदा. GRV-TAP-101 किंवा GRV-TAP-102 तपासा)`);
        return;
      }

      alert(`तक्रार क्रमांक: ${grvId}\nविषय: ${rec.category}\nप्रभाग: ${rec.ward}\nस्थिती: ${rec.status}\nशेरा: ${rec.remarks}`);
    });
  }
}

function renderTrackingStepper(id, rec, container) {
  if (!container) return;

  const steps = [
    { title: 'अर्जाची नोंद (Received)', desc: 'अर्ज पोर्टलवर प्राप्त झाला' },
    { title: 'कागदपत्र पडताळणी (Verification)', desc: 'ग्रामसेवक / लिपीक तपासणी' },
    { title: 'मंजुरी (Approval)', desc: 'ग्रामपंचायत अधिकृत मंजुरी' },
    { title: 'दाखला तयार (Ready to Issue)', desc: 'स्वाक्षरीसह दाखला तयार' }
  ];

  let stepsHtml = '';
  steps.forEach((step, idx) => {
    const stepNum = idx + 1;
    const isDone = stepNum <= rec.status;
    const isCurrent = stepNum === rec.status;

    stepsHtml += `
      <div style="display: flex; gap: 1rem; margin-bottom: 1.25rem; align-items: flex-start;">
        <div style="
          width: 32px; height: 32px; border-radius: 50%;
          background: ${isDone ? '#16a34a' : '#cbd5e1'};
          color: #fff; font-weight: bold; display: flex; align-items: center; justify-content: center;
          box-shadow: ${isCurrent ? '0 0 0 4px rgba(34, 197, 94, 0.3)' : 'none'};
          flex-shrink: 0;
        ">
          ${isDone ? '✓' : stepNum}
        </div>
        <div>
          <h4 style="font-size: 0.95rem; font-weight: 700; color: ${isDone ? '#0f172a' : '#64748b'};">
            ${step.title}
          </h4>
          <p style="font-size: 0.8rem; color: #64748b;">${step.desc}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div style="background: #f8fafc; padding: 1.25rem; border-radius: 8px; margin-bottom: 1.5rem; border: 1px solid #e2e8f0;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.85rem;">
        <div><strong>संदर्भ क्र.:</strong> <span style="color:#1e40af; font-weight:bold;">${id}</span></div>
        <div><strong>तारीख:</strong> ${rec.date}</div>
        <div><strong>अर्जदार:</strong> ${rec.name}</div>
        <div><strong>सेवा:</strong> ${rec.service}</div>
      </div>
      <div style="margin-top: 0.75rem; padding: 0.4rem 0.75rem; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-weight: bold; font-size: 0.85rem;">
        सध्याची स्थिती: ${rec.statusText}
      </div>
    </div>
    <div style="padding-left: 0.5rem;">
      ${stepsHtml}
    </div>
    ${rec.status === 4 ? `
      <div style="text-align: center; margin-top: 1.5rem;">
        <button class="btn btn-green btn-sm" onclick="alert('अधिकृत डिजिटल स्वाक्षरी असलेला दाखला डाऊनलोड झाला!');">
          📥 डिजिटल दाखला डाऊनलोड करा (Download Certificate)
        </button>
      </div>
    ` : ''}
  `;
}

/* ==========================================================================
   SCHEME ELIGIBILITY ASSISTANT
   ========================================================================== */
function initSchemeAssistant() {
  const checkBtn = document.getElementById('btnCheckEligibility');
  const resultBox = document.getElementById('schemeAssistantResult');

  if (checkBtn && resultBox) {
    checkBtn.addEventListener('click', () => {
      const category = document.getElementById('assistCategory').value;
      const occupation = document.getElementById('assistOccupation').value;
      const income = document.getElementById('assistIncome').value;

      let eligible = [];

      // Logic for matching schemes
      if (income === 'low' || income === 'mid') {
        eligible.push('• <strong>प्रधानमंत्री आवास योजना (PMAY)</strong>: घरकुलासाठी ₹१.२० लाख ते ₹१.५० लाख अनुदान');
        eligible.push('• <strong>आयुष्मान भारत (PM-JAY)</strong>: ५ लाख रुपयांपर्यंत मोफत कॅशलेस उपचार व आभा कार्ड');
        eligible.push('• <strong>आरसीएमएस (RCMS)</strong>: सार्वजनिक वितरण रेशन कार्ड व मोफत धान्य वाटप');
      }

      if (occupation === 'farmer') {
        eligible.push('• <strong>महाडीबीटी शेतकरी पोर्टल (MahaDBT)</strong>: ट्रॅक्टर, ठिबक सिंचन, औजारे व बियाणे अनुदान');
        eligible.push('• <strong>पीएम किसान व नमो शेतकरी सन्मान निधी</strong>: दरवर्षी ₹१२,००० खात्यात जमा');
        eligible.push('• <strong>अॅग्रीस्टॅक (AgriStack)</strong>: डिजिटल शेतकरी ओळख व ई-पीक पाहणी थेट नोंद');
        eligible.push('• <strong>महाभूलेख (MahaBhulekh)</strong>: डिजिटल ७/१२, ८-अ व फेरफार त्वरित डाऊनलोड');
      }

      if (category === 'women' || occupation === 'women') {
        eligible.push('• <strong>मुख्यमंत्री माझी लाडकी बहीण योजना</strong>: दरमहा ₹१,५०० थेट बँक खात्यात');
        eligible.push('• <strong>महिला शेतकरी सक्षमीकरण योजना (MKSP)</strong>: महिला शेती अवजारे, प्रशिक्षण व निधी');
        eligible.push('• <strong>उमेद महाराष्ट्र राज्य ग्रामीण जीवनोन्नती</strong>: महिला बचत गट कमी व्याज कर्ज');
      }

      if (occupation === 'landless' || occupation === 'artisan') {
        eligible.push('• <strong>महाबीओसीडब्ल्यू (MahaBOCW)</strong>: बांधकाम कामगार पेन्शन, सुरक्षा संच व शैक्षणिक मदत');
        eligible.push('• <strong>सीएससी डिजिटल सेवा (CSC)</strong>: सर्व सरकारी योजना व दाखले अर्ज केंद्र');
      }

      if (category === 'sc_st') {
        eligible.push('• <strong>शबरी / रमाई घरकुल योजना</strong>: विशेष घटक घरकुल अनुदान');
        eligible.push('• <strong>संजय गांधी निराधार व श्रावणबाळ योजना</strong>: दरमहा ₹१,५०० पेन्शन');
      }

      if (eligible.length === 0) {
        eligible.push('• <strong>जल जीवन मिशन</strong>: मोफत घरगुती शुद्ध नळ जोडणी');
        eligible.push('• <strong>महाऑनलाइन आपले सरकार</strong>: सर्व शासकीय दाखले व महसूल सेवा');
        eligible.push('• <strong>सरकारी विज्ञापन (Sarkari Vigyapan)</strong>: सर्व ताज्या शासकीय योजना व भरती माहिती');
      }

      resultBox.innerHTML = `
        <h4 style="font-size: 1rem; color: #f59e0b; margin-bottom: 0.6rem; font-weight: 800;">
          🎉 तुमच्यासाठी शिफारस केलेल्या पात्र योजना (${eligible.length}):
        </h4>
        <div style="font-size: 0.9rem; line-height: 1.8; color: #f8fafc;">
          ${eligible.join('<br>')}
        </div>
        <div style="margin-top: 1rem;">
          <a href="#yojna" class="btn btn-sm btn-primary" onclick="resultBox.style.display='none'">
            योजनांचे सविस्तर निकष पहा व अर्ज करा →
          </a>
        </div>
      `;
      resultBox.style.display = 'block';
    });
  }
}

/* ==========================================================================
   PROPERTY & WATER TAX CALCULATOR
   ========================================================================== */
function initTaxCalculator() {
  const calcBtn = document.getElementById('btnCalculateTax');
  const resultDisplay = document.getElementById('taxResultAmount');

  if (calcBtn && resultDisplay) {
    calcBtn.addEventListener('click', () => {
      const propType = document.getElementById('taxPropType').value;
      const area = parseFloat(document.getElementById('taxArea').value) || 0;
      const waterType = document.getElementById('taxWaterType').value;

      if (area <= 0) {
        alert(currentLang === 'mr' ? 'कृपया घराचे योग्य चटई क्षेत्रफळ (Sq. Ft.) टाका' : 'Please enter valid carpet area');
        return;
      }

      // Rates per sq.ft based on Gram Panchayat standard resolution
      let ratePerSqFt = 1.2; // kaccha
      if (propType === 'pakka') ratePerSqFt = 2.5;
      else if (propType === 'rcc') ratePerSqFt = 4.0;
      else if (propType === 'commercial') ratePerSqFt = 6.5;

      const basePropertyTax = Math.round(area * ratePerSqFt);
      const healthLightCess = Math.round(basePropertyTax * 0.15); // 15% cess

      let waterTax = 0;
      if (waterType === 'domestic') waterTax = 600;
      else if (waterType === 'commercial') waterTax = 1500;

      const totalYearlyTax = basePropertyTax + healthLightCess + waterTax;

      resultDisplay.innerHTML = `₹${totalYearlyTax.toLocaleString('en-IN')}`;

      const breakdownBox = document.getElementById('taxBreakdownNote');
      if (breakdownBox) {
        breakdownBox.innerHTML = `
          मूळ घरपट्टी: ₹${basePropertyTax} | दिवाबत्ती व आरोग्य उपकर: ₹${healthLightCess} | पाणीपट्टी: ₹${waterTax}
          <br><small style="color:#16a34a; font-weight:bold;">वेळेत कर भरल्यास १०% सूट लागू होते!</small>
        `;
      }
    });
  }
}

/* ==========================================================================
   BENEFICIARY LIVE TABLE SEARCH
   ========================================================================== */
function initBeneficiarySearch() {
  const searchInput = document.getElementById('beneficiarySearchInput');
  const tableRows = document.querySelectorAll('#beneficiaryTableBody tr');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const term = searchInput.value.toLowerCase().trim();

      tableRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(term)) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  }

  // Benefits sub-tabs
  const benefitBtns = document.querySelectorAll('.benefit-nav-btn');
  const benefitPanes = document.querySelectorAll('.benefit-tab-pane');

  benefitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      benefitBtns.forEach(b => b.classList.remove('active'));
      benefitPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

/* ==========================================================================
   PUBLIC GRIEVANCE FORM
   ========================================================================== */
function initGrievanceForm() {
  const grievanceForm = document.getElementById('grievanceForm');

  if (grievanceForm) {
    grievanceForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('grvName').value.trim();
      const mobile = document.getElementById('grvMobile').value.trim();
      const category = document.getElementById('grvCategory').value;
      const ward = document.getElementById('grvWard').value;
      const details = document.getElementById('grvDetails').value.trim();

      if (!name || !mobile || !details) {
        alert('कृपया सर्व आवश्यक माहिती भरा');
        return;
      }

      const grvTicket = 'GRV-TAP-' + Math.floor(100 + Math.random() * 900);
      const today = new Date().toLocaleDateString('en-GB');

      // Record in DB
      grievancesDb[grvTicket] = {
        category: category,
        ward: 'प्रभाग क्र. ' + ward,
        status: 'नोंद झाली (Registered)',
        date: today,
        remarks: 'तक्रार संबंधित कर्मचाऱ्याकडे वर्ग करण्यात आली आहे.'
      };

      alert(`✅ तक्रार यशस्वीरित्या नोंदवली!\n\nतुमचा तक्रार संदर्भ क्रमांक: ${grvTicket}\nनाव: ${name}\nविषय: ${category}\nअपेक्षित निराकरण: ४८ तासांच्या आत.\n\nआपण या क्रमांकाने तक्रारीची सद्यस्थिती तपासू शकता.`);
      grievanceForm.reset();
      showToast(`तक्रार क्रमांक ${grvTicket} तयार झाला`);
    });
  }
}

/* ==========================================================================
   TOAST HELPER
   ========================================================================== */
function showToast(message) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `<span>ℹ️</span> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}
