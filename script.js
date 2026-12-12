 const DOMAINS = [
      {
        id: 'webgpu-ai',
        name: 'WebGPU Browser AI',
        status: 'In The Shade',
        tags: ['quiet', 'margin', 'solo'],
        color: '#B8FF00',
        growth: 92,
        growthLabel: '+62% YoY',
        competition: 22,
        soloFeasibility: 94,
        scope2030: 93,
        trajectory: [8, 14, 24, 39, 58, 76, 88, 95],
        shortPitch: 'Run quantized AI & media compute directly on the user’s GPU inside the browser—zero cloud GPU bills.',
        whyNow: 'WebGPU is now shipping across major browsers while 1B–3B parameter models have become shockingly capable locally.',
        stack: ['WebGPU', 'Transformers.js', 'WebLLM', 'ONNX Runtime Web', 'Vanilla JS / TS'],
        standoutAngle: 'Market 100% privacy ("Files never leave your device") + instant offline speed with ~95% profit margins.',
        mvpPlan: [
          'Days 1–4: Integrate Transformers.js Whisper or PII-redaction model in a clean black UI.',
          'Days 5–9: Add drag-and-drop PDF/audio processing with Web Workers so UI stays 60fps.',
          'Days 10–14: Ship a zero-login demo on Product Hunt & Reddit privacy communities.'
        ]
      },
      {
        id: 'local-first',
        name: 'Local-First Web Apps',
        status: 'In The Shade',
        tags: ['quiet', 'margin', 'solo'],
        color: '#00F0FF',
        growth: 84,
        growthLabel: '+54% YoY',
        competition: 24,
        soloFeasibility: 90,
        scope2030: 89,
        trajectory: [10, 16, 25, 38, 55, 71, 82, 90],
        shortPitch: 'Instant-load, offline-capable software powered by SQLite-WASM & CRDTs with optional peer sync.',
        whyNow: 'Users are exhausted by laggy cloud SaaS and subscription fatigue. Local-first delivers native desktop speed on the web.',
        stack: ['SQLite-WASM', 'Yjs / Automerge', 'IndexedDB', 'TypeScript', 'PWA'],
        standoutAngle: 'Zero loading spinners, zero mandatory sign-up wall, and sub-16ms interactions.',
        mvpPlan: [
          'Days 1–5: Build an encrypted local-first expense or notes engine backed by IndexedDB.',
          'Days 6–10: Add instant JSON/Markdown export + optional peer-to-peer sync.',
          'Days 11–14: Publish a side-by-side speed benchmark video vs. legacy cloud apps.'
        ]
      },
      {
        id: 'smb-auto',
        name: 'Regional SMB Micro-Auto',
        status: 'In The Shade',
        tags: ['quiet', 'margin', 'solo'],
        color: '#B8FF00',
        growth: 79,
        growthLabel: '+44% YoY',
        competition: 28,
        soloFeasibility: 92,
        scope2030: 87,
        trajectory: [12, 18, 28, 41, 56, 70, 80, 87],
        shortPitch: 'WhatsApp & voice-driven billing, inventory, and appointment tools for Tier-2/3 clinics & wholesalers.',
        whyNow: 'Millions of regional businesses run on WhatsApp and paper. Big SaaS ignores them due to low ticket size.',
        stack: ['WhatsApp Cloud API', 'Node.js', 'SQLite / Postgres', 'Voice-to-Text', 'PWA'],
        standoutAngle: 'Vernacular voice-note input + zero-training onboarding directly inside WhatsApp.',
        mvpPlan: [
          'Days 1–4: Interview 5 local clinic or shop owners to isolate their #1 daily repetitive task.',
          'Days 5–10: Build a WhatsApp bot that logs orders/appointments and sends automated reminders.',
          'Days 11–14: Onboard 3 local beta customers for ₹999/mo.'
        ]
      },
      {
        id: 'green-finops',
        name: 'Green FinOps DevTools',
        status: 'In The Shade',
        tags: ['quiet', 'margin'],
        color: '#00F0FF',
        growth: 81,
        growthLabel: '+48% YoY',
        competition: 29,
        soloFeasibility: 84,
        scope2030: 85,
        trajectory: [9, 15, 22, 35, 50, 66, 77, 85],
        shortPitch: 'CI/CD tools that catch runaway cloud & AI inference spend and schedule jobs in low-carbon regions.',
        whyNow: 'AI API bills are spiking unpredictably while enterprise ESG reporting mandates tighten globally.',
        stack: ['Go / Rust', 'GitHub Actions', 'Terraform', 'AWS/GCP Billing APIs'],
        standoutAngle: 'Comment exact dollar & carbon savings directly on Pull Requests before code merges.',
        mvpPlan: [
          'Days 1–5: Create a CLI/GitHub Action that scans Terraform & Dockerfiles for oversized instances.',
          'Days 6–10: Add OpenAI/Anthropic token-cost estimator for prompt diffs.',
          'Days 11–14: Release open-source core on GitHub & Hacker News.'
        ]
      },
      {
        id: 'tinyml-edge',
        name: 'Edge IoT & TinyML',
        status: 'In The Shade',
        tags: ['quiet', 'solo'],
        color: '#FFB800',
        growth: 76,
        growthLabel: '+45% YoY',
        competition: 26,
        soloFeasibility: 78,
        scope2030: 84,
        trajectory: [11, 17, 24, 34, 48, 62, 74, 84],
        shortPitch: 'Ultra-low-power anomaly detection & smart sensors running ML on $5 microcontrollers.',
        whyNow: 'Factories, agriculture, and logistics need predictive alerts without paying for constant cellular/cloud bandwidth.',
        stack: ['Edge Impulse', 'C++ / Rust', 'ESP32', 'MQTT', 'WebSerial'],
        standoutAngle: 'Pair a $5 sensor with a slick browser-based WebSerial flasher & live dashboard.',
        mvpPlan: [
          'Days 1–5: Train a vibration/sound anomaly model on Edge Impulse for an ESP32.',
          'Days 6–10: Build a pure-black real-time telemetry dashboard using WebSerial/MQTT.',
          'Days 11–14: Document the build as a niche hardware-software case study.'
        ]
      },
      {
        id: 'agent-obs',
        name: 'AI Agent Observability',
        status: 'In The Shade',
        tags: ['quiet', 'margin'],
        color: '#FF2E93',
        growth: 89,
        growthLabel: '+68% YoY',
        competition: 34,
        soloFeasibility: 82,
        scope2030: 91,
        trajectory: [5, 11, 22, 40, 61, 78, 86, 91],
        shortPitch: 'Trace, replay, and guardrail autonomous AI agents so they don’t hallucinate or loop infinitely in production.',
        whyNow: 'Teams are deploying multi-step agents fast, but debugging why an agent took a wrong action is still a nightmare.',
        stack: ['OpenTelemetry', 'TypeScript', 'Python', 'ClickHouse / DuckDB'],
        standoutAngle: 'One-line SDK that gives visual step-by-step replay + automatic cost-loop circuit breakers.',
        mvpPlan: [
          'Days 1–5: Build a lightweight proxy middleware that logs LLM tool calls & latency.',
          'Days 6–10: Add a timeline replay UI with red-flag loop detection.',
          'Days 11–14: Share with indie AI builders on X & Discord.'
        ]
      },
      {
        id: 'spatial-web',
        name: 'Spatial Web / WebXR Tools',
        status: 'In The Shade',
        tags: ['quiet', 'solo'],
        color: '#00F0FF',
        growth: 74,
        growthLabel: '+41% YoY',
        competition: 25,
        soloFeasibility: 80,
        scope2030: 82,
        trajectory: [7, 12, 19, 29, 44, 59, 72, 82],
        shortPitch: 'Lightweight 3D product configurators & AR room-previews running natively in mobile browsers.',
        whyNow: 'E-commerce brands want interactive 3D previews without forcing customers to download heavy native apps.',
        stack: ['Three.js', 'WebXR', 'GLTF / USDZ', 'Tailwind CSS'],
        standoutAngle: 'Sub-2MB fast-loading 3D embeds that plug into Shopify/Webflow in 60 seconds.',
        mvpPlan: [
          'Days 1–5: Build a fast Three.js viewer with lighting presets and hotspot annotations.',
          'Days 6–10: Add embeddable iframe generator for small furniture/jewelry brands.',
          'Days 11–14: Pitch 10 D2C brands with a custom 3D demo of their hero product.'
        ]
      },
      {
        id: 'private-health-fin',
        name: 'Privacy-First Health/Fin',
        status: 'In The Shade',
        tags: ['quiet', 'margin', 'solo'],
        color: '#B8FF00',
        growth: 80,
        growthLabel: '+49% YoY',
        competition: 27,
        soloFeasibility: 88,
        scope2030: 86,
        trajectory: [10, 15, 23, 36, 51, 66, 78, 86],
        shortPitch: 'Zero-knowledge personal lab-report analyzers & net-worth trackers that store all data locally.',
        whyNow: 'People want AI insights on their blood tests and bank statements—but refuse to upload them to third-party clouds.',
        stack: ['IndexedDB', 'WebCrypto API', 'WebLLM', 'Chart.js'],
        standoutAngle: 'Open-source encryption + verifiable zero network requests in DevTools.',
        mvpPlan: [
          'Days 1–5: Build a CSV bank-statement parser that categorizes spend 100% client-side.',
          'Days 6–10: Add visual burn-rate charts and subscription leak detector.',
          'Days 11–14: Launch with a "Turn off your Wi-Fi and test it" challenge.'
        ]
      },
      {
        id: 'agentic-ai',
        name: 'Agentic AI Workflows',
        status: 'Booming',
        tags: ['booming'],
        color: '#00F0FF',
        growth: 96,
        growthLabel: '+78% YoY',
        competition: 74,
        soloFeasibility: 72,
        scope2030: 94,
        trajectory: [24, 44, 68, 86, 94, 96, 93, 91],
        shortPitch: 'Autonomous multi-step AI systems executing real workflows across APIs, codebases, and CRMs.',
        whyNow: 'Enterprises are shifting budgets from passive chat assistants to action-taking agents.',
        stack: ['LangGraph', 'MCP', 'Python', 'TypeScript', 'Structured Outputs'],
        standoutAngle: 'Specialize in high-reliability vertical agents with strict evals and human-in-the-loop approvals.',
        mvpPlan: [
          'Days 1–5: Connect an agent via MCP to a single painful workflow (e.g., support ticket triage).',
          'Days 6–10: Add deterministic validation & rollback logs.',
          'Days 11–14: Demo measurable hours saved per week.'
        ]
      },
      {
        id: 'generic-wrappers',
        name: 'Generic AI Wrappers',
        status: 'Overcrowded',
        tags: ['crowded'],
        color: '#FF2E93',
        growth: 32,
        growthLabel: '-18% Margin',
        competition: 95,
        soloFeasibility: 85,
        scope2030: 42,
        trajectory: [75, 88, 86, 70, 58, 50, 45, 42],
        shortPitch: 'Thin UI skins over mainstream LLM APIs with no proprietary data, workflow lock-in, or distribution moat.',
        whyNow: 'Foundation model providers are absorbing generic wrapper features natively every quarter.',
        stack: ['Next.js', 'OpenAI API', 'Basic Prompting'],
        standoutAngle: 'Pivot away from thin wrappers—embed deep domain workflows, local-first speed, or proprietary evals.',
        mvpPlan: [
          'Warning: Avoid building generic chat wrappers.',
          'Instead, pick any "In The Shade" niche from View 03 for 4x better odds.'
        ]
      }
    ];

    // ---------------------------------------------------------
    // 2. VIEW ROUTER & KEYBOARD SHORTCUTS (1-5)
    // ---------------------------------------------------------
    let currentView = 'home';
    let chartsInitialized = false;

    function switchView(viewId) {
      currentView = viewId;

      // Toggle panels
      document.querySelectorAll('.view-panel').forEach(p => p.classList.remove('active'));
      const target = document.getElementById(`view-${viewId}`);
      if (target) target.classList.add('active');

      // Update desktop pills
      document.querySelectorAll('.nav-pill').forEach(btn => {
        if (btn.dataset.view === viewId) {
          btn.className = 'nav-pill px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition flex items-center gap-2';
        } else {
          btn.className = 'nav-pill px-4 py-1.5 rounded-full text-xs font-medium text-neutral-400 hover:text-white transition flex items-center gap-2';
        }
      });

      // Update mobile pills
      document.querySelectorAll('.mob-pill').forEach(btn => {
        if (btn.dataset.view === viewId) {
          btn.className = 'mob-pill px-3 py-2 rounded-full text-[11px] font-mono font-bold bg-neonCyan text-black transition';
        } else {
          btn.className = 'mob-pill px-3 py-2 rounded-full text-[11px] font-mono font-semibold text-neutral-400 hover:text-white transition';
        }
      });

      // Trigger view-specific animations/inits
      if (viewId === 'home') animateKPIs();
      if (viewId === 'lab') {
        if (!chartsInitialized) {
          initCharts();
          chartsInitialized = true;
        } else {
          trajectoryChartInstance?.resize();
          opportunityChartInstance?.resize();
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Keyboard shortcuts 1-5
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'Escape') {
        closeDrawer();
        closeReportModal();
        return;
      }
      const map = { '1': 'home', '2': 'lab', '3': 'shade', '4': 'simulator', '5': 'services' };
      if (map[e.key]) {
        switchView(map[e.key]);
        showToast(`Switched to ${map[e.key].toUpperCase()} view`, 'cyan');
      }
    });

    // ---------------------------------------------------------
    // 3. HOME VIEW: QUICK PULSE & ANIMATED KPIs
    // ---------------------------------------------------------
    const quickPulseData = {
      booming: {
        badge: 'BOOMING NOW // HIGH VELOCITY',
        badgeColor: 'text-neonCyan border-neonCyan/40 bg-neonCyan/10',
        title: 'Agentic AI Workflows',
        metric: '+78% YoY',
        desc: 'Autonomous multi-step agents are replacing basic chatbots across engineering and ops. High upside, but competition is rising fast.',
        actionView: 'lab',
        actionText: 'Compare in Tech Battle →'
      },
      shade: {
        badge: 'IN THE SHADE // GOLDEN ZONE',
        badgeColor: 'text-neonLime border-neonLime/40 bg-neonLime/10',
        title: 'WebGPU Browser AI',
        metric: '22/100 Competition',
        desc: 'Run AI models directly on the user’s GPU with zero cloud bills and 100% privacy. Quietly compounding with massive solo-builder margins.',
        actionView: 'shade',
        actionText: 'Open Hidden Gems Vault →'
      },
      crowded: {
        badge: 'OVERCROWDED // AVOID CLONES',
        badgeColor: 'text-neonMagenta border-neonMagenta/40 bg-neonMagenta/10',
        title: 'Generic AI Wrappers',
        metric: '95/100 Saturated',
        desc: 'Thin chat skins with zero moat are getting crushed by native model updates. Pivot to local-first or vertical workflows instead.',
        actionView: 'simulator',
        actionText: 'Find Your Standout Pivot →'
      }
    };

    function setQuickPulse(mode) {
      const data = quickPulseData[mode];
      document.querySelectorAll('.qp-btn').forEach(btn => {
        if (btn.dataset.pulse === mode) {
          btn.className = 'qp-btn py-2 rounded-lg text-xs font-bold bg-white text-black transition';
        } else {
          btn.className = 'qp-btn py-2 rounded-lg text-xs font-semibold text-neutral-400 hover:text-white transition';
        }
      });

      document.getElementById('quickPulseBody').innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${data.badgeColor}">${data.badge}</span>
          <span class="text-xs font-mono font-bold text-white">${data.metric}</span>
        </div>
        <h3 class="text-2xl font-bold text-white">${data.title}</h3>
        <p class="text-xs sm:text-sm text-neutral-400 leading-relaxed">${data.desc}</p>
      `;

      const actionBtn = document.getElementById('qpActionBtn');
      actionBtn.textContent = data.actionText;
      actionBtn.onclick = () => switchView(data.actionView);
    }

    function animateKPIs() {
      document.querySelectorAll('.kpi-num').forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 24));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 22);
      });
    }

    // ---------------------------------------------------------
    // 4. ANALYTICS LAB: PURE BLACK CHARTS + TECH BATTLE
    // ---------------------------------------------------------
    let trajectoryChartInstance = null;
    let opportunityChartInstance = null;

    function initCharts() {
      Chart.defaults.color = '#888888';
      Chart.defaults.font.family = "'JetBrains Mono', monospace";

      // --- Chart 1: 2023–2030 Trajectory (Pure Black Background) ---
      const trajDomains = [
        DOMAINS.find(d => d.id === 'webgpu-ai'),
        DOMAINS.find(d => d.id === 'local-first'),
        DOMAINS.find(d => d.id === 'agentic-ai'),
        DOMAINS.find(d => d.id === 'agent-obs'),
        DOMAINS.find(d => d.id === 'generic-wrappers')
      ];

      const ctx1 = document.getElementById('trajectoryChart').getContext('2d');
      trajectoryChartInstance = new Chart(ctx1, {
        type: 'line',
        data: {
          labels: ['2023', '2024', '2025', '2026', '2027', '2028', '2029', '2030'],
          datasets: trajDomains.map(d => ({
            label: d.name,
            domainId: d.id,
            group: d.status === 'Booming' ? 'booming' : d.status === 'In The Shade' ? 'shade' : 'crowded',
            data: d.trajectory,
            borderColor: d.color,
            backgroundColor: 'transparent',
            borderWidth: d.status === 'Overcrowded' ? 2 : 2.8,
            borderDash: d.status === 'Overcrowded' ? [5, 5] : [],
            tension: 0.35,
            pointRadius: 3.5,
            pointBackgroundColor: '#000000',
            pointBorderColor: d.color,
            pointBorderWidth: 2,
            pointHoverRadius: 6
          }))
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(5, 5, 5, 0.95)',
              titleColor: '#ffffff',
              bodyColor: '#d4d4d4',
              borderColor: 'rgba(255,255,255,0.2)',
              borderWidth: 1,
              padding: 12,
              cornerRadius: 10
            }
          },
          scales: {
            x: {
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              border: { color: 'rgba(255, 255, 255, 0.12)' }
            },
            y: {
              min: 0,
              max: 105,
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              border: { color: 'rgba(255, 255, 255, 0.12)' }
            }
          }
        }
      });

      renderTrendChips();

      // --- Chart 2: Opportunity Matrix (Bubble Chart + Golden Zone) ---
      const goldenZonePlugin = {
        id: 'goldenZoneBlack',
        beforeDraw(chart) {
          const { ctx, scales: { x, y } } = chart;
          const xStart = x.getPixelForValue(0);
          const xEnd = x.getPixelForValue(40);
          const yTop = y.getPixelForValue(100);
          const yBottom = y.getPixelForValue(75);

          ctx.save();
          ctx.fillStyle = 'rgba(184, 255, 0, 0.07)';
          ctx.strokeStyle = 'rgba(184, 255, 0, 0.45)';
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1.2;
          ctx.fillRect(xStart, yTop, xEnd - xStart, yBottom - yTop);
          ctx.strokeRect(xStart, yTop, xEnd - xStart, yBottom - yTop);

          ctx.fillStyle = '#B8FF00';
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText('GOLDEN ZONE', xStart + 8, yTop + 15);
          ctx.restore();
        }
      };

      const ctx2 = document.getElementById('opportunityChart').getContext('2d');
      opportunityChartInstance = new Chart(ctx2, {
        type: 'bubble',
        plugins: [goldenZonePlugin],
        data: {
          datasets: [{
            label: 'Tech Domains',
            data: DOMAINS.map(d => ({
              x: d.competition,
              y: d.scope2030,
              r: Math.max(7, Math.round(d.soloFeasibility / 9)),
              domainId: d.id,
              name: d.name,
              color: d.color
            })),
            backgroundColor: DOMAINS.map(d => d.color + '44'),
            borderColor: DOMAINS.map(d => d.color),
            borderWidth: 2,
            hoverRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          onClick: (evt, elements) => {
            if (elements.length > 0) {
              const idx = elements[0].index;
              const item = opportunityChartInstance.data.datasets[0].data[idx];
              openDrawer(item.domainId);
            }
          },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: 'rgba(5, 5, 5, 0.95)',
              borderColor: 'rgba(255,255,255,0.2)',
              borderWidth: 1,
              padding: 10,
              callbacks: {
                label: (ctx) => {
                  const pt = ctx.raw;
                  return `${pt.name} (Comp: ${pt.x}, Scope: ${pt.y}) — Click for Blueprint`;
                }
              }
            }
          },
          scales: {
            x: {
              min: 0,
              max: 100,
              title: { display: true, text: 'Competition (0=Low, 100=Crowded)', color: '#777', font: { size: 10 } },
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              border: { color: 'rgba(255, 255, 255, 0.12)' }
            },
            y: {
              min: 35,
              max: 100,
              title: { display: true, text: '2030 Scope', color: '#777', font: { size: 10 } },
              grid: { color: 'rgba(255, 255, 255, 0.06)' },
              border: { color: 'rgba(255, 255, 255, 0.12)' }
            }
          }
        }
      });
    }

    function renderTrendChips() {
      const container = document.getElementById('trendChips');
      container.innerHTML = trajectoryChartInstance.data.datasets.map((ds, idx) => `
        <button onclick="toggleDatasetChip(${idx})" id="chip-${idx}" class="px-2.5 py-1 rounded-lg text-[11px] font-mono border flex items-center gap-1.5 transition" style="border-color: ${ds.borderColor}66; color: ${ds.hidden ? '#555' : '#fff'}; opacity: ${ds.hidden ? 0.45 : 1}; background: #000;">
          <span class="w-2 h-2 rounded-full" style="background:${ds.borderColor}"></span>
          ${ds.label}
        </button>
      `).join('');
    }

    function toggleDatasetChip(idx) {
      const ds = trajectoryChartInstance.data.datasets[idx];
      ds.hidden = !ds.hidden;
      trajectoryChartInstance.update();
      renderTrendChips();
    }

    function filterTrajectoryGroup(group, btnEl) {
      document.querySelectorAll('.tg-btn').forEach(b => {
        b.className = 'tg-btn px-3 py-1 rounded-lg text-xs font-semibold text-neutral-400 hover:text-white transition';
      });
      btnEl.className = 'tg-btn px-3 py-1 rounded-lg text-xs font-semibold bg-white text-black transition';

      trajectoryChartInstance.data.datasets.forEach(ds => {
        if (group === 'all') ds.hidden = false;
        else ds.hidden = ds.group !== group;
      });
      trajectoryChartInstance.update();
      renderTrendChips();
    }

    // --- Head-to-Head Tech Battle ---
    function initTechBattle() {
      const selA = document.getElementById('battleSelectA');
      const selB = document.getElementById('battleSelectB');
      const optionsHtml = DOMAINS.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
      selA.innerHTML = optionsHtml;
      selB.innerHTML = optionsHtml;
      selA.value = 'webgpu-ai';
      selB.value = 'generic-wrappers';
      runTechBattle();
    }

    function runTechBattle() {
      const a = DOMAINS.find(d => d.id === document.getElementById('battleSelectA').value);
      const b = DOMAINS.find(d => d.id === document.getElementById('battleSelectB').value);

      // Composite builder advantage score (higher growth, solo, scope, LOWER competition)
      const scoreA = Math.round((a.growth + (100 - a.competition) + a.soloFeasibility + a.scope2030) / 4);
      const scoreB = Math.round((b.growth + (100 - b.competition) + b.soloFeasibility + b.scope2030) / 4);
      const winner = scoreA > scoreB ? a : scoreB > scoreA ? b : null;

      const metrics = [
        { label: 'Growth Velocity', valA: a.growth, valB: b.growth },
        { label: 'Low-Competition Edge', valA: 100 - a.competition, valB: 100 - b.competition },
        { label: 'Solo-Builder Feasibility', valA: a.soloFeasibility, valB: b.soloFeasibility },
        { label: '2030 Future Scope', valA: a.scope2030, valB: b.scope2030 }
      ];

      document.getElementById('battleArena').innerHTML = `
        <div class="lg:col-span-8 space-y-4">
          ${metrics.map(m => `
            <div class="space-y-1.5">
              <div class="flex justify-between text-xs font-mono">
                <span class="text-neonCyan font-semibold">${m.valA}</span>
                <span class="text-neutral-400 uppercase text-[11px]">${m.label}</span>
                <span class="text-neonLime font-semibold">${m.valB}</span>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div class="h-2 bg-[#111] rounded-full overflow-hidden flex justify-end">
                  <div class="h-full bg-neonCyan rounded-full transition-all duration-500" style="width:${m.valA}%"></div>
                </div>
                <div class="h-2 bg-[#111] rounded-full overflow-hidden">
                  <div class="h-full bg-neonLime rounded-full transition-all duration-500" style="width:${m.valB}%"></div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="lg:col-span-4 p-5 rounded-2xl bg-black border border-white/15 text-center space-y-3">
          <div class="text-[10px] font-mono text-neonMagenta uppercase tracking-widest">INSTANT VERDICT</div>
          <div class="text-xl font-bold text-white">
            ${winner ? `${winner.name} Wins` : 'Dead Heat Tie'}
          </div>
          <div class="flex justify-center gap-4 text-xs font-mono">
            <span class="text-neonCyan">${a.name.split(' ')[0]}: <strong>${scoreA}</strong></span>
            <span class="text-neutral-600">|</span>
            <span class="text-neonLime">${b.name.split(' ')[0]}: <strong>${scoreB}</strong></span>
          </div>
          ${winner ? `<button onclick="openDrawer('${winner.id}')" class="mt-2 px-4 py-2 rounded-xl bg-white text-black text-xs font-bold hover:bg-neonLime transition">Inspect Winner Blueprint &rarr;</button>` : ''}
        </div>
      `;
    }

    // ---------------------------------------------------------
    // 5. IN THE SHADE: HIDDEN GEMS VAULT & MYSTERY RANDOMIZER
    // ---------------------------------------------------------
    const shadeGems = DOMAINS.filter(d => d.status === 'In The Shade');

    function renderGems(filter = 'all') {
      const list = filter === 'all' ? shadeGems : shadeGems.filter(g => g.tags.includes(filter));
      document.getElementById('gemsGrid').innerHTML = list.map(g => `
        <div id="gem-${g.id}" onclick="openDrawer('${g.id}')" class="cockpit-card cockpit-card-lime p-5 cursor-pointer flex flex-col justify-between group">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-neonLime/10 text-neonLime border border-neonLime/30">COMP ${g.competition}/100</span>
              <span class="text-xs font-mono font-bold text-white">${g.growthLabel}</span>
            </div>
            <h3 class="text-base font-bold text-white group-hover:text-neonLime transition mb-2">${g.name}</h3>
            <p class="text-xs text-neutral-400 leading-relaxed mb-4">${g.shortPitch}</p>
          </div>
          <div class="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono">
            <span class="text-neutral-400">Solo: <strong class="text-neonCyan">${g.soloFeasibility}%</strong></span>
            <span class="text-neonLime group-hover:translate-x-1 transition">Blueprint &rarr;</span>
          </div>
        </div>
      `).join('');
    }

    function filterGems(filter, btnEl) {
      document.querySelectorAll('.gem-fbtn').forEach(b => {
        b.className = 'gem-fbtn px-4 py-1.5 rounded-full text-xs font-semibold bg-black text-neutral-300 border border-white/15 hover:border-white transition';
      });
      btnEl.className = 'gem-fbtn px-4 py-1.5 rounded-full text-xs font-semibold bg-white text-black transition';
      renderGems(filter);
    }

    function spinMysteryGem() {
      // Reset to All so all cards are visible
      const allBtn = document.querySelector('#gemFilters button[data-filter="all"]');
      filterGems('all', allBtn);

      const btn = document.getElementById('spinGemBtn');
      btn.disabled = true;
      btn.classList.add('opacity-60');

      let ticks = 0;
      const totalTicks = 12;
      let lastId = null;

      const interval = setInterval(() => {
        if (lastId) document.getElementById(`gem-${lastId}`)?.classList.remove('border-neonLime', 'scale-[1.02]');
        const randomGem = shadeGems[Math.floor(Math.random() * shadeGems.length)];
        lastId = randomGem.id;
        const card = document.getElementById(`gem-${randomGem.id}`);
        if (card) card.classList.add('border-neonLime', 'scale-[1.02]');

        ticks++;
        if (ticks >= totalTicks) {
          clearInterval(interval);
          btn.disabled = false;
          btn.classList.remove('opacity-60');
          if (card) {
            card.classList.remove('scale-[1.02]');
            card.classList.add('gem-highlighted');
            setTimeout(() => card.classList.remove('gem-highlighted'), 2500);
          }
          showToast(`Mystery Gem Locked: ${randomGem.name}!`, 'lime');
          setTimeout(() => openDrawer(randomGem.id), 450);
        }
      }, 95);
    }

    // ---------------------------------------------------------
    // 6. BLUEPRINT SLIDE-OVER DRAWER (WITH 4 INTERNAL TABS)
    // ---------------------------------------------------------
    let activeDrawerDomain = null;
    let activeDrawerTab = 'overview';

    function openDrawer(domainId) {
      const domain = DOMAINS.find(d => d.id === domainId);
      if (!domain) return;
      activeDrawerDomain = domain;
      activeDrawerTab = 'overview';

      const badge = document.getElementById('drawerBadge');
      badge.textContent = domain.status;
      badge.style.color = domain.color;
      badge.style.border = `1px solid ${domain.color}55`;
      badge.style.background = `${domain.color}15`;

      document.getElementById('drawerTitle').textContent = domain.name;
      document.getElementById('drawerSubtitle').textContent = `${domain.growthLabel} • Competition ${domain.competition}/100 • 2030 Scope ${domain.scope2030}/100`;

      renderDrawerTab();

      const backdrop = document.getElementById('drawerBackdrop');
      const drawer = document.getElementById('blueprintDrawer');
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        drawer.classList.remove('translate-x-full');
      });
    }

    function closeDrawer() {
      const backdrop = document.getElementById('drawerBackdrop');
      const drawer = document.getElementById('blueprintDrawer');
      backdrop.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => backdrop.classList.add('hidden'), 220);
    }

    function setDrawerTab(tab) {
      activeDrawerTab = tab;
      renderDrawerTab();
    }

    function renderDrawerTab() {
      if (!activeDrawerDomain) return;
      const d = activeDrawerDomain;

      document.querySelectorAll('.dtab-btn').forEach(btn => {
        if (btn.dataset.dtab === activeDrawerTab) {
          btn.className = 'dtab-btn pb-3 px-2 text-xs font-mono font-bold text-neonCyan border-b-2 border-neonCyan transition';
        } else {
          btn.className = 'dtab-btn pb-3 px-2 text-xs font-mono font-semibold text-neutral-500 border-b-2 border-transparent hover:text-white transition';
        }
      });

      const body = document.getElementById('drawerBody');
      if (activeDrawerTab === 'overview') {
        body.innerHTML = `
          <div class="grid grid-cols-3 gap-3">
            <div class="p-3 rounded-xl bg-black border border-white/10">
              <div class="text-[10px] font-mono text-neutral-500">GROWTH</div>
              <div class="text-base font-bold font-mono text-neonLime mt-0.5">${d.growthLabel}</div>
            </div>
            <div class="p-3 rounded-xl bg-black border border-white/10">
              <div class="text-[10px] font-mono text-neutral-500">SOLO SCORE</div>
              <div class="text-base font-bold font-mono text-neonCyan mt-0.5">${d.soloFeasibility}%</div>
            </div>
            <div class="p-3 rounded-xl bg-black border border-white/10">
              <div class="text-[10px] font-mono text-neutral-500">2030 SCOPE</div>
              <div class="text-base font-bold font-mono text-white mt-0.5">${d.scope2030}/100</div>
            </div>
          </div>
          <div>
            <h4 class="text-xs font-mono text-neonCyan uppercase mb-1.5">What It Is</h4>
            <p class="text-neutral-300 leading-relaxed">${d.shortPitch}</p>
          </div>
          <div>
            <h4 class="text-xs font-mono text-neonLime uppercase mb-1.5">Why Now?</h4>
            <p class="text-neutral-300 leading-relaxed">${d.whyNow}</p>
          </div>
        `;
      } else if (activeDrawerTab === 'stack') {
        body.innerHTML = `
          <div>
            <h4 class="text-xs font-mono text-neonCyan uppercase mb-3">Recommended Modern Stack</h4>
            <div class="flex flex-wrap gap-2">
              ${d.stack.map(s => `<span class="px-3 py-1.5 rounded-xl bg-black border border-white/15 text-xs font-mono text-white">${s}</span>`).join('')}
            </div>
          </div>
          <div class="p-4 rounded-xl bg-black border border-white/10 text-xs text-neutral-400 leading-relaxed">
            <strong class="text-white block mb-1">Builder Note:</strong>
            Keep infrastructure minimal. Prioritize shipping a working interactive demo over premature scaling.
          </div>
        `;
      } else if (activeDrawerTab === 'standout') {
        body.innerHTML = `
          <div class="p-5 rounded-2xl bg-neonLime/10 border border-neonLime/30">
            <h4 class="text-xs font-mono text-neonLime uppercase mb-2">Your Unfair Standout Angle</h4>
            <p class="text-white leading-relaxed font-medium">${d.standoutAngle}</p>
          </div>
        `;
      } else if (activeDrawerTab === 'mvp') {
        body.innerHTML = `
          <h4 class="text-xs font-mono text-neonCyan uppercase mb-3">14-Day Execution Sprint</h4>
          <div class="space-y-3">
            ${d.mvpPlan.map((step, i) => `
              <div class="p-4 rounded-xl bg-black border border-white/10 flex gap-3 items-start">
                <span class="text-xs font-mono font-bold text-neonLime">0${i + 1}</span>
                <p class="text-xs sm:text-sm text-neutral-300 leading-relaxed">${step}</p>
              </div>
            `).join('')}
          </div>
        `;
      }
    }

    // ---------------------------------------------------------
    // 7. STANDOUT SIMULATOR (LIVE GAUGE & ROADMAP)
    // ---------------------------------------------------------
    let simTrack = 'web';

    const simTracks = {
      web: {
        cliche: 'Building another Netflix clone, weather app, or basic CRUD dashboard.',
        safeProject: 'Offline-First Personal Finance & Receipt Tracker (IndexedDB + Chart.js)',
        boldProject: 'Zero-Server WebGPU Video/PDF Privacy Redaction Studio',
        steps: [
          'Ditch generic templates—build an interactive, zero-login browser tool with sub-16ms speed.',
          'Add a verifiable "Turn off Wi-Fi & test" local-first badge to prove engineering depth.',
          'Publish a 45-second screen recording comparing your tool against bloated cloud SaaS.'
        ]
      },
      ai: {
        cliche: 'Shipping a thin ChatGPT API wrapper or Titanic Jupyter notebook.',
        safeProject: 'Deterministic RAG Evaluation & Hallucination Benchmark Suite',
        boldProject: '100% Local Browser AI Audio Transcriber & Action Extractor (WebGPU)',
        steps: [
          'Focus on AI reliability, evaluation metrics, or zero-cost local inference instead of basic prompting.',
          'Include real cost-per-query and latency benchmarks directly inside the app UI.',
          'Open-source your evaluation dataset or guardrails middleware to attract recruiter & founder stars.'
        ]
      },
      fullstack: {
        cliche: 'Building a generic social media clone or e-commerce template.',
        safeProject: 'Pull-Request Cloud Cost & Carbon Estimator GitHub Action',
        boldProject: 'Real-Time AI Agent Observability & Loop Circuit-Breaker Dashboard',
        steps: [
          'Pick a painful developer or B2B workflow where saving time/money is immediately measurable.',
          'Ship a 1-command CLI or 5-minute SDK integration with a live sandbox demo.',
          'Document your architecture decisions and load-test numbers in a crisp README.'
        ]
      },
      automation: {
        cliche: 'Selling generic Zapier templates that anyone can copy in 5 minutes.',
        safeProject: 'Automated Invoice & GST Reconciliation Flow for Local Wholesalers',
        boldProject: 'Vernacular WhatsApp Voice-Note Appointment & Billing Bot for Clinics',
        steps: [
          'Target offline/regional SMBs ignored by Silicon Valley SaaS—zero VC competition.',
          'Design for mobile-first WhatsApp interaction so owners need zero training.',
          'Validate with 3 real local businesses and turn their time-saved into a case study.'
        ]
      }
    };

    function setSimTrack(track, btnEl) {
      simTrack = track;
      document.querySelectorAll('.sim-tbtn').forEach(b => {
        b.className = 'sim-tbtn px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-black text-neutral-300 border border-white/15 hover:border-white/40 transition text-left';
      });
      btnEl.className = 'sim-tbtn px-3.5 py-2.5 rounded-xl text-xs font-bold bg-neonCyan text-black transition text-left';
      updateSimulator();
    }

    function updateSimulator() {
      const risk = parseInt(document.getElementById('riskSlider').value, 10);
      const hours = parseInt(document.getElementById('hoursSlider').value, 10);

      document.getElementById('riskLabel').textContent =
        risk < 35 ? `Safe (${risk}%)` : risk < 75 ? `Balanced (${risk}%)` : `Contrarian (${risk}%)`;
      document.getElementById('hoursLabel').textContent = `${hours} hrs / week`;

      // Calculate Standout Score (45–98)
      const score = Math.min(98, Math.round(42 + (risk * 0.36) + (hours * 0.6)));
      const circumference = 263.89;
      const offset = circumference - (score / 100) * circumference;

      const ring = document.getElementById('scoreRing');
      ring.style.strokeDashoffset = offset;
      ring.style.stroke = score >= 80 ? '#B8FF00' : score >= 65 ? '#00F0FF' : '#FFB800';

      document.getElementById('standoutScoreVal').textContent = score;
      document.getElementById('scoreTier').textContent =
        score >= 80 ? 'ELITE CATEGORY-OF-ONE' : score >= 65 ? 'STRONG DIFFERENTIATOR' : 'SOLID FOUNDATION';

      const data = simTracks[simTrack];
      const recommendedProject = risk >= 55 ? data.boldProject : data.safeProject;
      const etaWeeks = Math.max(1, Math.ceil(36 / hours));

      document.getElementById('simOutput').innerHTML = `
        <div class="space-y-4">
          <div class="p-4 rounded-xl bg-neonMagenta/10 border border-neonMagenta/35">
            <div class="text-[10px] font-mono text-neonMagenta uppercase tracking-wider mb-1">AVOID THIS CLICHÉ</div>
            <p class="text-xs sm:text-sm text-white">${data.cliche}</p>
          </div>

          <div class="p-5 rounded-xl bg-black border border-neonLime/35">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[10px] font-mono text-neonLime uppercase tracking-wider">EXACT PROJECT TO BUILD</span>
              <span class="text-[11px] font-mono text-neutral-400">Est. Ship Time: <strong class="text-white">${etaWeeks} wk${etaWeeks > 1 ? 's' : ''}</strong></span>
            </div>
            <h3 class="text-lg sm:text-xl font-bold text-white">${recommendedProject}</h3>
          </div>

          <div class="space-y-2.5">
            <div class="text-[10px] font-mono text-neonCyan uppercase tracking-wider">3-STEP STANDOUT BLUEPRINT</div>
            ${data.steps.map((s, i) => `
              <div class="p-3.5 rounded-xl bg-black border border-white/10 flex gap-3 items-start">
                <span class="text-xs font-mono font-bold text-neonCyan">0${i + 1}</span>
                <p class="text-xs sm:text-sm text-neutral-300 leading-relaxed">${s}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // ---------------------------------------------------------
    // 8. SERVICES, MODAL & TOASTS
    // ---------------------------------------------------------
    function toggleService(card) {
      const details = card.querySelector('.svc-details');
      const plus = card.querySelector('.svc-plus');
      const isHidden = details.classList.contains('hidden');
      details.classList.toggle('hidden');
      plus.textContent = isHidden ? '− CLOSE' : '+ EXPAND';
    }

    function openReportModal() {
      const m = document.getElementById('reportModal');
      m.classList.remove('hidden');
      m.classList.add('flex');
    }

    function closeReportModal() {
      const m = document.getElementById('reportModal');
      m.classList.add('hidden');
      m.classList.remove('flex');
    }

    function submitReportForm(e) {
      e.preventDefault();
      closeReportModal();
      e.target.reset();
      showToast('Custom report request received! We’ll reach out within 24h.', 'lime');
    }

    function showToast(message, accent = 'cyan') {
      const container = document.getElementById('toastContainer');
      const borderCol = accent === 'lime' ? 'border-neonLime/60 text-neonLime' : 'border-neonCyan/60 text-neonCyan';
      const toast = document.createElement('div');
      toast.className = `pointer-events-auto px-4 py-2.5 rounded-xl bg-[#070707] border ${borderCol} text-xs font-mono shadow-2xl transition-all duration-300 translate-x-4 opacity-0`;
      toast.textContent = message;
      container.appendChild(toast);

      requestAnimationFrame(() => {
        toast.classList.remove('translate-x-4', 'opacity-0');
      });

      setTimeout(() => {
        toast.classList.add('translate-x-4', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }

    // ---------------------------------------------------------
    // 9. MOUSE-TRACKING SPOTLIGHT GLOW ON CARDS
    // ---------------------------------------------------------
    document.addEventListener('mousemove', (e) => {
      const card = e.target.closest('.cockpit-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    // ---------------------------------------------------------
    // 10. BOOTSTRAP ON LOAD
    // ---------------------------------------------------------
    window.addEventListener('load', () => {
      switchView('home');
      setQuickPulse('shade');
      initTechBattle();
      renderGems('all');
      updateSimulator();
    });
  