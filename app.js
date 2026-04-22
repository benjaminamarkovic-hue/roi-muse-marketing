/**
 * ROI Muse V3 - Core Engine
 */

const MAX_STEPS = 8;

const state = {
    step: 0,
    propertyType: null,
    commercialType: null,
    platform: null,
    format: null,
    formData: {},
    imageOption: null,
    uploadedImageBase64: null,
    finalText: "",
    finalHashtags: [],
    view: 'generator'
};

// Data Structures
const platforms = [
    { id: 'social', title: 'Social Media', desc: 'Engage your audience' },
    { id: 'email', title: 'Email', desc: 'Newsletters & updates' },
    { id: 'ads', title: 'Paid Advertising', desc: 'Google & Meta Ads' },
    { id: 'print', title: 'Print / Direct Mail', desc: 'Postcards & flyers' },
    { id: 'blog', title: 'Blog Posts', desc: 'Web articles' }
];

const formats = {
    social: [
        { id: 'ig-story', title: 'Instagram Story' },
        { id: 'ig-post', title: 'Instagram Post' },
        { id: 'fb-post', title: 'Facebook Post' },
        { id: 'tiktok', title: 'TikTok Video Script' },
        { id: 'linkedin', title: 'LinkedIn Post' },
        { id: 'x-thread', title: 'X (Twitter) Thread' },
        { id: 'pinterest', title: 'Pinterest Pin' },
        { id: 'yt-shorts', title: 'YouTube Shorts Script' }
    ],
    email: [
        { id: 'newsletter', title: 'General Newsletter' },
        { id: 'listing', title: 'Property Listing Blast' },
        { id: 'market', title: 'Market Update' },
        { id: 'drip', title: 'Drip Campaign' },
        { id: 'investor', title: 'Investor Pitch Email' },
        { id: 'open-house', title: 'Open House Invite' }
    ],
    ads: [
        { id: 'google', title: 'Google Search Ad' },
        { id: 'fb-ad', title: 'Facebook Ad' },
        { id: 'linkedin-ad', title: 'LinkedIn Ad' },
        { id: 'retargeting', title: 'Retargeting Ad Copy' }
    ],
    print: [
        { id: 'just-listed', title: 'Just Listed Postcard' },
        { id: 'brochure', title: 'Property Brochure' },
        { id: 'flyer', title: 'Open House Flyer' },
        { id: 'door', title: 'Door Hanger' },
        { id: 'folder', title: 'Presentation Folder Insert' }
    ],
    blog: [
        { id: 'neighborhood', title: 'Neighborhood Guide' },
        { id: 'spotlight', title: 'Property Spotlight' },
        { id: 'invest', title: 'Investment Analysis Article' }
    ]
};

const commonMaterialQuestions = [
    { id: 'build_material', label: 'Building Material', type: 'radio', options: ['Wood', 'Brick', 'Stone', 'Concrete', 'Steel', 'Other'] },
    { id: 'floor_material', label: 'Floor Material', type: 'radio', options: ['Carpet', 'Tile', 'Marble', 'Hardwood', 'Laminate', 'Vinyl', 'Other'] },
    { id: 'interior_color', label: 'Interior Color Theme', type: 'radio', options: ['White', 'Beige', 'Gray', 'Greige', 'Taupe', 'Navy Blue', 'Sage Green', 'Charcoal', 'Terracotta', 'Yellow', 'Other'] }
];

const generationParameters = [
    { id: 'tone', label: '1. Brand Tone', sub: 'How does this sound?', type: 'select', options: ['Professional & Corporate', 'Luxury & High-End', 'Urgent / Just Listed', 'Casual & Inviting'] },
    { id: 'length', label: '2. Output Length', sub: 'How long should it be?', type: 'range', min: 1, max: 3, labels: ['Punchy', 'Standard', 'In-Depth'] },
    { id: 'emojis', label: '3. Emoji Intensity', sub: 'Visual markers rating', type: 'range', min: 1, max: 3, labels: ['None', 'Minimal', 'Maximum'] },
    { id: 'cta', label: '4. Target Call-to-Action', sub: 'What should they do next?', type: 'text', placeholder: 'e.g. Call to schedule a tour' }
];

const questions = {
    Residential: [
        { id: 'address', label: 'Property Address', type: 'text', placeholder: '123 Main St, Austin, TX' },
        { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '2015' },
        { id: 'beds', label: 'Bedrooms', type: 'text', placeholder: '4' },
        { id: 'baths', label: 'Bathrooms', type: 'text', placeholder: '3' },
        { id: 'sqft', label: 'Square Footage', type: 'text', placeholder: '2,500' },
        { id: 'price', label: 'Price', type: 'text', placeholder: '$650,000' },
        ...commonMaterialQuestions,
        { id: 'features', label: 'Key Features', type: 'text', placeholder: 'Pool, renovated kitchen' },
        { id: 'vibe', label: 'Vibe/Style', type: 'text', placeholder: 'Modern aesthetic, cozy' },
        { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Any extra details...' }
    ],
    Commercial: {
        multifamily: [
            { id: 'address', label: 'Property Address', type: 'text', placeholder: '100 Elm St' },
            { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '1998' },
            { id: 'units', label: 'Number of Units', type: 'text', placeholder: '4' },
            { id: 'unit_mix', label: 'Beds/Baths per unit', type: 'text', placeholder: '2 bed / 1 bath each' },
            { id: 'sqft', label: 'Total Square Footage', type: 'text', placeholder: '4,000' },
            { id: 'price', label: 'Price', type: 'text', placeholder: '$1,200,000' },
            ...commonMaterialQuestions,
            { id: 'features', label: 'Key Features', type: 'text', placeholder: 'On-site laundry, new roof' },
            { id: 'vibe', label: 'Vibe/Style', type: 'text', placeholder: 'Well-maintained, turnkey' },
            { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Fully occupied' }
        ],
        townhome: [
            { id: 'address', label: 'Property Address', type: 'text', placeholder: '450 Oak Ln' },
            { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '2020' },
            { id: 'units', label: 'Number of Units (if selling block)', type: 'text', placeholder: '1 or specify block' },
            { id: 'beds', label: 'Bedrooms', type: 'text', placeholder: '3' },
            { id: 'baths', label: 'Bathrooms', type: 'text', placeholder: '2.5' },
            { id: 'sqft', label: 'Square Footage', type: 'text', placeholder: '1,800' },
            { id: 'price', label: 'Price', type: 'text', placeholder: '$450,000' },
            ...commonMaterialQuestions,
            { id: 'features', label: 'Key Features', type: 'text', placeholder: 'Private yard, attached garage' },
            { id: 'additional_notes', label: 'HOA / Context', type: 'textarea', placeholder: 'HOA $150/mo' }
        ],
        apartment_complex: [
            { id: 'name', label: 'Complex Name/Location', type: 'text', placeholder: 'Sunset Heights Apartments' },
            { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '2005' },
            { id: 'units', label: 'Total Units', type: 'text', placeholder: '120' },
            { id: 'mix_1b', label: '# of 1b/1b', type: 'text', placeholder: '60' },
            { id: 'mix_2b', label: '# of 2b/2b', type: 'text', placeholder: '40' },
            { id: 'mix_3b', label: '# of 3b/2b+', type: 'text', placeholder: '20' },
            { id: 'price', label: 'Price/Cap Rate', type: 'text', placeholder: '$20M / 5.5% Cap' },
            ...commonMaterialQuestions,
            { id: 'features', label: 'Amenities', type: 'text', placeholder: 'Pool, gym, dog park' },
            { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Value add opportunity' }
        ],
        warehouse: [
            { id: 'name', label: 'Property Name/Location', type: 'text', placeholder: 'Industrial Park West' },
            { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '1980' },
            { id: 'sqft', label: 'Square Footage', type: 'text', placeholder: '50,000' },
            { id: 'clear_height', label: 'Clear Height', type: 'text', placeholder: '24 ft' },
            { id: 'loading_docks', label: 'Loading Docks/Doors', type: 'text', placeholder: '4 Dock High, 2 Grade Level' },
            { id: 'zoning', label: 'Zoning', type: 'text', placeholder: 'I-2 Heavy Industrial' },
            { id: 'price', label: 'Price/Lease Rate', type: 'text', placeholder: '$12/sqft NNN' },
            ...commonMaterialQuestions,
            { id: 'features', label: 'Key Features', type: 'text', placeholder: '3-phase power, fenced yard' },
            { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Easy access to interstate' }
        ],
        office: [
            { id: 'name', label: 'Building Name/Location', type: 'text', placeholder: 'Downtown Metro Tower' },
            { id: 'year_built', label: 'Year Built', type: 'text', placeholder: '1995 (Renovated 2022)' },
            { id: 'class', label: 'Building Class', type: 'text', placeholder: 'Class A' },
            { id: 'sqft', label: 'Square Footage Available', type: 'text', placeholder: '10,000' },
            { id: 'parking', label: 'Parking Ratio', type: 'text', placeholder: '3/1000' },
            { id: 'price', label: 'Lease Rate', type: 'text', placeholder: '$35/sqft/yr Full Service' },
            ...commonMaterialQuestions,
            { id: 'features', label: 'Amenities', type: 'text', placeholder: 'Conference center, cafe, fitness center' },
            { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Move-in ready suites available' }
        ],
        lots_land: [
            { id: 'address', label: 'Location/Address', type: 'text', placeholder: 'Hwy 64 Frontage' },
            { id: 'acreage', label: 'Acreage', type: 'text', placeholder: '5.2 Acres' },
            { id: 'zoning', label: 'Zoning', type: 'text', placeholder: 'Commercial / Mixed-Use' },
            { id: 'utilities', label: 'Utilities Available', type: 'text', placeholder: 'Water, Sewer, Electric at site' },
            { id: 'topography', label: 'Topography', type: 'text', placeholder: 'Flat, cleared' },
            { id: 'price', label: 'Asking Price', type: 'text', placeholder: '$1,500,000' },
            { id: 'features', label: 'Key Highlights', type: 'text', placeholder: 'High traffic count, corner lot' },
            { id: 'additional_notes', label: 'Additional Context', type: 'textarea', placeholder: 'Survey and Phase 1 Environmental complete' }
        ]
    }
};

// DOM Links
const appContainer = document.getElementById('app');
const themeBtn = document.getElementById('theme-btn');
const htmlEl = document.documentElement;

// Theme Toggle logic
themeBtn.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', newTheme);
    themeBtn.innerText = newTheme === 'dark' ? '☀️' : '🌙';
});

// Central Engine
window.dashboardFilter = 'All';

function toggleDashboard() {
    state.view = state.view === 'dashboard' ? 'generator' : 'dashboard';
    render();
}

function setDashboardFilter(filter) {
    window.dashboardFilter = filter;
    render();
}

function updateState(key, value, incrementStep = true) {
    state[key] = value;
    if(incrementStep) {
        if (state.step === 1 && state.propertyType === 'Residential') {
            state.step = 3; // Skip commercial type step
        } else {
            state.step++;
        }
    }
    render();
}

function prevStep() {
    if (state.step === 3 && state.propertyType === 'Residential') {
        state.step = 1; // Go back to property type from Platform
    } else {
        state.step--;
    }
    render();
}

function render() {
    appContainer.innerHTML = '';
    
    if (state.view === 'dashboard') {
        renderDashboard(appContainer);
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'wizard-container';
    wrapper.id = 'wizard-content';

    const landingBg = document.getElementById('landing-bg');
    if (landingBg) {
        if (state.step === 0) {
            landingBg.classList.add('active');
            landingBg.style.opacity = '1';
        } else {
            landingBg.classList.remove('active');
            landingBg.style.opacity = '0';
        }
    }
    
    // Clean up scroll listener safely whenever re-rendering if defined
    if(window.activeScrollEvent && state.step !== 0) {
        window.removeEventListener('scroll', window.activeScrollEvent);
    }
    
    // Inject Progress Bar if beyond Landing and before Results
    if (state.step > 0 && state.step < MAX_STEPS) {
        let percent = (state.step / MAX_STEPS) * 100;
        let progressHTML = `
            <div class="progress-wrapper">
                <div class="progress-fill" style="width: ${percent}%;"></div>
            </div>
        `;
        wrapper.innerHTML += progressHTML;
    }

    appContainer.appendChild(wrapper);

    switch (state.step) {
        case 0: renderLanding(wrapper); break;
        case 1: renderPropertyType(wrapper); break;
        case 2: renderCommercialType(wrapper); break;
        case 3: renderPlatform(wrapper); break;
        case 4: renderFormat(wrapper); break;
        case 5: renderForm(wrapper); break;
        case 6: renderImageOptions(wrapper); break;
        case 7: renderLoading(wrapper); break;
        case 8: renderResult(wrapper); break;
        default: renderLanding(wrapper);
    }
}

// ============================================================================
// STEP RENDERERS
// ============================================================================

function renderLanding(container) {
    const showcaseHtml = `
        <div class="full-screen-showcase" id="scroll-showcase">
            <div class="scroll-section">
                <div class="section-bg-blur" style="background-image: url('img_apartment.png');"></div>
                <div class="scroll-section-inner">
                    <div class="scroll-content hidden-left">
                        <h3>Luxury Apartment Complexes</h3>
                        <p>Enhance the presentation of your massive multifamily assets. Highlight premium amenities, pool access, unit configurations, and financial value-add opportunities with perfectly structured marketing copy tailored for investors and tenants.</p>
                    </div>
                    <div class="scroll-img hidden-right">
                        <img src="img_apartment.png" alt="Luxury Apartments" />
                    </div>
                </div>
            </div>

            <div class="scroll-section reverse">
                <div class="section-bg-blur" style="background-image: url('img_townhomes.png');"></div>
                <div class="scroll-section-inner">
                    <div class="scroll-content hidden-right">
                        <h3>Premium Townhome Blocks</h3>
                        <p>Launch townhome sales with urgency and stylistic flair. Whether selling single units or entire blocks, ROI Muse crafts descriptions that highlight the upscale modern lifestyle, exclusive HOA benefits, and private community vibes.</p>
                    </div>
                    <div class="scroll-img hidden-left">
                        <img src="img_townhomes.png" alt="Townhomes" />
                    </div>
                </div>
            </div>

            <div class="scroll-section">
                <div class="section-bg-blur" style="background-image: url('img_multifamily.png');"></div>
                <div class="scroll-section-inner">
                    <div class="scroll-content hidden-left">
                        <h3>Multifamily Homes & Estates</h3>
                        <p>Turnkey properties deserve elegant copy. Automatically generate feature-rich property blasts that perfectly summarize square footage, rental yield potential, and stunning architectural features designed to hook high-net-worth buyers.</p>
                    </div>
                    <div class="scroll-img hidden-right">
                        <img src="img_multifamily.png" alt="Multifamily Housing" />
                    </div>
                </div>
            </div>

            <div class="scroll-section reverse">
                <div class="section-bg-blur" style="background-image: url('img_office.png');"></div>
                <div class="scroll-section-inner">
                    <div class="scroll-content hidden-right">
                        <h3>Class-A Office Parks</h3>
                        <p>Attract Fortune 500 tenants and ambitious startups. Clearly lay out parking ratios, contiguous square footage, executive boardroom features, and building class through sleek, professional prose generated in seconds.</p>
                    </div>
                    <div class="scroll-img hidden-left">
                        <img src="img_office.png" alt="Office Park" />
                    </div>
                </div>
            </div>

            <div class="scroll-section">
                <div class="section-bg-blur" style="background-image: url('img_warehouse.png');"></div>
                <div class="scroll-section-inner">
                    <div class="scroll-content hidden-left">
                        <h3>Industrial Warehouses</h3>
                        <p>Drive distribution and logistics success. Make sure buyers immediately see key specifications like clear height, loading docks, zoning, and 3-phase power, wrapped in compelling direct-response marketing.</p>
                    </div>
                    <div class="scroll-img hidden-right">
                        <img src="img_warehouse.png" alt="Industrial Warehouse" />
                    </div>
                </div>
            </div>
            
            <div style="text-align: center; padding: 6rem 2rem; background: var(--color-bg);">
                <h3 style="font-size:2rem; margin-bottom:1rem; font-family:var(--font-heading)">Ready to elevate your listings?</h3>
                <button class="btn" style="transform:scale(1.1)" onclick="window.scrollTo({top:0, behavior:'smooth'}); setTimeout(() => updateState('step', 1, false), 500);">Start Generating 🚀</button>
            </div>
        </div>
    `;

    container.innerHTML += `
        <div class="animate-enter" style="text-align: center;">
            <p style="text-transform: uppercase; letter-spacing: 2px; color: var(--color-primary); font-weight: 600; margin-bottom: 0.5rem;">Welcome to</p>
            <h1 class="brand-title">ROI Muse</h1>
            <p class="subtitle">The Essential Tools, Training, and Coaching to Grow Your Wealth in Commercial and Multifamily Real Estate.</p>
            
            <div style="background: rgba(255,255,255,0.05); padding: 1.5rem; border-radius: 12px; margin-bottom: 2.5rem; text-align: left;">
                <h3 style="margin-bottom: 0.5rem; color: var(--color-text-main); font-size: 1.2rem;">Marketing Copilot</h3>
                <p style="color: var(--color-text-muted); font-size: 0.95rem;">Empower your brokerage. Let our AI construct highly-tailored, deal-winning text and imagery instantly.</p>
            </div>

            <button class="btn" style="margin-bottom: 2rem;" onclick="updateState('step', 1, false)">Start Generating 🚀</button>
        </div>
    `;

    setTimeout(() => {
        appContainer.innerHTML += showcaseHtml;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const hiddenElements = entry.target.querySelectorAll('.hidden-left, .hidden-right');
                if(entry.isIntersecting) {
                    hiddenElements.forEach(el => el.classList.add('visible'));
                } else {
                    hiddenElements.forEach(el => el.classList.remove('visible'));
                }
            });
        }, { threshold: 0.15 });

        const scrollSections = appContainer.querySelectorAll('.scroll-section');
        scrollSections.forEach(el => observer.observe(el));
        
        // Scroll fade hook
        const landingBg = document.getElementById('landing-bg');
        window.activeScrollEvent = () => {
            if(state.step !== 0) return;
            const scrolled = window.scrollY;
            if(landingBg) {
                // Fade out over 500px, start max 1
                let op = 1 - (scrolled / 500);
                if(op < 0) op = 0;
                landingBg.style.opacity = op;
            }
        };
        window.addEventListener('scroll', window.activeScrollEvent);
    }, 50);
}

function loadDraft(index) {
    try {
        const drafts = JSON.parse(localStorage.getItem('roiMuseDrafts')) || [];
        const targeted = drafts[index];
        if(targeted) {
            // Restore entire state
            state.propertyType = targeted.propertyType;
            state.commercialType = targeted.commercialType;
            state.platform = targeted.platform;
            state.format = targeted.format;
            state.formData = targeted.formData;
            state.imageOption = targeted.imageOption;
            state.uploadedImageBase64 = targeted.uploadedImageBase64;
            state.finalText = targeted.finalText;
            state.finalHashtags = targeted.finalHashtags || [];
            state.view = 'generator';
            updateState('step', 8, false);
        }
    } catch(e){}
}

function renderPropertyType(container) {
    container.innerHTML += `
        <div class="animate-enter">
            <h2 class="step-title">Select Property Type</h2>
            <div class="options-grid">
                <div class="option-card" tabindex="0" onkeypress="if(event.key==='Enter')updateState('propertyType', 'Residential')" onclick="updateState('propertyType', 'Residential')">
                    <h3>🏠 Residential</h3>
                    <p>Single Family, Multifamily</p>
                </div>
                <div class="option-card" tabindex="0" onkeypress="if(event.key==='Enter')updateState('propertyType', 'Commercial')" onclick="updateState('propertyType', 'Commercial')">
                    <h3>🏢 Commercial</h3>
                    <p>Office, Retail, Industrial</p>
                </div>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" onclick="prevStep()">Back</button>
            </div>
        </div>
    `;
}

function renderCommercialType(container) {
    const types = [
        { id: 'multifamily', icon: '🏘️', title: 'Multifamily' },
        { id: 'townhome', icon: '🏡', title: 'Townhome' },
        { id: 'apartment_complex', icon: '🏢', title: 'Apartments' },
        { id: 'warehouse', icon: '🏭', title: 'Warehouse' },
        { id: 'office', icon: '🏙️', title: 'Office' },
        { id: 'lots_land', icon: '🌳', title: 'Lots/Land' }
    ];

    const optionsHTML = types.map(t => `
        <div class="option-card" tabindex="0" onkeypress="if(event.key==='Enter')updateState('commercialType', '${t.id}')" onclick="updateState('commercialType', '${t.id}')">
            <h3 style="font-size:2.5rem; margin-bottom:0.5rem">${t.icon}</h3>
            <h3 style="font-size:1.1rem">${t.title}</h3>
        </div>
    `).join('');

    container.innerHTML += `
        <div class="animate-enter">
            <h2 class="step-title">Select Commercial Type</h2>
            <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
                ${optionsHTML}
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" onclick="prevStep()">Back</button>
            </div>
        </div>
    `;
}

function renderPlatform(container) {
    const optionsHTML = platforms.map(p => `
        <div class="option-card" tabindex="0" onkeypress="if(event.key==='Enter')updateState('platform', '${p.id}')" onclick="updateState('platform', '${p.id}')">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
        </div>
    `).join('');

    container.innerHTML += `
        <div class="animate-enter">
            <h2 class="step-title">Choose Distribution Channel</h2>
            <div class="options-grid">${optionsHTML}</div>
            <div class="btn-group">
                <button class="btn btn-secondary" onclick="prevStep()">Back</button>
            </div>
        </div>
    `;
}

function renderFormat(container) {
    const list = formats[state.platform];
    const optionsHTML = list.map(f => `
        <div class="option-card" tabindex="0" onkeypress="if(event.key==='Enter')updateState('format', '${f.title}')" onclick="updateState('format', '${f.title}')">
            <h3>${f.title}</h3>
        </div>
    `).join('');

    const pTitle = platforms.find(p => p.id === state.platform).title;

    container.innerHTML += `
        <div class="animate-enter">
            <h2 class="step-title">${pTitle} Output Formats</h2>
            <div class="options-grid" style="grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));">
                ${optionsHTML}
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" onclick="prevStep()">Back</button>
            </div>
        </div>
    `;
}

function renderForm(container) {
    const qList = state.propertyType === 'Residential' ? questions.Residential : questions.Commercial[state.commercialType];
    
    let formHTML = `<div class="animate-enter">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
            <h2 class="step-title" style="margin:0;">Details & Parameters</h2>
            <button class="btn-secondary" style="padding:0.4rem 1rem; border-radius:8px; font-size:0.8rem; cursor:pointer;" onclick="autofillDemo()">⚡ Autofill Demo</button>
        </div>
        <form id="prop-form">
        
        <div style="background:var(--color-panel-bg); padding:1.5rem; border-radius:12px; margin-bottom:2rem; border:1px solid var(--color-primary)">
            <h3 style="font-size:1.1rem; color:var(--color-primary); margin-bottom:1.5rem;">AI Generation Parameters</h3>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap:1.5rem;">
    `;
    
    // Inject Generation parameters
    generationParameters.forEach(gp => {
        formHTML += `<div class="form-group" style="margin-bottom:0;"><label>${gp.label}</label><span class="sub-label">${gp.sub}</span>`;
        if (gp.type === 'select') {
            formHTML += `<select class="form-select" name="${gp.id}">`;
            gp.options.forEach(o => formHTML += `<option value="${o}">${o}</option>`);
            formHTML += `</select>`;
        } else if (gp.type === 'range') {
            formHTML += `
                <input type="range" name="${gp.id}" min="${gp.min}" max="${gp.max}" step="1" value="2" />
                <div class="slider-labels">${gp.labels.map(l => `<span>${l}</span>`).join('')}</div>
            `;
        } else {
            formHTML += `<input class="form-input" type="text" name="${gp.id}" placeholder="${gp.placeholder}" />`;
        }
        formHTML += `</div>`;
    });

    formHTML += `</div></div><hr style="border:0; border-top:1px dashed var(--color-input-border); margin:2rem 0;"/>`;

    // Normal questions
    qList.forEach(q => {
        formHTML += `<div class="form-group"><label>${q.label}</label>`;
        if (q.type === 'text') {
            formHTML += `<input class="form-input" type="text" name="${q.id}" id="input_${q.id}" placeholder="${q.placeholder}" required />`;
        } else if (q.type === 'textarea') {
            formHTML += `<textarea class="form-textarea" name="${q.id}" id="input_${q.id}" placeholder="${q.placeholder}"></textarea>`;
        } else if (q.type === 'radio') {
            formHTML += `<div class="radio-group">`;
            q.options.forEach((opt, idx) => {
                const isOther = opt.toLowerCase() === 'other';
                const val = isOther ? 'other' : opt;
                const uId = `radio_${q.id}_${idx}`;
                formHTML += `
                    <div>
                        <input class="radio-input" type="radio" name="${q.id}" id="${uId}" value="${val}" ${idx===0 ? 'checked':''} onchange="toggleOther('${q.id}', ${isOther})"/>
                        <label class="radio-label" for="${uId}">${opt}</label>
                    </div>
                `;
            });
            formHTML += `</div>
                <div class="other-input-container" id="other_${q.id}">
                    <input class="form-input" style="margin-top:0.5rem" type="text" name="${q.id}_other" id="other_input_${q.id}" placeholder="Please specify..." />
                </div>`;
        }
        formHTML += `</div>`;
    });

    formHTML += `
        <div class="btn-group">
            <button type="button" class="btn btn-secondary" onclick="prevStep()">Back</button>
            <button type="submit" class="btn">Next: Visuals</button>
        </div>
        </form></div>
    `;

    container.innerHTML += formHTML;

    document.getElementById('prop-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        
        const finalData = {};
        for(let entry of fd.entries()) {
            finalData[entry[0]] = entry[1];
        }
        
        // Fix overrrides
        for(let q of qList) {
            if(q.type === 'radio' && finalData[q.id] === 'other') {
                finalData[q.id] = finalData[q.id + '_other'] || 'Unspecified';
            }
        }
        updateState('formData', finalData);
    });
}

window.toggleOther = function(fieldId, isOther) {
    const el = document.getElementById('other_' + fieldId);
    if(el) {
        if(isOther) el.classList.add('active');
        else el.classList.remove('active');
    }
}

window.autofillDemo = function() {
    if(state.propertyType === 'Commercial') {
        const ct = state.commercialType;
        if(ct === 'multifamily') {
            document.getElementById('input_address').value = "100 Elm St";
            document.getElementById('input_year_built').value = "1998";
            document.getElementById('input_units').value = "4";
            document.getElementById('input_unit_mix').value = "2 bed / 1 bath each";
            document.getElementById('input_sqft').value = "4,000";
            document.getElementById('input_price').value = "$1,200,000";
            document.getElementById('input_features').value = "On-site laundry, new roof";
            document.getElementById('input_vibe').value = "Well-maintained, turnkey";
            document.getElementById('input_additional_notes').value = "Fully occupied with stable tenants.";
        } else if (ct === 'townhome') {
            document.getElementById('input_address').value = "450 Oak Ln";
            document.getElementById('input_year_built').value = "2020";
            document.getElementById('input_units').value = "Single unit";
            document.getElementById('input_beds').value = "3";
            document.getElementById('input_baths').value = "2.5";
            document.getElementById('input_sqft').value = "1,800";
            document.getElementById('input_price').value = "$450,000";
            document.getElementById('input_features').value = "Private yard, attached garage";
            document.getElementById('input_additional_notes').value = "HOA covers exterior maintenance.";
        } else if (ct === 'apartment_complex') {
             document.getElementById('input_name').value = "Sunset Heights Apartments";
             document.getElementById('input_year_built').value = "2005";
             document.getElementById('input_units').value = "120";
             document.getElementById('input_mix_1b').value = "60";
             document.getElementById('input_mix_2b').value = "40";
             document.getElementById('input_mix_3b').value = "20";
             document.getElementById('input_price').value = "$20M / 5.5% Cap";
             document.getElementById('input_features').value = "Pool, gym, dog park";
             document.getElementById('input_additional_notes').value = "Value add opportunity through unit renovations.";
        } else if (ct === 'warehouse') {
             document.getElementById('input_name').value = "Industrial Park West";
             document.getElementById('input_year_built').value = "1980";
             document.getElementById('input_sqft').value = "50,000";
             document.getElementById('input_clear_height').value = "24 ft";
             document.getElementById('input_loading_docks').value = "4 Dock High, 2 Grade Level";
             document.getElementById('input_zoning').value = "I-2 Heavy Industrial";
             document.getElementById('input_price').value = "$12/sqft NNN";
             document.getElementById('input_features').value = "3-phase power, fenced yard";
             document.getElementById('input_additional_notes').value = "Easy access to major interstate.";
        } else if (ct === 'office') {
             document.getElementById('input_name').value = "Downtown Metro Tower";
             document.getElementById('input_year_built').value = "1995 (Renovated 2022)";
             document.getElementById('input_class').value = "Class A";
             document.getElementById('input_sqft').value = "10,000 Contiguous";
             document.getElementById('input_parking').value = "3/1000";
             document.getElementById('input_price').value = "$35/sqft/yr Full Service";
             document.getElementById('input_features').value = "Conference center, cafe, fitness center";
             document.getElementById('input_additional_notes').value = "Move-in ready suites with stunning views.";
        } else if (ct === 'lots_land') {
             document.getElementById('input_address').value = "Hwy 64 Frontage";
             document.getElementById('input_acreage').value = "5.2 Acres";
             document.getElementById('input_zoning').value = "Commercial / Mixed-Use";
             document.getElementById('input_utilities').value = "Water, Sewer, Electric at site";
             document.getElementById('input_topography').value = "Flat, cleared";
             document.getElementById('input_price').value = "$1,500,000";
             document.getElementById('input_features').value = "High traffic count, corner lot";
             document.getElementById('input_additional_notes').value = "Survey and Phase 1 Environmental complete.";
        }
    } else {
        document.getElementById('input_address').value = "7712 Whisper Wood Trail";
        document.getElementById('input_year_built').value = "2018";
        document.getElementById('input_beds').value = "5";
        document.getElementById('input_baths').value = "4.5";
        document.getElementById('input_sqft').value = "4,200";
        document.getElementById('input_price').value = "$1,250,000";
        document.getElementById('input_features').value = "Infinity pool, chef's kitchen with Wolf appliances, private media room";
        document.getElementById('input_vibe').value = "Ultra-modern luxury retreat";
        document.getElementById('input_additional_notes').value = "This went under contract twice but buyer financing fell through. Must sell fast.";
    }
}

function renderImageOptions(container) {
    container.innerHTML += `
        <div class="animate-enter">
            <h2 class="step-title">Enhance with Visuals</h2>
            <p class="subtitle" style="margin-bottom:2rem;">Pair your generated content with a compelling image.</p>
            
            <div class="options-grid" style="grid-template-columns: 1fr;">
                <div class="upload-container" id="dropzone" onclick="document.getElementById('file-upload').click()">
                    <div class="upload-icon">📸</div>
                    <h3>Upload High-Res Picture</h3>
                    <p>Click or drag and drop an image here (JPG, PNG)</p>
                    <input type="file" id="file-upload" class="file-input" accept="image/*" />
                    <img id="preview-img" class="uploaded-preview" />
                </div>
            </div>

            <div class="options-grid">
                <div class="option-card" onclick="selectImageOption('ai')">
                    <h3>✨ Generate AI Image</h3>
                    <p>Pollinations AI Model (Auto-Prompted)</p>
                </div>
                <div class="option-card" onclick="selectImageOption('stock')">
                    <h3>🏢 Real Template</h3>
                    <p>Real photograph from web stock</p>
                </div>
                <div class="option-card" onclick="selectImageOption('none')">
                    <h3>❌ Proceed Text-Only</h3>
                    <p>Faster generation</p>
                </div>
            </div>
            <div class="btn-group">
                <button class="btn btn-secondary" onclick="prevStep()">Back</button>
            </div>
        </div>
    `;

    const uploadInput = document.getElementById('file-upload');
    const preview = document.getElementById('preview-img');
    const dropzone = document.getElementById('dropzone');

    uploadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if(!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
            preview.src = event.target.result;
            preview.style.display = 'inline-block';
            setTimeout(() => {
                state.uploadedImageBase64 = event.target.result;
                selectImageOption('upload');
            }, 500);
        };
        reader.readAsDataURL(file);
    });

    dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone.addEventListener('dragleave', (e) => { e.preventDefault(); dropzone.classList.remove('dragover'); });
    dropzone.addEventListener('drop', (e) => {
        e.preventDefault(); dropzone.classList.remove('dragover');
        if(e.dataTransfer.files.length) {
            uploadInput.files = e.dataTransfer.files;
            uploadInput.dispatchEvent(new Event('change'));
        }
    });
}

window.selectImageOption = function(option) {
    state.imageOption = option;
    if(option !== 'upload') state.uploadedImageBase64 = null;
    
    // Set text up during loader
    compileGenerativePayload();
    updateState('step', 7, false);
}

function compileGenerativePayload() {
    const { formData, propertyType } = state;
    let base = "";
    
    // Convert Tone
    const toneMap = {
        'Professional & Corporate': 'Elevate your enterprise.',
        'Luxury & High-End': 'Step into absolute elegance.',
        'Urgent / Just Listed': 'Act fast, this will not last!',
        'Casual & Inviting': 'Imagine yourself right here.'
    };
    
    let hook = toneMap[formData.tone] || toneMap['Professional & Corporate'];
    let emojis = formData.emojis == "3" ? "🌟🔥🚀💎✨" : (formData.emojis == "2" ? "📍✨" : "");

    let blogIntro = "";
    if (state.platform === 'blog') {
        let isComm = propertyType === 'Commercial';
        let b1 = isComm ? `The commercial real estate landscape is constantly evolving, and securing the right asset is paramount for portfolio growth.` : `Finding a true dream home in today's fast-paced real estate market can feel like an impossible task.`;
        let b2 = `However, every once in a while, a uniquely positioned opportunity like ${formData.name || formData.address || 'this property'} enters the market to disrupt the status quo.`;
        let b3 = `Built with ${formData.build_material && formData.build_material !== 'Other' ? formData.build_material : 'exceptional'} construction, it stands as a testament to diligent design and thoughtful architecture.`;
        let b4 = `Stepping inside, you will find that the interior is defined by a compelling ${formData.interior_color && formData.interior_color !== 'Other' ? formData.interior_color : 'modern'} color theme that elegantly ties the functional spaces together.`;
        let b5 = isComm ? `For ambitious investors, the strategic layout and key highlights like ${formData.features || 'premium amenities'} provide an incredible foundation for growth and high returns.` : `For prospective buyers, the layout feels undeniably perfectly balanced, especially with standout features like ${formData.features || 'its cozy amenities'} creating a truly inviting atmosphere.`;
        let b6 = `Whether you are focused on immediate move-in readiness or long-term value appreciation, this listing confidently delivers on all fronts.`;
        let b7 = `Its location alone presents an unmatched lifestyle and investment narrative that is incredibly rare to find in today's inventory.`;
        let b8 = `Read on below to discover the exact specifications and granular details that make this property an unmissable opportunity.`;
        
        blogIntro = `${b1} ${b2} ${b3} ${b4} ${b5} ${b6} ${b7} ${b8}\n\n`;
    }

    // Mock Text Compilation
    if(propertyType === 'Commercial') {
        const title = formData.name || formData.address || "PRIME COMMERCIAL OPPORTUNITY";
        base += `${emojis} NEW LISTING - ${title} - YEAR BUILT: ${formData.year_built || 'N/A'}\n\n`;
        base += blogIntro;
        base += `${hook} We are thrilled to present an ultra-premium ${state.commercialType.replace('_', ' ')} opportunity covering detailed requirements of discerning investors.\n\n`;
        
        let customSpecs = "";
        let k = Object.keys(formData);
        if(k.includes("units") && formData.units) customSpecs += `- Units: ${formData.units}\n`;
        if(k.includes("sqft") && formData.sqft) customSpecs += `- Total SqFt: ${formData.sqft}\n`;
        if(k.includes("acreage") && formData.acreage) customSpecs += `- Acreage: ${formData.acreage}\n`;
        if(k.includes("clear_height") && formData.clear_height) customSpecs += `- Clear Height: ${formData.clear_height}\n`;
        if(k.includes("zoning") && formData.zoning) customSpecs += `- Zoning: ${formData.zoning}\n`;
        if(k.includes("class") && formData.class) customSpecs += `- Building Class: ${formData.class}\n`;
        if(k.includes("mix_1b")) customSpecs += `- Unit Mix: 1B: ${formData.mix_1b} | 2B: ${formData.mix_2b} | 3B+: ${formData.mix_3b}\n`;
        
        base += `Distinguished Highlights:\n- Financials/Rate: ${formData.price}\n${customSpecs}- Build: Featuring stunning ${formData.build_material || 'premium'} architecture\n- Finishes: ${formData.floor_material || 'Quality'} flooring with a ${formData.interior_color || 'neutral'} palette.\n- Key Assets/Amenities: ${formData.features || formData.utilities || 'Contact for details'}\n\n`;
        if(formData.additional_notes) base += `Investor Notes: ${formData.additional_notes}\n\n`;
    } else {
        base += `${emojis} DREAM HOME JUST LISTED - ${formData.address}\n\n`;
        base += blogIntro;
        base += `${hook} Welcome to a beautifully crafted property built in ${formData.year_built || 'recent years'}, embodying a ${formData.vibe}.\n\n`;
        base += `Property Specs:\n- Demographics: ${formData.beds} Beds | ${formData.baths} Baths | ${formData.sqft} sqft\n- Price: ${formData.price}\n- Foundation: Custom ${formData.build_material} with ${formData.floor_material} flooring throughout, tied together with ${formData.interior_color} accents.\n- Extras: ${formData.features}\n\n`;
        if(formData.additional_notes) base += `Broker Notes: ${formData.additional_notes}\n\n`;
    }
    
    base += `\n>> ${formData.cta || "Reach out to our ROI Muse Agents today to secure your tour!"}`;
    
    // Hashtag Extraction
    state.finalHashtags = ['#ROIMuse', propertyType==='Commercial'?'#CommercialRealEstate':'#RealEstateLife', '#JustListed', '#PropertyInvestment'];

    // Adjust Length
    if(formData.length == "1") {
        base = base.substring(0, 200) + "...\n" + formData.cta;
    }

    state.finalText = base;
}

function renderLoading(container) {
    container.innerHTML += `
        <div class="loader-container animate-enter">
            <div class="spinner"></div>
            <h2 class="step-title">Agents Processing</h2>
            <p class="subtitle">Drafting collaborative canvas for <strong>${state.format}</strong>...</p>
        </div>
    `;
    setTimeout(() => { updateState('step', 8, false); }, 2500);
}

function renderResult(container) {
    saveToHistory();

    let imageHtml = '';
    if (state.imageOption === 'upload' && state.uploadedImageBase64) {
        imageHtml = `<img src="${state.uploadedImageBase64}" class="result-image" alt="Uploaded Property" />`;
    } else if (state.imageOption === 'ai') {
        let specificType = 'luxury residential home exterior';
        if (state.propertyType === 'Commercial') {
            const types = {
                'multifamily': 'multifamily home exterior, duplex or triplex',
                'townhome': 'modern townhome block exterior',
                'apartment_complex': 'large modern apartment complex exterior, multi-story building',
                'warehouse': 'exterior of a large industrial warehouse, loading docks, functional commercial park setting',
                'office': 'commercial office building exterior, corporate architecture, glass windows',
                'lots_land': 'beautiful empty plot of land, natural landscape, real estate lot'
            };
            specificType = types[state.commercialType] || 'commercial real estate building';
        }
        
        let materialInfo = state.formData.build_material && state.formData.build_material !== 'Other' && state.formData.build_material !== 'Unspecified' 
            ? ` ${state.formData.build_material} construction.` : '';
            
        let colorInfo = state.formData.interior_color && state.formData.interior_color !== 'Other' && state.formData.interior_color !== 'Unspecified' 
            ? ` ${state.formData.interior_color} color theme.` : '';
            
        let prompt = `${specificType}, real estate photography, highest quality.${materialInfo}${colorInfo}`;
        let aiSeed = state.imageSeed || Math.floor(Math.random() * 1000000);
        const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=800&height=500&nologo=true&seed=${aiSeed}`;
        imageHtml = `<img src="${url}" crossorigin="anonymous" class="result-image" alt="AI Generated ${specificType}" />`;
    } else if (state.imageOption === 'stock') {
        let keyword = state.propertyType === 'Commercial' ? state.commercialType.replace('_', '') : 'house';
        if(state.commercialType === 'apartment_complex') keyword = 'apartment,building';
        if(state.commercialType === 'lots_land') keyword = 'empty,land';
        if(state.commercialType === 'multifamily') keyword = 'duplex,house';
        
        let seed = state.imageSeed || Math.floor(Math.random() * 1000000);
        let url = `https://loremflickr.com/800/500/${encodeURIComponent(keyword)},exterior,realestate?random=${seed}`;
        imageHtml = `<img src="${url}" crossorigin="anonymous" class="result-image" alt="Real Template" />`;
    }

    // Determine Layout Logic (Mockup or Standard)
    let isSocialMockup = state.format.includes('Story') || state.format.includes('Post') || state.format.includes('Pin') || state.format.includes('Shorts');
    
    let contentWrapper = '';
    if(isSocialMockup) {
        contentWrapper = `
            <div class="phone-mockup">
                <div class="phone-screen">
                    <div class="phone-mockup-header">12:00 📶 Social Preview</div>
                    ${imageHtml}
                    <div class="result-content">
                        <textarea id="ai-output" class="editable-ai-content" style="min-height: 200px; border:none; padding:0; font-size: 0.9rem;" spellcheck="false"></textarea>
                        <div class="hashtags-container" style="border:none; padding-top:0.5rem; margin-top:0.5rem;">
                            ${state.finalHashtags.map(tag => `<span class="hashtag-pill">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    } else {
        contentWrapper = `
            <div class="standard-canvas">
                ${imageHtml}
                <textarea id="ai-output" class="editable-ai-content" spellcheck="false"></textarea>
                <div class="hashtags-container">
                    ${state.finalHashtags.map(tag => `<span class="hashtag-pill">${tag}</span>`).join('')}
                </div>
            </div>
        `;
    }

    let actionBtnText = "Submit";
    if (state.platform === 'social') actionBtnText = "Post Now 🚀";
    else if (state.platform === 'email') actionBtnText = "Send Email ✉️";
    else if (state.platform === 'blog') actionBtnText = "Publish Blog 📝";
    else if (state.platform === 'ads') actionBtnText = "Launch Campaign 🎯";
    else if (state.platform === 'print') actionBtnText = "Send to Printer 🖨️";

    container.innerHTML += `
        <div class="animate-enter" style="width:100%;">
            <h2 class="step-title">Collaborative Canvas</h2>
            <p class="subtitle" style="margin-bottom:1rem;">Your AI draft is ready. Review, edit the text inside the bounds, and copy when satisfied.</p>
            
            <div class="result-layout">
                ${contentWrapper}
            </div>

            <div class="btn-group center" style="margin-top: 3rem;">
                <button class="btn btn-secondary" onclick="updateState('step', 0, false)">Home</button>
                <button class="btn btn-secondary" onclick="regenerateCopy()">↻ Re-Roll Copy</button>
                ${(state.imageOption === 'ai' || state.imageOption === 'stock') ? `<button class="btn btn-secondary" onclick="regenerateImage()">🖼️ Re-Roll Image</button>` : ''}
                <button class="btn" id="copy-btn" onclick="copyResult()">Copy to Clipboard 📋</button>
                <button class="btn" style="background:#0284c7;" onclick="alert('Action Triggered: ' + '${actionBtnText}')">${actionBtnText}</button>
            </div>
        </div>
    `;

    // Typewriter effect
    const tx = document.getElementById('ai-output');
    typewriterEffect(tx, state.finalText, 15);
}

function regenerateCopy() {
    compileGenerativePayload();
    updateState('step', 8, false);
}

window.regenerateImage = function() {
    state.imageSeed = Math.floor(Math.random() * 1000000);
    // Restart step 8 to refresh the dynamically generated URL
    updateState('step', 8, false);
}

function typewriterEffect(element, text, speed) {
    element.value = '';
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            element.value += text.charAt(i);
            i++;
            // Auto size textarea
            element.style.height = 'auto';
            element.style.height = (element.scrollHeight) + 'px';
            setTimeout(typeWriter, speed);
        }
    }
    typeWriter();
}

function saveToHistory() {
    try {
        let drafts = JSON.parse(localStorage.getItem('roiMuseDrafts')) || [];
        const entry = {
            propertyType: state.propertyType,
            platform: state.platform,
            format: state.format,
            formData: state.formData,
            imageOption: state.imageOption,
            // Skip saving gigantic base64 directly to history to avoid quota issues for now
            uploadedImageBase64: state.imageOption === 'upload' ? '' : null,
            finalText: state.finalText,
            finalHashtags: state.finalHashtags,
            date: new Date().toLocaleString()
        };
        drafts.unshift(entry);
        if(drafts.length > 5) drafts.pop(); // Keep last 5
        localStorage.setItem('roiMuseDrafts', JSON.stringify(drafts));
    } catch(e) {}
}

window.copyResult = function() {
    // Read the directly edited content out of the textarea
    const finalCopiedText = document.getElementById('ai-output').value + '\n\n' + state.finalHashtags.join(' ');
    navigator.clipboard.writeText(finalCopiedText);
    
    // Micro-interaction Success Array
    const btn = document.getElementById('copy-btn');
    btn.innerHTML = 'Copied! ✅';
    btn.classList.add('success-pop');
    fireConfetti();
    
    setTimeout(() => {
        btn.innerHTML = 'Copy to Clipboard 📋';
        btn.classList.remove('success-pop');
    }, 3000);
}

function fireConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = ''; // reset
    const colors = ['#10b981', '#34d399', '#ffffff', '#0ea5e9'];
    for(let i=0; i<60; i++) {
        const pt = document.createElement('div');
        pt.className = 'confetti';
        pt.style.left = Math.random() * 100 + 'vw';
        pt.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        pt.style.animationDuration = (Math.random() * 2 + 1) + 's';
        pt.style.opacity = Math.random();
        container.appendChild(pt);
    }
}

function renderDashboard(container) {
    let drafts = [];
    try {
        drafts = JSON.parse(localStorage.getItem('roiMuseDrafts')) || [];
    } catch(e) {}

    let filter = window.dashboardFilter || 'All';
    let filteredDrafts = drafts;
    if(filter !== 'All') {
        filteredDrafts = drafts.filter(d => {
            let pType = d.propertyType ? d.propertyType.toLowerCase() : '';
            if(filter === 'Commercial') return d.commercialType != null || pType === 'commercial';
            if(filter === 'Residential') return pType === 'residential';
            let cType = d.commercialType ? d.commercialType.toLowerCase().replace('_', ' ') : '';
            return pType === filter.toLowerCase() || cType === filter.toLowerCase();
        });
    }

    const categories = [
        'All', 'Residential', 'Commercial', 'Apartment Complex', 'Townhome', 'Warehouse', 'Office', 'Lots/Land'
    ];

    const sidebarHtml = categories.map(cat => `
        <button class="sidebar-btn ${filter === cat ? 'active' : ''}" onclick="setDashboardFilter('${cat}')">${cat}</button>
    `).join('');

    let gridHtml = '';
    if(filteredDrafts.length === 0) {
        gridHtml = `<div style="color:var(--color-text-muted); padding: 2rem;">No drafts found for this category.</div>`;
    } else {
        gridHtml = filteredDrafts.map((d, i) => {
            const globalIndex = drafts.indexOf(d);
            let displayTitle = d.commercialType ? d.commercialType.replace('_', ' ').toUpperCase() : (d.propertyType ? d.propertyType.toUpperCase() : 'PROPERTY');
            let blurb = d.finalText ? d.finalText.substring(0, 80) + '...' : 'Generated Draft';
            
            return `
            <div class="draft-card" onclick="loadDraft(${globalIndex})">
                <h3 style="font-size:1.2rem; color:var(--color-text-main); margin-bottom:0.5rem;">${d.format || 'Marketing Copy'}</h3>
                <div><span style="color:var(--color-primary); font-weight:bold;">${displayTitle}</span></div>
                <div style="font-size:0.9rem; color:var(--color-text-muted); margin-top:0.5rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                    ${blurb}
                </div>
                <div class="draft-time">🗓️ ${d.date || 'Recent'}</div>
            </div>`;
        }).join('');
    }

    container.innerHTML = `
        <div class="dashboard-wrapper animate-enter">
            <div class="dashboard-sidebar">
                <button class="btn btn-secondary" style="margin-bottom: 2rem; width: 100%; border: 1px solid var(--color-border); background:rgba(0,0,0,0.2)" onclick="toggleDashboard()">← Back Home</button>
                <h4>Filters</h4>
                ${sidebarHtml}
            </div>
            <div class="dashboard-content">
                <h2 style="font-size:2.5rem; margin-bottom: 2rem; color:var(--color-text-main);">Dashboard</h2>
                <div class="drafts-grid">
                    ${gridHtml}
                </div>
            </div>
        </div>
    `;
}

// Init Boot
render();
