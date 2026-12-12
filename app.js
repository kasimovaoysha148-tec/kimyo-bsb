(() => {
  'use strict';

  /* 1. Mobile Navigation */
  const menuBtn = document.querySelector('.menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* 2. Ion Table Filtering */
  const filterBtns = document.querySelectorAll('[data-ion-filter]');
  const ionRows = document.querySelectorAll('.ion-table tbody tr');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.ionFilter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      ionRows.forEach((row) => {
        const show = target === 'all' || row.dataset.ionGroup === target;
        row.hidden = !show;
      });
    });
  });

  /* 3. Interactive 3D Maket Hotspots & Tabs */
  const MAKET_STAGES = {
    1: {
      badge: 'Kirish qismi',
      title: '1. Ifloslangan muhit',
      desc: 'Yuqori pogʻonadagi ikkita shaffof akril rezervuarda ogʻir metall va nitrat ionlari bilan ifloslangan loyqa suv hamda shoʻrlangan tuproq namunasi joylashgan.',
      points: [
        'Asosiy ionlar: Pb²⁺, Cu²⁺, NO₃⁻, Na⁺, Cl⁻',
        'Boshlangʻich holat: loyqa suv va yuqori tuz miqdori',
        'Keyingi uzatish: shaffof naycha orqali 1-bosqichga oʻtadi'
      ]
    },
    2: {
      badge: '1-bosqich',
      title: '2. Mexanik filtrlash',
      desc: 'Shagʻal va yirik qum qatlamlaridan iborat dastlabki tozalash kolonkasi loy, qum va muallaq qattiq zarrachalarni ushlab qoladi.',
      points: [
        'Yuqori qatlam: yirik daryo shagʻali yirik zarrachalarni tutadi',
        'Pastki qatlam: yirik kvarts qumi mayda loyqalikni kamaytiradi',
        'Eslatma: erigan ionlar keyingi blokka oʻtadi'
      ]
    },
    3: {
      badge: '2-bosqich',
      title: '3. Ion almashinuv va adsorbsiya bloki',
      desc: 'Shaffof silindr ichida qatlam-qatlam joylashgan faollashtirilgan koʻmir, tabiiy seolit va ion almashinuvchi qatron zararli ionlarni tutib qoladi.',
      points: [
        'Faollashtirilgan koʻmir: organik moddalar va hidni yutadi',
        'Tabiiy seolit: ogʻir metall (Pb²⁺, Cu²⁺) kationlarini ushlaydi',
        'Ionit qatron: NO₃⁻, Cl⁻ va tuz ionlarini zararsiz ionlarga almashtiradi'
      ]
    },
    4: {
      badge: 'Chiqish qismi',
      title: '4. Toza natija va nazorat',
      desc: 'Tozalangan tiniq suv pastki idishga yigʻiladi, yonida toza tuproqdagi sogʻlom yashil oʻsimlik va raqamli TDS/pH nazorat datchigi joylashgan.',
      points: [
        'Raqamli nazorat ekrani: TDS: 42 ppm · pH: 7.2',
        'Tiniq suv sugʻorish va laboratoriya meʼyorlariga mos',
        'Toza tuproq va sogʻlom oʻsimlik ekologik samarani tasdiqlaydi'
      ]
    }
  };

  const hotspots = document.querySelectorAll('.hotspot');
  const stageTabs = document.querySelectorAll('.maket-tab');
  const maketBadge = document.getElementById('maket-badge');
  const maketTitle = document.getElementById('maket-title');
  const maketDesc = document.getElementById('maket-desc');
  const maketPoints = document.getElementById('maket-points');

  function selectMaketStage(stageId) {
    const data = MAKET_STAGES[stageId];
    if (!data) return;

    hotspots.forEach((pin) => {
      const active = pin.dataset.stage === String(stageId);
      pin.classList.toggle('is-active', active);
      pin.setAttribute('aria-pressed', String(active));
    });

    stageTabs.forEach((tab) => {
      const active = tab.dataset.stage === String(stageId);
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    maketBadge.textContent = data.badge;
    maketTitle.textContent = data.title;
    maketDesc.textContent = data.desc;

    maketPoints.replaceChildren(
      ...data.points.map((text) => {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
      })
    );
  }

  hotspots.forEach((pin) => {
    pin.addEventListener('click', () => selectMaketStage(pin.dataset.stage));
  });
  stageTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectMaketStage(tab.dataset.stage));
  });

  /* 4. Lightbox Dialog */
  const zoomDialog = document.getElementById('maket-dialog');
  const openZoomBtn = document.getElementById('open-zoom-btn');
  const closeZoomBtn = document.getElementById('close-zoom-btn');

  if (zoomDialog && openZoomBtn && closeZoomBtn) {
    openZoomBtn.addEventListener('click', () => zoomDialog.showModal());
    closeZoomBtn.addEventListener('click', () => zoomDialog.close());
    zoomDialog.addEventListener('click', (event) => {
      if (event.target === zoomDialog) zoomDialog.close();
    });
  }

  /* 5. Interactive Purification Simulator */
  const SAMPLES = {
    industrial: {
      name: 'Sanoat oqova suvi',
      tds: 840,
      ph: 4.8,
      clarity: 28,
      ions: [
        { label: 'Pb²⁺ (Qoʻrgʻoshin)', initial: 45, max: 120, type: 'metal' },
        { label: 'Cu²⁺ (Mis)', initial: 68, max: 120, type: 'metal' },
        { label: 'SO₄²⁻ (Sulfat)', initial: 110, max: 140, type: 'anion' }
      ]
    },
    agro: {
      name: 'Qishloq xoʻjaligi drenaji',
      tds: 620,
      ph: 6.1,
      clarity: 42,
      ions: [
        { label: 'NO₃⁻ (Nitrat)', initial: 95, max: 120, type: 'anion' },
        { label: 'PO₄³⁻ (Fosfat)', initial: 52, max: 120, type: 'anion' },
        { label: 'K⁺ (Kaliy)', initial: 74, max: 120, type: 'salt' }
      ]
    },
    saline: {
      name: 'Shoʻrlangan tuproq eritmasi',
      tds: 1180,
      ph: 8.3,
      clarity: 22,
      ions: [
        { label: 'Na⁺ (Natriy)', initial: 130, max: 150, type: 'salt' },
        { label: 'Cl⁻ (Xlorid)', initial: 140, max: 150, type: 'anion' },
        { label: 'SO₄²⁻ (Sulfat)', initial: 88, max: 150, type: 'anion' }
      ]
    },
    mixed: {
      name: 'Aralash laboratoriya namunasi',
      tds: 760,
      ph: 5.5,
      clarity: 35,
      ions: [
        { label: 'Pb²⁺ (Qoʻrgʻoshin)', initial: 38, max: 120, type: 'metal' },
        { label: 'Cu²⁺ (Mis)', initial: 50, max: 120, type: 'metal' },
        { label: 'NO₃⁻ (Nitrat)', initial: 82, max: 120, type: 'anion' }
      ]
    }
  };

  let currentSampleKey = 'industrial';

  const sampleButtons = document.querySelectorAll('.sample-btn');
  const chkMech = document.getElementById('flt-mechanical');
  const chkCarbon = document.getElementById('flt-carbon');
  const chkIon = document.getElementById('flt-ion');
  const runSimBtn = document.getElementById('run-sim-btn');
  const resetSimBtn = document.getElementById('reset-sim-btn');

  const simSampleName = document.getElementById('sim-sample-name');
  const simStatusBadge = document.getElementById('sim-status-badge');
  const tdsVal = document.getElementById('tds-val');
  const tdsCompare = document.getElementById('tds-compare');
  const phVal = document.getElementById('ph-val');
  const phCompare = document.getElementById('ph-compare');
  const clarityVal = document.getElementById('clarity-val');
  const plantNote = document.getElementById('plant-note');
  const ionBarsList = document.getElementById('ion-bars-list');
  const simConclusion = document.getElementById('sim-conclusion');
  const simPipeline = document.getElementById('sim-pipeline');
  const tankMech = document.getElementById('tank-mech');
  const tankIon = document.getElementById('tank-ion');
  const tankOut = document.getElementById('tank-out');

  function calculateSimulation() {
    const sample = SAMPLES[currentSampleKey];
    const useMech = chkMech.checked;
    const useCarbon = chkCarbon.checked;
    const useIon = chkIon.checked;

    // TDS reduction factors
    let tdsFactor = 1;
    if (useMech) tdsFactor *= 0.96; // mechanical barely removes dissolved ions
    if (useCarbon) tdsFactor *= 0.82; // activated carbon adsorbs organics + minor trace ions
    if (useIon) tdsFactor *= 0.068; // zeolite + ion-exchange resin removes ~93% of target ions

    const finalTds = Math.max(18, Math.round(sample.tds * tdsFactor));
    const reductionPct = Math.round(((sample.tds - finalTds) / sample.tds) * 100);

    // pH normalization toward 7.2
    let finalPh = sample.ph;
    if (useCarbon) finalPh = finalPh + (7.2 - finalPh) * 0.2;
    if (useIon) finalPh = finalPh + (7.2 - finalPh) * 0.92;
    finalPh = Number(finalPh.toFixed(1));

    // Clarity %
    let finalClarity = sample.clarity;
    if (useMech) finalClarity += 44;
    if (useCarbon) finalClarity += 18;
    if (useIon) finalClarity += 10;
    finalClarity = Math.min(99, finalClarity);

    // Individual ion reductions
    const ionResults = sample.ions.map((ion) => {
      let factor = 1;
      if (useMech) factor *= 0.97;
      if (useCarbon) factor *= ion.type === 'metal' ? 0.72 : 0.86;
      if (useIon) factor *= ion.type === 'metal' ? 0.04 : 0.08;
      const after = Math.max(1, Math.round(ion.initial * factor));
      return { ...ion, after };
    });

    return { sample, useMech, useCarbon, useIon, finalTds, reductionPct, finalPh, finalClarity, ionResults };
  }

  function renderSimulation() {
    const res = calculateSimulation();
    const { sample, useMech, useCarbon, useIon, finalTds, reductionPct, finalPh, finalClarity, ionResults } = res;

    simSampleName.textContent = sample.name;
    tdsVal.textContent = String(finalTds);
    tdsCompare.textContent = `Boshlangʻich: ${sample.tds} ppm (−${reductionPct}%)`;
    phVal.textContent = finalPh.toFixed(1);
    clarityVal.textContent = String(finalClarity);

    // Status classification
    const phOk = finalPh >= 6.5 && finalPh <= 8.0;
    if (finalTds <= 120 && phOk) {
      simStatusBadge.textContent = 'Xavfsiz koʻrsatkich';
      simStatusBadge.className = 'status-pill status-pill--good';
      phCompare.textContent = 'Neytral muhit (meʼyor: 6.5–8.0)';
      plantNote.textContent = 'Oʻsimlik oʻsishi: Sogʻlom';
      tankOut.style.background = 'linear-gradient(180deg, #bae6fd 0%, #38bdf8 100%)';
    } else if (finalTds <= 500 || useMech) {
      simStatusBadge.textContent = 'Qisman tozalangan';
      simStatusBadge.className = 'status-pill status-pill--warn';
      phCompare.textContent = phOk ? 'pH meʼyorda' : 'pH muvozanatdan chetda';
      plantNote.textContent = 'Oʻsimlik oʻsishi: Sezgir / sekin';
      tankOut.style.background = 'linear-gradient(180deg, #d8d4c8 0%, #9fb3b5 100%)';
    } else {
      simStatusBadge.textContent = 'Tozalanmagan';
      simStatusBadge.className = 'status-pill status-pill--bad';
      phCompare.textContent = 'Kislotali / ishqoriy ogʻish bor';
      plantNote.textContent = 'Oʻsimlik oʻsishi: Zararlanish xavfi';
      tankOut.style.background = 'linear-gradient(180deg, #b48a5a 0%, #8b6238 100%)';
    }

    tankMech.style.opacity = useMech ? '1' : '0.35';
    tankIon.style.opacity = useCarbon || useIon ? '1' : '0.35';

    // Ion bars
    ionBarsList.replaceChildren(
      ...ionResults.map((ion) => {
        const row = document.createElement('div');
        row.className = 'ion-bar-row';

        const meta = document.createElement('div');
        meta.className = 'ion-bar-meta';
        const nameSpan = document.createElement('span');
        nameSpan.textContent = ion.label;
        const valSpan = document.createElement('strong');
        valSpan.textContent = `${ion.initial} → ${ion.after} mg/L`;
        meta.append(nameSpan, valSpan);

        const track = document.createElement('div');
        track.className = 'ion-bar-track';

        const initialBar = document.createElement('div');
        initialBar.className = 'ion-bar-initial';
        initialBar.style.width = `${Math.min(100, (ion.initial / ion.max) * 100)}%`;

        const afterBar = document.createElement('div');
        afterBar.className = 'ion-bar-after';
        afterBar.style.width = `${Math.min(100, (ion.after / ion.max) * 100)}%`;

        track.append(initialBar, afterBar);
        row.append(meta, track);
        return row;
      })
    );

    // Dynamic scientific explanation
    if (useMech && useCarbon && useIon) {
      simConclusion.textContent =
        'Barcha uch bosqich faol: mexanik qatlam loyqalikni ushladi, koʻmir organik moddalarni yutdi, seolit va ionit qatroni esa erigan ionlarni xavfsiz darajagacha kamaytirdi.';
    } else if (useMech && !useIon) {
      simConclusion.textContent =
        'Faqat mexanik filtrlash suvni tiniqlashtirdi, biroq erigan ionlar (TDS deyarli oʻzgarmadi) suvda qoldi. Ionlarni ushlash uchun seolit va ion almashinuvchi qatron blokini yoqing.';
    } else if (!useMech && !useCarbon && !useIon) {
      simConclusion.textContent =
        'Hech qanday filtr bosqichi tanlanmagan: natijada boshlangʻich ifloslangan namuna koʻrsatkichlari oʻzgarishsiz qolmoqda.';
    } else {
      simConclusion.textContent =
        'Tanlangan filtr qatlamlari qisman tozalashni bajardi. Eng yuqori tiniqlik va xavfsiz TDS/pH natijasi uchun uchala bosqichni birga ishga tushiring.';
    }
  }

  sampleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSampleKey = btn.dataset.sample;
      sampleButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderSimulation();
    });
  });

  [chkMech, chkCarbon, chkIon].forEach((checkbox) => {
    checkbox.addEventListener('change', renderSimulation);
  });

  if (runSimBtn) {
    runSimBtn.addEventListener('click', () => {
      simPipeline.classList.add('is-running');
      renderSimulation();
      window.setTimeout(() => {
        simPipeline.classList.remove('is-running');
      }, 450);
    });
  }

  if (resetSimBtn) {
    resetSimBtn.addEventListener('click', () => {
      currentSampleKey = 'industrial';
      sampleButtons.forEach((b) => {
        const active = b.dataset.sample === 'industrial';
        b.classList.toggle('is-selected', active);
        b.setAttribute('aria-pressed', String(active));
      });
      chkMech.checked = true;
      chkCarbon.checked = true;
      chkIon.checked = true;
      renderSimulation();
    });
  }

  renderSimulation();

  /* 6. Activity Tab Switch (Quiz vs Mini-game) */
  const activityTabs = document.querySelectorAll('[data-activity-tab]');
  const panelQuiz = document.getElementById('panel-quiz');
  const panelGame = document.getElementById('panel-game');

  activityTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.activityTab;
      activityTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (panelQuiz && panelGame) {
        panelQuiz.hidden = target !== 'quiz';
        panelGame.hidden = target !== 'game';
      }
    });
  });

  /* 7. Ekologik Viktorina (Quiz) */
  const QUIZ_QUESTIONS = [
    {
      q: 'Suvda erigan NaCl birikmasi qanday ionlarga ajraladi?',
      options: ['Na⁺ va Cl⁻', 'N³⁻ va Cl⁺', 'Na²⁺ va O²⁻', 'Ionlarga ajralmaydi'],
      correct: 0,
      explain: 'Osh tuzi (NaCl) ion bogʻlanishli birikma boʻlib, suvda Na⁺ kationi va Cl⁻ anioniga dissotsilanadi.'
    },
    {
      q: 'Qum va shagʻaldan iborat mexanik filtrlash bosqichi nimani ushlab qoladi?',
      options: [
        'Erigan Pb²⁺ va NO₃⁻ ionlarini toʻliq',
        'Qum, loy va yirik qattiq zarrachalarni',
        'Faqat pH qiymatini oʻzgartiradi',
        'Tuzlarni bugʻlantiradi'
      ],
      correct: 1,
      explain: 'Mexanik filtr faqat erimagan loy va qattiq zarrachalarni tutadi; erigan ionlar keyingi ion-almashinuv blokida ushlanadi.'
    },
    {
      q: 'Ogʻir metall ionlari (Pb²⁺, Cu²⁺) koʻpincha qaysi manbadan suvga tushadi?',
      options: [
        'Toza yomgʻir suvidan',
        'Konchilik va metallga ishlov berish sanoat oqovalaridan',
        'Oddiy qum qatlamidan',
        'Kislorod erishidan'
      ],
      correct: 1,
      explain: 'Sanoat va konchilik oqovalarida qoʻrgʻoshin (Pb²⁺) hamda mis (Cu²⁺) tuzlari koʻp uchraydi.'
    },
    {
      q: 'Ion almashinuv va adsorbsiya blokida qaysi materiallar qoʻllaniladi?',
      options: [
        'Faqat temir mix va yogʻoch',
        'Faollashtirilgan koʻmir, tabiiy seolit va ionit qatron',
        'Shakar va soda eritmasi',
        'Faqat yirik shagʻal'
      ],
      correct: 1,
      explain: 'Faollashtirilgan koʻmir organik moddalarni yutadi, seolit va ionit qatron esa zararli ionlarni almashtirib ushlab qoladi.'
    },
    {
      q: 'Tozalangan suv sifatini tekshirishda raqamli datchik nimani oʻlchaydi?',
      options: [
        'Suvning rangi va shamol tezligini',
        'TDS (erigan tuzlar miqdori) va pH koʻrsatkichini',
        'Faqat idish ogʻirligini',
        'Suvning muzlash haroratini'
      ],
      correct: 1,
      explain: 'TDS erigan ionlar/tuzlar konsentratsiyasini (ppm), pH esa muhitning kislotali yoki ishqoriyligini koʻrsatadi.'
    },
    {
      q: 'Laboratoriya tajribasidan soʻng ishlatilgan filtr materiallarini nima qilish kerak?',
      options: [
        'Tozalangan suvni ichib koʻrish kerak',
        'Oddiy chiqindiga tashlab yuborish kerak',
        'Oʻqituvchi nazoratida xavfsiz utilizatsiya qilish kerak',
        'Qayta qaynatish kerak'
      ],
      correct: 2,
      explain: 'Ishlatilgan filtr qatlamlarida ogʻir metallar va zararli ionlar toʻplanadi, shuning uchun ular maxsus tartibda utilizatsiya qilinadi.'
    }
  ];

  let quizIndex = 0;
  let quizScore = 0;
  let quizLocked = false;

  const quizStepLabel = document.getElementById('quiz-step-label');
  const quizScoreLabel = document.getElementById('quiz-score-label');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizBody = document.getElementById('quiz-body');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizNextBtn = document.getElementById('quiz-next-btn');
  const quizResult = document.getElementById('quiz-result');
  const quizResultBadge = document.getElementById('quiz-result-badge');
  const quizResultTitle = document.getElementById('quiz-result-title');
  const quizResultSummary = document.getElementById('quiz-result-summary');
  const quizRestartBtn = document.getElementById('quiz-restart-btn');

  function renderQuizQuestion() {
    if (!quizQuestion || !quizOptions) return;
    const item = QUIZ_QUESTIONS[quizIndex];
    quizLocked = false;

    quizStepLabel.textContent = `Savol ${quizIndex + 1} / ${QUIZ_QUESTIONS.length}`;
    quizScoreLabel.textContent = `Toʻplangan ball: ${quizScore}`;
    quizProgressFill.style.width = `${((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`;

    quizQuestion.textContent = item.q;
    quizFeedback.hidden = true;
    quizNextBtn.hidden = true;

    quizOptions.replaceChildren(
      ...item.options.map((optText, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-option';
        btn.textContent = optText;
        btn.addEventListener('click', () => handleQuizAnswer(idx, btn));
        return btn;
      })
    );
  }

  function handleQuizAnswer(selectedIdx, selectedBtn) {
    if (quizLocked) return;
    quizLocked = true;

    const item = QUIZ_QUESTIONS[quizIndex];
    const buttons = quizOptions.querySelectorAll('.quiz-option');
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === item.correct) btn.classList.add('is-correct');
    });

    if (selectedIdx === item.correct) {
      quizScore += 1;
      quizScoreLabel.textContent = `Toʻplangan ball: ${quizScore}`;
      quizFeedback.textContent = `Toʻgʻri! ${item.explain}`;
    } else {
      selectedBtn.classList.add('is-wrong');
      quizFeedback.textContent = `Notoʻgʻri. ${item.explain}`;
    }

    quizFeedback.hidden = false;
    quizNextBtn.hidden = false;
    quizNextBtn.textContent =
      quizIndex === QUIZ_QUESTIONS.length - 1 ? 'Natijani koʻrish →' : 'Keyingi savol →';
  }

  function showQuizResult() {
    quizBody.hidden = true;
    quizResult.hidden = false;
    const total = QUIZ_QUESTIONS.length;
    const pct = Math.round((quizScore / total) * 100);

    quizResultBadge.textContent = `${quizScore} / ${total} toʻgʻri (${pct}%)`;
    if (pct >= 80) {
      quizResultTitle.textContent = 'Ajoyib natija! Mavzuni aʼlo oʻzlashtirdingiz';
    } else if (pct >= 50) {
      quizResultTitle.textContent = 'Yaxshi natija! Asosiy tushunchalar bor';
    } else {
      quizResultTitle.textContent = 'Yana bir bor takrorlab koʻring';
    }
    quizResultSummary.textContent =
      'Ion bogʻlanishli birikmalar, mexanik filtrlash va ion almashinuvi bosqichlarini endi tezkor mini-oʻyinda ham sinab koʻrishingiz mumkin.';
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
      if (quizIndex < QUIZ_QUESTIONS.length - 1) {
        quizIndex += 1;
        renderQuizQuestion();
      } else {
        showQuizResult();
      }
    });
  }

  if (quizRestartBtn) {
    quizRestartBtn.addEventListener('click', () => {
      quizIndex = 0;
      quizScore = 0;
      quizBody.hidden = false;
      quizResult.hidden = true;
      renderQuizQuestion();
    });
  }

  renderQuizQuestion();

  /* 8. Mini-Game: "Ionlarni ushla!" */
  const GAME_ITEMS = [
    { name: 'Yirik qum va loy', tag: 'Qattiq zarracha', hint: 'Suvni loyqalantiruvchi muallaq zarralar', filter: 'mech' },
    { name: 'Mayda shagʻal choʻkindisi', tag: 'Qattiq zarracha', hint: 'Birlamchi mexanik tozalash talab etiladi', filter: 'mech' },
    { name: 'Pb²⁺ (Qoʻrgʻoshin ioni)', tag: 'Ogʻir metall kationi', hint: 'Sanoat oqovasidan tushgan zaharli ion', filter: 'ion' },
    { name: 'Cu²⁺ (Mis ioni)', tag: 'Ogʻir metall kationi', hint: 'Ion almashinuvi orqali tutib qolinadi', filter: 'ion' },
    { name: 'NO₃⁻ (Nitrat anioni)', tag: 'Oʻgʻit qoldigʻi', hint: 'Suv sifatini pasaytiruvchi erigan anion', filter: 'ion' },
    { name: 'Na⁺ va Cl⁻ (Tuz ionlari)', tag: 'Shoʻrlanish manbai', hint: 'Tuproq va suvni shoʻrlantiruvchi ionlar', filter: 'ion' },
    { name: 'Organik hid va boʻyoq', tag: 'Organik modda', hint: 'Gʻovakli yuzada adsorbsiya qilinadi', filter: 'carbon' },
    { name: 'Neft va moy izlari', tag: 'Organik ifloslantiruvchi', hint: 'Koʻmir qatlami yuzasiga yutiladi', filter: 'carbon' }
  ];

  const FILTER_NAMES = {
    mech: 'Mexanik filtr',
    carbon: 'Faollashtirilgan koʻmir',
    ion: 'Seolit va ionit'
  };

  let gameScore = 0;
  let gameTime = 45;
  let gameLives = 3;
  let gameCombo = 0;
  let gameTimerId = null;
  let currentItem = null;
  let bestScore = 0;

  try {
    bestScore = Number(window.localStorage.getItem('bsb3_game_best') || 0);
  } catch {
    bestScore = 0;
  }

  const gameScoreEl = document.getElementById('game-score');
  const gameTimeEl = document.getElementById('game-time');
  const gameLivesEl = document.getElementById('game-lives');
  const gameBestEl = document.getElementById('game-best');
  const gameTargetBox = document.getElementById('game-target-box');
  const gameItemType = document.getElementById('game-item-type');
  const gameItemName = document.getElementById('game-item-name');
  const gameItemHint = document.getElementById('game-item-hint');
  const gameFeedback = document.getElementById('game-feedback');
  const gameStartBtn = document.getElementById('game-start-btn');
  const filterChoiceBtns = document.querySelectorAll('[data-filter-choice]');

  if (gameBestEl) gameBestEl.textContent = String(bestScore);

  function updateGameHud() {
    if (gameScoreEl) gameScoreEl.textContent = String(gameScore);
    if (gameTimeEl) gameTimeEl.textContent = `${gameTime} s`;
    if (gameLivesEl) gameLivesEl.textContent = '❤️'.repeat(Math.max(0, gameLives)) || '💔';
    if (gameBestEl) gameBestEl.textContent = String(bestScore);
  }

  function nextGameItem() {
    const idx = Math.floor(Math.random() * GAME_ITEMS.length);
    currentItem = GAME_ITEMS[idx];
    gameItemType.textContent = currentItem.tag;
    gameItemName.textContent = currentItem.name;
    gameItemHint.textContent = currentItem.hint;
    gameTargetBox.classList.remove('is-hit', 'is-miss');
  }

  function stopGame(reasonText) {
    if (gameTimerId) {
      window.clearInterval(gameTimerId);
      gameTimerId = null;
    }
    filterChoiceBtns.forEach((btn) => {
      btn.disabled = true;
    });
    if (gameScore > bestScore) {
      bestScore = gameScore;
      try {
        window.localStorage.setItem('bsb3_game_best', String(bestScore));
      } catch {
        // ignore storage errors
      }
    }
    updateGameHud();
    gameItemType.textContent = 'Oʻyin yakunlandi';
    gameItemName.textContent = `Natijangiz: ${gameScore} ball`;
    gameItemHint.textContent = reasonText;
    gameStartBtn.disabled = false;
    gameStartBtn.textContent = 'Qayta oʻynash';
  }

  function startGame() {
    gameScore = 0;
    gameTime = 45;
    gameLives = 3;
    gameCombo = 0;
    updateGameHud();
    gameFeedback.textContent = 'Mos filtr blokini tezda tanlang!';
    gameStartBtn.disabled = true;
    gameStartBtn.textContent = 'Oʻyin davom etmoqda...';
    filterChoiceBtns.forEach((btn) => {
      btn.disabled = false;
    });
    nextGameItem();

    if (gameTimerId) window.clearInterval(gameTimerId);
    gameTimerId = window.setInterval(() => {
      gameTime -= 1;
      updateGameHud();
      if (gameTime <= 0) {
        stopGame('Vaqt tugadi! Zoʻr harakat, yana bir bor urinib koʻring.');
      }
    }, 1000);
  }

  filterChoiceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentItem || !gameTimerId) return;
      const picked = btn.dataset.filterChoice;
      if (picked === currentItem.filter) {
        gameCombo += 1;
        const points = 10 + Math.min(20, (gameCombo - 1) * 5);
        gameScore += points;
        gameTargetBox.classList.remove('is-miss');
        gameTargetBox.classList.add('is-hit');
        gameFeedback.textContent = `Toʻgʻri! +${points} ball (${gameCombo}x seriya)`;
      } else {
        gameCombo = 0;
        gameLives -= 1;
        gameTargetBox.classList.remove('is-hit');
        gameTargetBox.classList.add('is-miss');
        gameFeedback.textContent = `Xato! "${currentItem.name}" uchun toʻgʻri blok: ${FILTER_NAMES[currentItem.filter]}.`;
      }
      updateGameHud();

      if (gameLives <= 0) {
        stopGame('Urinishlar tugadi. Yana bir bor sinab koʻring!');
        return;
      }

      window.setTimeout(() => {
        if (gameTimerId) nextGameItem();
      }, 280);
    });
  });

  if (gameStartBtn) {
    gameStartBtn.addEventListener('click', startGame);
  }
})();
