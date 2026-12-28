(function () {
  'use strict';

  var BUSINESS = {
    phoneRaw: '919999026560',
    telHref: 'tel:+919999026560',
  };

  var STORAGE_KEY = 'hf_interior_latest_inquiry_v1';

  var TIER_RATES = {
    essential: { min: 1100, max: 1450, label: '₹1,100 – ₹1,450 / sq. ft.' },
    signature: { min: 1500, max: 2050, label: '₹1,500 – ₹2,050 / sq. ft.' },
    luxury: { min: 2150, max: 3000, label: '₹2,150 – ₹3,000 / sq. ft.' },
  };

  var PORTFOLIO_PROJECTS = [
    {
      id: 'courtyard-living-suite',
      title: 'Double-Height Living Suite',
      category: 'Living & Dining',
      scopeMap: 'Living Room & Bedroom Styling',
      location: 'Greater Noida West',
      areaSqFt: 620,
      year: 2025,
      timelineWeeks: 8,
      image: './assets/images/hero-living-room.jpg',
      alt: 'Double-height contemporary living room with custom fluted walnut media wall and linen sectional sofa',
      summary:
        'A calm, daylight-first living room anchored by a full-height fluted walnut media wall, recessed warm linear lighting, and low-profile upholstered seating.',
      materials: [
        'Smoked Walnut Veneer',
        'Honed Travertine',
        'Architectural Sheer Linen',
        'Warm 3000K Cove LEDs',
      ],
      deliverables: [
        '3D Concept & Lighting Layout',
        'Custom Carpentry & TV Unit',
        'False Ceiling & Curtain Pelmets',
        'Furniture & Soft Styling',
      ],
    },
    {
      id: 'greige-walnut-kitchen',
      title: 'Matte Greige & Walnut Kitchen',
      category: 'Modular Kitchen',
      scopeMap: 'Modular Kitchen & Wardrobes',
      location: 'Panchsheel Greens 2',
      areaSqFt: 240,
      year: 2025,
      timelineWeeks: 5,
      image: './assets/images/modular-kitchen.jpg',
      alt: 'Handleless matte warm-greige modular kitchen with fluted walnut island and veined marble countertop',
      summary:
        'Handleless modular cabinetry paired with a waterfall veined stone island, built on moisture-resistant BWR carcassing with soft-close European hardware.',
      materials: [
        'BWR Marine Plywood',
        'Anti-Fingerprint Acrylic',
        'Fluted Walnut Base',
        'Veined Quartz Waterfall',
      ],
      deliverables: [
        'Ergonomic Work-Triangle Plan',
        'Factory-Finish Modular Units',
        'Chimney & Appliance Integration',
        'Under-Cabinet Task Lighting',
      ],
    },
    {
      id: 'travertine-dining-salon',
      title: 'Travertine Dining & Crockery Salon',
      category: 'Living & Dining',
      scopeMap: 'Living Room & Bedroom Styling',
      location: 'Techzone 4, Noida Ext.',
      areaSqFt: 480,
      year: 2025,
      timelineWeeks: 7,
      image: './assets/images/dining-lounge.jpg',
      alt: 'Modern dining salon featuring an eight-seater honed travertine table and backlit fluted glass crockery cabinet',
      summary:
        'Open-plan dining and family lounge anchored by a sculptural stone table, limewash plaster backdrop, and floor-to-ceiling fluted glass crockery storage.',
      materials: [
        'Limewash Texture Paint',
        'Fluted Tinted Glass',
        'Solid Ash & Walnut Wood',
        'Brushed Bronze Pendant',
      ],
      deliverables: [
        'Space Flow & Partitioning',
        'Built-in Crockery Console',
        'Decorative Lighting Plan',
        'Custom Dining Joinery',
      ],
    },
    {
      id: 'serene-master-suite',
      title: 'Walnut Slat Master Bedroom',
      category: 'Bedrooms',
      scopeMap: 'Living Room & Bedroom Styling',
      location: 'Sector 1, Greater Noida West',
      areaSqFt: 360,
      year: 2024,
      timelineWeeks: 6,
      image: './assets/images/master-bedroom.jpg',
      alt: 'Serene master bedroom with upholstered bouclé headboard, vertical walnut slats, and recessed ceiling glow',
      summary:
        'Quiet hotel-grade bedroom detailing combining acoustic vertical walnut slats, floating bedside storage, and concealed cove lighting in a gypsum ceiling.',
      materials: [
        'Engineered Oak Flooring',
        'Stone Bouclé Upholstery',
        'Natural Walnut Louvers',
        'Gypsum Cove Ceiling',
      ],
      deliverables: [
        'Walk-in Wardrobe Coordination',
        'Headboard & Wall Paneling',
        'Concealed Electrical Routing',
        'Ambient Dimming Setup',
      ],
    },
    {
      id: 'boutique-executive-studio',
      title: 'Glass-Partition Executive Office',
      category: 'Commercial',
      scopeMap: 'Commercial & Office Fit-Out',
      location: 'Noida Expressway',
      areaSqFt: 1150,
      year: 2025,
      timelineWeeks: 9,
      image: './assets/images/executive-office.jpg',
      alt: 'Minimalist executive conference room with slimline black glass partitions and built-in charcoal shelving library',
      summary:
        'A focused leadership cabin and collaborative studio divided by slimline acoustic glass partitions, dark oak joinery, and integrated sample shelving.',
      materials: [
        'Anodized Aluminium Glass Grid',
        'Matte Charcoal Laminate',
        'Solid Oak Conference Table',
        'Linear Recessed Profiles',
      ],
      deliverables: [
        'Commercial Zoning & BOQ',
        'Acoustic Glazing & Partitions',
        'Library & Display Millwork',
        'HVAC & Electrical Fit-Out',
      ],
    },
    {
      id: 'atrium-foyer-architecture',
      title: 'Double-Height Atrium & Staircase',
      category: 'Architecture',
      scopeMap: 'Architectural Planning & 3D Design',
      location: 'Greater Noida',
      areaSqFt: 540,
      year: 2024,
      timelineWeeks: 14,
      image: './assets/images/atrium-staircase.jpg',
      alt: 'Contemporary double-height entrance foyer with travertine cladding, oak floating staircase, and overhead skylight',
      summary:
        'Full architectural entry sequence bringing natural zenithal light down through a skylight onto pale travertine cladding and solid oak floating treads.',
      materials: [
        'Vein-Cut Travertine Cladding',
        'Cantilevered Solid Oak',
        'Toughened Low-Iron Glass',
        'Architectural Skylight',
      ],
      deliverables: [
        'Architectural Floor Plans',
        'Structural Staircase Drawings',
        'Elevation & Cladding Details',
        'Site Supervision',
      ],
    },
  ];

  var SERVICES = [
    {
      id: 'turnkey-residential',
      index: '01',
      title: 'Full Home Turnkey Interiors',
      scopeMap: 'Full Home Turnkey Interiors',
      shortDesc:
        'End-to-end design, carpentry, civil upgrades, electrical, painting, and final handover for 2BHK, 3BHK, 4BHK apartments and independent villas.',
      typicalTimeline: '8 – 14 weeks',
      startingRateLabel: 'Custom BOQ after site visit',
      materials:
        'IS:710 BWR ply, HDHMR boards, PU / laminate / veneer finishes, branded hardware',
      deliverables: [
        'Complete 2D layout & photorealistic 3D views',
        'Room-wise itemized Bill of Quantities (BOQ)',
        'Dedicated site supervision & milestone updates',
        'Final deep cleaning & snag-list handover',
      ],
      whatsappTopic: 'Full Home Turnkey Interiors',
    },
    {
      id: 'modular-kitchen-wardrobes',
      index: '02',
      title: 'Modular Kitchens & Wardrobes',
      scopeMap: 'Modular Kitchen & Wardrobes',
      shortDesc:
        'Precision-built kitchens and floor-to-ceiling wardrobes tailored for daily Indian cooking, storage volume, and moisture durability.',
      typicalTimeline: '4 – 6 weeks',
      startingRateLabel: 'Quoted per running sq. ft.',
      materials:
        'Marine ply / HDHMR carcass, acrylic, matte PU or fluted laminate, soft-close channels',
      deliverables: [
        'Ergonomic work-triangle & storage zoning',
        'Corner units, tall pantries, and cutlery organizers',
        'Quartz/granite countertop & backsplash installation',
        'Chimney, hob, sink & appliance cut-out alignment',
      ],
      whatsappTopic: 'Modular Kitchen & Wardrobes',
    },
    {
      id: 'architectural-planning',
      index: '03',
      title: 'Architectural Planning & 3D Visualization',
      scopeMap: 'Architectural Planning & 3D Design',
      shortDesc:
        'Practical floor plans, front elevations, structural coordination, Vastu-aligned layouts, and realistic renders before site work begins.',
      typicalTimeline: '2 – 4 weeks',
      startingRateLabel: 'Consultation-based fee',
      materials:
        'CAD working drawings, plumbing/electrical schematics, material sample boards',
      deliverables: [
        'Conceptual & final architectural floor plans',
        '3D exterior elevation & interior walkthrough frames',
        'Electrical, lighting & false-ceiling CAD drawings',
        'Material & finish specification schedule',
      ],
      whatsappTopic: 'Architectural Planning & 3D Design',
    },
    {
      id: 'carpentry-woodwork',
      index: '04',
      title: 'Custom Carpentry, Woodwork & False Ceiling',
      scopeMap: 'Custom Carpentry & False Ceiling',
      shortDesc:
        'Skilled on-site joinery for TV media walls, mandir units, study desks, fluted paneling, doors, and layered POP / gypsum ceilings.',
      typicalTimeline: '3 – 6 weeks',
      startingRateLabel: 'Itemized per unit / sq. ft.',
      materials:
        'Seasoned teak/walnut veneers, louvers, Saint-Gobain gypsum boards, profile LED channels',
      deliverables: [
        'Custom TV consoles, foyer cabinets & mandirs',
        'Vertical wall paneling, CNC jaalis & fluted slats',
        'Acoustic gypsum false ceiling with concealed lighting',
        'Duco, PU polish & veneer melamine finishing',
      ],
      whatsappTopic: 'Custom Carpentry & False Ceiling',
    },
    {
      id: 'commercial-fitouts',
      index: '05',
      title: 'Commercial & Office Fit-Outs',
      scopeMap: 'Commercial & Office Fit-Out',
      shortDesc:
        'Clean, durable offices, retail studios, clinics, and showrooms designed to represent your business clearly and run smoothly day to day.',
      typicalTimeline: '6 – 12 weeks',
      startingRateLabel: 'Custom commercial BOQ',
      materials:
        'Slimline aluminium glass partitions, acoustic tiles, commercial vinyl/stone flooring',
      deliverables: [
        'Workstation density & conference zoning',
        'Reception counters, storage walls & glass cabins',
        'Structured cabling, lighting & AC duct coordination',
        'Phased execution to meet launch dates',
      ],
      whatsappTopic: 'Commercial & Office Interior Fit-Out',
    },
    {
      id: 'renovation-civil',
      index: '06',
      title: 'Home Renovation & Civil Upgrades',
      scopeMap: 'Home Renovation & Civil Work',
      shortDesc:
        'Reconfiguring dated layouts, upgrading bathrooms, replacing flooring, electrical rewiring, and waterproofing executed with one coordinated crew.',
      typicalTimeline: '5 – 10 weeks',
      startingRateLabel: 'Based on on-site assessment',
      materials:
        'Vitrified/marble tiling, concealed CPVC plumbing, elastomeric waterproofing, texture paints',
      deliverables: [
        'Non-load-bearing wall modification & tiling',
        'Bathroom & kitchen plumbing modernization',
        'Concealed wiring, DB panel & inverter routing',
        'Repainting, polish restoration & plaster repairs',
      ],
      whatsappTopic: 'Home Renovation & Civil Work',
    },
  ];

  /* Helpers */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeDigits(phone) {
    return String(phone).replace(/[^\d]/g, '');
  }

  function formatWhatsAppUrl(message) {
    return 'https://wa.me/' + BUSINESS.phoneRaw + '?text=' + encodeURIComponent(message.trim());
  }

  function estimateBudget(areaSqFt, tier) {
    var clamped = Math.max(100, Math.min(20000, Math.round(areaSqFt)));
    var rates = TIER_RATES[tier] || TIER_RATES.signature;
    var minLakhs = Math.round(((clamped * rates.min) / 100000) * 10) / 10;
    var maxLakhs = Math.round(((clamped * rates.max) / 100000) * 10) / 10;
    return {
      minLakhs: minLakhs,
      maxLakhs: maxLakhs,
      formattedRange: '₹' + minLakhs.toFixed(1) + 'L – ₹' + maxLakhs.toFixed(1) + 'L',
      rateLabel: rates.label,
    };
  }

  function generateReferenceId() {
    var now = new Date();
    var y = String(now.getFullYear()).slice(-2);
    var m = String(now.getMonth() + 1).padStart(2, '0');
    var d = String(now.getDate()).padStart(2, '0');
    var tail = String(now.getTime()).slice(-4);
    return 'HF-' + y + m + d + '-' + tail;
  }

  function attachImageFallback(imgEl) {
    if (!imgEl) return;
    imgEl.addEventListener('error', function () {
      var title = imgEl.getAttribute('data-fallback-title') || 'Interior Study';
      var parent = imgEl.parentElement;
      if (!parent) return;
      var box = document.createElement('div');
      box.className = 'img-fallback';
      box.setAttribute('role', 'img');
      box.setAttribute('aria-label', imgEl.alt || title);
      box.innerHTML =
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" style="width:28px;height:28px;color:#8c6d46;"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>' +
        '<div class="img-fallback-title">' +
        escapeHtml(title) +
        '</div>';
      parent.replaceChild(box, imgEl);
    });
  }

  function scrollToContactForm() {
    var section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(function () {
      var nameInput = document.getElementById('inquiry-name');
      if (nameInput && !nameInput.closest('form').hidden) {
        nameInput.focus({ preventScroll: true });
      }
    }, 450);
  }

  /* State */
  var activeCategory = 'All';
  var visibleProjects = PORTFOLIO_PROJECTS.slice();
  var lightboxIndex = null;
  var expandedServiceId = SERVICES[0].id;
  var calcArea = 1250;
  var calcTier = 'signature';
  var visitMode = 'Site Visit';

  /* Year */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* Hero image fallback */
  attachImageFallback(document.querySelector('.hero-image-frame img'));

  /* Mobile menu toggle */
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (mobileMenuBtn && mobileNav) {
    var menuIcon = mobileMenuBtn.querySelector('.icon-menu');
    var closeIcon = mobileMenuBtn.querySelector('.icon-close');

    function setMobileMenu(open) {
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      mobileMenuBtn.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      mobileNav.hidden = !open;
      if (menuIcon) menuIcon.hidden = open;
      if (closeIcon) closeIcon.hidden = !open;
    }

    mobileMenuBtn.addEventListener('click', function () {
      var isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileNav.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });
  }

  /* Scroll-to-contact triggers */
  document.querySelectorAll('[data-scroll-contact]').forEach(function (btn) {
    btn.addEventListener('click', scrollToContactForm);
  });

  /* Portfolio Render & Filter */
  var portfolioGrid = document.getElementById('portfolio-grid');
  var filterTabs = document.querySelectorAll('#portfolio-tabs .filter-tab');

  function renderPortfolio() {
    if (!portfolioGrid) return;
    visibleProjects =
      activeCategory === 'All'
        ? PORTFOLIO_PROJECTS.slice()
        : PORTFOLIO_PROJECTS.filter(function (p) {
            return p.category === activeCategory;
          });

    portfolioGrid.innerHTML = visibleProjects
      .map(function (project, index) {
        var isFeatured = activeCategory === 'All' && index === 0;
        var isRowPair = activeCategory === 'All' && (index === 0 || index === 1);
        return (
          '<article class="project-card' +
          (isFeatured ? ' is-featured' : '') +
          '">' +
          '<button type="button" class="project-trigger" data-project-index="' +
          index +
          '">' +
          '<div class="project-image-wrap' +
          (isRowPair ? ' is-row-pair' : '') +
          '">' +
          '<img src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.alt) +
          '" loading="lazy" referrerpolicy="no-referrer" data-fallback-title="' +
          escapeHtml(project.title) +
          '" />' +
          '</div>' +
          '<div class="project-meta tabular-nums">' +
          '<span>' +
          escapeHtml(project.category) +
          '</span>' +
          '<span aria-hidden="true" style="color:#b8b2a6;">·</span>' +
          '<span>' +
          project.areaSqFt +
          ' sq. ft.</span>' +
          '<span aria-hidden="true" style="color:#b8b2a6;">·</span>' +
          '<span>' +
          project.year +
          '</span>' +
          '</div>' +
          '<h3 class="project-title">' +
          escapeHtml(project.title) +
          '</h3>' +
          '<p class="project-summary">' +
          escapeHtml(project.summary) +
          '</p>' +
          '<span class="project-cta">View project details</span>' +
          '</button>' +
          '</article>'
        );
      })
      .join('');

    portfolioGrid.querySelectorAll('img').forEach(attachImageFallback);
    portfolioGrid.querySelectorAll('.project-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(Number(btn.getAttribute('data-project-index')));
      });
    });
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeCategory = tab.getAttribute('data-category') || 'All';
      filterTabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      closeLightbox();
      renderPortfolio();
    });
  });

  renderPortfolio();

  /* Lightbox Modal */
  var lightboxBackdrop = document.getElementById('lightbox-backdrop');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxNav = document.getElementById('lightbox-nav');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxEnquire = document.getElementById('lightbox-enquire');
  var lightboxWhatsapp = document.getElementById('lightbox-whatsapp');

  function updateLightboxContent() {
    if (lightboxIndex === null || !visibleProjects[lightboxIndex]) return;
    var project = visibleProjects[lightboxIndex];

    lightboxImg.src = project.image;
    lightboxImg.alt = project.alt;
    document.getElementById('lightbox-meta').textContent =
      project.category + ' · ' + project.location;
    document.getElementById('lightbox-title').textContent = project.title;
    document.getElementById('lightbox-area').textContent = project.areaSqFt + ' sq. ft.';
    document.getElementById('lightbox-timeline').textContent =
      project.timelineWeeks + ' weeks';
    document.getElementById('lightbox-year').textContent = String(project.year);
    document.getElementById('lightbox-summary').textContent = project.summary;
    document.getElementById('lightbox-materials').textContent =
      project.materials.join(' · ');
    document.getElementById('lightbox-deliverables').innerHTML = project.deliverables
      .map(function (item) {
        return '<li><span class="dash" aria-hidden="true">—</span><span>' + escapeHtml(item) + '</span></li>';
      })
      .join('');

    lightboxWhatsapp.href = formatWhatsAppUrl(
      'Hello H F Interior & Architect, I would like to enquire about ' +
        project.title +
        ' (' +
        project.category +
        '). Could we schedule a consultation or site visit?'
    );
    lightboxNav.hidden = visibleProjects.length <= 1;
  }

  function openLightbox(index) {
    if (!lightboxBackdrop || !visibleProjects[index]) return;
    lightboxIndex = index;
    updateLightboxContent();
    lightboxBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox() {
    if (!lightboxBackdrop || lightboxIndex === null) return;
    lightboxIndex = null;
    lightboxBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    if (lightboxIndex === null || visibleProjects.length <= 1) return;
    if (dir === 'next') {
      lightboxIndex = (lightboxIndex + 1) % visibleProjects.length;
    } else {
      lightboxIndex = (lightboxIndex - 1 + visibleProjects.length) % visibleProjects.length;
    }
    updateLightboxContent();
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener('click', function (event) {
      if (event.target === lightboxBackdrop) closeLightbox();
    });
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', function () {
      stepLightbox('prev');
    });
    lightboxNext.addEventListener('click', function () {
      stepLightbox('next');
    });
    lightboxEnquire.addEventListener('click', function () {
      if (lightboxIndex === null || !visibleProjects[lightboxIndex]) return;
      var project = visibleProjects[lightboxIndex];
      closeLightbox();
      prefillInquiry(
        project.scopeMap,
        'Interested in a similar space to "' +
          project.title +
          '" (' +
          project.areaSqFt +
          ' sq. ft. study).'
      );
    });
  }

  window.addEventListener('keydown', function (event) {
    if (lightboxIndex === null) return;
    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowRight') {
      stepLightbox('next');
    } else if (event.key === 'ArrowLeft') {
      stepLightbox('prev');
    }
  });

  /* Services Accordion */
  var servicesList = document.getElementById('services-list');

  function renderServices() {
    if (!servicesList) return;
    servicesList.innerHTML = SERVICES.map(function (service) {
      var isOpen = expandedServiceId === service.id;
      var waUrl = formatWhatsAppUrl(
        'Hello H F Interior & Architect, I would like to enquire about ' +
          service.whatsappTopic +
          '. Could we schedule a consultation or site visit?'
      );
      return (
        '<div class="service-item' +
        (isOpen ? ' is-open' : '') +
        '">' +
        '<button type="button" class="service-trigger" aria-expanded="' +
        String(isOpen) +
        '" data-service-id="' +
        escapeHtml(service.id) +
        '">' +
        '<div class="service-head">' +
        '<span class="service-index tabular-nums">' +
        escapeHtml(service.index) +
        '.</span>' +
        '<div>' +
        '<h3 class="service-title">' +
        escapeHtml(service.title) +
        '</h3>' +
        '<p class="service-short">' +
        escapeHtml(service.shortDesc) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<svg class="icon service-chevron" viewBox="0 0 24 24" aria-hidden="true">' +
        '<polyline points="6 9 12 15 18 9"></polyline>' +
        '</svg>' +
        '</button>' +
        (isOpen
          ? '<div class="service-panel">' +
            '<div class="service-specs">' +
            '<div>' +
            '<div class="service-spec-label">Typical timeline</div>' +
            '<div class="service-spec-value tabular-nums">' +
            escapeHtml(service.typicalTimeline) +
            ' · ' +
            escapeHtml(service.startingRateLabel) +
            '</div>' +
            '</div>' +
            '<div>' +
            '<div class="service-spec-label">Primary materials &amp; hardware</div>' +
            '<div class="service-spec-value">' +
            escapeHtml(service.materials) +
            '</div>' +
            '</div>' +
            '</div>' +
            '<div class="service-deliverables">' +
            '<div class="service-spec-label" style="margin-bottom:8px;">Included deliverables</div>' +
            '<ul class="deliverables-list">' +
            service.deliverables
              .map(function (item) {
                return (
                  '<li><span class="dash" aria-hidden="true">—</span><span>' +
                  escapeHtml(item) +
                  '</span></li>'
                );
              })
              .join('') +
            '</ul>' +
            '</div>' +
            '<div class="service-actions">' +
            '<button type="button" class="btn btn-primary" data-service-enquire="' +
            escapeHtml(service.id) +
            '">Request Site Visit</button>' +
            '<a href="' +
            escapeHtml(waUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn-outline">' +
            '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">' +
            '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>' +
            '</svg>' +
            'Estimate on WhatsApp' +
            '</a>' +
            '</div>' +
            '</div>'
          : '') +
        '</div>'
      );
    }).join('');

    servicesList.querySelectorAll('.service-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-service-id');
        expandedServiceId = expandedServiceId === id ? '' : id;
        renderServices();
      });
    });

    servicesList.querySelectorAll('[data-service-enquire]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-service-enquire');
        var found = SERVICES.find(function (s) {
          return s.id === id;
        });
        if (!found) return;
        prefillInquiry(
          found.scopeMap,
          'Requesting a consultation and BOQ estimate for ' + found.title + '.'
        );
      });
    });
  }

  renderServices();

  /* Copy Buttons */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    var timer = null;
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy') || '';
      var labelEl = btn.querySelector('span');

      function markCopied() {
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = 'Copied';
        if (timer) window.clearTimeout(timer);
        timer = window.setTimeout(function () {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = 'Copy';
        }, 2000);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(markCopied)
          .catch(function () {
            fallbackCopy(text);
            markCopied();
          });
      } else {
        fallbackCopy(text);
        markCopied();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (_err) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  /* Budget Estimator */
  var estimatorToggle = document.getElementById('estimator-toggle');
  var estimatorPanel = document.getElementById('estimator-panel');
  var calcAreaInput = document.getElementById('calc-area');
  var calcAreaValue = document.getElementById('calc-area-value');
  var calcRangeOutput = document.getElementById('calc-range-output');
  var calcRateOutput = document.getElementById('calc-rate-output');
  var tierTabs = document.querySelectorAll('.tier-tab');
  var applyEstimateBtn = document.getElementById('apply-estimate-btn');

  function updateEstimatorUI() {
    var est = estimateBudget(calcArea, calcTier);
    calcAreaValue.textContent = calcArea.toLocaleString('en-IN') + ' sq. ft.';
    calcRangeOutput.textContent = est.formattedRange;
    calcRateOutput.textContent = est.rateLabel + ' · full-home turnkey guide';
  }

  if (estimatorToggle && estimatorPanel) {
    estimatorToggle.addEventListener('click', function () {
      var isOpen = estimatorToggle.getAttribute('aria-expanded') === 'true';
      estimatorToggle.setAttribute('aria-expanded', String(!isOpen));
      estimatorPanel.hidden = isOpen;
      estimatorToggle.textContent = isOpen
        ? 'Need a rough budget guide first? Open estimator'
        : 'Hide rough budget guide';
    });

    calcAreaInput.addEventListener('input', function () {
      calcArea = Number(calcAreaInput.value);
      updateEstimatorUI();
    });

    tierTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        calcTier = tab.getAttribute('data-tier') || 'signature';
        tierTabs.forEach(function (t) {
          t.classList.toggle('is-active', t === tab);
        });
        updateEstimatorUI();
      });
    });

    applyEstimateBtn.addEventListener('click', function () {
      var est = estimateBudget(calcArea, calcTier);
      showFormView();
      document.getElementById('inquiry-area').value = String(calcArea);
      document.getElementById('inquiry-scope').value = 'Full Home Turnkey Interiors';
      var msgEl = document.getElementById('inquiry-message');
      if (!msgEl.value.trim()) {
        msgEl.value =
          'Looking for ' +
          calcTier +
          ' finish (~' +
          est.formattedRange +
          ' guide range).';
      }
      estimatorPanel.hidden = true;
      estimatorToggle.setAttribute('aria-expanded', 'false');
      estimatorToggle.textContent = 'Need a rough budget guide first? Open estimator';
      scrollToContactForm();
    });

    updateEstimatorUI();
  }

  /* Consultation Form + LocalStorage Confirmation */
  var inquiryForm = document.getElementById('inquiry-form');
  var inquiryConfirmation = document.getElementById('inquiry-confirmation');
  var nameInput = document.getElementById('inquiry-name');
  var phoneInput = document.getElementById('inquiry-phone');
  var propertySelect = document.getElementById('inquiry-property');
  var scopeSelect = document.getElementById('inquiry-scope');
  var areaInput = document.getElementById('inquiry-area');
  var messageInput = document.getElementById('inquiry-message');
  var errName = document.getElementById('err-name');
  var errPhone = document.getElementById('err-phone');
  var errArea = document.getElementById('err-area');
  var modeTabs = document.querySelectorAll('.mode-tab');

  modeTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      visitMode = tab.getAttribute('data-mode') || 'Site Visit';
      modeTabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
      });
    });
  });

  function clearErrors() {
    [errName, errPhone, errArea].forEach(function (el) {
      el.hidden = true;
      el.textContent = '';
    });
  }

  function showFormView() {
    inquiryConfirmation.hidden = true;
    inquiryForm.hidden = false;
  }

  function prefillInquiry(scope, note) {
    showFormView();
    clearErrors();
    if (scope) {
      scopeSelect.value = scope;
    }
    if (note) {
      messageInput.value = note;
    }
    scrollToContactForm();
  }

  function renderConfirmation(record) {
    var lines = [
      'Hello H F Interior & Architect,',
      record.referenceId ? 'Inquiry Ref: ' + record.referenceId : '',
      'Name: ' + record.name,
      'Phone: ' + record.phone,
      'Property: ' + record.propertyType,
      'Scope: ' + record.scope,
      record.areaSqFt ? 'Approx. Area: ' + record.areaSqFt + ' sq. ft.' : '',
      record.estimatedBudget ? 'Guide Budget: ' + record.estimatedBudget : '',
      'Preferred Mode: ' + record.visitMode,
      record.message ? 'Notes: ' + record.message : '',
    ].filter(Boolean);

    var waHref = formatWhatsAppUrl(lines.join('\n'));

    inquiryConfirmation.innerHTML =
      '<p class="confirm-kicker">Inquiry prepared · Ref ' +
      escapeHtml(record.referenceId) +
      '</p>' +
      '<h3 class="confirm-title">Thank you, ' +
      escapeHtml(record.name) +
      '.</h3>' +
      '<p class="confirm-lead">Your project details are saved on this device. Send them straight to our studio on WhatsApp or call us now to lock in your ' +
      escapeHtml(record.visitMode.toLowerCase()) +
      '.</p>' +
      '<dl class="confirm-dl">' +
      '<div><dt>Mobile</dt><dd class="tabular-nums">' +
      escapeHtml(record.phone) +
      '</dd></div>' +
      '<div><dt>Preferred Mode</dt><dd>' +
      escapeHtml(record.visitMode) +
      '</dd></div>' +
      '<div><dt>Property</dt><dd>' +
      escapeHtml(record.propertyType) +
      '</dd></div>' +
      '<div><dt>Scope</dt><dd>' +
      escapeHtml(record.scope) +
      '</dd></div>' +
      (record.areaSqFt
        ? '<div><dt>Approx. Area</dt><dd class="tabular-nums">' +
          escapeHtml(record.areaSqFt) +
          ' sq. ft.</dd></div>'
        : '') +
      (record.estimatedBudget
        ? '<div><dt>Guide Budget</dt><dd class="tabular-nums">' +
          escapeHtml(record.estimatedBudget) +
          '</dd></div>'
        : '') +
      (record.message
        ? '<div class="confirm-notes"><dt>Notes</dt><dd>' +
          escapeHtml(record.message) +
          '</dd></div>'
        : '') +
      '</dl>' +
      '<div class="confirm-actions">' +
      '<a href="' +
      escapeHtml(waHref) +
      '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">' +
      '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>' +
      '</svg>' +
      'Send via WhatsApp</a>' +
      '<a href="' +
      BUSINESS.telHref +
      '" class="btn btn-outline btn-lg">' +
      '<svg class="icon icon-sm" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>' +
      '</svg>' +
      'Call Now</a>' +
      '<button type="button" id="reset-inquiry-btn" class="reset-btn">' +
      '<svg class="icon icon-xs" viewBox="0 0 24 24" aria-hidden="true">' +
      '<polyline points="1 4 1 10 7 10"></polyline>' +
      '<path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>' +
      '</svg>' +
      'New inquiry</button>' +
      '</div>';

    inquiryForm.hidden = true;
    inquiryConfirmation.hidden = false;

    document.getElementById('reset-inquiry-btn').addEventListener('click', function () {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (_err) {
        /* ignore */
      }
      clearErrors();
      showFormView();
    });
  }

  /* Restore saved confirmation if present */
  try {
    var rawSaved = window.localStorage.getItem(STORAGE_KEY);
    if (rawSaved) {
      var parsed = JSON.parse(rawSaved);
      if (parsed && parsed.name && parsed.referenceId) {
        renderConfirmation(parsed);
      }
    }
  } catch (_err) {
    /* ignore */
  }

  inquiryForm.addEventListener('submit', function (event) {
    event.preventDefault();
    clearErrors();

    var name = nameInput.value.trim();
    var phone = phoneInput.value.trim();
    var digits = sanitizeDigits(phone);
    var areaStr = areaInput.value.trim();
    var hasError = false;

    if (name.length < 2) {
      errName.textContent = 'Please enter your full name.';
      errName.hidden = false;
      hasError = true;
    }

    if (digits.length < 10 || digits.length > 15) {
      errPhone.textContent = 'Enter a valid 10-digit mobile number.';
      errPhone.hidden = false;
      hasError = true;
    }

    var areaNum = Number(areaStr.replace(/,/g, ''));
    if (areaStr && (!Number.isFinite(areaNum) || areaNum < 50 || areaNum > 50000)) {
      errArea.textContent = 'Enter an area between 50 and 50,000 sq. ft.';
      errArea.hidden = false;
      hasError = true;
    }

    if (hasError) return;

    var isTurnkey = scopeSelect.value === 'Full Home Turnkey Interiors';
    var record = {
      referenceId: generateReferenceId(),
      name: name,
      phone: phone,
      propertyType: propertySelect.value,
      scope: scopeSelect.value,
      areaSqFt: areaStr,
      visitMode: visitMode,
      message: messageInput.value.trim(),
      estimatedBudget:
        isTurnkey && Number.isFinite(areaNum) && areaNum >= 100
          ? estimateBudget(areaNum, calcTier).formattedRange
          : undefined,
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch (_err) {
      /* ignore */
    }
    renderConfirmation(record);
  });

  [
    [nameInput, errName],
    [phoneInput, errPhone],
    [areaInput, errArea],
  ].forEach(function (pair) {
    pair[0].addEventListener('input', function () {
      pair[1].hidden = true;
      pair[1].textContent = '';
    });
  });
})();
