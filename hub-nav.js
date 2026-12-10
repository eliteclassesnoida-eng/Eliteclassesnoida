(function () {
  if (document.getElementById('ec-hub-nav-root')) return;

  const MAIN_URL = 'https://eliteclassesnoida.in/';
  const LABS_URL = 'https://eliteclassesnoida.in/labs.html';
  const FEES_URL = 'https://eliteclassesnoida.in/';
  const TEST_URL = 'https://eliteclassesnoida.in/test.html';
  const LOC_URL  = 'https://eliteclassesnoida.in/locations.html';
  const WA_URL   = 'https://wa.me/919675732501?text=' + encodeURIComponent('Hi ELITE CLASSES, I visited your sector page and want to book a Free Demo / Diagnostic Test.');

  // Auto-redirect any existing fees.html links on the page to the Main Website Fee Calculator
  document.querySelectorAll('a[href*="fees.html"]').forEach(function (link) {
    link.setAttribute('href', FEES_URL);
  });

  const style = document.createElement('style');
  style.textContent = `
    #ec-sticky-top-bar {
      position: sticky;
      top: 0;
      z-index: 9999;
      background: linear-gradient(90deg, #070d1f 0%, #0f1b3d 50%, #070d1f 100%);
      border-bottom: 1.5px solid rgba(245, 197, 66, 0.55);
      padding: 8px 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      box-shadow: 0 6px 20px rgba(0,0,0,0.45);
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    }
    #ec-sticky-top-bar .ec-home-pill {
      background: linear-gradient(135deg, #f5c542 0%, #e0a81e 100%);
      color: #091126 !important;
      font-weight: 800;
      font-size: 13px;
      padding: 7px 14px;
      border-radius: 999px;
      text-decoration: none !important;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 0 14px rgba(245, 197, 66, 0.45);
      white-space: nowrap;
    }
    #ec-sticky-top-bar .ec-quick-links {
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      scrollbar-width: none;
    }
    #ec-sticky-top-bar .ec-quick-links::-webkit-scrollbar { display: none; }
    #ec-sticky-top-bar .ec-nav-chip {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(245, 197, 66, 0.32);
      color: #f8fafc !important;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 11px;
      border-radius: 999px;
      text-decoration: none !important;
      white-space: nowrap;
      transition: all 0.2s ease;
    }
    #ec-sticky-top-bar .ec-nav-chip:hover {
      background: rgba(245, 197, 66, 0.22);
      border-color: #f5c542;
    }
    #ec-main-hub-banner {
      max-width: 1040px;
      margin: 16px auto;
      padding: 18px 20px;
      border-radius: 16px;
      background: linear-gradient(135deg, #0b1530 0%, #13234c 100%);
      border: 1.5px solid rgba(245, 197, 66, 0.55);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.35);
      color: #f8fafc;
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    }
    #ec-main-hub-banner .ec-hub-badge {
      display: inline-block;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #f5c542;
      background: rgba(245, 197, 66, 0.14);
      border: 1px solid rgba(245, 197, 66, 0.35);
      padding: 3px 10px;
      border-radius: 999px;
      margin-bottom: 8px;
    }
    #ec-main-hub-banner h3 {
      margin: 0 0 6px 0;
      font-size: 18px;
      line-height: 1.35;
      color: #ffffff;
    }
    #ec-main-hub-banner p {
      margin: 0 0 14px 0;
      font-size: 13.5px;
      line-height: 1.5;
      color: #cbd5e1;
    }
    #ec-main-hub-banner .ec-hub-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    #ec-main-hub-banner .ec-primary-site-btn {
      background: linear-gradient(135deg, #f5c542 0%, #e0a81e 100%);
      color: #091126 !important;
      font-weight: 800;
      font-size: 14px;
      padding: 10px 18px;
      border-radius: 10px;
      text-decoration: none !important;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    #ec-main-hub-banner .ec-sec-btn {
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.22);
      color: #f8fafc !important;
      font-weight: 600;
      font-size: 13px;
      padding: 10px 14px;
      border-radius: 10px;
      text-decoration: none !important;
    }
    #ec-floating-bottom-dock {
      position: fixed;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9998;
      background: rgba(9, 17, 38, 0.96);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(245, 197, 66, 0.5);
      border-radius: 999px;
      padding: 6px 10px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      max-width: 95vw;
    }
    #ec-floating-bottom-dock a {
      text-decoration: none !important;
      font-size: 12px;
      font-weight: 700;
      padding: 6px 12px;
      border-radius: 999px;
      white-space: nowrap;
    }
    #ec-floating-bottom-dock .ec-dock-main {
      background: #f5c542;
      color: #091126 !important;
    }
    #ec-floating-bottom-dock .ec-dock-sub {
      color: #f8fafc !important;
      background: rgba(255,255,255,0.09);
    }
    body { padding-bottom: 64px !important; }
  `;
  document.head.appendChild(style);

  // 1. Top Sticky Quick-Nav Bar
  const topBar = document.createElement('div');
  topBar.id = 'ec-sticky-top-bar';
  topBar.innerHTML = `
    <a href="${MAIN_URL}" class="ec-home-pill">🏠 Main Website (Home)</a>
    <div class="ec-quick-links">
      <a href="${LABS_URL}" class="ec-nav-chip">🧪 3D Virtual Labs</a>
      <a href="${FEES_URL}" class="ec-nav-chip">💰 Calculate Fee</a>
      <a href="${TEST_URL}" class="ec-nav-chip">📝 Free Test</a>
      <a href="${LOC_URL}" class="ec-nav-chip">📍 All Areas</a>
    </div>
  `;
  document.body.insertBefore(topBar, document.body.firstChild);

  // 2. Hero Main Website Showcase Card
  const hubBanner = document.createElement('section');
  hubBanner.id = 'ec-main-hub-banner';
  hubBanner.innerHTML = `
    <span class="ec-hub-badge">ELITE CLASSES • OFFICIAL MAIN PORTAL</span>
    <h3>Explore Full Curriculum, Fee Calculator &amp; 24+ 3D Virtual Labs</h3>
    <p>Visit our main portal <strong>eliteclassesnoida.in</strong> for Grades 1–12 subject specialists (CBSE, ICSE, IB, IGCSE), interactive 3D STEM labs, free diagnostic test, and founder-monitored study plans.</p>
    <div class="ec-hub-actions">
      <a href="${MAIN_URL}" class="ec-primary-site-btn">Visit Main Website (Home) →</a>
      <a href="${LABS_URL}" class="ec-sec-btn">🧪 Try 3D Virtual Labs</a>
      <a href="${FEES_URL}" class="ec-sec-btn">💰 Calculate Fee</a>
      <a href="${WA_URL}" target="_blank" rel="noopener" class="ec-sec-btn">💬 WhatsApp Now</a>
    </div>
  `;

  const firstHeaderOrSection = document.querySelector('header, main, section');
  if (firstHeaderOrSection && firstHeaderOrSection.parentNode) {
    firstHeaderOrSection.parentNode.insertBefore(hubBanner, firstHeaderOrSection.nextSibling);
  } else {
    topBar.insertAdjacentElement('afterend', hubBanner);
  }

  // 3. Bottom Floating Quick-Switch Dock
  const bottomDock = document.createElement('div');
  bottomDock.id = 'ec-floating-bottom-dock';
  bottomDock.innerHTML = `
    <a href="${MAIN_URL}" class="ec-dock-main">🏠 Main Website</a>
    <a href="${LABS_URL}" class="ec-dock-sub">🧪 3D Labs</a>
    <a href="${TEST_URL}" class="ec-dock-sub">📝 Free Test</a>
  `;
  document.body.appendChild(bottomDock);

  const marker = document.createElement('div');
  marker.id = 'ec-hub-nav-root';
  document.body.appendChild(marker);
})();
