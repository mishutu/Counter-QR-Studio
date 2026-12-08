(() => {
  const PRO_STORAGE_KEY = 'counterqr_pro_unlocked';
  const POLAR_ORG_ID = '708e10bd-780f-4fdd-8b2e-a43ab178f8e1';
  const POLAR_BENEFIT_ID = '49dd4f67-ba0e-45a3-8aac-b10590ddbd9d';

  const I18N = {
    en: {
      unlockProBtn: 'Unlock Pro — €15',
      proActiveBtn: 'Pro Unlocked ✓',
      cardTypeLabel: '1. Card Type',
      typeReview: 'Google Review',
      typeWifi: 'Wi-Fi Login',
      typeMenu: 'Menu / Link',
      typeDual: 'Dual QR',
      detailsLabel: '2. Business & Text',
      businessNameLabel: 'Business Name',
      headlineLabel: 'Headline',
      subtitleLabel: 'Subtitle',
      qrDataLabel: '3. QR Code Content',
      urlLabel: 'Destination Link (URL)',
      wifiSsidLabel: 'Wi-Fi Network Name (SSID)',
      wifiPassLabel: 'Password',
      wifiEncLabel: 'Security',
      dualLeftLabel: 'Left QR Caption',
      dualRightLabel: 'Right QR Caption',
      dualRightUrlLabel: 'Right QR Link (URL)',
      designLabel: '4. Theme & Branding',
      logoLabel: 'Logo',
      fontLabel: 'Font Style',
      accentLabel: 'Accent',
      resetBtn: 'Reset',
      removeLogoBtn: 'Remove Logo',
      exportLabel: '5. Download & Print',
      printSizeLabel: 'Card Size',
      downloadPngBtn: 'Download PNG (Free)',
      downloadPngProBtn: 'Download Clean PNG',
      downloadPdfBtn: 'Print-Ready PDF',
      downloadSheetBtn: '4-Up A4 Print Sheet',
      livePreviewLabel: 'Live Print Preview — Point your phone camera to test',
      networkPrefix: 'Network:',
      passwordPrefix: 'Password:',
      modalTitle: 'Unlock CounterQR Pro — €15 Once',
      modalDesc: 'Pay once, use forever. Remove watermarks, unlock all 5 designer themes, add your custom logo, and export print-ready A5/A6 PDFs & 4-up A4 sheets.',
      buyLicenseBtn: 'Buy License Key — €15',
      alreadyHaveKey: 'Already have a key?',
      activateBtn: 'Activate',
      defaults: {
        review: {
          headline: 'Loved Your Visit?',
          subtitle: 'Scan with your phone camera to leave us a quick 10-second Google review!'
        },
        wifi: {
          headline: 'Connect to Free Wi-Fi',
          subtitle: 'Point your phone camera at the code below to join automatically.'
        },
        menu: {
          headline: 'Scan Our Menu',
          subtitle: 'Point your phone camera here to view our digital menu & daily specials.'
        },
        dual: {
          headline: 'Welcome! Scan Below',
          subtitle: 'Join our guest Wi-Fi or leave us a quick review in seconds.'
        }
      }
    },
    bg: {
      unlockProBtn: 'Отключи Pro — €15',
      proActiveBtn: 'Pro е активен ✓',
      cardTypeLabel: '1. Вид табелка',
      typeReview: 'Google Отзив',
      typeWifi: 'Wi-Fi Вход',
      typeMenu: 'Меню / Линк',
      typeDual: 'Двоен QR',
      detailsLabel: '2. Бизнес и текст',
      businessNameLabel: 'Име на бизнеса',
      headlineLabel: 'Заглавие',
      subtitleLabel: 'Подзаглавие',
      qrDataLabel: '3. Съдържание на QR кода',
      urlLabel: 'Линк (URL)',
      wifiSsidLabel: 'Име на Wi-Fi мрежа (SSID)',
      wifiPassLabel: 'Парола',
      wifiEncLabel: 'Защита',
      dualLeftLabel: 'Текст под ляв QR',
      dualRightLabel: 'Текст под десен QR',
      dualRightUrlLabel: 'Линк за десен QR (URL)',
      designLabel: '4. Тема и брандиране',
      logoLabel: 'Лого',
      fontLabel: 'Стил на шрифта',
      accentLabel: 'Акцент',
      resetBtn: 'Нулирай',
      removeLogoBtn: 'Премахни лого',
      exportLabel: '5. Изтегляне и печат',
      printSizeLabel: 'Размер на табелката',
      downloadPngBtn: 'Изтегли PNG (Безплатно)',
      downloadPngProBtn: 'Изтегли чист PNG',
      downloadPdfBtn: 'PDF за печат',
      downloadSheetBtn: 'A4 лист (4 табелки)',
      livePreviewLabel: 'Преглед на живо — насочете камерата на телефона за тест',
      networkPrefix: 'Мрежа:',
      passwordPrefix: 'Парола:',
      modalTitle: 'Отключете CounterQR Pro — €15 еднократно',
      modalDesc: 'Платете веднъж, ползвайте завинаги. Премахнете водния знак, отключете всички 5 теми, качете свое лого и сваляйте PDF файлове за печат.',
      buyLicenseBtn: 'Купи лицензен ключ — €15',
      alreadyHaveKey: 'Вече имате ключ?',
      activateBtn: 'Активирай',
      defaults: {
        review: {
          headline: 'Хареса ли ви при нас?',
          subtitle: 'Сканирайте с камерата на телефона, за да оставите кратък Google отзив!'
        },
        wifi: {
          headline: 'Безплатен Wi-Fi',
          subtitle: 'Насочете камерата на телефона към кода за автоматично свързване.'
        },
        menu: {
          headline: 'Вижте нашето меню',
          subtitle: 'Сканирайте с камерата, за да разгледате дигиталното ни меню.'
        },
        dual: {
          headline: 'Добре дошли!',
          subtitle: 'Свържете се с нашия Wi-Fi или ни оставете кратък отзив.'
        }
      }
    }
  };

  const ICONS = {
    review: `
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
    `,
    wifi: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7"/></svg>`,
    dual: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3z"/></svg>`
  };

  const state = {
    lang: 'en',
    type: 'review',
    theme: 'minimal',
    font: 'classic',
    customAccent: null,
    logoDataUrl: null,
    isPro: localStorage.getItem(PRO_STORAGE_KEY) === 'true'
  };

  // DOM References
  const $ = (id) => document.getElementById(id);
  const els = {
    card: $('card-export-target'),
    businessInput: $('business-name'),
    headlineInput: $('headline-input'),
    subtitleInput: $('subtitle-input'),
    qrUrl: $('qr-url'),
    wifiSsid: $('wifi-ssid'),
    wifiPass: $('wifi-pass'),
    wifiEnc: $('wifi-enc'),
    dualLeftLabel: $('dual-left-label'),
    dualRightLabel: $('dual-right-label'),
    dualRightUrl: $('dual-right-url'),
    urlFields: $('url-fields'),
    wifiFields: $('wifi-fields'),
    dualFields: $('dual-fields'),
    cardBusiness: $('card-business-name'),
    cardHeadline: $('card-headline'),
    cardSubtitle: $('card-subtitle'),
    cardIconBadge: $('card-icon-badge'),
    cardLogoImg: $('card-logo-img'),
    singleQrWrap: $('single-qr-wrap'),
    dualQrWrap: $('dual-qr-wrap'),
    wifiBadge: $('wifi-credentials-badge'),
    badgeSsid: $('badge-ssid'),
    badgePass: $('badge-pass'),
    badgePassRow: $('badge-pass-row'),
    cardDualLeft: $('card-dual-left-label'),
    cardDualRight: $('card-dual-right-label'),
    fontSelect: $('font-style'),
    watermark: $('card-watermark'),
    qrMain: $('qr-canvas-main'),
    qrLeft: $('qr-canvas-left'),
    qrRight: $('qr-canvas-right'),
    logoUpload: $('logo-upload'),
    removeLogoBtn: $('remove-logo-btn'),
    accentColor: $('accent-color'),
    resetColorBtn: $('reset-color-btn'),
    printSize: $('print-size'),
    exportPngBtn: $('export-png-btn'),
    exportPdfBtn: $('export-pdf-btn'),
    exportSheetBtn: $('export-sheet-btn'),
    exportStatus: $('export-status'),
    proBadge: $('pro-badge'),
    proOverlay: $('pro-preview-overlay'),
    openProModalBtn: $('open-pro-modal-btn'),
    closeProModalBtn: $('close-pro-modal-btn'),
    proModal: $('pro-modal'),
    licenseInput: $('license-key-input'),
    verifyKeyBtn: $('verify-key-btn'),
    licenseFeedback: $('license-feedback')
  };

  // Escape special characters for Wi-Fi QR specification
  function escapeWifi(str) {
    return (str || '').replace(/([\\;,:"])/g, '\\$1');
  }

  function buildWifiPayload() {
    const enc = els.wifiEnc.value;
    const ssid = escapeWifi(els.wifiSsid.value.trim() || 'Guest_WiFi');
    const pass = enc === 'nopass' ? '' : escapeWifi(els.wifiPass.value);
    return `WIFI:T:${enc};S:${ssid};P:${pass};;`;
  }

  // Draw mathematically centered QR code onto a square canvas with 2-module quiet zone
  function drawCenteredQR(canvas, text) {
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);

    const payload = (text && text.trim()) ? text.trim() : 'https://example.com';
    const qr = qrcode(0, 'M');
    qr.addData(payload);
    qr.make();

    const count = qr.getModuleCount();
    const quietZone = 2;
    const totalModules = count + quietZone * 2;
    const cellSize = Math.floor(size / totalModules);
    const actualSize = cellSize * totalModules;
    const offset = Math.floor((size - actualSize) / 2);

    ctx.fillStyle = '#0f172a';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(
            offset + (c + quietZone) * cellSize,
            offset + (r + quietZone) * cellSize,
            cellSize,
            cellSize
          );
        }
      }
    }
  }

  function renderCard() {
    // Text fields
    els.cardBusiness.textContent = els.businessInput.value.trim() || 'YOUR BUSINESS';
    els.cardHeadline.textContent = els.headlineInput.value.trim() || 'Scan Below';
    els.cardSubtitle.textContent = els.subtitleInput.value.trim();

    // Icon badge
    els.cardIconBadge.innerHTML = ICONS[state.type];

    // Theme & custom accent
    els.card.className = `qr-card theme-${state.theme} font-${state.font}`;
    if (state.customAccent) {
      els.card.style.setProperty('--card-accent', state.customAccent);
    } else {
      els.card.style.removeProperty('--card-accent');
    }

    // Logo
    if (state.logoDataUrl) {
      els.cardLogoImg.src = state.logoDataUrl;
      els.cardLogoImg.classList.remove('hidden');
      els.removeLogoBtn.classList.remove('hidden');
    } else {
      els.cardLogoImg.classList.add('hidden');
      els.removeLogoBtn.classList.add('hidden');
    }

    // Watermark visibility
    els.watermark.classList.toggle('hidden', state.isPro);
    // Show diagonal screenshot blocker when previewing Pro features before unlocking
    els.proOverlay.classList.toggle('hidden', state.isPro || !usesProDesignFeature());

    // Input panels & QR layout
    const isDual = state.type === 'dual';
    const isWifi = state.type === 'wifi';

    els.urlFields.classList.toggle('hidden', isWifi || isDual);
    els.wifiFields.classList.toggle('hidden', !isWifi && !isDual);
    els.dualFields.classList.toggle('hidden', !isDual);

    els.singleQrWrap.classList.toggle('hidden', isDual);
    els.dualQrWrap.classList.toggle('hidden', !isDual);
    els.wifiBadge.classList.toggle('hidden', !isWifi);

    if (isWifi) {
      els.badgeSsid.textContent = els.wifiSsid.value.trim() || 'Guest_WiFi';
      els.badgePass.textContent = els.wifiPass.value;
      els.badgePassRow.classList.toggle('hidden', els.wifiEnc.value === 'nopass');
      drawCenteredQR(els.qrMain, buildWifiPayload());
    } else if (isDual) {
      els.cardDualLeft.textContent = els.dualLeftLabel.value.trim() || 'Wi-Fi';
      els.cardDualRight.textContent = els.dualRightLabel.value.trim() || 'Review';
      drawCenteredQR(els.qrLeft, buildWifiPayload());
      drawCenteredQR(els.qrRight, els.dualRightUrl.value);
    } else {
      drawCenteredQR(els.qrMain, els.qrUrl.value);
    }
  }

  function applyLanguage(lang) {
    state.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (dict[key]) node.textContent = dict[key];
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    updateProUI();
    // Refresh default copy for current card type
    const def = dict.defaults[state.type];
    els.headlineInput.value = def.headline;
    els.subtitleInput.value = def.subtitle;
    renderCard();
  }

  function updateProUI() {
    const dict = I18N[state.lang];
    els.proBadge.classList.toggle('hidden', !state.isPro);
    els.openProModalBtn.textContent = state.isPro ? dict.proActiveBtn : dict.unlockProBtn;
    els.exportPngBtn.textContent = state.isPro ? dict.downloadPngProBtn : dict.downloadPngBtn;
    els.watermark.classList.toggle('hidden', state.isPro);
    els.openProModalBtn.disabled = state.isPro;
  }

  function usesProDesignFeature() {
    return (
      state.type === 'dual' ||
      state.theme !== 'minimal' ||
      state.font !== 'classic' ||
      Boolean(state.logoDataUrl) ||
      Boolean(state.customAccent)
    );
  }

  async function captureCardCanvas() {
    await document.fonts.ready;
    return html2canvas(els.card, {
      scale: 3,
      useCORS: true,
      backgroundColor: null,
      logging: false
    });
  }

  async function exportPNG() {
    if (!state.isPro && usesProDesignFeature()) {
      openProModal();
      return;
    }
    els.exportStatus.textContent = 'Rendering PNG...';
    try {
      const canvas = await captureCardCanvas();
      const link = document.createElement('a');
      link.download = `counterqr-${state.type}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      els.exportStatus.textContent = 'PNG downloaded!';
    } catch (err) {
      els.exportStatus.textContent = 'Export failed. Please try again.';
    }
  }

  async function exportSinglePDF() {
    if (!state.isPro) {
      openProModal();
      return;
    }
    els.exportStatus.textContent = 'Generating Print-Ready PDF...';
    try {
      const canvas = await captureCardCanvas();
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const format = els.printSize.value === 'a5' ? 'a5' : 'a6';
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format });
      const w = pdf.internal.pageSize.getWidth();
      const h = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, 'PNG', 0, 0, w, h);
      pdf.save(`counterqr-${state.type}-${format}.pdf`);
      els.exportStatus.textContent = `PDF (${format.toUpperCase()}) downloaded!`;
    } catch (err) {
      els.exportStatus.textContent = 'PDF export failed.';
    }
  }

  async function exportFourUpSheet() {
    if (!state.isPro) {
      openProModal();
      return;
    }
    els.exportStatus.textContent = 'Building 4-Up A4 Print Sheet...';
    try {
      const canvas = await captureCardCanvas();
      const imgData = canvas.toDataURL('image/png');
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

      // 4 x A6 cards neatly arranged on A4 (210 x 297 mm)
      const cardW = 105;
      const cardH = 148.5;
      const positions = [
        [0, 0],
        [105, 0],
        [0, 148.5],
        [105, 148.5]
      ];
      positions.forEach(([x, y]) => {
        pdf.addImage(imgData, 'PNG', x, y, cardW, cardH);
      });

      // Subtle dashed cut guides
      pdf.setDrawColor(180);
      pdf.setLineDashPattern([3, 3], 0);
      pdf.line(105, 0, 105, 297);
      pdf.line(0, 148.5, 210, 148.5);

      pdf.save(`counterqr-${state.type}-4up-a4.pdf`);
      els.exportStatus.textContent = '4-Up A4 Sheet downloaded!';
    } catch (err) {
      els.exportStatus.textContent = 'Sheet export failed.';
    }
  }

  function openProModal() {
    els.licenseFeedback.textContent = '';
    els.proModal.classList.remove('hidden');
  }

  function closeProModal() {
    els.proModal.classList.add('hidden');
  }

  // TODO: Replace demo key check with Cloudflare Pages Function calling Polar/Gumroad License API
  async function verifyLicenseKey() {
    const key = els.licenseInput.value.trim();
    if (!key) {
      els.licenseFeedback.textContent = 'Please paste your license key.';
      return;
    }

    els.verifyKeyBtn.disabled = true;
    els.licenseFeedback.textContent = 'Verifying license key...';

    try {
      const response = await fetch('https://api.polar.sh/v1/customer-portal/license-keys/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          key: key,
          organization_id: POLAR_ORG_ID,
          benefit_id: POLAR_BENEFIT_ID
        })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.status === 'granted') {
          state.isPro = true;
          localStorage.setItem(PRO_STORAGE_KEY, 'true');
          updateProUI();
          renderCard();
          els.licenseFeedback.textContent = 'Pro unlocked! Enjoy watermark-free exports.';
          setTimeout(closeProModal, 900);
          return;
        }
      }

      els.licenseFeedback.textContent = 'Invalid or expired license key. Please double-check your receipt.';
    } catch (err) {
      els.licenseFeedback.textContent = 'Could not reach license server. Check your internet connection and try again.';
    } finally {
      els.verifyKeyBtn.disabled = false;
    }
  }

  // Bind Events
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll('.type-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.type = btn.dataset.type;
      document.querySelectorAll('.type-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const def = I18N[state.lang].defaults[state.type];
      els.headlineInput.value = def.headline;
      els.subtitleInput.value = def.subtitle;
      renderCard();
    });
  });

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.theme = btn.dataset.theme;
      state.customAccent = null;
      document.querySelectorAll('.theme-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCard();
    });
  });

  [
    els.businessInput,
    els.headlineInput,
    els.subtitleInput,
    els.qrUrl,
    els.wifiSsid,
    els.wifiPass,
    els.wifiEnc,
    els.dualLeftLabel,
    els.dualRightLabel,
    els.dualRightUrl
  ].forEach((input) => input.addEventListener('input', renderCard));

  els.accentColor.addEventListener('input', (e) => {
    state.customAccent = e.target.value;
    renderCard();
  });

  els.resetColorBtn.addEventListener('click', () => {
    state.customAccent = null;
    renderCard();
  });

  els.logoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.logoDataUrl = reader.result;
      renderCard();
    };
    reader.readAsDataURL(file);
  });

  els.removeLogoBtn.addEventListener('click', () => {
    state.logoDataUrl = null;
    els.logoUpload.value = '';
    renderCard();
  });

  els.exportPngBtn.addEventListener('click', exportPNG);
  els.exportPdfBtn.addEventListener('click', exportSinglePDF);
  els.exportSheetBtn.addEventListener('click', exportFourUpSheet);

  els.openProModalBtn.addEventListener('click', openProModal);
  els.closeProModalBtn.addEventListener('click', closeProModal);
  els.proModal.addEventListener('click', (e) => {
    if (e.target === els.proModal) closeProModal();
  });
  els.verifyKeyBtn.addEventListener('click', verifyLicenseKey);
  els.fontSelect.addEventListener('change', (e) => {
    state.font = e.target.value;
    renderCard();
  });

  // Initial Boot
  updateProUI();
  renderCard();
})();