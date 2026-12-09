/**
 * JAL Group — Interactive Corporate Infrastructure Site Controller
 */

const HERO_VIEWS = {
  bridge: {
    image: 'assets/hero-infra.jpg',
    alt: 'Modern concrete cable-stayed highway bridge spanning calm river water',
  },
  water: {
    image: 'assets/water-energy.jpg',
    alt: 'Concrete dam spillway and water treatment infrastructure',
  },
  energy: {
    image: 'assets/energy-grid.jpg',
    alt: 'High-voltage electrical substation and clean solar installation',
  },
  industrial: {
    image: 'assets/industrial-hub.jpg',
    alt: 'Multimodal logistics hub and industrial park infrastructure',
  },
};

const SECTORS = {
  transport: {
    eyebrow: 'Sector 01 / Transport & Mobility',
    title: 'Highways, Bridges & Transit Corridors',
    selectValue: 'Transport & Mobility',
    description:
      'Execution of state and national highway packages, arterial widening, river bridges, flyovers, and urban transit viaducts engineered for heavy commercial loads and monsoon durability.',
    image: 'assets/transport-corridor.jpg',
    imageAlt: 'Elevated highway and transit viaduct structure',
    scopeSummary: 'Highways, expressways, bridges, flyovers, and grade separators',
    deliveryModel: 'Turnkey EPC, Design-Build, and Consortium Packages',
    standards: 'IRC codes, MORTH specifications, and ISO-aligned QA/QC',
    capabilities: [
      'Highway widening & pavement works',
      'River bridges & box-girder flyovers',
      'Elevated metro & rail civil packages',
      'Retaining walls & slope protection',
    ],
  },
  water: {
    eyebrow: 'Sector 02 / Water & Hydro Systems',
    title: 'Water Security, Transmission & Drainage',
    selectValue: 'Water & Hydro Systems',
    description:
      'Comprehensive hydraulic civil infrastructure covering bulk water pipelines, intake pump stations, water treatment plants, check dams, and urban flood-mitigation drainage networks.',
    image: 'assets/water-energy.jpg',
    imageAlt: 'Concrete dam spillway and water treatment infrastructure',
    scopeSummary: 'Bulk water transmission, treatment plants, dams, and storm drainage',
    deliveryModel: 'EPC, Design-Build-Operate (DBO), and Municipal Packages',
    standards: 'CPHEEO & IS hydraulic codes with full hydro-testing',
    capabilities: [
      'Raw & treated water transmission mains',
      'Intake pump houses & reservoirs',
      'Municipal & industrial WTP civil works',
      'Stormwater canals & flood mitigation',
    ],
  },
  energy: {
    eyebrow: 'Sector 03 / Energy & Grid Infrastructure',
    title: 'Substations & Clean Power Civil Works',
    selectValue: 'Energy & Grid Infrastructure',
    description:
      'Civil and balance-of-plant engineering for high-voltage AIS/GIS substations, transformer yards, transmission tower foundations, and utility-scale solar and hybrid energy parks.',
    image: 'assets/energy-grid.jpg',
    imageAlt: 'High-voltage electrical substation and clean energy installation',
    scopeSummary: 'Substation civil foundations, switchyards, cable trenches, and solar BoP',
    deliveryModel: 'Turnkey Civil EPC and Specialized BoP Contracting',
    standards: 'CEA, IEC & IS structural and earthing civil standards',
    capabilities: [
      'AIS & GIS substation civil structures',
      'Transformer & equipment foundations',
      'Utility solar & wind civil BoP',
      'Underground power cable duct banks',
    ],
  },
  industrial: {
    eyebrow: 'Sector 04 / Industrial & Urban Parks',
    title: 'Logistics Hubs & Industrial Estate Utilities',
    selectValue: 'Industrial & Urban Parks',
    description:
      'End-to-end site grading, heavy-duty rigid pavements, container freight aprons, internal arterial roads, and integrated underground utilities for industrial corridors and urban estates.',
    image: 'assets/industrial-hub.jpg',
    imageAlt: 'Modern multimodal logistics and industrial infrastructure hub',
    scopeSummary: 'Site development, heavy pavements, trunk water, power & fiber ducts',
    deliveryModel: 'Private Industrial EPC, Township Infra & PPP Development',
    standards: 'Heavy axle-load pavement design and integrated utility planning',
    capabilities: [
      'Industrial estate roads & grading',
      'Heavy-load concrete container aprons',
      'Common water, power & telecom ducts',
      'Boundary, drainage & utility buildings',
    ],
  },
};

const SOUTH_STATES = {
  karnataka: {
    kicker: 'State Profile 01 / Karnataka',
    name: 'Karnataka',
    selectValue: 'Karnataka',
    description:
      'Supporting Karnataka’s rapid expansion across manufacturing corridors, metropolitan transit links, and regional water infrastructure from Bengaluru-Mysuru to North Karnataka and coastal districts.',
    corridors: 'Focus Corridors: Bengaluru Metropolitan, Mysuru, Hubballi-Dharwad, Mangaluru & Industrial Nodes',
    cells: [
      { label: 'Transport Infra', value: 'Arterial Highways, Flyovers & Grade Separators' },
      { label: 'Industrial Growth', value: 'Industrial Estate Roads & Trunk Utilities' },
      { label: 'Water Systems', value: 'Bulk Transmission Mains & Municipal Storage' },
      { label: 'Terrain Profile', value: 'Deccan Plateau Hard Rock & Coastal Laterite' },
    ],
  },
  kerala: {
    kicker: 'State Profile 02 / Kerala',
    name: 'Kerala',
    selectValue: 'Kerala',
    description:
      'Delivering climate-resilient civil engineering tailored to Kerala’s high-intensity monsoon hydrology, dense urban ribbons, backwater crossings, and Western Ghats gradients.',
    corridors: 'Focus Corridors: Kochi, Thiruvananthapuram, Kozhikode, Thrissur & Highland Link Roads',
    cells: [
      { label: 'Mobility & Bridges', value: 'River Crossings, Viaducts & Coastal Roads' },
      { label: 'Flood Resilience', value: 'High-Capacity Culverts & Urban Stormwater Drains' },
      { label: 'Slope Engineering', value: 'Retaining Walls & Ghat Soil Stabilization' },
      { label: 'Terrain Profile', value: 'High-Rainfall Coastal Belt & Western Ghats' },
    ],
  },
  tamilnadu: {
    kicker: 'State Profile 03 / Tamil Nadu',
    name: 'Tamil Nadu',
    selectValue: 'Tamil Nadu',
    description:
      'Enabling industrial corridor connectivity, port-linked freight infrastructure, renewable energy civil works, and urban water security across Tamil Nadu’s manufacturing and coastal clusters.',
    corridors: 'Focus Corridors: Chennai, Coimbatore, Hosur, Madurai, Tiruchirappalli & Coastal Ports',
    cells: [
      { label: 'Freight & Roads', value: 'Port-Connectivity Roads & Logistics Aprons' },
      { label: 'Energy & Grid', value: 'Substation Civil Works & Renewable Park BoP' },
      { label: 'Urban Utilities', value: 'Water Distribution & Coastal Drainage Systems' },
      { label: 'Terrain Profile', value: 'Coastal Alluvial Plains & Inland Industrial Zones' },
    ],
  },
  andhra: {
    kicker: 'State Profile 04 / Andhra Pradesh',
    name: 'Andhra Pradesh',
    selectValue: 'Andhra Pradesh',
    description:
      'Partnering on coastal industrial infrastructure, port-hinterland transport links, bulk irrigation & drinking water conveyance, and greenfield utility development across Andhra Pradesh.',
    corridors: 'Focus Corridors: Visakhapatnam, Vijayawada-Guntur, Tirupati & Coastal Industrial Belt',
    cells: [
      { label: 'Coastal Infra', value: 'Port-Hinterland Roads & Industrial Parks' },
      { label: 'Water & Irrigation', value: 'Canal Lining, Lift Pump Houses & Bulk Mains' },
      { label: 'Grid Civil Works', value: 'Switchyard Foundations & Transmission Civil' },
      { label: 'Terrain Profile', value: 'Long Coastline, Delta Soils & Eastern Ghats' },
    ],
  },
  telangana: {
    kicker: 'State Profile 05 / Telangana',
    name: 'Telangana',
    selectValue: 'Telangana',
    description:
      'Executing regional highway strengthening, urban drainage modernization, industrial park trunk infrastructure, and power grid civil packages across Telangana’s growth corridors.',
    corridors: 'Focus Corridors: Hyderabad Outer Ring Growth Belt, Warangal, Karimnagar & Nizamabad',
    cells: [
      { label: 'Road Corridors', value: 'Regional Arterial Widening & Interchanges' },
      { label: 'Water & Urban', value: 'Piped Water Grids & Urban Stormwater Works' },
      { label: 'Industrial Parks', value: 'Site Grading, Roads & Underground Utilities' },
      { label: 'Terrain Profile', value: 'Granitic Deccan Strata & Semi-Arid Basins' },
    ],
  },
};

const LIFECYCLE_STAGES = {
  survey: {
    title: '01 / Survey, Geotechnical & Hydrological Investigation',
    summary:
      'Every alignment and foundation begins with empirical site intelligence—mapping terrain elevations, rock depth, groundwater tables, and seasonal runoff before detailed design starts.',
    deliverables: [
      'Topographical & LiDAR corridor surveys',
      'Deep borehole & soil bearing analysis',
      'Monsoon watershed & flood-level studies',
      'Subsurface utility & ROW verification',
    ],
    qaTitle: 'Gate 01 Approval Standard',
    qaNote:
      'Engineering sign-off requires verified geotechnical logs, design flood levels, and constructability clearances across all terrain zones.',
  },
  design: {
    title: '02 / Structural Engineering & BIM Coordination',
    summary:
      'Multi-disciplinary engineering teams translate field data into clash-free structural drawings, pavement designs, and hydraulic models aligned with IRC and IS standards.',
    deliverables: [
      'Structural analysis & Good-for-Construction drawings',
      '3D/5D utility & drainage clash resolution',
      'Concrete mix design & pavement crust engineering',
      'Resource-loaded schedule & BOQ integration',
    ],
    qaTitle: 'Gate 02 Approval Standard',
    qaNote:
      'Independent proof-checking and code-compliance review prior to mobilizing reinforcement, formwork, and batching plants.',
  },
  build: {
    title: '03 / Mechanized Civil & Structural Construction',
    summary:
      'Disciplined field execution backed by captive machinery, daily HSE briefings, and batch-level quality verification across highways, bridges, water mains, and substations.',
    deliverables: [
      'Controlled earthwork, piling & sub-base compaction',
      'Bridge piers, box girders & retaining structures',
      'Trenching, pipe laying & thrust-block concreting',
      'Industrial rigid pavements & substation foundations',
    ],
    qaTitle: 'Gate 03 Site Control',
    qaNote:
      'Continuous field lab cube testing, compaction density checks, and Zero-Harm daily toolbox audits on every active front.',
  },
  handover: {
    title: '04 / Testing, Commissioning & Lifecycle Care',
    summary:
      'Before any structure enters public or industrial service, JAL Group completes rigorous load, pressure, and documentation audits followed by structured O&M support.',
    deliverables: [
      'Non-destructive concrete & ultrasonic testing',
      'Full pipeline hydro-testing & surge checks',
      'As-built GIS & structural asset dossiers',
      'Preventive monsoon & structural maintenance',
    ],
    qaTitle: 'Gate 04 Handover Readiness',
    qaNote:
      'Joint client inspection, verified compliance test certificates, and structured defect-liability & O&M transition.',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.querySelectorAll('.nav-links a');
  const heroVisual = document.getElementById('hero-visual');
  const heroImg = document.getElementById('hero-img');
  const heroSwitchBtns = document.querySelectorAll('.hero-switch-btn');
  const sectorTabs = document.querySelectorAll('.sector-tab');
  const sectorSpread = document.getElementById('sector-spread');
  const stateButtons = document.querySelectorAll('.state-btn');
  const matrixCells = document.querySelectorAll('.matrix-cell');
  const stateDetail = document.getElementById('state-detail');
  const lifecycleBtns = document.querySelectorAll('.lifecycle-btn');
  const lifecyclePanel = document.getElementById('lifecycle-panel');
  const regionSelect = document.getElementById('region-state');
  const sectorSelect = document.getElementById('sector-interest');
  const inquiryForm = document.getElementById('inquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  // Preload all photography so interactive swaps feel instant
  [...Object.values(HERO_VIEWS), ...Object.values(SECTORS)].forEach((item) => {
    const img = new Image();
    img.src = item.image;
  });

  // Scroll Progress Bar & Active Section Tracking
  const sections = [...document.querySelectorAll('main section[id]')];
  const updateOnScroll = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    const scrollPos = window.scrollY + 130;
    let activeId = '';
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  };
  updateOnScroll();
  window.addEventListener('scroll', updateOnScroll, { passive: true });

  // Reveal on Scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // Mobile Menu Toggle & Outside-Click / Escape Close
  if (mobileToggle) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = header.classList.toggle('menu-open');
      mobileToggle.setAttribute('aria-expanded', String(open));
    });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('menu-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', (e) => {
      if (header.classList.contains('menu-open') && !header.contains(e.target)) {
        header.classList.remove('menu-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && header.classList.contains('menu-open')) {
        header.classList.remove('menu-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Hero Interactive Showcase Switcher
  heroSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = HERO_VIEWS[btn.dataset.heroKey];
      if (!view) return;
      heroSwitchBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      heroVisual.classList.add('is-swapping');
      setTimeout(() => {
        heroImg.src = view.image;
        heroImg.alt = view.alt;
        heroVisual.classList.remove('is-swapping');
      }, 150);
    });
  });

  // Render Core Sector Content
  function renderSector(key) {
    const s = SECTORS[key] || SECTORS.transport;
    sectorSpread.innerHTML = `
      <div class="sector-photo">
        <img src="${s.image}" alt="${s.imageAlt}" />
      </div>
      <div class="sector-copy">
        <span class="eyebrow">${s.eyebrow}</span>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        <dl class="sector-spec-table">
          <div class="spec-row">
            <dt>Primary Scope</dt>
            <dd>${s.scopeSummary}</dd>
          </div>
          <div class="spec-row">
            <dt>Delivery Models</dt>
            <dd>${s.deliveryModel}</dd>
          </div>
          <div class="spec-row">
            <dt>Engineering Basis</dt>
            <dd>${s.standards}</dd>
          </div>
        </dl>
        <ul class="sector-list">
          ${s.capabilities.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <a href="#contact" class="text-link" data-prefill-sector="${s.selectValue}">
          Discuss ${s.selectValue} Mandate &rarr;
        </a>
      </div>
    `;

    const sectorPrefill = sectorSpread.querySelector('[data-prefill-sector]');
    if (sectorPrefill && sectorSelect) {
      sectorPrefill.addEventListener('click', () => {
        sectorSelect.value = sectorPrefill.dataset.prefillSector;
      });
    }
  }

  sectorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      sectorTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderSector(tab.dataset.sector);
    });
  });

  renderSector('transport');

  // Render South Indian State Dossier
  function selectState(key) {
    const st = SOUTH_STATES[key] || SOUTH_STATES.karnataka;

    stateButtons.forEach((b) => {
      const match = b.dataset.state === key;
      b.classList.toggle('active', match);
      b.setAttribute('aria-selected', String(match));
    });

    matrixCells.forEach((cell) => {
      cell.classList.toggle('active', cell.dataset.state === key);
    });

    stateDetail.innerHTML = `
      <div>
        <div class="state-detail-kicker">${st.kicker}</div>
        <h3>${st.name}</h3>
        <p class="state-detail-desc">${st.description}</p>
        <div class="state-focus-grid">
          ${st.cells
            .map(
              (c) => `
            <div class="state-focus-cell">
              <div class="state-focus-label">${c.label}</div>
              <div class="state-focus-value">${c.value}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
      <div class="state-detail-footer">
        <span class="state-corridors-note">${st.corridors}</span>
        <a href="#contact" class="text-link" data-prefill-state="${st.selectValue}">
          Enquire for ${st.name} &rarr;
        </a>
      </div>
    `;

    const prefillLink = stateDetail.querySelector('[data-prefill-state]');
    if (prefillLink && regionSelect) {
      prefillLink.addEventListener('click', () => {
        regionSelect.value = prefillLink.dataset.prefillState;
      });
    }
  }

  stateButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectState(btn.dataset.state));
  });

  matrixCells.forEach((cell) => {
    cell.addEventListener('click', () => selectState(cell.dataset.state));
  });

  selectState('karnataka');

  // Render EPC Lifecycle Stage Panel
  function renderStage(key) {
    const stage = LIFECYCLE_STAGES[key] || LIFECYCLE_STAGES.survey;
    lifecycleBtns.forEach((btn) => {
      const match = btn.dataset.stage === key;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-selected', String(match));
    });

    lifecyclePanel.innerHTML = `
      <div>
        <h3>${stage.title}</h3>
        <p>${stage.summary}</p>
        <ul class="deliverables-list">
          ${stage.deliverables.map((d) => `<li>${d}</li>`).join('')}
        </ul>
      </div>
      <div class="lifecycle-qa-box">
        <strong>${stage.qaTitle}</strong>
        <p>${stage.qaNote}</p>
      </div>
    `;
  }

  lifecycleBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderStage(btn.dataset.stage));
  });

  renderStage('survey');

  // Footer deep links
  document.querySelectorAll('[data-jump-sector]').forEach((link) => {
    link.addEventListener('click', () => {
      const tab = document.querySelector(`.sector-tab[data-sector="${link.dataset.jumpSector}"]`);
      if (tab) tab.click();
    });
  });

  document.querySelectorAll('[data-jump-state]').forEach((link) => {
    link.addEventListener('click', () => selectState(link.dataset.jumpState));
  });

  // Contact Inquiry Form -> delivers directly to jalgroupdevelopers@outlook.com
  const RECIPIENT_EMAIL = 'jalgroupdevelopers@outlook.com';
  const submitBtn = inquiryForm.querySelector('button[type="submit"]');

  inquiryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('full-name').value.trim();
    const org = document.getElementById('organization').value.trim();
    const email = document.getElementById('work-email').value.trim();
    const region = regionSelect.value;
    const sector = sectorSelect.value;
    const brief = document.getElementById('project-brief').value.trim();

    if (!name || !org || !email || !brief || !email.includes('@')) {
      formFeedback.className = 'form-feedback error';
      formFeedback.textContent =
        'Please complete all required fields with a valid work email address.';
      return;
    }

    const subject = `JAL Group Inquiry: ${org} (${region} - ${sector})`;
    const mailBody = [
      `Name: ${name}`,
      `Organization: ${org}`,
      `Work Email: ${email}`,
      `South Indian State: ${region}`,
      `Infrastructure Sector: ${sector}`,
      ``,
      `Scope / Tender Summary:`,
      brief,
    ].join('\n');
    const mailtoHref = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailBody)}`;

    if (window.location.protocol === 'file:') {
      window.location.href = mailtoHref;
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `Opening your email client to send this inquiry to <strong>${RECIPIENT_EMAIL}</strong>. You can also email us directly via <a href="${mailtoHref}" class="text-link">${RECIPIENT_EMAIL}</a>.`;
      return;
    }

    const originalLabel = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Inquiry...';
    formFeedback.className = 'form-feedback';
    formFeedback.textContent = '';

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          organization: org,
          email,
          state: region,
          sector,
          message: brief,
          _subject: subject,
          _replyto: email,
          _template: 'table',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Submission service returned an error.');
      }

      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `<strong>Thank you, ${name}.</strong> Your inquiry for <strong>${org}</strong> (${region} &bull; ${sector}) has been routed to <strong>${RECIPIENT_EMAIL}</strong>.`;
      inquiryForm.reset();
    } catch (err) {
      formFeedback.className = 'form-feedback error';
      formFeedback.innerHTML = `Could not submit automatically right now. Please <a href="${mailtoHref}" class="text-link">click here to send directly to ${RECIPIENT_EMAIL}</a>.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
});
