/**
 * Tower Foresight: Interactive Advisory & Statecraft Workbench Logic
 *
 * Provides accessible UI state management for:
 * 1. Fixed header surface separation on scroll and mobile navigation drawer
 * 2. Segmented client-mandate switcher (ASX boards vs Government departments)
 * 3. Supply-chain statecraft workbench with dynamic SVG value-chain choke-point diagram
 * 4. Executive briefing summary modal with keyboard focus restoration
 * 5. Confidential inquiry builder with direct mailto and clipboard copy support
 */

const STATECRAFT_VECTORS = [
    {
        id: 'vector-pricing',
        shortTitle: 'State-subsidised limit pricing',
        mechanismLabel: 'Market structure pressure',
        title: 'Subsidised Overcapacity and Predatory Limit Pricing',
        summary:
            'State-backed industrial champions operate under strategic market-share mandates rather than commercial return hurdles. By maintaining chronic overcapacity and periodically flooding global markets, state actors compress commodity prices below the marginal cost of Western competitors, starving greenfield projects of private debt and forcing allied mine curtailments.',
        activeStageIndex: 0,
        chokeNote: 'Primary pressure point: Upstream project bankability and midstream capital formation',
        stat1Value: '-59% to -73%',
        stat1Label: 'Cobalt and nickel price fall (2022 to 2025) driving allied mine closures',
        stat2Value: 'US$18B+',
        stat2Label: 'Allied public and private capital mobilised via price floors and DPA Title III',
        implication:
            'Standard consensus price decks fail to price deliberate market flooding. Capital allocation in critical minerals and refining requires sovereign price-floor underwriting, firm allied offtake, or balance-sheet insulation against multi-year price compression.'
    },
    {
        id: 'vector-licensing',
        shortTitle: 'Calibrated export licensing',
        mechanismLabel: 'Regulatory chokepoint control',
        title: 'Precision Export Licensing and Extraterritorial Reach',
        summary:
            'Fragmented trade rules have been unified into a centralised, legally binding export control architecture. Rather than blunt embargoes, discretionary licensing across gallium, germanium, battery-grade graphite, antimony, and heavy rare earths allows authorities to modulate global supply pressure with surgical precision.',
        activeStageIndex: 2,
        chokeNote: 'Primary pressure point: Cross-border export clearance and extraterritorial value-chain rules',
        stat1Value: '98% / 70%',
        stat1Label: 'Share of refined primary gallium and germanium subject to export licensing',
        stat2Value: '0.1% threshold',
        stat2Label: 'Extraterritorial rule asserting jurisdiction over foreign downstream goods',
        implication:
            'Compliance exposure now reaches deep into third-country sub-assemblies. Australian exporters and industrial buyers must audit bill-of-materials reliance on controlled midstream oxides, precursors, and permanent magnets before signing fixed delivery schedules.'
    },
    {
        id: 'vector-midstream',
        shortTitle: 'Midstream technology bans',
        mechanismLabel: 'Process and equipment lock-in',
        title: 'Export Prohibitions Across Separation, Refining, and Magnetics',
        summary:
            'Geological abundance does not confer supply security when midstream chemical processing is locked down. Export bans now cover solvent-extraction equipment, rare earth separation flowsheets, NdFeB magnet manufacturing tools, and specialised ion-exchange resins used to recover gallium.',
        activeStageIndex: 1,
        chokeNote: 'Primary pressure point: Cracking, leaching, solvent separation, and metallisation',
        stat1Value: '37 to 48 mos',
        stat1Label: 'Typical build and wet-commissioning horizon for greenfield allied refineries',
        stat2Value: 'Oxide spec',
        stat2Label: 'Binding gate separating bulk concentrate tonnes from customer-qualified output',
        implication:
            'Headline nameplate capacity rarely equals saleable output on day one. Investors and government funding bodies must audit element-level assays, independent engineering flowsheets, and multi-year customer qualification gates.'
    },
    {
        id: 'vector-traceability',
        shortTitle: 'End-user traceability exposure',
        mechanismLabel: 'Commercial intelligence collection',
        title: 'Mandatory Licensing Disclosures as an Industrial Spy Glass',
        summary:
            'Export licence applications compel foreign buyers to submit extensive files detailing chemical formulations, plant locations, inventory buffers, and end-customer identities. These filings provide foreign regulators with a granular map of Western industrial networks while shipments sit in administrative review.',
        activeStageIndex: 2,
        chokeNote: 'Primary pressure point: Mandatory end-user disclosures during export customs review',
        stat1Value: '45+ days',
        stat1Label: 'Frequent licensing review extensions creating working-capital and plant delays',
        stat2Value: 'Tiers 2 to 4',
        stat2Label: 'Sub-tier supplier network visibility exposed via end-user documentation',
        implication:
            'General Counsel and Chief Risk Officers must weigh commercial IP leakage and sovereign security obligations before permitting procurement teams or suppliers to lodge granular customer and formulation disclosures overseas.'
    },
    {
        id: 'vector-defence',
        shortTitle: 'Defence denials and policy linkage',
        mechanismLabel: 'Coercive diplomatic leverage',
        title: 'Targeted Defence Cut-Offs and Cross-Sector Policy Leverage',
        summary:
            'Categorical export denials for defence end-uses directly squeeze allied munitions, night-vision optics, guided weapons, and subsea systems reliant on antimony, germanium, and heavy rare earths. Simultaneously, licence approvals are linked to concessions in unrelated tariff or technology disputes.',
        activeStageIndex: 3,
        chokeNote: 'Primary pressure point: Sovereign defence primes and downstream industrial sustainment',
        stat1Value: '3x surge',
        stat1Label: 'Global antimony price escalation following dual-use export restrictions',
        stat2Value: 'AUKUS & allies',
        stat2Label: 'Direct sustainment exposure across guided weapons, optics, and energetics',
        implication:
            'Defence and national security agencies must stress-test sub-tier contractor stockpiles rather than relying on prime-contractor assurances, establishing pre-qualified allied supply corridors before geopolitical crises tighten access.'
    },
    {
        id: 'vector-reshoring',
        shortTitle: 'Downstream reshoring and asset capture',
        mechanismLabel: 'Value-chain relocation pressure',
        title: 'Downstream Reshoring Incentives and Upstream Asset Capture',
        summary:
            'Capping raw material and magnet exports while allowing unrestricted exports of finished motors and assemblies pressures foreign manufacturers to move high-value fabrication onshore. In parallel, state-backed capital acquires distressed upstream deposits across Africa, Southeast Asia, and Latin America.',
        activeStageIndex: 3,
        chokeNote: 'Primary pressure point: Downstream OEM assembly location and upstream equity control',
        stat1Value: '>US$14B',
        stat1Label: 'Strategic capital deployed into Indonesian nickel and regional midstream plants',
        stat2Value: '15 of 19',
        stat2Label: 'Major DRC cobalt operations under state-backed equity or offtake control',
        implication:
            'FIRB applicants, resource boards, and M&A committees must scrutinise joint ventures, structured offtake ties, and ultimate beneficial ownership early in transaction design to prevent national interest blocks.'
    }
];

const BRIEFING_SUMMARIES = {
    'brief-minerals': {
        meta: 'Strategic assessment · October 2026 · Prepared by Shaun Anthony',
        title: 'Allied Counter-Strategies Against Critical Mineral Market Manipulation',
        lead: 'An empirical examination of state-directed market flooding, formalised export control legislation, and the US$18 billion allied policy response across rare earths, battery anodes, and defence metals.',
        judgments: [
            'Non-market price flooding operates as a capital-denial instrument: The 59.5 per cent fall in cobalt and 73.1 per cent fall in nickel between 2022 and 2025 reflected subsidised overcapacity that rendered unassisted Western mines unbankable.',
            'Allied industrial policy has shifted into direct market-making: Landmark interventions, including the US$550 million Pentagon partnership and price floor for MP Materials and the US$8.5 billion US-Australia Critical Minerals Framework, establish sovereign price floors as enduring market features.',
            'Midstream chemical separation remains the decisive constraint: Export bans on solvent extraction equipment, gallium ion-exchange resins, and NdFeB magnet tooling require upstream Australian producers to secure independent refining flowsheets.'
        ],
        body: 'This assessment equips ASX resource boards, institutional investors, and departmental taskforces with a six-vector diagnostic model to stress-test capital projects against state price compression, administrative licensing delays, and extraterritorial dual-use rules.'
    },
    'brief-readiness': {
        meta: 'Technical due diligence · October 2026 · Material balance audit',
        title: 'Australian Rare Earths Supply Readiness Through 2032',
        lead: 'An engineering and commercial audit of Australia’s flagship rare earth projects across Lynas, Iluka (Eneabba), Arafura (Nolans), and Northern Minerals (Browns Range) on an oxide-equivalent basis.',
        judgments: [
            'Bulk concentrate tonnage does not equal separated oxide supply: Physical output follows ore multiplied by grade and beneficiation recovery to contained TREO, followed by element-specific cracking, leaching, separation recovery, and customer qualification.',
            'Schedule and feed-blend dependencies govern heavy rare earth availability: While Lynas provides an operating baseline (7,260 tonnes NdPr in FY26) and Iluka advances toward commissioning from mid-2027, heavy rare earth (DyTb) volumes hinge on third-party feed blends and unresolved final investment decisions.',
            'Offtake agreements secure commercial buyers rather than physical tonnes: Conditional term sheets and government announcements do not replace satisfied lender conditions precedent, integrated wet commissioning, and on-spec product acceptance.'
        ],
        body: 'Built for sovereign investment funds, industrial offtakers, and grant assessors, this methodology reconciles ASX quarterly production tables, definitive feasibility studies, and lender ramp profiles without unsupported interpolation.'
    },
    'brief-fdi': {
        meta: 'Empirical research & FIRB counsel · 2026 edition',
        title: 'Strategic Factor Bias in State-Directed Outward FDI',
        lead: 'How state-owned and state-influenced enterprises diverge from purely commercial investment gravity models, and how transaction principals can structure Australian infrastructure and resource deals to meet national security scrutiny.',
        judgments: [
            'Econometric evidence confirms strategic factor bias: Gravity-model estimation demonstrates that state-directed outward FDI systematically over-weights strategic minerals, critical infrastructure nodes, and dual-use capabilities relative to risk-adjusted commercial returns.',
            'Late remediation derails complex transactions: High-profile critical infrastructure rejections show that waiting for formal security agency objections leaves insufficient runway to restructure governance.',
            'Proactive governance and operational ringfencing preserve deal viability: Independent Australian board majorities, audited data-sovereignty protocols, and domestic operational control undertakings can reconcile capital inflows with the national interest.'
        ],
        body: 'Grounded in Shaun Anthony’s prize-winning University of Nottingham MSc dissertation and direct SES Band 1 leadership of Complex Cases in Treasury’s Foreign Investment Division, this guide supports corporate boards, global funds, and transaction counsel from pre-bid design to compliance.'
    },
    'brief-fragmentation': {
        meta: 'Indo-Pacific macro outlook · Late 2026',
        title: 'ASEAN’s Connector Economies Between Decoupling and Industrial Policy',
        lead: 'Separating selective supply-chain de-risking from wholesale economic fragmentation across Southeast Asian manufacturing, semiconductor assembly, and resource processing.',
        judgments: [
            'ASEAN functions as the primary hub of trade re-routing rather than autarky: Connector economies including Indonesia, Vietnam, Malaysia, and Singapore are absorbing dual-track capital inflows, from over US$14 billion in Indonesian nickel refining to expanded Western semiconductor packaging in Penang.',
            'Regional subsidiaries face acute regulatory cross-currents: Australian firms operating across ASEAN must navigate growing friction between US extraterritorial technology rules and reliance on Chinese midstream industrial inputs.',
            'Signposted scenario tracking outperforms single-point forecasts: Monitoring tariff pass-through, bilateral currency arrangements, and local-content mandates gives boards earlier warning of margin and compliance shifts.'
        ],
        body: 'Informed by three years at the Australian Embassy in Jakarta as Treasury Senior Representative to South-East Asia and service as Australia’s APEC Senior Finance Official, this briefing translates regional political economy into practical corporate strategy.'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initHeaderAndNavigation();
    initMandateTabs();
    initStatecraftWorkbench();
    initBriefingModals();
    initInquiryForm();
});

/**
 * Manages the fixed header's transparent-to-solid transition on scroll,
 * mobile navigation drawer toggle, and active navigation link highlighting.
 */
function initHeaderAndNavigation() {
    const headerEl = document.getElementById('site-header');
    const mobileToggleBtn = document.getElementById('mobile-nav-toggle');
    const primaryNavEl = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const trackedSections = document.querySelectorAll('main section[id]');

    /**
     * Updates header surface separation once the visitor scrolls past the top edge
     * so page content never collides behind transparent navigation links.
     */
    function syncHeaderScrollState() {
        if (!headerEl) {
            return;
        }
        const isScrolled = window.scrollY > 24;
        headerEl.classList.toggle('is-scrolled', isScrolled);

        let currentSectionId = '';
        const scrollProbe = window.scrollY + 140;

        trackedSections.forEach((sectionEl) => {
            if (scrollProbe >= sectionEl.offsetTop) {
                currentSectionId = sectionEl.id;
            }
        });

        navLinks.forEach((linkEl) => {
            const hrefTarget = linkEl.getAttribute('href');
            linkEl.classList.toggle('is-active', hrefTarget === `#${currentSectionId}`);
        });
    }

    syncHeaderScrollState();
    window.addEventListener('scroll', syncHeaderScrollState, { passive: true });

    if (mobileToggleBtn && primaryNavEl) {
        mobileToggleBtn.addEventListener('click', () => {
            const nextOpenState = mobileToggleBtn.getAttribute('aria-expanded') !== 'true';
            mobileToggleBtn.setAttribute('aria-expanded', String(nextOpenState));
            mobileToggleBtn.textContent = nextOpenState ? 'Close' : 'Menu';
            primaryNavEl.classList.toggle('is-open', nextOpenState);
            if (nextOpenState && headerEl) {
                headerEl.classList.add('is-scrolled');
            } else {
                syncHeaderScrollState();
            }
        });

        primaryNavEl.querySelectorAll('a').forEach((anchorEl) => {
            anchorEl.addEventListener('click', () => {
                mobileToggleBtn.setAttribute('aria-expanded', 'false');
                mobileToggleBtn.textContent = 'Menu';
                primaryNavEl.classList.remove('is-open');
            });
        });
    }
}

/**
 * Initialises the accessible segmented tab switcher in the Client Mandate section
 * with both pointer selection and Left/Right arrow keyboard navigation.
 */
function initMandateTabs() {
    const tabButtons = Array.from(document.querySelectorAll('.segmented-option[role="tab"]'));
    const tabPanels = Array.from(document.querySelectorAll('.mandate-panel[role="tabpanel"]'));

    if (tabButtons.length === 0) {
        return;
    }

    /**
     * Activates a specific client stream tab and reveals its corresponding panel.
     * @param {HTMLElement} selectedTab - The tab button chosen by the visitor.
     * @param {boolean} moveFocus - Whether keyboard focus should move to the tab.
     */
    function activateMandateTab(selectedTab, moveFocus = false) {
        const targetPanelId = selectedTab.getAttribute('data-target');

        tabButtons.forEach((btnEl) => {
            const isMatch = btnEl === selectedTab;
            btnEl.setAttribute('aria-selected', String(isMatch));
            btnEl.tabIndex = isMatch ? 0 : -1;
        });

        tabPanels.forEach((panelEl) => {
            panelEl.classList.toggle('is-active', panelEl.id === targetPanelId);
        });

        if (moveFocus) {
            selectedTab.focus();
        }
    }

    tabButtons.forEach((btnEl, index) => {
        btnEl.tabIndex = index === 0 ? 0 : -1;

        btnEl.addEventListener('click', () => {
            activateMandateTab(btnEl, false);
        });

        btnEl.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
                return;
            }
            event.preventDefault();
            const direction = event.key === 'ArrowRight' ? 1 : -1;
            const nextIndex = (index + direction + tabButtons.length) % tabButtons.length;
            activateMandateTab(tabButtons[nextIndex], true);
        });
    });
}

/**
 * Generates an accessible four-stage industrial value-chain flow list,
 * highlighting the exact choke point targeted by the selected statecraft vector.
 *
 * @param {number} activeStageIndex - Zero-based index (0 to 3) of the targeted stage.
 * @returns {string} Semantic HTML list markup string.
 */
function buildSupplyChainFlow(activeStageIndex) {
    const stages = [
        { title: 'Upstream mining', subtitle: 'Ore & concentrate' },
        { title: 'Midstream refining', subtitle: 'Separation & oxides' },
        { title: 'Export clearance', subtitle: 'Licensing & customs' },
        { title: 'Allied industry', subtitle: 'Defence & OEMs' }
    ];

    const itemsMarkup = stages
        .map((stage, idx) => {
            const isTargeted = idx === activeStageIndex;
            return `
                <li class="chain-node ${isTargeted ? 'is-targeted' : ''}">
                    <span class="chain-node-title">${stage.title}</span>
                    <span class="chain-node-sub">${stage.subtitle}</span>
                </li>
            `;
        })
        .join('');

    return `
        <ol class="chain-flow" aria-label="Four-stage critical supply chain showing active pressure point">
            ${itemsMarkup}
        </ol>
    `;
}

/**
 * Initialises the interactive Supply-Chain Statecraft Workbench, pairing a vertical
 * tab rail with empirical benchmarks and a dynamic value-chain choke-point diagram.
 */
function initStatecraftWorkbench() {
    const tablistEl = document.getElementById('vector-tablist');
    const stageEl = document.getElementById('vector-stage');

    if (!tablistEl || !stageEl) {
        return;
    }

    /**
     * Renders the detailed analytical panel for a given statecraft vector.
     * @param {Object} vectorItem - Vector data entry from STATECRAFT_VECTORS.
     */
    function renderVectorStage(vectorItem) {
        stageEl.innerHTML = `
            <div>
                <h3>${vectorItem.title}</h3>
                <p class="vector-stage-summary">${vectorItem.summary}</p>
            </div>

            <div class="chain-diagram-wrap">
                <div class="chain-diagram-caption">${vectorItem.chokeNote}</div>
                ${buildSupplyChainFlow(vectorItem.activeStageIndex)}
            </div>

            <div class="vector-benchmarks">
                <div>
                    <div class="benchmark-figure">${vectorItem.stat1Value}</div>
                    <div class="benchmark-caption">${vectorItem.stat1Label}</div>
                </div>
                <div>
                    <div class="benchmark-figure">${vectorItem.stat2Value}</div>
                    <div class="benchmark-caption">${vectorItem.stat2Label}</div>
                </div>
            </div>

            <div class="vector-counsel">
                <h4>Implication for Australian boards and policy leaders</h4>
                <p>${vectorItem.implication}</p>
            </div>
        `;
    }

    tablistEl.innerHTML = STATECRAFT_VECTORS.map(
        (vectorItem, idx) => `
            <button
                type="button"
                id="tab-${vectorItem.id}"
                class="vector-tab"
                role="tab"
                aria-selected="${idx === 0 ? 'true' : 'false'}"
                tabindex="${idx === 0 ? '0' : '-1'}"
                data-vector-id="${vectorItem.id}"
            >
                <span>${vectorItem.shortTitle}</span>
                <span class="vector-tab-arrow" aria-hidden="true">→</span>
            </button>
        `
    ).join('');

    renderVectorStage(STATECRAFT_VECTORS[0]);
    stageEl.setAttribute('aria-labelledby', `tab-${STATECRAFT_VECTORS[0].id}`);

    const vectorButtons = Array.from(tablistEl.querySelectorAll('.vector-tab'));

    /**
     * Switches the active statecraft vector tab and updates the stage content.
     * @param {HTMLElement} targetBtn - Button element to activate.
     * @param {boolean} focusTab - Whether to move focus for keyboard navigation.
     */
    function selectVectorButton(targetBtn, focusTab = false) {
        const vectorId = targetBtn.getAttribute('data-vector-id');
        const matchedVector = STATECRAFT_VECTORS.find((item) => item.id === vectorId);
        if (!matchedVector) {
            return;
        }

        vectorButtons.forEach((btnEl) => {
            const isSelected = btnEl === targetBtn;
            btnEl.setAttribute('aria-selected', String(isSelected));
            btnEl.tabIndex = isSelected ? 0 : -1;
        });

        stageEl.setAttribute('aria-labelledby', targetBtn.id);
        renderVectorStage(matchedVector);

        if (focusTab) {
            targetBtn.focus();
        }
    }

    vectorButtons.forEach((btnEl, idx) => {
        btnEl.addEventListener('click', () => {
            selectVectorButton(btnEl, false);
        });

        btnEl.addEventListener('keydown', (event) => {
            if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
                return;
            }
            event.preventDefault();
            const step = event.key === 'ArrowDown' ? 1 : -1;
            const nextIndex = (idx + step + vectorButtons.length) % vectorButtons.length;
            selectVectorButton(vectorButtons[nextIndex], true);
        });
    });
}

/**
 * Initialises the executive summary modal dialog with Escape-key dismissal,
 * backdrop click dismissal, and focus restoration to the triggering button.
 */
function initBriefingModals() {
    const backdropEl = document.getElementById('briefing-modal');
    const contentEl = document.getElementById('modal-dynamic-content');
    const closeBtn = document.getElementById('modal-close-btn');
    let lastTriggerEl = null;

    if (!backdropEl || !contentEl) {
        return;
    }

    /**
     * Closes the executive summary modal and restores focus to the trigger control.
     */
    function closeBriefingModal() {
        backdropEl.classList.remove('is-open');
        document.body.style.overflow = '';
        if (lastTriggerEl) {
            lastTriggerEl.focus();
            lastTriggerEl = null;
        }
    }

    document.querySelectorAll('[data-modal]').forEach((triggerBtn) => {
        triggerBtn.addEventListener('click', () => {
            const modalKey = triggerBtn.getAttribute('data-modal');
            const summaryData = BRIEFING_SUMMARIES[modalKey];
            if (!summaryData) {
                return;
            }

            lastTriggerEl = triggerBtn;
            contentEl.innerHTML = `
                <h3 id="modal-heading-title">${summaryData.title}</h3>
                <div class="modal-meta">${summaryData.meta}</div>
                <p class="modal-lead">${summaryData.lead}</p>
                <div class="modal-judgments">
                    <h4>Key analytical judgements</h4>
                    <ul>
                        ${summaryData.judgments.map((point) => `<li>${point}</li>`).join('')}
                    </ul>
                </div>
                <p>${summaryData.body}</p>
                <div class="modal-footer">
                    <span>Available as a bespoke boardroom briefing or departmental workshop.</span>
                    <a href="#engage" id="modal-commission-link" class="btn-pine">Commission full briefing</a>
                </div>
            `;

            backdropEl.classList.add('is-open');
            document.body.style.overflow = 'hidden';

            const commissionLink = document.getElementById('modal-commission-link');
            if (commissionLink) {
                commissionLink.addEventListener('click', () => {
                    backdropEl.classList.remove('is-open');
                    document.body.style.overflow = '';
                });
            }

            if (closeBtn) {
                closeBtn.focus();
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeBriefingModal);
    }

    backdropEl.addEventListener('click', (event) => {
        if (event.target === backdropEl) {
            closeBriefingModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && backdropEl.classList.contains('is-open')) {
            closeBriefingModal();
        }
    });
}

/**
 * Formats confidential consultation requests into a structured principal email
 * and provides both a direct mailto launcher and a clipboard copy option.
 */
function initInquiryForm() {
    const formEl = document.getElementById('executive-inquiry-form');
    const feedbackEl = document.getElementById('form-status-msg');

    if (!formEl || !feedbackEl) {
        return;
    }

    formEl.addEventListener('submit', (event) => {
        event.preventDefault();

        const senderName = document.getElementById('inq-name').value.trim();
        const senderOrg = document.getElementById('inq-org').value.trim();
        const advisoryTopic = document.getElementById('inq-topic').value;
        const contextNotes = document.getElementById('inq-notes').value.trim();

        const emailSubject = `Tower Foresight Briefing Inquiry: ${advisoryTopic} (${senderOrg})`;
        const emailBody = [
            'Shaun Anthony,',
            'Principal Adviser, Tower Foresight',
            '',
            `Organisation: ${senderOrg}`,
            `Contact: ${senderName}`,
            `Advisory focus: ${advisoryTopic}`,
            '',
            'Scope and timing:',
            contextNotes || 'To be discussed directly.'
        ].join('\n');

        const mailtoHref = `mailto:incanberra@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

        feedbackEl.hidden = false;
        feedbackEl.innerHTML = `
            <p>
                Briefing dossier prepared for <strong>${escapeHtml(senderName)}</strong> (${escapeHtml(senderOrg)}). Dispatch directly in your mail client or copy the formatted request.
            </p>
            <div class="feedback-actions">
                <a class="btn-primary" href="${mailtoHref}">Open in email client</a>
                <button type="button" id="copy-dossier-btn" class="text-action-btn">Copy request text</button>
            </div>
        `;

        const copyBtn = document.getElementById('copy-dossier-btn');
        if (copyBtn && navigator.clipboard) {
            copyBtn.addEventListener('click', () => {
                navigator.clipboard.writeText(`${emailSubject}\n\n${emailBody}`).then(() => {
                    copyBtn.textContent = 'Copied to clipboard';
                });
            });
        }
    });
}

/**
 * Escapes user-entered form text before rendering into status feedback HTML.
 * @param {string} rawText - Untrusted user input string.
 * @returns {string} HTML-safe string.
 */
function escapeHtml(rawText) {
    const tempDiv = document.createElement('div');
    tempDiv.textContent = rawText;
    return tempDiv.innerHTML;
}
