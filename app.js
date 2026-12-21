const benefitTypes = [
  "Welcome Benefit (Points)",
  "Welcome Benefit (Monetary)",
  "Points Redeemed",
  "Unredeemed Points",
  "Cashback / Statement Credit",
  "Milestone Voucher",
  "Milestone Points",
];

const benefitValueTypes = [
  { value: "cash", label: "Monetary Value (Redeemed/Cashback)" },
  { value: "points", label: "Points (Unredeemed)" },
];

const editableBenefitTypes = benefitTypes.filter((type) => type !== "Points Redeemed" && type !== "Unredeemed Points");
const editableBenefitValueTypes = benefitValueTypes.filter((type) => type.value !== "points");
const defaultManualBenefitType = "Cashback / Statement Credit";
const rpRedeemedBenefitPrefix = "rp-redeemed-";
const partnerProgramPlatformValue = "Hotel/Airline Partners";
const welcomeBenefitPointsType = "Welcome Benefit (Points)";
const cardEarningRates = [
  {
    cardName: "Axis Atlas",
    baseRate: { type: "points_per_spend", rewardUnit: "EDGE Miles", points: 2, spendAmount: 100, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Own airline or hotel booking site",
      status: "needs_confirmation",
      rate: { type: "points_per_spend", rewardUnit: "EDGE Miles", points: 5, spendAmount: 100, rounding: "unconfirmed" },
      condition: { type: "merchant", description: "Eligible spend on own airline or hotel booking site" },
    }],
    unresolved: ["Confirm rounding, caps, and exclusions."],
  },
  {
    cardName: "Axis Horizon",
    baseRate: { type: "points_per_spend", rewardUnit: "EDGE Miles", points: 2, spendAmount: 100, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Own airline or hotel booking site",
      status: "needs_confirmation",
      rate: { type: "points_per_spend", rewardUnit: "EDGE Miles", points: 5, spendAmount: 100, rounding: "unconfirmed" },
      condition: { type: "merchant", description: "Eligible spend on own airline or hotel booking site" },
    }],
    unresolved: ["Confirm rounding, caps, and exclusions."],
  },
  {
    cardName: "Axis Magnus RuPay",
    baseRate: { type: "points_per_spend", rewardUnit: "EDGE RP", points: 12, spendAmount: 200, rounding: "unconfirmed" },
    acceleratedRates: [
      {
        label: "Eligible monthly spend above ₹1.5 lakh",
        status: "needs_confirmation",
        rate: { type: "points_per_spend", rewardUnit: "EDGE RP", points: 35, spendAmount: 200, rounding: "unconfirmed" },
        condition: { type: "monthly_threshold", description: "Above ₹1.5 lakh monthly eligible spend; confirm threshold application", threshold: 150000, period: "monthly" },
      },
      {
        label: "Eligible Travel EDGE spend",
        status: "needs_confirmation",
        rate: { type: "points_per_spend", rewardUnit: "EDGE RP", points: 60, spendAmount: 200, rounding: "unconfirmed" },
        condition: { type: "merchant", description: "Eligible Travel EDGE spend; confirm interaction with other accelerated rates" },
      },
    ],
    unresolved: ["Confirm threshold logic, overlap/precedence of accelerated rates, rounding, caps, and exclusions."],
  },
  {
    cardName: "HDFC Marriott Bonvoy",
    baseRate: { type: "points_per_spend", rewardUnit: "Marriott points", points: 2, spendAmount: 150, rounding: "unconfirmed" },
    acceleratedRates: [
      {
        label: "Travel, dining, and entertainment",
        status: "needs_confirmation",
        rate: { type: "points_per_spend", rewardUnit: "Marriott points", points: 4, spendAmount: 150, rounding: "unconfirmed" },
        condition: { type: "category", description: "Eligible travel, dining, and entertainment transactions" },
      },
      {
        label: "Participating Marriott properties",
        status: "needs_confirmation",
        rate: { type: "points_per_spend", rewardUnit: "Marriott points", points: 8, spendAmount: 150, rounding: "unconfirmed" },
        condition: { type: "merchant", description: "Participating Marriott properties" },
      },
    ],
    unresolved: ["Confirm eligible categories, participating properties, rounding, caps, and exclusions."],
  },
  {
    cardName: "HDFC Tata Neu Infinity",
    baseRate: { type: "percent_of_spend", rewardUnit: "NeuCoins", percent: 1.5, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Tata Neu eligible partner purchases (5% NeuCoins)",
      status: "needs_confirmation",
      rate: { type: "percent_of_spend", rewardUnit: "NeuCoins", percent: 5, rounding: "unconfirmed" },
      condition: { type: "merchant", description: "Tata 1MG, bigbasket, Croma, Air India Express, Tata CliQ, IHCL (TAJ group of hotels), Westside, Qmin, Tata Play, Cult, Tata Pay eligible bill payments and gift-card purchases, Titan, Tanishq, and Air India" },
      merchantKeywords: ["tata 1mg", "bigbasket", "croma", "air india express", "tata cliq", "ihcl", "taj", "westside", "qmin", "tata play", "cult", "tata pay", "titan", "tanishq", "air india"],
    }],
    exclusions: ["education fees", "municipal taxes", "echallan", "e challan", "nps", "housing society", "rental"],
    unresolved: ["Confirm NeuCoin calculation/rounding, caps, and Tata Pay exclusions: education fees, municipal taxes/e-challan/NPS, housing society, and rental transactions."],
  },
  {
    cardName: "HDFC Tata Neu Plus",
    baseRate: { type: "percent_of_spend", rewardUnit: "NeuCoins", percent: 1.5, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Tata Neu eligible partner purchases (2% NeuCoins)",
      status: "needs_confirmation",
      rate: { type: "percent_of_spend", rewardUnit: "NeuCoins", percent: 2, rounding: "unconfirmed" },
      condition: { type: "merchant", description: "Tata 1MG, bigbasket, Croma, Air India Express, Tata CliQ, IHCL (TAJ group of hotels), Westside, Qmin, Tata Play, Cult, Tata Pay eligible bill payments and gift-card purchases, Titan, Tanishq, and Air India" },
      merchantKeywords: ["tata 1mg", "bigbasket", "croma", "air india express", "tata cliq", "ihcl", "taj", "westside", "qmin", "tata play", "cult", "tata pay", "titan", "tanishq", "air india"],
    }],
    exclusions: ["education fees", "municipal taxes", "echallan", "e challan", "nps", "housing society", "rental"],
    unresolved: ["Confirm NeuCoin calculation/rounding, caps, and Tata Pay exclusions: education fees, municipal taxes/e-challan/NPS, housing society, and rental transactions."],
  },
  {
    cardName: "Amex Platinum Travel",
    baseRate: { type: "points_per_spend", rewardUnit: "Membership Rewards points", points: 1, spendAmount: 50, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Reward Multiplier purchases",
      status: "needs_confirmation",
      rate: { type: "points_per_spend", rewardUnit: "Membership Rewards points", points: 3, spendAmount: 50, rounding: "unconfirmed" },
      condition: { type: "merchant", description: "Eligible Reward Multiplier purchases" },
    }],
    unresolved: ["Confirm eligible Reward Multiplier merchants, rounding, caps, and exclusions."],
  },
  {
    cardName: "IndusInd Tiger",
    baseRate: { type: "points_per_spend", rewardUnit: "Reward Points", points: 1, spendAmount: 100, rounding: "unconfirmed" },
    acceleratedRates: [{
      label: "Highest anniversary-year spend slab",
      status: "needs_confirmation",
      rate: { type: "points_per_spend", rewardUnit: "Reward Points", points: 6, spendAmount: 100, rounding: "unconfirmed" },
      condition: { type: "anniversary_year_spend_slab", description: "Highest anniversary-year spend slab; thresholds not provided", period: "anniversary_year" },
    }],
    unresolved: ["Provide anniversary-year spend slab thresholds and qualification rules; confirm rounding and exclusions."],
  },
  {
    cardName: "HSBC Platinum",
    baseRate: { type: "points_per_spend", rewardUnit: "Reward Points", points: 2, spendAmount: 150, rounding: "unconfirmed" },
    acceleratedRates: [
      {
        label: "Eligible travel bookings",
        status: "needs_confirmation",
        rate: { type: "multiplier", rewardUnit: "base Reward Points", multiplier: 6, rounding: "unconfirmed" },
        condition: { type: "category", description: "Up to 6x on eligible travel bookings; confirm multiplier calculation" },
      },
      {
        label: "Eligible Apple purchases through HSBC portal",
        status: "needs_confirmation",
        rate: { type: "multiplier", rewardUnit: "base Reward Points", multiplier: 5, rounding: "unconfirmed" },
        condition: { type: "merchant", description: "Eligible Apple purchases through HSBC portal; confirm multiplier calculation" },
      },
    ],
    unresolved: ["Confirm multiplier calculation, eligible transactions, rounding, caps, and exclusions."],
  },
  {
    cardName: "ICICI Coral RuPay",
    baseRate: { type: "points_per_spend", rewardUnit: "Reward Points", points: 2, spendAmount: 100, rounding: "unconfirmed" },
    acceleratedRates: [],
    unresolved: ["Spend-milestone bonus thresholds and points were not provided; confirm rounding and exclusions."],
  },
  {
    cardName: "IDFC FIRST Select",
    baseRate: { type: "points_per_spend", rewardUnit: "Reward Points", points: 1, spendAmount: 200, rounding: "unconfirmed" },
    acceleratedRates: [
      {
        label: "1x Insurance, Utilities, Railways & FASTag",
        status: "configured_from_statement",
        rate: { type: "multiplier", rewardUnit: "base Reward Points", multiplier: 1, rounding: "unconfirmed" },
        condition: { type: "category", description: "Insurance, utility, railway, and FASTag transactions" },
        merchantKeywords: ["insurance", "utility", "electricity", "water bill", "railway", "irctc", "fastag"],
      },
      {
        label: "10x Dining, Travel, International & Birthday spends",
        status: "configured_from_statement",
        rate: { type: "multiplier", rewardUnit: "base Reward Points", multiplier: 10, rounding: "unconfirmed" },
        condition: { type: "category", description: "Dining, travel, international, and birthday spends" },
        merchantKeywords: ["dining", "restaurant", "food", "travel", "flight", "hotel", "international", "birthday"],
      },
    ],
    defaultMultiplier: 3,
    exclusions: ["fuel", "petrol", "diesel", "emi", "cash withdrawal", "cash advance"],
    unresolved: ["3x applies to other eligible spends by default. Reward validity is 24 months and rewards are limited to spends within the credit limit per billing cycle."],
  },
  {
    cardName: "Federal Bank Imperio",
    baseRate: { type: "points_per_spend", rewardUnit: "Federal Reward Points", points: 1, spendAmount: 150, rounding: "unconfirmed" },
    acceleratedRates: [],
    unresolved: ["No accelerated rate was verified; confirm rounding, caps, and exclusions."],
  },
];

function getCardEarningRate(cardName) {
  const normalizedName = String(cardName || "")
    .trim()
    .toLocaleLowerCase("en-IN")
    .replace(/\s+/g, " ");
  if (!normalizedName) return null;

  const aliases = {
    "atlas": "axis atlas",
    "horizon": "axis horizon",
    "magnus": "axis magnus rupay",
    "magnus rupay": "axis magnus rupay",
    "imperio": "federal bank imperio",
    "platinum travel": "amex platinum travel",
    "tata neu infinity": "hdfc tata neu infinity",
    "tata neu plus": "hdfc tata neu plus",
  };
  const lookupName = aliases[normalizedName] || normalizedName;
  return cardEarningRates.find((entry) => {
    const catalogName = entry.cardName.toLocaleLowerCase("en-IN");
    return catalogName === lookupName
      || catalogName.endsWith(` ${normalizedName}`)
      || normalizedName.endsWith(` ${catalogName}`);
  }) || null;
}

// Unique issuer banks extracted from the supplied card names. Existing short
// labels are normalized to these display values when cards are loaded.
const issuerBankOptions = [
  "American Express",
  "Axis Bank",
  "Bank of Baroda",
  "Citibank",
  "Federal Bank",
  "HDFC Bank",
  "HSBC",
  "ICICI Bank",
  "IDFC",
  "IndusInd Bank",
  "Yes Bank",
  ];

const state = {
  currency: "INR",
  cards: [],
  swipes: [],
  rpSpends: [],
  statementImports: [],
  statementContributions: [],
  statementRecords: [],
  pprManualPoints: [],
  pprPartnerTransfers: [],
  loungeVisits: [],
  loungeCardLimits: [],
  intlTravelTrips: [],
  interestLedger: [],
  incomeBanks: [],
  investments: [],
  investmentCompanies: [],
  goldMarketRates: { location: "Chennai", rates: {}, updatedAt: "", error: "" },
  activityLog: [],
  aiTrainer: {
    examples: [],
    updatedAt: "",
  },
  search: "",
  swipeSearch: "",
  rpSpendSearch: "",
  rpSpendUnredeemedOnly: false,
  statusFilter: "all",
  sort: "netDesc",
  currentView: normalizeViewName(sessionStorage.getItem("currentView")),
};

let draftBenefits = [];
let draftPreviousAnnualFees = [];
let draftFutureAnnualFees = [];
let draftStatementCategoryRules = [];
let toastTimer = null;
let loungeChartInstance = null;
let chartJsLoadPromise = null;
let aiModalResolver = null;
let aiModalMode = null;
let aiPendingIntent = null;
let aiPendingResolver = null;
let aiCommandQueue = Promise.resolve();
let pointsModalReturnView = null;
let statementParseSession = null;
let intlTravelDetailTripId = "";
let intlTravelEditorReturnTripId = "";
let intlTravelEditingExpenseId = "";
let intlTravelEditingConversionId = "";
let intlTravelFormOpen = false;
let intlTravelDraggingExpenseId = "";
let intlTravelExpensesAllExpanded = false;
let pprManualEditingId = "";
let pprPartnerTransferEditingId = "";
let activitySnapshot = null;
const INITIAL_VISIBLE_INTL_TRAVEL_RECORDS = 10;
const INITIAL_VISIBLE_INVESTMENT_RECORDS = 10;

// Client-side rendering limits to improve initial load performance
const INITIAL_VISIBLE_CARDS = 20;
let cardsAllExpanded = false; // set true when user clicks "Load more"
let swipesAllExpanded = false;
let rpSpendsAllExpanded = false;
let rpSpendEntryMode = "redemption";
let loungeAllExpanded = false;
let investmentGoldAllExpanded = false;
let investmentDividendAllExpanded = false;
let statementExpandedCard = "";
let investmentDividendSearch = "";

const els = {};
const activeSaveOperations = new Set();
let appInitializationPromise = null;
let appIsReady = false;
let portfolioSaveQueue = Promise.resolve();
let pendingPortfolioSaves = 0;
let portfolioSaveStatusTimer = null;
let stopRealtimeSync = null;
let deferredRealtimeData = null;
let syncedPortfolioSnapshot = null;
const portfolioPersistedFields = [
  "currency", "cards", "swipes", "rpSpends", "pprManualPoints", "pprPartnerTransfers",
  "loungeVisits", "loungeCardLimits", "intlTravelTrips", "interestLedger", "incomeBanks",
  "investments", "investmentCompanies", "goldMarketRates", "statementImports", "statementContributions", "statementRecords", "activityLog", "aiTrainer",
];
// Reuse expensive point/fee calculations while a single render is building
// several views and summaries. The cache is cleared as soon as that render
// finishes, so it cannot make state changes stale.
let renderDerivedCache = null;

window.addEventListener("chartjsready", () => {
  if (state.currentView === "lounge" && typeof renderLoungeChart === "function") {
    renderLoungeChart();
  }
});

function ensureChartJsLoaded() {
  if (typeof window.Chart !== "undefined") return Promise.resolve(window.Chart);
  if (chartJsLoadPromise) return chartJsLoadPromise;

  chartJsLoadPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector('script[data-lounge-chart-library="true"]');
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(window.Chart), { once: true });
      existingScript.addEventListener("error", reject, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.js";
    script.async = true;
    script.dataset.loungeChartLibrary = "true";
    script.addEventListener("load", () => {
      window.dispatchEvent(new Event("chartjsready"));
      resolve(window.Chart);
    }, { once: true });
    script.addEventListener("error", () => {
      chartJsLoadPromise = null;
      reject(new Error("Chart library could not be loaded."));
    }, { once: true });
    document.head.appendChild(script);
  });

  return chartJsLoadPromise;
}

function getRenderCacheMap(name) {
  if (!renderDerivedCache) return null;
  if (!renderDerivedCache[name]) renderDerivedCache[name] = new Map();
  return renderDerivedCache[name];
}

function initLoginWaterAnimation() {
  const video = document.querySelector("#lockScreen video.login-water-layer");
  if (video) {
    video.muted = true;
    video.defaultMuted = true;
    const playButton = document.querySelector("#lockScreen .login-video-play");
    const mp4Source = video.querySelector('source[type="video/mp4"]')?.src;
    let blobFallbackStarted = false;
    const hidePlayButton = () => {
      if (playButton) playButton.hidden = true;
    };
    const loadBlobFallback = async () => {
      if (blobFallbackStarted || !mp4Source || !video.isConnected) return;
      blobFallbackStarted = true;
      try {
        const response = await fetch(mp4Source);
        if (!response.ok) return;
        const data = await response.arrayBuffer();
        const objectUrl = URL.createObjectURL(new Blob([data], { type: "video/mp4" }));
        video.src = objectUrl;
        video.load();
        startVideo();
      } catch (_) {
        hidePlayButton();
      }
    };
    const startVideo = () => {
      if (!document.getElementById("lockScreen") || document.getElementById("lockScreen").style.display === "none") return;
      const attempt = video.play();
      if (attempt && typeof attempt.then === "function") {
        attempt.then(hidePlayButton).catch((error) => {
          if (error?.name === "NotSupportedError") {
            loadBlobFallback();
            return;
          }
          if (playButton && !video.error) playButton.hidden = false;
        });
      }
    };
    video.addEventListener("playing", hidePlayButton);
    video.addEventListener("loadeddata", startVideo);
    video.addEventListener("canplay", startVideo);
    video.addEventListener("error", loadBlobFallback);
    window.setTimeout(() => {
      if (!document.hidden && video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) loadBlobFallback();
    }, 5000);
    window.addEventListener("pageshow", startVideo);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) startVideo();
    });
    document.getElementById("lockScreen").addEventListener("pointerdown", startVideo, { once: true, passive: true });
    document.addEventListener("keydown", startVideo, { once: true });
    if (playButton) playButton.addEventListener("click", startVideo);
    startVideo();
    return;
  }
  const canvas = document.getElementById("loginWaterCanvas");
  const lockScreen = document.getElementById("lockScreen");
  if (!canvas || !lockScreen) return;

  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: false,
    powerPreference: "high-performance",
  });
  if (!gl) {
    canvas.style.display = "none";
    return;
  }

  const vertexSource = `
    attribute vec2 aPosition;
    varying vec2 vUv;
    void main() {
      vUv = aPosition * 0.5 + 0.5;
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    uniform sampler2D uImage;
    uniform float uTime;
    uniform vec2 uCoverScale;
    uniform float uCenterX;
    varying vec2 vUv;

    void main() {
      float fromTop = 1.0 - vUv.y;
      float waterMask = smoothstep(0.31, 0.48, fromTop);
      if (waterMask <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
      }

      vec2 coverUv = vec2(
        (vUv.x - 0.5) * uCoverScale.x + uCenterX,
        (vUv.y - 0.5) * uCoverScale.y + 0.5
      );
      float depth = smoothstep(0.38, 0.98, fromTop);
      float t = uTime * 0.52;

      float broadWave = sin(coverUv.x * 19.0 + coverUv.y * 11.0 - t * 1.35);
      float crossWave = sin(coverUv.x * 37.0 - coverUv.y * 23.0 + t * 0.92 + broadWave * 0.7);
      float fineWave = sin((coverUv.x + coverUv.y) * 61.0 - t * 1.12 + crossWave * 0.35);
      float swell = sin(coverUv.y * 14.0 + t * 0.48 + sin(coverUv.x * 8.0 - t * 0.26));

      vec2 drift = vec2(
        broadWave * 0.0062 + crossWave * 0.0034 + fineWave * 0.0012,
        swell * 0.0026 + crossWave * 0.0011
      ) * (0.46 + depth * 0.86);
      drift += vec2(sin(t * 0.21) * 0.0018, cos(t * 0.17) * 0.0008) * depth;

      vec2 sampleUv = clamp(coverUv + drift, vec2(0.002), vec2(0.998));
      vec4 scene = texture2D(uImage, sampleUv);
      float colorBreath = 0.985 + 0.015 * sin(t * 0.45 + coverUv.x * 5.0 + coverUv.y * 3.0);
      scene.rgb *= vec3(0.985, 1.005, 1.012) * colorBreath;
      gl_FragColor = vec4(scene.rgb, waterMask * 0.92);
    }
  `;

  const compileShader = (type, source) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
  const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertexShader || !fragmentShader) {
    canvas.style.display = "none";
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    canvas.style.display = "none";
    return;
  }

  const positionBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
    -1, -1, 1, -1, -1, 1,
    -1, 1, 1, -1, 1, 1,
  ]), gl.STATIC_DRAW);

  gl.useProgram(program);
  const positionLocation = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

  const image = new Image();
  image.decoding = "async";
  image.src = "assets/dashboard/login-ocean-villa-reef-v1.webp";

  const timeLocation = gl.getUniformLocation(program, "uTime");
  const coverScaleLocation = gl.getUniformLocation(program, "uCoverScale");
  const centerXLocation = gl.getUniformLocation(program, "uCenterX");
  gl.uniform1i(gl.getUniformLocation(program, "uImage"), 0);

  let renderScale = window.innerWidth <= 760 ? 0.62 : 0.74;
  let frameCount = 0;
  let fpsWindowStart = performance.now();
  let animationFrameId = 0;
  let imageReady = false;
  let lastRafTime = performance.now();
  let drawAccumulator = 0;
  const targetFrameInterval = 1000 / 60;

  const resize = () => {
    const width = Math.max(1, lockScreen.clientWidth);
    const height = Math.max(1, lockScreen.clientHeight);
    const widthCapScale = Math.min(1, 1280 / width);
    const effectiveScale = Math.max(0.46, Math.min(renderScale, widthCapScale));
    const nextWidth = Math.max(1, Math.round(width * effectiveScale));
    const nextHeight = Math.max(1, Math.round(height * effectiveScale));
    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth;
      canvas.height = nextHeight;
      gl.viewport(0, 0, nextWidth, nextHeight);
    }

    if (!imageReady) return;
    const viewportAspect = width / height;
    const imageAspect = image.naturalWidth / image.naturalHeight;
    let scaleX = 1;
    let scaleY = 1;
    if (viewportAspect > imageAspect) scaleY = imageAspect / viewportAspect;
    else scaleX = viewportAspect / imageAspect;
    gl.uniform2f(coverScaleLocation, scaleX, scaleY);
    gl.uniform1f(centerXLocation, width <= 760 ? 0.67 : 0.5);
  };

  const stop = () => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    animationFrameId = 0;
    const loseContext = gl.getExtension("WEBGL_lose_context");
    if (loseContext) loseContext.loseContext();
  };

  const renderFrame = (now) => {
    if (!canvas.isConnected || lockScreen.style.display === "none") {
      stop();
      return;
    }
    if (!imageReady) {
      lastRafTime = now;
      animationFrameId = requestAnimationFrame(renderFrame);
      return;
    }

    const frameDelta = Math.min(50, Math.max(0, now - lastRafTime));
    lastRafTime = now;
    drawAccumulator += frameDelta;
    if (drawAccumulator < targetFrameInterval) {
      animationFrameId = requestAnimationFrame(renderFrame);
      return;
    }
    drawAccumulator %= targetFrameInterval;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(timeLocation, now * 0.001);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    frameCount += 1;
    const elapsed = now - fpsWindowStart;
    if (elapsed >= 1000) {
      const fps = Math.round((frameCount * 1000) / elapsed);
      canvas.dataset.fps = String(fps);
      window.__loginWaterFps = fps;
      if (fps < 53 && renderScale > 0.48) {
        renderScale = Math.max(0.48, renderScale * 0.82);
        resize();
      }
      frameCount = 0;
      fpsWindowStart = now;
    }
    animationFrameId = requestAnimationFrame(renderFrame);
  };

  image.addEventListener("load", () => {
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    imageReady = true;
    resize();
  }, { once: true });
  image.addEventListener("error", () => {
    canvas.style.display = "none";
    stop();
  }, { once: true });

  window.addEventListener("resize", resize, { passive: true });
  animationFrameId = requestAnimationFrame(renderFrame);
}

async function waitForFirebaseReady() {
  if (!window.firebaseReady) {
    await new Promise((resolve) => {
      window.addEventListener("portfoliofirebaseready", resolve, { once: true });
    });
  }
  if (!window.firebaseReady) {
    throw new Error("The secure data connection did not start.");
  }
  return window.firebaseReady;
}

function getPortfolioDocumentRef() {
  const userId = window.firebaseAuthUser?.uid;
  if (!userId) throw new Error("Sign in before accessing the portfolio.");
  return window.firebaseFns.doc(window.db, "portfolios", userId);
}

function initializePortfolioApp() {
  if (appInitializationPromise) return appInitializationPromise;

  const initialization = (async () => {
    cacheElements();
    setPortfolioLoadStatus("Connecting to your portfolio...");
    await waitForFirebaseReady();
    setPortfolioLoadStatus("Loading your saved data...");
    await loadState();
    renderIssuerOptions();
    bindEvents();
    initUiEnhancements();
    resetForm();
    resetIncomeEntryForm();
    resetInvestmentEntryForm();
    appIsReady = true;
    startRealtimeSync();
    window.setTimeout(() => refreshGoldMarketRate(false), 0);
    window.setInterval(() => refreshGoldMarketRate(false), 60 * 60 * 1000);
    setPortfolioLoadStatus("Portfolio ready.");
  })();

  appInitializationPromise = initialization;
  initialization.catch(() => {
    if (appInitializationPromise === initialization) appInitializationPromise = null;
    setPortfolioLoadStatus("Could not load your portfolio. Try unlocking again.");
  });
  return initialization;
}

function setPortfolioLoadStatus(message) {
  const status = document.getElementById("portfolioLoadStatus");
  if (status) status.textContent = message;
}

document.addEventListener("DOMContentLoaded", () => {
  initLoginWaterAnimation();
  if (window.firebaseAuthUser) openAuthenticatedPortfolio();
  window.addEventListener("portfolioauthchanged", (event) => {
    if (event.detail?.user && sessionStorage.getItem("unlocked") === "true") {
      openAuthenticatedPortfolio();
    }
  });
});

function cacheElements() {
  Object.assign(els, {
    newCardBtn: document.getElementById("newCardBtn"),
    searchInput: document.getElementById("searchInput"),
    statusFilter: document.getElementById("statusFilter"),
    sortSelect: document.getElementById("sortSelect"),
    netMetric: document.getElementById("netMetric"),
    sortSelect: document.getElementById("sortSelect"),
    netValue: document.getElementById("netValue"),
    netHint: document.getElementById("netHint"),
    feeValue: document.getElementById("feeValue"),
    feeHint: document.getElementById("feeHint"),
    benefitValue: document.getElementById("benefitValue"),
    benefitHint: document.getElementById("benefitHint"),
    pointsValue: document.getElementById("pointsValue"),
    pointsHint: document.getElementById("pointsHint"),
    coverageValue: document.getElementById("coverageValue"),
    coverageHint: document.getElementById("coverageHint"),
    cardForm: document.getElementById("cardForm"),
    formTitle: document.getElementById("formTitle"),
    editingId: document.getElementById("editingId"),
    cardName: document.getElementById("cardName"),
    issuerName: document.getElementById("issuerName"),
    axisProgramField: document.getElementById("axisProgramField"),
    axisProgram: document.getElementById("axisProgram"),
    annualFee: document.getElementById("annualFee"),
    taxFee: document.getElementById("taxFee"),
    isLtf: document.getElementById("isLtf"),
    memberSince: document.getElementById("memberSince"),
    targetValue: document.getElementById("targetValue"),
    notes: document.getElementById("notes"),
    benefitRows: document.getElementById("benefitRows"),
    addBenefitBtn: document.getElementById("addBenefitBtn"),
    clearFormBtn: document.getElementById("clearFormBtn"),
    portfolioCount: document.getElementById("portfolioCount"),
    recoveryTitle: document.getElementById("recoveryTitle"),
    recoveryText: document.getElementById("recoveryText"),
    recoveryBar: document.getElementById("recoveryBar"),
    cardsTable: document.getElementById("cardsTable"),
    categoryTotal: document.getElementById("categoryTotal"),
    categoryBars: document.getElementById("categoryBars"),
    toast: document.getElementById("toast"),
    dashboardView: document.getElementById("dashboardView"),
    expensesView: document.getElementById("expensesView"),
    expensesFrame: document.getElementById("expensesFrame"),
    dashboardExpensesValue: document.getElementById("dashboardExpensesValue"),
    dashboardExpensesPrevious: document.getElementById("dashboardExpensesPrevious"),
    dashboardExpensesChange: document.getElementById("dashboardExpensesChange"),
    dashboardExpensesCategories: document.getElementById("dashboardExpensesCategories"),
    dashboardExpensesHint: document.getElementById("dashboardExpensesHint"),
    toolsView: document.getElementById("toolsView"),
    portfolioView: document.getElementById("portfolioView"),
    walletView: document.getElementById("walletView"),
    walletEarnedPoints: document.getElementById("walletEarnedPoints"),
    walletCardsTracked: document.getElementById("walletCardsTracked"),
    walletCardsGrid: document.getElementById("walletCardsGrid"),
    walletBackBtn: document.getElementById("walletBackBtn"),
    walletPointsModal: document.getElementById("walletPointsModal"),
    walletPointsCardName: document.getElementById("walletPointsCardName"),
    walletPointsInput: document.getElementById("walletPointsInput"),
    walletPointsCloseBtn: document.getElementById("walletPointsCloseBtn"),
    walletPointsCancelBtn: document.getElementById("walletPointsCancelBtn"),
    walletPointsSaveBtn: document.getElementById("walletPointsSaveBtn"),
    swipesView: document.getElementById("swipesView"),
    rpSpendsView: document.getElementById("rpSpendsView"),
    pprView: document.getElementById("pprView"),
    loungeView: document.getElementById("loungeView"),
    intlTravelView: document.getElementById("intlTravelView"),
    interestIncomeView: document.getElementById("interestIncomeView"),
    investmentsView: document.getElementById("investmentsView"),
    statementsView: document.getElementById("statementsView"),
    statementsTable: document.getElementById("statementsTable"),
    statementsRenderTotal: document.getElementById("statementsRenderTotal"),
    statementsRenderCount: document.getElementById("statementsRenderCount"),
    statementsRenderCards: document.getElementById("statementsRenderCards"),
    statementsFromDate: document.getElementById("statementsFromDate"),
    statementsToDate: document.getElementById("statementsToDate"),
    statementsCardSearch: document.getElementById("statementsCardSearch"),
    statementsInlineCard: document.getElementById("statementsInlineCard"),
    statementsInlineFile: document.getElementById("statementsInlineFile"),
    statementsInlinePrevious: document.getElementById("statementsInlinePrevious"),
    statementsInlineParseBtn: document.getElementById("statementsInlineParseBtn"),
    statementsInlineParserBody: document.getElementById("statementsInlineParserBody"),
    toolsSearchInput: document.getElementById("toolsSearchInput"),
    toolsResults: document.getElementById("toolsResults"),
    toolsResultCount: document.getElementById("toolsResultCount"),
    toolsNoResults: document.getElementById("toolsNoResults"),
    toolsEditorPanel: document.getElementById("toolsEditorPanel"),
    toolsPdfEditor: document.getElementById("toolsPdfEditor"),
    toolsEditorTitle: document.getElementById("toolsEditorTitle"),
    toolsEditorDescription: document.getElementById("toolsEditorDescription"),
    closeToolsEditor: document.getElementById("closeToolsEditor"),
    investmentEntryForm: document.getElementById("investmentEntryForm"),
    investmentEditingId: document.getElementById("investmentEditingId"),
    investmentEntryType: document.getElementById("investmentEntryType"),
    investmentGoldType: document.getElementById("investmentGoldType"),
    investmentGoldQuantity: document.getElementById("investmentGoldQuantity"),
    investmentGoldPricePerGram: document.getElementById("investmentGoldPricePerGram"),
    investmentGoldPurity: document.getElementById("investmentGoldPurity"),
    investmentGoldCostInput: document.getElementById("investmentGoldCostInput"),
    investmentGoldDate: document.getElementById("investmentGoldDate"),
    investmentGoldVendor: document.getElementById("investmentGoldVendor"),
    investmentGoldNotes: document.getElementById("investmentGoldNotes"),
    investmentDividendCompany: document.getElementById("investmentDividendCompany"),
    investmentDividendAmount: document.getElementById("investmentDividendAmount"),
    investmentDividendDate: document.getElementById("investmentDividendDate"),
    investmentDividendNotes: document.getElementById("investmentDividendNotes"),
    investmentCompanyName: document.getElementById("investmentCompanyName"),
    investmentCompanyList: document.getElementById("investmentCompanyList"),
    addInvestmentCompanyBtn: document.getElementById("addInvestmentCompanyBtn"),
    clearInvestmentEntryBtn: document.getElementById("clearInvestmentEntryBtn"),
    saveInvestmentEntryBtn: document.getElementById("saveInvestmentEntryBtn"),
    investmentGoldCount: document.getElementById("investmentGoldCount"),
    investmentCoinQuantity: document.getElementById("investmentCoinQuantity"),
    investmentJewelleryQuantity: document.getElementById("investmentJewelleryQuantity"),
    investmentGoldCost: document.getElementById("investmentGoldCost"),
    investmentGoldProfitLoss: document.getElementById("investmentGoldProfitLoss"),
    goldMarketRatePanel: document.getElementById("goldMarketRatePanel"),
    goldMarketRateStatus: document.getElementById("goldMarketRateStatus"),
    goldMarketRate18: document.getElementById("goldMarketRate18"),
    goldMarketRate22: document.getElementById("goldMarketRate22"),
    goldMarketRate24: document.getElementById("goldMarketRate24"),
    goldMarketRateChange18: document.getElementById("goldMarketRateChange18"),
    goldMarketRateChange22: document.getElementById("goldMarketRateChange22"),
    goldMarketRateChange24: document.getElementById("goldMarketRateChange24"),
    refreshGoldRateBtn: document.getElementById("refreshGoldRateBtn"),
    investmentDividendTotal: document.getElementById("investmentDividendTotal"),
    investmentDividendSummary: document.getElementById("investmentDividendSummary"),
    investmentCompanyCount: document.getElementById("investmentCompanyCount"),
    investmentGoldList: document.getElementById("investmentGoldList"),
    investmentDividendList: document.getElementById("investmentDividendList"),
    appPageTitle: document.getElementById("appPageTitle"),
    refreshViewBtn: document.getElementById("refreshViewBtn"),
    saveStatus: document.getElementById("saveStatus"),
    widgetActivityBtn: document.getElementById("widgetActivityBtn"),
    widgetActivityModal: document.getElementById("widgetActivityModal"),
    widgetActivityTitle: document.getElementById("widgetActivityTitle"),
    widgetActivitySubtitle: document.getElementById("widgetActivitySubtitle"),
    widgetActivityList: document.getElementById("widgetActivityList"),
    closeWidgetActivityBtn: document.getElementById("closeWidgetActivityBtn"),
    closeWidgetActivityFooterBtn: document.getElementById("closeWidgetActivityFooterBtn"),
    dashboardNetValue: document.getElementById("dashboardNetValue"),
    dashboardNetHint: document.getElementById("dashboardNetHint"),
    dashboardDateLabel: document.getElementById("dashboardDateLabel"),
    dashboardGreetingLead: document.getElementById("dashboardGreetingLead"),
    dashboardHeroPoints: document.getElementById("dashboardHeroPoints"),
    dashboardHeroNet: document.getElementById("dashboardHeroNet"),
    dashboardHeroStatus: document.getElementById("dashboardHeroStatus"),
    dashboardPortfolioFeeValue: document.getElementById("dashboardPortfolioFeeValue"),
    dashboardPortfolioPointsValue: document.getElementById("dashboardPortfolioPointsValue"),
    dashboardPortfolioRecoveryValue: document.getElementById("dashboardPortfolioRecoveryValue"),
    dashboardSwipeValue: document.getElementById("dashboardSwipeValue"),
    dashboardSwipeHint: document.getElementById("dashboardSwipeHint"),
    dashboardSwipeBusinessBar: document.getElementById("dashboardSwipeBusinessBar"),
    dashboardSwipePersonalBar: document.getElementById("dashboardSwipePersonalBar"),
    dashboardSwipeBusinessLabel: document.getElementById("dashboardSwipeBusinessLabel"),
    dashboardSwipePersonalLabel: document.getElementById("dashboardSwipePersonalLabel"),
    dashboardSwipeBusinessValue: document.getElementById("dashboardSwipeBusinessValue"),
    dashboardSwipePersonalValue: document.getElementById("dashboardSwipePersonalValue"),
    dashboardLoungeValue: document.getElementById("dashboardLoungeValue"),
    dashboardLoungeHint: document.getElementById("dashboardLoungeHint"),
    dashboardLoungeVisitTypes: document.getElementById("dashboardLoungeVisitTypes"),
    dashboardLoungeAccessMethods: document.getElementById("dashboardLoungeAccessMethods"),
    dashboardLoungeLatestVisit: document.getElementById("dashboardLoungeLatestVisit"),
    dashboardRpValue: document.getElementById("dashboardRpValue"),
    dashboardRpHint: document.getElementById("dashboardRpHint"),
    dashboardPprValue: document.getElementById("dashboardPprValue"),
    dashboardPprHint: document.getElementById("dashboardPprHint"),
    dashboardPprPrograms: document.getElementById("dashboardPprPrograms"),
    dashboardPprEntries: document.getElementById("dashboardPprEntries"),
    dashboardIntlTravelValue: document.getElementById("dashboardIntlTravelValue"),
    dashboardIntlTravelHint: document.getElementById("dashboardIntlTravelHint"),
    dashboardIncomeNet: document.getElementById("dashboardIncomeNet"),
    dashboardIncomeInterest: document.getElementById("dashboardIncomeInterest"),
    dashboardIncomeMisc: document.getElementById("dashboardIncomeMisc"),
    dashboardIncomeSpends: document.getElementById("dashboardIncomeSpends"),
    dashboardIncomeHint: document.getElementById("dashboardIncomeHint"),
    dashboardTopBalancesList: document.getElementById("dashboardTopBalancesList"),
    dashboardUpcomingList: document.getElementById("dashboardUpcomingList"),
    dashboardInsightTitle: document.getElementById("dashboardInsightTitle"),
    dashboardInsightText: document.getElementById("dashboardInsightText"),
    dashboardInsightButton: document.getElementById("dashboardInsightButton"),
    pprWidgetHint: document.getElementById("pprWidgetHint"),
    pprWidgetTotal: document.getElementById("pprWidgetTotal"),
    pprWidgetCount: document.getElementById("pprWidgetCount"),
    pprWidgetList: document.getElementById("pprWidgetList"),
    pprValueModal: document.getElementById("pprValueModal"),
    pprValueModalTitle: document.getElementById("pprValueModalTitle"),
    pprValueModalPartner: document.getElementById("pprValueModalPartner"),
    pprRedemptionBatchField: document.getElementById("pprRedemptionBatchField"),
    pprRedemptionBatchSelect: document.getElementById("pprRedemptionBatchSelect"),
    pprRedemptionPreview: document.getElementById("pprRedemptionPreview"),
    pprRedeemPointsInput: document.getElementById("pprRedeemPointsInput"),
    pprValuationPreview: document.getElementById("pprValuationPreview"),
    pprValueInput: document.getElementById("pprValueInput"),
    pprPartnerTopUpField: document.getElementById("pprPartnerTopUpField"),
    pprPartnerTopUpSelect: document.getElementById("pprPartnerTopUpSelect"),
    pprPartnerTopUpPoints: document.getElementById("pprPartnerTopUpPoints"),
    pprValueModalCancelBtn: document.getElementById("pprValueModalCancelBtn"),
    pprValueModalDeleteBtn: document.getElementById("pprValueModalDeleteBtn"),
    pprValueModalSaveBtn: document.getElementById("pprValueModalSaveBtn"),
    addPprManualPointsBtn: document.getElementById("addPprManualPointsBtn"),
    pprManualModal: document.getElementById("pprManualModal"),
    pprManualModalTitle: document.getElementById("pprManualModalTitle"),
    pprManualPartnerSelect: document.getElementById("pprManualPartnerSelect"),
    pprManualPointsInput: document.getElementById("pprManualPointsInput"),
    pprManualValueInput: document.getElementById("pprManualValueInput"),
    pprManualNotesInput: document.getElementById("pprManualNotesInput"),
    pprManualDateInput: document.getElementById("pprManualDateInput"),
    pprManualCancelBtn: document.getElementById("pprManualCancelBtn"),
    pprManualSaveBtn: document.getElementById("pprManualSaveBtn"),
    pprPartnerTransferModal: document.getElementById("pprPartnerTransferModal"),
    pprPartnerTransferTitle: document.getElementById("pprPartnerTransferTitle"),
    pprPartnerTransferSource: document.getElementById("pprPartnerTransferSource"),
    pprPartnerTransferAvailable: document.getElementById("pprPartnerTransferAvailable"),
    pprPartnerTransferDestinationSelect: document.getElementById("pprPartnerTransferDestinationSelect"),
    pprPartnerTransferDestinationInput: document.getElementById("pprPartnerTransferDestinationInput"),
    pprPartnerTransferRatioInput: document.getElementById("pprPartnerTransferRatioInput"),
    pprPartnerTransferPointsInput: document.getElementById("pprPartnerTransferPointsInput"),
    pprPartnerTransferBonusInput: document.getElementById("pprPartnerTransferBonusInput"),
    pprPartnerTransferValueInput: document.getElementById("pprPartnerTransferValueInput"),
    pprPartnerTransferPreview: document.getElementById("pprPartnerTransferPreview"),
    pprPartnerTransferCloseBtn: document.getElementById("pprPartnerTransferCloseBtn"),
    pprPartnerTransferCancelBtn: document.getElementById("pprPartnerTransferCancelBtn"),
    pprPartnerTransferDeleteBtn: document.getElementById("pprPartnerTransferDeleteBtn"),
    pprPartnerTransferSaveBtn: document.getElementById("pprPartnerTransferSaveBtn"),
    redeemPointsModal: document.getElementById("redeemPointsModal"),
    redeemPointsModalTitle: document.getElementById("redeemPointsModalTitle"),
    redeemPointsModalCard: document.getElementById("redeemPointsModalCard"),
    redeemPointsInputLabel: document.getElementById("redeemPointsInputLabel"),
    redeemPointsInput: document.getElementById("redeemPointsInput"),
    redeemPointsError: document.getElementById("redeemPointsError"),
    redeemPointsCancelBtn: document.getElementById("redeemPointsCancelBtn"),
    redeemPointsConfirmBtn: document.getElementById("redeemPointsConfirmBtn"),
    pprDetailsModal: document.getElementById("pprDetailsModal"),
    pprDetailsModalTitle: document.getElementById("pprDetailsModalTitle"),
    pprDetailsModalSubtitle: document.getElementById("pprDetailsModalSubtitle"),
    pprDetailsModalBody: document.getElementById("pprDetailsModalBody"),
    pprDetailsModalCloseBtn: document.getElementById("pprDetailsModalCloseBtn"),
    investmentDividendBreakdownModal: document.getElementById("investmentDividendBreakdownModal"),
    investmentDividendBreakdownSubtitle: document.getElementById("investmentDividendBreakdownSubtitle"),
    investmentDividendBreakdownBody: document.getElementById("investmentDividendBreakdownBody"),
    investmentDividendBreakdownCloseBtn: document.getElementById("investmentDividendBreakdownCloseBtn"),
    investmentDividendBreakdownFooterCloseBtn: document.getElementById("investmentDividendBreakdownFooterCloseBtn"),
    investmentCompaniesModal: document.getElementById("investmentCompaniesModal"),
    investmentCompaniesBody: document.getElementById("investmentCompaniesBody"),
    investmentCompaniesCloseBtn: document.getElementById("investmentCompaniesCloseBtn"),
    investmentCompaniesFooterCloseBtn: document.getElementById("investmentCompaniesFooterCloseBtn"),
    viewInvestmentCompaniesBtn: document.getElementById("viewInvestmentCompaniesBtn"),
    investmentDividendSearch: document.getElementById("investmentDividendSearch"),
    aiCommandForm: document.getElementById("aiCommandForm"),
    aiCommandInput: document.getElementById("aiCommandInput"),
    aiCommandRunBtn: document.getElementById("aiCommandRunBtn"),
    openPortfolioBtn: document.getElementById("openPortfolioBtn"),
    openSwipesBtn: document.getElementById("openSwipesBtn"),
    openRpSpendsBtn: document.getElementById("openRpSpendsBtn"),
    openPprBtn: document.getElementById("openPprBtn"),
    editingSwipeId:document.getElementById("editingSwipeId"),
    openLoungeBtn: document.getElementById("openLoungeBtn"),
    openIntlTravelBtn: document.getElementById("openIntlTravelBtn"),
    openInterestIncomeBtn: document.getElementById("openInterestIncomeBtn"),
    openInvestmentsBtn: document.getElementById("openInvestmentsBtn"),
    openStatementsWidgetBtn: document.getElementById("openStatementsWidgetBtn"),
    dashboardStatementsValue: document.getElementById("dashboardStatementsValue"),
    dashboardStatementsCount: document.getElementById("dashboardStatementsCount"),
    dashboardStatementsCards: document.getElementById("dashboardStatementsCards"),
    dashboardInvestmentValue: document.getElementById("dashboardInvestmentValue"),
    dashboardInvestmentGoldCost: document.getElementById("dashboardInvestmentGoldCost"),
    dashboardInvestmentDividends: document.getElementById("dashboardInvestmentDividends"),
    dashboardInvestmentDividendsRow: document.getElementById("dashboardInvestmentDividendsRow"),
    dashboardDividendSummary: document.getElementById("dashboardDividendSummary"),
    dashboardDividendTotal: document.getElementById("dashboardDividendTotal"),
    dashboardInvestmentCompanies: document.getElementById("dashboardInvestmentCompanies"),
    dashboardInvestmentHint: document.getElementById("dashboardInvestmentHint"),
    dashboardGoldRateStatus: document.getElementById("dashboardGoldRateStatus"),
    dashboardGoldRate18: document.getElementById("dashboardGoldRate18"),
    dashboardGoldRate22: document.getElementById("dashboardGoldRate22"),
    dashboardGoldRate24: document.getElementById("dashboardGoldRate24"),
    dashboardGoldRateChange18: document.getElementById("dashboardGoldRateChange18"),
    dashboardGoldRateChange22: document.getElementById("dashboardGoldRateChange22"),
    dashboardGoldRateChange24: document.getElementById("dashboardGoldRateChange24"),
    dashboardRefreshGoldRateBtn: document.getElementById("dashboardRefreshGoldRateBtn"),
    backFromPortfolioBtn: document.getElementById("backFromPortfolioBtn"),
    backFromSwipesBtn: document.getElementById("backFromSwipesBtn"),
    backFromRpSpendsBtn: document.getElementById("backFromRpSpendsBtn"),
    backFromPprBtn: document.getElementById("backFromPprBtn"),
    backFromLoungeBtn: document.getElementById("backFromLoungeBtn"),
    backFromIntlTravelBtn: document.getElementById("backFromIntlTravelBtn"),
    backFromInterestIncomeBtn: document.getElementById("backFromInterestIncomeBtn"),
    incomeEntryForm: document.getElementById("incomeEntryForm"),
    incomeEditingId: document.getElementById("incomeEditingId"),
    incomeEditingBadge: document.getElementById("incomeEditingBadge"),
    incomeEntryType: document.getElementById("incomeEntryType"),
    incomeBankSelect: document.getElementById("incomeBankSelect"),
    incomeNewBankField: document.getElementById("incomeNewBankField"),
    incomeNewBankName: document.getElementById("incomeNewBankName"),
    incomeFrequency: document.getElementById("incomeFrequency"),
    incomeYear: document.getElementById("incomeYear"),
    incomeQuarter: document.getElementById("incomeQuarter"),
    incomeMiscSource: document.getElementById("incomeMiscSource"),
    incomeSpendScope: document.getElementById("incomeSpendScope"),
    incomeSpendBankField: document.getElementById("incomeSpendBankField"),
    incomeSpendBank: document.getElementById("incomeSpendBank"),
    incomeAmount: document.getElementById("incomeAmount"),
    incomeDescription: document.getElementById("incomeDescription"),
    incomeNotes: document.getElementById("incomeNotes"),
    clearIncomeEntryBtn: document.getElementById("clearIncomeEntryBtn"),
    saveIncomeEntryBtn: document.getElementById("saveIncomeEntryBtn"),
    incomeRenderInterest: document.getElementById("incomeRenderInterest"),
    incomeRenderMisc: document.getElementById("incomeRenderMisc"),
    incomeRenderSpends: document.getElementById("incomeRenderSpends"),
    incomeRenderNet: document.getElementById("incomeRenderNet"),
    incomeBankTotals: document.getElementById("incomeBankTotals"),
    incomeLedgerBlocks: document.getElementById("incomeLedgerBlocks"),
    addIntlTravelExpenseBtn: document.getElementById("addIntlTravelExpenseBtn"),
    intlTravelHomeView: document.getElementById("intlTravelHomeView"),
    intlTravelTripCards: document.getElementById("intlTravelTripCards"),
    intlTravelTripCount: document.getElementById("intlTravelTripCount"),
    intlTravelExpenseForm: document.getElementById("intlTravelExpenseForm"),
    intlTravelExpenseFormTitle: document.getElementById("intlTravelExpenseFormTitle"),
    intlTravelDestination: document.getElementById("intlTravelDestination"),
    intlTravelExpenseDate: document.getElementById("intlTravelExpenseDate"),
    intlTravelCategory: document.getElementById("intlTravelCategory"),
    intlTravelDescription: document.getElementById("intlTravelDescription"),
    intlTravelCurrency: document.getElementById("intlTravelCurrency"),
    intlTravelLocalAmount: document.getElementById("intlTravelLocalAmount"),
    intlTravelInrAmount: document.getElementById("intlTravelInrAmount"),
    intlTravelPaymentMethod: document.getElementById("intlTravelPaymentMethod"),
    intlTravelPaymentSource: document.getElementById("intlTravelPaymentSource"),
    intlTravelPaymentSourceCardSelect: document.getElementById("intlTravelPaymentSourceCardSelect"),
    intlTravelExpenseType: document.getElementById("intlTravelExpenseType"),
    intlTravelPhase: document.getElementById("intlTravelPhase"),
    intlTravelRefundMethodField: document.getElementById("intlTravelRefundMethodField"),
    intlTravelRefundMethod: document.getElementById("intlTravelRefundMethod"),
    intlTravelMarkupFee: document.getElementById("intlTravelMarkupFee"),
    intlTravelNotes: document.getElementById("intlTravelNotes"),
    saveIntlTravelExpenseBtn: document.getElementById("saveIntlTravelExpenseBtn"),
    cancelIntlTravelExpenseBtn: document.getElementById("cancelIntlTravelExpenseBtn"),
    clearIntlTravelExpenseBtn: document.getElementById("clearIntlTravelExpenseBtn"),
    intlTravelDetailView: document.getElementById("intlTravelDetailView"),
    backToIntlTravelHomeBtn: document.getElementById("backToIntlTravelHomeBtn"),
    intlTravelDetailTitle: document.getElementById("intlTravelDetailTitle"),
    intlTravelDetailSummary: document.getElementById("intlTravelDetailSummary"),
    intlTravelCurrencySummary: document.getElementById("intlTravelCurrencySummary"),
    intlTravelTypeFilter: document.getElementById("intlTravelTypeFilter"),
    intlTravelCategoryFilter: document.getElementById("intlTravelCategoryFilter"),
    intlTravelPaymentFilter: document.getElementById("intlTravelPaymentFilter"),
    intlTravelTripNotesBtn: document.getElementById("intlTravelTripNotesBtn"),
    intlTravelTripNotesForm: document.getElementById("intlTravelTripNotesForm"),
    intlTravelTripNotesInput: document.getElementById("intlTravelTripNotesInput"),
    cancelIntlTravelTripNotesBtn: document.getElementById("cancelIntlTravelTripNotesBtn"),
    saveIntlTravelTripNotesBtn: document.getElementById("saveIntlTravelTripNotesBtn"),
    addIntlTravelConversionBtn: document.getElementById("addIntlTravelConversionBtn"),
    intlTravelConversionForm: document.getElementById("intlTravelConversionForm"),
    intlTravelConversionFormTitle: document.getElementById("intlTravelConversionFormTitle"),
    saveIntlTravelConversionBtn: document.getElementById("saveIntlTravelConversionBtn"),
    cancelIntlTravelConversionBtn: document.getElementById("cancelIntlTravelConversionBtn"),
    intlTravelConversionDate: document.getElementById("intlTravelConversionDate"),
    intlTravelConversionCurrency: document.getElementById("intlTravelConversionCurrency"),
    intlTravelConversionLocalAmount: document.getElementById("intlTravelConversionLocalAmount"),
    intlTravelConversionInrAmount: document.getElementById("intlTravelConversionInrAmount"),
    intlTravelConversionNotes: document.getElementById("intlTravelConversionNotes"),
    addIntlTravelDetailExpenseBtn: document.getElementById("addIntlTravelDetailExpenseBtn"),
    intlTravelExpenseTable: document.getElementById("intlTravelExpenseTable"),
    exportBtn: document.getElementById("exportBtn"),
    importBtn: document.getElementById("importBtn"),
    lockBtn: document.getElementById("lockBtn"),
    importFile: document.getElementById("importFile"),
    swipeCardSelect: document.getElementById("swipeCardSelect"),
    swipeAmount: document.getElementById("swipeAmount"),
    swipeCategorySelect: document.getElementById("swipeCategorySelect"),
    swipeSpentFor: document.getElementById("swipeSpentFor"),
    swipeProgressPlaceholder: document.getElementById("swipeProgressPlaceholder"),
    editingSwipeId: document.getElementById("editingSwipeId"),
spentCardSelect:document.getElementById("spentCardSelect"),
spentAmount:document.getElementById("spentAmount"),
spentTypeSelect:document.getElementById("spentTypeSelect"),
spentFySelect:document.getElementById("spentFySelect"),
spentForText:document.getElementById("spentForText"),
spentForBtn:document.getElementById("spentForBtn"),
    swipeTypeSelect: document.getElementById("swipeTypeSelect"),
    swipeFySelect: document.getElementById("swipeFySelect"),
    swipeDate: document.getElementById("swipeDate"),
    swipeFyFilter: document.getElementById("swipeFyFilter"),
    swipeCategoryFilter: document.getElementById("swipeCategoryFilter"),
    swipeTypeFilter: document.getElementById("swipeTypeFilter"),
    swipeFromDate: document.getElementById("swipeFromDate"),
    swipeToDate: document.getElementById("swipeToDate"),
    swipeFilteredTotal: document.getElementById("swipeFilteredTotal"),
    swipeCardFilter: document.getElementById("swipeCardFilter"),
    swipeSearchInput: document.getElementById("swipeSearchInput"),
    rpSpendSearchInput: document.getElementById("rpSpendSearchInput"),
    addSwipeBtn: document.getElementById("addSwipeBtn"),
    clearSwipeBtn: document.getElementById("clearSwipeBtn") || document.getElementById("cancelSwipeBtn"),
    editingSwipeId: document.getElementById("editingSwipeId"), // Ensure this hidden input exists in HTML
    swipesTable: document.getElementById("swipesTable"),
    editingRpSpendId: document.getElementById("editingRpSpendId"),
    editingRpPurchaseId: document.getElementById("editingRpPurchaseId"),
    rpRedeemedPoints: document.getElementById("rpRedeemedPoints"),
    rpOriginatingCardId: document.getElementById("rpOriginatingCardId"),
    rpPartnerTransferRatio: document.getElementById("rpPartnerTransferRatio"),
    rpCardSelect: document.getElementById("rpCardSelect"),
    rpPointsField: document.getElementById("rpPointsField"),
    rpPointsLabel: document.getElementById("rpPointsLabel"),
    rpPoints: document.getElementById("rpPoints"),
    rpPointAllocationPanel: document.getElementById("rpPointAllocationPanel"),
    rpPointAllocationCard: document.getElementById("rpPointAllocationCard"),
    rpPointAllocationTotal: document.getElementById("rpPointAllocationTotal"),
    rpWelcomePointsAvailable: document.getElementById("rpWelcomePointsAvailable"),
    rpEarnedPointsAvailable: document.getElementById("rpEarnedPointsAvailable"),
    rpMilestonePointsAvailable: document.getElementById("rpMilestonePointsAvailable"),
    rpUseWelcomePoints: document.getElementById("rpUseWelcomePoints"),
    rpWelcomePointsToRedeem: document.getElementById("rpWelcomePointsToRedeem"),
    rpEarnedPointsToRedeem: document.getElementById("rpEarnedPointsToRedeem"),
    rpPointsValue: document.getElementById("rpPointsValue"),
    rpRedemptionCharges: document.getElementById("rpRedemptionCharges"),
    rpCardPaid: document.getElementById("rpCardPaid"),
    rpVoucherPaid: document.getElementById("rpVoucherPaid"),
    rpPurchasedFrom: document.getElementById("rpPurchasedFrom"),
    rpPartnerTransferBtn: document.getElementById("rpPartnerTransferBtn"),
    rpProductName: document.getElementById("rpProductName"),
    rpProductValue: document.getElementById("rpProductValue"),
     rpPointsReceived: document.getElementById("rpPointsReceived"),
     rpUnredeemedPoints: document.getElementById("rpUnredeemedPoints"),
     rpPaidValue: document.getElementById("rpPaidValue"),
    saveRpSpendBtn: document.getElementById("saveRpSpendBtn"),
    buyRpPointsBtn: document.getElementById("buyRpPointsBtn"),
    purchasedPointsModal: document.getElementById("purchasedPointsModal"),
    purchasedPointsCard: document.getElementById("purchasedPointsCard"),
    purchasedPointsCount: document.getElementById("purchasedPointsCount"),
    purchasedPointsAmount: document.getElementById("purchasedPointsAmount"),
    savePurchasedPoints: document.getElementById("savePurchasedPoints"),
    closePurchasedPointsModal: document.getElementById("closePurchasedPointsModal"),
    cancelPurchasedPoints: document.getElementById("cancelPurchasedPoints"),
    clearRpSpendBtn: document.getElementById("clearRpSpendBtn"),
    rpConfirmModal: document.getElementById("rpConfirmModal"),
    rpConfirmOkBtn: document.getElementById("rpConfirmOkBtn"),
    rpConfirmCancelBtn: document.getElementById("rpConfirmCancelBtn"),
    rpSpendsTable: document.getElementById("rpSpendsTable"),
    loungeCardSelect: document.getElementById("loungeCardSelect"),
    loungeTypeSelect: document.getElementById("loungeTypeSelect"),
    loungeAccessMethod: document.getElementById("loungeAccessMethod"),
    loungeMembers: document.getElementById("loungeMembers"),
    loungeAirport: document.getElementById("loungeAirport"),
    loungeVisitValue: document.getElementById("loungeVisitValue"),
    loungeVisitDate: document.getElementById("loungeVisitDate"),
    saveLoungeVisitBtn: document.getElementById("saveLoungeVisitBtn"),
    clearLoungeVisitBtn: document.getElementById("clearLoungeVisitBtn"),
    editingLoungeVisitId: document.getElementById("editingLoungeVisitId"),
    loungeTable: document.getElementById("loungeTable"),
    loungeCalculatedValue: document.getElementById("loungeCalculatedValue"),
    loungeBenefitType: document.getElementById("loungeBenefitType"),
    loungeCardFilter: document.getElementById("loungeCardFilter"),
    loungeSortBy: document.getElementById("loungeSortBy"),
    loungeBenefitLabel: document.getElementById("loungeBenefitLabel"),
    loungeBenefitValue: document.getElementById("loungeBenefitValue"),
    saveLoungeBenefitBtn: document.getElementById("saveLoungeBenefitBtn"),
    clearLoungeBenefitBtn: document.getElementById("clearLoungeBenefitBtn"),
    loungeTypeFilter: document.getElementById("loungeTypeFilter"),
    loungeBenefitNotesModal: document.getElementById("loungeBenefitNotesModal"),
    loungeBenefitNotesTitle: document.getElementById("loungeBenefitNotesTitle"),
    loungeBenefitNotesSubtitle: document.getElementById("loungeBenefitNotesSubtitle"),
    loungeBenefitNotesForm: document.getElementById("loungeBenefitNotesForm"),
    loungeBenefitNotesId: document.getElementById("loungeBenefitNotesId"),
    loungeBenefitNotesInput: document.getElementById("loungeBenefitNotesInput"),
    closeLoungeBenefitNotesBtn: document.getElementById("closeLoungeBenefitNotesBtn"),
    cancelLoungeBenefitNotesBtn: document.getElementById("cancelLoungeBenefitNotesBtn"),
    addLoungeLimitBtn: document.getElementById("addLoungeLimitBtn"),
    viewLoungeLimitsBtn: document.getElementById("viewLoungeLimitsBtn"),
    loungeLimitEntryModal: document.getElementById("loungeLimitEntryModal"),
    loungeLimitEntryTitle: document.getElementById("loungeLimitEntryTitle"),
    closeLoungeLimitEntryBtn: document.getElementById("closeLoungeLimitEntryBtn"),
    loungeLimitForm: document.getElementById("loungeLimitForm"),
    editingLoungeLimitId: document.getElementById("editingLoungeLimitId"),
    loungeLimitCardSelect: document.getElementById("loungeLimitCardSelect"),
    loungeLimitCreditTotal: document.getElementById("loungeLimitCreditTotal"),
    loungeLimitPriorityTotal: document.getElementById("loungeLimitPriorityTotal"),
    saveLoungeLimitBtn: document.getElementById("saveLoungeLimitBtn"),
    clearLoungeLimitBtn: document.getElementById("clearLoungeLimitBtn"),
    loungeLimitsModal: document.getElementById("loungeLimitsModal"),
    closeLoungeLimitsBtn: document.getElementById("closeLoungeLimitsBtn"),
    loungeLimitsTable: document.getElementById("loungeLimitsTable"),
    rpSpendUnredeemedOnly: document.getElementById("rpSpendUnredeemedOnly"),
    scrollTopBtn: document.getElementById("scrollTopBtn"),
    aiAssistModal: document.getElementById("aiAssistModal"),
    aiAssistModalTitle: document.getElementById("aiAssistModalTitle"),
    aiAssistModalSubtitle: document.getElementById("aiAssistModalSubtitle"),
    aiAssistModalBody: document.getElementById("aiAssistModalBody"),
    aiAssistModalFooter: document.getElementById("aiAssistModalFooter"),
    aiAssistCloseBtn: document.getElementById("aiAssistCloseBtn"),

    prevYearFee: document.getElementById("prevYearFee"), // This maps to the input for Previous Annual Fee
    prevFeeContainer: document.getElementById("prevFeeContainer"),
    previousFeeDate: document.getElementById("previousFeeDate"),
    previousFeeDateContainer: document.getElementById("previousFeeDateContainer"),
    previousFeeList: document.getElementById("previousFeeList"),
    futureFeeDate: document.getElementById("futureFeeDate"),
    futureAnnualFee: document.getElementById("futureAnnualFee"),
    futureFeeDateContainer: document.getElementById("futureFeeDateContainer"),
    futureAnnualFeeContainer: document.getElementById("futureAnnualFeeContainer"),
    futureFeeList: document.getElementById("futureFeeList"),
  });
}

async function runSaveAction(key, handler, event) {
  event?.preventDefault?.();
  if (activeSaveOperations.has(key)) return;

  const control = event?.currentTarget?.matches?.("button")
    ? event.currentTarget
    : event?.submitter;
  const originalLabel = control?.textContent;
  activeSaveOperations.add(key);

  if (control) {
    control.disabled = true;
    control.setAttribute("aria-busy", "true");
    if (originalLabel?.trim()) control.textContent = "Saving…";
  }

  const stateBeforeSave = createPersistentStateSnapshot();
  try {
    await waitForFirebaseReady();
    await handler(event);
  } catch (error) {
    console.error(`Unable to save ${key}`, error);
    restorePersistentStateSnapshot(stateBeforeSave);
    render();
    showToast("Could not save the record. Please try again.");
  } finally {
    activeSaveOperations.delete(key);
    if (control?.isConnected) {
      control.disabled = false;
      control.removeAttribute("aria-busy");
      if (originalLabel !== undefined) control.textContent = originalLabel;
    }
  }
}

function clonePersistedValue(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function createPersistentStateSnapshot() {
  return clonePersistedValue({
    currency: state.currency,
    cards: state.cards,
    swipes: state.swipes,
    rpSpends: state.rpSpends,
    statementImports: state.statementImports,
    statementContributions: state.statementContributions,
    statementRecords: state.statementRecords,
    pprManualPoints: state.pprManualPoints,
    pprPartnerTransfers: state.pprPartnerTransfers,
    loungeVisits: state.loungeVisits,
    loungeCardLimits: state.loungeCardLimits,
    intlTravelTrips: state.intlTravelTrips,
    interestLedger: state.interestLedger,
    incomeBanks: state.incomeBanks,
    investments: state.investments,
    investmentCompanies: state.investmentCompanies,
    activityLog: state.activityLog,
    aiTrainer: state.aiTrainer,
    activitySnapshot,
  });
}

function havePersistedValuesChanged(before, after) {
  return JSON.stringify(before) !== JSON.stringify(after);
}

function getChangedPortfolioFields(snapshot) {
  if (!syncedPortfolioSnapshot) return portfolioPersistedFields.slice();
  return portfolioPersistedFields.filter((field) =>
    havePersistedValuesChanged(syncedPortfolioSnapshot[field], snapshot[field])
  );
}

function markPortfolioFieldsSynced(snapshot, fields = portfolioPersistedFields) {
  const next = syncedPortfolioSnapshot ? clonePersistedValue(syncedPortfolioSnapshot) : {};
  fields.forEach((field) => { next[field] = clonePersistedValue(snapshot[field]); });
  syncedPortfolioSnapshot = next;
}

function restorePersistentStateSnapshot(snapshot) {
  if (!snapshot) return;
  Object.assign(state, snapshot);
  activitySnapshot = snapshot.activitySnapshot || createActivitySnapshot();
}

function bindEvents() {
  els.toolsSearchInput?.addEventListener("input", renderToolsSearchResults);
  els.toolsResults?.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-open-pdf-tool]");
    if (!button) return;
    openPdfTool(button.dataset.openPdfTool);
  });
  els.closeToolsEditor?.addEventListener("click", () => {
    if (els.toolsPdfEditor) els.toolsPdfEditor.src = "about:blank";
    if (els.toolsEditorPanel) els.toolsEditorPanel.hidden = true;
  });

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value.trim().toLowerCase();
    // collapse expanded list when new query typed
    cardsAllExpanded = false;
    renderCards();
  });

  els.statusFilter.addEventListener("change", () => {
    state.statusFilter = els.statusFilter.value;
    cardsAllExpanded = false;
    renderCards();
  });

  els.sortSelect.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    cardsAllExpanded = false;
    renderCards();
  });

  els.newCardBtn.addEventListener("click", () => {
    resetForm();
    document.body.classList.add("card-editor-open");
    els.cardName.focus();
  });

  els.aiCommandForm?.addEventListener("submit", handleAiCommandSubmit);
  document.querySelectorAll("[data-statement-upload]").forEach((button) => {
    button.addEventListener("click", openStatementTrainingModal);
  });
  els.statementsInlineParseBtn?.addEventListener("click", async () => {
    const cardId = els.statementsInlineCard?.value || "";
    const file = els.statementsInlineFile?.files?.[0];
    const previousBalance = els.statementsInlinePrevious?.value || "";
    if (!cardId || !file) {
      showToast("Select a card and statement file first.");
      return;
    }
    openStatementTrainingModal();
    requestAnimationFrame(async () => {
      const modalCard = document.getElementById("statementTrainingCard");
      const modalFile = document.getElementById("statementTrainingFile");
      const modalPrevious = document.getElementById("statementPreviousRewardBalance");
      if (modalCard) modalCard.value = cardId;
      if (modalPrevious) modalPrevious.value = previousBalance;
      if (modalFile && typeof DataTransfer !== "undefined") {
        const transfer = new DataTransfer();
        transfer.items.add(file);
        modalFile.files = transfer.files;
      }
      try {
        await parseStatementFromTrainingModal();
        const preview = document.getElementById("statementParsePreview");
        if (preview && els.statementsInlineParserBody) {
          els.statementsInlineParserBody.hidden = false;
          els.statementsInlineParserBody.replaceChildren(preview);
        }
        closeAiModal();
      } catch (error) {
        console.error("Unable to parse card statement", error);
        closeAiModal();
        showToast(error.message || "Could not parse this statement.");
      }
    });
  });
  [els.statementsFromDate, els.statementsToDate, els.statementsCardSearch].forEach((field) => {
    field?.addEventListener("input", renderStatementsWidget);
    field?.addEventListener("change", renderStatementsWidget);
  });
  els.statementsTable?.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-statement-delete]");
    if (deleteButton) {
      event.preventDefault();
      event.stopPropagation();
      deleteStatementRecords([deleteButton.dataset.statementDelete]);
      return;
    }
    const deleteCardButton = event.target.closest("[data-statement-card-delete]");
    if (deleteCardButton) {
      event.preventDefault();
      event.stopPropagation();
      const cardName = deleteCardButton.dataset.statementCardDelete;
      const ids = (state.statementRecords || [])
        .filter((record) => record.cardName === cardName)
        .map((record) => record.id);
      deleteStatementRecords(ids);
      return;
    }
    const button = event.target.closest("[data-statement-card]");
    if (!button) return;
    statementExpandedCard = statementExpandedCard === button.dataset.statementCard ? "" : button.dataset.statementCard;
    renderStatementsWidget();
  });
  els.aiCommandInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAiCommandSubmit(event);
    }
  });
  document.addEventListener("click", (event) => {
    const sample = event.target.closest?.("[data-ai-sample]");
    if (!sample) return;
    if (els.aiCommandInput) {
      els.aiCommandInput.value = sample.dataset.aiSample || "";
      els.aiCommandInput.focus();
      els.aiCommandInput.select?.();
    }
  });
  els.aiAssistCloseBtn?.addEventListener("click", () => closeAiModal());
  els.aiAssistModal?.addEventListener("click", (event) => {
    if (event.target === els.aiAssistModal) {
      closeAiModal();
    }
  });

  els.feeValue.addEventListener("click", () => {
    showFeePopup();
  });

  document.addEventListener("click", (e) => {
  if (e.target.id === "pointsValue") {
    showPointsPopup();
  }
});

document.addEventListener("click", (e) => {
  if (e.target.id === "benefitValue") {
    showCashPopup("gross");
  }
});

document.addEventListener("click", (e) => {
  const dashboardHeroAction = e.target.closest?.("[data-dashboard-hero-action]");
  if (dashboardHeroAction) {
    if (dashboardHeroAction.dataset.dashboardHeroAction === "points") {
      showPointsPopup();
    } else if (dashboardHeroAction.dataset.dashboardHeroAction === "net") {
      showCashPopup("net");
    }
    return;
  }

  if (e.target.id === "pointsValue") {
    showPointsPopup();
  }

  const cardBenefitsButton = e.target.closest?.("[data-cash-benefits-card-id]");
  if (cardBenefitsButton) {
    showCardBenefitsPopup(cardBenefitsButton.dataset.cashBenefitsCardId);
  }

  if (e.target.id === "closePointsModal" || e.target.id === "closePointsModalFooter") {
    closePointsModal();
  }

  if (e.target.id === "pointsModal") {
    closePointsModal();
  }
});

document.addEventListener("keydown", (e) => {
  const dashboardHeroAction = e.target.closest?.("[data-dashboard-hero-action]");
  if (!dashboardHeroAction || (e.key !== "Enter" && e.key !== " ")) return;

  e.preventDefault();
  dashboardHeroAction.click();
});

  els.clearFormBtn.addEventListener("click", () => {
    resetForm();
    document.body.classList.remove("card-editor-open");
  });
  els.issuerName?.addEventListener("change", updateAxisProgramField);
  els.addBenefitBtn.addEventListener("click", addBenefitDraft);
  els.cardForm.addEventListener("submit", (event) => runSaveAction("card", saveCardFromForm, event));
  els.benefitRows.addEventListener("input", updateDraftBenefit);
  els.benefitRows.addEventListener("change", updateDraftBenefit);
  els.benefitRows.addEventListener("click", removeBenefitDraft);
  document.getElementById("statementBaseRateType")?.addEventListener("change", updateStatementBaseRateFields);
  document.getElementById("addStatementEarningRuleBtn")?.addEventListener("click", addStatementCategoryRule);
  document.getElementById("statementEarningRuleRows")?.addEventListener("input", updateStatementCategoryRule);
  document.getElementById("statementEarningRuleRows")?.addEventListener("change", updateStatementCategoryRule);
  document.getElementById("statementEarningRuleRows")?.addEventListener("click", removeStatementCategoryRule);
  els.cardsTable.addEventListener("click", handleCardAction);
  els.memberSince.addEventListener("change", togglePreviousFeeField);
  els.previousFeeDate?.addEventListener("change", loadSelectedPreviousFee);
  els.prevYearFee?.addEventListener("input", syncPreviousFeeFromForm);
  els.prevYearFee?.addEventListener("change", syncPreviousFeeFromForm);
  els.previousFeeList?.addEventListener("click", removePreviousFeeDraft);
  els.futureFeeDate?.addEventListener("change", loadSelectedFutureFee);
  els.futureAnnualFee?.addEventListener("input", syncFutureFeeFromForm);
  els.futureAnnualFee?.addEventListener("change", syncFutureFeeFromForm);
  els.futureFeeList?.addEventListener("click", removeFutureFeeDraft);
  els.openPortfolioBtn?.addEventListener("click", () => showView("portfolio"));
  els.walletBackBtn?.addEventListener("click", () => showView("dashboard"));
  els.walletCardsGrid?.addEventListener("click", (event) => {
    const trigger = event.target.closest?.("[data-wallet-edit-card]");
    if (trigger) openWalletPointsModal(trigger.dataset.walletEditCard);
  });
  els.walletCardsGrid?.addEventListener("keydown", (event) => {
    const trigger = event.target.closest?.("[data-wallet-edit-card][role=button]");
    if (trigger && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openWalletPointsModal(trigger.dataset.walletEditCard);
    }
  });
  els.walletPointsCloseBtn?.addEventListener("click", closeWalletPointsModal);
  els.walletPointsCancelBtn?.addEventListener("click", closeWalletPointsModal);
  els.walletPointsSaveBtn?.addEventListener("click", (event) => runSaveAction("wallet-points", saveWalletPoints, event));
  els.walletPointsInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); runSaveAction("wallet-points", saveWalletPoints, event); }
  });
  els.walletPointsModal?.addEventListener("click", (event) => { if (event.target === els.walletPointsModal) closeWalletPointsModal(); });
  els.openSwipesBtn?.addEventListener("click", () => showView("swipes"));
  els.openRpSpendsBtn?.addEventListener("click", () => showView("rpSpends"));
  els.openPprBtn?.addEventListener("click", () => showView("ppr"));
  els.openLoungeBtn?.addEventListener("click", () => showView("lounge"));
  els.openIntlTravelBtn?.addEventListener("click", () => showView("intlTravel"));
  els.openInterestIncomeBtn?.addEventListener("click", () => showView("interestIncome"));
  els.openInvestmentsBtn?.addEventListener("click", () => showView("investments"));
  els.openStatementsWidgetBtn?.addEventListener("click", () => showView("statements"));
  els.refreshViewBtn?.addEventListener("click", refreshCurrentView);
  els.refreshGoldRateBtn?.addEventListener("click", () => refreshGoldMarketRate(true));
  els.dashboardRefreshGoldRateBtn?.addEventListener("click", () => refreshGoldMarketRate(true));
  els.widgetActivityBtn?.addEventListener("click", openWidgetActivityModal);
  els.closeWidgetActivityBtn?.addEventListener("click", closeWidgetActivityModal);
  els.closeWidgetActivityFooterBtn?.addEventListener("click", closeWidgetActivityModal);
  els.widgetActivityModal?.addEventListener("click", (event) => {
    if (event.target === els.widgetActivityModal) closeWidgetActivityModal();
  });
  document.addEventListener("keydown", handleWidgetActivityKeydown);
  els.dashboardView?.addEventListener("click", handleDashboardStudioAction);
  els.expensesView?.addEventListener("click", handleDashboardStudioAction);
  document.querySelector(".widget-v2-sidebar")?.addEventListener("click", handleDashboardStudioAction);
  window.addEventListener("message", (event) => {
    if (event.source !== els.expensesFrame?.contentWindow || event.data?.type !== "expenseTracker:resize") return;
    const height = Number(event.data.height);
    if (Number.isFinite(height)) els.expensesFrame.style.height = `${Math.max(720, Math.min(6000, height))}px`;
  });
  window.addEventListener("storage", (event) => {
    if (event.key === "monthly-spend-tracker:v1" && state.currentView === "dashboard") renderExpensesDashboardWidget();
  });
  els.backFromPortfolioBtn?.addEventListener("click", () => showView("dashboard"));
  els.backFromSwipesBtn?.addEventListener("click", () => showView("dashboard"));
  els.backFromRpSpendsBtn?.addEventListener("click", () => showView("dashboard"));
  els.backFromPprBtn?.addEventListener("click", () => showView("dashboard"));
  els.backFromInterestIncomeBtn?.addEventListener("click", () => showView("dashboard"));
  els.pprValueModalCancelBtn?.addEventListener("click", closePprValueModal);
  els.pprValueModalSaveBtn?.addEventListener("click", (event) => runSaveAction("ppr-value", savePprPartnerValue, event));
  els.pprValueModalDeleteBtn?.addEventListener("click", deleteSelectedPprRedemption);
  els.pprRedemptionBatchSelect?.addEventListener("change", updatePprRedemptionModalSelection);
  [els.pprRedeemPointsInput, els.pprValueInput].forEach((input) => {
    input?.addEventListener("input", updatePprValuationPreview);
    input?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSaveAction("ppr-value", savePprPartnerValue, event);
      }
    });
  });
  els.pprValueModal?.addEventListener("click", (event) => {
    if (event.target === els.pprValueModal) {
      closePprValueModal();
    }
  });
  els.addPprManualPointsBtn?.addEventListener("click", () => openPprManualPointsModal());
  els.pprManualCancelBtn?.addEventListener("click", closePprManualPointsModal);
  els.pprManualSaveBtn?.addEventListener("click", (event) => runSaveAction("ppr-manual", savePprManualPoints, event));
  els.pprManualModal?.addEventListener("click", (event) => {
    if (event.target === els.pprManualModal) {
      closePprManualPointsModal();
    }
  });
  els.pprPartnerTransferCloseBtn?.addEventListener("click", closePprPartnerTransferModal);
  els.pprPartnerTransferCancelBtn?.addEventListener("click", closePprPartnerTransferModal);
  els.pprPartnerTransferSaveBtn?.addEventListener("click", (event) => runSaveAction("ppr-transfer", savePprPartnerTransfer, event));
  els.pprPartnerTransferDeleteBtn?.addEventListener("click", deleteEditingPprPartnerTransfer);
  els.pprPartnerTransferModal?.addEventListener("click", (event) => {
    if (event.target === els.pprPartnerTransferModal) closePprPartnerTransferModal();
  });
  els.pprPartnerTransferDestinationSelect?.addEventListener("change", handlePprTransferDestinationSelection);
  [
    els.pprPartnerTransferDestinationInput,
    els.pprPartnerTransferRatioInput,
    els.pprPartnerTransferPointsInput,
    els.pprPartnerTransferBonusInput,
    els.pprPartnerTransferValueInput,
  ].forEach((input) => {
    input?.addEventListener("input", renderPprPartnerTransferPreview);
    input?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSaveAction("ppr-transfer", savePprPartnerTransfer, event);
      }
    });
  });
  [els.pprManualPointsInput, els.pprManualValueInput, els.pprManualDateInput].forEach((input) => {
    input?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSaveAction("ppr-manual", savePprManualPoints, event);
      }
    });
  });
  els.redeemPointsCancelBtn?.addEventListener("click", () => closeRedeemPointsModal());
  els.redeemPointsConfirmBtn?.addEventListener("click", () => saveRedeemedPointsFromModal());
  els.redeemPointsInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      saveRedeemedPointsFromModal();
    }
  });
  els.redeemPointsModal?.addEventListener("click", (event) => {
    if (event.target === els.redeemPointsModal) {
      closeRedeemPointsModal();
    }
  });
  els.pprDetailsModalCloseBtn?.addEventListener("click", () => closePprDetailsModal());
  els.pprDetailsModal?.addEventListener("click", (event) => {
    if (event.target === els.pprDetailsModal) {
      closePprDetailsModal();
    }
  });
  els.pprDetailsModalBody?.addEventListener("click", handlePprDetailsAction);
  els.investmentDividendBreakdownCloseBtn?.addEventListener("click", closeInvestmentDividendBreakdown);
  els.investmentDividendBreakdownFooterCloseBtn?.addEventListener("click", closeInvestmentDividendBreakdown);
  els.investmentDividendBreakdownModal?.addEventListener("click", (event) => {
    if (event.target === els.investmentDividendBreakdownModal) closeInvestmentDividendBreakdown();
  });
  els.viewInvestmentCompaniesBtn?.addEventListener("click", openInvestmentCompaniesModal);
  els.investmentCompaniesCloseBtn?.addEventListener("click", closeInvestmentCompaniesModal);
  els.investmentCompaniesFooterCloseBtn?.addEventListener("click", closeInvestmentCompaniesModal);
  els.investmentCompaniesModal?.addEventListener("click", (event) => {
    if (event.target === els.investmentCompaniesModal) closeInvestmentCompaniesModal();
  });
  els.investmentCompaniesBody?.addEventListener("click", handleInvestmentCompanyAction);
  els.investmentDividendSearch?.addEventListener("input", (event) => {
    investmentDividendSearch = event.target.value || "";
    investmentDividendAllExpanded = false;
    renderInvestmentsWidget();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.investmentDividendBreakdownModal?.style.display === "flex") {
      closeInvestmentDividendBreakdown();
    }
  });
  els.dashboardInvestmentDividendsRow?.addEventListener("click", openInvestmentDividendBreakdown);
  els.dashboardInvestmentDividendsRow?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvestmentDividendBreakdown();
    }
  });
  els.dashboardDividendSummary?.addEventListener("click", openInvestmentDividendBreakdown);
  els.dashboardDividendSummary?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvestmentDividendBreakdown();
    }
  });
  els.investmentDividendSummary?.addEventListener("click", openInvestmentDividendBreakdown);
  els.investmentDividendSummary?.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openInvestmentDividendBreakdown();
    }
  });
  els.pprWidgetList?.addEventListener("click", handlePprWidgetAction);
  els.pprWidgetList?.addEventListener("keydown", (event) => {
    const row = event.target.closest?.(".ppr-partner-row");
    if (!row) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showPprPartnerDetails(row.dataset.partnerName || "Partner", row.dataset.pprScope || "all");
    }
  });
  els.backFromLoungeBtn?.addEventListener("click", () => showView("dashboard"));
  els.backFromIntlTravelBtn?.addEventListener("click", () => showView("dashboard"));
  els.incomeEntryForm?.addEventListener("submit", (event) => runSaveAction("income-entry", saveIncomeEntryFromForm, event));
  els.incomeEntryType?.addEventListener("change", updateIncomeEntryFields);
  els.incomeBankSelect?.addEventListener("change", updateIncomeEntryFields);
  els.incomeSpendScope?.addEventListener("change", updateIncomeEntryFields);
  els.clearIncomeEntryBtn?.addEventListener("click", resetIncomeEntryForm);
  els.incomeLedgerBlocks?.addEventListener("click", handleIncomeLedgerAction);
  els.investmentEntryForm?.addEventListener("submit", (event) => runSaveAction("investment-entry", saveInvestmentEntryFromForm, event));
  els.investmentEntryType?.addEventListener("change", updateInvestmentEntryFields);
  els.addInvestmentCompanyBtn?.addEventListener("click", (event) => runSaveAction("investment-company", addInvestmentCompany, event));
  els.clearInvestmentEntryBtn?.addEventListener("click", resetInvestmentEntryForm);
  els.investmentGoldList?.addEventListener("click", handleInvestmentAction);
  els.investmentDividendList?.addEventListener("click", handleInvestmentAction);
  els.investmentCompanyList?.addEventListener("click", handleInvestmentCompanyAction);
  els.addIntlTravelExpenseBtn?.addEventListener("click", () => openIntlTravelExpenseForm());
  els.addIntlTravelDetailExpenseBtn?.addEventListener("click", () => openIntlTravelExpenseForm(intlTravelDetailTripId));
  els.intlTravelTripNotesBtn?.addEventListener("click", openIntlTravelTripNotesForm);
  els.cancelIntlTravelTripNotesBtn?.addEventListener("click", closeIntlTravelTripNotesForm);
  els.intlTravelTripNotesForm?.addEventListener("submit", (event) => runSaveAction("travel-notes", saveIntlTravelTripNotes, event));
  els.addIntlTravelConversionBtn?.addEventListener("click", () => openIntlTravelConversionForm());
  els.cancelIntlTravelConversionBtn?.addEventListener("click", closeIntlTravelConversionForm);
  els.intlTravelConversionForm?.addEventListener("submit", (event) => runSaveAction("travel-conversion", saveIntlTravelConversionFromForm, event));
  els.intlTravelCurrencySummary?.addEventListener("click", handleIntlTravelConversionAction);
  els.intlTravelPaymentSourceCardSelect?.addEventListener("change", () => {
    const card = state.cards.find((item) => item.id === els.intlTravelPaymentSourceCardSelect.value);
    if (card && els.intlTravelPaymentSource) {
      els.intlTravelPaymentSource.value = formatCardName(card);
    }
  });
  els.intlTravelPaymentSource?.addEventListener("input", () => {
    syncIntlTravelPaymentSourceCardSelect(els.intlTravelPaymentSource.value);
  });
  els.intlTravelPhase?.addEventListener("change", updateIntlTravelRefundMethodVisibility);
  els.intlTravelTypeFilter?.addEventListener("change", () => {
    handleIntlTravelDetailFilterChange();
  });
  els.intlTravelCategoryFilter?.addEventListener("change", handleIntlTravelDetailFilterChange);
  els.intlTravelPaymentFilter?.addEventListener("change", handleIntlTravelDetailFilterChange);
  els.cancelIntlTravelExpenseBtn?.addEventListener("click", closeIntlTravelExpenseForm);
  els.clearIntlTravelExpenseBtn?.addEventListener("click", resetIntlTravelExpenseForm);
  els.intlTravelExpenseForm?.addEventListener("submit", (event) => runSaveAction("travel-expense", saveIntlTravelExpenseFromForm, event));
  els.backToIntlTravelHomeBtn?.addEventListener("click", showIntlTravelHome);
  els.intlTravelTripCards?.addEventListener("click", handleIntlTravelTripAction);
  els.intlTravelTripCards?.addEventListener("keydown", handleIntlTravelTripKeydown);
  els.intlTravelExpenseTable?.addEventListener("click", handleIntlTravelExpenseAction);
  els.intlTravelExpenseTable?.addEventListener("dragstart", handleIntlTravelExpenseDragStart);
  els.intlTravelExpenseTable?.addEventListener("dragover", handleIntlTravelExpenseDragOver);
  els.intlTravelExpenseTable?.addEventListener("drop", handleIntlTravelExpenseDrop);
  els.intlTravelExpenseTable?.addEventListener("dragend", handleIntlTravelExpenseDragEnd);
  els.swipeCategorySelect?.addEventListener("change", refreshSwipeSpentForRequirement);
  els.swipeFyFilter?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeCategoryFilter?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeTypeFilter?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeFromDate?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeToDate?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeCardFilter?.addEventListener("change", () => { swipesAllExpanded = false; renderSwipes(); });
  els.swipeSearchInput?.addEventListener("input", () => {
    state.swipeSearch = els.swipeSearchInput.value.trim().toLowerCase();
    swipesAllExpanded = false;
    renderSwipes();
  });
  els.rpSpendSearchInput?.addEventListener("input", () => {
    state.rpSpendSearch = els.rpSpendSearchInput.value.trim().toLowerCase();
    rpSpendsAllExpanded = false;
    renderRpSpends();
  });
  els.rpSpendUnredeemedOnly?.addEventListener("change", handleRpSpendUnredeemedFilterChange);
  els.rpSpendUnredeemedOnly?.addEventListener("input", handleRpSpendUnredeemedFilterChange);
  els.addSwipeBtn?.addEventListener("click", (event) => runSaveAction("swipe", addSwipeFromForm, event));
  els.exportBtn?.addEventListener("click", exportPortfolio);
  els.importBtn?.addEventListener("click", () => els.importFile?.click());
  els.importFile?.addEventListener("change", importPortfolio);
  els.clearSwipeBtn?.addEventListener("click", resetSwipeForm);
  els.swipesTable?.addEventListener("click", handleSwipeAction);
  [els.rpPointsValue, els.rpRedemptionCharges, els.rpCardPaid, els.rpVoucherPaid].forEach((input) => {
    input?.addEventListener("input", updateRpPaidValue);
  });
  els.rpPoints?.addEventListener("input", populatePartnerProgramReceivedPoints);
  els.rpUseWelcomePoints?.addEventListener("change", handleRpWelcomeChoiceChange);
  [els.rpWelcomePointsToRedeem, els.rpEarnedPointsToRedeem].forEach((input) => {
    input?.addEventListener("input", syncRpPointAllocationTotal);
  });
  els.rpUnredeemedPoints?.addEventListener("change", () => {
    updateRpPointAllocationPanel({ resetValues: true });
  });
  els.rpCardSelect?.addEventListener("change", handleRpCardSelectChange);
  els.rpPartnerTransferBtn?.addEventListener("click", async () => {
    const result = await showPartnerProgramTransferPrompt({
      partnerName: els.rpPurchasedFrom?.value.trim() || "",
      ratio: els.rpPartnerTransferRatio?.value || "",
      originatingCardId: els.rpOriginatingCardId?.value || "",
      welcomeRedeemedPoints: els.rpWelcomePointsToRedeem?.value || 0,
      nonEarnedPointSourceId: els.rpUseWelcomePoints?.value || "",
      nonEarnedRedeemedPoints: els.rpWelcomePointsToRedeem?.value || 0,
      earnedRedeemedPoints: els.rpEarnedPointsToRedeem?.value || 0,
    });

    if (!result) return;

    if (els.rpCardSelect) {
      els.rpCardSelect.value = partnerProgramPlatformValue;
    }
    if (els.rpPurchasedFrom) {
      els.rpPurchasedFrom.value = result.partnerName;
      els.rpPurchasedFrom.dataset.partnerProgramAuto = "true";
    }
    if (els.rpPartnerTransferRatio) {
      els.rpPartnerTransferRatio.value = result.ratio || "";
    }
    if (els.rpOriginatingCardId) {
      els.rpOriginatingCardId.value = result.originatingCardId || "";
    }
    setRpPointAllocationValues({
      cardId: result.originatingCardId,
      nonEarnedPointSourceId: result.nonEarnedPointSourceId,
      nonEarnedPoints: result.nonEarnedRedeemedPoints,
      welcomePoints: result.welcomeRedeemedPoints,
      milestonePoints: result.milestoneRedeemedPoints,
      otherPoints: result.otherRedeemedPoints,
      earnedPoints: result.earnedRedeemedPoints,
    });
    populatePartnerProgramReceivedPoints();
    updateRpPointsReceivedFieldState();
    updatePartnerTransferDetailsButton();
    refreshAllFieldStates();
  });
  els.saveRpSpendBtn?.addEventListener("click", (event) => runSaveAction("rp-spend", saveRpSpendFromForm, event));
  els.clearRpSpendBtn?.addEventListener("click", () => {
    resetRpSpendForm();
    document.body.classList.remove("rp-entry-open");
  });
  document.getElementById("toggleRpEntryBtn")?.addEventListener("click", () => {
    rpSpendEntryMode = "redemption";
    document.body.classList.toggle("rp-entry-open");
    if (document.body.classList.contains("rp-entry-open")) {
      requestAnimationFrame(() => els.rpCardSelect?.focus());
    }
  });
  els.buyRpPointsBtn?.addEventListener("click", () => {
    openPurchasedPointsModal();
  });
  els.closePurchasedPointsModal?.addEventListener("click", closePurchasedPointsModal);
  els.cancelPurchasedPoints?.addEventListener("click", closePurchasedPointsModal);
  els.purchasedPointsModal?.addEventListener("click", (event) => {
    if (event.target === els.purchasedPointsModal) closePurchasedPointsModal();
  });
  els.savePurchasedPoints?.addEventListener("click", savePurchasedPointsFromModal);
  els.rpConfirmOkBtn?.addEventListener("click", () => handleRpSpendConfirm(true));
  els.rpConfirmCancelBtn?.addEventListener("click", () => handleRpSpendConfirm(false));
  els.rpSpendsTable?.addEventListener("click", handleRpSpendAction);
  updateRpPointsReceivedFieldState();
  updateRpPointAllocationPanel();
  els.loungeMembers?.addEventListener("input", updateLoungeCalculatedValue);
  els.loungeVisitValue?.addEventListener("input", updateLoungeCalculatedValue);
  els.saveLoungeVisitBtn?.addEventListener("click", (event) => runSaveAction("lounge-visit", saveLoungeVisitFromForm, event));
  els.clearLoungeVisitBtn?.addEventListener("click", resetLoungeVisitForm);
  els.loungeTable?.addEventListener("click", handleLoungeAction);
  document.getElementById("toggleLoungeEntryBtn")?.addEventListener("click", () => {
    document.body.classList.toggle("lounge-entry-open");
    if (document.body.classList.contains("lounge-entry-open")) {
      requestAnimationFrame(() => els.loungeCardSelect?.focus());
    }
  });
  els.loungeBenefitNotesForm?.addEventListener("submit", (event) => runSaveAction("lounge-notes", saveLoungeBenefitNotes, event));
  els.closeLoungeBenefitNotesBtn?.addEventListener("click", closeLoungeBenefitNotesModal);
  els.cancelLoungeBenefitNotesBtn?.addEventListener("click", closeLoungeBenefitNotesModal);
  els.loungeBenefitNotesModal?.addEventListener("click", (event) => {
    if (event.target === els.loungeBenefitNotesModal) closeLoungeBenefitNotesModal();
  });
  els.saveLoungeBenefitBtn?.addEventListener("click", (event) => runSaveAction("lounge-benefit", saveLoungeBenefitFromForm, event));
  els.clearLoungeBenefitBtn?.addEventListener("click", resetLoungeBenefitForm);
  els.loungeCardFilter?.addEventListener("change", () => { loungeAllExpanded = false; renderLoungeVisits(); });
  els.loungeTypeFilter?.addEventListener("change", () => { loungeAllExpanded = false; renderLoungeVisits(); });
  els.loungeSortBy?.addEventListener("change", () => { loungeAllExpanded = false; renderLoungeVisits(); });
  els.addLoungeLimitBtn?.addEventListener("click", () => openLoungeLimitForm());
  els.viewLoungeLimitsBtn?.addEventListener("click", openLoungeLimitsPopup);
  els.closeLoungeLimitEntryBtn?.addEventListener("click", closeLoungeLimitEntryModal);
  els.closeLoungeLimitsBtn?.addEventListener("click", closeLoungeLimitsPopup);
  els.loungeLimitEntryModal?.addEventListener("click", (event) => {
    if (event.target === els.loungeLimitEntryModal) closeLoungeLimitEntryModal();
  });
  els.loungeLimitsModal?.addEventListener("click", (event) => {
    if (event.target === els.loungeLimitsModal) closeLoungeLimitsPopup();
  });
  els.loungeLimitForm?.addEventListener("submit", (event) => runSaveAction("lounge-limit", saveLoungeLimitFromForm, event));
  els.loungeLimitCardSelect?.addEventListener("change", handleLoungeLimitCardChange);
  els.clearLoungeLimitBtn?.addEventListener("click", () => resetLoungeLimitForm(true));
  els.loungeLimitsTable?.addEventListener("click", handleLoungeLimitTableAction);
  els.scrollTopBtn?.addEventListener("click", scrollToPageTop);
  window.addEventListener("scroll", updateScrollTopButton, { passive: true });
}

async function deleteStatementRecords(recordIds) {
  const ids = [...new Set((recordIds || []).filter(Boolean))];
  if (!ids.length) return;
  const message = ids.length === 1
    ? "Delete this statement record? Any points contributed by this statement will also be restored."
    : "Delete all statements for this card? Any points contributed by these statements will also be restored.";
  if (!window.confirm(message)) return;
  ids.forEach((id) => {
    const contribution = getStatementContribution(id);
    if (contribution) removeStatementContribution(id, contribution.cardId, contribution.points);
  });
  state.statementRecords = (state.statementRecords || []).filter((record) => !ids.includes(record.id));
  state.statementImports = (state.statementImports || []).filter((id) => !ids.includes(id));
  if (statementExpandedCard && !(state.statementRecords || []).some((record) => record.cardName === statementExpandedCard)) statementExpandedCard = "";
  await saveState();
  renderStatementsWidget();
  renderSummary();
  showToast(`${ids.length} statement${ids.length === 1 ? "" : "s"} deleted.`);
}

function normalizeIncomeBankKey(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase("en-IN");
}

function normalizeIncomeBanks(rawBanks, ledger = []) {
  const names = [
    ...(Array.isArray(rawBanks) ? rawBanks : []),
    ...(Array.isArray(ledger) ? ledger : [])
      .filter((entry) => entry?.kind === "interest" || (entry?.kind === "spend" && entry?.scope === "bank"))
      .map((entry) => entry.bankName),
  ];
  const unique = new Map();
  names.forEach((name) => {
    const displayName = String(name || "").trim().replace(/\s+/g, " ");
    const key = normalizeIncomeBankKey(displayName);
    if (key && !unique.has(key)) unique.set(key, displayName);
  });
  return [...unique.values()].sort((a, b) => a.localeCompare(b, "en-IN"));
}

function normalizeIncomeLedgerEntry(entry = {}) {
  const kind = ["interest", "misc", "spend"].includes(entry.kind) ? entry.kind : "";
  const amount = Math.abs(toNumber(entry.amount));
  if (!kind || amount <= 0) return null;

  const year = kind === "interest" ? Math.round(toNumber(entry.year)) : 0;
  const quarter = kind === "interest" && ["Q1", "Q2", "Q3", "Q4"].includes(entry.quarter)
    ? entry.quarter
    : "";
  const frequency = kind === "interest" && ["monthly", "quarterly"].includes(entry.frequency)
    ? entry.frequency
    : kind === "interest" ? "quarterly" : "";

  return {
    id: String(entry.id || createId()),
    kind,
    bankName: String(entry.bankName || "").trim().replace(/\s+/g, " "),
    source: String(entry.source || "").trim(),
    scope: kind === "spend" && entry.scope === "bank" ? "bank" : "overall",
    frequency,
    year,
    quarter,
    amount,
    description: String(entry.description || "").trim(),
    notes: String(entry.notes || "").trim(),
    imported: Boolean(entry.imported),
    createdAt: entry.createdAt || new Date().toISOString(),
    updatedAt: entry.updatedAt || entry.createdAt || new Date().toISOString(),
  };
}

function normalizeInvestmentCompanyKey(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase("en-IN");
}

function getDividendTotalsByCompany(entries = state.investments || []) {
  const totals = new Map();
  entries.filter((entry) => entry.kind === "dividend").forEach((entry) => {
    const companyName = String(entry.companyName || "").trim().replace(/\s+/g, " ");
    const key = normalizeInvestmentCompanyKey(companyName);
    if (!key) return;
    const company = totals.get(key) || { companyName, amount: 0 };
    company.amount += toNumber(entry.amount);
    totals.set(key, company);
  });
  return [...totals.values()].sort((a, b) => b.amount - a.amount || a.companyName.localeCompare(b.companyName, "en-IN"));
}

function openInvestmentDividendBreakdown() {
  if (!els.investmentDividendBreakdownModal || !els.investmentDividendBreakdownBody) return;
  const companies = getDividendTotalsByCompany();
  const total = companies.reduce((sum, company) => sum + company.amount, 0);
  if (els.investmentDividendBreakdownSubtitle) {
    els.investmentDividendBreakdownSubtitle.textContent = companies.length
      ? `${companies.length} ${companies.length === 1 ? "company" : "companies"} · Dividend value: ${formatMoney(total)}` : "No dividend records yet.";
  }
  els.investmentDividendBreakdownBody.innerHTML = companies.length
    ? companies.map((company) => `<div class="dividend-breakdown-row" role="listitem"><span>${escapeHtml(company.companyName)}</span><strong>${escapeHtml(formatMoney(company.amount))}</strong></div>`).join("")
    : `<p class="dividend-breakdown-empty">No dividends have been recorded.</p>`;
  els.investmentDividendBreakdownModal.style.display = "flex";
  els.investmentDividendBreakdownCloseBtn?.focus();
}

function closeInvestmentDividendBreakdown() {
  if (els.investmentDividendBreakdownModal) els.investmentDividendBreakdownModal.style.display = "none";
}

function normalizeInvestmentCompanies(rawCompanies, entries = []) {
  const unique = new Map();
  [...(Array.isArray(rawCompanies) ? rawCompanies : []), ...entries.map((entry) => entry.companyName)]
    .forEach((name) => {
      const display = String(name || "").trim().replace(/\s+/g, " ");
      const key = normalizeInvestmentCompanyKey(display);
      if (key && !unique.has(key)) unique.set(key, display);
    });
  return [...unique.values()].sort((a, b) => a.localeCompare(b, "en-IN"));
}

function getInvestmentRecordDate(entry = {}) {
  const explicitDate = String(entry.purchaseDate || entry.creditDate || entry.date || "").trim();
  return explicitDate;
}

function normalizeInvestmentEntry(entry = {}) {
  const kind = entry.kind === "dividend" ? "dividend" : entry.kind === "gold" ? "gold" : "";
  if (!kind) return null;
  const companyName = String(entry.companyName || "").trim().replace(/\s+/g, " ");
  if (kind === "dividend" && !companyName) return null;
  const purchaseDate = String(entry.purchaseDate || entry.date || "").trim();
  const creditDate = String(entry.creditDate || entry.date || "").trim();
  return {
    id: String(entry.id || createId()),
    kind,
    goldType: ["Jewel", "Jewellery"].includes(entry.goldType) ? "Jewellery" : "Coin",
    quantity: toNumber(entry.quantity),
    pricePerGram: toNumber(entry.pricePerGram),
    purity: ["18K", "22K", "24K"].includes(entry.purity) ? entry.purity : "",
    cost: toNumber(entry.cost),
    vendor: String(entry.vendor || "").trim(),
    companyName,
    amount: toNumber(entry.amount),
    purchaseDate: kind === "gold" ? purchaseDate : "",
    creditDate: kind === "dividend" ? creditDate : "",
    notes: String(entry.notes || "").trim(),
    createdAt: entry.createdAt || new Date().toISOString(),
    updatedAt: entry.updatedAt || entry.createdAt || new Date().toISOString(),
  };
}

function recordInvestmentActivity(action, message) {
  state.activityLog.unshift(normalizeActivityEntry({
    id: createId(), widget: "investments", action, message, createdAt: new Date().toISOString(),
  }));
  state.activityLog = state.activityLog.filter(Boolean).slice(0, 500);
}

async function loadState() {
  try {
    const { getDoc } = window.firebaseFns;
    const portfolioRef = getPortfolioDocumentRef();
    const snap = await getDoc(portfolioRef);

    if (snap.exists()) {
      const data = snap.data();

      state.currency = data.currency || "INR";
      state.cards = (data.cards || []).map(normalizeCard);
      state.swipes = (data.swipes || []).map(normalizeSwipe);
      state.rpSpends = (data.rpSpends || []).map(normalizeRpSpend);
      state.pprManualPoints = (data.pprManualPoints || data.manualPprPoints || []).map(normalizePprManualPoint);
      state.pprPartnerTransfers = (data.pprPartnerTransfers || []).map(normalizePprPartnerTransfer);
      state.loungeVisits = (data.loungeVisits || []).map(normalizeLoungeVisit);
      state.loungeCardLimits = (data.loungeCardLimits || data.loungeLimits || []).map(normalizeLoungeCardLimit);
      state.intlTravelTrips = (data.intlTravelTrips || data.intlTrips || []).map(normalizeIntlTravelTrip);
      state.interestLedger = (data.interestLedger || data.incomeLedger || []).map(normalizeIncomeLedgerEntry).filter(Boolean);
      state.incomeBanks = normalizeIncomeBanks(data.incomeBanks, state.interestLedger);
      state.investments = (data.investments || []).map(normalizeInvestmentEntry).filter(Boolean);
      state.investmentCompanies = normalizeInvestmentCompanies(data.investmentCompanies, state.investments);
      state.goldMarketRates = {
        location: "Chennai",
        rates: data.goldMarketRates?.rates || {},
        previousDayRates: data.goldMarketRates?.previousDayRates || data.goldMarketRates?.previousRates || {},
        rateDate: String(data.goldMarketRates?.rateDate || ""),
        updatedAt: String(data.goldMarketRates?.updatedAt || ""),
        error: String(data.goldMarketRates?.error || ""),
      };
      state.statementImports = Array.isArray(data.statementImports)
        ? data.statementImports.map((id) => String(id || "").trim()).filter(Boolean)
        : [];
    state.statementContributions = Array.isArray(data.statementContributions)
      ? data.statementContributions.filter((entry) => entry && entry.statementImportId && entry.cardId)
      : [];
    state.statementRecords = Array.isArray(data.statementRecords) ? data.statementRecords : [];
    const seededStatementRecords = false;
      state.activityLog = (data.activityLog || []).map(normalizeActivityEntry).filter(Boolean);
      state.aiTrainer = normalizeAiTrainer(data.aiTrainer);
      const migratedStatementSources = migrateStatementSourcesToNormalBalances();
      // Keep the exact cloud version as the merge baseline before any local
      // migrations add or repair data.
      markPortfolioFieldsSynced(createPersistentStateSnapshot());
      const migratedLegacyRp = migrateLegacyPointsRedeemedBenefitsToRpSpends();
      const removedDuplicateLegacyRp = removeDuplicateLegacyRpSpends();
      const migratedWelcomePoints = ensureWelcomeBenefitPointFields();
      syncLoungeBenefitsFromVisits();
      if (!state.activityLog.length) {
        state.activityLog = buildInitialActivityLog();
      }
      activitySnapshot = createActivitySnapshot();
      if (migratedLegacyRp || removedDuplicateLegacyRp || migratedWelcomePoints || migratedStatementSources || seededStatementRecords) {
        await saveState({ skipActivity: true });
      }

      console.log("✅ Data loaded from Firebase", state.cards);
    } else {
      console.log("⚠️ No data found in Firebase");
      activitySnapshot = createActivitySnapshot();
      await saveState({ skipActivity: true });
    }
  } catch (e) {
    console.error("❌ Load failed", e);
    throw e;
  }
}

async function saveState(options = {}) {
  pendingPortfolioSaves += 1;
  clearTimeout(portfolioSaveStatusTimer);
  updatePortfolioSaveStatus("Saving...", "saving");

  const saveOperation = portfolioSaveQueue.catch(() => {}).then(async () => {
    await waitForFirebaseReady();
    const { setDoc } = window.firebaseFns;
    const nextActivitySnapshot = createActivitySnapshot();

    if (!activitySnapshot) {
      activitySnapshot = nextActivitySnapshot;
    } else if (!options.skipActivity) {
      const changes = collectWidgetActivityChanges(activitySnapshot, nextActivitySnapshot);
      if (changes.length) {
        state.activityLog = [...changes, ...state.activityLog]
          .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
          .slice(0, 500);
      }
    }

    const stateSnapshot = createPersistentStateSnapshot();
    const changedFields = getChangedPortfolioFields(stateSnapshot);
    if (changedFields.length) {
      const payload = Object.fromEntries(changedFields.map((field) => [field, stateSnapshot[field]]));
      await setDoc(getPortfolioDocumentRef(), {
        ...payload,
        ownerId: window.firebaseAuthUser.uid,
      }, { merge: true });
      markPortfolioFieldsSynced(stateSnapshot, changedFields);
    }

    activitySnapshot = nextActivitySnapshot;
  });

  portfolioSaveQueue = saveOperation;

  try {
    await saveOperation;
    if (pendingPortfolioSaves === 1) updatePortfolioSaveStatus("Saved", "saved");
  } catch (error) {
    updatePortfolioSaveStatus("Save failed", "error");
    throw error;
  } finally {
    pendingPortfolioSaves = Math.max(0, pendingPortfolioSaves - 1);
    if (pendingPortfolioSaves > 0) {
      updatePortfolioSaveStatus("Saving...", "saving");
    } else {
      applyDeferredRealtimeUpdate();
      portfolioSaveStatusTimer = window.setTimeout(() => {
        if (els.saveStatus?.dataset.saveState === "saved") {
          updatePortfolioSaveStatus("", "");
        }
      }, 4000);
    }
  }
}

function updatePortfolioSaveStatus(message, status) {
  if (!els.saveStatus) return;
  els.saveStatus.textContent = message;
  if (status) els.saveStatus.dataset.saveState = status;
  else delete els.saveStatus.dataset.saveState;
}

const widgetActivityMeta = {
  portfolio: { title: "Card Portfolio", empty: "No card updates recorded yet." },
  swipes: { title: "Swipes", empty: "No swipe updates recorded yet." },
  rpSpends: { title: "Redemption", empty: "No redemption updates recorded yet." },
  ppr: { title: "Partner Programs", empty: "No partner-program updates recorded yet." },
  lounge: { title: "Lounge Benefits", empty: "No lounge updates recorded yet." },
  intlTravel: { title: "Travel Expenses", empty: "No travel updates recorded yet." },
  statements: { title: "Statements", empty: "No statement updates recorded yet." },
  interestIncome: { title: "Interest & Income", empty: "No income-ledger updates recorded yet." },
  investments: { title: "Investments", empty: "No investment updates recorded yet." },
};

function normalizeActivityEntry(entry = {}) {
  const widget = String(entry.widget || "").trim();
  const message = String(entry.message || "").trim();
  if (!widgetActivityMeta[widget] || !message) return null;

  return {
    id: entry.id || createId(),
    widget,
    action: ["added", "updated", "deleted"].includes(entry.action) ? entry.action : "updated",
    message,
    createdAt: entry.createdAt || new Date().toISOString(),
  };
}

function createActivitySnapshot() {
  return JSON.parse(JSON.stringify({
    cards: state.cards,
    swipes: state.swipes,
    rpSpends: state.rpSpends,
    pprManualPoints: state.pprManualPoints,
    pprPartnerTransfers: state.pprPartnerTransfers,
    loungeVisits: state.loungeVisits,
    loungeCardLimits: state.loungeCardLimits,
    intlTravelTrips: state.intlTravelTrips,
    interestLedger: state.interestLedger,
    incomeBanks: state.incomeBanks,
  }));
}

function createActivityEntry(widget, action, message, createdAt = new Date().toISOString()) {
  return normalizeActivityEntry({ id: createId(), widget, action, message, createdAt });
}

function getActivityCardName(cardId, snapshot) {
  const card = (snapshot?.cards || []).find((item) => item.id === cardId);
  if (!card) return "the selected card";
  return [card.issuer, card.name].filter(Boolean).join(" | ") || "the selected card";
}

function compareActivityRecords(beforeRecords, afterRecords, callback, comparable = (value) => value) {
  const beforeMap = new Map((beforeRecords || []).map((item) => [item.id, item]));
  const afterMap = new Map((afterRecords || []).map((item) => [item.id, item]));
  const ids = new Set([...beforeMap.keys(), ...afterMap.keys()]);

  ids.forEach((id) => {
    const before = beforeMap.get(id);
    const after = afterMap.get(id);
    if (!before && after) callback("added", null, after);
    else if (before && !after) callback("deleted", before, null);
    else if (JSON.stringify(comparable(before)) !== JSON.stringify(comparable(after))) {
      callback("updated", before, after);
    }
  });
}

function getActivityActionVerb(action) {
  if (action === "added") return "Added";
  if (action === "deleted") return "Deleted";
  return "Updated";
}

function activityComparableCard(card = {}) {
  return {
    ...card,
    benefits: (card.benefits || []).filter((benefit) => (
      !String(benefit?.id || "").startsWith(rpRedeemedBenefitPrefix)
      && !String(benefit?.id || "").startsWith("lounge-")
    )),
  };
}

function getActivityCardNormalUnredeemedPoints(snapshot, cardId) {
  const card = (snapshot?.cards || []).find((item) => item.id === cardId);
  if (!card) return 0;

  const redemptions = (snapshot?.rpSpends || [])
    .filter((spend) => !isUnredeemedPointsRecord(spend))
    .filter((spend) => getRpSpendRedeemedSourceCardId(spend) === cardId)
    .filter((spend) => getRpSpendRedemptionAmount(spend) > 0)
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
  const sourceRecords = (snapshot?.rpSpends || []).filter((spend) => (
    isUnredeemedPointsRecord(spend) && getRpSpendRedeemedSourceCardId(spend) === cardId
  ));
  const milestonePoints = (card.benefits || []).reduce((sum, benefit) => (
    benefit?.type === "Milestone Points" && isPointBenefit(benefit) && !isRpRedeemedAutoBenefit(benefit)
      ? sum + getMilestoneBenefitPoints(benefit)
      : sum
  ), 0);
  const manualSources = (card.benefits || []).filter((benefit) => (
    benefit?.type === "Unredeemed Points"
    && isPointBenefit(benefit)
    && !isRpRedeemedAutoBenefit(benefit)
  ));
  const normalPoints = milestonePoints + (sourceRecords.length
    ? sourceRecords.reduce((sum, spend) => sum + toNumber(spend.points), 0)
    : manualSources.reduce((sum, benefit) => {
        const originalPoints = toNumber(benefit.originalPoints);
        if (originalPoints > 0) return sum + originalPoints;
        const historicalRedemptions = redemptions.reduce(
          (total, spend) => total + getRpSpendEarnedPointDebitForBaseline(spend),
          0
        );
        return sum + toNumber(benefit.amount) + historicalRedemptions;
      }, 0));
  const welcomeSources = (card.benefits || [])
    .filter((benefit) => benefit?.type === welcomeBenefitPointsType)
    .sort((a, b) => new Date(a.addedAt || 0) - new Date(b.addedAt || 0));
  const welcomeRedeemedBySource = new Map();
  let normalRedeemedPoints = 0;

  redemptions.forEach((spend) => {
    const redemptionPoints = getRpSpendRedemptionAmount(spend);
    const explicitAllocation = getExplicitRpPointAllocation(spend, redemptionPoints);
    let remainingWelcome = explicitAllocation ? explicitAllocation.welcomePoints : redemptionPoints;
    const redemptionAt = new Date(getRpSpendRedemptionTimestamp(spend) || 0).getTime();
    welcomeSources.forEach((benefit) => {
      if (remainingWelcome <= 0) return;
      const addedAt = benefit.addedAt ? new Date(benefit.addedAt).getTime() : 0;
      if (addedAt > 0 && redemptionAt < addedAt) return;
      const redeemed = welcomeRedeemedBySource.get(benefit.id) || 0;
      const available = Math.max(0, getWelcomeBenefitPoints(benefit) - redeemed);
      const used = Math.min(remainingWelcome, available);
      if (used <= 0) return;
      welcomeRedeemedBySource.set(benefit.id, redeemed + used);
      remainingWelcome -= used;
    });
    const normalRequested = explicitAllocation
      ? explicitAllocation.earnedPoints
      : remainingWelcome;
    const normalUsed = Math.min(normalRequested, Math.max(0, normalPoints - normalRedeemedPoints));
    normalRedeemedPoints += normalUsed;
  });

  return Math.max(0, normalPoints - normalRedeemedPoints);
}

function getActivityRpSpendDescription(action, before, after, snapshot, previousSnapshot = null) {
  const spend = after || before || {};
  const verb = getActivityActionVerb(action);
  const sourceCardId = spend.originatingCardId || spend.neucoinsSourceCardId || spend.cardId;
  const cardName = getActivityCardName(sourceCardId, snapshot);
  const points = isUnredeemedPointsRecord(spend)
    ? toNumber(spend.points)
    : toNumber(spend.redeemedPoints) || toNumber(spend.points);

  if (isUnredeemedPointsRecord(spend)) {
    const oldValue = previousSnapshot
      ? getActivityCardNormalUnredeemedPoints(previousSnapshot, sourceCardId)
      : 0;
    const newValue = after
      ? getActivityCardNormalUnredeemedPoints(snapshot, sourceCardId)
      : 0;
    return `${verb} unredeemed points for ${cardName}: ${formatPoints(oldValue)} → ${formatPoints(newValue)}.`;
  }

  if (isPartnerProgramRpSpend(spend)) {
    const partnerName = String(spend.partnerName || spend.purchasedFrom || "partner program").trim() || "partner program";
    return `${verb} ${formatPoints(points)} transferred from ${cardName} to ${partnerName}.`;
  }

  const purpose = String(spend.productName || spend.purchasedFrom || "reward redemption").trim();
  return `${verb} ${formatPoints(points)} redemption from ${cardName} for ${purpose}.`;
}

function getActivityPartnerUnredeemedPoints(snapshot, partnerName) {
  const normalizedPartner = normalizePprPartnerName(partnerName);
  if (!normalizedPartner) return 0;

  const cardContributions = (snapshot?.rpSpends || []).reduce((sum, spend) => {
    if (!isPartnerProgramRpSpend(spend)) return sum;
    const spendPartner = String(spend.partnerName || spend.purchasedFrom || "Partner").trim() || "Partner";
    if (normalizePprPartnerName(spendPartner) !== normalizedPartner) return sum;

    const sourcePoints = Math.max(0, getPartnerProgramPoints(spend));
    const explicitlyRedeemed = Math.max(0, toNumber(spend.partnerRedeemedPoints));
    // Monetary value belongs to the exact PPR redemption allocation. It must
    // never imply that the entire source transfer was redeemed: a 500-point
    // redemption from a 4,816-point transfer leaves the other 4,316 points
    // unredeemed.
    const hasExplicitRedemptionLedger = Object.prototype.hasOwnProperty.call(spend, "partnerRedeemedPoints");
    const redeemedPoints = hasExplicitRedemptionLedger
      ? Math.min(sourcePoints, explicitlyRedeemed)
      : toNumber(spend.pointsValue) > 0
        ? sourcePoints
        : 0;
    return sum + Math.max(0, sourcePoints - redeemedPoints);
  }, 0);

  const manualContributions = (snapshot?.pprManualPoints || []).reduce((sum, entry) => {
    if (normalizePprPartnerName(entry.partnerName) !== normalizedPartner) return sum;
    const points = Math.max(0, toNumber(entry.points));
    const redeemedPoints = Math.min(points, Math.max(0, toNumber(entry.redeemedPoints)));
    return sum + Math.max(0, points - redeemedPoints);
  }, 0);

  return cardContributions + manualContributions;
}

function getActivityPartnerBalanceMessage(action, partnerName, before, after) {
  const oldValue = getActivityPartnerUnredeemedPoints(before, partnerName);
  const newValue = getActivityPartnerUnredeemedPoints(after, partnerName);
  const verb = action === "added"
    ? "Added points to"
    : action === "deleted"
      ? "Deleted points from"
      : "Updated";
  return `${verb} ${partnerName}: ${formatPoints(oldValue)} → ${formatPoints(newValue)}.`;
}

function collectWidgetActivityChanges(before, after) {
  const activities = [];
  const seen = new Set();
  const push = (widget, action, message) => {
    const key = `${widget}|${action}|${message}`;
    if (seen.has(key)) return;
    seen.add(key);
    const entry = createActivityEntry(widget, action, message);
    if (entry) activities.push(entry);
  };

  compareActivityRecords(before.cards, after.cards, (action, previous, current) => {
    const card = current || previous || {};
    const name = [card.issuer, card.name].filter(Boolean).join(" | ") || "card";
    let message = `${getActivityActionVerb(action)} card ${name}.`;
    if (action === "updated" && previous?.isGreyedOut !== current?.isGreyedOut) {
      message = `${current?.isGreyedOut ? "Muted" : "Restored"} card ${name}.`;
    } else if (action === "updated" && JSON.stringify(previous?.benefits || []) !== JSON.stringify(current?.benefits || [])) {
      message = `Updated benefits and points for ${name}.`;
    }
    push("portfolio", action, message);
  }, activityComparableCard);

  compareActivityRecords(before.swipes, after.swipes, (action, previous, current) => {
    const swipe = current || previous || {};
    const cardName = getActivityCardName(swipe.cardId, after);
    push("swipes", action, `${getActivityActionVerb(action)} ${formatMoney(swipe.amount)} ${swipe.category || "card"} swipe on ${cardName}.`);
  });

  compareActivityRecords(before.rpSpends, after.rpSpends, (action, previous, current) => {
    const spend = current || previous || {};
    const description = getActivityRpSpendDescription(action, previous, current, after, before);
    // Hotel/airline transfers belong to Partner Program Rewards. Keep their
    // source rows in rpSpends for allocation and restoration, but do not
    // surface them in the Reward Points widget activity.
    if (shouldDisplayRpSpendInRewardPoints(spend)) {
      push("rpSpends", action, description);
    }

    const sourceCardId = spend.originatingCardId || spend.neucoinsSourceCardId || spend.cardId;
    if (sourceCardId && state.cards.some((card) => card.id === sourceCardId)) {
      push("portfolio", action, description);
    }

    if (isPartnerProgramRpSpend(spend)) {
      const partnerName = String(spend.partnerName || spend.purchasedFrom || "partner program").trim() || "partner program";
      push("ppr", action, getActivityPartnerBalanceMessage(action, partnerName, before, after));
    }
  });

  compareActivityRecords(before.pprManualPoints, after.pprManualPoints, (action, previous, current) => {
    const entry = current || previous || {};
    const partnerName = entry.partnerName || "partner program";
    const oldValue = getActivityPartnerUnredeemedPoints(before, partnerName);
    const newValue = getActivityPartnerUnredeemedPoints(after, partnerName);
    const message = oldValue !== newValue
      ? getActivityPartnerBalanceMessage(action, partnerName, before, after)
      : `${getActivityActionVerb(action)} manual partner-point details for ${partnerName}.`;
    push("ppr", action, message);
  });

  compareActivityRecords(before.pprPartnerTransfers, after.pprPartnerTransfers, (action, previous, current) => {
    const transfer = current || previous || {};
    const verb = getActivityActionVerb(action);
    const bonusCopy = toNumber(transfer.bonusPoints) > 0
      ? ` including ${formatPoints(transfer.bonusPoints)} bonus`
      : "";
    push(
      "ppr",
      action,
      `${verb} partner transfer ${transfer.sourcePartnerName || "Partner A"} → ${transfer.destinationPartnerName || "Partner B"}: ${formatPoints(transfer.sourcePoints)} → ${formatPoints(transfer.destinationPoints)}${bonusCopy}.`
    );
  });

  compareActivityRecords(before.loungeVisits, after.loungeVisits, (action, previous, current) => {
    const visit = current || previous || {};
    const cardName = getActivityCardName(visit.cardId, after);
    const location = visit.airport || visit.location || visit.type || "lounge benefit";
    push("lounge", action, `${getActivityActionVerb(action)} ${location} visit for ${cardName}.`);
  });

  compareActivityRecords(before.loungeCardLimits, after.loungeCardLimits, (action, previous, current) => {
    const limit = current || previous || {};
    push("lounge", action, `${getActivityActionVerb(action)} lounge limits for ${getActivityCardName(limit.cardId, after)}.`);
  });

  compareActivityRecords(before.intlTravelTrips, after.intlTravelTrips, (action, previous, current) => {
    const trip = current || previous || {};
    const destination = trip.destination || trip.name || "international trip";
    if (action !== "updated") {
      push("intlTravel", action, `${getActivityActionVerb(action)} ${destination}.`);
      return;
    }

    const beforeExpenses = previous?.expenses || [];
    const afterExpenses = current?.expenses || [];
    let detailLogged = false;
    compareActivityRecords(beforeExpenses, afterExpenses, (expenseAction, oldExpense, newExpense) => {
      const expense = newExpense || oldExpense || {};
      const label = expense.description || expense.category || "expense";
      push("intlTravel", expenseAction, `${getActivityActionVerb(expenseAction)} ${label} in ${destination}.`);
      detailLogged = true;
    });
    compareActivityRecords(previous?.conversions || [], current?.conversions || [], (conversionAction) => {
      push("intlTravel", conversionAction, `${getActivityActionVerb(conversionAction)} currency conversion for ${destination}.`);
      detailLogged = true;
    });
    if (!detailLogged) push("intlTravel", "updated", `Updated trip details for ${destination}.`);
  });

  compareActivityRecords(before.interestLedger, after.interestLedger, (action, previous, current) => {
    const entry = current || previous || {};
    const kindLabel = entry.kind === "interest"
      ? "interest"
      : entry.kind === "misc"
        ? "miscellaneous income"
        : "spend";
    const subject = entry.kind === "interest"
      ? `${entry.bankName || "Bank"} ${entry.quarter || ""} ${entry.year || ""}`.trim()
      : entry.kind === "misc"
        ? entry.source || entry.description || "Miscellaneous income"
        : entry.description || entry.bankName || "Overall spend";
    let message = `${getActivityActionVerb(action)} ${kindLabel} for ${subject}: ${formatMoney(entry.amount)}.`;
    if (action === "updated" && previous && current && toNumber(previous.amount) !== toNumber(current.amount)) {
      message = `Updated ${kindLabel} for ${subject}: ${formatMoney(previous.amount)} → ${formatMoney(current.amount)}.`;
    }
    push("interestIncome", action, message);
  });

  if (activities.length > 40) {
    const affectedWidgets = [...new Set(activities.map((entry) => entry.widget))];
    return affectedWidgets.map((widget) => createActivityEntry(widget, "updated", `Imported or refreshed ${widgetActivityMeta[widget].title} records.`));
  }

  return activities;
}

function buildInitialActivityLog() {
  const entries = [];
  const push = (widget, action, message, createdAt) => {
    if (!createdAt) return;
    const entry = createActivityEntry(widget, action, message, createdAt);
    if (entry) entries.push(entry);
  };
  const snapshot = createActivitySnapshot();

  state.swipes.forEach((swipe) => {
    push("swipes", "added", `Added ${formatMoney(swipe.amount)} ${swipe.category || "card"} swipe on ${getActivityCardName(swipe.cardId, snapshot)}.`, swipe.createdAt);
  });

  state.rpSpends.forEach((spend) => {
    const description = getActivityRpSpendDescription("added", null, spend, snapshot);
    if (shouldDisplayRpSpendInRewardPoints(spend)) {
      push("rpSpends", "added", description, spend.redeemedAt || spend.createdAt);
    }
    const sourceCardId = spend.originatingCardId || spend.neucoinsSourceCardId || spend.cardId;
    if (sourceCardId && state.cards.some((card) => card.id === sourceCardId)) {
      push("portfolio", "added", description, spend.redeemedAt || spend.createdAt);
    }
    if (isPartnerProgramRpSpend(spend)) {
      const partnerName = String(spend.partnerName || spend.purchasedFrom || "partner program").trim() || "partner program";
      push("ppr", "added", `Added partner activity for ${partnerName}.`, spend.redeemedAt || spend.createdAt);
    }
  });

  state.pprManualPoints.forEach((entry) => {
    push("ppr", "added", `Added ${formatPoints(entry.points)} of manual points for ${entry.partnerName || "partner program"}.`, entry.createdAt || entry.date);
  });

  state.pprPartnerTransfers.forEach((transfer) => {
    const bonusCopy = toNumber(transfer.bonusPoints) > 0
      ? ` including ${formatPoints(transfer.bonusPoints)} bonus`
      : "";
    push(
      "ppr",
      "added",
      `Added partner transfer ${transfer.sourcePartnerName} → ${transfer.destinationPartnerName}: ${formatPoints(transfer.sourcePoints)} → ${formatPoints(transfer.destinationPoints)}${bonusCopy}.`,
      transfer.createdAt
    );
  });

  state.loungeVisits.forEach((visit) => {
    push("lounge", "added", `Added ${visit.airport || visit.location || visit.type || "lounge benefit"} visit for ${getActivityCardName(visit.cardId, snapshot)}.`, visit.createdAt || visit.date);
  });

  state.loungeCardLimits.forEach((limit) => {
    push("lounge", "added", `Added lounge limits for ${getActivityCardName(limit.cardId, snapshot)}.`, limit.updatedAt || limit.createdAt);
  });

  state.intlTravelTrips.forEach((trip) => {
    (trip.expenses || []).forEach((expense) => {
      push("intlTravel", "added", `Added ${expense.description || expense.category || "expense"} in ${trip.destination || trip.name || "international trip"}.`, expense.createdAt || expense.date || trip.createdAt);
    });
    (trip.conversions || []).forEach((conversion) => {
      push("intlTravel", "added", `Added currency conversion for ${trip.destination || trip.name || "international trip"}.`, conversion.createdAt || conversion.date);
    });
  });

  state.interestLedger.forEach((entry) => {
    const label = entry.kind === "interest"
      ? `${entry.bankName} ${entry.quarter} ${entry.year}`
      : entry.kind === "misc"
        ? entry.source || "Miscellaneous income"
        : entry.description || entry.bankName || "Overall spend";
    const kindLabel = entry.kind === "interest" ? "interest" : entry.kind === "misc" ? "miscellaneous income" : "spend";
    push("interestIncome", "added", `Added ${kindLabel} for ${label}: ${formatMoney(entry.amount)}.`, entry.updatedAt || entry.createdAt);
  });

  return entries
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 500);
}

function updateWidgetActivityButton(view = state.currentView) {
  if (!els.widgetActivityBtn) return;
  const normalizedView = normalizeViewName(view);
  const meta = widgetActivityMeta[normalizedView];
  els.widgetActivityBtn.style.display = meta ? "inline-flex" : "none";
  els.widgetActivityBtn.title = meta ? `${meta.title}: recent updates` : "Recent updates";
  els.widgetActivityBtn.setAttribute("aria-label", meta ? `View recent ${meta.title} updates` : "View recent updates");
}

function formatActivityDateTime(value) {
  const date = new Date(value || 0);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderWidgetActivityList(view = state.currentView) {
  if (!els.widgetActivityList) return;
  const normalizedView = normalizeViewName(view);
  const meta = widgetActivityMeta[normalizedView];
  const activities = state.activityLog
    .filter((entry) => entry.widget === normalizedView)
    // Older saved activity entries predate the PPR-only display rule. Hide
    // those transfer entries without mutating or losing the audit data.
    .filter((entry) => !(
      normalizedView === "rpSpends"
      && /\btransferred from\b/i.test(String(entry.message || ""))
    ))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 20);

  if (!activities.length) {
    els.widgetActivityList.innerHTML = `<div class="widget-activity-empty">${escapeHtml(meta?.empty || "No updates recorded yet.")}</div>`;
    return;
  }

  const actionLabels = { added: "Added", updated: "Updated", deleted: "Deleted" };
  const actionIcons = { added: "+", updated: "↻", deleted: "−" };
  els.widgetActivityList.innerHTML = activities.map((entry) => `
    <article class="widget-activity-item" data-action="${escapeAttribute(entry.action)}">
      <span class="widget-activity-item-icon" aria-hidden="true">${actionIcons[entry.action] || "↻"}</span>
      <div class="widget-activity-copy">
        <strong>${escapeHtml(entry.message)}</strong>
        <span>${escapeHtml(actionLabels[entry.action] || "Updated")}</span>
      </div>
      <time class="widget-activity-time" datetime="${escapeAttribute(entry.createdAt)}">${escapeHtml(formatActivityDateTime(entry.createdAt))}</time>
    </article>
  `).join("");
}

function openWidgetActivityModal() {
  const normalizedView = normalizeViewName(state.currentView);
  const meta = widgetActivityMeta[normalizedView];
  if (!meta || !els.widgetActivityModal) return;

  if (els.widgetActivityTitle) els.widgetActivityTitle.textContent = `${meta.title} Updates`;
  if (els.widgetActivitySubtitle) els.widgetActivitySubtitle.textContent = "Latest 20 changes recorded in this widget.";
  renderWidgetActivityList(normalizedView);
  els.widgetActivityModal.style.display = "flex";
  requestAnimationFrame(() => els.closeWidgetActivityBtn?.focus());
}

function closeWidgetActivityModal() {
  if (!els.widgetActivityModal) return;
  els.widgetActivityModal.style.display = "none";
  els.widgetActivityBtn?.focus();
}

function handleWidgetActivityKeydown(event) {
  if (event.key === "Escape" && els.widgetActivityModal?.style.display === "flex") {
    closeWidgetActivityModal();
  }
}

function normalizeCard(card) {
  const storedAxisProgram = card.axisProgram
    ?? card.axisProgramType
    ?? card.axisCardProgram
    ?? card.axisRewardProgram
    ?? card.rewardProgram;
  const storedStatementRules = card.statementEarningRules;
  const normalizedCardName = String(card.name || "").trim().toLocaleLowerCase("en-IN");
  const isLegacyIdfcSelectRules = normalizedCardName === "idfc first select"
    && toNumber(storedStatementRules?.basePoints) === 3
    && toNumber(storedStatementRules?.baseSpend) === 200;

  return {
    id: card.id || createId(),
    name: card.name || "",
    issuer: normalizeIssuerBank(card.issuer),
    axisProgram: normalizeAxisProgram(storedAxisProgram),
    annualFee: toNumber(card.annualFee),
    taxFee: toNumber(card.taxFee),
    isLtf: !!(card.isLtf ?? card.isLTF ?? card.ltf ?? card.lifeTimeFree),
    isGreyedOut: !!card.isGreyedOut,
    memberSince: card.memberSince || "",
    previousAnnualFees: normalizePreviousAnnualFees(card),
    futureAnnualFees: normalizeFutureAnnualFees(card),
    targetValue: toNumber(card.targetValue),
    notes: card.notes || "",
    statementEarningRules: normalizeStatementEarningRules(
      isLegacyIdfcSelectRules
        ? getDefaultStatementEarningRules(card.name)
        : storedStatementRules && (
          storedStatementRules.basePoints > 0
          || storedStatementRules.baseSpend > 0
          || storedStatementRules.categories?.length
          || storedStatementRules.exclusions?.length
        )
          ? storedStatementRules
          : getDefaultStatementEarningRules(card.name)
    ),
    benefits: Array.isArray(card.benefits)
      ? card.benefits.map((benefit) => {
          const isLegacyMilestone = benefit.type === "Milestone / Voucher";
          const type = isLegacyMilestone
            ? "Milestone Voucher"
            : benefitTypes.includes(benefit.type) ? benefit.type : "Other";
          return {
          id: benefit.id || createId(),
          type,
          valueType: type === welcomeBenefitPointsType || type === "Milestone Voucher"
            ? "cash"
            : type === "Milestone Points"
              ? "points"
            : normalizeBenefitValueType(benefit.valueType),
          label: benefit.label || "",
          amount: toNumber(benefit.amount),
          pointsAmount: toNumber(benefit.pointsAmount),
          addedAt: benefit.addedAt || "",
          ...(Object.prototype.hasOwnProperty.call(benefit, "originalPoints")
            ? { originalPoints: toNumber(benefit.originalPoints) }
            : {}),
          };
        })
      : [],
  };
}

function getDefaultStatementEarningRules(cardName) {
  const catalogEntry = getCardEarningRate(cardName);
  if (!catalogEntry) return {};

  const baseRate = catalogEntry.baseRate || {};
  const basePoints = baseRate.type === "percent_of_spend"
    ? toNumber(baseRate.percent)
    : toNumber(baseRate.points);
  const baseSpend = baseRate.type === "points_per_spend" ? toNumber(baseRate.spendAmount) : 0;

  return {
    baseRateType: baseRate.type || "points_per_spend",
    basePoints,
    baseSpend,
    defaultMultiplier: Math.max(1, toNumber(catalogEntry.defaultMultiplier || 1)),
    categories: (catalogEntry.acceleratedRates || []).flatMap((accelerated, index) => {
      const rate = accelerated.rate || {};
      const acceleratedPoints = rate.type === "percent_of_spend"
        ? toNumber(rate.percent)
        : rate.type === "multiplier"
          ? basePoints * toNumber(rate.multiplier)
          : toNumber(rate.points);
      const acceleratedSpend = rate.type === "points_per_spend"
        ? toNumber(rate.spendAmount)
        : rate.type === "multiplier"
          ? baseSpend
          : 0;
      const effectiveRateType = rate.type === "multiplier" ? baseRate.type : (rate.type || baseRate.type);
      const multiplier = basePoints > 0 ? acceleratedPoints / basePoints : 0;
      const matches = Array.isArray(accelerated.merchantKeywords) && accelerated.merchantKeywords.length
        ? accelerated.merchantKeywords
        : [`Acc Rewards - ${accelerated.label || `Rule ${index + 1}`}`];
      return matches.map((match, matchIndex) => ({
        id: `catalog-${String(cardName || "card").toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${index + 1}-${matchIndex + 1}`,
        match,
        multiplier,
        rateType: effectiveRateType || "points_per_spend",
        ratePoints: acceleratedPoints,
        rateSpend: acceleratedSpend,
        fullRate: true,
        capSpend: 0,
        capPoints: 0,
        minAmount: Math.max(0, toNumber(accelerated.minAmount)),
        capPeriod: "statement",
      }));
    }),
    exclusions: Array.isArray(catalogEntry.exclusions) ? catalogEntry.exclusions : [],
  };
}

function normalizeStatementEarningRules(rules) {
  return {
    baseRateType: rules?.baseRateType === "percent_of_spend" ? "percent_of_spend" : "points_per_spend",
    basePoints: Math.max(0, toNumber(rules?.basePoints)),
    baseSpend: Math.max(0, toNumber(rules?.baseSpend)),
    defaultMultiplier: Math.max(1, toNumber(rules?.defaultMultiplier || 1)),
    categories: Array.isArray(rules?.categories)
      ? rules.categories.map((rule) => ({
          id: String(rule?.id || createId()),
          match: String(rule?.match || "").trim(),
          rateMode: rule?.rateMode === "fixed_points_per_spend" ? "fixed_points_per_spend" : "multiplier",
          multiplier: Math.max(0, toNumber(rule?.multiplier)),
          rateType: rule?.rateType === "percent_of_spend" ? "percent_of_spend" : "points_per_spend",
          ratePoints: Math.max(0, toNumber(rule?.ratePoints)),
          rateSpend: Math.max(0, toNumber(rule?.rateSpend)),
          fullRate: rule?.fullRate === true,
          earningMode: ["base", "base_plus_accelerated", "accelerated"].includes(rule?.earningMode)
            ? rule.earningMode
            : rule?.fullRate === true ? "accelerated" : "base_plus_accelerated",
          capSpend: Math.max(0, toNumber(rule?.capSpend)),
          capPoints: Math.max(0, toNumber(rule?.capPoints)),
          minAmount: Math.max(0, toNumber(rule?.minAmount)),
          capPeriod: ["statement", "month", "year"].includes(rule?.capPeriod) ? rule.capPeriod : "statement",
        })).filter((rule) => rule.match)
      : [],
    exclusions: Array.isArray(rules?.exclusions)
      ? rules.exclusions.map((keyword) => String(keyword || "").trim()).filter(Boolean)
      : [],
  };
}

function normalizeAxisProgram(value) {
  const normalized = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/[|/]+/g, " ")
    .replace(/\s+/g, " ");

  if (
    /\bedge\s+rewards?\b/.test(normalized)
    || normalized === "reward"
    || normalized === "rewards"
    || normalized === "axis reward"
    || normalized === "axis rewards"
  ) {
    return "Edge Rewards";
  }
  if (
    /\bedge\s+miles?\b/.test(normalized)
    || normalized === "mile"
    || normalized === "miles"
    || normalized === "axis mile"
    || normalized === "axis miles"
  ) {
    return "Edge Miles";
  }
  if (
    normalized === "cashback"
    || normalized === "cash back"
    || normalized === "axis cashback"
    || normalized === "axis cash back"
  ) {
    return "Cashback";
  }
  return "";
}

function normalizeIssuerBank(value) {
  const raw = String(value || "").trim();
  const normalized = raw.toLowerCase().replace(/[.']/g, "").replace(/\s+/g, " ");
  const aliases = {
    "axis": "Axis Bank",
    "axis bank": "Axis Bank",
    "axis bank ltd": "Axis Bank",
    "axis bank limited": "Axis Bank",
    "axis bank pvt ltd": "Axis Bank",
    "axis bank private limited": "Axis Bank",
    "american express": "American Express",
    "bank of baroda": "Bank of Baroda",
    "bank of india": "Bank of India",
    "citibank": "Citibank",
    "citi bank": "Citibank",
    "corpb ank": "CorpBank",
    "corpbank": "CorpBank",
    "corporation bank": "CorpBank",
    "federal": "Federal Bank",
    "federal bank": "Federal Bank",
    "hdfc": "HDFC Bank",
    "hdfc bank": "HDFC Bank",
    "hsbc": "HSBC",
    "icici": "ICICI Bank",
    "icici bank": "ICICI Bank",
    "idfc": "IDFC",
    "idfc first bank": "IDFC",
    "indian overseas bank": "Indian Overseas Bank",
    "indusind": "IndusInd Bank",
    "indusind bank": "IndusInd Bank",
    "syndicate": "Syndicate Bank",
    "syndicate bank": "Syndicate Bank",
    "union bank": "Union Bank of India",
    "union bank of india": "Union Bank of India",
    "vijaya bank": "Vijaya Bank",
  };
  return aliases[normalized] || raw;
}

function isAxisIssuer(value) {
  const normalized = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[.']/g, "")
    .replace(/\s+/g, " ");
  return /^axis(?:\s+bank)?(?:\s+(?:pvt\s+)?(?:ltd|limited))?$/i.test(normalized);
}

function getAxisProgram(card) {
  const program = normalizeAxisProgram(
    card?.axisProgram
      ?? card?.axisProgramType
      ?? card?.axisCardProgram
      ?? card?.axisRewardProgram
      ?? card?.rewardProgram
  );

  // An explicit Edge classification is authoritative. This also keeps older
  // records working when their issuer was stored as "Axis" or another legacy
  // Axis label that is not the current dropdown value.
  if (program === "Edge Rewards" || program === "Edge Miles") return program;
  if (!isAxisIssuer(card?.issuer)) return "";
  return program || "Cashback";
}

function renderIssuerOptions(selectedValue = null) {
  if (!els.issuerName) return;

  const existingIssuers = state.cards
    .map((card) => normalizeIssuerBank(card.issuer))
    .filter(Boolean);
  const values = [...new Set([...issuerBankOptions, ...existingIssuers])]
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: "base" }));
  const currentValue = normalizeIssuerBank(selectedValue ?? els.issuerName.value);

  els.issuerName.innerHTML = [
    '<option value="">Select issuer bank</option>',
    ...values.map((issuer) => `<option value="${escapeAttribute(issuer)}">${escapeHtml(issuer)}</option>`),
  ].join("");

  if (currentValue && !values.includes(currentValue)) {
    const option = document.createElement("option");
    option.value = currentValue;
    option.textContent = currentValue;
    els.issuerName.appendChild(option);
  }

  els.issuerName.value = currentValue || "";
  updateAxisProgramField();
}

function updateAxisProgramField() {
  const isAxis = isAxisIssuer(els.issuerName?.value);
  if (els.axisProgramField) els.axisProgramField.hidden = !isAxis;
  if (els.axisProgram) {
    els.axisProgram.disabled = !isAxis;
    if (!isAxis) els.axisProgram.value = "";
  }
}

function normalizeDateInput(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return text;
  const match = text.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : "";
}

function getSwipeRecordDate(swipe = {}) {
  return normalizeDateInput(swipe.date) || "";
}

function normalizeSwipe(swipe) {
  const normalizedDate = normalizeDateInput(swipe.date) || "";
  return {
    id: swipe.id || createId(),
    cardId: swipe.cardId || "",
    amount: toNumber(swipe.amount),
    type: swipe.type === "E" ? "E" : "F",
    financialYear: normalizeFinancialYear(swipe.financialYear),
    category: normalizeSwipeCategory(swipe.category),
    spentFor: swipe.spentFor || "",
    date: normalizedDate,
    createdAt: swipe.createdAt || new Date().toISOString(),
  };
}

function normalizeRpSpend(spend) {
  const id = spend.id || createId();
  const partnerTransferRatio = String(spend.partnerTransferRatio || spend.transferRatio || "").trim();
  const baseRedeemedPoints = toNumber(spend.redeemedPoints ?? spend.redeemed ?? spend.redeemedPointsTotal);
  const rawPoints = toNumber(spend.points);
  const pointsValue = toNumber(spend.pointsValue ?? spend.value);
  const redemptionCharges = toNumber(spend.redemptionCharges);
  const cardPaid = toNumber(spend.cardPaid);
  const voucherPaid = toNumber(spend.voucherPaid);
  const productValue = toNumber(spend.productValue);
  const pointAllocationExplicit = spend.pointAllocationExplicit === true
    || spend.pointAllocationMode === "explicit-v1";
  const welcomeRedeemedPoints = pointAllocationExplicit
    ? Math.max(0, toNumber(spend.welcomeRedeemedPoints))
    : 0;
  const earnedRedeemedPoints = pointAllocationExplicit
    ? Math.max(0, toNumber(spend.earnedRedeemedPoints ?? spend.normalRedeemedPoints))
    : 0;
  const nonEarnedPointSourceId = String(spend.nonEarnedPointSourceId || "").trim();
  const nonEarnedRedeemedPoints = pointAllocationExplicit
    ? Math.max(0, toNumber(spend.nonEarnedRedeemedPoints))
    : 0;
  const hasPointsReceivedField = Object.prototype.hasOwnProperty.call(spend, "pointsReceived")
    || Object.prototype.hasOwnProperty.call(spend, "neucoinsPointsReceived");
  const normalizedPointsReceived = toNumber(spend.pointsReceived ?? spend.neucoinsPointsReceived);
  const isPartnerRecord = spend.partnerProgram === true || spend.cardId === partnerProgramPlatformValue;
  // An Unredeemed Points balance is only created by the explicit checkbox in
  // the RP Spend form. Older RP rows did not save redemption metadata, and
  // inferring an unredeemed balance from their empty value fields caused
  // completed redemptions to appear as Unredeemed Points in card details.
  const isExplicitUnredeemedRecord = spend.unredeemedPointsRecord === true
    || spend.isUnredeemedPointsRecord === true
    || spend.unredeemed === true;
  const isLegacyRedeemedProduct = !isPartnerRecord
    && !isExplicitUnredeemedRecord
    && rawPoints > 0
    && baseRedeemedPoints <= 0;
  const normalizedRedeemedPoints = isLegacyRedeemedProduct ? rawPoints : baseRedeemedPoints;
  const parsedRatio = parsePartnerTransferRatio(partnerTransferRatio);
  const inferredPartnerSourcePoints = isPartnerRecord && parsedRatio && normalizedPointsReceived > 0
    ? (normalizedPointsReceived * parsedRatio.from) / parsedRatio.to
    : 0;
  const hasSplitRedemptionModel = spend.redemptionModel === "split-v2"
    || String(id).startsWith("legacy-")
    || isLegacyRedeemedProduct;
  // Partner rows must keep points in the originating-card unit. Older rows
  // could store the converted partner amount in `points`; use the explicit
  // redeemed amount first, then infer the source amount from the ratio when
  // pointsReceived is available.
  const normalizedPartnerPoints = isPartnerRecord
    ? (normalizedRedeemedPoints > 0
      ? normalizedRedeemedPoints
      : inferredPartnerSourcePoints > 0
        ? inferredPartnerSourcePoints
        : rawPoints)
    : 0;
  const normalizedPoints = isPartnerRecord
    ? normalizedPartnerPoints
    : !hasSplitRedemptionModel && normalizedRedeemedPoints > 0
      ? rawPoints + normalizedRedeemedPoints
      : rawPoints;
  const partnerTransferPoints = isPartnerRecord
    ? normalizedPartnerPoints
    : normalizedRedeemedPoints > 0 ? normalizedRedeemedPoints : normalizedPoints;
  const wholePartnerPointsReceived = isPartnerRecord && parsedRatio && normalizedPointsReceived > 0
    ? Math.round(normalizedPointsReceived)
    : normalizedPointsReceived;
  // An explicitly blank/zero value must stay blank/zero. Only older records
  // that never had this field use the historical ratio-based fallback.
  const autoPointsReceived = hasPointsReceivedField
    ? wholePartnerPointsReceived
    : wholePartnerPointsReceived > 0
      ? wholePartnerPointsReceived
      : partnerTransferRatio && parsedRatio && partnerTransferPoints > 0
        ? computePartnerTransferPoints(partnerTransferPoints, parsedRatio)
        : wholePartnerPointsReceived;

  return {
    id,
    purchaseId: spend.purchaseId || spend.productGroupId || id,
    cardId: spend.cardId || "",
    points: normalizedPoints,
    pointSource: spend.pointSource === "bought" ? "bought" : "earned",
    boughtPoints: spend.pointSource === "bought" ? toNumber(spend.boughtPoints ?? spend.points) : 0,
    boughtAmountPaid: spend.pointSource === "bought" ? toNumber(spend.boughtAmountPaid ?? spend.cardPaid) : 0,
    redeemedPoints: normalizedRedeemedPoints,
    pointAllocationExplicit,
    pointAllocationMode: pointAllocationExplicit ? "explicit-v1" : "legacy-welcome-first",
    welcomeRedeemedPoints,
    earnedRedeemedPoints,
    nonEarnedPointSourceId,
    nonEarnedRedeemedPoints,
    milestoneRedeemedPoints: pointAllocationExplicit ? Math.max(0, toNumber(spend.milestoneRedeemedPoints)) : 0,
    unredeemedPointsRecord: isExplicitUnredeemedRecord,
    unredeemedBalanceInitialized: spend.unredeemedBalanceInitialized === true,
    redemptionModel: "split-v2",
    pointsValue,
    redemptionCharges,
    cardPaid,
    voucherPaid,
    partnerProgram: isPartnerRecord,
    partnerName: spend.partnerName || spend.partner || spend.purchasedFrom || "",
    purchasedFrom: spend.purchasedFrom || "",
    originatingCardId: spend.originatingCardId || spend.sourceCardId || "",
    neucoinsSourceCardId: spend.neucoinsSourceCardId || "",
    partnerTransferRatio,
    partnerRedeemedPoints: toNumber(spend.partnerRedeemedPoints),
    pprRedemptions: Array.isArray(spend.pprRedemptions)
      ? spend.pprRedemptions.map(normalizePprRedemptionAllocation)
      : [],
    productName: spend.productName || spend.product || "",
    productValue: toNumber(spend.productValue),
    pointsReceived: autoPointsReceived,
    pointsReceivedProvided: spend.pointsReceivedProvided === true || hasPointsReceivedField,
    redeemedAt: spend.redeemedAt || spend.redemptionUpdatedAt || "",
    statementImportId: String(spend.statementImportId || "").trim(),
    statementPeriod: String(spend.statementPeriod || "").trim(),
    createdAt: spend.createdAt || new Date().toISOString(),
  };
}

function normalizePprManualPoint(entry = {}) {
  return {
    id: entry.id || createId(),
    partnerName: String(entry.partnerName || entry.partner || entry.purchasedFrom || "").trim(),
    points: toNumber(entry.points ?? entry.pointsAdded ?? entry.partnerPoints),
    value: toNumber(entry.value ?? entry.pointsValue ?? entry.monetaryValue),
    redeemedPoints: toNumber(entry.redeemedPoints),
    redeemedValue: toNumber(entry.redeemedValue),
    redemptions: Array.isArray(entry.redemptions)
      ? entry.redemptions.map(normalizePprRedemptionAllocation)
      : [],
    notes: String(entry.notes || "").trim(),
    date: entry.date || "",
    createdAt: entry.createdAt || new Date().toISOString(),
  };
}

function normalizePprTransferSourceAllocation(allocation = {}) {
  const type = ["card", "manual", "transfer"].includes(allocation.type)
    ? allocation.type
    : "manual";
  return {
    id: String(allocation.id || createId()),
    type,
    sourceId: String(allocation.sourceId || allocation.spendId || allocation.entryId || allocation.transferId || ""),
    points: Math.max(0, toNumber(allocation.points)),
  };
}

function normalizePprRootLineage(lineage = {}) {
  const rootType = lineage.rootType === "card" ? "card" : "manual";
  return {
    id: String(lineage.id || createId()),
    rootType,
    rootId: String(lineage.rootId || lineage.spendId || lineage.entryId || ""),
    rootPoints: Math.max(0, toNumber(lineage.rootPoints)),
    partnerPoints: Math.max(0, toNumber(lineage.partnerPoints)),
    path: Array.isArray(lineage.path)
      ? lineage.path.map((item) => String(item || "").trim()).filter(Boolean)
      : [],
  };
}

function normalizePprTransferValueAllocation(allocation = {}) {
  const rootType = allocation.rootType === "card" ? "card" : "manual";
  return {
    id: String(allocation.id || createId()),
    redemptionId: String(allocation.redemptionId || allocation.batchId || ""),
    rootType,
    rootId: String(allocation.rootId || allocation.spendId || allocation.entryId || ""),
    rootPoints: Math.max(0, toNumber(allocation.rootPoints)),
    value: Math.max(0, toNumber(allocation.value)),
    path: Array.isArray(allocation.path)
      ? allocation.path.map((item) => String(item || "").trim()).filter(Boolean)
      : [],
  };
}

function normalizePprPartnerTransfer(transfer = {}) {
  const ratioFrom = Math.max(1, Math.trunc(toNumber(transfer.ratioFrom ?? transfer.fromRatio ?? 1)));
  const ratioTo = Math.max(1, Math.trunc(toNumber(transfer.ratioTo ?? transfer.toRatio ?? 1)));
  const sourcePoints = Math.max(0, toNumber(transfer.sourcePoints));
  const bonusPoints = Math.max(0, Math.trunc(toNumber(transfer.bonusPoints ?? transfer.transferBonusPoints)));
  const destinationPoints = Math.max(
    0,
    toNumber(transfer.destinationPoints)
      || (sourcePoints > 0 ? (sourcePoints / ratioFrom) * ratioTo + bonusPoints : bonusPoints)
  );
  const monetaryValue = Math.max(0, toNumber(transfer.monetaryValue ?? transfer.value));
  const redeemedPoints = Math.min(
    destinationPoints,
    Math.max(0, toNumber(transfer.redeemedPoints ?? (monetaryValue > 0 ? destinationPoints : 0)))
  );
  return {
    id: String(transfer.id || createId()),
    sourcePartnerName: String(transfer.sourcePartnerName || transfer.fromPartner || "").trim(),
    destinationPartnerName: String(transfer.destinationPartnerName || transfer.toPartner || "").trim(),
    ratioFrom,
    ratioTo,
    sourcePoints,
    bonusPoints,
    destinationPoints,
    monetaryValue,
    redeemedPoints,
    sourceAllocations: Array.isArray(transfer.sourceAllocations)
      ? transfer.sourceAllocations.map(normalizePprTransferSourceAllocation).filter((item) => item.sourceId && item.points > 0)
      : [],
    rootLineages: Array.isArray(transfer.rootLineages)
      ? transfer.rootLineages.map(normalizePprRootLineage).filter((item) => item.rootId && item.partnerPoints > 0)
      : [],
    redemptions: Array.isArray(transfer.redemptions)
      ? transfer.redemptions.map(normalizePprRedemptionAllocation)
      : [],
    valueAllocations: Array.isArray(transfer.valueAllocations)
      ? transfer.valueAllocations.map(normalizePprTransferValueAllocation).filter((item) => item.rootId && item.value >= 0)
      : [],
    redemptionTopUp: transfer.redemptionTopUp === true,
    targetPurchaseId: String(transfer.targetPurchaseId || ""),
    createdAt: transfer.createdAt || new Date().toISOString(),
    updatedAt: transfer.updatedAt || transfer.createdAt || new Date().toISOString(),
  };
}

function normalizePprRedemptionAllocation(allocation = {}) {
  const rawId = String(allocation.id || "").trim();
  const id = rawId || createId();
  return {
    id,
    // New records persist a batch identifier. Earlier records used
    // `${redemptionId}-${allocationIndex}`, so infer their batch without
    // losing compatibility with existing saved portfolios.
    redemptionId: String(allocation.redemptionId || allocation.batchId || (rawId ? rawId.replace(/-\d+$/, "") : id)).trim(),
    points: toNumber(allocation.points),
    value: toNumber(allocation.value),
    createdAt: allocation.createdAt || new Date().toISOString(),
  };
}

function isUnredeemedPointsRecord(rpSpend) {
  return rpSpend?.unredeemedPointsRecord === true;
}

function isLegacyInferredUnredeemedRecord(rpSpend) {
  // Before the explicit balance workflow, older redemption rows could be
  // saved with this flag by inference. Real manual balances are initialized
  // by the current checkbox flow and carry this marker.
  return isUnredeemedPointsRecord(rpSpend)
    && rpSpend?.unredeemedBalanceInitialized !== true;
}

function getRpSpendRedeemedSourceCardId(rpSpend) {
  if (!rpSpend) return "";
  if (isPartnerProgramRpSpend(rpSpend)) {
    return String(rpSpend.originatingCardId || "").trim();
  }
  if (rpSpend.cardId === "Neucoins") {
    // New Neucoins records keep the selected Tata Neu card. Older records
    // fall back to the existing Tata Neu card resolver.
    return String(rpSpend.neucoinsSourceCardId || getNeuPortfolioCardId()).trim();
  }
  return String(rpSpend.cardId || "").trim();
}

function parsePartnerTransferRatio(value) {
  const text = String(value || "").trim();
  const match = text.match(/^(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)$/);
  if (!match) return null;

  const from = toNumber(match[1]);
  const to = toNumber(match[2]);
  if (from <= 0 || to <= 0) return null;

  return { from, to };
}

function computePartnerTransferPoints(points, ratio) {
  const pointValue = toNumber(points);
  if (pointValue <= 0 || !ratio?.from || !ratio?.to) return 0;
  // Partner programs credit whole points. Keep every ratio-derived value
  // consistent across RP Spends, PPR summaries, AI entry, and edit flows.
  return Math.round((pointValue * ratio.to) / ratio.from);
}

function getNeuPortfolioCardId() {
  const exactNeuCard = state.cards.find((card) => /tata\s+neu\s+infinity/i.test(card.name || ""));
  if (exactNeuCard) return exactNeuCard.id;

  const fallbackNeuCard = state.cards.find((card) => /\bneu\b/i.test(card.name || ""));
  return fallbackNeuCard?.id || "";
}

function getNeucoinsSourceCards() {
  return state.cards
    .filter((card) => /tata\s+neu\s+(?:infinity|plus)/i.test(card.name || ""))
    .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b)));
}

function getRpRedeemedPortfolioCardId(sourceCardId) {
  if (sourceCardId === "Neucoins") {
    return getNeuPortfolioCardId();
  }

  return sourceCardId;
}

function isRpRedeemedAutoBenefit(benefit) {
  return String(benefit?.id || "").startsWith(rpRedeemedBenefitPrefix);
}

function extractNumericPointsFromBenefitLabel(label) {
  const text = String(label || "").trim().replaceAll(",", "");
  const match = text.match(/^(\d+(?:\.\d+)?)\s*(?:pts?|points?)?$/i);
  return match ? toNumber(match[1]) : 0;
}

function getWelcomeBenefitPoints(benefit) {
  if (!benefit || benefit.type !== welcomeBenefitPointsType) return 0;

  const explicitPoints = toNumber(benefit.pointsAmount);
  if (explicitPoints > 0) return explicitPoints;

  const storedOriginalPoints = toNumber(benefit.originalPoints);
  if (storedOriginalPoints > 0) return storedOriginalPoints;

  return extractNumericPointsFromBenefitLabel(benefit.label);
}

function getMilestoneBenefitPoints(benefit) {
  if (!benefit || benefit.type !== "Milestone Points") return 0;
  return toNumber(benefit.amount) || extractNumericPointsFromBenefitLabel(benefit.label);
}

function getCardRedemptionRows(cardId, excludeId = "") {
  const cache = !excludeId ? getRenderCacheMap("redemptionRows") : null;
  if (cache && cardId && cache.has(cardId)) return cache.get(cardId);

  const rows = state.rpSpends
    .map((rpSpend, index) => ({ rpSpend, index }))
    .filter(({ rpSpend }) => rpSpend.id !== excludeId)
    .filter(({ rpSpend }) => !isUnredeemedPointsRecord(rpSpend))
    .filter(({ rpSpend }) => getRpSpendRedeemedSourceCardId(rpSpend) === cardId)
    .filter(({ rpSpend }) => getRpSpendRedemptionAmount(rpSpend) > 0);

  const result = rows.sort((a, b) => {
    const dateDifference = new Date(a.rpSpend.createdAt || 0) - new Date(b.rpSpend.createdAt || 0);
    return dateDifference || a.index - b.index;
  }).map(({ rpSpend }) => rpSpend);

  if (cache) cache.set(cardId, result);
  return result;
}

function getCardNormalPointsBaseline(card) {
  if (!card?.id) return 0;

  const sourceRecords = getUnredeemedPointsSourceRecords(card.id);
  const sourcePoints = sourceRecords.reduce((sum, record) => sum + toNumber(record.points), 0);
  const purchasedPoints = state.rpSpends
    .filter((spend) => spend?.pointSource === "bought" && spend.cardId === card.id)
    .reduce((sum, spend) => sum + toNumber(spend.boughtPoints || spend.points), 0);
  if (sourceRecords.length) return sourcePoints + purchasedPoints;

  const manualSources = (card.benefits || []).filter((benefit) =>
    benefit?.type === "Unredeemed Points"
    && isPointBenefit(benefit)
    && !isRpRedeemedAutoBenefit(benefit)
  );

  if (!manualSources.length) {
    // Auto benefits are presentation-only snapshots created by
    // syncRpRedeemedBenefitsFromSpends(). They must never become a new source
    // balance on the next render, otherwise redeemed points can re-enter the
    // Unredeemed total. Only an explicit RP Spend balance record or a manual
    // non-auto card benefit is authoritative.
    return purchasedPoints;
  }

  return purchasedPoints + manualSources.reduce((sum, benefit) => {
    const storedOriginalPoints = toNumber(benefit.originalPoints);
    if (storedOriginalPoints > 0) {
      return sum + storedOriginalPoints;
    }

    // Legacy manual Unredeemed Points rows were directly reduced when a
    // redemption was saved. Add those historical redemptions back once so the
    // new allocation ledger can recalculate the balance without double-
    // deducting them.
    const currentAmount = toNumber(benefit.amount);
    const historicalRedemptions = getCardRedemptionRows(card.id)
      .reduce((points, rpSpend) => points + getRpSpendEarnedPointDebitForBaseline(rpSpend), 0);
    return sum + currentAmount + historicalRedemptions;
  }, 0);
}

function ensureManualPointsBaselines() {
  state.cards = state.cards.map((card) => {
    const cardBenefits = Array.isArray(card.benefits) ? card.benefits : [];
    const needsBaseline = cardBenefits.some((benefit) =>
      benefit?.type === "Unredeemed Points"
      && isPointBenefit(benefit)
      && !isRpRedeemedAutoBenefit(benefit)
      && toNumber(benefit.originalPoints) <= 0
    );

    if (!needsBaseline) return card;

    const redemptionPoints = getCardRedemptionRows(card.id)
      .reduce((sum, rpSpend) => sum + getRpSpendEarnedPointDebitForBaseline(rpSpend), 0);
    let changed = false;
    const benefits = cardBenefits.map((benefit) => {
      if (
        benefit?.type !== "Unredeemed Points"
        || !isPointBenefit(benefit)
        || isRpRedeemedAutoBenefit(benefit)
        || toNumber(benefit.originalPoints) > 0
      ) {
        return benefit;
      }

      changed = true;
      return {
        ...benefit,
        originalPoints: toNumber(benefit.amount) + redemptionPoints,
      };
    });

    return changed ? { ...card, benefits } : card;
  });
}

function ensureWelcomeBenefitPointFields() {
  let changed = false;
  state.cards = state.cards.map((card) => {
    let cardChanged = false;
    const benefits = (card.benefits || []).map((benefit) => {
      if (benefit?.type !== welcomeBenefitPointsType || toNumber(benefit.pointsAmount) > 0) {
        return benefit;
      }

      const legacyPoints = extractNumericPointsFromBenefitLabel(benefit.label);
      if (legacyPoints <= 0) return benefit;

      cardChanged = true;
      changed = true;
      return { ...benefit, pointsAmount: legacyPoints };
    });

    return cardChanged ? { ...card, benefits } : card;
  });
  return changed;
}

function getRpSpendRedemptionTimestamp(rpSpend) {
  const directCardDebit = isPartnerProgramRpSpend(rpSpend)
    ? Math.min(getPartnerProgramSourcePoints(rpSpend), toNumber(rpSpend?.redeemedPoints))
    : toNumber(rpSpend?.redeemedPoints);
  if (directCardDebit > 0) {
    return rpSpend?.redeemedAt || rpSpend?.createdAt || "";
  }

  const pprHistory = Array.isArray(rpSpend?.pprRedemptions)
    ? rpSpend.pprRedemptions.map(normalizePprRedemptionAllocation)
    : [];
  const latestPprRedemption = pprHistory
    .slice()
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0];
  return latestPprRedemption?.createdAt || rpSpend?.redeemedAt || rpSpend?.createdAt || "";
}

function hasExplicitRpPointAllocation(rpSpend) {
  return rpSpend?.pointAllocationExplicit === true
    || rpSpend?.pointAllocationMode === "explicit-v1";
}

function getExplicitRpPointAllocation(rpSpend, redemptionPoints = getRpSpendRedemptionAmount(rpSpend)) {
  const totalPoints = Math.max(0, toNumber(redemptionPoints));
  if (!hasExplicitRpPointAllocation(rpSpend)) return null;

  const sourceId = String(rpSpend.nonEarnedPointSourceId || "").trim();
  const selectedNonEarnedPoints = Math.min(
    totalPoints,
    Math.max(0, toNumber(rpSpend.nonEarnedRedeemedPoints))
  );
  if (sourceId) {
    return {
      nonEarnedPointSourceId: sourceId,
      nonEarnedPoints: selectedNonEarnedPoints,
      welcomePoints: sourceId === "welcome" ? selectedNonEarnedPoints : 0,
      milestonePoints: sourceId === "milestone" ? selectedNonEarnedPoints : 0,
      otherPoints: sourceId !== "welcome" && sourceId !== "milestone" ? selectedNonEarnedPoints : 0,
      earnedPoints: Math.min(
        Math.max(0, totalPoints - selectedNonEarnedPoints),
        Math.max(0, toNumber(rpSpend.earnedRedeemedPoints ?? rpSpend.normalRedeemedPoints))
      ),
    };
  }

  const welcomePoints = Math.min(
    totalPoints,
    Math.max(0, toNumber(rpSpend.welcomeRedeemedPoints))
  );
  const earnedPoints = Math.min(
    Math.max(0, totalPoints - welcomePoints),
    Math.max(0, toNumber(rpSpend.earnedRedeemedPoints ?? rpSpend.normalRedeemedPoints))
  );

  return { welcomePoints, milestonePoints: 0, otherPoints: 0, nonEarnedPointSourceId: "", nonEarnedPoints: welcomePoints, earnedPoints };
}

function getOtherNonEarnedPointSources(card) {
  const excludedTypes = new Set([
    welcomeBenefitPointsType, "Milestone Points", "Unredeemed Points", "Points Redeemed",
  ]);
  return (card?.benefits || [])
    .filter((benefit) => isPointBenefit(benefit)
      && !excludedTypes.has(benefit?.type)
      && !isRpRedeemedAutoBenefit(benefit))
    .map((benefit, index) => ({
      id: `other:${String(benefit.id || `${index}-${benefit.type || "points"}`)}`,
      label: String(benefit.label || benefit.type || "Other Points"),
      typeName: String(benefit.type || "Other Points"),
      points: Math.max(0, toNumber(benefit.amount)),
    }));
}

function getRpSpendEarnedPointDebitForBaseline(rpSpend) {
  const redemptionPoints = getRpSpendRedemptionAmount(rpSpend);
  const explicitAllocation = getExplicitRpPointAllocation(rpSpend, redemptionPoints);
  return explicitAllocation ? explicitAllocation.earnedPoints : redemptionPoints;
}

function getCardPointAllocation(card) {
  const cardId = card?.id || "";
  const cache = getRenderCacheMap("pointAllocations");
  if (cache && cardId && cache.has(cardId)) return cache.get(cardId);

  const welcomeSources = (card?.benefits || [])
    .filter((benefit) => benefit?.type === welcomeBenefitPointsType)
    .sort((a, b) => {
      const aAddedAt = a.addedAt ? new Date(a.addedAt).getTime() : 0;
      const bAddedAt = b.addedAt ? new Date(b.addedAt).getTime() : 0;
      return aAddedAt - bAddedAt;
    });
  const welcomePoints = welcomeSources.reduce((sum, benefit) => sum + getWelcomeBenefitPoints(benefit), 0);
  const welcomeValue = welcomeSources.reduce((sum, benefit) => sum + toNumber(benefit.amount), 0);
  const milestonePoints = (card?.benefits || [])
    .filter((benefit) => benefit?.type === "Milestone Points" && isPointBenefit(benefit) && !isRpRedeemedAutoBenefit(benefit))
    .reduce((sum, benefit) => sum + getMilestoneBenefitPoints(benefit), 0);
  const otherPointSources = getOtherNonEarnedPointSources(card);
  const otherPointsBySource = new Map(otherPointSources.map((source) => [source.id, source.points]));
  const normalPoints = getCardNormalPointsBaseline(card);
  const rows = getCardRedemptionRows(card?.id || "");

  const welcomeRedeemedBySource = new Map();
  let welcomeRedeemedPoints = 0;
  let normalRedeemedPoints = 0;
  let milestoneRedeemedPoints = 0;
  const otherRedeemedBySource = new Map();
  let welcomeRedeemedValue = 0;
  let normalRedeemedValue = 0;
  let milestoneRedeemedValue = 0;
  const otherRedeemedValueBySource = new Map();
  const redemptionAllocations = {};

  rows.forEach((rpSpend) => {
    const redemptionPoints = getRpSpendRedemptionAmount(rpSpend);
    const redemptionValue = toNumber(rpSpend.pointsValue) + getPprDownstreamValueForRpSpend(rpSpend.id);
    const explicitAllocation = getExplicitRpPointAllocation(rpSpend, redemptionPoints);
    let welcomePart = 0;
    let remainingWelcomePoints = explicitAllocation
      ? explicitAllocation.welcomePoints
      : redemptionPoints;

    welcomeSources.forEach((benefit) => {
      if (remainingWelcomePoints <= 0) return;

      const addedAt = benefit.addedAt ? new Date(benefit.addedAt).getTime() : 0;
      // Use the time points were actually redeemed. A partner contribution can
      // be created before the card receives a Welcome Benefit and redeemed
      // later; using the old contribution date would skip those welcome points.
      const redemptionAt = new Date(getRpSpendRedemptionTimestamp(rpSpend) || 0).getTime();
      if (addedAt > 0 && redemptionAt < addedAt) return;

      const sourcePoints = getWelcomeBenefitPoints(benefit);
      const sourceRedeemedPoints = welcomeRedeemedBySource.get(benefit.id) || 0;
      const availableSourcePoints = Math.max(0, sourcePoints - sourceRedeemedPoints);
      const sourcePart = Math.min(remainingWelcomePoints, availableSourcePoints);
      if (sourcePart <= 0) return;

      welcomeRedeemedBySource.set(benefit.id, sourceRedeemedPoints + sourcePart);
      welcomePart += sourcePart;
      remainingWelcomePoints -= sourcePart;
    });

    let milestonePart = explicitAllocation?.milestonePoints || 0;
    let otherPart = 0;
    if (explicitAllocation?.otherPoints > 0) {
      const sourceId = explicitAllocation.nonEarnedPointSourceId;
      const priorSourceRedeemed = otherRedeemedBySource.get(sourceId) || 0;
      otherPart = Math.min(
        explicitAllocation.otherPoints,
        Math.max(0, (otherPointsBySource.get(sourceId) || 0) - priorSourceRedeemed)
      );
      otherRedeemedBySource.set(sourceId, priorSourceRedeemed + otherPart);
      if (redemptionPoints > 0) {
        otherRedeemedValueBySource.set(sourceId, (otherRedeemedValueBySource.get(sourceId) || 0)
          + redemptionValue * (otherPart / redemptionPoints));
      }
    }
    const requestedNormalPoints = explicitAllocation
      ? explicitAllocation.earnedPoints
      : Math.max(0, redemptionPoints - welcomePart);
    const normalPart = Math.min(requestedNormalPoints, Math.max(0, normalPoints - normalRedeemedPoints));
    if (!explicitAllocation || !explicitAllocation.nonEarnedPointSourceId) {
      milestonePart = Math.min(
        Math.max(0, requestedNormalPoints - normalPart),
        Math.max(0, milestonePoints - milestoneRedeemedPoints)
      );
    } else if (milestonePart > 0) {
      milestonePart = Math.min(milestonePart, Math.max(0, milestonePoints - milestoneRedeemedPoints));
    }

    redemptionAllocations[rpSpend.id] = {
      welcomePoints: welcomePart,
      earnedPoints: normalPart,
      normalPoints: normalPart,
      milestonePoints: milestonePart,
      otherPoints: otherPart,
      nonEarnedPoints: welcomePart + milestonePart + otherPart,
      nonEarnedPointSourceId: explicitAllocation?.nonEarnedPointSourceId || "",
      totalPoints: welcomePart + normalPart + milestonePart + otherPart,
      explicit: Boolean(explicitAllocation),
    };

    welcomeRedeemedPoints += welcomePart;
    normalRedeemedPoints += normalPart;
    milestoneRedeemedPoints += milestonePart;

    if (redemptionPoints > 0) {
      welcomeRedeemedValue += redemptionValue * (welcomePart / redemptionPoints);
      milestoneRedeemedValue += redemptionValue * (milestonePart / redemptionPoints);
      // Keep the full entered monetary value represented even if old data has
      // more redemptions than the recorded point sources; attribute any
      // unmatched remainder to the regular earned-points source.
      normalRedeemedValue += redemptionValue
        - (redemptionValue * (welcomePart / redemptionPoints))
        - (redemptionValue * (milestonePart / redemptionPoints))
        - (redemptionValue * (otherPart / redemptionPoints));
    }
  });

  const welcomeRemainingPoints = Math.max(0, welcomePoints - welcomeRedeemedPoints);
  const normalRemainingPoints = Math.max(0, normalPoints - normalRedeemedPoints);
  const milestoneRemainingPoints = Math.max(0, milestonePoints - milestoneRedeemedPoints);
  const otherRemainingBySource = Object.fromEntries(otherPointSources.map((source) => [
    source.id,
    Math.max(0, source.points - (otherRedeemedBySource.get(source.id) || 0)),
  ]));
  const welcomeRemainingValue = Math.max(0, welcomeValue - welcomeRedeemedValue);

  const allocation = {
    welcomePoints,
    welcomeValue,
    welcomeRedeemedPoints,
    welcomeRedeemedValue,
    welcomeRemainingPoints,
    welcomeRemainingValue,
    milestonePoints,
    milestoneRedeemedPoints,
    milestoneRedeemedValue,
    milestoneRemainingPoints,
    otherPointSources,
    otherRedeemedBySource: Object.fromEntries(otherRedeemedBySource),
    otherRemainingBySource,
    otherRedeemedValueBySource: Object.fromEntries(otherRedeemedValueBySource),
    normalPoints,
    normalRedeemedPoints,
    normalRedeemedValue,
    normalRemainingPoints,
    redemptionAllocations,
    redeemedPoints: welcomeRedeemedPoints + normalRedeemedPoints + milestoneRedeemedPoints
      + [...otherRedeemedBySource.values()].reduce((sum, points) => sum + points, 0),
    redeemedValue: welcomeRedeemedValue + normalRedeemedValue + milestoneRedeemedValue,
    totalUnredeemedPoints: welcomeRemainingPoints + normalRemainingPoints + milestoneRemainingPoints
      + Object.values(otherRemainingBySource).reduce((sum, points) => sum + points, 0),
  };

  if (cache && cardId) cache.set(cardId, allocation);
  return allocation;
}

function isLegacyManualPointsRedeemedBenefit(benefit) {
  return benefit?.type === "Points Redeemed" && !isRpRedeemedAutoBenefit(benefit);
}

function migrateLegacyPointsRedeemedBenefitsToRpSpends() {
  const migratedRows = [];
  let changed = false;

  state.cards = state.cards.map((card) => {
    const benefits = Array.isArray(card.benefits) ? card.benefits : [];
    const legacyBenefits = benefits.filter(isLegacyManualPointsRedeemedBenefit);

    if (!legacyBenefits.length) return card;

    const groupedLegacyBenefits = new Map();
    legacyBenefits.forEach((benefit) => {
      const amount = toNumber(benefit.amount);
      const pointsAmount = isPointBenefit(benefit)
        ? amount
        : toNumber(benefit.pointsAmount);
      // A redeemed-points entry remains valid when its monetary value is 0.
      // Only discard a legacy row when both its points and value are empty.
      if (amount <= 0 && pointsAmount <= 0) return;

      const label = String(benefit.label || "").trim();
      const key = label ? `label:${label.toLowerCase()}` : `benefit:${benefit.id || createId()}`;
      const entry = groupedLegacyBenefits.get(key) || {
        label: label || "Migrated Points Redeemed",
        points: 0,
        pointsValue: 0,
      };

      if (isPointBenefit(benefit)) {
        entry.points += amount;
      } else {
        entry.points += pointsAmount;
        entry.pointsValue += amount;
      }
      groupedLegacyBenefits.set(key, entry);
    });

    groupedLegacyBenefits.forEach((entry, key) => {
      if (entry.points <= 0 && entry.pointsValue <= 0) return;
      migratedRows.push(normalizeRpSpend({
        id: `legacy-${card.id}-${key}-${createId()}`,
        purchaseId: `legacy-${card.id}-${key}`,
        cardId: card.id,
        points: entry.points,
        redeemedPoints: entry.points,
        pointsValue: entry.pointsValue,
        purchasedFrom: "CC Portfolio",
        productName: entry.label,
        createdAt: new Date().toISOString(),
      }));
    });

    changed = true;
    return {
      ...card,
      benefits: benefits.filter((benefit) => !isLegacyManualPointsRedeemedBenefit(benefit)),
    };
  });

  if (migratedRows.length) state.rpSpends = [...state.rpSpends, ...migratedRows];
  return changed;
}

function removeDuplicateLegacyRpSpends() {
  const duplicateIds = new Set();
  const isLegacyMigrationRow = (rpSpend) => String(rpSpend?.id || "").startsWith("legacy-");

  state.rpSpends
    .filter((rpSpend) => isLegacyMigrationRow(rpSpend) || isLegacyInferredUnredeemedRecord(rpSpend))
    .forEach((legacyRow) => {
      const sourceCardId = getRpSpendRedeemedSourceCardId(legacyRow);
      const legacyPoints = getRpSpendTotalPoints(legacyRow);
      const legacyPointsValue = toNumber(legacyRow.pointsValue);
      if (!sourceCardId || legacyPoints <= 0 || legacyPointsValue < 0) return;

      // A previous migration can leave a summary row alongside the detailed
      // product-payment rows it summarizes. When both the point total and the
      // entered points value match exactly, retain the detailed rows and drop
      // only that duplicate summary so it cannot become an unredeemed source.
      const detailedRows = state.rpSpends.filter((rpSpend) =>
        rpSpend.id !== legacyRow.id
        && !isLegacyMigrationRow(rpSpend)
        && !isPartnerProgramRpSpend(rpSpend)
        && !isUnredeemedPointsRecord(rpSpend)
        && getRpSpendRedeemedSourceCardId(rpSpend) === sourceCardId
      );
      const detailedPoints = detailedRows.reduce(
        (sum, rpSpend) => sum + getRpSpendRedemptionAmount(rpSpend),
        0
      );
      const detailedPointsValue = detailedRows.reduce(
        (sum, rpSpend) => sum + toNumber(rpSpend.pointsValue),
        0
      );

      if (
        Math.abs(detailedPoints - legacyPoints) < 0.0001
        && Math.abs(detailedPointsValue - legacyPointsValue) < 0.0001
      ) {
        duplicateIds.add(legacyRow.id);
      }
    });

  if (!duplicateIds.size) return false;
  state.rpSpends = state.rpSpends.filter((rpSpend) => !duplicateIds.has(rpSpend.id));
  return true;
}

function syncRpRedeemedBenefitsFromSpends() {
  ensureWelcomeBenefitPointFields();
  ensureManualPointsBaselines();
  const totalsByCard = {};

  state.rpSpends.forEach((rpSpend) => {
    const sourceCardId = getRpSpendRedeemedSourceCardId(rpSpend);
    const portfolioCardId = getRpRedeemedPortfolioCardId(sourceCardId);
    if (!portfolioCardId) return;

    const cardTotals = totalsByCard[portfolioCardId] || {
      unredeemedPoints: 0,
      redeemedPoints: 0,
      redeemedValue: 0,
    };
    const totalPoints = getRpSpendTotalPoints(rpSpend);
    const redeemedPoints = getRpSpendRedemptionAmount(rpSpend);
    const hasUnredeemedSource = Boolean(getUnredeemedPointsSourceRecord(sourceCardId));

    if (isUnredeemedPointsRecord(rpSpend)) {
      cardTotals.unredeemedPoints += totalPoints;
    } else if (isPartnerProgramRpSpend(rpSpend)) {
      // Deduct only source-card points. Converted airline/hotel points are
      // represented separately by pointsReceived.
      cardTotals.redeemedPoints += redeemedPoints;
      if (hasUnredeemedSource) cardTotals.unredeemedPoints -= redeemedPoints;
    } else {
      cardTotals.unredeemedPoints += Math.max(0, totalPoints - redeemedPoints);
      cardTotals.redeemedPoints += redeemedPoints;
      if (hasUnredeemedSource) cardTotals.unredeemedPoints -= redeemedPoints;
    }

    const redeemedValueRatio = isPartnerProgramRpSpend(rpSpend)
      ? 1
      : totalPoints > 0 ? redeemedPoints / totalPoints : 0;
    cardTotals.redeemedValue += (
      toNumber(rpSpend.pointsValue) + getPprDownstreamValueForRpSpend(rpSpend.id)
    ) * redeemedValueRatio;
    totalsByCard[portfolioCardId] = cardTotals;
  });

  state.cards = state.cards.map((card) => {
    const benefits = (card.benefits || []).filter((benefit) => !isRpRedeemedAutoBenefit(benefit));
    const cardTotals = totalsByCard[card.id];
    const allocation = getCardPointAllocation(card);
    const hasPointSources = Boolean(
      allocation.welcomePoints > 0
      || allocation.normalPoints > 0
      || allocation.milestonePoints > 0
    );
    // Unredeemed points must come only from the authoritative allocation.
    // Never infer a new balance from ordinary redemption rows.
    const unredeemedPoints = allocation.normalRemainingPoints;
    const normalRedeemedPoints = hasPointSources
      ? allocation.normalRedeemedPoints
      : Math.max(0, cardTotals?.redeemedPoints || 0);
    const normalRedeemedValue = hasPointSources
      ? allocation.normalRedeemedValue
      : Math.max(0, cardTotals?.redeemedValue || 0);

    if (unredeemedPoints > 0) {
      benefits.push({
        id: `${rpRedeemedBenefitPrefix}points-${card.id}`,
        type: "Unredeemed Points",
        valueType: "points",
        label: "Unredeemed Points",
        amount: unredeemedPoints,
        originalPoints: allocation.normalPoints,
      });
    }

    if (normalRedeemedValue > 0 || normalRedeemedPoints > 0) {
      benefits.push({
        id: `${rpRedeemedBenefitPrefix}cash-${card.id}`,
        type: "Points Redeemed",
        valueType: "cash",
        label: hasPointSources && allocation.welcomePoints > 0
          ? "Earned Points Redeemed"
          : "Points Redeemed",
        amount: normalRedeemedValue,
        pointsAmount: normalRedeemedPoints,
      });
    }

    return { ...card, benefits };
  });
}

function normalizeSwipeCategory(category) {
  const normalized = String(category || "").trim().toLowerCase();
  if (normalized === "personal") return "personal";
  if (normalized === "reliance") return "reliance";
  return "business";
}

function getSwipeCategoryLabel(category) {
  const normalized = normalizeSwipeCategory(category);
  if (normalized === "personal") return "Personal";
  if (normalized === "reliance") return "Reliance";
  return "Business";
}

function normalizeLoungeVisit(visit) {
  const members = toNumber(visit.members);
  const perPerson = toNumber(visit.perPerson);
  const total = toNumber(visit.total || visit.valuePerPerson); // Migration fallback

  return {
    id: visit.id || createId(),
    cardId: visit.cardId || "",
    // Preserve explicit loungeType (including values like "Domestic_Golf" or "International_Restaurant");
    // fall back to "International"/"Domestic" for legacy entries that only used those values.
    loungeType: (typeof visit.loungeType === 'string' && visit.loungeType.trim() !== '')
      ? visit.loungeType
      : (visit.loungeType === "International" ? "International" : "Domestic"),
    accessMethod: normalizeLoungeAccessMethod(visit.accessMethod),
    airport: visit.airport || "",
    notes: String(visit.notes || "").trim(),
    members,
    perPerson,
    date: visit.date || "",
    total,
    createdAt: visit.createdAt || new Date().toISOString(),
  };
}

function normalizeLoungeAccessMethod(value) {
  const normalized = String(value || "").trim().toLowerCase();
  if (normalized === "credit card" || normalized === "creditcard") return "Credit Card";
  if (normalized === "priority pass" || normalized === "prioritypass") return "Priority Pass";
  if (normalized === "dreamfolks" || normalized === "dream folks") return "DreamFolks";
  return "";
}

function normalizeLoungeCardLimit(limit) {
  return {
    id: limit?.id || createId(),
    cardId: String(limit?.cardId || "").trim(),
    totalCreditCardVisits: String(limit?.totalCreditCardVisits || "").trim(),
    totalPriorityPassDreamfolks: String(
      limit?.totalPriorityPassDreamfolks
      || limit?.priorityPassDreamfolksTotal
      || limit?.totalPriorityPassDreamfolksUsage
      || ""
    ).trim(),
    createdAt: limit?.createdAt || new Date().toISOString(),
    updatedAt: limit?.updatedAt || limit?.createdAt || new Date().toISOString(),
  };
}

function normalizeIntlTravelExpense(expense) {
  const rawExpenseType = String(expense?.expenseType || "Personal").trim() || "Personal";
  return {
    id: expense?.id || createId(),
    date: typeof expense?.date === "string" ? expense.date : "",
    category: String(expense?.category || "Other").trim() || "Other",
    description: String(expense?.description || expense?.merchant || "").trim(),
    currency: String(expense?.currency || expense?.localCurrency || "INR").trim().toUpperCase() || "INR",
    localAmount: toNumber(expense?.localAmount ?? expense?.foreignAmount),
    inrAmount: toNumber(expense?.inrAmount ?? expense?.inr),
    paymentMethod: String(expense?.paymentMethod || "Cash").trim() || "Cash",
    paymentSource: String(expense?.paymentSource || "").trim(),
    expenseType: rawExpenseType === "Friend" ? "Friends" : rawExpenseType,
    phase: String(expense?.phase || "On-trip").trim() || "On-trip",
    refundMethod: String(expense?.refundMethod || expense?.refundedBy || "").trim(),
    markupFee: toNumber(expense?.markupFee ?? expense?.fxFee),
    notes: String(expense?.notes || "").trim(),
    displayOrder: Number.isFinite(Number(expense?.displayOrder)) ? Number(expense.displayOrder) : null,
    manualBeforeId: String(expense?.manualBeforeId || "").trim(),
    manualAfterId: String(expense?.manualAfterId || "").trim(),
    manualOrder: Number.isFinite(Number(expense?.manualOrder)) ? Number(expense.manualOrder) : null,
    createdAt: expense?.createdAt || new Date().toISOString(),
  };
}

function normalizeIntlTravelConversion(conversion) {
  return {
    id: conversion?.id || createId(),
    date: typeof conversion?.date === "string" ? conversion.date : "",
    currency: String(conversion?.currency || "INR").trim().toUpperCase() || "INR",
    localAmount: toNumber(conversion?.localAmount ?? conversion?.amount),
    inrAmount: toNumber(conversion?.inrAmount ?? conversion?.inr),
    notes: String(conversion?.notes || "").trim(),
    createdAt: conversion?.createdAt || new Date().toISOString(),
  };
}

function normalizeIntlTravelTrip(trip) {
  return {
    id: trip?.id || createId(),
    destination: String(trip?.destination || trip?.name || "Untitled destination").trim() || "Untitled destination",
    notes: String(trip?.notes || "").trim(),
    createdAt: trip?.createdAt || new Date().toISOString(),
    expenses: Array.isArray(trip?.expenses) ? trip.expenses.map(normalizeIntlTravelExpense) : [],
    conversions: Array.isArray(trip?.conversions) ? trip.conversions.map(normalizeIntlTravelConversion) : [],
  };
}

function normalizePreviousAnnualFees(card) {
  const entries = [];

  if (Array.isArray(card.previousAnnualFees)) {
    card.previousAnnualFees.forEach((fee) => {
      entries.push({
        month: normalizeMonth(fee.month || fee.date || fee.previousFeeDate),
        amount: toNumber(fee.amount ?? fee.fee ?? fee.prevYearFee),
      });
    });
  }

  const legacyMonth = normalizeMonth(card.previousFeeDate || card.prevFeeDate || card.memberSince);
  const legacyAmount = toNumber(card.prevYearFee ?? card.prevFee);

  if (legacyMonth && legacyAmount > 0) {
    entries.push({
      month: legacyMonth,
      amount: legacyAmount,
    });
  }

  const byMonth = new Map();
  entries.forEach((fee) => {
    if (fee.month && fee.amount > 0) {
      byMonth.set(fee.month, fee);
    }
  });

  return Array.from(byMonth.values()).sort((a, b) => a.month.localeCompare(b.month));
}

function normalizeFutureAnnualFees(card) {
  const entries = [];

  if (Array.isArray(card.futureAnnualFees)) {
    card.futureAnnualFees.forEach((fee) => {
      entries.push({
        month: normalizeMonth(fee.month || fee.date || fee.futureFeeDate),
        amount: toNumber(fee.amount ?? fee.fee ?? fee.futureAnnualFee),
      });
    });
  }

  const legacyMonth = normalizeMonth(card.futureFeeDate || card.upcomingFeeDate);
  const legacyAmount = toNumber(card.futureAnnualFee ?? card.upcomingAnnualFee);

  if (legacyMonth && legacyAmount > 0) {
    entries.push({
      month: legacyMonth,
      amount: legacyAmount,
    });
  }

  const byMonth = new Map();
  entries.forEach((fee) => {
    if (fee.month && fee.amount > 0) {
      byMonth.set(fee.month, fee);
    }
  });

  return Array.from(byMonth.values()).sort((a, b) => a.month.localeCompare(b.month));
}

function togglePreviousFeeField() {
  if (els.previousFeeDateContainer) els.previousFeeDateContainer.style.display = "block";
  if (els.prevFeeContainer) els.prevFeeContainer.style.display = "block";
  if (els.previousFeeList) els.previousFeeList.style.display = "block";
  renderPreviousFeeList();
}

function loadSelectedPreviousFee() {
  const selectedMonth = normalizeMonth(els.previousFeeDate?.value);
  const fee = draftPreviousAnnualFees.find((item) => item.month === selectedMonth);

  if (els.prevYearFee) {
    els.prevYearFee.value = fee ? fee.amount : "";
  }

  renderPreviousFeeList();
}

function syncPreviousFeeFromForm() {
  const selectedMonth = normalizeMonth(els.previousFeeDate?.value);
  if (!selectedMonth) {
    renderPreviousFeeList();
    return;
  }

  const amount = toNumber(els.prevYearFee?.value);
  const existingIndex = draftPreviousAnnualFees.findIndex((fee) => fee.month === selectedMonth);

  if (amount > 0) {
    const fee = { month: selectedMonth, amount };
    if (existingIndex >= 0) {
      draftPreviousAnnualFees[existingIndex] = fee;
    } else {
      draftPreviousAnnualFees.push(fee);
    }
  } else if (existingIndex >= 0) {
    draftPreviousAnnualFees.splice(existingIndex, 1);
  }

  draftPreviousAnnualFees.sort((a, b) => a.month.localeCompare(b.month));
  renderPreviousFeeList();
}

function removePreviousFeeDraft(event) {
  const button = event.target.closest("[data-remove-previous-fee]");
  if (!button) return;

  const month = button.dataset.removePreviousFee;
  draftPreviousAnnualFees = draftPreviousAnnualFees.filter((fee) => fee.month !== month);

  if (normalizeMonth(els.previousFeeDate?.value) === month && els.prevYearFee) {
    els.prevYearFee.value = "";
  }

  renderPreviousFeeList();
}

function renderPreviousFeeList() {
  if (!els.previousFeeList) return;

  

  els.previousFeeList.innerHTML = `
    <div style="display:grid; gap:6px;">
      ${draftPreviousAnnualFees.map((fee) => `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border:1px solid #334155; border-radius:8px; background:#0f172a;">
          <span style="font-size:13px; color:#cbd5e1;">${escapeHtml(formatMonthYear(fee.month))}</span>
          <strong style="font-size:13px; color:#f8fafc;">${escapeHtml(formatMoney(fee.amount))}</strong>
          <button class="icon-button subtle" type="button" data-remove-previous-fee="${escapeAttribute(fee.month)}" title="Remove previous fee" aria-label="Remove previous fee" style="width:32px; min-height:32px;">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function toggleFutureFeeFields(show) {
  if (els.futureFeeDateContainer) {
    els.futureFeeDateContainer.style.display = "block";
  }

  if (els.futureAnnualFeeContainer) {
    els.futureAnnualFeeContainer.style.display = "block";
  }

  if (els.futureFeeList) {
    els.futureFeeList.style.display = "block";
  }

  if (!show) {
    if (els.futureFeeDate) els.futureFeeDate.value = "";
    if (els.futureAnnualFee) els.futureAnnualFee.value = "";
    draftFutureAnnualFees = [];
  }

  renderFutureFeeList();
}

function loadSelectedFutureFee() {
  const selectedMonth = normalizeMonth(els.futureFeeDate?.value);
  const fee = draftFutureAnnualFees.find((item) => item.month === selectedMonth);

  if (els.futureAnnualFee) {
    els.futureAnnualFee.value = fee ? fee.amount : "";
  }

  renderFutureFeeList();
}

function syncFutureFeeFromForm() {
  const selectedMonth = normalizeMonth(els.futureFeeDate?.value);
  if (!selectedMonth) {
    renderFutureFeeList();
    return;
  }

  const amount = toNumber(els.futureAnnualFee?.value);
  const existingIndex = draftFutureAnnualFees.findIndex((fee) => fee.month === selectedMonth);

  if (amount > 0) {
    const fee = { month: selectedMonth, amount };
    if (existingIndex >= 0) {
      draftFutureAnnualFees[existingIndex] = fee;
    } else {
      draftFutureAnnualFees.push(fee);
    }
  } else if (existingIndex >= 0) {
    draftFutureAnnualFees.splice(existingIndex, 1);
  }

  draftFutureAnnualFees.sort((a, b) => a.month.localeCompare(b.month));
  renderFutureFeeList();
}

function removeFutureFeeDraft(event) {
  const button = event.target.closest("[data-remove-future-fee]");
  if (!button) return;

  const month = button.dataset.removeFutureFee;
  draftFutureAnnualFees = draftFutureAnnualFees.filter((fee) => fee.month !== month);

  if (normalizeMonth(els.futureFeeDate?.value) === month && els.futureAnnualFee) {
    els.futureAnnualFee.value = "";
  }

  renderFutureFeeList();
}

function renderFutureFeeList() {
  if (!els.futureFeeList) return;

  

  els.futureFeeList.innerHTML = `
    <div style="display:grid; gap:6px;">
      ${draftFutureAnnualFees.map((fee) => `
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 10px; border:1px solid #334155; border-radius:8px; background:#0f172a;">
          <span style="font-size:13px; color:#cbd5e1;">${escapeHtml(formatMonthYear(fee.month))}</span>
          <strong style="font-size:13px; color:#f8fafc;">${escapeHtml(formatMoney(fee.amount))}</strong>
          <button class="icon-button subtle" type="button" data-remove-future-fee="${escapeAttribute(fee.month)}" title="Remove future fee" aria-label="Remove future fee" style="width:32px; min-height:32px;">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
            </svg>
          </button>
        </div>
      `).join("")}
    </div>
  `;
}

function scheduleVisualAssets(view = state.currentView) {
  const app = document.getElementById("app");
  if (!app || app.style.display === "none") return;

  app.dataset.visualAssetsView = view;
  app.removeAttribute("data-visual-assets-ready");

  const activate = () => {
    if (state.currentView !== view || app.style.display === "none") return;
    app.setAttribute("data-visual-assets-ready", "true");
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(activate, { timeout: 700 });
  } else {
    window.setTimeout(activate, 0);
  }
}

function showView(view) {
  const nextView = normalizeViewName(view);
  const previousView = state.currentView;
  state.currentView = nextView;
  sessionStorage.setItem("currentView", nextView);

  // Reset any expanded lists when switching views so UI always starts collapsed
  cardsAllExpanded = false;
  swipesAllExpanded = false;
  rpSpendsAllExpanded = false;
  loungeAllExpanded = false;
  intlTravelExpensesAllExpanded = false;
  // Remove any leftover load-more UI
  removeLoadMore();
  removeLoadMoreIn(els.swipesTable);
  removeLoadMoreIn(els.rpSpendsTable);
  removeLoadMoreIn(els.loungeTable);
  removeLoadMoreIn(els.intlTravelExpenseTable);

  if (els.dashboardView) els.dashboardView.style.display = nextView === "dashboard" ? "block" : "none";
  if (els.expensesView) els.expensesView.style.display = nextView === "expenses" ? "block" : "none";
  if (els.toolsView) els.toolsView.style.display = nextView === "tools" ? "block" : "none";
  if (els.portfolioView) els.portfolioView.style.display = nextView === "portfolio" ? "block" : "none";
  if (els.walletView) els.walletView.style.display = nextView === "wallet" ? "block" : "none";
  if (els.swipesView) els.swipesView.style.display = nextView === "swipes" ? "block" : "none";
  if (els.rpSpendsView) els.rpSpendsView.style.display = nextView === "rpSpends" ? "block" : "none";
  if (els.pprView) els.pprView.style.display = nextView === "ppr" ? "block" : "none";
  if (els.statementsView) els.statementsView.style.display = nextView === "statements" ? "block" : "none";
  if (els.loungeView) els.loungeView.style.display = nextView === "lounge" ? "block" : "none";
  if (els.intlTravelView) els.intlTravelView.style.display = nextView === "intlTravel" ? "block" : "none";
  if (els.interestIncomeView) els.interestIncomeView.style.display = nextView === "interestIncome" ? "block" : "none";
  if (els.investmentsView) els.investmentsView.style.display = nextView === "investments" ? "block" : "none";
  scheduleVisualAssets(nextView);
  updateAppHeaderTitle(nextView);
  updateWidgetActivityButton(nextView);
  syncActiveViewClasses();
  animateActiveView(nextView);

  if (nextView === "portfolio" && previousView !== "portfolio") {
    resetPortfolioFilters(false);
  }

  if (nextView === "swipes" && previousView !== "swipes") {
    resetSwipeFilters(false);
  }

  if (nextView === "rpSpends" && previousView !== "rpSpends") {
    resetRpSpendFilters(false);
  }

  if (nextView === "lounge" && previousView !== "lounge") {
    resetLoungeFilters(false);
  }

  if (nextView === "lounge") {
    ensureChartJsLoaded().catch((error) => console.warn(error.message));
  }

  if (nextView === "intlTravel") {
    if (previousView !== "intlTravel") {
      intlTravelDetailTripId = "";
      intlTravelFormOpen = false;
      intlTravelEditorReturnTripId = "";
      intlTravelEditingExpenseId = "";
      intlTravelEditingConversionId = "";
    }
  }

  // Hidden pages no longer redraw after every state change. Render the page
  // being opened now so its totals and records are always current.
  renderVisibleView(nextView, true);

  updateAppBackButton();
  updateScrollTopButton();

  window.scrollTo({ top: 0, behavior: shouldReduceMotion() ? "auto" : "smooth" });
}

function handleAiCommandSubmit(event) {
  event?.preventDefault();

  const query = els.aiCommandInput?.value.trim() || "";
  if (!query) {
    showToast("Type a search or command first.");
    return;
  }

  aiCommandQueue = aiCommandQueue
    .then(() => processAiCommand(query))
    .catch((error) => {
      console.error("AI command failed", error);
      showToast("Could not process that command.");
    });
}

async function processAiCommand(query) {
  const intent = interpretAiIntent(query);

  if (intent.action === "search") {
    await processAiReadOnlyCommand(intent);
    return;
  }

  if (intent.module === "swipes") {
    await processAiSwipeCommand(intent);
    return;
  }

  if (intent.module === "rpSpends") {
    await processAiRpCommand(intent);
    return;
  }

  if (intent.module === "lounge") {
    await processAiLoungeCommand(intent);
    return;
  }

  await processAiPortfolioCommand(intent);
}

function interpretAiIntent(query) {
  const normalized = normalizeAiText(query);
  const action = detectAiAction(normalized);
  const module = detectAiModule(normalized, action);
  const knowledge = buildAiKnowledgeBase();
  // Read-only searches must be resolved from the current query and current
  // application data.  A previously saved command must never turn a search
  // into a data-entry intent or leak its values into the search.
  const trainerHint = action === "search"
    ? { confidence: 0 }
    : inferAiTrainerHints(query);
  const cardMatch = resolveCardFromQuery(query, knowledge);
  const changeValues = extractAiChangeValues(query);
  const resolvedCard = cardMatch.card || (action === "search" ? null : trainerHint.card) || null;

  return {
    rawQuery: query,
    normalizedQuery: normalized,
    action,
    module: module || (action === "search" ? "portfolio" : trainerHint.module) || "portfolio",
    card: resolvedCard,
    cardCandidates: cardMatch.candidates,
    amount: changeValues.toAmount || extractAmount(query) || trainerHint.amount || 0,
    matchAmount: changeValues.fromAmount || 0,
    points: changeValues.toPoints || extractPoints(query) || trainerHint.points || 0,
    matchPoints: changeValues.fromPoints || 0,
    pointsValue: changeValues.toValue || extractAiMoneyValue(query) || trainerHint.pointsValue || 0,
    matchPointsValue: changeValues.fromValue || 0,
    pointsReceived: extractAiLabeledNumber(query, ["received", "credited", "earned"]) || 0,
    partnerName: extractPartnerName(query, resolvedCard, knowledge) || "",
    partnerTransferRatio: extractPartnerTransferRatio(query),
    pointsMetric: extractAiPointsMetric(normalized),
    category: extractSwipeCategory(query) || trainerHint.category || "",
    swipeType: extractSwipeType(query) || trainerHint.swipeType || "",
    financialYear: extractFinancialYear(query) || trainerHint.financialYear || "",
    spentFor: extractSpentFor(query, cardMatch.card || trainerHint.card, knowledge) || trainerHint.spentFor || "",
    productName: normalizeAiSpecificText(extractProductName(query, cardMatch.card || trainerHint.card, knowledge)) || trainerHint.productName || "",
    purchasedFrom: extractPurchasedFrom(query, cardMatch.card || trainerHint.card, knowledge) || trainerHint.purchasedFrom || "",
    loungeType: extractLoungeType(query) || trainerHint.loungeType || "",
    members: extractMembers(query) || trainerHint.members || 0,
    airport: extractAirport(query, cardMatch.card || trainerHint.card, knowledge) || trainerHint.airport || "",
    knowledge,
    trainerHint,
    queryKind: trainerHint.queryKind || "",
    metric: trainerHint.metric || "",
    intentLabel: trainerHint.intentLabel || "",
    scope: trainerHint.scope || "",
  };
}

function detectAiAction(normalizedQuery) {
  const hasSearchCue = /\b(tell me|show|search|find|list|display|view|inspect|check|review|lookup|look up|what(?:'s| is)?|how many|how much|where|which|total|balance|remaining|available)\b/.test(normalizedQuery) || /\b(this fy|current fy|this year|current year)\b/.test(normalizedQuery);
  // “Redeemed” is normally a search/filter word (for example, “show
  // redeemed points”), not an instruction to create a redemption.  Explicit
  // data-entry commands are still handled below, while numeric redemption
  // phrases fall through to the add heuristic.
  const hasAddCue = /\b(add|log|record|update|edit|change)\b/.test(normalizedQuery);
  if (/\b(update|edit|change)\b/.test(normalizedQuery)) return "update";
  if (/\b(add|log|record)\b/.test(normalizedQuery)) return "add";
  if (hasSearchCue && !hasAddCue) return "search";
  if (/\bswipe\b/.test(normalizedQuery) && /\d/.test(normalizedQuery) && !/\b(total|my|how many|show|search|fee|emi|fy|spend|spends|spent|balance|remaining|available)\b/.test(normalizedQuery)) return "add";
  if (/\blounge\b|\bvisit\b/.test(normalizedQuery) && (/\d+\s*members?\b/.test(normalizedQuery) || /\bworth\b/.test(normalizedQuery) || /\bvalue\b/.test(normalizedQuery)) && !hasSearchCue) return "add";
  if (/\b(points|miles)\b/.test(normalizedQuery) && /\d/.test(normalizedQuery) && !/\b(total|my|how many|show|search|fee|emi|fy|spend|spends|spent|balance|remaining|available)\b/.test(normalizedQuery)) return "add";
  return "search";
}

function detectAiModule(normalizedQuery, action) {
  const isPartnerTransfer = /\b(partner|airline|hotel|accor|marriott|emirates|miles transfer|points transfer)\b/.test(normalizedQuery)
    || (/\btransfer\b/.test(normalizedQuery) && (/\b(points?|miles?)\b/.test(normalizedQuery) || /\d+(?:\.\d+)?\s*:\s*\d+(?:\.\d+)?/.test(normalizedQuery)));
  if (isPartnerTransfer) return "rpSpends";
  if (/\b(lounge|visit|airport|golf|restaurant|spa|meet greet|transfer)\b/.test(normalizedQuery)) return "lounge";
  if (/\b(redeem|redeemed|redemption|voucher|miles|rp spend|reward spend|points spend|points spent|points received|purchased from|product)\b/.test(normalizedQuery)) return "rpSpends";
  if (/\b(swipe|swipes|spend|spends|spending|spent|expense|expenses|transaction|transactions|emi|full swipe|spent for|business|personal)\b/.test(normalizedQuery)) return "swipes";
  if (action === "add" && /\b(points|fee|annual|reward|rewards|membership rewards|mr)\b/.test(normalizedQuery)) return "portfolio";

  if (/\b(fee|annual fee|points|reward|rewards|membership rewards|mr|portfolio|benefit|card)\b/.test(normalizedQuery)) return "portfolio";
  return "portfolio";
}

function normalizeAiText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\bamex\b/g, "american express")
    .replace(/\bmr\b/g, "membership rewards")
    .replace(/\brewards?\b/g, "points")
    .replace(/\bcc\b/g, "credit card")
    .replace(/\bfy\s*([0-9]{2})\s*[-/ ]\s*([0-9]{2})\b/g, "fy $1 $2")
    .replace(/\bfy\s*([0-9]{2})\b/g, "fy $1 26")
    .replace(/[^a-z0-9.\s-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractAmount(text) {
  const match = String(text || "").match(/(?:^|[^\d])(\d[\d,]*(?:\.\d+)?)(?!\d)/);
  return match ? toNumber(match[1].replace(/,/g, "")) : 0;
}

function extractAiLabeledNumber(text, labels = []) {
  const labelPattern = labels.map((label) => escapeRegex(label)).join("|");
  if (!labelPattern) return 0;
  const match = String(text || "").match(new RegExp(`\\b(?:${labelPattern})\\b\\s*(?:is|of|=|:)?\\s*(?:₹|rs\\.?|inr\\s*)?([\\d,]+(?:\\.\\d+)?)`, "i"));
  return match ? toNumber(match[1].replace(/,/g, "")) : 0;
}

function extractAiChangeValues(text) {
  const normalized = normalizeAiText(text);
  const match = normalized.match(/(?:from|old|currently)\s+(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?)\s+(?:to|as|into)\s+(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?)/i)
    || normalized.match(/(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?)\s+(?:points?|miles?|spend|swipe|amount)\s+(?:to|as|into)\s+(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?)/i)
    || normalized.match(/\b(?:change|update|edit)\b.*?(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?).*?\bto\s+(?:₹|rs\.?|inr\s*)?([\d,]+(?:\.\d+)?)/i);
  if (!match) return { fromAmount: 0, toAmount: 0, fromPoints: 0, fromValue: 0 };

  const fromValue = toNumber(match[1].replace(/,/g, ""));
  const toValue = toNumber(match[2].replace(/,/g, ""));
  const before = normalized.slice(0, match.index || 0);
  const isPoints = /\b(points?|miles?)\b/.test(before.slice(-24)) || /\b(points?|miles?)\b/.test(match[0]);
  const isValue = /\b(value|worth|cash|amount|inr|rupees?)\b/.test(before.slice(-24)) || /\b(value|worth|cash|amount|inr|rupees?)\b/.test(match[0]);

  return {
    fromAmount: isPoints || isValue ? 0 : fromValue,
    toAmount: isPoints || isValue ? 0 : toValue,
    fromPoints: isPoints ? fromValue : 0,
    fromValue: isValue ? fromValue : 0,
    toPoints: isPoints ? toValue : 0,
    toValue: isValue ? toValue : 0,
  };
}

function extractAiMoneyValue(text) {
  return extractAiLabeledNumber(text, ["value", "worth", "cash", "amount", "monetary value"])
    || extractWorthValue(text);
}

function extractPartnerTransferRatio(text) {
  const match = String(text || "").match(/\b(\d+(?:\.\d+)?)\s*:\s*(\d+(?:\.\d+)?)\b/);
  return match ? `${match[1]}:${match[2]}` : "";
}

function extractPartnerName(text, card, knowledge = buildAiKnowledgeBase()) {
  const normalized = normalizeAiText(text);
  const knownPartner = Array.from(new Set(state.rpSpends
    .map((rpSpend) => String(rpSpend.partnerName || "").trim())
    .filter(Boolean)))
    .sort((a, b) => b.length - a.length)
    .find((partner) => normalized.includes(normalizeAiText(partner)));
  if (knownPartner) return knownPartner;

  const match = normalized.match(/\b(?:to|partner)\s+(.+?)(?=\s+(?:at|with|ratio|value|worth|from|using|for)\b|$)/i);
  if (!match) return "";

  const candidate = cleanAiResidual(stripKnownPhrases(match[1], [
    card?.name,
    card?.issuer,
    formatCardName(card),
    ...(knowledge?.phrases || []),
  ]));

  return /^(?:\d|points?|received|program)\b/.test(candidate) ? "" : candidate;
}

function extractAiPointsMetric(normalizedQuery) {
  if (/\b(unredeemed|available|remaining|balance)\b/.test(normalizedQuery)) return "unredeemed";
  if (/\b(received|credited|partner points|points earned)\b/.test(normalizedQuery)) return "received";
  if (/\b(used|spent|redeemed|deducted)\b/.test(normalizedQuery)) return "used";
  if (/\b(earned|added|credited to card)\b/.test(normalizedQuery)) return "earned";
  return "total";
}

function extractPoints(text) {
  const normalized = normalizeAiText(text);
  const worthMatch = normalized.match(/\bworth\s+(\d[\d,]*(?:\.\d+)?)\b/);
  if (worthMatch) return toNumber(worthMatch[1].replace(/,/g, ""));
  return extractAmount(text);
}

function extractWorthValue(text) {
  const normalized = normalizeAiText(text);
  const worthMatch = normalized.match(/\bworth\s+(\d[\d,]*(?:\.\d+)?)\b/);
  return worthMatch ? toNumber(worthMatch[1].replace(/,/g, "")) : 0;
}

function extractFinancialYear(text) {
  const parsed = parseFinancialYearLabel(text);
  if (parsed) return parsed;

  const normalized = normalizeAiText(text);
  if (/\b(this fy|current fy|this year|current year)\b/.test(normalized)) {
    return getCurrentFinancialYearLabel();
  }

  const match = String(text || "").match(/\bfy\s*(\d{2})\b/i);
  if (!match) return "";
  const start = match[1];
  const end = String((Number(start) + 1) % 100).padStart(2, "0");
  return `FY ${start}-${end}`;
}

function getAiFinancialYearOptions() {
  const current = getCurrentFinancialYearLabel();
  const match = current.match(/FY\s*(\d{2})-(\d{2})/i);
  if (!match) return [current];

  const start = Number(match[1]);
  return [-2, -1, 0, 1, 2].map((offset) => {
    const year = (start + offset + 100) % 100;
    const next = (year + 1) % 100;
    return `FY ${String(year).padStart(2, "0")}-${String(next).padStart(2, "0")}`;
  });
}

function extractSwipeCategory(text) {
  const normalized = normalizeAiText(text);
  if (/\bpersonal\b/.test(normalized)) return "personal";
  if (/\bbusiness\b/.test(normalized)) return "business";
  return "";
}

function extractSwipeType(text) {
  const normalized = normalizeAiText(text);
  if (/\bemi\b/.test(normalized)) return "E";
  if (/\bfull swipe\b/.test(normalized) || /\bfull\b/.test(normalized)) return "F";
  return "";
}

function extractMembers(text) {
  const normalized = normalizeAiText(text);
  const match = normalized.match(/(\d+(?:\.\d+)?)\s*members?\b/);
  return match ? Math.max(1, Math.round(toNumber(match[1]))) : 0;
}

function extractLoungeType(text) {
  const normalized = normalizeAiText(text);
  if (/\binternational\b/.test(normalized)) return "International";
  if (/\bdomestic\b/.test(normalized)) return "Domestic";
  if (/\bgolf\b/.test(normalized)) return normalized.includes("international") ? "International_Golf" : "Domestic_Golf";
  if (/\brestaurant\b/.test(normalized)) return normalized.includes("international") ? "International_Restaurant" : "Domestic_Restaurant";
  if (/\bspa\b/.test(normalized)) return normalized.includes("international") ? "International_Spa" : "Domestic_Spa";
  if (/\bmeet greet\b/.test(normalized)) return "Meet_Greet";
  if (/\btransfer\b/.test(normalized)) return "Airport_Transfer";
  return "";
}

function extractResidualText(text, patterns) {
  let residual = ` ${String(text || "").trim()} `;
  patterns.forEach((pattern) => {
    residual = residual.replace(pattern, " ");
  });
  return residual.replace(/\s+/g, " ").trim();
}

function buildAiKnowledgeBase() {
  const phrases = [];
  const tokens = new Set();
  const tokenStopwords = new Set([
    "bank",
    "card",
    "credit",
    "debit",
    "finance",
    "financial",
    "limited",
    "ltd",
    "company",
    "co",
    "india",
    "indian",
    "visa",
    "mastercard",
    "express",
    "american",
    "reward",
    "rewards",
    "points",
    "membership",
    "cardholder",
  ]);
  const add = (value) => {
    const text = String(value || "").trim();
    if (!text) return;
    phrases.push(text);
    normalizeAiText(text)
      .split(" ")
      .filter((token) => token.length >= 3 && !tokenStopwords.has(token))
      .forEach((token) => tokens.add(token));
  };

  state.cards.forEach((card) => {
    add(card.name);
    add(card.issuer);
    add(formatCardName(card));
  });

  state.swipes.forEach((swipe) => {
    add(swipe.spentFor);
  });

  state.rpSpends.forEach((rpSpend) => {
    add(rpSpend.productName);
    add(rpSpend.purchasedFrom);
    add(rpSpend.partnerName);
  });

  state.loungeVisits.forEach((visit) => {
    add(visit.airport);
    add(visit.loungeType);
  });

  return {
    phrases: Array.from(new Set(phrases))
      .sort((a, b) => b.length - a.length),
    tokens: Array.from(tokens)
      .sort((a, b) => b.length - a.length),
  };
}

function normalizeAiTrainer(trainer) {
  const examples = Array.isArray(trainer?.examples)
    ? trainer.examples
        .map((example) => ({
          query: String(example?.query || "").trim(),
          normalizedQuery: String(example?.normalizedQuery || normalizeAiText(example?.query || "")).trim(),
          action: String(example?.action || "").trim(),
          module: String(example?.module || "").trim(),
          queryKind: String(example?.queryKind || "").trim(),
          metric: String(example?.metric || "").trim(),
          intentLabel: String(example?.intentLabel || "").trim(),
          scope: String(example?.scope || "").trim(),
          cardId: String(example?.cardId || "").trim(),
          cardLabel: String(example?.cardLabel || "").trim(),
          category: String(example?.category || "").trim(),
          swipeType: String(example?.swipeType || "").trim(),
          financialYear: String(example?.financialYear || "").trim(),
          spentFor: String(example?.spentFor || "").trim(),
          productName: String(example?.productName || "").trim(),
          purchasedFrom: String(example?.purchasedFrom || "").trim(),
          loungeType: String(example?.loungeType || "").trim(),
          airport: String(example?.airport || "").trim(),
          members: toNumber(example?.members),
          points: toNumber(example?.points),
          matchPoints: toNumber(example?.matchPoints),
          pointsValue: toNumber(example?.pointsValue),
          matchPointsValue: toNumber(example?.matchPointsValue),
          pointsReceived: toNumber(example?.pointsReceived),
          amount: toNumber(example?.amount),
          matchAmount: toNumber(example?.matchAmount),
          partnerName: String(example?.partnerName || "").trim(),
          partnerTransferRatio: String(example?.partnerTransferRatio || "").trim(),
          pointsMetric: String(example?.pointsMetric || "").trim(),
          createdAt: example?.createdAt || new Date().toISOString(),
        }))
        // Search history is not training data.  Ignore any older read-only
        // examples that may already exist in a saved Firebase document.
        .filter((example) => example.normalizedQuery && example.action !== "search" && example.queryKind !== "readonly")
    : [];

  return {
    examples: examples.slice(-200),
    statementProfiles: Array.isArray(trainer?.statementProfiles)
      ? trainer.statementProfiles.map((profile) => ({
          id: String(profile?.id || createId()),
          cardId: String(profile?.cardId || "").trim(),
          fileName: String(profile?.fileName || "").trim(),
          fileType: String(profile?.fileType || "").trim(),
          fileSize: toNumber(profile?.fileSize),
          earnRules: String(profile?.earnRules || "").trim(),
          exclusions: String(profile?.exclusions || "").trim(),
          createdAt: profile?.createdAt || new Date().toISOString(),
        })).filter((profile) => profile.cardId && profile.fileName).slice(-100)
      : [],
    updatedAt: trainer?.updatedAt || "",
  };
}

function scoreAiTrainerExample(normalizedQuery, example) {
  const queryTokens = normalizedQuery.split(" ").filter(Boolean);
  const exampleTokens = example.normalizedQuery.split(" ").filter(Boolean);
  const querySet = new Set(queryTokens);
  let score = 0;

  if (!normalizedQuery || !example.normalizedQuery) return 0;
  if (normalizedQuery === example.normalizedQuery) score += 10;
  if (normalizedQuery.includes(example.normalizedQuery) || example.normalizedQuery.includes(normalizedQuery)) score += 5;

  exampleTokens.forEach((token) => {
    if (querySet.has(token)) score += 1;
  });

  if (example.cardLabel && normalizedQuery.includes(normalizeAiText(example.cardLabel))) score += 2;
  if (example.intentLabel && normalizedQuery.includes(normalizeAiText(example.intentLabel))) score += 3;
  if (example.scope && normalizedQuery.includes(normalizeAiText(example.scope))) score += 1;
  if (example.spentFor && normalizedQuery.includes(normalizeAiText(example.spentFor))) score += 2;
  if (example.productName && normalizedQuery.includes(normalizeAiText(example.productName))) score += 2;
  if (example.airport && normalizedQuery.includes(normalizeAiText(example.airport))) score += 2;
  if (example.loungeType && normalizedQuery.includes(normalizeAiText(example.loungeType))) score += 1;
  if (example.financialYear && normalizedQuery.includes(normalizeAiText(example.financialYear))) score += 1;
  if (example.category && normalizedQuery.includes(normalizeAiText(example.category))) score += 1;
  if (example.swipeType && normalizedQuery.includes(normalizeAiText(example.swipeType === "E" ? "emi" : "full swipe"))) score += 1;

  return score;
}

function inferAiTrainerHints(query, trainer = state.aiTrainer) {
  const normalizedQuery = normalizeAiText(query);
  // Only confirmed add/update commands are useful for filling command
  // defaults.  Historical read-only examples are intentionally ignored so
  // they cannot affect search results or data-entry parsing.
  const examples = Array.isArray(trainer?.examples)
    ? trainer.examples.filter((example) => example?.action === "add" || example?.action === "update")
    : [];

  if (!normalizedQuery || !examples.length) {
    return { confidence: 0 };
  }

  const best = examples
    .map((example) => ({
      ...example,
      score: scoreAiTrainerExample(normalizedQuery, example),
    }))
    .sort((a, b) => b.score - a.score)[0];

  if (!best || best.score < 6) {
    return { confidence: best?.score || 0 };
  }

  const card = best.cardId ? getCardById(best.cardId) : findCardByLabel(best.cardLabel);

  return {
    confidence: best.score,
    action: best.action || "",
    module: best.module || "",
    queryKind: best.queryKind || "",
    metric: best.metric || "",
    intentLabel: best.intentLabel || "",
    scope: best.scope || "",
    card,
    cardId: best.cardId || card?.id || "",
    cardLabel: best.cardLabel || (card ? formatCardName(card) : ""),
    category: best.category || "",
    swipeType: best.swipeType || "",
    financialYear: best.financialYear || "",
    spentFor: best.spentFor || "",
    productName: best.productName || "",
    purchasedFrom: best.purchasedFrom || "",
    loungeType: best.loungeType || "",
    airport: best.airport || "",
    members: best.members || 0,
    points: best.points || 0,
    matchPoints: best.matchPoints || 0,
    pointsValue: best.pointsValue || 0,
    matchPointsValue: best.matchPointsValue || 0,
    pointsReceived: best.pointsReceived || 0,
    amount: best.amount || 0,
    matchAmount: best.matchAmount || 0,
    partnerName: best.partnerName || "",
    partnerTransferRatio: best.partnerTransferRatio || "",
    pointsMetric: best.pointsMetric || "",
  };
}

function recordAiTrainingExample(resolved, savedRecord) {
  const query = String(resolved?.rawQuery || "").trim();
  if (!query || !["add", "update"].includes(resolved?.action)) return;

  const normalizedQuery = normalizeAiText(query);
  if (!normalizedQuery) return;

  const card = resolved.card || (savedRecord?.cardId ? getCardById(savedRecord.cardId) : null);
  const example = normalizeAiTrainer({
    examples: [
      {
        query,
        normalizedQuery,
        action: resolved.action || "",
        module: resolved.module || "",
        cardId: card?.id || resolved.cardId || savedRecord?.cardId || "",
        cardLabel: card ? formatCardName(card) : resolved.cardLabel || "",
        category: normalizeSwipeCategory(resolved.category || savedRecord?.category || ""),
        swipeType: resolved.swipeType || savedRecord?.type || "",
        financialYear: normalizeFinancialYear(resolved.financialYear || savedRecord?.financialYear || ""),
        spentFor: String(resolved.spentFor || savedRecord?.spentFor || "").trim(),
        productName: String(resolved.productName || savedRecord?.productName || "").trim(),
        purchasedFrom: String(resolved.purchasedFrom || savedRecord?.purchasedFrom || "").trim(),
        loungeType: String(resolved.loungeType || savedRecord?.loungeType || "").trim(),
        airport: String(resolved.airport || savedRecord?.airport || "").trim(),
        members: toNumber(resolved.members || savedRecord?.members),
        points: toNumber(resolved.points || savedRecord?.points),
        matchPoints: toNumber(resolved.matchPoints),
        pointsValue: toNumber(resolved.pointsValue || savedRecord?.pointsValue),
        matchPointsValue: toNumber(resolved.matchPointsValue),
        pointsReceived: toNumber(resolved.pointsReceived || savedRecord?.pointsReceived),
        amount: toNumber(resolved.amount || savedRecord?.amount),
        matchAmount: toNumber(resolved.matchAmount),
        partnerName: String(resolved.partnerName || savedRecord?.partnerName || "").trim(),
        partnerTransferRatio: String(resolved.partnerTransferRatio || savedRecord?.partnerTransferRatio || "").trim(),
        pointsMetric: String(resolved.pointsMetric || "").trim(),
        createdAt: new Date().toISOString(),
      },
    ],
    updatedAt: new Date().toISOString(),
  });

  const key = `${example.examples[0].normalizedQuery}|${example.examples[0].action}|${example.examples[0].module}`;
  const existingIndex = state.aiTrainer.examples.findIndex((item) => `${item.normalizedQuery}|${item.action}|${item.module}` === key);
  if (existingIndex >= 0) {
    state.aiTrainer.examples[existingIndex] = example.examples[0];
  } else {
    state.aiTrainer.examples.push(example.examples[0]);
  }

  state.aiTrainer.examples = state.aiTrainer.examples
    .slice(-200);
  state.aiTrainer.updatedAt = example.updatedAt;
}

function getAiSuggestedSpentFor(card, category) {
  const targetCategory = normalizeSwipeCategory(category);
  const counts = new Map();

  state.swipes.forEach((swipe) => {
    if (targetCategory && normalizeSwipeCategory(swipe.category) !== targetCategory) return;
    if (card && swipe.cardId !== card.id) return;
    const spentFor = String(swipe.spentFor || "").trim();
    if (!spentFor) return;

    const key = normalizeAiText(spentFor);
    const entry = counts.get(key) || { text: spentFor, count: 0 };
    entry.count += 1;
    if (spentFor.length > entry.text.length) {
      entry.text = spentFor;
    }
    counts.set(key, entry);
  });

  return Array.from(counts.values())
    .sort((a, b) => b.count - a.count || a.text.localeCompare(b.text))
    .slice(0, 6)
    .map((entry) => entry.text);
}

function stripKnownPhrases(text, phrases) {
  let output = String(text || "");
  (phrases || []).forEach((phrase) => {
    if (!phrase) return;
    output = output.replace(new RegExp(`\\b${escapeRegex(phrase)}\\b`, "gi"), " ");
  });
  return output.replace(/\s+/g, " ").trim();
}

function normalizeAiFreeText(text, card, knowledge = buildAiKnowledgeBase()) {
  return cleanAiResidual(stripKnownPhrases(text, [
    card?.name,
    card?.issuer,
    formatCardName(card),
    ...(knowledge?.phrases || []),
    ...(knowledge?.tokens || []),
  ]));
}

function cleanAiResidual(text) {
  return String(text || "")
    .replace(/\b(add|update|edit|change|record|log|search|find|show|my|the|a|an|for|of|to|in|on|and)\b/gi, " ")
    .replace(/\b(swipe|swipes|emi|full swipe|business|personal|lounge|visit|airport|golf|restaurant|spa|meet greet|transfer|product|purchase|purchased from|rp spend|reward spend|redeem|redeemed|points|miles|fee|annual fee|membership rewards|mr|card|bank|inr|rs|rupee|rupees|usd|eur|gbp|cad|aud|sgd)\b/gi, " ")
    .replace(/\bfy\s*\d{2}(?:\s*[-/ ]\s*\d{2})?\b/gi, " ")
    .replace(/\d[\d,]*(?:\.\d+)?/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeAiSpecificText(value) {
  const text = String(value || "").trim();
  if (/^(spend|spends|reward spend|redemption|redeemed|points|miles|value|purchase|booking|at|to|using|with|partner)$/i.test(text)) return "";
  return text;
}

function extractSpentFor(text, card, knowledge = buildAiKnowledgeBase()) {
  const normalized = normalizeAiText(text);
  const explicit = normalized.match(/\b(?:spent for|for)\s+(.+?)(?=\s+(?:in\s+fy|fy\s*\d{2}|on|using|with|from|to)\b|$)/);
  const sourceText = explicit ? explicit[1] : text;
  const residual = stripKnownPhrases(sourceText, [
    card?.name,
    card?.issuer,
    formatCardName(card),
    ...(knowledge?.phrases || []),
  ]);
  const truncated = residual.replace(/\b(?:inr|rs|rupees?|usd|eur|gbp|cad|aud|sgd)\b.*$/i, " ")
    .replace(/\b(?:fy\s*\d{2}(?:\s*[-/ ]\s*\d{2})?)\b.*$/i, " ")
    .replace(/\b(?:card|bank|swipe|emi|business|personal)\b.*$/i, " ");

  return cleanAiResidual(extractResidualText(truncated, [
    /\b(spent for)\b/gi,
    /\b(add|update|edit|change|record|log|swipe|emi|full swipe|business|personal|FY\s*\d{2}(?:[-/ ]\d{2})?)\b/gi,
  ]));
}

function extractProductName(text, card, knowledge = buildAiKnowledgeBase()) {
  const residual = stripKnownPhrases(text, [
    card?.name,
    card?.issuer,
    formatCardName(card),
    ...(knowledge?.phrases || []),
  ]);
  return cleanAiResidual(extractResidualText(residual, [
    /\b(add|update|edit|change|record|log|redeem|redeemed|points|miles|worth|purchase|purchased from|rp spend|voucher)\b/gi,
    /\d[\d,]*(?:\.\d+)?/g,
    /\bFY\s*\d{2}(?:[-/ ]\d{2})?\b/gi,
  ]));
}

function extractPurchasedFrom(text, card, knowledge = buildAiKnowledgeBase()) {
  const normalized = normalizeAiText(text);
  const match = normalized.match(/\bpurchased from\s+(.+)$/);
  if (!match) return "";
  return cleanAiResidual(stripKnownPhrases(match[1], [card?.name, card?.issuer, formatCardName(card), ...(knowledge?.phrases || [])]));
}

function extractAirport(text, card, knowledge = buildAiKnowledgeBase()) {
  const residual = stripKnownPhrases(text, [
    card?.name,
    card?.issuer,
    formatCardName(card),
    ...(knowledge?.phrases || []),
  ]);
  return cleanAiResidual(extractResidualText(residual, [
    /\b(add|update|edit|change|record|log|lounge|visit|airport|golf|restaurant|spa|meet greet|transfer|domestic|international)\b/gi,
    /\d[\d,]*(?:\.\d+)?\s*members?\b/gi,
    /\d[\d,]*(?:\.\d+)?/g,
  ]));
}

function resolveCardFromQuery(query, knowledge = buildAiKnowledgeBase()) {
  const normalized = normalizeAiText(query);
  const cards = state.cards.slice();
  if (!cards.length) {
    return { card: null, candidates: [] };
  }

  const candidatePhrases = (knowledge?.phrases || []).filter((phrase) => String(phrase || "").length >= 3);
  const nameMatches = cards.filter((card) => {
    const cardName = normalizeAiText(card.name);
    const issuerName = normalizeAiText(card.issuer);
    return (cardName && normalized.includes(cardName)) || (issuerName && normalized.includes(issuerName));
  });
  if (nameMatches.length === 1) {
    return { card: nameMatches[0], candidates: nameMatches };
  }

  if (nameMatches.length > 1) {
    return { card: nameMatches[0], candidates: nameMatches };
  }

  return {
    card: null,
    candidates: cards
      .map((card) => {
        const matchingKnownPhrases = candidatePhrases.filter((phrase) => normalizeAiText(formatCardName(card)).includes(normalizeAiText(phrase)));
        return {
          card,
          score: scoreAiText(`${formatCardName(card)} ${card.issuer || ""} ${matchingKnownPhrases.join(" ")}`, query),
        };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || formatCardName(a.card).localeCompare(formatCardName(b.card)))
      .map((item) => item.card)
      .slice(0, 6),
  };
}

function scoreAiText(text, query) {
  const normalizedText = normalizeAiText(text);
  const normalizedQuery = normalizeAiText(query);
  if (!normalizedText || !normalizedQuery) return 0;

  let score = normalizedText.includes(normalizedQuery) ? 8 : 0;
  const tokens = normalizedQuery.split(" ").filter(Boolean);
  tokens.forEach((token) => {
    if (normalizedText.includes(token)) score += 1;
  });

  const numericQuery = normalizedQuery.replace(/[^0-9.]/g, "");
  if (numericQuery && normalizedText.includes(numericQuery)) {
    score += 2;
  }

  return score;
}

function buildAiSearchResults(query) {
  const cards = state.cards
    .map((card) => {
      const totals = getCardTotals(card);
      const text = [
        "card portfolio",
        card.name,
        card.issuer,
        card.notes,
        formatCardName(card),
        formatMoney(totals.fees),
        formatPoints(totals.points),
        formatMoney(totals.benefits),
        formatMoney(totals.net),
      ].join(" ");
      return { card, totals, score: scoreAiText(text, query) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.totals.points - a.totals.points)
    .slice(0, 6);

  const swipes = state.swipes
    .map((swipe) => {
      const card = getCardById(swipe.cardId);
      const text = [
        "swipe",
        formatCardName(card),
        swipe.category,
        swipe.type === "E" ? "emi" : "full swipe",
        swipe.financialYear,
        swipe.spentFor,
        formatMoney(swipe.amount),
      ].join(" ");
      return { swipe, card, score: scoreAiText(text, query) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || getSwipeCreatedTime(b.swipe) - getSwipeCreatedTime(a.swipe))
    .slice(0, 6);

  const rpSpends = state.rpSpends
    .map((rpSpend) => {
      const card = getRpSpendDisplayCard(rpSpend);
      const text = [
        "rp spend reward spend redemption",
        formatCardName(card),
        formatRpSourceName(rpSpend.cardId),
        rpSpend.productName,
        rpSpend.purchasedFrom,
        rpSpend.partnerName,
        rpSpend.partnerTransferRatio,
        rpSpend.points,
        rpSpend.redeemedPoints,
        rpSpend.pointsReceived,
        rpSpend.pointsValue,
        rpSpend.redemptionCharges,
        rpSpend.cardPaid,
        rpSpend.voucherPaid,
      ].join(" ");
      return { rpSpend, card, score: scoreAiText(text, query) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || getRpSpendPaidValue(b.rpSpend) - getRpSpendPaidValue(a.rpSpend))
    .slice(0, 6);

  const loungeVisits = state.loungeVisits
    .map((visit) => {
      const card = getCardById(visit.cardId);
      const text = [
        "lounge visit",
        formatCardName(card),
        visit.loungeType,
        visit.airport,
        visit.members,
        visit.perPerson,
        visit.total,
        visit.date,
      ].join(" ");
      return { visit, card, score: scoreAiText(text, query) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || toNumber(b.visit.total) - toNumber(a.visit.total))
    .slice(0, 6);

  return { cards, swipes, rpSpends, loungeVisits };
}

async function processAiReadOnlyCommand(intent) {
  const report = await resolveAiReadOnlyIntent(intent);
  if (!report) {
    showAiSearchResults(intent.rawQuery);
    return;
  }

  // Searching is read-only.  Do not write the query, its interpretation, or
  // any derived values into the portfolio or the local command trainer.
  showAiReadOnlyResults(report);
}

async function resolveAiReadOnlyIntent(intent) {
  const rawQuery = String(intent?.rawQuery || "").trim();
  const normalizedQuery = String(intent?.normalizedQuery || normalizeAiText(rawQuery)).trim();
  const trainerHint = intent?.trainerHint || {};
  const currentFY = getCurrentFinancialYearLabel();
  const detectedFY = extractFinancialYear(rawQuery) || trainerHint.financialYear || "";
  const requestedCurrentFY = /\b(this fy|current fy|this year|current year)\b/.test(normalizedQuery);
  const financialYear = detectedFY
    ? normalizeFinancialYear(detectedFY)
    : (requestedCurrentFY ? currentFY : "");
  const card = intent?.card || trainerHint.card || null;
  const swipeCategory = extractSwipeCategory(rawQuery) || trainerHint.category || "";
  const swipeType = extractSwipeType(rawQuery) || trainerHint.swipeType || "";
  const intentLabelCard = card ? formatCardName(card) : "";

  if (intent?.module === "rpSpends" || looksLikeRpReadOnlyQuery(normalizedQuery)) {
    return buildRpReadOnlyReport({
      intent,
      card,
      intentLabelCard,
      normalizedQuery,
    });
  }

  if (looksLikeLoungeReadOnlyQuery(normalizedQuery)) {
    return buildLoungeReadOnlyReport({
      intent,
      card,
      intentLabelCard,
      normalizedQuery,
      financialYear,
    });
  }

  if (looksLikePortfolioReadOnlyQuery(normalizedQuery)) {
    return buildPortfolioReadOnlyReport({
      intent,
      card,
      intentLabelCard,
      normalizedQuery,
      financialYear,
    });
  }

  if (looksLikeSwipeReadOnlyQuery(normalizedQuery)) {
    const requiresCard = /\b(card|specific card|this card|that card|my card)\b/.test(normalizedQuery) && !card;
    let resolvedCard = card;

    if (requiresCard) {
      resolvedCard = await promptForCard(intent, "Which card?");
      if (!resolvedCard) return null;
    }

    return buildSwipeReadOnlyReport({
      intent,
      card: resolvedCard,
      intentLabelCard: resolvedCard ? formatCardName(resolvedCard) : intentLabelCard,
      normalizedQuery,
      financialYear,
      swipeCategory,
      swipeType,
    });
  }

  return null;
}

function looksLikePortfolioReadOnlyQuery(normalizedQuery) {
  return /\b(annual fee|card fee|membership fee|total points|unredeemed points|membership rewards|mr points|points available|benefits?|cashback|statement credit|net profit|portfolio)\b/.test(normalizedQuery);
}

function looksLikeSwipeReadOnlyQuery(normalizedQuery) {
  return /\b(swipe|swipes|spend|spends|spending|expense|expenses|transaction|transactions|emi|full swipe|business spends?|personal spends?)\b/.test(normalizedQuery);
}

function looksLikeRpReadOnlyQuery(normalizedQuery) {
  return /\b(rp spend|reward points? spent|reward spend|points spend|points spent|points used|points value|points received|partner points|redeem|redeemed|voucher|purchase|partner|airline|hotel)\b/.test(normalizedQuery);
}

function looksLikeLoungeReadOnlyQuery(normalizedQuery) {
  // “Benefits” by itself is a portfolio metric.  It becomes a lounge query
  // only when the user also names a lounge/visit/access type.
  return /\b(lounge|lounges|visit|visits|airport lounge|priority pass|dreamfolks|golf|restaurant|spa|meet greet|airport transfer)\b/.test(normalizedQuery);
}

function buildPortfolioReadOnlyReport({ intent, card, intentLabelCard, normalizedQuery }) {
  const cardTotals = card ? getCardTotals(card) : null;
  const totals = card ? cardTotals : getTotals(state.cards);
  const hasFeeCue = /\b(annual fee|card fee|membership fee|fee)\b/.test(normalizedQuery);
  const hasBenefitCue = /\b(benefit|benefits|cashback|credit)\b/.test(normalizedQuery) && !hasFeeCue;
  const hasNetCue = /\b(net|profit|pl|p\/l)\b/.test(normalizedQuery);
  const hasPointsCue = /\b(total points|unredeemed points|points available|membership rewards|mr points|\bpoints\b|\bmiles\b)\b/.test(normalizedQuery) && !hasFeeCue && !hasBenefitCue && !hasNetCue;
  const metricKey = hasFeeCue ? "portfolio.fees" : hasBenefitCue ? "portfolio.benefits" : hasNetCue ? "portfolio.net" : "portfolio.points";

  let primaryValue = formatPoints(totals.points);
  let primaryMeta = `${state.cards.length} ${state.cards.length === 1 ? "card" : "cards"} in portfolio`;
  let intentLabel = "Total unredeemed points";
  let sectionsHtml = "";

  if (hasFeeCue) {
    primaryValue = formatMoney(totals.fees);
    primaryMeta = card ? `Fee total for ${intentLabelCard}` : "Fee total across all cards";
    intentLabel = card ? `${intentLabelCard} annual fee` : "Total annual fees";
    sectionsHtml = buildPortfolioCardBreakdownHtml(card ? [card] : state.cards, "fees");
  } else if (hasBenefitCue) {
    primaryValue = formatMoney(totals.benefits);
    primaryMeta = card ? `Benefit value for ${intentLabelCard}` : "Benefit value across all cards";
    intentLabel = card ? `${intentLabelCard} benefits` : "Total benefits";
    sectionsHtml = buildPortfolioCardBreakdownHtml(card ? [card] : state.cards, "benefits");
  } else if (hasNetCue) {
    primaryValue = formatMoney(totals.net);
    primaryMeta = card ? `Net for ${intentLabelCard}` : "Net across all cards";
    intentLabel = card ? `${intentLabelCard} net value` : "Portfolio net value";
    sectionsHtml = buildPortfolioCardBreakdownHtml(card ? [card] : state.cards, "net");
  } else if (hasPointsCue) {
    primaryValue = formatPoints(totals.points);
    primaryMeta = card ? `Point total for ${intentLabelCard}` : "Unredeemed points across all cards";
    intentLabel = card ? `${intentLabelCard} total points` : "Total unredeemed points";
    sectionsHtml = buildPortfolioCardBreakdownHtml(card ? [card] : state.cards, "points");
  }

  return {
    title: "Credit Card Portfolio",
    subtitle: card ? `${intentLabelCard}` : "Using existing portfolio totals only",
    metricKey,
    queryKind: "readonly",
    intentLabel,
    scopeLabel: card ? intentLabelCard : "all cards",
    primaryValue,
    primaryMeta,
    interpretation: card ? `Exact portfolio data for ${intentLabelCard}.` : "Exact totals from saved portfolio data.",
    sectionsHtml,
  };
}

function buildSwipeReadOnlyReport({ intent, card, intentLabelCard, normalizedQuery, financialYear, swipeCategory, swipeType }) {
  const category = swipeCategory ? normalizeSwipeCategory(swipeCategory) : "";
  const type = swipeType === "E" ? "E" : swipeType === "F" ? "F" : "";
  const hasFyCue = Boolean(financialYear);
  const isCurrentFy = /\b(this fy|current fy|this year|current year)\b/.test(normalizedQuery) && !extractFinancialYear(normalizedQuery);
  const effectiveFY = financialYear || (isCurrentFy ? getCurrentFinancialYearLabel() : "");
  const matches = state.swipes.filter((swipe) => {
    if (card && swipe.cardId !== card.id) return false;
    if (effectiveFY && normalizeFinancialYear(swipe.financialYear) !== effectiveFY) return false;
    if (category && normalizeSwipeCategory(swipe.category) !== category) return false;
    if (type && swipe.type !== type) return false;
    return true;
  }).sort((a, b) => getSwipeCreatedTime(b) - getSwipeCreatedTime(a));

  const total = matches.reduce((sum, swipe) => sum + toNumber(swipe.amount), 0);
  const titleParts = [];
  if (intentLabelCard) titleParts.push(intentLabelCard);
  if (category) titleParts.push(getSwipeCategoryLabel(category).toLowerCase());
  if (type) titleParts.push(type === "E" ? "EMI" : "full swipe");
  if (effectiveFY) titleParts.push(effectiveFY);
  const intentLabel = titleParts.length ? `${titleParts.join(" ")} spends` : "Total swipe spends";
  const filtersLabel = [
    card ? intentLabelCard : "All cards",
    category ? getSwipeCategoryLabel(category) : "All categories",
    type ? (type === "E" ? "EMI" : "Full swipe") : "All swipe types",
    effectiveFY || (hasFyCue ? financialYear : "All FY"),
  ].filter(Boolean).join(" | ");

  return {
    title: "Swipes",
    subtitle: "Exact spend total from saved swipe records",
    metricKey: "swipes.total",
    queryKind: "readonly",
    intentLabel,
    scopeLabel: filtersLabel,
    primaryValue: formatMoney(total),
    primaryMeta: `${matches.length} matching ${matches.length === 1 ? "swipe" : "swipes"}`,
    interpretation: `Filtered by ${filtersLabel}.`,
    sectionsHtml: buildSwipeBreakdownHtml(matches),
  };
}

function buildRpReadOnlyReport({ intent, card, intentLabelCard, normalizedQuery }) {
  const wantsPointsUsed = intent?.pointsMetric === "used"
    || /\b(points used|points spent|how many points|total rp points|rp points)\b/.test(normalizedQuery);
  const wantsPointsReceived = intent?.pointsMetric === "received"
    || /\b(points received|partner points|credited|points earned)\b/.test(normalizedQuery)
    || (intent?.module === "rpSpends" && /\b(points?|miles?)\b/.test(normalizedQuery) && !/\b(value|cash|amount|spend|spent|redeem)\b/.test(normalizedQuery));
  const wantsPointsValue = /\b(points value|redeemed value|monetary value|value of points)\b/.test(normalizedQuery);
  const matches = state.rpSpends
    .filter((rpSpend) => !card || isRpSpendForCard(rpSpend, card.id))
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  const totalValue = matches.reduce((sum, rpSpend) => sum + getRpSpendPaidValue(rpSpend), 0);
  const totalPointsUsed = matches.reduce((sum, rpSpend) => sum + getRpSpendRedemptionAmount(rpSpend), 0);
  const totalPointsReceived = matches.reduce((sum, rpSpend) => sum + (isPartnerProgramRpSpend(rpSpend) ? getPartnerProgramPoints(rpSpend) : 0), 0);
  const totalPointsValue = matches.reduce((sum, rpSpend) => sum + toNumber(rpSpend.pointsValue), 0);

  const intentLabel = wantsPointsReceived
    ? (card ? `${intentLabelCard} partner points received` : "Total partner points received")
    : wantsPointsUsed
    ? (card ? `${intentLabelCard} RP points used` : "Total RP points used")
    : (card ? `${intentLabelCard} RP spend value` : "Total RP spend value");

  const primaryValue = wantsPointsReceived
    ? formatPoints(totalPointsReceived)
    : wantsPointsUsed
      ? formatPoints(totalPointsUsed)
      : wantsPointsValue
        ? formatMoney(totalPointsValue)
        : formatMoney(totalValue);

  return {
    title: "RP Spends",
    subtitle: "Exact RP spend totals from saved reward spends",
    metricKey: wantsPointsReceived ? "rp.pointsReceived" : wantsPointsUsed ? "rp.pointsUsed" : wantsPointsValue ? "rp.pointsValue" : "rp.value",
    queryKind: "readonly",
    intentLabel,
    scopeLabel: card ? intentLabelCard : "all RP spends",
    primaryValue,
    primaryMeta: wantsPointsReceived || wantsPointsUsed
      ? `${matches.length} matching ${matches.length === 1 ? "entry" : "entries"}`
      : `${matches.length} payment row${matches.length === 1 ? "" : "s"}`,
    interpretation: card ? `Filtered to ${intentLabelCard}.` : "Using all saved RP spend records.",
    sectionsHtml: buildRpBreakdownHtml(matches),
  };
}

function buildLoungeReadOnlyReport({ intent, card, intentLabelCard, normalizedQuery, financialYear }) {
  const requestedCurrentFY = /\b(this fy|current fy|this year|current year)\b/.test(normalizedQuery) && !extractFinancialYear(normalizedQuery);
  const effectiveFY = financialYear || (requestedCurrentFY ? getCurrentFinancialYearLabel() : "");
  const matches = state.loungeVisits
    .filter((visit) => {
      if (card && visit.cardId !== card.id) return false;
      if (effectiveFY && getFinancialYearLabelFromDate(visit.date) !== effectiveFY) return false;
      return true;
    })
    .sort((a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0));

  const total = matches.reduce((sum, visit) => sum + toNumber(visit.total), 0);
  const intentLabel = card
    ? `${intentLabelCard} lounge benefits`
    : "Total lounge benefits";
  const scopeLabel = [
    card ? intentLabelCard : "All cards",
    effectiveFY || "All dates",
  ].join(" | ");

  return {
    title: "Lounge Benefits",
    subtitle: "Exact lounge value from saved lounge visit records",
    metricKey: "lounge.total",
    queryKind: "readonly",
    intentLabel,
    scopeLabel,
    primaryValue: formatMoney(total),
    primaryMeta: `${matches.length} lounge ${matches.length === 1 ? "visit" : "visits"}`,
    interpretation: effectiveFY ? `Filtered to ${effectiveFY}.` : "Using all saved lounge visit records.",
    sectionsHtml: buildLoungeBreakdownHtml(matches),
  };
}

function buildPortfolioCardBreakdownHtml(cards, field) {
  const rows = (cards || [])
    .map((card) => {
      const totals = getCardTotals(card);
      const valueNumber = field === "fees"
        ? toNumber(totals.fees)
        : field === "benefits"
          ? toNumber(totals.benefits)
          : field === "net"
            ? toNumber(totals.net)
            : toNumber(totals.points);
      if (field === "net" ? valueNumber === 0 : valueNumber <= 0) return "";

      const value = field === "fees"
        ? formatMoney(totals.fees)
        : field === "benefits"
          ? formatMoney(totals.benefits)
          : field === "net"
            ? formatMoney(totals.net)
            : formatPoints(totals.points);
      const meta = field === "fees"
        ? `Fees ${formatMoney(totals.fees)} | Benefits ${formatMoney(totals.benefits)} | Net ${formatMoney(totals.net)}`
        : field === "benefits"
          ? `Benefits ${formatMoney(totals.benefits)} | Points ${formatPoints(totals.points)}`
          : field === "net"
            ? `Net ${formatMoney(totals.net)} | Fees ${formatMoney(totals.fees)}`
            : `Points ${formatPoints(totals.points)} | Fees ${formatMoney(totals.fees)}`;
      return `
        <div class="ai-result-card">
          <strong>${escapeHtml(formatCardName(card))}</strong>
          <div class="ai-result-meta">${escapeHtml(meta)}</div>
          <div class="ai-result-meta">${escapeHtml(value)}</div>
          <div class="row-actions">
            <button type="button" class="ghost-button" data-ai-open="card-edit" data-card-id="${escapeAttribute(card.id)}">Open card</button>
          </div>
        </div>
      `;
    })
    .join("");

  return rows ? `
    <section class="ai-search-section">
      <h4>Card Breakdown</h4>
      <div class="ai-result-list">
        ${rows}
      </div>
    </section>
  ` : "";
}

function buildSwipeBreakdownHtml(swipes) {
  if (!swipes.length) {
    return `
      <section class="ai-search-section">
        <div class="empty-state">
          <h3>No matching swipes</h3>
          <p class="empty-copy">The filters are valid, but there are no saved swipe records for them.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="ai-search-section">
      <h4>Matching Swipes</h4>
      <div class="ai-result-list">
        ${swipes.slice(0, 8).map((swipe) => {
          const card = getCardById(swipe.cardId);
          return `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">${escapeHtml(swipe.financialYear)} | ${escapeHtml(getSwipeCategoryLabel(swipe.category))} | ${escapeHtml(swipe.type === "E" ? "EMI" : "Full Swipe")}</div>
              <div class="ai-result-meta">${escapeHtml(swipe.spentFor || "No spent-for note")} | ${escapeHtml(formatMoney(swipe.amount))}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="swipe-edit" data-swipe-id="${escapeAttribute(swipe.id)}">Open swipe</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function buildRpBreakdownHtml(rpSpends) {
  if (!rpSpends.length) {
    return `
      <section class="ai-search-section">
        <div class="empty-state">
          <h3>No matching RP spends</h3>
          <p class="empty-copy">There are no saved RP spend records for the selected filter.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="ai-search-section">
      <h4>Matching RP Spends</h4>
      <div class="ai-result-list">
        ${rpSpends.slice(0, 8).map((rpSpend) => {
          const card = getRpSpendDisplayCard(rpSpend);
          const pointsLabel = isPartnerProgramRpSpend(rpSpend)
            ? `Source ${formatPoints(getRpSpendRedemptionAmount(rpSpend))} | Received ${formatPoints(getPartnerProgramPoints(rpSpend))}`
            : `Points ${formatPoints(getRpSpendTotalPoints(rpSpend))}`;
          return `
            <div class="ai-result-card">
              <strong>${escapeHtml(card ? formatCardName(card) : formatRpSourceName(rpSpend.cardId))}</strong>
              <div class="ai-result-meta">${escapeHtml(rpSpend.productName || "Reward spend")} | ${escapeHtml(rpSpend.purchasedFrom || "Card / voucher")}</div>
              <div class="ai-result-meta">${escapeHtml(pointsLabel)} | Value ${escapeHtml(formatMoney(getRpSpendPaidValue(rpSpend)))}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="rp-edit" data-rp-id="${escapeAttribute(rpSpend.id)}">Open RP spend</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function isRpSpendForCard(rpSpend, cardId) {
  const targetCardId = String(cardId || "").trim();
  if (!targetCardId) return true;
  return rpSpend?.cardId === targetCardId
    || getRpSpendRedeemedSourceCardId(rpSpend) === targetCardId;
}

function getRpSpendDisplayCard(rpSpend) {
  const sourceCardId = getRpSpendRedeemedSourceCardId(rpSpend);
  return getCardById(sourceCardId) || getCardById(rpSpend?.cardId) || null;
}

function buildLoungeBreakdownHtml(visits) {
  if (!visits.length) {
    return `
      <section class="ai-search-section">
        <div class="empty-state">
          <h3>No matching lounge visits</h3>
          <p class="empty-copy">There are no saved lounge visit records for the selected filter.</p>
        </div>
      </section>
    `;
  }

  return `
    <section class="ai-search-section">
      <h4>Matching Lounge Visits</h4>
      <div class="ai-result-list">
        ${visits.slice(0, 8).map((visit) => {
          const card = getCardById(visit.cardId);
          return `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">${escapeHtml(visit.loungeType || "Lounge")} | ${escapeHtml(visit.airport || "Unknown airport")} | ${escapeHtml(String(visit.members || 1))} members</div>
              <div class="ai-result-meta">${escapeHtml(formatMoney(visit.total))} total${visit.date ? ` | ${escapeHtml(formatDateTime(visit.date))}` : ""}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="lounge-edit" data-lounge-id="${escapeAttribute(visit.id)}">Open visit</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function showAiReadOnlyResults(report) {
  openAiModal({
    mode: "search",
    title: report.title || "AI Search",
    subtitle: report.subtitle || "Exact results from application data",
    bodyHtml: `
      <div class="ai-search-results">
        <section class="ai-search-section">
          <h4>Interpreted Query</h4>
          <div class="ai-result-card">
            <strong>${escapeHtml(report.intentLabel || report.title || "Read-only query")}</strong>
            <div class="ai-result-meta">${escapeHtml(report.interpretation || "Using existing application data only.")}</div>
            <div class="ai-result-meta">${escapeHtml(report.scopeLabel || "")}</div>
          </div>
        </section>
        <section class="ai-search-section">
          <h4>Exact Result</h4>
          <div class="ai-result-card">
            <strong style="font-size: 1.4rem;">${escapeHtml(report.primaryValue || "0")}</strong>
            <div class="ai-result-meta">${escapeHtml(report.primaryMeta || "")}</div>
          </div>
        </section>
        ${report.sectionsHtml || ""}
      </div>
    `,
    footerHtml: `<button type="button" id="aiSearchCloseBtn" class="ghost-button">Close</button>`,
  });

  document.getElementById("aiSearchCloseBtn")?.addEventListener("click", () => closeAiModal());
}

function showAiSearchResults(query) {
  const results = buildAiSearchResults(query);
  const totalResults = results.cards.length + results.swipes.length + results.rpSpends.length + results.loungeVisits.length;

  const sections = [];

  if (results.cards.length) {
    sections.push(`
      <section class="ai-search-section">
        <h4>Credit Card Portfolio</h4>
        <div class="ai-result-list">
          ${results.cards.map(({ card, totals }) => `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">Fee ${escapeHtml(formatMoney(totals.fees))} | Points ${escapeHtml(formatPoints(totals.points))} | Benefits ${escapeHtml(formatMoney(totals.benefits))} | Net ${escapeHtml(formatMoney(totals.net))}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="card-edit" data-card-id="${escapeAttribute(card.id)}">Open card</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `);
  }

  if (results.swipes.length) {
    sections.push(`
      <section class="ai-search-section">
        <h4>Swipes</h4>
        <div class="ai-result-list">
          ${results.swipes.map(({ swipe, card }) => `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">${escapeHtml(swipe.financialYear)} | ${escapeHtml(getSwipeCategoryLabel(swipe.category))} | ${escapeHtml(swipe.type === "E" ? "EMI" : "Full Swipe")} | ${escapeHtml(swipe.spentFor || "No spent-for note")}</div>
              <div class="ai-result-meta">${escapeHtml(formatMoney(swipe.amount))}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="swipe-edit" data-swipe-id="${escapeAttribute(swipe.id)}">Open swipe</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `);
  }

  if (results.rpSpends.length) {
    sections.push(`
      <section class="ai-search-section">
        <h4>RP Spends</h4>
        <div class="ai-result-list">
          ${results.rpSpends.map(({ rpSpend, card }) => `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">${escapeHtml(rpSpend.productName || "Reward spend")} | ${escapeHtml(rpSpend.purchasedFrom || "Card / voucher")} </div>
              <div class="ai-result-meta">${escapeHtml(isPartnerProgramRpSpend(rpSpend) ? `Source ${formatPoints(getRpSpendRedemptionAmount(rpSpend))} | Received ${formatPoints(getPartnerProgramPoints(rpSpend))}` : `Points ${formatPoints(getRpSpendTotalPoints(rpSpend))}`)} | Value ${escapeHtml(formatMoney(getRpSpendPaidValue(rpSpend)))}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="rp-edit" data-rp-id="${escapeAttribute(rpSpend.id)}">Open RP spend</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `);
  }

  if (results.loungeVisits.length) {
    sections.push(`
      <section class="ai-search-section">
        <h4>Lounge Visits</h4>
        <div class="ai-result-list">
          ${results.loungeVisits.map(({ visit, card }) => `
            <div class="ai-result-card">
              <strong>${escapeHtml(formatCardName(card))}</strong>
              <div class="ai-result-meta">${escapeHtml(visit.loungeType || "Lounge")} | ${escapeHtml(visit.airport || "Unknown airport")} | ${escapeHtml(String(visit.members || 1))} members</div>
              <div class="ai-result-meta">${escapeHtml(formatMoney(visit.total))} total | ${escapeHtml(visit.date ? formatDateTime(visit.date) : "")}</div>
              <div class="row-actions">
                <button type="button" class="ghost-button" data-ai-open="lounge-edit" data-lounge-id="${escapeAttribute(visit.id)}">Open visit</button>
              </div>
            </div>
          `).join("")}
        </div>
      </section>
    `);
  }

  if (!totalResults) {
    sections.push(`
      <div class="empty-state">
        <h3>No direct matches</h3>
        <p class="empty-copy">Try a card name, bank name, module keyword, or one of the examples below.</p>
      </div>
    `);
  }

  openAiModal({
    mode: "search",
    title: "Search Results",
    subtitle: `${totalResults} match${totalResults === 1 ? "" : "es"} for "${query}"`,
    bodyHtml: `<div class="ai-search-results">${sections.join("")}</div>`,
    footerHtml: `<button type="button" id="aiSearchCloseBtn" class="ghost-button">Close</button>`,
  });

  document.getElementById("aiSearchCloseBtn")?.addEventListener("click", () => closeAiModal());
}

function openStatementTrainingModal() {
  const cardOptions = state.cards
    .slice()
    .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b), "en", { sensitivity: "base" }))
    .map((card) => `<option value="${escapeAttribute(card.id)}">${escapeHtml(formatCardName(card))}</option>`)
    .join("");
  if (!cardOptions) {
    showToast("Add the card first, then parse its statement.");
    return;
  }
  statementParseSession = null;
  openAiModal({
    mode: "statementTraining",
    title: "Parse card statement",
    subtitle: "Review eligible transactions, verify the card-specific point estimate, then add reviewed points to this card’s Unredeemed Points. Transactions are never added to Swipes.",
    bodyHtml: `
      <div class="statement-training-form">
        <label class="field"><span>Card <em>Required</em></span><select id="statementTrainingCard"><option value="">Select card</option>${cardOptions}</select></label>
        <label class="field"><span>Statement file <em>Required</em></span><input id="statementTrainingFile" type="file" accept="application/pdf,.pdf" /><small>Searchable PDF statements only. Scanned PDFs and other formats are not supported yet.</small></label>
        <label class="field"><span>Previous statement reward balance (optional)</span><input id="statementPreviousRewardBalance" type="number" min="0" step="1" placeholder="Enter the prior closing points balance" /></label>
        <div class="statement-parser-actions"><button type="button" class="primary-button" id="parseStatementBtn">Parse for review</button><span id="statementParseStatus" role="status" aria-live="polite">The PDF is read on this device. Only reviewed point totals are saved; the document is not stored.</span></div>
        <section class="statement-parse-preview" id="statementParsePreview" hidden aria-live="polite"></section>
      </div>
    `,
    footerHtml: `<button type="button" class="ghost-button" data-statement-training-close>Close</button>`,
  });
  document.getElementById("statementTrainingCard")?.addEventListener("change", () => {
    statementParseSession = null;
    const preview = document.getElementById("statementParsePreview");
    const status = document.getElementById("statementParseStatus");
    if (preview) {
      preview.hidden = true;
      preview.replaceChildren();
    }
    if (status) status.textContent = "Card changed. Parse the statement again to use that card’s earning rules.";
  });
  document.getElementById("statementTrainingFile")?.addEventListener("change", () => {
    statementParseSession = null;
    const preview = document.getElementById("statementParsePreview");
    const status = document.getElementById("statementParseStatus");
    if (preview) {
      preview.hidden = true;
      preview.replaceChildren();
    }
    if (status) status.textContent = "Ready to parse locally. Credits, GST, EMI Principal, Processing Fee, and this card’s configured exclusions will be excluded.";
  });
  document.getElementById("statementPreviousRewardBalance")?.addEventListener("input", () => {
    if (statementParseSession) renderStatementParsePreview();
  });
  document.getElementById("parseStatementBtn")?.addEventListener("click", () => {
    parseStatementFromTrainingModal().catch((error) => {
      console.error("Unable to parse card statement", error);
      const status = document.getElementById("statementParseStatus");
      if (status) status.textContent = error.message || "Could not parse this statement.";
    });
  });
  document.querySelector("[data-statement-training-close]")?.addEventListener("click", () => closeAiModal());
}

function openAiSearchModal() {
  openAiModal({
    mode: "search",
    title: "AI search",
    subtitle: "Search your portfolio. This view is read-only.",
    bodyHtml: `
      <form id="aiSearchModalForm" class="ai-search-modal-form">
        <label class="field" for="aiSearchModalInput">
          <span>Search your cards, points, or recorded activity</span>
          <input id="aiSearchModalInput" type="search" autocomplete="off" placeholder="e.g. unredeemed points on Axis Atlas" />
        </label>
        <p id="aiSearchModalStatus" role="status" aria-live="polite"></p>
      </form>
    `,
    footerHtml: `<button type="button" class="ghost-button" data-ai-search-close>Close</button><button type="submit" class="primary-button" form="aiSearchModalForm">Search</button>`,
  });
  const form = document.getElementById("aiSearchModalForm");
  const input = document.getElementById("aiSearchModalInput");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const query = input?.value.trim() || "";
    const status = document.getElementById("aiSearchModalStatus");
    if (!query) {
      if (status) status.textContent = "Enter a search query.";
      input?.focus();
      return;
    }
    const intent = interpretAiIntent(query);
    if (intent.action !== "search") {
      if (status) status.textContent = "AI search is read-only. Enter a question about existing portfolio data.";
      input?.focus();
      return;
    }
    closeAiModal();
    try {
      await processAiReadOnlyCommand(intent);
    } catch (error) {
      console.error("AI search failed", error);
      showToast(error.message || "Could not complete the search.");
    }
  });
  document.querySelector("[data-ai-search-close]")?.addEventListener("click", () => closeAiModal());
  input?.focus();
}

let statementPdfJsPromise = null;

function loadStatementPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (statementPdfJsPromise) return statementPdfJsPromise;

  statementPdfJsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.async = true;
    script.addEventListener("load", () => {
      if (!window.pdfjsLib) {
        reject(new Error("The local PDF parser did not initialize."));
        return;
      }
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      resolve(window.pdfjsLib);
    }, { once: true });
    script.addEventListener("error", () => {
      statementPdfJsPromise = null;
      reject(new Error("Could not load the local PDF parser. Check your internet connection and retry."));
    }, { once: true });
    document.head.appendChild(script);
  });

  return statementPdfJsPromise;
}

function parseCardStatementItems(items) {
  const rowsByPageAndY = new Map();
  items.forEach((item) => {
    const text = String(item.text || "").trim();
    if (!text) return;
    const y = Math.round(Number(item.y) * 2) / 2;
    const page = Number(item.page) || 1;
    const key = `${page}:${y}`;
    if (!rowsByPageAndY.has(key)) rowsByPageAndY.set(key, []);
    rowsByPageAndY.get(key).push({ x: Number(item.x) || 0, y, page, text });
  });

  const lines = [...rowsByPageAndY.values()]
    .map((rowItems) => ({ page: rowItems[0].page, y: rowItems[0].y, items: rowItems.sort((a, b) => a.x - b.x) }))
    .sort((a, b) => a.page - b.page || b.y - a.y);
  const transactions = [];

  lines.forEach((line) => {
    const dateItem = line.items.find((item) => item.x < 70 && /^\d{2}[/-]\d{2}[/-]\d{4}$/.test(item.text));
    if (!dateItem) return;

    const amountItem = line.items.find((item) => /\b\d[\d,]*\.\d{2}\s*(?:Cr|Dr)\b/i.test(item.text));
    if (!amountItem) return;
    const amountMatch = amountItem.text.match(/([\d,]+\.\d{2})\s*(Cr|Dr)\b/i);
    if (!amountMatch) return;

    const transactionDate = parseStatementDate(dateItem.text);
    if (!transactionDate) return;

    const description = line.items
      .filter((item) => item.x >= 70 && item.x < 350)
      .map((item) => item.text)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    if (!description) return;

    const bankCategory = line.items
      .filter((item) => item.x >= 350 && item.x < 510)
      .map((item) => item.text)
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    const direction = amountMatch[2].toLocaleUpperCase();
    const amount = Number(amountMatch[1].replace(/,/g, ""));
    const mandatoryExclusion = getStatementTransactionExclusion(description, direction);
    const isPaymentReceived = isCardPaymentReceived(description, direction);

    transactions.push({
      date: transactionDate,
      description,
      bankCategory: isPaymentReceived ? "Payment Received" : bankCategory,
      amount,
      direction,
      include: !mandatoryExclusion,
      exclusionReason: mandatoryExclusion,
      page: Number(line.items[0]?.page) || 0,
    });
  });

  // Issuers such as HDFC, HSBC, ICICI, and IDFC use alternate date, amount,
  // and debit/credit conventions. Keep the original parser first, then use
  // the flexible pass only when no rows were found.
  if (!transactions.length) transactions.push(...parseFlexibleStatementLines(lines));

  const rewardBalance = parseStatementRewardBalance(items);
  return {
    transactions,
    rewardBalance,
    financialSummary: parseStatementFinancialSummary(items),
    statementPeriod: parseStatementPeriod(items),
  };
}

function parseFlexibleStatementLines(lines) {
  const transactions = [];
  lines.forEach((line) => {
    const lineText = line.items.map((item) => item.text).join(" ").replace(/\s+/g, " ").trim();
    const dateMatch = lineText.match(/\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}(?:\s*[|,]?\s*\d{1,2}:\d{2})?\b|\b\d{1,2}[/-](?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[/-]\d{2,4}\b|\b\d{1,2}\s*[/-]?\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*,?\s*['’]?\s*\d{2,4}\b|\b\d{1,2}(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/i);
    if (!dateMatch) return;
    const amountMatches = [...lineText.matchAll(/(?:₹|Rs\.?|C|r|`)?\s*([\d,]+\.\d{2})\s*(Cr|Dr|CR|DR)?\b/g)];
    if (!amountMatches.length) return;
    const amountMatch = amountMatches[amountMatches.length - 1];
    const amount = Number(amountMatch[1].replace(/,/g, ""));
    const transactionDate = parseStatementDate(dateMatch[0]);
    if (!Number.isFinite(amount) || amount <= 0 || !transactionDate) return;

    let description = lineText
      .replace(dateMatch[0], " ")
      .replace(amountMatch[0], " ")
      .replace(/\b(?:CR|DR)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!description || /^(?:date|transaction|statement|page|total amount due)$/i.test(description)) return;

    const debitCreditLabel = description.match(/\b(Debit|Credit)\s*$/i)?.[1]?.toUpperCase();
    if (debitCreditLabel) description = description.replace(/\b(Debit|Credit)\s*$/i, "").trim();
    const explicitDirection = amountMatch[2]?.toUpperCase()
      || (debitCreditLabel === "CREDIT" ? "CR" : debitCreditLabel === "DEBIT" ? "DR" : undefined);
    const creditDescription = /payment|credit|refund|cashback|reversal|received|adjustment|reward redemption|transaction conversion into emi/i.test(description);
    const direction = explicitDirection || (creditDescription ? "CR" : "DR");
    const mandatoryExclusion = getStatementTransactionExclusion(description, direction);
    const isPaymentReceived = isCardPaymentReceived(description, direction);
    transactions.push({
      date: transactionDate,
      description,
      bankCategory: isPaymentReceived ? "Payment Received" : inferStatementBankCategory(description),
      amount,
      direction,
      include: !mandatoryExclusion,
      exclusionReason: mandatoryExclusion,
      page: Number(line.items[0]?.page) || 0,
    });
  });
  return deduplicateStatementTransactions(transactions);
}

function deduplicateStatementTransactions(transactions) {
  const seen = new Set();
  return transactions.filter((transaction) => {
    const key = [transaction.date, transaction.description, transaction.amount, transaction.direction].join("|").toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function inferStatementBankCategory(description) {
  const value = String(description || "").toLowerCase();
  if (/hotel|resort|airbnb|ibibo|travel|railway|flight|air india|indigo/.test(value)) return "Travel";
  if (/restaurant|swiggy|zomato|dining|food|starbucks|shawarma/.test(value)) return "Dining";
  if (/hospital|medical|pharmacy|apollo/.test(value)) return "Medical";
  if (/jewell|tanishq|titan/.test(value)) return "Jewellery";
  if (/grocery|bazaar|supermarket/.test(value)) return "Grocery";
  if (/utility|telecom|mobile|electric|broadband/.test(value)) return "Utility";
  return "";
}

function getStatementRuleExclusion(transaction, earningRules) {
  const mandatory = getStatementTransactionExclusion(transaction.description, transaction.direction);
  if (mandatory) return mandatory;
  const searchable = `${transaction.bankCategory || ""} ${transaction.description || ""}`.toLocaleLowerCase();
  const keyword = earningRules.exclusions.find((entry) => searchable.includes(entry.toLocaleLowerCase()));
  return keyword ? `Card exclusion: ${keyword}` : "";
}

function matchStatementCategoryRule(transaction, earningRules) {
  const searchable = `${transaction.bankCategory || ""} ${transaction.description || ""}`.toLocaleLowerCase();
  return earningRules.categories.find((rule) => searchable.includes(rule.match.toLocaleLowerCase())
    && (!rule.minAmount || toNumber(transaction.amount) >= rule.minAmount)) || null;
}

function getStatementCapPeriodKey(date, capPeriod) {
  if (capPeriod === "month") return String(date || "").slice(0, 7);
  if (capPeriod === "year") return String(date || "").slice(0, 4);
  return "statement";
}

function calculateStatementRewardPoints(transactions, rawEarningRules) {
  const earningRules = normalizeStatementEarningRules(rawEarningRules);
  const ruleUsage = new Map();
  let totalPoints = 0;
  const rows = Array(transactions.length);
  const chronologicalTransactions = transactions
    .map((transaction, index) => ({ transaction, index }))
    .sort((a, b) => a.transaction.date.localeCompare(b.transaction.date) || a.index - b.index);

  chronologicalTransactions.forEach(({ transaction, index }) => {
    const exclusionReason = getStatementRuleExclusion(transaction, earningRules);
    if (!transaction.include || exclusionReason || transaction.direction !== "DR") {
      rows[index] = { points: 0, basePoints: 0, bonusPoints: 0, exclusionReason };
      return;
    }
    if (
      earningRules.basePoints <= 0
      || (earningRules.baseRateType === "points_per_spend" && earningRules.baseSpend <= 0)
    ) {
      rows[index] = { points: null, basePoints: null, bonusPoints: null, exclusionReason: "" };
      return;
    }

    const calculateRatePoints = (amount) => earningRules.baseRateType === "percent_of_spend"
      ? amount * earningRules.basePoints / 100
      : Math.floor(amount / earningRules.baseSpend) * earningRules.basePoints;
    const basePoints = calculateRatePoints(transaction.amount);
    const accRewardsOnly = transaction.earningRuleId === "acc_rewards";
    const categoryRule = accRewardsOnly
      ? earningRules.categories.find((rule) => /\bacc\s+rewards?\b/i.test(rule.match))
      : earningRules.categories.find((rule) => rule.id === transaction.earningRuleId);
    if (accRewardsOnly && (!categoryRule || (categoryRule.rateMode !== "fixed_points_per_spend" && categoryRule.multiplier < 1))) {
      rows[index] = { points: null, basePoints: null, bonusPoints: null, exclusionReason: "Acc Rewards rule not configured" };
      return;
    }
    if (categoryRule?.rateMode === "fixed_points_per_spend") {
      const capPeriodKey = `${categoryRule.id}:${getStatementCapPeriodKey(transaction.date, categoryRule.capPeriod)}`;
      const usage = ruleUsage.get(capPeriodKey) || { spend: 0, points: 0 };
      const eligibleSpend = categoryRule.capSpend > 0
        ? Math.min(transaction.amount, Math.max(0, categoryRule.capSpend - usage.spend))
        : transaction.amount;
      const fixedRatePoints = categoryRule.rateSpend > 0
        ? Math.floor(eligibleSpend / categoryRule.rateSpend) * categoryRule.ratePoints
        : 0;
      const remainingPointCap = categoryRule.capPoints > 0
        ? Math.max(0, categoryRule.capPoints - usage.points)
        : fixedRatePoints;
      const fixedPoints = Math.floor(Math.min(fixedRatePoints, remainingPointCap));
      const baseRatePointsOutsideCap = calculateRatePoints(Math.max(0, transaction.amount - eligibleSpend));
      const points = Math.floor(fixedPoints + baseRatePointsOutsideCap);
      ruleUsage.set(capPeriodKey, {
        spend: usage.spend + eligibleSpend,
        points: usage.points + fixedPoints,
      });
      totalPoints += points;
      rows[index] = { points, basePoints: Math.floor(basePoints), bonusPoints: 0, exclusionReason: "" };
      return;
    }
    let bonusPoints = 0;
    if (!categoryRule && earningRules.defaultMultiplier > 1) {
      const defaultPoints = calculateRatePoints(transaction.amount) * earningRules.defaultMultiplier;
      rows[index] = { points: Math.floor(defaultPoints), basePoints, bonusPoints: Math.floor(defaultPoints - basePoints), exclusionReason: "" };
      totalPoints += Math.floor(defaultPoints);
      return;
    }
    const earningMode = categoryRule?.earningMode
      || (categoryRule?.fullRate ? "accelerated" : "base_plus_accelerated");
    if (categoryRule && categoryRule.multiplier >= 1 && earningMode !== "base") {
      const capPeriodKey = `${categoryRule.id}:${getStatementCapPeriodKey(transaction.date, categoryRule.capPeriod)}`;
      const usage = ruleUsage.get(capPeriodKey) || { spend: 0, points: 0 };
      const remainingSpend = categoryRule.capSpend > 0
        ? Math.max(0, categoryRule.capSpend - usage.spend)
        : transaction.amount;
      const acceleratedSpend = Math.min(transaction.amount, remainingSpend);
      const acceleratedRatePoints = categoryRule.ratePoints > 0
        ? (categoryRule.rateType === "percent_of_spend"
          ? acceleratedSpend * categoryRule.ratePoints / 100
          : categoryRule.rateSpend > 0
            ? Math.floor(acceleratedSpend / categoryRule.rateSpend) * categoryRule.ratePoints
            : 0)
        : null;
      const rawBonus = acceleratedRatePoints === null
        ? calculateRatePoints(acceleratedSpend) * (categoryRule.multiplier - 1)
        : acceleratedRatePoints;
      const rawAcceleratedPoints = acceleratedRatePoints === null
        ? calculateRatePoints(acceleratedSpend) * categoryRule.multiplier
        : acceleratedRatePoints;
      const remainingBonus = categoryRule.capPoints > 0
        ? Math.max(0, categoryRule.capPoints - usage.points)
        : earningMode === "accelerated"
          ? rawAcceleratedPoints
          : rawBonus;
      bonusPoints = Math.floor(Math.min(
        earningMode === "accelerated" ? rawAcceleratedPoints : rawBonus,
        remainingBonus
      ));
      ruleUsage.set(capPeriodKey, {
        spend: usage.spend + acceleratedSpend,
        points: usage.points + bonusPoints,
      });
    }
    // Acc Rewards is an exclusive rule: keep only the configured accelerated
    // reward points and do not add the base-rate points for that transaction.
    const points = Math.floor(
      earningMode === "base"
        ? basePoints
        : earningMode === "accelerated" || accRewardsOnly
          ? bonusPoints
          : basePoints + bonusPoints
    );
    totalPoints += points;
    rows[index] = { points, basePoints: Math.floor(basePoints), bonusPoints, exclusionReason: "" };
  });

  return { totalPoints, rows };
}

function getStatementTransactionExclusion(description, direction) {
  if (direction === "CR") return isCardPaymentReceived(description, direction)
    ? "Card payment received"
    : "Cr credit or reversal";
  if (/\b(?:GST|IGST|CGST|SGST)\b|GOODS\s*&?\s*SERVICES\s*TAX/i.test(description)) return "GST";
  if (/\bEMI\s*-?\s*(?:PRINCIPAL|PRIN|INTEREST|INT)\b/i.test(description)) return "EMI Principal/Interest";
  if (/\b(?:PROCESSING\s+FEE|EMI\s+FEE)\b/i.test(description)) return "Processing Fee";
  if (/\b(?:PRINCIPAL\s+DEBIT\s+ADJUSTMENT|TRANSACTION\s+CONVERSION\s+INTO\s+EMI|EMI\s+CONV)\b/i.test(description)) return "EMI adjustment/conversion";
  return "";
}

function isCardPaymentReceived(description, direction) {
  if (String(direction || "").toUpperCase() !== "CR") return false;
  const text = String(description || "");
  return /\bPAYMENT\s+RECEIVED\b/i.test(text)
    || /\bBBPS\b.*\bPAYMENT\b/i.test(text)
    || /\bPAYMENT\b.*\bBBPS\b/i.test(text)
    || /\bBILLDESK\b.*\b(?:CC\s+)?PAYMENT\b/i.test(text)
    || /\b(?:CC|CREDIT\s+CARD)\s+PAYMENT\b/i.test(text);
}

function parseStatementDate(value) {
  const raw = String(value || "").replace(/[|,]/g, " ").replace(/\s+/g, " ").trim();
  let match = raw.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/);
  if (!match) match = raw.match(/^(\d{1,2})[/-](Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[/-](\d{2,4})/i);
  if (!match) match = raw.match(/^(\d{1,2})\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*,?\s*['’]?\s*(\d{2,4})/i);
  if (!match) match = raw.match(/^(\d{1,2})(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(\d{2,4})?$/i);
  if (!match) return "";
  const day = Number(match[1]);
  const monthValue = match[2];
  const month = /^\d+$/.test(monthValue)
    ? Number(monthValue)
    : ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(monthValue.slice(0, 3).toLowerCase()) + 1;
  let year = Number(match[3] || new Date().getFullYear());
  if (year < 100) year += 2000;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return "";
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseStatementRewardBalance(items) {
  const fullText = items.map((item) => item.text || "").join(" ").replace(/\s+/g, " ");
  const iciciEarned = fullText.match(/Total Points earned\*\s*([\d,]+)/i);
  const idfcEarned = fullText.match(/Earned this Month\s*\+?\s*([\d,]+)/i);
  const federalSummary = fullText.match(/Previous Balance\s+Earned\s+Redeemed\s+Closing Balance\s+Points Expiry Details\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)\s+([\d,]+)/i);
  const explicitEarnedPoints = iciciEarned
    ? Number(iciciEarned[1].replace(/,/g, ""))
    : idfcEarned
      ? Number(idfcEarned[1].replace(/,/g, ""))
      : federalSummary
        ? Number(federalSummary[2].replace(/,/g, ""))
        : null;
  const heading = items.find((item) =>
    Number(item.x) < 160
    && /edge/i.test(item.text || "")
    && /(points|reward)/i.test(item.text || "")
  );
  if (!heading) {
    const federal = federalSummary;
    if (federal) return { points: Number(federal[4].replace(/,/g, "")), earnedPoints: Number(federal[2].replace(/,/g, "")), date: "" };
    const idfc = fullText.match(/Total Reward Points Available#?\s*=?\s*([\d,]+)/i);
    if (idfc) return { points: Number(idfc[1].replace(/,/g, "")), earnedPoints: explicitEarnedPoints, date: "" };
    const neu = fullText.match(/NeuCoins with Bank.*?Lapsed\s+([\d,]+)\s+[\d,]+\s+[\d,]+\s+[\d,]+\s+[\d,]+/i);
    if (neu) return { points: Number(neu[1].replace(/,/g, "")), earnedPoints: null, date: "" };
    if (explicitEarnedPoints !== null) return { points: null, earnedPoints: explicitEarnedPoints, date: "" };
    return null;
  }

  const nearby = items.filter((item) => Number(item.y) < Number(heading.y)
    && Number(item.y) >= Number(heading.y) - 42
    && (!heading.page || !item.page || Number(item.page) === Number(heading.page)));
  const pointCandidates = nearby
    .filter((item) => Number(item.x) >= 35 && Number(item.x) < 105)
    .map((item) => String(item.text || "").replace(/,/g, "").match(/^\s*(\d{1,8})\s*$/))
    .filter(Boolean)
    .map((match) => Number(match[1]));
  const dateCandidates = nearby
    .filter((item) => Number(item.x) >= 100 && Number(item.x) < 170)
    .map((item) => parseStatementDate(String(item.text || "").replace(/-/g, "/")))
    .filter(Boolean);

  if (!pointCandidates.length) return null;
  return {
    points: pointCandidates[0],
    earnedPoints: explicitEarnedPoints,
    date: dateCandidates[0] || "",
  };
}

function parseStatementPeriod(items) {
  const text = items.map((item) => item.text || "").join(" ");
  const match = text.match(/(\d{1,2}[/-](?:\d{1,2}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[/-]\d{2,4}|\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*,?\s*\d{2,4})\s*(?:To|[-–])\s*(\d{1,2}[/-](?:\d{1,2}|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*[/-]\d{2,4}|\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s*,?\s*\d{2,4})/i);
  if (!match) return "";
  const start = parseStatementDate(match[1]);
  const end = parseStatementDate(match[2]);
  return start && end ? `${start} – ${end}` : "";
}

function parseStatementFinancialSummary(items) {
  const fullText = items.map((item) => item.text || "").join(" ").replace(/\s+/g, " ");
  const money = (value) => Number(String(value || "").replace(/[,₹C`]/g, "").trim()) || 0;
  const isHdfcSummary = /PREVIOUS STATEMENT DUES/i.test(fullText)
    && /PURCHASES\s*\/\s*DEBIT/i.test(fullText)
    && /TOTAL AMOUNT DUE/i.test(fullText);
  const result = { officialPurchaseTotal: null, totalAmountDue: null, rawDebitTotal: null, paymentsCreditsTotal: null, previousBalance: null, creditsTotal: null, cashAdvance: null, otherDebits: null, financeCharges: null, source: "" };
  const due = fullText.match(/Total Amount Due\s*(?:=|:)\s*[₹Cr`r]?\s*([\d,]+\.\d{2})/i);
  if (due) result.totalAmountDue = money(due[1]);
  const federal = isHdfcSummary ? null : fullText.match(/Payments\s*\/\s*Credits\s+([\d,]+\.\d{2}).*?Purchases\s*&\s*Charges\s+([\d,]+\.\d{2})/i);
  if (federal) {
    result.paymentsCreditsTotal = money(federal[1]);
    result.officialPurchaseTotal = money(federal[2]);
    result.source = "issuer-account-summary";
  }
  if (!federal && !isHdfcSummary) {
    const federalBlock = fullText.match(/Payments\s*\/\s*Credits[\s\S]{0,700}/i)?.[0] || "";
    const federalValues = (federalBlock.match(/[\d,]+\.\d{2}/g) || []).map(money);
    if (federalValues.length >= 2) {
      result.paymentsCreditsTotal = federalValues[0];
      result.officialPurchaseTotal = federalValues[1];
      result.source = "issuer-account-summary";
    }
  }
  const axis = fullText.match(/Previous Balance\s*-\s*Payments\s*-\s*Credits\s*\+\s*Purchase\s*\+\s*Cash Advance\s*\+\s*Other Debit&Charges\s*=.*?\s([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?\s*([\d,]+\.\d{2})\s+(?:Dr|Cr)?/i);
  if (axis && result.officialPurchaseTotal === null) {
    result.previousBalance = money(axis[1]);
    result.paymentsCreditsTotal = money(axis[2]);
    result.creditsTotal = money(axis[3]);
    result.officialPurchaseTotal = money(axis[4]);
    result.cashAdvance = money(axis[5]);
    result.otherDebits = money(axis[6]);
    result.totalAmountDue = money(axis[7]);
    result.source = "issuer-account-summary";
  }
  const hdfcBlock = fullText.match(/PREVIOUS STATEMENT DUES.*?TOTAL AMOUNT DUE(.*?)TOTAL CREDIT LIMIT/i)?.[1] || "";
  const hdfcFallbackBlock = fullText.match(/PREVIOUS STATEMENT DUES[\s\S]{0,1600}/i)?.[0] || "";
  const hdfcMatches = hdfcBlock.match(/[\d,]+\.\d{2}/g);
  const hdfcValues = (hdfcMatches?.length ? hdfcMatches : (hdfcFallbackBlock.match(/[\d,]+\.\d{2}/g) || [])).map(money);
  if (hdfcValues.length >= 5 && result.officialPurchaseTotal === null) {
    // HDFC renders Total Amount Due before the value row in these PDFs:
    // total due, previous dues, payments/credits, purchases/debit, finance charges.
    result.totalAmountDue = hdfcValues[0];
    result.previousBalance = hdfcValues[1];
    result.paymentsCreditsTotal = hdfcValues[2];
    result.officialPurchaseTotal = hdfcValues[3];
    result.cashAdvance = null;
    result.otherDebits = null;
    result.financeCharges = hdfcValues[4];
    result.source = "issuer-account-summary";
  }
  const iciciBlock = fullText.match(/STATEMENT SUMMARY(.*?)MINIMUM AMOUNT DUE/i)?.[1] || "";
  const iciciValues = (iciciBlock.match(/[\d,]+\.\d{2}/g) || []).map(money);
  if (iciciValues.length >= 5 && result.officialPurchaseTotal === null) {
    result.totalAmountDue = iciciValues[0];
    result.previousBalance = iciciValues[1];
    result.officialPurchaseTotal = iciciValues[2];
    result.cashAdvance = iciciValues[3];
    result.paymentsCreditsTotal = iciciValues[4];
    result.source = "issuer-account-summary";
  }
  const hsbc = fullText.match(/OPENING BALANCE\s+([\d,]+\.\d{2}).*?PURCHASES\s*&\s*INSTALLMENTS.*?([\d,]+\.\d{2})\s+48xx/i);
  if (hsbc && result.officialPurchaseTotal === null) {
    result.previousBalance = money(hsbc[1]);
    result.officialPurchaseTotal = money(hsbc[2]);
    result.source = "issuer-account-summary";
  }
  const rawDebitTotal = items.map((item) => String(item.text || "").match(/([\d,]+\.\d{2})\s*Dr\b/i)?.[1])
    .filter(Boolean).reduce((sum, value) => sum + money(value), 0);
  if (rawDebitTotal > 0) result.rawDebitTotal = rawDebitTotal;
  return result;
}

function ensureStatementRecordsSeeded() {
  if (state.statementRecords?.length) return false;
  state.statementRecords = [
    { id: "stmt-axis-atlas-2026-08", cardName: "Axis Atlas", period: "2026-07-20 – 2026-08-18", month: "2026-08", amount: 175783.90, source: "issuer purchase summary" },
    { id: "stmt-axis-horizon-2026-10", cardName: "Axis Horizon", period: "2026-09-12 – 2026-10-10", month: "2026-10", amount: 228461.50, source: "issuer purchase summary" },
    { id: "stmt-axis-magnus-2026-10", cardName: "Axis Magnus", period: "2026-09-12 – 2026-10-10", month: "2026-10", amount: 155838.26, source: "issuer purchase summary" },
    { id: "stmt-federal-imperio-2026-09", cardName: "Federal Imperio", period: "2026-08-03 – 2026-09-02", month: "2026-09", amount: 387077.53, source: "issuer purchases & charges" },
    { id: "stmt-hdfc-marriott-2026-07", cardName: "HDFC Marriott Bonvoy", period: "2026-06-19 – 2026-07-18", month: "2026-07", amount: 1217, source: "issuer purchase/debit" },
    { id: "stmt-hdfc-tata-neu-2026-10", cardName: "HDFC Tata Neu Infinity", period: "2026-09-02 – 2026-10-01", month: "2026-10", amount: 36507.28, source: "issuer purchase/debit" },
    { id: "stmt-icici-coral-2025-10", cardName: "ICICI Coral RuPay", period: "2025-09-17 – 2025-10-16", month: "2025-10", amount: 15653.98, source: "issuer purchases/charges" },
    { id: "stmt-hsbc-platinum-2026-10", cardName: "HSBC Platinum", period: "2026-09-05 – 2026-10-04", month: "2026-10", amount: 7057, source: "issuer purchases/installments" },
    { id: "stmt-idfc-select-2026-09", cardName: "IDFC FIRST Select", period: "2026-08-25 – 2026-09-24", month: "2026-09", amount: 17252.07, source: "total amount due" },
  ];
  return true;
}

function createStatementImportId(cardId, parsedStatement) {
  const statementText = [
    cardId,
    parsedStatement.statementPeriod,
    ...parsedStatement.transactions.map((transaction) =>
      [transaction.date, transaction.description, transaction.amount, transaction.direction].join("|")
    ),
  ].join("\n").toLocaleLowerCase();
  let hash = 2166136261;
  for (let index = 0; index < statementText.length; index += 1) {
    hash ^= statementText.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return `statement-${(hash >>> 0).toString(16)}`;
}

function getStatementContribution(statementImportId) {
  return (state.statementContributions || []).find((entry) => entry.statementImportId === statementImportId) || null;
}

function getStatementContributionTotal(statementImportId) {
  return toNumber(getStatementContribution(statementImportId)?.points);
}

function getStatementContributionsForCard(cardId) {
  return (state.statementContributions || []).filter((entry) => entry.cardId === cardId);
}

function removeStatementContribution(statementImportId, cardId, points) {
  const source = getUnredeemedPointsSourceRecord(cardId);
  if (source) source.points = Math.max(0, toNumber(source.points) - toNumber(points));
  state.statementContributions = (state.statementContributions || []).filter(
    (entry) => entry.statementImportId !== statementImportId
  );
  state.statementImports = (state.statementImports || []).filter((id) => id !== statementImportId);
}

async function parseStatementFromTrainingModal() {
  const cardId = document.getElementById("statementTrainingCard")?.value || "";
  const file = document.getElementById("statementTrainingFile")?.files?.[0];
  const button = document.getElementById("parseStatementBtn");
  const status = document.getElementById("statementParseStatus");
  const preview = document.getElementById("statementParsePreview");

  if (!cardId || !file) {
    if (status) status.textContent = "Select a card and statement PDF first.";
    return;
  }
  if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
    if (status) status.textContent = "The statement transaction parser currently supports searchable PDF files only.";
    return;
  }

  button.disabled = true;
  if (status) status.textContent = "Reading PDF text locally…";
  if (preview) {
    preview.hidden = true;
    preview.replaceChildren();
  }

  try {
    const pdfjsLib = await loadStatementPdfJs();
    const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
    const items = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const textContent = await page.getTextContent();
      textContent.items.forEach((item) => {
        if (typeof item.str !== "string" || !item.str.trim()) return;
        items.push({
          text: item.str,
          x: item.transform[4],
          y: item.transform[5],
          page: pageNumber,
        });
      });
    }

    const parsed = parseCardStatementItems(items);
    const card = state.cards.find((entry) => entry.id === cardId);
    const cardName = formatCardName(card);
    if (!parsed.transactions.length) {
      throw new Error("No dated transaction rows were found. Scanned/image-only PDFs are not supported yet.");
    }

    const earningRules = normalizeStatementEarningRules(card.statementEarningRules);
    parsed.transactions = parsed.transactions.map((transaction) => {
      const exclusionReason = getStatementRuleExclusion(transaction, earningRules);
      const matchedRule = matchStatementCategoryRule(transaction, earningRules);
      return {
        ...transaction,
        include: !exclusionReason && transaction.direction === "DR",
        exclusionReason,
        earningRuleId: matchedRule?.id || "base",
      };
    });
    statementParseSession = {
      cardId,
      cardName,
      earningRules,
      fileName: file.name,
      fileType: file.type || "application/pdf",
      fileSize: file.size,
      statementImportId: createStatementImportId(cardId, parsed),
      ...parsed,
    };
    renderStatementParsePreview();
    const includedCount = parsed.transactions.filter((transaction) => transaction.include).length;
    if (status) {
      status.textContent = `Found ${parsed.transactions.length} transaction rows; ${includedCount} debit rows are eligible for manual review. Confirmed points will update this card’s Unredeemed Points only. No Swipe records are created.`;
    }
  } catch (error) {
    if (status) status.textContent = error?.name === "PasswordException"
      ? "This PDF is password-protected. Unlock it with a password you know, then parse the unlocked copy."
      : error.message || "Could not parse this statement.";
  } finally {
    button.disabled = false;
  }
}

function isHdfcMarriottStatement(cardName) {
  return /hdfc/i.test(String(cardName || "")) && /marriott/i.test(String(cardName || ""));
}

function calculateSelectedStatementDebitTotal(transactions = statementParseSession?.transactions || []) {
  const total = transactions
    .filter((transaction) => transaction.include && transaction.direction === "DR")
    .reduce((sum, transaction) => sum + (Number(transaction.amount) || 0), 0);
  return Math.round(total * 100) / 100;
}

function renderStatementParsePreview() {
  const preview = document.getElementById("statementParsePreview");
  if (!preview || !statementParseSession) return;

  const modalBody = document.getElementById("aiAssistModalBody");
  const preservedModalScrollTop = modalBody?.scrollTop || 0;
  const preservedPageScrollY = window.scrollY || 0;

  const { transactions, rewardBalance, statementPeriod, financialSummary } = statementParseSession;
  const calculation = calculateStatementRewardPoints(transactions, statementParseSession.earningRules);
  const includedTotal = transactions
    .filter((transaction) => transaction.include)
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const eligibleCount = transactions.filter((transaction) => transaction.include).length;
  const previousBalanceInput = document.getElementById("statementPreviousRewardBalance");
  const previousBalanceValue = previousBalanceInput?.value ?? "";
  const previousBalance = previousBalanceValue === "" ? null : Number(previousBalanceValue);
  const netBalanceChange = previousBalance === null || !Number.isFinite(previousBalance) || previousBalance < 0 || !rewardBalance
    ? null
    : rewardBalance.points - previousBalance;
  const existingImport = state.statementImports.includes(statementParseSession.statementImportId)
    || Boolean(getStatementContribution(statementParseSession.statementImportId))
    || state.rpSpends.some((record) => record.statementImportId === statementParseSession.statementImportId);
  const rows = transactions.map((transaction, index) => {
    const row = document.createElement("tr");

    const includeCell = document.createElement("td");
    const include = document.createElement("input");
    include.type = "checkbox";
    include.checked = transaction.include;
    include.setAttribute("aria-label", `Include statement transaction ${index + 1} in point review`);
    include.addEventListener("change", () => {
      statementParseSession.focusTransactionIndex = index;
      statementParseSession.focusTransactionControl = "input[type=checkbox]";
      statementParseSession.tableScrollTop = include.closest(".statement-preview-table-wrap")?.scrollTop || 0;
      transaction.include = include.checked;
      statementParseSession.reviewConfirmed = false;
      renderStatementParsePreview();
    });
    includeCell.append(include);

    const dateCell = document.createElement("td");
    dateCell.textContent = transaction.date;
    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = transaction.description;
    const categoryCell = document.createElement("td");
    const bankCategory = document.createElement("span");
    bankCategory.textContent = transaction.bankCategory || "Uncategorised";
    categoryCell.append(bankCategory);
    const amountCell = document.createElement("td");
    amountCell.textContent = `${transaction.direction === "CR" ? "+" : "−"}${formatMoney(transaction.amount)}`;
    const ruleCell = document.createElement("td");
    const ruleSelect = document.createElement("select");
    ruleSelect.setAttribute("aria-label", `Point earning rule for statement transaction ${index + 1}`);
    ruleSelect.add(new Option("Base rate", "base"));
    ruleSelect.add(new Option("Acc Rewards", "acc_rewards"));
    statementParseSession.earningRules.categories.forEach((rule) => {
      ruleSelect.add(new Option(`${rule.match} (${rule.multiplier}×)`, rule.id));
    });
    ruleSelect.value = transaction.earningRuleId || "base";
    // Keep the rule selector and Include checkbox available for review even
    // when the parser marks a transaction as excluded from point earning.
    ruleSelect.disabled = false;
    ruleSelect.addEventListener("change", () => {
      statementParseSession.focusTransactionIndex = index;
      statementParseSession.focusTransactionControl = "select";
      statementParseSession.tableScrollTop = ruleSelect.closest(".statement-preview-table-wrap")?.scrollTop || 0;
      transaction.earningRuleId = ruleSelect.value;
      statementParseSession.reviewConfirmed = false;
      renderStatementParsePreview();
    });
    ruleCell.append(ruleSelect);

    const pointCell = document.createElement("td");
    const rowCalculation = calculation.rows[index];
    pointCell.textContent = rowCalculation.points === null
      ? "Rate not configured"
      : formatPoints(rowCalculation.points);

    const statusCell = document.createElement("td");
    statusCell.textContent = transaction.exclusionReason || (transaction.include ? "Included for review" : "Skipped by review");
    statusCell.className = transaction.exclusionReason ? "statement-excluded" : "";
    row.append(includeCell, dateCell, descriptionCell, categoryCell, amountCell, ruleCell, pointCell, statusCell);
    return row;
  });

  const container = document.createElement("div");
  container.className = "statement-preview-content";
  const summary = document.createElement("div");
  summary.className = "statement-preview-summary";
  const rewardText = rewardBalance
    ? `${rewardBalance.earnedPoints !== null && rewardBalance.earnedPoints !== undefined
      ? `Statement-period rewards earned: ${formatPoints(rewardBalance.earnedPoints)}. `
      : ""}${rewardBalance.points !== null && rewardBalance.points !== undefined
        ? `Overall reward balance: ${formatPoints(rewardBalance.points)}${rewardBalance.date ? ` on ${rewardBalance.date}` : ""}.`
        : ""}`
    : "No statement reward balance was detected.";
  let changeText = netBalanceChange === null
    ? "Enter the prior closing balance to see net balance change; this is not gross points earned."
    : `Net reward-balance change: ${formatPoints(netBalanceChange)}. Redemptions/adjustments may also affect this figure.`;
  const estimatedPointsText = calculation.rows.some((row) => row.points === null)
    ? "This card has no complete base earn rate configured."
    : `Estimated points for included rows: ${formatPoints(calculation.totalPoints)}.`;
  if (netBalanceChange !== null && calculation.rows.every((row) => row.points !== null)) {
    changeText += ` Difference from net balance change: ${formatPoints(netBalanceChange - calculation.totalPoints)}.`;
  }
  const purchaseText = financialSummary?.officialPurchaseTotal !== null && financialSummary?.officialPurchaseTotal !== undefined
    ? `Official statement purchases: ${formatMoney(financialSummary.officialPurchaseTotal)}.`
    : "Official statement purchases were not detected.";
  const rawDebitText = financialSummary?.rawDebitTotal
    ? `Raw Dr total: ${formatMoney(financialSummary.rawDebitTotal)}; includes payments, fees, GST, EMI, and adjustments and is not used as spend.`
    : "";
  const allSummaryFields = [
    ["Previous Balance", financialSummary.previousBalance, "previousBalance"],
    ["Payments", financialSummary.paymentsCreditsTotal, "paymentsCreditsTotal"],
    ["Credits", financialSummary.creditsTotal, "creditsTotal"],
    ["Purchases", financialSummary.officialPurchaseTotal, "officialPurchaseTotal"],
    ["Cash Advance", financialSummary.cashAdvance, "cashAdvance"],
    ["Other Debits", financialSummary.otherDebits, "otherDebits"],
    ["Total Due", financialSummary.totalAmountDue, "totalAmountDue"],
  ].filter(([, value]) => value !== null && value !== undefined);
  const isMarriottStatement = isHdfcMarriottStatement(statementParseSession.cardName);
  const summaryFields = isMarriottStatement
    ? allSummaryFields.filter(([, , key]) => key === "officialPurchaseTotal")
    : allSummaryFields;
  if (!statementParseSession.selectedStatementAmountField) {
    statementParseSession.selectedStatementAmountField = isMarriottStatement
      ? "officialPurchaseTotal"
      : /IDFC/i.test(statementParseSession.cardName) ? "totalAmountDue" : "officialPurchaseTotal";
  }
  summary.innerHTML = `<strong>Choose the statement amount</strong><div class="statement-amount-options"></div><div class="statement-selected-amount"></div>`;
  const amountOptions = summary.querySelector(".statement-amount-options");
  summaryFields.forEach(([label, value, key]) => {
    const option = document.createElement("label");
    option.className = "statement-amount-option";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = statementParseSession.selectedStatementAmountField === key;
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        statementParseSession.selectedStatementAmountField = key;
        statementParseSession.selectedStatementAmount = value;
        renderStatementParsePreview();
      } else {
        checkbox.checked = true;
      }
    });
    option.append(checkbox, document.createTextNode(`${label} — ${formatMoney(value)}`));
    amountOptions.append(option);
  });
  const selectedAmount = summaryFields.find(([, , key]) => key === statementParseSession.selectedStatementAmountField)?.[1];
  statementParseSession.selectedStatementAmount = selectedAmount ?? null;
  const selectedText = summary.querySelector(".statement-selected-amount");
  selectedText.replaceChildren();
  const hiddenSelectedAmount = document.createElement("span");
  hiddenSelectedAmount.className = "statement-selected-amount-value";
  hiddenSelectedAmount.textContent = selectedAmount === null || selectedAmount === undefined
    ? "Statement amount not detected"
    : `Selected: ${formatMoney(selectedAmount)}`;
  const selectedContext = document.createElement("span");
  selectedContext.className = "statement-selected-context";
  selectedContext.textContent = `${statementParseSession.cardName}${statementPeriod ? ` · ${statementPeriod}` : ""}`;
  selectedText.append(hiddenSelectedAmount, selectedContext);
  const selectedTransactionsAmount = calculateSelectedStatementDebitTotal(transactions);
  const selectedTransactionsAmountLabel = document.createElement("div");
  selectedTransactionsAmountLabel.className = "statement-selected-record-amount";
  selectedTransactionsAmountLabel.setAttribute("role", "status");
  selectedTransactionsAmountLabel.setAttribute("aria-live", "polite");
  selectedTransactionsAmountLabel.textContent = `Selected Statement amount - ${formatMoney(selectedTransactionsAmount)}`;
  summary.append(selectedTransactionsAmountLabel);

  const note = document.createElement("p");
  note.className = "statement-parser-note";
  note.textContent = "Review every row and its earning rule before confirming. Points use this card’s base rate, category bonus rules, and configured cap periods; totals are rounded to whole points per transaction and may differ from issuer rounding. Credits, GST, EMI Principal, Processing Fees, and configured card exclusions cannot be included. No statement transaction is ever added to Swipes.";

  const tableWrap = document.createElement("div");
  tableWrap.className = "statement-preview-table-wrap";
  const table = document.createElement("table");
  table.className = "statement-preview-table";
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  ["Include", "Date", "Statement description", "Bank category", "Amount", "Earning rule", "Points", "Review status"].forEach((label) => {
    const th = document.createElement("th");
    th.textContent = label;
    headerRow.append(th);
  });
  head.append(headerRow);
  const body = document.createElement("tbody");
  rows.forEach((row) => body.append(row));
  table.append(head, body);
  tableWrap.append(table);
  const focusIndex = statementParseSession.focusTransactionIndex;
  const focusControl = statementParseSession.focusTransactionControl;

  const applyControls = document.createElement("div");
  applyControls.className = "statement-review-confirmation";
  const confirmationLabel = document.createElement("label");
  confirmationLabel.className = "statement-review-confirm-label";
  const confirmation = document.createElement("input");
  confirmation.type = "checkbox";
  confirmation.id = "statementReviewConfirmed";
  confirmation.checked = statementParseSession.reviewConfirmed === true;
  confirmation.disabled = calculation.rows.some((row) => row.points === null) || calculation.totalPoints <= 0;
  confirmation.addEventListener("change", () => {
    statementParseSession.reviewConfirmed = confirmation.checked;
    updateStatementPointsApplyButton();
  });
  const confirmationText = document.createElement("span");
  confirmationText.textContent = "I reviewed the included transactions, categories, and estimated points.";
  confirmationLabel.append(confirmation, confirmationText);
  const applyButton = document.createElement("button");
  applyButton.type = "button";
  applyButton.id = "addStatementPointsBtn";
  applyButton.className = "primary-button";
  applyButton.textContent = `Add ${formatPoints(calculation.totalPoints)} to Unredeemed Points`;
  applyButton.disabled = true;
  applyButton.addEventListener("click", () => {
    applyReviewedStatementPoints().catch((error) => {
      console.error("Unable to add reviewed statement points", error);
      const status = document.getElementById("statementParseStatus");
      if (status) status.textContent = error.message || "Could not add the reviewed statement points.";
    });
  });
  applyControls.append(confirmationLabel, applyButton);
  if (existingImport) {
    const duplicateNote = document.createElement("p");
    duplicateNote.className = "statement-parser-note statement-excluded";
    duplicateNote.textContent = "Points from this statement were already added. Confirming again will replace only the previous statement contribution; manual points will remain untouched.";
    applyControls.append(duplicateNote);
  }

  const saveAmountButton = document.createElement("button");
  saveAmountButton.type = "button";
  saveAmountButton.className = "primary-button statement-save-amount-button";
  saveAmountButton.textContent = "Save statement amount";
  saveAmountButton.disabled = selectedTransactionsAmount <= 0;
  saveAmountButton.addEventListener("click", () => {
    saveSelectedStatementAmount().catch((error) => showToast(error.message || "Could not save the statement amount."));
  });
  applyControls.prepend(saveAmountButton);
  container.append(summary, tableWrap, applyControls);
  preview.replaceChildren(container);
  preview.hidden = false;

  requestAnimationFrame(() => {
    // Restore the dialog/page positions after the new DOM is attached. This
    // prevents checkbox/rule changes from jumping the user to the top.
    if (modalBody) modalBody.scrollTop = preservedModalScrollTop;
    window.scrollTo({ top: preservedPageScrollY, left: window.scrollX || 0, behavior: "instant" });
    if (Number.isFinite(statementParseSession?.tableScrollTop)) {
      tableWrap.scrollTop = statementParseSession.tableScrollTop;
    }
    if (Number.isInteger(focusIndex) && body.children[focusIndex]) {
      body.children[focusIndex].querySelector(focusControl || "input, select")?.focus({ preventScroll: true });
      statementParseSession.focusTransactionIndex = null;
      statementParseSession.focusTransactionControl = "";
    }
  });
  updateStatementPointsApplyButton();
}

function updateStatementPointsApplyButton() {
  const button = document.getElementById("addStatementPointsBtn");
  if (!button || !statementParseSession) return;
  const calculation = calculateStatementRewardPoints(statementParseSession.transactions, statementParseSession.earningRules);
  const alreadyAdded = state.statementImports.includes(statementParseSession.statementImportId)
    || Boolean(getStatementContribution(statementParseSession.statementImportId))
    || state.rpSpends.some((record) => record.statementImportId === statementParseSession.statementImportId);
  button.textContent = `Add ${formatPoints(calculation.totalPoints)} to Unredeemed Points`;
  button.disabled = !statementParseSession.reviewConfirmed
    || calculation.totalPoints <= 0
    || calculation.rows.some((row) => row.points === null);
}

async function saveSelectedStatementAmount() {
  if (!statementParseSession) throw new Error("Parse a statement first.");
  if (isHdfcMarriottStatement(statementParseSession.cardName)
    && statementParseSession.selectedStatementAmountField !== "officialPurchaseTotal") {
    throw new Error("For HDFC Marriott Bonvoy, the statement amount must be Purchases/Debit for the current billing cycle.");
  }
  const amount = calculateSelectedStatementDebitTotal();
  if (!Number.isFinite(amount) || amount < 0) throw new Error("Select valid debit transactions first.");
  const importId = createStatementImportId(statementParseSession.cardId, statementParseSession);
  const periodDates = [...String(statementParseSession.statementPeriod || "").matchAll(/(20\d{2}-\d{2}-\d{2})/g)].map((match) => match[1]);
  state.statementRecords = [
    ...(state.statementRecords || []).filter((record) => record.id !== importId),
    {
      id: importId,
      cardName: statementParseSession.cardName,
      period: statementParseSession.statementPeriod || "",
      month: periodDates.at(-1)?.slice(0, 7) || new Date().toISOString().slice(0, 7),
      amount,
      source: "selected statement transactions",
    },
  ];
  await saveState();
  renderStatementsWidget();
  collapseInlineStatementReview();
  showToast(`Saved ${formatMoney(amount)} as the statement amount.`);
}

function collapseInlineStatementReview() {
  if (!els.statementsInlineParserBody) return;
  els.statementsInlineParserBody.hidden = true;
  els.statementsInlineParserBody.replaceChildren();
}

async function applyReviewedStatementPoints() {
  if (!statementParseSession?.reviewConfirmed) {
    throw new Error("Review the transactions and confirm the point estimate before adding points.");
  }
  const calculation = calculateStatementRewardPoints(statementParseSession.transactions, statementParseSession.earningRules);
  if (calculation.totalPoints <= 0 || calculation.rows.some((row) => row.points === null)) {
    throw new Error("A complete card earning rule and at least one eligible transaction are required.");
  }
  const importId = statementParseSession.statementImportId;
  const previousContribution = getStatementContribution(importId);
  if (previousContribution && !window.confirm("Points from this statement were already added. Do you want to replace them?")) {
    return;
  }
  const previousPoints = previousContribution?.points || 0;
  const existingSource = getUnredeemedPointsSourceRecord(statementParseSession.cardId);
  if (previousContribution) {
    removeStatementContribution(importId, statementParseSession.cardId, previousPoints);
  }
  if (existingSource) {
    existingSource.points = toNumber(existingSource.points) + calculation.totalPoints;
  } else {
    state.rpSpends.push(normalizeRpSpend({
      id: createId(),
      purchaseId: createId(),
      cardId: statementParseSession.cardId,
      points: calculation.totalPoints,
      redeemedPoints: 0,
      unredeemedPointsRecord: true,
      unredeemedBalanceInitialized: true,
      redemptionModel: "split-v2",
      purchasedFrom: "Unredeemed",
      productName: "Unredeemed",
    }));
  }
  state.statementImports = [...new Set([...(state.statementImports || []), importId])];
  state.statementContributions = [
    ...(state.statementContributions || []).filter((entry) => entry.statementImportId !== importId),
    {
      statementImportId: importId,
      cardId: statementParseSession.cardId,
      statementPeriod: statementParseSession.statementPeriod || "",
      points: calculation.totalPoints,
      rewardType: statementParseSession.rewardBalance?.earnedPoints !== null
        ? "statement-earned"
        : "calculated-from-transactions",
      statementEarnedPoints: statementParseSession.rewardBalance?.earnedPoints ?? null,
      statementBalancePoints: statementParseSession.rewardBalance?.points ?? null,
      officialPurchaseTotal: statementParseSession.financialSummary?.officialPurchaseTotal ?? null,
      rawDebitTotal: statementParseSession.financialSummary?.rawDebitTotal ?? null,
      financialSummarySource: statementParseSession.financialSummary?.source || "",
      importedAt: new Date().toISOString(),
    },
  ];
  const periodDates = [...String(statementParseSession.statementPeriod || "").matchAll(/(20\d{2}-\d{2}-\d{2})/g)].map((match) => match[1]);
  const statementAmount = calculateSelectedStatementDebitTotal();
  if (Number.isFinite(statementAmount) && statementAmount >= 0) {
    state.statementRecords = [
      ...(state.statementRecords || []).filter((record) => record.id !== importId),
      {
        id: importId,
        cardName: statementParseSession.cardName,
        period: statementParseSession.statementPeriod || "",
        month: periodDates.at(-1)?.slice(0, 7) || new Date().toISOString().slice(0, 7),
        amount: statementAmount,
        source: "selected statement transactions",
      },
    ];
  }
  syncRpRedeemedBenefitsFromSpends();
  await saveState();
  const addedPoints = calculation.totalPoints;
  statementParseSession = null;
  closeAiModal();
  collapseInlineStatementReview();
  render();
  showToast(`Added ${formatPoints(addedPoints)} to the card’s Unredeemed Points. No Swipes were created.`);
}

function handleAiModalBodyClick(event) {
  const button = event.target.closest("button");
  if (!button) return;

  if (button.dataset.statementTrainingClose !== undefined) {
    closeAiModal();
    return;
  }

  if (button.dataset.aiFill && document.getElementById("aiPromptInput")) {
    const input = document.getElementById("aiPromptInput");
    input.value = button.dataset.aiFill;
    input.focus();
    input.select?.();
    return;
  }

  if (button.dataset.aiOpen === "card-edit") {
    const card = state.cards.find((item) => item.id === button.dataset.cardId);
    if (card) {
      closeAiModal();
      showView("portfolio");
      populateForm(card);
      scrollToPageTop();
    }
    return;
  }

  if (button.dataset.aiOpen === "swipe-edit") {
    const swipe = state.swipes.find((item) => item.id === button.dataset.swipeId);
    if (swipe) {
      closeAiModal();
      showView("swipes");
      populateSwipeForm(swipe);
      scrollToPageTop();
    }
    return;
  }

  if (button.dataset.aiOpen === "rp-edit") {
    const rpSpend = state.rpSpends.find((item) => item.id === button.dataset.rpId);
    if (rpSpend) {
      closeAiModal();
      showView("rpSpends");
      populateRpSpendForm(rpSpend);
      scrollToPageTop();
    }
    return;
  }

  if (button.dataset.aiOpen === "lounge-edit") {
    const visit = state.loungeVisits.find((item) => item.id === button.dataset.loungeId);
    if (visit) {
      closeAiModal();
      showView("lounge");
      populateLoungeVisitForm(visit);
      scrollToPageTop();
    }
  }
}

function openAiModal({ mode, title, subtitle, bodyHtml, footerHtml }) {
  aiModalMode = mode;
  if (els.aiAssistModal) els.aiAssistModal.dataset.mode = mode || "";
  if (els.aiAssistModalTitle) els.aiAssistModalTitle.textContent = title || "AI";
  if (els.aiAssistModalSubtitle) els.aiAssistModalSubtitle.textContent = subtitle || "";
  if (els.aiAssistModalBody) {
    els.aiAssistModalBody.innerHTML = bodyHtml || "";
    els.aiAssistModalBody.onclick = handleAiModalBodyClick;
  }
  if (els.aiAssistModalFooter) {
    els.aiAssistModalFooter.innerHTML = footerHtml || "";
  }
  if (els.aiAssistModal) {
    els.aiAssistModal.style.display = "flex";
  }
}

function closeAiModal(result = null) {
  if (aiModalMode === "prompt" || aiModalMode === "confirm" || aiModalMode === "customPrompt") {
    resolveAiModal(result);
    return;
  }

  aiModalMode = null;
  if (els.aiAssistModal) {
    els.aiAssistModal.style.display = "none";
    delete els.aiAssistModal.dataset.mode;
  }
  if (els.aiAssistModalBody) {
    els.aiAssistModalBody.innerHTML = "";
    els.aiAssistModalBody.onclick = null;
  }
  if (els.aiAssistModalFooter) els.aiAssistModalFooter.innerHTML = "";
}

function resolveAiModal(result) {
  const resolver = aiModalResolver;
  aiModalResolver = null;
  aiModalMode = null;
  if (els.aiAssistModal) {
    els.aiAssistModal.style.display = "none";
    delete els.aiAssistModal.dataset.mode;
  }
  if (els.aiAssistModalBody) {
    els.aiAssistModalBody.innerHTML = "";
    els.aiAssistModalBody.onclick = null;
  }
  if (els.aiAssistModalFooter) els.aiAssistModalFooter.innerHTML = "";
  if (typeof resolver === "function") {
    resolver(result);
  }
}

function showAiPrompt(config) {
  return new Promise((resolve) => {
    aiModalResolver = resolve;
    const controlId = "aiPromptInput";
    const suggestionsHtml = Array.isArray(config.suggestions) && config.suggestions.length
      ? `<div class="ai-prompt-options">${config.suggestions.map((value) => `<button type="button" class="ai-option-chip" data-ai-fill="${escapeAttribute(value)}">${escapeHtml(value)}</button>`).join("")}</div>`
      : "";
    const controlHtml = config.options && config.options.length
      ? `<select id="${controlId}">${config.options.map((option) => `<option value="${escapeAttribute(option.value)}"${config.value === option.value ? " selected" : ""}>${escapeHtml(option.label)}</option>`).join("")}</select>`
      : `<input id="${controlId}" type="${config.type === "number" ? "number" : "text"}" ${config.type === "number" ? 'min="0" step="0.01" inputmode="decimal"' : ""} placeholder="${escapeAttribute(config.placeholder || "")}" value="${escapeAttribute(config.value || "")}" autocomplete="off" />`;

    openAiModal({
      mode: "prompt",
      title: config.title || "Need more detail",
      subtitle: config.message || "Please fill the missing field.",
      bodyHtml: `
        <div class="ai-prompt-shell">
          <div>
            <p class="ai-prompt-title">${escapeHtml(config.title || "Missing information")}</p>
            <p class="ai-prompt-copy">${escapeHtml(config.message || "Please enter the missing detail.")}</p>
          </div>
          <div class="ai-prompt-input-row">
            ${controlHtml}
            ${suggestionsHtml}
            <div id="aiPromptError" class="ai-result-meta" style="display:none; color:#fca5a5;"></div>
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" id="aiPromptConfirmBtn" class="primary-button">Continue</button>
        <button type="button" id="aiPromptCancelBtn" class="ghost-button">Cancel</button>
      `,
    });

    const input = document.getElementById(controlId);
    const confirmBtn = document.getElementById("aiPromptConfirmBtn");
    const cancelBtn = document.getElementById("aiPromptCancelBtn");
    const errorEl = document.getElementById("aiPromptError");

    cancelBtn?.addEventListener("click", () => resolveAiModal(null));
    confirmBtn?.addEventListener("click", () => {
      const value = (input?.value || "").trim();
      if (config.required !== false && !value) {
        if (errorEl) {
          errorEl.textContent = config.errorMessage || "This field is required.";
          errorEl.style.display = "block";
        }
        input?.focus();
        return;
      }

      resolveAiModal(value);
    });

    input?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        confirmBtn?.click();
      }
    });

    input?.focus();
  });
}

function showAiConfirm(config) {
  return new Promise((resolve) => {
    aiModalResolver = resolve;
    openAiModal({
      mode: "confirm",
      title: config.title || "Confirm action",
      subtitle: config.subtitle || "Review the interpreted values before saving.",
      bodyHtml: config.bodyHtml || "",
      footerHtml: `
        <button type="button" id="aiConfirmOkBtn" class="primary-button">${escapeHtml(config.confirmLabel || "Confirm")}</button>
        <button type="button" id="aiConfirmCancelBtn" class="ghost-button">${escapeHtml(config.cancelLabel || "Cancel")}</button>
      `,
    });

    document.getElementById("aiConfirmCancelBtn")?.addEventListener("click", () => resolveAiModal(false));
    document.getElementById("aiConfirmOkBtn")?.addEventListener("click", () => resolveAiModal(true));
  });
}

async function processAiSwipeCommand(intent) {
  const resolved = await collectAiSwipeCommand(intent);
  if (!resolved) return;

  const summary = buildAiSwipeSummary(resolved);
  const confirmed = await showAiConfirm({
    title: resolved.action === "update" ? "Confirm swipe update" : "Confirm swipe add",
    subtitle: "Review the swipe details before saving.",
    bodyHtml: summary,
    confirmLabel: "Confirm",
  });

  if (!confirmed) return;

  const updated = await saveAiSwipeRecord(resolved);
  showToast(updated ? "Swipe updated." : "Swipe added.");
}

async function processAiRpCommand(intent) {
  const resolved = await collectAiRpCommand(intent);
  if (!resolved) return;

  const confirmed = await showAiConfirm({
    title: resolved.action === "update" ? "Confirm RP spend update" : "Confirm RP spend add",
    subtitle: "Review the interpreted RP spend before saving.",
    bodyHtml: buildAiRpSummary(resolved),
    confirmLabel: "Confirm",
  });

  if (!confirmed) return;

  const updated = await saveAiRpRecord(resolved);
  showToast(updated ? "RP spend updated." : "RP spend saved.");
}

async function processAiLoungeCommand(intent) {
  const resolved = await collectAiLoungeCommand(intent);
  if (!resolved) return;

  const confirmed = await showAiConfirm({
    title: resolved.action === "update" ? "Confirm lounge update" : "Confirm lounge visit",
    subtitle: "Review the visit details before saving.",
    bodyHtml: buildAiLoungeSummary(resolved),
    confirmLabel: "Confirm",
  });

  if (!confirmed) return;

  const updated = await saveAiLoungeRecord(resolved);
  showToast(updated ? "Benefit updated." : "Benefit saved.");
}

async function processAiPortfolioCommand(intent) {
  const resolved = await collectAiPortfolioCommand(intent);
  if (!resolved) return;

  const confirmed = await showAiConfirm({
    title: "Confirm portfolio update",
    subtitle: "Review the interpreted card changes before saving.",
    bodyHtml: buildAiPortfolioSummary(resolved),
    confirmLabel: "Confirm",
  });

  if (!confirmed) return;

  await saveAiPortfolioRecord(resolved);
  showToast("Portfolio updated.");
}

async function collectAiSwipeCommand(intent) {
  const resolved = {
    ...intent,
    action: intent.action === "update" ? "update" : "add",
  };

  resolved.card = resolved.card || await promptForCard(intent, "Which card?");
  if (!resolved.card) return null;

  if (resolved.action === "update") {
    const existing = await resolveAiUpdateCandidate(
      resolved,
      findSwipeMatchesForIntent(resolved),
      formatAiSwipeCandidate,
      "Which swipe should I update?",
      "More than one swipe matches. Select the exact saved record."
    );
    if (!existing) return null;
    resolved.existingId = existing.id;
    resolved.existingRecord = existing;
  }

  if (!resolved.category) {
    resolved.category = resolved.existingRecord?.category || await showAiPrompt({
      title: "Business or Personal?",
      message: "Choose the swipe category.",
      options: [
        { value: "business", label: "Business" },
        { value: "reliance", label: "Reliance" },
        { value: "personal", label: "Personal" },
      ],
      value: "business",
    });
  }
  if (!resolved.category) return null;

  if (!resolved.swipeType) {
    resolved.swipeType = resolved.existingRecord?.type || await showAiPrompt({
      title: "Full Swipe or EMI?",
      message: "Choose how this swipe should be recorded.",
      options: [
        { value: "F", label: "Full Swipe" },
        { value: "E", label: "EMI" },
      ],
      value: "F",
    });
  }
  if (!resolved.swipeType) return null;

  if (!resolved.financialYear) {
    const financialYearOptions = getAiFinancialYearOptions();
    resolved.financialYear = resolved.existingRecord?.financialYear || await showAiPrompt({
      title: "Financial year",
      message: "Select the financial year for the swipe.",
      options: financialYearOptions.map((value) => ({ value, label: value })),
      value: getCurrentFinancialYearLabel(),
    });
  }
  if (!resolved.financialYear) return null;

  if (!resolved.amount) {
    const amountValue = await showAiPrompt({
      title: "Swipe amount",
      message: resolved.action === "update" ? "Enter the new swipe value." : "Enter the swipe value.",
      type: "number",
      placeholder: "25000",
    });
    resolved.amount = toNumber(amountValue);
  }
  if (!resolved.amount) return null;

  if (normalizeSwipeCategory(resolved.category) === "personal" && !resolved.spentFor) {
    if (resolved.existingRecord?.spentFor) {
      resolved.spentFor = resolved.existingRecord.spentFor;
    } else {
      const spentForSuggestions = getAiSuggestedSpentFor(resolved.card, resolved.category);
      resolved.spentFor = await showAiPrompt({
        title: "Spent for",
        message: "This is mandatory for personal swipes.",
        type: "text",
        placeholder: "e.g. Laptop, Rent",
        suggestions: spentForSuggestions,
      });
    }
  }

  resolved.spentFor = normalizeAiFreeText(resolved.spentFor, resolved.card, resolved.knowledge);
  if (normalizeSwipeCategory(resolved.category) === "personal" && !resolved.spentFor) return null;

  return resolved;
}

async function collectAiRpCommand(intent) {
  const resolved = {
    ...intent,
    action: intent.action === "update" ? "update" : "add",
  };

  resolved.card = resolved.card || await promptForCard(intent, "Which card?");
  if (!resolved.card) return null;

  let isPartnerProgram = isAiPartnerRpCommand(resolved);

  if (resolved.action === "update") {
    const existing = await resolveAiUpdateCandidate(
      resolved,
      findRpMatchesForIntent(resolved),
      formatAiRpCandidate,
      "Which RP spend should I update?",
      "More than one RP spend matches. Select the exact saved record."
    );
    if (!existing) return null;
    resolved.existingId = existing.id;
    resolved.existingRecord = existing;
    if (isPartnerProgramRpSpend(existing)) {
      isPartnerProgram = true;
      if (!resolved.partnerName) resolved.partnerName = existing.partnerName;
      if (!resolved.partnerTransferRatio) resolved.partnerTransferRatio = existing.partnerTransferRatio;
    }

    const normalizedUpdate = normalizeAiText(resolved.rawQuery || "");
    const explicitlyChangesPoints = /\b\d[\d,]*(?:\.\d+)?\s*(?:points?|miles?)\b/.test(normalizedUpdate)
      || /\bpoints?\s+(?:from|to|used|spent|redeemed)\b/.test(normalizedUpdate);
    const explicitlyChangesValue = /\b(?:value|worth|cash|monetary value)\s+(?:from|to|of|is|=)/.test(normalizedUpdate)
      || resolved.matchPointsValue > 0;
    if (!explicitlyChangesPoints) resolved.points = getRpSpendTotalPoints(existing);
    if (!explicitlyChangesValue) resolved.pointsValue = toNumber(existing.pointsValue);
  }

  if (isPartnerProgram && !resolved.partnerName) {
    resolved.partnerName = await showAiPrompt({
      title: "Partner program",
      message: "Enter the airline or hotel partner name.",
      type: "text",
      placeholder: "e.g. Accor, Marriott, Emirates",
    });
  }
  if (isPartnerProgram && !resolved.partnerName) return null;

  if (isPartnerProgram && !resolved.partnerTransferRatio) {
    resolved.partnerTransferRatio = await showAiPrompt({
      title: "Transfer ratio",
      message: "Enter the partner transfer ratio, for example 1:2.",
      type: "text",
      placeholder: "1:2",
    });
  }
  if (isPartnerProgram && !parsePartnerTransferRatio(resolved.partnerTransferRatio)) {
    showToast("Enter a valid partner transfer ratio such as 1:2.");
    return null;
  }

  if (isPartnerProgram && (!resolved.productName || normalizeAiText(resolved.productName).includes(normalizeAiText(resolved.partnerName)))) {
    resolved.productName = resolved.existingRecord?.productName || resolved.partnerName;
  }

  if (!resolved.productName) {
    resolved.productName = resolved.existingRecord?.productName || (isPartnerProgram ? resolved.partnerName : await showAiPrompt({
      title: "Product name",
      message: "Tell me what this RP spend is for.",
      type: "text",
      placeholder: "e.g. Atlas miles",
    }));
  }
  if (!resolved.productName) return null;

  if (!resolved.points) {
    const pointsValue = await showAiPrompt({
      title: "Points used",
      message: "Enter the source-card points used.",
      type: "number",
      placeholder: "6000",
    });
    resolved.points = toNumber(pointsValue);
  }
  if (!resolved.points) return null;

  if (!resolved.pointsValue && !resolved.cardPaid && !resolved.voucherPaid && !resolved.redemptionCharges) {
    resolved.pointsValue = await showAiPrompt({
      title: "Value paid",
      message: isPartnerProgram
        ? "Enter the manual monetary value of the partner points."
        : "Enter the cash value paid for this reward spend.",
      type: "number",
      placeholder: "9000",
      required: isPartnerProgram ? true : false,
    });
    resolved.pointsValue = toNumber(resolved.pointsValue);
  }

  if (isPartnerProgram) {
    resolved.partnerProgram = true;
    resolved.pointsReceived = computePartnerTransferPoints(resolved.points, parsePartnerTransferRatio(resolved.partnerTransferRatio));
  }

  return resolved;
}

function isAiPartnerRpCommand(intent) {
  const normalized = normalizeAiText(intent?.rawQuery || "");
  return Boolean(intent?.partnerName || intent?.partnerTransferRatio)
    || /\b(partner|airline|hotel|transfer|miles transfer|points transfer)\b/.test(normalized);
}

async function collectAiLoungeCommand(intent) {
  const resolved = {
    ...intent,
    action: intent.action === "update" ? "update" : "add",
  };

  resolved.card = resolved.card || await promptForCard(intent, "Which card?");
  if (!resolved.card) return null;

  if (!resolved.loungeType) {
    resolved.loungeType = await showAiPrompt({
      title: "Benefit type",
      message: "Choose the lounge or benefit type.",
      options: [
        { value: "Domestic", label: "Domestic Lounge" },
        { value: "International", label: "International Lounge" },
        { value: "Domestic_Golf", label: "Domestic Golf" },
        { value: "International_Golf", label: "International Golf" },
        { value: "Domestic_Restaurant", label: "Domestic Restaurant" },
        { value: "International_Restaurant", label: "International Restaurant" },
        { value: "Domestic_Spa", label: "Domestic Spa" },
        { value: "International_Spa", label: "International Spa" },
        { value: "Meet_Greet", label: "Meet & Greet" },
        { value: "Airport_Transfer", label: "Airport Transfer" },
      ],
      value: "Domestic",
    });
  }
  if (!resolved.loungeType) return null;

  if (!resolved.members) {
    const membersValue = await showAiPrompt({
      title: "Members",
      message: "How many members used the benefit?",
      type: "number",
      placeholder: "3",
      value: "1",
    });
    resolved.members = Math.max(1, Math.round(toNumber(membersValue)));
  }
  if (!resolved.members) resolved.members = 1;

  if (!resolved.airport) {
    resolved.airport = await showAiPrompt({
      title: "Airport / location",
      message: "Enter the airport, golf course, or lounge location.",
      type: "text",
      placeholder: "Chennai",
    });
  }
  resolved.airport = normalizeAiFreeText(resolved.airport, resolved.card, resolved.knowledge);
  if (!resolved.airport) return null;

  if (!resolved.pointsValue) {
    const perPerson = await showAiPrompt({
      title: "Value per person",
      message: "Enter the per-person value for this lounge visit.",
      type: "number",
      placeholder: "1500",
    });
    resolved.pointsValue = toNumber(perPerson);
  }

  resolved.date = resolved.date || new Date().toISOString().slice(0, 10);
  return resolved;
}

async function collectAiPortfolioCommand(intent) {
  const resolved = {
    ...intent,
    action: intent.action === "update" ? "update" : "add",
  };

  resolved.card = resolved.card || await promptForCard(intent, "Which card?");
  if (!resolved.card) return null;

  if (!resolved.points) {
    const pointsValue = await showAiPrompt({
      title: "Points",
      message: "Enter the points to add.",
      type: "number",
      placeholder: "5000",
    });
    resolved.points = toNumber(pointsValue);
  }
  if (!resolved.points) return null;

  return resolved;
}

async function promptForCard(intent, title) {
  const candidates = (intent.cardCandidates || []).slice(0, 6);
  const suggestions = candidates.map((card) => formatCardName(card));
  const cardLabel = await showAiPrompt({
    title,
    message: suggestions.length ? "I found these matching cards. Type the exact card name or pick one below." : "Type the exact card name.",
    type: "text",
    placeholder: "Card name",
    suggestions,
  });
  if (!cardLabel) return null;

  const exact = findCardByLabel(cardLabel);
  if (exact) return exact;

  const fallback = findCardByLabel(intent.rawQuery) || findCardByLabel(intent.normalizedQuery);
  return fallback || null;
}

function findCardByLabel(label) {
  const normalized = normalizeAiText(label);
  const cards = state.cards.slice();
  const exactLabel = cards.find((card) => normalizeAiText(formatCardName(card)) === normalized || normalizeAiText(card.name) === normalized);
  if (exactLabel) return exactLabel;

  return null;
}

function escapeRegex(value) {
  return String(value || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripCardMentions(text, card) {
  let output = String(text || "").trim();
  if (!card) return output;

  [card.name, card.issuer, formatCardName(card)]
    .filter(Boolean)
    .forEach((part) => {
      output = output.replace(new RegExp(`\\b${escapeRegex(part)}\\b`, "gi"), " ");
    });

  return output.replace(/\s+/g, " ").trim();
}

function buildAiSwipeSummary(resolved) {
  return `
    <div class="ai-search-results">
      <section class="ai-search-section">
        <div class="ai-result-card">
          <strong>${escapeHtml(formatCardName(resolved.card))}</strong>
          <div class="ai-result-meta">${escapeHtml(getSwipeCategoryLabel(resolved.category))} | ${escapeHtml(resolved.swipeType === "E" ? "EMI" : "Full Swipe")} | ${escapeHtml(normalizeFinancialYear(resolved.financialYear))}</div>
          <div class="ai-result-meta">Amount ${escapeHtml(formatMoney(resolved.amount))}</div>
          ${normalizeSwipeCategory(resolved.category) === "personal" ? `<div class="ai-result-meta">Spent for ${escapeHtml(resolved.spentFor || "")}</div>` : ""}
        </div>
      </section>
    </div>
  `;
}

function buildAiRpSummary(resolved) {
  const isPartnerProgram = Boolean(resolved.partnerProgram || resolved.partnerName || resolved.partnerTransferRatio);
  const pointsLine = isPartnerProgram
    ? `Source points ${formatPoints(resolved.points)} | Partner points received ${formatPoints(resolved.pointsReceived || computePartnerTransferPoints(resolved.points, parsePartnerTransferRatio(resolved.partnerTransferRatio)))} | Ratio ${resolved.partnerTransferRatio}`
    : `Points ${formatPoints(resolved.points)}`;
  return `
    <div class="ai-search-results">
      <section class="ai-search-section">
        <div class="ai-result-card">
          <strong>${escapeHtml(formatCardName(resolved.card))}</strong>
          <div class="ai-result-meta">${escapeHtml(resolved.productName || resolved.partnerName || "")}</div>
          <div class="ai-result-meta">${escapeHtml(pointsLine)} | Value ${escapeHtml(formatMoney(resolved.pointsValue || 0))}</div>
        </div>
      </section>
    </div>
  `;
}

function buildAiLoungeSummary(resolved) {
  const perPerson = toNumber(resolved.pointsValue);
  const total = Math.max(1, toNumber(resolved.members) || 1) * perPerson;
  return `
    <div class="ai-search-results">
      <section class="ai-search-section">
        <div class="ai-result-card">
          <strong>${escapeHtml(formatCardName(resolved.card))}</strong>
          <div class="ai-result-meta">${escapeHtml(resolved.loungeType || "")} | ${escapeHtml(resolved.airport || "")}</div>
          <div class="ai-result-meta">${escapeHtml(String(resolved.members || 1))} members | ${escapeHtml(formatMoney(perPerson))} per person | ${escapeHtml(formatMoney(total))} total</div>
        </div>
      </section>
    </div>
  `;
}

function buildAiPortfolioSummary(resolved) {
  return `
    <div class="ai-search-results">
      <section class="ai-search-section">
        <div class="ai-result-card">
          <strong>${escapeHtml(formatCardName(resolved.card))}</strong>
          <div class="ai-result-meta">Add ${escapeHtml(formatPoints(resolved.points))} points</div>
        </div>
      </section>
    </div>
  `;
}

function findSwipeMatchForIntent(intent) {
  return findSwipeMatchesForIntent(intent)[0] || null;
}

function findSwipeMatchesForIntent(intent) {
  const cardId = intent.card?.id || "";
  const matchAmount = toNumber(intent.matchAmount);
  const candidates = state.swipes.filter((swipe) => {
    if (cardId && swipe.cardId !== cardId) return false;
    if (intent.category && normalizeSwipeCategory(swipe.category) !== normalizeSwipeCategory(intent.category)) return false;
    if (intent.swipeType && swipe.type !== intent.swipeType) return false;
    if (intent.financialYear && normalizeFinancialYear(swipe.financialYear) !== normalizeFinancialYear(intent.financialYear)) return false;
    if (matchAmount > 0 && toNumber(swipe.amount) !== matchAmount) return false;
    if (intent.action !== "update" && !matchAmount && intent.amount && toNumber(swipe.amount) !== toNumber(intent.amount)) return false;
    if (intent.spentFor && normalizeAiText(swipe.spentFor) !== normalizeAiText(intent.spentFor)) return false;
    return true;
  });

  return candidates.sort((a, b) => getSwipeCreatedTime(b) - getSwipeCreatedTime(a));
}

function findRpMatchForIntent(intent) {
  return findRpMatchesForIntent(intent)[0] || null;
}

function findRpMatchesForIntent(intent) {
  const cardId = intent.card?.id || "";
  const matchPoints = toNumber(intent.matchPoints);
  const matchPointsValue = toNumber(intent.matchPointsValue);
  const candidates = state.rpSpends.filter((rpSpend) => {
    if (cardId && !isRpSpendForCard(rpSpend, cardId)) return false;
    if (intent.productName && normalizeAiText(rpSpend.productName) !== normalizeAiText(intent.productName)) return false;
    if (intent.purchasedFrom && normalizeAiText(rpSpend.purchasedFrom || rpSpend.partnerName) !== normalizeAiText(intent.purchasedFrom)) return false;
    if (intent.partnerName && normalizeAiText(rpSpend.partnerName || rpSpend.purchasedFrom) !== normalizeAiText(intent.partnerName)) return false;
    if (matchPoints > 0 && getRpSpendTotalPoints(rpSpend) !== matchPoints && getRpSpendRedemptionAmount(rpSpend) !== matchPoints) return false;
    if (matchPointsValue > 0 && toNumber(rpSpend.pointsValue) !== matchPointsValue) return false;
    if (intent.action !== "update" && !matchPoints && intent.points && getRpSpendTotalPoints(rpSpend) !== toNumber(intent.points)) return false;
    return true;
  });

  return candidates.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

function formatAiSwipeCandidate(swipe) {
  const card = getCardById(swipe.cardId);
  return `${formatCardName(card)} | ${formatMoney(swipe.amount)} | ${getSwipeCategoryLabel(swipe.category)} | ${swipe.spentFor || "No spent-for note"} | ${swipe.financialYear || "No FY"}`;
}

function formatAiRpCandidate(rpSpend) {
  const card = getRpSpendDisplayCard(rpSpend);
  const source = card ? formatCardName(card) : formatRpSourceName(rpSpend.cardId);
  const partner = rpSpend.partnerName ? ` | ${rpSpend.partnerName}` : "";
  return `${source}${partner} | ${rpSpend.productName || "Reward spend"} | ${formatPoints(getRpSpendTotalPoints(rpSpend))} | ${formatMoney(toNumber(rpSpend.pointsValue))}`;
}

async function resolveAiUpdateCandidate(intent, candidates, formatCandidate, title, message) {
  if (intent.action !== "update") return null;
  if (!candidates.length) {
    showToast("No matching record found. Add more identifying details such as amount, product, merchant, or FY.");
    return null;
  }
  if (candidates.length === 1) return candidates[0];

  const selectedId = await showAiPrompt({
    title,
    message,
    options: candidates.slice(0, 8).map((candidate) => ({
      value: candidate.id,
      label: formatCandidate(candidate),
    })),
  });

  return candidates.find((candidate) => candidate.id === selectedId) || null;
}
function findLoungeMatchForIntent(intent) {
  const cardId = intent.card?.id || "";
  const candidates = state.loungeVisits.filter((visit) => {
    if (cardId && visit.cardId !== cardId) return false;
    if (intent.airport && normalizeAiText(visit.airport) !== normalizeAiText(intent.airport)) return false;
    if (intent.loungeType && String(visit.loungeType || "") !== String(intent.loungeType || "")) return false;
    return true;
  });

  return candidates.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))[0] || null;
}

async function saveAiSwipeRecord(resolved) {
  const existing = resolved.action === "update"
    ? state.swipes.find((item) => item.id === resolved.existingId) || findSwipeMatchForIntent(resolved)
    : null;
  const swipe = normalizeSwipe({
    id: existing?.id || createId(),
    cardId: resolved.card?.id || existing?.cardId || "",
    amount: resolved.amount || existing?.amount,
    type: resolved.swipeType || existing?.type,
    financialYear: normalizeFinancialYear(resolved.financialYear || existing?.financialYear),
    category: normalizeSwipeCategory(resolved.category || existing?.category),
    spentFor: resolved.spentFor || existing?.spentFor || "",
    createdAt: existing?.createdAt || new Date().toISOString(),
  });

  if (existing) {
    const index = state.swipes.findIndex((item) => item.id === existing.id);
    if (index >= 0) state.swipes[index] = swipe;
  } else {
    state.swipes.push(swipe);
  }

  recordAiTrainingExample(resolved, swipe);
  await saveState();
  render();
  return Boolean(existing);
}

async function saveAiRpRecord(resolved) {
  const existing = resolved.action === "update"
    ? state.rpSpends.find((item) => item.id === resolved.existingId) || findRpMatchForIntent(resolved)
    : null;
  const card = resolved.card;
  const portfolioCard = card?.id ? getCardById(card.id) : null;
  const enteredPoints = toNumber(resolved.points);
  const isPartnerProgram = Boolean(resolved.partnerProgram || resolved.partnerName || resolved.partnerTransferRatio);
  const isPortfolioCard = Boolean(portfolioCard) && !isPartnerProgram;
  const partnerSourceCard = isPartnerProgram ? portfolioCard : null;
  let redeemedPoints = 0;

  if ((isPortfolioCard || partnerSourceCard) && enteredPoints > 0) {
    const priorRedeemedPoints = existing
      && getRpSpendRedeemedSourceCardId(existing) === card.id
      ? Math.min(getRpSpendTotalPoints(existing), toNumber(existing.redeemedPoints))
      : 0;
    const availablePoints = getCardUnredeemedPoints(partnerSourceCard || portfolioCard) + priorRedeemedPoints;

    if (enteredPoints > availablePoints) {
      showToast(`You can redeem up to ${formatPoints(availablePoints)} from ${formatCardShortName(partnerSourceCard || portfolioCard)}.`);
      return false;
    }

    redeemedPoints = enteredPoints;
  }

  const partnerRatio = isPartnerProgram ? parsePartnerTransferRatio(resolved.partnerTransferRatio) : null;
  const partnerPointsReceived = isPartnerProgram
    ? computePartnerTransferPoints(enteredPoints, partnerRatio)
    : 0;

  const rpSpend = normalizeRpSpend({
    id: existing?.id || createId(),
    purchaseId: existing?.purchaseId || existing?.id || createId(),
    cardId: isPartnerProgram ? partnerProgramPlatformValue : card.id,
    points: resolved.points || existing?.points,
    redeemedPoints,
    unredeemedPointsRecord: false,
    pointsValue: resolved.pointsValue || (existing?.pointsValue || 0),
    redemptionCharges: resolved.redemptionCharges || existing?.redemptionCharges || 0,
    cardPaid: resolved.cardPaid || existing?.cardPaid || 0,
    voucherPaid: resolved.voucherPaid || existing?.voucherPaid || 0,
    partnerProgram: isPartnerProgram,
    partnerName: isPartnerProgram ? resolved.partnerName : "",
    purchasedFrom: isPartnerProgram ? resolved.partnerName : (resolved.purchasedFrom || existing?.purchasedFrom || ""),
    originatingCardId: isPartnerProgram ? card.id : "",
    partnerTransferRatio: isPartnerProgram ? resolved.partnerTransferRatio : "",
    productName: resolved.productName || existing?.productName,
    pointsReceived: isPartnerProgram ? partnerPointsReceived : existing?.pointsReceived,
    createdAt: existing?.createdAt || new Date().toISOString(),
  });

  if (existing) {
    const index = state.rpSpends.findIndex((item) => item.id === existing.id);
    if (index >= 0) {
      restoreRpSpendRedemption(existing);
      state.rpSpends[index] = rpSpend;
    }
  } else {
    state.rpSpends.push(rpSpend);
  }

  if ((isPortfolioCard || partnerSourceCard) && enteredPoints > 0) {
    const result = applyCardPointRedemption(card.id, enteredPoints);
    if (!result.ok) {
      showToast(result.error);
      return false;
    }
  }

  recordAiTrainingExample(resolved, rpSpend);
  await saveState();
  render();
  return Boolean(existing);
}

async function saveAiLoungeRecord(resolved) {
  const existing = resolved.action === "update" ? findLoungeMatchForIntent(resolved) : null;
  const members = Math.max(1, Math.round(toNumber(resolved.members) || 1));
  const perPerson = toNumber(resolved.pointsValue);
  const visit = normalizeLoungeVisit({
    id: existing?.id || createId(),
    cardId: resolved.card.id,
    loungeType: resolved.loungeType,
    airport: resolved.airport,
    members,
    perPerson,
    total: members * perPerson,
    date: resolved.date || new Date().toISOString(),
    createdAt: existing?.createdAt || new Date().toISOString(),
  });

  if (existing) {
    const index = state.loungeVisits.findIndex((item) => item.id === existing.id);
    if (index >= 0) state.loungeVisits[index] = visit;
  } else {
    state.loungeVisits.push(visit);
  }

  syncLoungeBenefitsFromVisits();
  recordAiTrainingExample(resolved, visit);
  await saveState();
  render();
  return Boolean(existing);
}

async function saveAiPortfolioRecord(resolved) {
  const card = resolved.card;
  const existingIndex = state.cards.findIndex((item) => item.id === card.id);
  if (existingIndex < 0) return;

  const pointsToAdd = toNumber(resolved.points);
  if (pointsToAdd > 0) {
    upsertAiAddedPointsRewardSpend(card, pointsToAdd);
  }

  syncRpRedeemedBenefitsFromSpends();
  syncLoungeBenefitsFromVisits();
  recordAiTrainingExample(resolved, state.cards[existingIndex]);
  await saveState();
  render();
}

function upsertAiAddedPointsRewardSpend(card, pointsToAdd) {
  const amount = toNumber(pointsToAdd);
  if (!card || amount <= 0) return;

  const targetName = normalizeAiText(formatCardName(card));
  const matchingRows = state.rpSpends
    .map((row, index) => {
      if (row.cardId && row.cardId !== card.id) return null;

      const productName = normalizeAiText(row.productName);
      const purchasedFrom = normalizeAiText(row.purchasedFrom);
      const rowCardName = normalizeAiText(formatRpSourceName(row.cardId));
      const matchesProductName =
        productName &&
        (productName === targetName ||
          productName.includes(targetName) ||
          targetName.includes(productName));
      const matchesPurchasedFrom =
        purchasedFrom &&
        (purchasedFrom === targetName ||
          purchasedFrom.includes(targetName) ||
          targetName.includes(purchasedFrom));
      const matchesCardName =
        rowCardName &&
        (rowCardName === targetName ||
          rowCardName.includes(targetName) ||
          targetName.includes(rowCardName));

      const score =
        (matchesProductName ? 6 : 0) +
        (matchesPurchasedFrom ? 4 : 0) +
        (matchesCardName ? 5 : 0) +
        (row.cardId === card.id ? 2 : 0);

      return score > 0 ? { row, index, score } : null;
    })
    .filter(Boolean)
    .sort((a, b) => {
      const scoreDiff = b.score - a.score;
      if (scoreDiff) return scoreDiff;
      return new Date(b.row.createdAt || 0) - new Date(a.row.createdAt || 0) || b.index - a.index;
    });

  const existingIndex = matchingRows[0]?.index ?? -1;
  const existing = existingIndex >= 0 ? state.rpSpends[existingIndex] : null;
  const currentPoints = existing ? toNumber(existing.points) : 0;
  const purchaseId = existing?.purchaseId || existing?.id || `ai-added-points-${card.id}`;

  const rpSpend = normalizeRpSpend({
    ...(existing || {}),
    id: existing?.id || createId(),
    purchaseId,
    cardId: card.id,
    points: currentPoints + amount,
    pointsValue: existing ? existing.pointsValue : 0,
    redemptionCharges: existing ? existing.redemptionCharges : 0,
    cardPaid: existing ? existing.cardPaid : 0,
    voucherPaid: existing ? existing.voucherPaid : 0,
    purchasedFrom: existing?.purchasedFrom || "AI Search",
    productName: existing?.productName || formatCardName(card),
    createdAt: existing?.createdAt || new Date().toISOString(),
  });

  if (existingIndex >= 0) {
    state.rpSpends[existingIndex] = rpSpend;
  } else {
    state.rpSpends.push(rpSpend);
  }
}

function initUiEnhancements() {
  document.documentElement.classList.add("ui-revamp-ready");
  document.body?.classList.add("ui-enhanced");

  // Enhance Personal Tracker Header
  const header = document.querySelector('header h1, .app-header h1');
  if (header) {
    header.style.fontFamily = "'Orbitron', 'Segoe UI', sans-serif";
    header.style.letterSpacing = "2px";
    header.style.textTransform = "uppercase";
    header.style.background = "linear-gradient(to right, #fff, #3b82f6, #10b981)";
    header.style.webkitBackgroundClip = "text";
    header.style.webkitTextFillColor = "transparent";
    header.style.filter = "drop-shadow(0 0 8px rgba(59, 130, 246, 0.5))";
    
    // Add a subtle animated glow effect
    header.animate([
      { filter: "drop-shadow(0 0 5px rgba(59, 130, 246, 0.3))" },
      { filter: "drop-shadow(0 0 15px rgba(16, 185, 129, 0.6))" },
      { filter: "drop-shadow(0 0 5px rgba(59, 130, 246, 0.3))" }
    ], { duration: 3000, iterations: Infinity });
  }

  getViews().forEach((view) => {
    view?.classList.add("app-view");
  });

  document.addEventListener("focusin", handleFieldFocus);
  document.addEventListener("focusout", handleFieldBlur);
  document.addEventListener("input", handleFieldValueChange);
  document.addEventListener("change", handleFieldValueChange);

  refreshAllFieldStates();
  syncActiveViewClasses();
  updateAppHeaderTitle(state.currentView);

  requestAnimationFrame(() => {
    document.body?.classList.add("ui-hydrated");
    animateActiveView(state.currentView);
  });
}

function getViews() {
  return [els.dashboardView, els.expensesView, els.toolsView, els.portfolioView, els.walletView, els.swipesView, els.rpSpendsView, els.pprView, els.statementsView, els.loungeView, els.intlTravelView, els.interestIncomeView, els.investmentsView].filter(Boolean);
}

function handleDashboardStudioAction(event) {
  const navTarget = event.target.closest?.("[data-dashboard-nav]");
  if (navTarget) {
    const view = navTarget.dataset.dashboardNav;
    if (view) showView(view);
    return;
  }

  const actionTarget = event.target.closest?.("[data-dashboard-action]");
  if (actionTarget) {
    const action = actionTarget.dataset.dashboardAction;
    if (action === "export") els.exportBtn?.click();
    if (action === "import") els.importBtn?.click();
    if (action === "logout") els.lockBtn?.click();
    return;
  }

  const focusTarget = event.target.closest?.("[data-dashboard-focus]");
  if (focusTarget?.dataset.dashboardFocus === "ai") {
    if (state.currentView !== "dashboard") showView("dashboard");
    openAiSearchModal();
  }
}

function syncActiveViewClasses() {
  const viewMap = {
    dashboard: els.dashboardView,
    expenses: els.expensesView,
    tools: els.toolsView,
    portfolio: els.portfolioView,
    wallet: els.walletView,
    swipes: els.swipesView,
    rpSpends: els.rpSpendsView,
    ppr: els.pprView,
    statements: els.statementsView,
    lounge: els.loungeView,
    intlTravel: els.intlTravelView,
    interestIncome: els.interestIncomeView,
    investments: els.investmentsView,
  };

  if (document.body) {
    document.body.dataset.view = state.currentView;
  }

  Object.entries(viewMap).forEach(([name, view]) => {
    view?.classList.toggle("is-active-view", name === state.currentView);
  });

  document.querySelectorAll("[data-dashboard-nav]").forEach((button) => {
    const isActive = button.dataset.dashboardNav === state.currentView;
    button.classList.toggle("is-active", isActive);
    if (isActive) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });
}

function animateActiveView(view) {
  if (shouldReduceMotion()) return;

  const viewEl = {
    dashboard: els.dashboardView,
    expenses: els.expensesView,
    tools: els.toolsView,
    portfolio: els.portfolioView,
    wallet: els.walletView,
    swipes: els.swipesView,
    rpSpends: els.rpSpendsView,
    ppr: els.pprView,
    statements: els.statementsView,
    lounge: els.loungeView,
    intlTravel: els.intlTravelView,
    interestIncome: els.interestIncomeView,
    investments: els.investmentsView,
  }[view];

  if (!viewEl) return;

  viewEl.classList.remove("view-enter");
  void viewEl.offsetWidth;
  viewEl.classList.add("view-enter");

  window.setTimeout(() => {
    viewEl.classList.remove("view-enter");
  }, 520);
}

function handleFieldFocus(event) {
  event.target.closest?.(".field")?.classList.add("is-focused");
}

function handleFieldBlur(event) {
  event.target.closest?.(".field")?.classList.remove("is-focused");
  refreshFieldState(event.target);
}

function handleFieldValueChange(event) {
  refreshFieldState(event.target);
}

function refreshAllFieldStates() {
  document.querySelectorAll(".field input, .field select, .field textarea").forEach(refreshFieldState);
}

function refreshFieldState(control) {
  if (!control?.matches?.("input, select, textarea")) return;

  const field = control.closest(".field");
  if (!field) return;

  const hasValue = control.type === "checkbox" || control.type === "radio"
    ? control.checked
    : String(control.value || "").trim() !== "";

  field.classList.toggle("has-value", hasValue);
}

function shouldReduceMotion() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
}

function updateAppBackButton() {
  const button = document.getElementById("lockBtn");
  if (!button) return;

  const label = button.querySelector("span");
  if (label) label.textContent = "Logout";
  else button.textContent = "Logout";
  button.title = "Logout";
  button.setAttribute("aria-label", button.title);
  button.style.display = "flex";
}

function scrollToPageTop() {
  window.scrollTo({ top: 0, behavior: shouldReduceMotion() ? "auto" : "smooth" });
}

function updateScrollTopButton() {
  if (!els.scrollTopBtn) return;

  const isWidgetView = state.currentView !== "dashboard";
  const isScrolled = window.scrollY > 120;
  els.scrollTopBtn.classList.toggle("is-visible", isWidgetView && isScrolled);
}

function setWidgetValueState(element, value) {
  if (!element) return;

  const stateKey = toNumber(value) > 0 ? "profit" : "loss";
  element.dataset.valueState = stateKey;

  const card = element.closest(".metric-card");
  if (!card) return;

  card.classList.remove("profit", "loss", "breakeven");
  card.classList.add(stateKey);
}

function normalizeViewName(view) {
  return ["dashboard", "expenses", "tools", "portfolio", "wallet", "swipes", "rpSpends", "ppr", "statements", "lounge", "intlTravel", "interestIncome", "investments"].includes(view) ? view : "dashboard";
}

function renderExpensesDashboardWidget() {
  const targets = [els.dashboardExpensesValue, els.dashboardExpensesPrevious, els.dashboardExpensesChange, els.dashboardExpensesCategories];
  if (!targets.some(Boolean)) return;
  const format = (cents) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((Number(cents) || 0) / 100);
  const monthKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
  const thisMonth = monthKey(new Date());
  const previousDate = new Date();
  previousDate.setDate(1);
  previousDate.setMonth(previousDate.getMonth() - 1);
  const previousMonth = monthKey(previousDate);
  let data = null;
  try { data = JSON.parse(localStorage.getItem("monthly-spend-tracker:v1") || "null"); } catch { data = null; }
  const entries = Array.isArray(data?.entries) ? data.entries : [];
  const currentEntries = entries.filter((entry) => entry?.month === thisMonth && Number.isSafeInteger(entry.amountCents));
  const previousEntries = entries.filter((entry) => entry?.month === previousMonth && Number.isSafeInteger(entry.amountCents));
  const currentTotal = currentEntries.reduce((sum, entry) => sum + entry.amountCents, 0);
  const previousTotal = previousEntries.reduce((sum, entry) => sum + entry.amountCents, 0);
  const difference = currentTotal - previousTotal;
  if (els.dashboardExpensesValue) els.dashboardExpensesValue.textContent = format(currentTotal);
  if (els.dashboardExpensesPrevious) els.dashboardExpensesPrevious.textContent = format(previousTotal);
  if (els.dashboardExpensesChange) {
    els.dashboardExpensesChange.textContent = difference === 0 ? "—" : `${difference > 0 ? "↑ " : "↓ "}${format(Math.abs(difference))}`;
    els.dashboardExpensesChange.dataset.valueState = difference > 0 ? "loss" : difference < 0 ? "profit" : "neutral";
  }
  if (els.dashboardExpensesCategories) els.dashboardExpensesCategories.textContent = String(new Set(currentEntries.map((entry) => entry.categoryId).filter(Boolean)).size);
  if (els.dashboardExpensesHint) els.dashboardExpensesHint.textContent = data ? "Saved privately in this browser" : "Open to start tracking monthly spends";
}

function renderToolsSearchResults() {
  if (!els.toolsResults || !els.toolsSearchInput) return;
  const query = els.toolsSearchInput.value.trim().toLocaleLowerCase();
  const cards = [...els.toolsResults.querySelectorAll("[data-tool-card]")];
  let visibleCount = 0;

  cards.forEach((card) => {
    const matches = !query || `${card.dataset.search || ""} ${card.textContent}`.toLocaleLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  if (els.toolsResultCount) {
    els.toolsResultCount.textContent = query
      ? `${visibleCount} ${visibleCount === 1 ? "service" : "services"} found`
      : "Available tools";
  }
  if (els.toolsNoResults) els.toolsNoResults.hidden = visibleCount > 0;
}

function openPdfTool(tool) {
  if (!els.toolsPdfEditor || !els.toolsEditorPanel) return;
  const isUnlock = tool === "unlock";
  if (els.toolsEditorTitle) els.toolsEditorTitle.textContent = isUnlock ? "Remove PDF password" : "PDF editor";
  if (els.toolsEditorDescription) {
    els.toolsEditorDescription.textContent = isUnlock
      ? "Unlock a PDF using a password you already know."
      : "Rotate, reorder, or delete pages, add text, or cover page numbers.";
  }
  els.toolsPdfEditor.src = `pdf-editor/index.html?tool=${encodeURIComponent(isUnlock ? "unlock" : "edit")}`;
  els.toolsEditorPanel.hidden = false;
  els.toolsEditorPanel.scrollIntoView({ behavior: shouldReduceMotion() ? "auto" : "smooth", block: "start" });
}

function renderDashboard() {
  renderExpensesDashboardWidget();
  const totals = getTotals(state.cards);
  const swipeTotal = getSwipeTotal();
  const swipeCategoryTotals = getSwipeCategoryTotals();
  const rpPointsUsageTotals = getRpPointsUsageTotals();
  const pprSummary = getPprSummary();
  const loungeTotal = getLoungeVisitTotal();
  const intlTravelTotals = getIntlTravelTotals();
  const incomeTotals = getIncomeLedgerTotals();
  const portfolioRecovery = totals.deficit
    ? Math.min(100, (totals.surplus / totals.deficit) * 100)
    : totals.surplus
      ? 100
      : 0;
  const businessShare = swipeTotal > 0 ? (swipeCategoryTotals.business / swipeTotal) * 100 : 0;
  const personalShare = swipeTotal > 0 ? (swipeCategoryTotals.personal / swipeTotal) * 100 : 0;
  const formatShare = (value) => `${toNumber(value).toFixed(1).replace(/\.0$/, "")}%`;
  const loungeBenefitVisits = state.loungeVisits.filter(isLoungeBenefitVisit);
  const loungeVisitTypes = ["Domestic", "International"]
    .filter((type) => loungeBenefitVisits.some((visit) => visit.loungeType === type));
  const loungeAccessMethods = Array.from(new Set(
    loungeBenefitVisits
      .map((visit) => normalizeLoungeAccessMethod(visit.accessMethod))
      .filter(Boolean)
  ));
  const latestLoungeVisit = loungeBenefitVisits
    .slice()
    .sort((a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0))[0];
  const now = new Date();
  const greeting = now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";

  if (els.dashboardDateLabel) {
    const dateLabel = new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "long",
    }).format(now);
    els.dashboardDateLabel.textContent = `Portfolio pulse · ${dateLabel}`;
  }

  if (els.dashboardGreetingLead) {
    els.dashboardGreetingLead.textContent = `${greeting}.`;
  }

  if (els.dashboardNetValue) {
    els.dashboardNetValue.textContent = formatMoney(totals.net);
    els.dashboardNetValue.style.removeProperty("color");
    els.dashboardNetValue.dataset.valueState = totals.net > 0 ? "profit" : totals.net < 0 ? "loss" : "neutral";
    setWidgetValueState(els.dashboardNetValue, totals.net);
  }

  if (els.dashboardNetHint) {
    els.dashboardNetHint.textContent = `${state.cards.length} active ${state.cards.length === 1 ? "card" : "cards"} · Fees and benefits consolidated · Individual card drill-down retained`;
  }

  if (els.dashboardPortfolioFeeValue) {
    els.dashboardPortfolioFeeValue.textContent = formatMoney(totals.fees);
  }

  if (els.dashboardPortfolioPointsValue) {
    els.dashboardPortfolioPointsValue.textContent = formatPoints(rpPointsUsageTotals.notSpent);
  }

  if (els.dashboardPortfolioRecoveryValue) {
    els.dashboardPortfolioRecoveryValue.textContent = `${Math.round(portfolioRecovery)}%`;
  }

  if (els.dashboardHeroPoints) {
    els.dashboardHeroPoints.textContent = formatPoints(rpPointsUsageTotals.notSpent);
  }

  if (els.dashboardHeroNet) {
    els.dashboardHeroNet.textContent = formatMoney(totals.net);
    els.dashboardHeroNet.dataset.valueState = totals.net > 0 ? "profit" : totals.net < 0 ? "loss" : "neutral";
  }

  if (els.dashboardHeroStatus) {
    els.dashboardHeroStatus.textContent = totals.net > 0
      ? "Portfolio profitable"
      : totals.net < 0
        ? "Portfolio under recovery"
        : "Portfolio at break-even";
  }

  if (els.dashboardSwipeValue) {
    els.dashboardSwipeValue.textContent = formatMoney(swipeTotal);
  }

  if (els.dashboardSwipeHint) {
    els.dashboardSwipeHint.textContent = `${state.swipes.length} recorded ${state.swipes.length === 1 ? "spend" : "spends"}`;
  }

  if (els.dashboardSwipeBusinessBar) {
    els.dashboardSwipeBusinessBar.style.width = `${businessShare}%`;
  }

  if (els.dashboardSwipePersonalBar) {
    els.dashboardSwipePersonalBar.style.width = `${personalShare}%`;
  }

  if (els.dashboardSwipeBusinessLabel) {
    els.dashboardSwipeBusinessLabel.textContent = `Business · ${formatShare(businessShare)}`;
  }

  if (els.dashboardSwipePersonalLabel) {
    els.dashboardSwipePersonalLabel.textContent = `Personal · ${formatShare(personalShare)}`;
  }

  if (els.dashboardSwipeBusinessValue) {
    els.dashboardSwipeBusinessValue.textContent = formatMoney(swipeCategoryTotals.business);
  }

  if (els.dashboardSwipePersonalValue) {
    els.dashboardSwipePersonalValue.textContent = formatMoney(swipeCategoryTotals.personal);
  }

  if (els.dashboardLoungeValue) {
    els.dashboardLoungeValue.textContent = formatMoney(loungeTotal);
  }

  if (els.dashboardLoungeHint) {
    els.dashboardLoungeHint.textContent = `${loungeBenefitVisits.length} lounge ${loungeBenefitVisits.length === 1 ? "record" : "records"}`;
  }

  if (els.dashboardLoungeVisitTypes) {
    els.dashboardLoungeVisitTypes.textContent = loungeVisitTypes.length
      ? loungeVisitTypes.join(" + ")
      : "No visits recorded";
  }

  if (els.dashboardLoungeAccessMethods) {
    els.dashboardLoungeAccessMethods.textContent = loungeAccessMethods.length
      ? loungeAccessMethods.join(" · ")
      : "Not entered";
  }

  if (els.dashboardLoungeLatestVisit) {
    els.dashboardLoungeLatestVisit.textContent = latestLoungeVisit
      ? formatLoungeUsageDate(latestLoungeVisit.date || latestLoungeVisit.createdAt)
      : "Not entered";
  }

  if (els.dashboardRpValue) {
    els.dashboardRpValue.innerHTML = `
      <div class="dashboard-v2-points-item">
        <span>Redeemed</span>
        <strong>${escapeHtml(formatPoints(rpPointsUsageTotals.spent))}</strong>
        <small>Includes redemptions recorded at zero monetary value</small>
      </div>
      <div class="dashboard-v2-points-item">
        <span>Unredeemed</span>
        <strong>${escapeHtml(formatPoints(rpPointsUsageTotals.notSpent))}</strong>
        <small>Includes remaining welcome-benefit points</small>
      </div>
      <div class="dashboard-v2-points-detail">
        <span>Total points recorded</span>
        <strong>${escapeHtml(formatPoints(rpPointsUsageTotals.spent + rpPointsUsageTotals.notSpent))}</strong>
      </div>
      <div class="dashboard-v2-points-detail">
        <span>Axis grouping</span>
        <strong>Edge Rewards + Edge Miles</strong>
      </div>
    `;
  }

  if (els.dashboardRpHint) {
    els.dashboardRpHint.textContent = "";
  }

  if (els.dashboardPprValue) {
    els.dashboardPprValue.textContent = formatPoints(pprSummary.totalPoints);
  }

  if (els.dashboardPprHint) {
    els.dashboardPprHint.textContent = `${pprSummary.partnerCount} ${pprSummary.partnerCount === 1 ? "program" : "programs"} consolidated`;
  }

  if (els.dashboardPprPrograms) {
    const programNames = pprSummary.partnerRows.map((row) => row.partnerName).slice(0, 3);
    els.dashboardPprPrograms.textContent = programNames.length ? programNames.join(" · ") : "No programs";
  }

  if (els.dashboardPprEntries) {
    els.dashboardPprEntries.textContent = `${pprSummary.purchaseCount} ${pprSummary.purchaseCount === 1 ? "entry" : "entries"}`;
  }

  if (els.dashboardIntlTravelValue) {
    els.dashboardIntlTravelValue.textContent = `${intlTravelTotals.tripCount} ${intlTravelTotals.tripCount === 1 ? "trip" : "trips"}`;
  }

  if (els.dashboardIntlTravelHint) {
    els.dashboardIntlTravelHint.textContent = `${intlTravelTotals.expenseCount} ${intlTravelTotals.expenseCount === 1 ? "expense" : "expenses"}`;
  }

  if (els.dashboardIncomeNet) {
    els.dashboardIncomeNet.textContent = formatMoney(incomeTotals.net);
    els.dashboardIncomeNet.dataset.valueState = incomeTotals.net < 0 ? "loss" : "profit";
  }
  if (els.dashboardIncomeInterest) els.dashboardIncomeInterest.textContent = formatMoney(incomeTotals.interest);
  if (els.dashboardIncomeMisc) els.dashboardIncomeMisc.textContent = formatMoney(incomeTotals.misc);
  if (els.dashboardIncomeSpends) els.dashboardIncomeSpends.textContent = formatMoney(incomeTotals.spends);
  if (els.dashboardIncomeHint) {
    els.dashboardIncomeHint.textContent = `${incomeTotals.yearCount} calendar ${incomeTotals.yearCount === 1 ? "year" : "years"} · ${state.interestLedger.length} entries`;
  }

  const investmentGoldCost = state.investments.filter((entry) => entry.kind === "gold").reduce((sum, entry) => sum + toNumber(entry.cost), 0);
  const investmentDividends = state.investments.filter((entry) => entry.kind === "dividend").reduce((sum, entry) => sum + toNumber(entry.amount), 0);
  const investmentCompanies = normalizeInvestmentCompanies(state.investmentCompanies, state.investments);
  if (els.dashboardInvestmentValue) els.dashboardInvestmentValue.textContent = formatMoney(investmentGoldCost + investmentDividends);
  if (els.dashboardInvestmentGoldCost) els.dashboardInvestmentGoldCost.textContent = formatMoney(investmentGoldCost);
  if (els.dashboardInvestmentDividends) els.dashboardInvestmentDividends.textContent = formatMoney(investmentDividends);
  if (els.dashboardDividendTotal) els.dashboardDividendTotal.textContent = formatMoney(investmentDividends);
  if (els.dashboardInvestmentCompanies) els.dashboardInvestmentCompanies.textContent = String(investmentCompanies.length);
  if (els.dashboardInvestmentHint) {
    els.dashboardInvestmentHint.textContent = `${state.investments.length} ${state.investments.length === 1 ? "record" : "records"} · consolidated tracker`;
  }
  const dashboardRates = state.goldMarketRates?.rates || {};
  const dashboardPreviousRates = state.goldMarketRates?.previousDayRates || {};
  const updateDashboardGoldRate = (valueEl, changeEl, purity) => {
    if (!valueEl) return;
    const current = toNumber(dashboardRates[purity]);
    const previous = toNumber(dashboardPreviousRates[purity]);
    const delta = current && previous ? current - previous : 0;
    valueEl.textContent = current ? formatMoney(current) : "—";
    if (changeEl) {
      changeEl.textContent = delta > 0 ? `+${formatMoney(delta)} ▲` : delta < 0 ? `${formatMoney(delta)} ▼` : "";
      changeEl.className = `gold-market-rate-change ${delta > 0 ? "rate-up" : delta < 0 ? "rate-down" : ""}`;
      changeEl.hidden = !delta;
    }
  };
  updateDashboardGoldRate(els.dashboardGoldRate18, els.dashboardGoldRateChange18, "18K");
  updateDashboardGoldRate(els.dashboardGoldRate22, els.dashboardGoldRateChange22, "22K");
  updateDashboardGoldRate(els.dashboardGoldRate24, els.dashboardGoldRateChange24, "24K");
  if (els.dashboardGoldRateStatus) {
    const updated = state.goldMarketRates?.updatedAt ? new Date(state.goldMarketRates.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Not loaded";
    els.dashboardGoldRateStatus.textContent = state.goldMarketRates?.error ? `Live rate unavailable · ${state.goldMarketRates.error}` : `Updated ${updated}`;
  }
  const statementRecords = (state.statementRecords || []).filter((record) => isStatementCardVisible(record.cardName));
  const statementTotal = statementRecords.reduce((sum, record) => sum + toNumber(record.amount), 0);
  const statementCards = new Set(statementRecords.map((record) => record.cardName).filter(Boolean));
  if (els.dashboardStatementsValue) els.dashboardStatementsValue.textContent = formatMoney(statementTotal);
  if (els.dashboardStatementsCount) els.dashboardStatementsCount.textContent = String(statementRecords.length);
  if (els.dashboardStatementsCards) els.dashboardStatementsCards.textContent = String(statementCards.size);

  renderDashboardTopBalances();
  renderDashboardUpcoming();
}

function getDashboardTopBalanceCards(limit = 4) {
  return state.cards
    .map((card) => ({ card, points: getCardUnredeemedPoints(card) }))
    .sort((a, b) => b.points - a.points || formatCardName(a.card).localeCompare(formatCardName(b.card)))
    .slice(0, Math.max(0, limit));
}

function getDashboardCardProgramLabel(card) {
  const axisProgram = getAxisProgram(card);
  const issuer = normalizeIssuerBank(card?.issuer || "");
  return axisProgram && axisProgram !== "Cashback"
    ? `${issuer} | ${axisProgram}`
    : issuer || "Issuer not set";
}

function renderDashboardTopBalances() {
  if (!els.dashboardTopBalancesList) return;

  const rows = getDashboardTopBalanceCards();
  if (!rows.length) {
    els.dashboardTopBalancesList.innerHTML = `
      <div class="dashboard-v2-empty-row">
        <strong>No cards yet</strong>
        <span>Add a card to see live balances here.</span>
      </div>
    `;
    return;
  }

  els.dashboardTopBalancesList.innerHTML = rows.map(({ card, points }) => `
    <div class="dashboard-v2-balance-row">
      <span class="dashboard-v2-card-symbol" aria-hidden="true">
        <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 10h18" /></svg>
      </span>
      <span class="dashboard-v2-balance-copy">
        <strong>${escapeHtml(card?.name || formatCardName(card))}</strong>
        <small>${escapeHtml(getDashboardCardProgramLabel(card))}</small>
      </span>
      <strong>${escapeHtml(formatPoints(points))}</strong>
    </div>
  `).join("");
}

function getDashboardUpcomingFees(limit = 3) {
  const now = new Date();
  const currentMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  return state.cards
    .flatMap((card) => (card.futureAnnualFees || []).map((fee) => {
      const month = normalizeMonth(fee.month);
      const date = month ? new Date(`${month}-01T00:00:00`) : null;
      return { card, fee, month, date };
    }))
    .filter(({ date }) => date && !Number.isNaN(date.getTime()) && date >= currentMonth)
    .sort((a, b) => a.date - b.date || formatCardName(a.card).localeCompare(formatCardName(b.card)))
    .slice(0, Math.max(0, limit));
}

function renderDashboardUpcoming() {
  if (!els.dashboardUpcomingList) return;

  const upcomingFees = getDashboardUpcomingFees();
  if (!upcomingFees.length) {
    els.dashboardUpcomingList.innerHTML = `
      <div class="dashboard-v2-empty-row">
        <strong>No upcoming fee records</strong>
        <span>Add a future annual fee from a card entry to see it here.</span>
      </div>
    `;
    return;
  }

  els.dashboardUpcomingList.innerHTML = upcomingFees.map(({ card, fee, month, date }) => {
    const monthLabel = new Intl.DateTimeFormat("en-US", { month: "short" }).format(date);
    const yearLabel = new Intl.DateTimeFormat("en-US", { year: "2-digit" }).format(date);
    return `
      <div class="dashboard-v2-upcoming-row">
        <time datetime="${escapeAttribute(month)}">
          <span>${escapeHtml(monthLabel)}</span>
          <strong>${escapeHtml(yearLabel)}</strong>
        </time>
        <span>
          <strong>${escapeHtml(card?.name || formatCardName(card))}</strong>
          <small>Annual fee · ${escapeHtml(formatMoney(fee.amount))}</small>
        </span>
      </div>
    `;
  }).join("");
}

function renderDashboardInsight() {
  if (!els.dashboardInsightTitle || !els.dashboardInsightText || !els.dashboardInsightButton) return;

  const welcomeCards = state.cards
    .map((card) => ({ card, allocation: getCardPointAllocation(card) }))
    .filter(({ allocation }) => allocation.welcomeRemainingPoints > 0)
    .sort((a, b) => b.allocation.welcomeRemainingPoints - a.allocation.welcomeRemainingPoints);

  if (welcomeCards.length) {
    const { card, allocation } = welcomeCards[0];
    els.dashboardInsightTitle.textContent = "Welcome benefits ready";
    els.dashboardInsightText.textContent = `${formatCardName(card)} still has ${formatPoints(allocation.welcomeRemainingPoints)} available to use.`;
    els.dashboardInsightButton.textContent = "Open Redemption";
    els.dashboardInsightButton.dataset.dashboardNav = "rpSpends";
    return;
  }

  const topBalance = getDashboardTopBalanceCards(1)[0];
  if (topBalance) {
    els.dashboardInsightTitle.textContent = "Highest spendable balance";
    els.dashboardInsightText.textContent = `${formatCardName(topBalance.card)} currently leads with ${formatPoints(topBalance.points)} ready to use.`;
    els.dashboardInsightButton.textContent = "Open Portfolio";
    els.dashboardInsightButton.dataset.dashboardNav = "portfolio";
    return;
  }

  els.dashboardInsightTitle.textContent = "Everything is mapped";
  els.dashboardInsightText.textContent = "Your portfolio is ready for the next reward decision.";
  els.dashboardInsightButton.textContent = "Open Redemption";
  els.dashboardInsightButton.dataset.dashboardNav = "rpSpends";
}

function formatIntlTravelAmount(value) {
  return toNumber(value).toLocaleString(undefined, { maximumFractionDigits: 2 });
}

function isIntlTravelRefund(expense) {
  return expense?.phase === "Refund / Adjustment";
}

function getIntlTravelExpenseLocalAmount(expense) {
  return toNumber(expense?.localAmount);
}

function getIntlTravelExpenseInrAmount(expense) {
  return toNumber(expense?.inrAmount) + toNumber(expense?.markupFee);
}

function getIntlTravelRegularExpenses(expenses = []) {
  return expenses.filter((expense) => !isIntlTravelRefund(expense));
}

function formatIntlTravelCurrencyAmount(currency, amount) {
  const value = toNumber(amount);
  return `${value < 0 ? "-" : ""}${currency} ${formatIntlTravelAmount(Math.abs(value))}`;
}

function getIntlTravelTripTotal(trip) {
  return getIntlTravelRegularExpenses(trip?.expenses || [])
    .reduce((sum, expense) => sum + getIntlTravelExpenseInrAmount(expense), 0);
}

function getIntlTravelTotals() {
  const trips = Array.isArray(state.intlTravelTrips) ? state.intlTravelTrips : [];
  const expenses = trips.flatMap((trip) => trip.expenses || []);
  const regularExpenses = getIntlTravelRegularExpenses(expenses);
  return {
    tripCount: trips.length,
    expenseCount: expenses.length,
    expenseInr: regularExpenses.reduce((sum, expense) => sum + toNumber(expense.inrAmount), 0),
    markupInr: regularExpenses.reduce((sum, expense) => sum + toNumber(expense.markupFee), 0),
    totalInr: regularExpenses.reduce((sum, expense) => sum + getIntlTravelExpenseInrAmount(expense), 0),
  };
}

function getIntlTravelTripCurrencies(trip) {
  return getIntlTravelCurrencyTotals(trip?.expenses || [])
    .sort((a, b) => b.localAmount - a.localAmount)
    .map(({ currency, localAmount }) => formatIntlTravelCurrencyAmount(currency, localAmount))
    .join(" | ");
}

function getIntlTravelCurrencyTotals(expenses = []) {
  const totals = new Map();
  getIntlTravelRegularExpenses(expenses).forEach((expense) => {
    const currency = expense.currency || "INR";
    const current = totals.get(currency) || { currency, localAmount: 0, inrAmount: 0 };
    current.localAmount += getIntlTravelExpenseLocalAmount(expense);
    current.inrAmount += getIntlTravelExpenseInrAmount(expense);
    totals.set(currency, current);
  });
  return Array.from(totals.values());
}

function getIntlTravelPhaseTotals(expenses = []) {
  const phases = [
    { key: "Pre-trip booking", label: "Pre-trip" },
    { key: "On-trip", label: "On-trip" },
    { key: "Refund / Adjustment", label: "Refund / Adjustment" },
  ];

  return phases.map((phase) => {
    const phaseExpenses = expenses.filter((expense) => expense.phase === phase.key);
    return {
      ...phase,
      expenses: phaseExpenses,
      totalInr: phaseExpenses.reduce((sum, expense) => sum + getIntlTravelExpenseInrAmount(expense), 0),
      currencies: phase.key === "Refund / Adjustment"
        ? getIntlTravelCurrencyTotalsIncludingRefunds(phaseExpenses)
        : getIntlTravelCurrencyTotals(phaseExpenses),
    };
  });
}

function getIntlTravelCurrencyTotalsIncludingRefunds(expenses = []) {
  const totals = new Map();
  expenses.forEach((expense) => {
    const currency = expense.currency || "INR";
    const current = totals.get(currency) || { currency, localAmount: 0, inrAmount: 0 };
    current.localAmount += getIntlTravelExpenseLocalAmount(expense);
    current.inrAmount += getIntlTravelExpenseInrAmount(expense);
    totals.set(currency, current);
  });
  return Array.from(totals.values());
}

function getIntlTravelPaymentLabel(expense) {
  return [
    expense.paymentMethod,
    expense.paymentSource,
    expense.refundMethod ? `Refund: ${expense.refundMethod}` : "",
  ].filter(Boolean).join(" | ");
}

function setIntlTravelFilterOptions(select, values, allLabel) {
  if (!select) return;
  const currentValue = select.value;
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b));
  select.innerHTML = [
    `<option value="all">${escapeHtml(allLabel)}</option>`,
    ...uniqueValues.map((value) => `<option value="${escapeAttribute(value)}">${escapeHtml(value)}</option>`),
  ].join("");
  select.value = uniqueValues.includes(currentValue) ? currentValue : "all";
}

function renderIntlTravelDetailFilterOptions(trip) {
  const expenses = trip?.expenses || [];
  setIntlTravelFilterOptions(
    els.intlTravelTypeFilter,
    expenses.map((expense) => expense.expenseType),
    "All types"
  );
  setIntlTravelFilterOptions(
    els.intlTravelCategoryFilter,
    expenses.map((expense) => expense.category),
    "All categories"
  );
  setIntlTravelFilterOptions(
    els.intlTravelPaymentFilter,
    expenses.map(getIntlTravelPaymentLabel),
    "All payments"
  );
}

function handleIntlTravelDetailFilterChange() {
  intlTravelExpensesAllExpanded = false;
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (trip) renderIntlTravelDetail(trip);
}

function openIntlTravelTripNotesForm() {
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip || !els.intlTravelTripNotesForm) return;

  closeIntlTravelConversionForm();
  els.intlTravelTripNotesInput.value = trip.notes || "";
  els.intlTravelTripNotesForm.style.display = "block";
  els.intlTravelTripNotesInput.focus();
}

function closeIntlTravelTripNotesForm() {
  if (els.intlTravelTripNotesForm) els.intlTravelTripNotesForm.style.display = "none";
}

async function saveIntlTravelTripNotes(event) {
  event.preventDefault();
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip) return;

  trip.notes = els.intlTravelTripNotesInput?.value.trim() || "";
  closeIntlTravelTripNotesForm();
  await saveState();
  render();
  showToast("Trip notes saved.");
}

function compareIntlTravelExpensesByDate(a, b) {
  const parseExpenseDate = (value) => {
    const text = String(value || "").trim();
    if (!text) return 0;
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return Date.parse(`${text}T00:00:00`);
    const dayFirstMatch = text.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/);
    if (dayFirstMatch) {
      const [, day, month, year] = dayFirstMatch;
      return Date.parse(`${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}T00:00:00`);
    }
    return Date.parse(text) || 0;
  };

  const aTime = parseExpenseDate(a.date);
  const bTime = parseExpenseDate(b.date);
  if (aTime && bTime) return aTime - bTime;
  if (aTime) return -1;
  if (bTime) return 1;
  return (Date.parse(a.createdAt || "") || 0) - (Date.parse(b.createdAt || "") || 0);
}

function getIntlTravelExpenseDisplayOrder(trip) {
  const expenses = [...(trip?.expenses || [])];
  const pinnedExpenses = expenses
    .filter((expense) => expense.manualBeforeId || expense.manualAfterId)
    .sort((a, b) => (a.manualOrder || 0) - (b.manualOrder || 0));
  const orderedExpenses = expenses
    .filter((expense) => !expense.manualBeforeId && !expense.manualAfterId)
    .sort(compareIntlTravelExpensesByDate);
  const pendingPinnedExpenses = [...pinnedExpenses];

  while (pendingPinnedExpenses.length) {
    let inserted = false;

    for (let index = 0; index < pendingPinnedExpenses.length; index += 1) {
      const expense = pendingPinnedExpenses[index];
      const anchorId = expense.manualAfterId || expense.manualBeforeId;
      const anchorIndex = orderedExpenses.findIndex((item) => item.id === anchorId);
      if (anchorIndex < 0) continue;

      const insertIndex = expense.manualAfterId ? anchorIndex + 1 : anchorIndex;
      orderedExpenses.splice(insertIndex, 0, expense);
      pendingPinnedExpenses.splice(index, 1);
      inserted = true;
      break;
    }

    if (!inserted) orderedExpenses.push(pendingPinnedExpenses.shift());
  }

  return orderedExpenses;
}

function getNextIntlTravelManualOrder(trip) {
  return (trip?.expenses || []).reduce(
    (highest, expense) => Math.max(highest, Number(expense.manualOrder) || 0),
    0
  ) + 1;
}

function handleIntlTravelExpenseDragStart(event) {
  const row = event.target.closest?.(".intl-travel-expense-row");
  if (!row) return;

  intlTravelDraggingExpenseId = row.dataset.expenseId || "";
  row.classList.add("is-dragging");
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", intlTravelDraggingExpenseId);
  }
}

function handleIntlTravelExpenseDragOver(event) {
  const row = event.target.closest?.(".intl-travel-expense-row");
  if (!row || !intlTravelDraggingExpenseId || row.dataset.expenseId === intlTravelDraggingExpenseId) return;

  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
  event.currentTarget.querySelectorAll(".intl-travel-expense-row.is-drag-over").forEach((item) => {
    item.classList.remove("is-drag-over");
  });
  row.classList.add("is-drag-over");
}

async function handleIntlTravelExpenseDrop(event) {
  const row = event.target.closest?.(".intl-travel-expense-row");
  const sourceId = intlTravelDraggingExpenseId || event.dataTransfer?.getData("text/plain") || "";
  if (!row || !sourceId || row.dataset.expenseId === sourceId || !intlTravelDetailTripId) return;

  event.preventDefault();
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip) return;

  const sourceExpense = trip.expenses.find((expense) => expense.id === sourceId);
  const targetExpense = trip.expenses.find((expense) => expense.id === row.dataset.expenseId);
  if (!sourceExpense || !targetExpense) return;

  const targetRect = row.getBoundingClientRect();
  const placeAfterTarget = event.clientY > targetRect.top + targetRect.height / 2;
  sourceExpense.manualBeforeId = placeAfterTarget ? "" : targetExpense.id;
  sourceExpense.manualAfterId = placeAfterTarget ? targetExpense.id : "";
  sourceExpense.manualOrder = getNextIntlTravelManualOrder(trip);
  sourceExpense.displayOrder = null;
  intlTravelDraggingExpenseId = "";

  await saveState();
  render();
  showToast("Expense order saved.");
}

function handleIntlTravelExpenseDragEnd() {
  intlTravelDraggingExpenseId = "";
  els.intlTravelExpenseTable?.querySelectorAll(".is-dragging, .is-drag-over").forEach((item) => {
    item.classList.remove("is-dragging", "is-drag-over");
  });
}

function getIntlTravelTripDateLabel(trip) {
  const dates = [...new Set((trip?.expenses || []).map((expense) => expense.date).filter(Boolean))].sort();
  if (!dates.length) return "";
  return dates.length === 1 ? dates[0] : `${dates[0]} to ${dates[dates.length - 1]}`;
}

function getIntlTravelTripSortTime(trip) {
  const dates = (trip?.expenses || []).map((expense) => expense.createdAt || expense.date).filter(Boolean);
  return dates.length ? Math.max(...dates.map((value) => Date.parse(value) || 0)) : Date.parse(trip?.createdAt || "") || 0;
}

function renderIntlTravel() {
  renderIntlTravelTripCards();

  if (intlTravelFormOpen) {
    els.intlTravelHomeView.style.display = "none";
    els.intlTravelDetailView.style.display = "none";
    els.intlTravelExpenseForm.style.display = "block";
    return;
  }

  if (intlTravelDetailTripId) {
    showIntlTravelDetail(intlTravelDetailTripId);
    return;
  }

  els.intlTravelHomeView.style.display = "block";
  els.intlTravelExpenseForm.style.display = "none";
  els.intlTravelDetailView.style.display = "none";
}

function renderIntlTravelTripCards() {
  if (!els.intlTravelTripCards) return;

  const trips = [...(state.intlTravelTrips || [])].sort((a, b) => getIntlTravelTripSortTime(b) - getIntlTravelTripSortTime(a));
  els.intlTravelTripCount.textContent = `${trips.length} ${trips.length === 1 ? "trip" : "trips"}`;

  if (!trips.length) {
    els.intlTravelTripCards.innerHTML = `
      <div class="intl-travel-empty-state">
        <div class="empty-icon" aria-hidden="true"></div>
        <h3>No international trips yet</h3>
        <p class="empty-copy">Add a destination and your first expense to start tracking local currency and INR together.</p>
      </div>
    `;
    return;
  }

  els.intlTravelTripCards.innerHTML = trips.map((trip) => {
    const expenseCount = trip.expenses.length;
    const dateLabel = getIntlTravelTripDateLabel(trip);
    const currencyLabel = getIntlTravelTripCurrencies(trip);
    return `
      <article class="intl-travel-trip-card" data-intl-trip-id="${escapeAttribute(trip.id)}" tabindex="0" role="button" aria-label="Open ${escapeAttribute(trip.destination)} expenses">
        <div class="intl-travel-trip-card-topline">
          <span class="eyebrow">Destination</span>
          <div class="intl-travel-trip-card-actions">
            <button class="icon-button subtle" type="button" data-intl-trip-action="delete-trip" data-intl-trip-id="${escapeAttribute(trip.id)}" title="Delete all expenses for ${escapeAttribute(trip.destination)}" aria-label="Delete all expenses for ${escapeAttribute(trip.destination)}">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
            </button>
            <span class="intl-travel-trip-arrow" aria-hidden="true">&#8599;</span>
          </div>
        </div>
        <h3>${escapeHtml(trip.destination)}</h3>
        ${dateLabel ? `<p class="intl-travel-trip-date">${escapeHtml(dateLabel)}</p>` : ""}
        <div class="intl-travel-trip-total">${escapeHtml(formatMoney(getIntlTravelTripTotal(trip)))}</div>
        <div class="intl-travel-trip-meta">${expenseCount} ${expenseCount === 1 ? "expense" : "expenses"}</div>
        ${currencyLabel ? `<div class="intl-travel-trip-currencies">${escapeHtml(currencyLabel)}</div>` : ""}
        <span class="intl-travel-view-label">View expenses</span>
      </article>
    `;
  }).join("");
}

async function handleIntlTravelTripAction(event) {
  const deleteButton = event.target.closest?.('[data-intl-trip-action="delete-trip"]');
  if (deleteButton) {
    event.stopPropagation();
    const trip = state.intlTravelTrips.find((item) => item.id === deleteButton.dataset.intlTripId);
    if (!trip) return;
    const expenseCount = trip.expenses.length;
    const description = expenseCount === 1 ? "1 recorded expense" : `${expenseCount} recorded expenses`;
    if (!window.confirm(`Delete ${trip.destination} and all ${description}? This cannot be undone.`)) return;
    const previousTrips = state.intlTravelTrips;
    state.intlTravelTrips = state.intlTravelTrips.filter((item) => item.id !== trip.id);
    try {
      await saveState();
      render();
      showToast(`${trip.destination} and its expenses deleted.`);
    } catch (error) {
      state.intlTravelTrips = previousTrips;
      render();
      showToast("Could not delete this destination. Please try again.");
      console.error("Failed to delete international travel destination", error);
    }
    return;
  }

  const tripCard = event.target.closest?.("[data-intl-trip-id]");
  if (!tripCard) return;
  showIntlTravelDetail(tripCard.dataset.intlTripId);
}

function handleIntlTravelTripKeydown(event) {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest?.('[data-intl-trip-action="delete-trip"]')) return;
  const tripCard = event.target.closest?.("[data-intl-trip-id]");
  if (!tripCard) return;
  event.preventDefault();
  showIntlTravelDetail(tripCard.dataset.intlTripId);
}

function showIntlTravelHome() {
  intlTravelDetailTripId = "";
  intlTravelExpensesAllExpanded = false;
  intlTravelFormOpen = false;
  intlTravelEditorReturnTripId = "";
  intlTravelEditingExpenseId = "";
  intlTravelEditingConversionId = "";
  if (els.intlTravelTypeFilter) els.intlTravelTypeFilter.value = "all";
  if (els.intlTravelCategoryFilter) els.intlTravelCategoryFilter.value = "all";
  if (els.intlTravelPaymentFilter) els.intlTravelPaymentFilter.value = "all";
  closeIntlTravelConversionForm();
  closeIntlTravelTripNotesForm();
  resetIntlTravelExpenseForm();
  renderIntlTravelTripCards();
  if (els.intlTravelHomeView) els.intlTravelHomeView.style.display = "block";
  if (els.intlTravelExpenseForm) els.intlTravelExpenseForm.style.display = "none";
  if (els.intlTravelDetailView) els.intlTravelDetailView.style.display = "none";
}

function showIntlTravelDetail(tripId) {
  const trip = state.intlTravelTrips.find((item) => item.id === tripId);
  if (!trip) return showIntlTravelHome();

  intlTravelDetailTripId = trip.id;
  intlTravelExpensesAllExpanded = false;
  intlTravelFormOpen = false;
  intlTravelEditorReturnTripId = "";
  intlTravelEditingExpenseId = "";
  intlTravelEditingConversionId = "";
  if (els.intlTravelTypeFilter) els.intlTravelTypeFilter.value = "all";
  if (els.intlTravelCategoryFilter) els.intlTravelCategoryFilter.value = "all";
  if (els.intlTravelPaymentFilter) els.intlTravelPaymentFilter.value = "all";
  closeIntlTravelTripNotesForm();
  if (els.intlTravelHomeView) els.intlTravelHomeView.style.display = "none";
  if (els.intlTravelExpenseForm) els.intlTravelExpenseForm.style.display = "none";
  if (els.intlTravelDetailView) els.intlTravelDetailView.style.display = "block";
  renderIntlTravelDetail(trip);
}

function renderIntlTravelCurrencySummary(trip, expenses) {
  if (!els.intlTravelCurrencySummary) return;

  const currencyTotals = getIntlTravelCurrencyTotals(expenses);
  const phaseTotals = getIntlTravelPhaseTotals(expenses);
  const conversions = Array.isArray(trip.conversions) ? trip.conversions : [];
  els.intlTravelCurrencySummary.innerHTML = `
    <div class="intl-travel-currency-summary-heading">
      <div>
        <p class="eyebrow">Spend overview</p>
        <h4>Spent across currencies</h4>
      </div>
      <span>${currencyTotals.length} ${currencyTotals.length === 1 ? "currency" : "currencies"}</span>
    </div>
    ${currencyTotals.length ? `
      <div class="intl-travel-currency-card-grid">
        ${currencyTotals.map(({ currency, localAmount, inrAmount }) => `
          <article class="intl-travel-currency-card">
            <span>${escapeHtml(currency)}</span>
            <strong>${escapeHtml(formatIntlTravelCurrencyAmount(currency, localAmount))}</strong>
            <small>INR equivalent ${escapeHtml(formatMoney(inrAmount))}</small>
          </article>
        `).join("")}
      </div>
    ` : `
      <p class="intl-travel-currency-empty">No expenses match this type filter.</p>
    `}
    <div class="intl-travel-phase-summary">
      <div class="intl-travel-currency-summary-heading">
        <div>
          <p class="eyebrow">Travel phase</p>
          <h4>Spend by phase</h4>
        </div>
      </div>
      <div class="intl-travel-phase-card-grid">
        ${phaseTotals.map((phase) => `
          <article class="intl-travel-phase-card">
            <span>${escapeHtml(phase.label)}</span>
            <strong>${escapeHtml(formatMoney(phase.totalInr))}</strong>
            <small>${phase.expenses.length} ${phase.expenses.length === 1 ? "expense" : "expenses"}</small>
            <em>${escapeHtml(phase.currencies.length
              ? phase.currencies.map(({ currency, localAmount }) => formatIntlTravelCurrencyAmount(currency, localAmount)).join(" | ")
              : "No values entered")}</em>
          </article>
        `).join("")}
      </div>
    </div>
    ${conversions.length ? `
      <div class="intl-travel-conversion-history">
        <div class="intl-travel-currency-summary-heading">
          <div>
            <p class="eyebrow">Saved entries</p>
            <h4>Converted currency</h4>
          </div>
          <span>${conversions.length} ${conversions.length === 1 ? "entry" : "entries"}</span>
        </div>
        <div class="intl-travel-conversion-list">
          ${conversions.slice().sort((a, b) => (Date.parse(b.createdAt || "") || 0) - (Date.parse(a.createdAt || "") || 0)).map((conversion) => `
            <div class="intl-travel-conversion-row">
              <span>${escapeHtml(conversion.date || "")}</span>
              <strong>${escapeHtml(`${conversion.currency} ${formatIntlTravelAmount(conversion.localAmount)}`)}</strong>
              <b>${escapeHtml(formatMoney(conversion.inrAmount))}</b>
              <small>${escapeHtml(conversion.notes || "Converted currency")}</small>
              <div class="row-actions intl-travel-conversion-row-actions">
                <button class="icon-button subtle" type="button" data-intl-travel-conversion-action="edit" data-conversion-id="${escapeAttribute(conversion.id)}" title="Edit conversion" aria-label="Edit conversion">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                </button>
                <button class="icon-button subtle" type="button" data-intl-travel-conversion-action="delete" data-conversion-id="${escapeAttribute(conversion.id)}" title="Delete conversion" aria-label="Delete conversion">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    ` : ""}
  `;
}

function renderIntlTravelDetail(trip) {
  if (!trip || !els.intlTravelExpenseTable) return;

  renderIntlTravelDetailFilterOptions(trip);
  const selectedType = els.intlTravelTypeFilter?.value || "all";
  const selectedCategory = els.intlTravelCategoryFilter?.value || "all";
  const selectedPayment = els.intlTravelPaymentFilter?.value || "all";
  const expenses = selectedType === "all"
    ? trip.expenses
    : trip.expenses.filter((expense) => expense.expenseType === selectedType);
  const filteredExpenses = expenses.filter((expense) => {
    const paymentLabel = getIntlTravelPaymentLabel(expense);
    return (selectedCategory === "all" || expense.category === selectedCategory)
      && (selectedPayment === "all" || paymentLabel === selectedPayment);
  });
  const regularFilteredExpenses = getIntlTravelRegularExpenses(filteredExpenses);
  const total = regularFilteredExpenses.reduce((sum, expense) => sum + getIntlTravelExpenseInrAmount(expense), 0);
  const markupTotal = regularFilteredExpenses.reduce((sum, expense) => sum + toNumber(expense.markupFee), 0);
  const activeFilters = [
    selectedType !== "all" ? selectedType : "",
    selectedCategory !== "all" ? selectedCategory : "",
    selectedPayment !== "all" ? selectedPayment : "",
  ].filter(Boolean);
  els.intlTravelDetailTitle.textContent = trip.destination;
  els.intlTravelDetailSummary.innerHTML = `
    <span>${filteredExpenses.length} ${filteredExpenses.length === 1 ? "expense" : "expenses"}${activeFilters.length ? ` · ${escapeHtml(activeFilters.join(" · "))}` : ""}</span>
    <strong>${escapeHtml(formatMoney(total))} total</strong>
    ${markupTotal ? `<span>${escapeHtml(formatMoney(markupTotal))} fees</span>` : ""}
    ${trip.notes ? `<span class="intl-travel-trip-note-summary">Notes: ${escapeHtml(trip.notes)}</span>` : ""}
  `;
  renderIntlTravelCurrencySummary(trip, filteredExpenses);
  if (els.intlTravelConversionForm) els.intlTravelConversionForm.style.display = "none";
  if (els.intlTravelExpenseTable) els.intlTravelExpenseTable.style.display = "grid";

  if (!filteredExpenses.length) {
    removeLoadMoreIn(els.intlTravelExpenseTable);
    els.intlTravelExpenseTable.innerHTML = `
      <div class="intl-travel-empty-state">
        <h3>${activeFilters.length ? "No matching expenses" : "No expenses recorded"}</h3>
        <p class="empty-copy">${activeFilters.length ? "Choose different filters to see more expenses." : "Add the first expense for this destination."}</p>
      </div>
    `;
    return;
  }

  const displayOrder = getIntlTravelExpenseDisplayOrder(trip);
  const sortedExpenses = displayOrder.filter((expense) => filteredExpenses.includes(expense));
  const totalExpenseRecords = sortedExpenses.length;
  const visibleExpenseCount = intlTravelExpensesAllExpanded
    ? totalExpenseRecords
    : Math.min(INITIAL_VISIBLE_INTL_TRAVEL_RECORDS, totalExpenseRecords);
  const expensesToRender = sortedExpenses.slice(0, visibleExpenseCount);

  els.intlTravelExpenseTable.innerHTML = `
    <div class="intl-travel-expense-head">
      <span aria-label="Drag to reorder">Order</span>
      <span>Date</span>
      <span>Expense</span>
      <span>Category</span>
      <span>Local value</span>
      <span>INR value</span>
      <span>Payment</span>
      <span>Type</span>
      <span>Notes</span>
      <span></span>
    </div>
    ${expensesToRender.map((expense) => `
      <article class="intl-travel-expense-row" draggable="true" data-expense-id="${escapeAttribute(expense.id)}">
        <span class="intl-travel-drag-handle" title="Drag to reorder" aria-label="Drag to reorder">⠿</span>
        <span class="intl-travel-cell intl-travel-date-cell">${escapeHtml(expense.date || "")}</span>
        <div class="intl-travel-cell intl-travel-description-cell">
          <strong>${escapeHtml(expense.description || "Untitled expense")}</strong>
          ${expense.phase ? `<span>${escapeHtml(expense.phase)}</span>` : ""}
        </div>
        <span class="intl-travel-cell">${escapeHtml(expense.category)}</span>
        <strong class="intl-travel-cell intl-travel-local-value">${escapeHtml(formatIntlTravelCurrencyAmount(expense.currency, getIntlTravelExpenseLocalAmount(expense)))}</strong>
        <strong class="intl-travel-cell intl-travel-inr-value">${escapeHtml(formatMoney(getIntlTravelExpenseInrAmount(expense)))}</strong>
        <span class="intl-travel-cell">${escapeHtml([expense.paymentMethod, expense.paymentSource, expense.refundMethod ? `Refund: ${expense.refundMethod}` : ""].filter(Boolean).join(" | "))}</span>
        <span class="intl-travel-cell">${escapeHtml(expense.expenseType)}</span>
        <span class="intl-travel-cell intl-travel-notes-cell">${escapeHtml(expense.notes)}</span>
        <div class="row-actions intl-travel-row-actions">
          <button class="icon-button subtle" type="button" data-intl-travel-action="edit-expense" data-expense-id="${escapeAttribute(expense.id)}" title="Edit expense" aria-label="Edit expense">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
          </button>
          <button class="icon-button subtle" type="button" data-intl-travel-action="delete-expense" data-expense-id="${escapeAttribute(expense.id)}" title="Delete expense" aria-label="Delete expense">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
          </button>
        </div>
      </article>
    `).join("")}
  `;

  if (!intlTravelExpensesAllExpanded && totalExpenseRecords > visibleExpenseCount) {
    renderLoadMoreIn(els.intlTravelExpenseTable, totalExpenseRecords - visibleExpenseCount, () => {
      intlTravelExpensesAllExpanded = true;
      renderIntlTravelDetail(trip);
    });
  } else {
    removeLoadMoreIn(els.intlTravelExpenseTable);
  }
}

function openIntlTravelConversionForm(conversionId = "") {
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip || !els.intlTravelConversionForm) return;

  intlTravelEditingConversionId = conversionId || "";
  els.intlTravelConversionForm.reset();
  if (els.intlTravelConversionCurrency) els.intlTravelConversionCurrency.value = "";

  const conversion = conversionId
    ? (trip.conversions || []).find((item) => item.id === conversionId)
    : null;
  if (conversion) {
    els.intlTravelConversionDate.value = conversion.date || "";
    els.intlTravelConversionCurrency.value = conversion.currency || "INR";
    els.intlTravelConversionLocalAmount.value = conversion.localAmount ?? "";
    els.intlTravelConversionInrAmount.value = conversion.inrAmount ?? "";
    els.intlTravelConversionNotes.value = conversion.notes || "";
  }
  if (els.intlTravelConversionFormTitle) {
    els.intlTravelConversionFormTitle.textContent = conversion ? "Edit converted currency" : "Enter converted currency";
  }
  if (els.saveIntlTravelConversionBtn) {
    els.saveIntlTravelConversionBtn.textContent = conversion ? "Save changes" : "Save conversion";
  }
  els.intlTravelConversionForm.style.display = "block";
  if (els.intlTravelExpenseTable) els.intlTravelExpenseTable.style.display = "none";
  els.intlTravelConversionLocalAmount?.focus();
}

function closeIntlTravelConversionForm() {
  intlTravelEditingConversionId = "";
  if (els.intlTravelConversionForm) els.intlTravelConversionForm.style.display = "none";
  if (els.intlTravelExpenseTable) els.intlTravelExpenseTable.style.display = "grid";
}

async function saveIntlTravelConversionFromForm(event) {
  event.preventDefault();

  const editingConversionId = intlTravelEditingConversionId;
  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip) return;

  const localAmount = toNumber(els.intlTravelConversionLocalAmount?.value);
  const inrAmount = toNumber(els.intlTravelConversionInrAmount?.value);
  if (!els.intlTravelConversionCurrency?.value) {
    showToast("Select a currency.");
    els.intlTravelConversionCurrency?.focus();
    return;
  }
  if (localAmount <= 0 || inrAmount <= 0) {
    showToast("Enter both the currency amount and converted INR amount.");
    return;
  }

  if (!Array.isArray(trip.conversions)) trip.conversions = [];
  const conversionData = {
    id: editingConversionId || createId(),
    date: els.intlTravelConversionDate?.value || "",
    currency: els.intlTravelConversionCurrency?.value || "INR",
    localAmount,
    inrAmount,
    notes: els.intlTravelConversionNotes?.value.trim() || "",
  };

  if (editingConversionId) {
    const conversionIndex = trip.conversions.findIndex((item) => item.id === editingConversionId);
    if (conversionIndex < 0) {
      showToast("The conversion could not be found.");
      return;
    }
    conversionData.createdAt = trip.conversions[conversionIndex].createdAt;
    trip.conversions[conversionIndex] = normalizeIntlTravelConversion(conversionData);
  } else {
    conversionData.createdAt = new Date().toISOString();
    trip.conversions.push(normalizeIntlTravelConversion(conversionData));
  }

  intlTravelEditingConversionId = "";
  await saveState();
  render();
  showToast(editingConversionId ? "Currency conversion updated." : "Currency conversion saved.");
}

async function handleIntlTravelConversionAction(event) {
  const button = event.target.closest?.("[data-intl-travel-conversion-action]");
  if (!button || !intlTravelDetailTripId) return;

  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  const conversion = trip?.conversions?.find((item) => item.id === button.dataset.conversionId);
  if (!trip || !conversion) return;

  if (button.dataset.intlTravelConversionAction === "edit") {
    openIntlTravelConversionForm(conversion.id);
    scrollToPageTop();
    return;
  }

  if (button.dataset.intlTravelConversionAction !== "delete") return;
  if (!window.confirm(`Delete ${conversion.currency} conversion?`)) return;

  trip.conversions = trip.conversions.filter((item) => item.id !== conversion.id);
  await saveState();
  render();
  showToast("Currency conversion deleted.");
}

function openIntlTravelExpenseForm(tripId = "", expenseId = "") {
  intlTravelDetailTripId = "";
  intlTravelEditorReturnTripId = tripId || "";
  intlTravelEditingExpenseId = expenseId || "";
  intlTravelFormOpen = true;
  resetIntlTravelExpenseForm();

  const trip = tripId ? state.intlTravelTrips.find((item) => item.id === tripId) : null;
  const expense = trip && expenseId ? trip.expenses.find((item) => item.id === expenseId) : null;
  if (trip) {
    els.intlTravelDestination.value = trip.destination;
    els.intlTravelDestination.readOnly = true;
  } else {
    els.intlTravelDestination.readOnly = false;
  }

  if (expense) {
    els.intlTravelExpenseDate.value = expense.date || "";
    els.intlTravelCategory.value = expense.category || "Other";
    els.intlTravelDescription.value = expense.description || "";
    els.intlTravelCurrency.value = expense.currency || "INR";
    els.intlTravelLocalAmount.value = expense.localAmount ?? "";
    els.intlTravelInrAmount.value = expense.inrAmount ?? "";
    els.intlTravelPaymentMethod.value = expense.paymentMethod || "Cash";
    els.intlTravelPaymentSource.value = expense.paymentSource || "";
    syncIntlTravelPaymentSourceCardSelect(expense.paymentSource || "");
    els.intlTravelExpenseType.value = expense.expenseType || "Personal";
    els.intlTravelPhase.value = expense.phase || "On-trip";
    els.intlTravelRefundMethod.value = expense.refundMethod || "";
    els.intlTravelMarkupFee.value = expense.markupFee || "";
    els.intlTravelNotes.value = expense.notes || "";
  }
  updateIntlTravelRefundMethodVisibility();

  if (els.intlTravelExpenseFormTitle) {
    els.intlTravelExpenseFormTitle.textContent = expense ? "Edit Trip Expense" : "Add new Trip Expense";
  }
  if (els.saveIntlTravelExpenseBtn) {
    els.saveIntlTravelExpenseBtn.textContent = expense ? "Save changes" : "Save expense";
  }

  els.intlTravelHomeView.style.display = "none";
  els.intlTravelDetailView.style.display = "none";
  els.intlTravelExpenseForm.style.display = "block";
  els.intlTravelDestination.focus();
}

function closeIntlTravelExpenseForm() {
  const returnTripId = intlTravelEditorReturnTripId;
  if (returnTripId) showIntlTravelDetail(returnTripId);
  else showIntlTravelHome();
}

function resetIntlTravelExpenseForm() {
  if (!els.intlTravelExpenseForm) return;
  const returnTripId = intlTravelEditorReturnTripId;
  els.intlTravelExpenseForm.reset();
  els.intlTravelDestination.readOnly = false;
  if (els.intlTravelCurrency) els.intlTravelCurrency.value = "";
  if (els.intlTravelPaymentMethod) els.intlTravelPaymentMethod.value = "";
  if (els.intlTravelPaymentSourceCardSelect) els.intlTravelPaymentSourceCardSelect.value = "";
  if (els.intlTravelExpenseType) els.intlTravelExpenseType.value = "";
  if (els.intlTravelPhase) els.intlTravelPhase.value = "";
  if (els.intlTravelRefundMethod) els.intlTravelRefundMethod.value = "";
  updateIntlTravelRefundMethodVisibility();
  if (returnTripId) {
    const trip = state.intlTravelTrips.find((item) => item.id === returnTripId);
    if (trip) {
      els.intlTravelDestination.value = trip.destination;
      els.intlTravelDestination.readOnly = true;
    }
  }
}

function syncIntlTravelPaymentSourceCardSelect(paymentSource = "") {
  if (!els.intlTravelPaymentSourceCardSelect) return;
  const normalizedSource = String(paymentSource).trim().toLowerCase();
  const matchingCard = state.cards.find((card) => {
    const cardName = formatCardName(card).trim().toLowerCase();
    return card.id === paymentSource || (normalizedSource && cardName === normalizedSource);
  });
  els.intlTravelPaymentSourceCardSelect.value = matchingCard ? matchingCard.id : "";
}

function updateIntlTravelRefundMethodVisibility() {
  const isRefund = els.intlTravelPhase?.value === "Refund / Adjustment";
  if (els.intlTravelRefundMethodField) {
    els.intlTravelRefundMethodField.style.display = isRefund ? "grid" : "none";
  }
  if (els.intlTravelRefundMethod) {
    els.intlTravelRefundMethod.required = isRefund;
    if (!isRefund) els.intlTravelRefundMethod.value = "";
  }
}

async function saveIntlTravelExpenseFromForm(event) {
  event.preventDefault();

  const editingExpenseId = intlTravelEditingExpenseId;

  const destination = els.intlTravelDestination.value.trim();
  const description = els.intlTravelDescription.value.trim();
  const localAmount = toNumber(els.intlTravelLocalAmount.value);
  const inrAmount = toNumber(els.intlTravelInrAmount.value);

  if (!els.intlTravelCategory.value || !els.intlTravelCurrency.value || !els.intlTravelPaymentMethod.value || !els.intlTravelExpenseType.value || !els.intlTravelPhase.value) {
    showToast("Select all required expense dropdowns.");
    return;
  }

  if (!destination) {
    showToast("Name of destination is required.");
    els.intlTravelDestination.focus();
    return;
  }
  if (els.intlTravelPhase.value === "Refund / Adjustment" && !els.intlTravelRefundMethod.value) {
    showToast("Select how the refund was received.");
    els.intlTravelRefundMethod.focus();
    return;
  }
  if (!description) {
    showToast("Merchant or description is required.");
    els.intlTravelDescription.focus();
    return;
  }
  if (localAmount <= 0 || inrAmount <= 0) {
    showToast("Enter both local and INR amounts.");
    return;
  }

  let trip = intlTravelEditorReturnTripId
    ? state.intlTravelTrips.find((item) => item.id === intlTravelEditorReturnTripId)
    : state.intlTravelTrips.find((item) => item.destination.toLowerCase() === destination.toLowerCase());

  if (!trip) {
    if (editingExpenseId) {
      showToast("The expense could not be found.");
      return;
    }
    trip = normalizeIntlTravelTrip({ id: createId(), destination, expenses: [] });
    state.intlTravelTrips.push(trip);
  }

  const expenseData = {
    id: editingExpenseId || createId(),
    date: els.intlTravelExpenseDate.value || "",
    category: els.intlTravelCategory.value,
    description,
    currency: els.intlTravelCurrency.value,
    localAmount,
    inrAmount,
    paymentMethod: els.intlTravelPaymentMethod.value,
    paymentSource: els.intlTravelPaymentSource.value.trim(),
    expenseType: els.intlTravelExpenseType.value,
    phase: els.intlTravelPhase.value,
    refundMethod: els.intlTravelPhase.value === "Refund / Adjustment" ? els.intlTravelRefundMethod.value : "",
    markupFee: els.intlTravelMarkupFee.value,
    notes: els.intlTravelNotes.value.trim(),
  };

  if (editingExpenseId) {
    const expenseIndex = trip.expenses.findIndex((item) => item.id === editingExpenseId);
    if (expenseIndex < 0) {
      showToast("The expense could not be found.");
      return;
    }
    const existingExpense = trip.expenses[expenseIndex];
    expenseData.createdAt = existingExpense.createdAt;
    if (existingExpense.date === expenseData.date) {
      expenseData.manualBeforeId = existingExpense.manualBeforeId || "";
      expenseData.manualAfterId = existingExpense.manualAfterId || "";
      expenseData.manualOrder = existingExpense.manualOrder ?? null;
    } else {
      expenseData.manualBeforeId = "";
      expenseData.manualAfterId = "";
      expenseData.manualOrder = null;
    }
    expenseData.displayOrder = null;
    trip.expenses[expenseIndex] = normalizeIntlTravelExpense(expenseData);
  } else {
    expenseData.createdAt = new Date().toISOString();
    trip.expenses.push(normalizeIntlTravelExpense(expenseData));
  }

  const returnTripId = intlTravelEditorReturnTripId;
  intlTravelEditorReturnTripId = "";
  intlTravelEditingExpenseId = "";
  intlTravelFormOpen = false;
  intlTravelDetailTripId = returnTripId || "";
  await saveState();
  render();
  showToast(editingExpenseId ? "Trip expense updated." : "Trip expense saved.");
}

async function handleIntlTravelExpenseAction(event) {
  const button = event.target.closest?.("[data-intl-travel-action]");
  if (!button || !intlTravelDetailTripId) return;

  const trip = state.intlTravelTrips.find((item) => item.id === intlTravelDetailTripId);
  if (!trip) return;
  const expense = trip.expenses.find((item) => item.id === button.dataset.expenseId);
  if (!expense) return;

  if (button.dataset.intlTravelAction === "edit-expense") {
    openIntlTravelExpenseForm(trip.id, expense.id);
    scrollToPageTop();
    return;
  }

  if (button.dataset.intlTravelAction !== "delete-expense") return;
  if (!window.confirm(`Delete ${expense.description || "this expense"}?`)) return;

  trip.expenses = trip.expenses.filter((item) => item.id !== expense.id);
  await saveState();
  render();
  showToast("Trip expense deleted.");
}

function renderCardDropdowns() {
  renderCardSelect(els.swipeCardSelect);
  renderCardSelect(els.rpCardSelect);
  renderCardSelect(els.spentCardSelect);
  renderCardSelect(els.loungeCardSelect);
  renderCardSelect(els.loungeLimitCardSelect);
  renderCardSelect(els.intlTravelPaymentSourceCardSelect);
  updateSwipeCardFilter();
}

function renderCardSelect(select) {

  if (!select) return;

  const currentValue = select.value;
  const isRpCardSelect = select === els.rpCardSelect;
  const voucherPlatforms = [
    { value: "CRED", label: "CRED" },
    { value: "Shopwise", label: "Shopwise" },
    { value: "Maximize", label: "Maximize" },
    { value: "Neucoins", label: "Tata Neucoins" },
    { value: "Tata Neu Voucher", label: "Tata Neu Gift Voucher" },
    { value: "Axis Rewards", label: "Axis Rewards" },
    { value: partnerProgramPlatformValue, label: "Hotel/Airline Partners" },
  ];

  if (!state.cards.length && !isRpCardSelect) {
    select.innerHTML =
      `<option value="">Add cards in portfolio first</option>`;
    select.disabled = true;
    return;
  }

  select.disabled = false;

  const options = [];

  if (isRpCardSelect) {
    options.push(`<option value="">Select card or platform</option>`);
    options.push(
      ...voucherPlatforms.map(
        (platform) => `
      <option value="${escapeAttribute(platform.value)}">
        ${escapeHtml(platform.label)}
      </option>`
      )
    );
  } else {
    options.push(`<option value="">Select card</option>`);
  }

  if (state.cards.length) {
    options.push(
      ...state.cards
        .slice()
        .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b)))
        .map(
          (card) => `
      <option value="${escapeAttribute(card.id)}">
        ${escapeHtml(formatCardName(card))}
      </option>`
        )
    );
  }

  select.innerHTML = options.join("");

  const validCard = state.cards.some((card) => card.id === currentValue);
  const validPlatform = isRpCardSelect && voucherPlatforms.some((platform) => platform.value === currentValue);

  if (currentValue && (validCard || validPlatform)) {
    select.value = currentValue;
  } else {
    select.selectedIndex = 0;
  }
}

function getEditingRpSpend() {
  const editingId = String(els.editingRpSpendId?.value || "").trim();
  return editingId ? state.rpSpends.find((item) => item.id === editingId) || null : null;
}

function getRpPointSourceCard(cardId = "") {
  const explicitCardId = String(cardId || "").trim();
  if (explicitCardId) return getCardById(explicitCardId);

  const selectedCardId = String(els.rpCardSelect?.value || "").trim();
  if (selectedCardId === partnerProgramPlatformValue) {
    return getCardById(String(els.rpOriginatingCardId?.value || "").trim());
  }
  if (selectedCardId === "Neucoins") {
    return getCardById(String(els.rpCardSelect?.dataset.neucoinsSourceCardId || "").trim());
  }
  return getCardById(selectedCardId);
}

function getRpSpendCardAllocation(rpSpend, card) {
  if (!rpSpend || !card || getRpSpendRedeemedSourceCardId(rpSpend) !== card.id) {
    return { welcomePoints: 0, earnedPoints: 0, normalPoints: 0, milestonePoints: 0, totalPoints: 0 };
  }

  const cardAllocation = getCardPointAllocation(card);
  const rowAllocation = cardAllocation.redemptionAllocations?.[rpSpend.id];
  if (rowAllocation) {
    return {
      ...rowAllocation,
      normalPoints: toNumber(rowAllocation.normalPoints ?? rowAllocation.earnedPoints),
      milestonePoints: toNumber(rowAllocation.milestonePoints),
    };
  }

  const explicitAllocation = getExplicitRpPointAllocation(rpSpend);
  if (explicitAllocation) {
    return {
      welcomePoints: explicitAllocation.welcomePoints,
      earnedPoints: explicitAllocation.earnedPoints,
      normalPoints: explicitAllocation.earnedPoints,
      milestonePoints: explicitAllocation.milestonePoints || 0,
      otherPoints: explicitAllocation.otherPoints || 0,
      nonEarnedPointSourceId: explicitAllocation.nonEarnedPointSourceId || "",
      totalPoints: explicitAllocation.welcomePoints + (explicitAllocation.milestonePoints || 0)
        + (explicitAllocation.otherPoints || 0) + explicitAllocation.earnedPoints,
    };
  }

  return { welcomePoints: 0, earnedPoints: 0, normalPoints: 0, milestonePoints: 0, totalPoints: 0 };
}

function getRpPointSourceAvailability(card, rpSpend = getEditingRpSpend()) {
  if (!card) return { welcomePoints: 0, earnedPoints: 0, totalPoints: 0 };

  const allocation = getCardPointAllocation(card);
  const priorAllocation = getRpSpendCardAllocation(rpSpend, card);
  const welcomePoints = allocation.welcomeRemainingPoints + priorAllocation.welcomePoints;
  const earnedPoints = allocation.normalRemainingPoints + priorAllocation.normalPoints;
  const milestonePoints = allocation.milestoneRemainingPoints + priorAllocation.milestonePoints;
  const earnedRedeemablePoints = earnedPoints + milestonePoints;
  const otherPointSources = (allocation.otherPointSources || []).map((source) => ({
    ...source,
    points: (allocation.otherRemainingBySource?.[source.id] || 0)
      + (priorAllocation.nonEarnedPointSourceId === source.id ? priorAllocation.otherPoints || 0 : 0),
  }));
  return {
    hasWelcomeSource: (card?.benefits || []).some((benefit) => benefit?.type === welcomeBenefitPointsType),
    hasMilestoneSource: (card?.benefits || []).some((benefit) => benefit?.type === "Milestone Points" && isPointBenefit(benefit)),
    welcomePoints,
    earnedPoints,
    milestonePoints,
    earnedRedeemablePoints,
    otherPointSources,
    totalPoints: welcomePoints + earnedRedeemablePoints
      + otherPointSources.reduce((sum, source) => sum + source.points, 0),
  };
}

function buildNonEarnedPointSourceOptions(card, availability, selectedId = "") {
  const options = ['<option value="">Select a non-earned point type (optional)</option>'];
  if (availability.hasWelcomeSource) options.push(`<option value="welcome"${selectedId === "welcome" ? " selected" : ""}>Welcome Benefits (${escapeHtml(formatPoints(availability.welcomePoints))})</option>`);
  if (availability.hasMilestoneSource) options.push(`<option value="milestone"${selectedId === "milestone" ? " selected" : ""}>Milestone Points (${escapeHtml(formatPoints(availability.milestonePoints))})</option>`);
  (availability.otherPointSources || []).forEach((source) => {
    options.push(`<option value="${escapeAttribute(source.id)}"${selectedId === source.id ? " selected" : ""}>${escapeHtml(source.label)} (${escapeHtml(formatPoints(source.points))})</option>`);
  });
  return options.join("");
}

function getRpPointAllocationFormValues() {
  const nonEarnedPointSourceId = String(els.rpUseWelcomePoints?.value || "").trim();
  const nonEarnedPoints = nonEarnedPointSourceId ? Math.max(0, toNumber(els.rpWelcomePointsToRedeem?.value)) : 0;
  const welcomePoints = nonEarnedPointSourceId === "welcome" ? nonEarnedPoints : 0;
  const milestonePoints = nonEarnedPointSourceId === "milestone" ? nonEarnedPoints : 0;
  const otherPoints = nonEarnedPointSourceId.startsWith("other:") ? nonEarnedPoints : 0;
  const earnedPoints = Math.max(0, toNumber(els.rpEarnedPointsToRedeem?.value));
  return {
    nonEarnedPointSourceId,
    nonEarnedPoints,
    welcomePoints,
    milestonePoints,
    otherPoints,
    earnedPoints,
    totalPoints: nonEarnedPoints + earnedPoints,
  };
}

function syncRpPointAllocationTotal() {
  if (els.rpPointAllocationPanel?.dataset.active !== "true") return;
  const values = getRpPointAllocationFormValues();
  const sourceCard = getRpPointSourceCard();
  const sourceAvailability = sourceCard ? getRpPointSourceAvailability(sourceCard) : null;
  const selectedAvailable = sourceAvailability?.otherPointSources?.find((source) => source.id === values.nonEarnedPointSourceId)?.points
    ?? (values.nonEarnedPointSourceId === "welcome" ? sourceAvailability?.welcomePoints
      : values.nonEarnedPointSourceId === "milestone" ? sourceAvailability?.milestonePoints : 0);
  if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.max = String(selectedAvailable || 0);
  if (els.rpPoints) els.rpPoints.value = values.totalPoints > 0 ? String(values.totalPoints) : "";
  if (els.rpRedeemedPoints) els.rpRedeemedPoints.value = values.totalPoints > 0 ? String(values.totalPoints) : "";
  if (els.rpPointAllocationTotal) els.rpPointAllocationTotal.textContent = formatPoints(values.totalPoints);
  populatePartnerProgramReceivedPoints();
  refreshFieldState(els.rpPoints);
}

function handleRpWelcomeChoiceChange() {
  const useNonEarned = Boolean(els.rpUseWelcomePoints?.value);
  if (els.rpWelcomePointsToRedeem) {
    els.rpWelcomePointsToRedeem.disabled = !useNonEarned;
    if (!useNonEarned) els.rpWelcomePointsToRedeem.value = "0";
    const label = els.rpWelcomePointsToRedeem.closest("label")?.querySelector("span");
    if (label) {
      const selected = els.rpUseWelcomePoints?.selectedOptions?.[0]?.textContent || "";
      const name = selected.split(" (")[0];
      label.textContent = name ? `${name} to redeem` : "Selected non-earned points to redeem";
    }
  }
  syncRpPointAllocationTotal();
}

function updateRpPointAllocationPanel({ resetValues = false, cardId = "" } = {}) {
  const card = getRpPointSourceCard(cardId);
  const keepUnredeemed = Boolean(els.rpUnredeemedPoints?.checked);
  const shouldShow = Boolean(card && !keepUnredeemed);

  if (els.rpPointAllocationPanel) {
    els.rpPointAllocationPanel.hidden = !shouldShow;
    els.rpPointAllocationPanel.dataset.active = shouldShow ? "true" : "false";
  }
  if (els.rpPointsLabel) {
    els.rpPointsLabel.textContent = shouldShow ? "Total Points (calculated)" : "Points";
  }
  if (els.rpPoints) {
    els.rpPoints.readOnly = shouldShow;
    els.rpPoints.setAttribute("aria-readonly", shouldShow ? "true" : "false");
  }

  if (!shouldShow) {
    if (resetValues) {
      if (els.rpUseWelcomePoints) els.rpUseWelcomePoints.value = "";
      if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = "0";
      if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.value = "0";
    }
    return;
  }

  const availability = getRpPointSourceAvailability(card);
  if (els.rpPointAllocationCard) els.rpPointAllocationCard.textContent = formatCardName(card);
  if (els.rpWelcomePointsAvailable) els.rpWelcomePointsAvailable.textContent = formatPoints(availability.welcomePoints);
  if (els.rpEarnedPointsAvailable) els.rpEarnedPointsAvailable.textContent = formatPoints(availability.earnedPoints);
  if (els.rpMilestonePointsAvailable) els.rpMilestonePointsAvailable.textContent = formatPoints(availability.milestonePoints);
  const selectedSourceId = els.rpUseWelcomePoints?.value || "";
  if (els.rpUseWelcomePoints) {
    els.rpUseWelcomePoints.innerHTML = buildNonEarnedPointSourceOptions(card, availability, selectedSourceId);
    if (selectedSourceId && ![...els.rpUseWelcomePoints.options].some((option) => option.value === selectedSourceId)) {
      els.rpUseWelcomePoints.value = "";
      if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = "0";
    }
  }
  const selectedAvailable = availability.otherPointSources?.find((source) => source.id === els.rpUseWelcomePoints?.value)?.points
    ?? (els.rpUseWelcomePoints?.value === "welcome" ? availability.welcomePoints
      : els.rpUseWelcomePoints?.value === "milestone" ? availability.milestonePoints : 0);
  if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.max = String(selectedAvailable);
  if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.max = String(availability.earnedPoints);

  if (resetValues) {
    if (els.rpUseWelcomePoints) els.rpUseWelcomePoints.value = "";
    if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = "0";
    if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.value = "0";
  }
  handleRpWelcomeChoiceChange();
}

function setRpPointAllocationValues({ cardId = "", welcomePoints = 0, milestonePoints = 0, otherPoints = 0, nonEarnedPointSourceId = "", nonEarnedPoints = 0, earnedPoints = 0 } = {}) {
  updateRpPointAllocationPanel({ cardId });
  const sourceId = nonEarnedPointSourceId || (toNumber(welcomePoints) > 0 ? "welcome" : toNumber(milestonePoints) > 0 ? "milestone" : "");
  const selectedPoints = toNumber(nonEarnedPoints) || toNumber(welcomePoints) || toNumber(milestonePoints) || toNumber(otherPoints);
  if (els.rpUseWelcomePoints) els.rpUseWelcomePoints.value = sourceId;
  if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = String(Math.max(0, selectedPoints));
  if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.value = String(Math.max(0, toNumber(earnedPoints)));
  handleRpWelcomeChoiceChange();
}

async function handleRpCardSelectChange(event) {
  const select = event?.target;
  if (!select) return;

  if (select.value === partnerProgramPlatformValue) {
    const result = await showPartnerProgramTransferPrompt({
      partnerName: els.rpPurchasedFrom?.value.trim() || "",
      ratio: els.rpPartnerTransferRatio?.value || "",
      originatingCardId: els.rpOriginatingCardId?.value || "",
      welcomeRedeemedPoints: 0,
      nonEarnedPointSourceId: "",
      nonEarnedRedeemedPoints: 0,
      earnedRedeemedPoints: 0,
    });

    if (!result) {
      select.value = "";
      if (els.rpPurchasedFrom) {
        els.rpPurchasedFrom.value = "";
        delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
      }
      if (els.rpPartnerTransferRatio) {
        els.rpPartnerTransferRatio.value = "";
      }
      if (els.rpOriginatingCardId) {
        els.rpOriginatingCardId.value = "";
      }
      updateRpPointAllocationPanel({ resetValues: true });
      updateRpPointsReceivedFieldState();
      refreshAllFieldStates();
      return;
    }

    if (els.rpPurchasedFrom) {
      els.rpPurchasedFrom.value = result.partnerName;
      els.rpPurchasedFrom.dataset.partnerProgramAuto = "true";
    }
    if (els.rpPartnerTransferRatio) {
      els.rpPartnerTransferRatio.value = result.ratio || "";
    }
    if (els.rpOriginatingCardId) {
      els.rpOriginatingCardId.value = result.originatingCardId || "";
    }
    setRpPointAllocationValues({
      cardId: result.originatingCardId,
      nonEarnedPointSourceId: result.nonEarnedPointSourceId,
      nonEarnedPoints: result.nonEarnedRedeemedPoints,
      welcomePoints: result.welcomeRedeemedPoints,
      milestonePoints: result.milestoneRedeemedPoints,
      otherPoints: result.otherRedeemedPoints,
      earnedPoints: result.earnedRedeemedPoints,
    });
    populatePartnerProgramReceivedPoints();
    updateRpPointsReceivedFieldState();
    updatePartnerTransferDetailsButton();
    refreshAllFieldStates();
    return;
  }

  if (select.value === "Neucoins") {
    // Leaving a partner transfer must not classify a Neucoins purchase as
    // another partner transfer through leftover hidden form fields.
    if (els.rpPurchasedFrom?.dataset.partnerProgramAuto === "true") {
      els.rpPurchasedFrom.value = "";
      delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
    }
    if (els.rpOriginatingCardId) els.rpOriginatingCardId.value = "";
    const selectedSourceCardId = await showNeucoinsSourceCardPrompt({
      selectedCardId: select.dataset.neucoinsSourceCardId || "",
    });

    if (!selectedSourceCardId) {
      select.value = "";
      delete select.dataset.neucoinsSourceCardId;
      updateRpPointAllocationPanel({ resetValues: true });
      refreshAllFieldStates();
      return;
    }

    select.dataset.neucoinsSourceCardId = selectedSourceCardId;
    updateRpPointAllocationPanel({ resetValues: true, cardId: selectedSourceCardId });
    updateRpPointsReceivedFieldState();
    updatePartnerTransferDetailsButton();
    refreshAllFieldStates();
    return;
  }

  if (els.rpPurchasedFrom?.dataset.partnerProgramAuto === "true") {
    els.rpPurchasedFrom.value = "";
    delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
  }
  if (els.rpOriginatingCardId) {
    els.rpOriginatingCardId.value = "";
  }
  delete select.dataset.neucoinsSourceCardId;

  updateRpPointAllocationPanel({ resetValues: true });
  updateRpPointsReceivedFieldState();
  updatePartnerTransferDetailsButton();
  refreshAllFieldStates();
}

function showNeucoinsSourceCardPrompt({ selectedCardId = "" } = {}) {
  const neuCards = getNeucoinsSourceCards();
  if (!neuCards.length) {
    showToast("Add Tata Neu Infinity or Tata Neu Plus before redeeming Neucoins.");
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    aiModalResolver = resolve;
    const promptId = "neucoinsSourceCardPrompt";
    const errorId = "neucoinsSourceCardPromptError";
    const defaultCardId = neuCards.some((card) => card.id === selectedCardId)
      ? selectedCardId
      : neuCards[0].id;

    openAiModal({
      mode: "customPrompt",
      title: "Redeem Tata Neucoins",
      subtitle: "Choose the Tata Neu card whose unredeemed balance should be used.",
      bodyHtml: `
        <div class="ai-prompt-shell" style="gap:16px;">
          <div>
            <p class="ai-prompt-title">Neucoins source card</p>
            <p class="ai-prompt-copy">The entered Neucoins will be validated against and deducted from the selected card's Unredeemed Points.</p>
          </div>
          <div role="radiogroup" aria-label="Tata Neu card" style="display:grid; gap:10px;">
            ${neuCards.map((card) => `
              <label style="display:flex; align-items:center; gap:10px; padding:12px; border:1px solid rgba(148,163,184,0.24); border-radius:10px; cursor:pointer;">
                <input type="radio" name="${promptId}" value="${escapeAttribute(card.id)}"${card.id === defaultCardId ? " checked" : ""} />
                <span>${escapeHtml(formatCardName(card))} <small style="color:#94a3b8;">(${escapeHtml(formatPoints(getCardUnredeemedPoints(card)))} unredeemed)</small></span>
              </label>
            `).join("")}
          </div>
          <div id="${errorId}" class="ai-result-meta" style="display:none; color:#fca5a5;"></div>
        </div>
      `,
      footerHtml: `
        <button type="button" id="neucoinsSourceCardPromptConfirmBtn" class="primary-button">Use this card</button>
        <button type="button" id="neucoinsSourceCardPromptCancelBtn" class="ghost-button">Cancel</button>
      `,
    });

    const cancelBtn = document.getElementById("neucoinsSourceCardPromptCancelBtn");
    const confirmBtn = document.getElementById("neucoinsSourceCardPromptConfirmBtn");
    const errorEl = document.getElementById(errorId);

    cancelBtn?.addEventListener("click", () => resolveAiModal(null));
    confirmBtn?.addEventListener("click", () => {
      const selected = document.querySelector(`input[name="${promptId}"]:checked`);
      const sourceCardId = String(selected?.value || "").trim();
      if (!getNeucoinsSourceCards().some((card) => card.id === sourceCardId)) {
        if (errorEl) {
          errorEl.textContent = "Select Tata Neu Infinity or Tata Neu Plus.";
          errorEl.style.display = "block";
        }
        return;
      }
      resolveAiModal(sourceCardId);
    });
  });
}

function buildPartnerProgramOriginatingCardOptions(selectedCardId = "") {
  const sortedCards = state.cards
    .slice()
    .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b)));

  if (!sortedCards.length) {
    return '<option value="">Add cards in portfolio first</option>';
  }

  const options = ['<option value="">No source card selected</option>'];
  sortedCards.forEach((card) => {
    options.push(
      `<option value="${escapeAttribute(card.id)}"${selectedCardId === card.id ? " selected" : ""}>${escapeHtml(formatCardName(card))}</option>`
    );
  });

  return options.join("");
}

function updatePartnerProgramOriginInfo(selectEl, infoEl) {
  if (!selectEl || !infoEl) return;

  const card = getCardById(selectEl.value);
  if (!card) {
    infoEl.style.display = "none";
    infoEl.innerHTML = "";
    return;
  }

  // Keep this as the card's current balance for the duration of the popup.
  // In-dialog redemptions are still tracked separately for validation, but
  // should not make this baseline value change immediately.
  const unredeemedPoints = getCardUnredeemedPoints(card);
  infoEl.style.display = "grid";
  infoEl.innerHTML = `
    <div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; color:#94a3b8;">Current Unredeemed Points</div>
    <strong style="font-size:1.4rem; color:#f8fafc;">${escapeHtml(formatPoints(unredeemedPoints))}</strong>
    <p style="margin:0; color:#94a3b8; font-size:0.88rem; line-height:1.45;">
      You are about to redeem points from this card.
      If these points have been transferred to a partner program, save the RP spend to update the card's Unredeemed Points.
    </p>
  `;
}

function updatePartnerTransferDetailsButton() {
  if (!els.rpPartnerTransferBtn) return;

  const shouldShow = els.rpCardSelect?.value === partnerProgramPlatformValue
    || Boolean(els.rpOriginatingCardId?.value)
    || els.rpPurchasedFrom?.dataset.partnerProgramAuto === "true";

  els.rpPartnerTransferBtn.style.display = shouldShow ? "inline-flex" : "none";
}

function isPartnerProgramFormEntry() {
  return els.rpCardSelect?.value === partnerProgramPlatformValue
    || Boolean(els.rpPurchasedFrom?.dataset.partnerProgramAuto === "true");
}

function updateRpPointsReceivedFieldState() {
  const input = els.rpPointsReceived;
  if (!input) return;

  const isPartnerProgram = isPartnerProgramFormEntry();
  input.readOnly = isPartnerProgram;
  input.title = isPartnerProgram
    ? "Calculated from the source-card points and partner transfer ratio."
    : "Optional for normal RP spends.";
}

function populatePartnerProgramReceivedPoints() {
  if (els.rpCardSelect?.value !== partnerProgramPlatformValue || !els.rpPointsReceived) return;

  const transferPoints = toNumber(els.rpPoints?.value);
  const ratio = parsePartnerTransferRatio(els.rpPartnerTransferRatio?.value || "");
  if (transferPoints <= 0 || !ratio) {
    els.rpPointsReceived.value = "";
    refreshFieldState(els.rpPointsReceived);
    return;
  }

  const earnedPoints = computePartnerTransferPoints(transferPoints, ratio);
  if (earnedPoints <= 0) {
    els.rpPointsReceived.value = "";
    refreshFieldState(els.rpPointsReceived);
    return;
  }

  els.rpPointsReceived.value = String(earnedPoints);
  refreshFieldState(els.rpPointsReceived);
}

function showPartnerProgramTransferPrompt(initial = {}) {
  return new Promise((resolve) => {
    aiModalResolver = resolve;
    const partnerNameId = "partnerProgramPromptPartnerName";
    const existingPartnerId = "partnerProgramPromptExistingPartner";
    const originatingCardId = "partnerProgramPromptOriginatingCard";
    const ratioId = "partnerProgramPromptRatio";
    const infoId = "partnerProgramPromptInfo";
    const errorId = "partnerProgramPromptError";
    const allocationId = "partnerProgramPromptAllocation";
    const useWelcomeId = "partnerProgramPromptUseWelcome";
    const welcomeAvailableId = "partnerProgramPromptWelcomeAvailable";
    const earnedAvailableId = "partnerProgramPromptEarnedAvailable";
    const milestoneAvailableId = "partnerProgramPromptMilestoneAvailable";
    const welcomePointsId = "partnerProgramPromptWelcomePoints";
    const earnedPointsId = "partnerProgramPromptEarnedPoints";
    const allocationTotalId = "partnerProgramPromptAllocationTotal";
    const existingPartnerNames = getPprExistingPartnerNames();
    const initialPartnerName = String(initial.partnerName || "").trim();
    const matchedExistingPartner = existingPartnerNames.find(
      (partnerName) => normalizePprPartnerName(partnerName) === normalizePprPartnerName(initialPartnerName)
    ) || "";
    const initialNewPartnerName = matchedExistingPartner ? "" : initialPartnerName;
    const partnerOptions = existingPartnerNames
      .map((partnerName) => (
        `<option value="${escapeAttribute(partnerName)}"${partnerName === matchedExistingPartner ? " selected" : ""}>${escapeHtml(partnerName)}</option>`
      ))
      .join("");

    openAiModal({
      mode: "customPrompt",
      title: "Partner name",
       subtitle: "Add the partner name, ratio, and originating card.",
      bodyHtml: `
        <div class="ai-prompt-shell" style="gap:16px;">
          <div>
            <p class="ai-prompt-title">Partner Program Transfer</p>
            <p class="ai-prompt-copy">Partner name, ratio, and originating card are required when redeeming points.</p>
          </div>
          <div class="partner-name-picker-grid">
            <label class="field">
              <span>Existing partner</span>
              <select id="${existingPartnerId}">
                <option value=""${matchedExistingPartner ? "" : " selected"}>Select</option>
                ${partnerOptions}
              </select>
            </label>
            <label class="field">
              <span>New partner name</span>
              <input id="${partnerNameId}" type="text" placeholder="e.g. Marriott, Emirates" value="${escapeAttribute(initialNewPartnerName)}" autocomplete="off"${matchedExistingPartner ? " disabled" : ""} />
            </label>
          </div>
          <label class="field">
            <span>Redemption Ratio (number1:number2)</span>
            <input id="${ratioId}" type="text" placeholder="e.g. 1:2 (1 point = 2 PPR value)" value="${escapeAttribute(initial.ratio || "")}" autocomplete="off" />
          </label>
          <label class="field">
            <span>Originating Card</span>
            <select id="${originatingCardId}">
              ${buildPartnerProgramOriginatingCardOptions(initial.originatingCardId || "")}
            </select>
          </label>
          <div id="${infoId}" style="display:none; padding:14px; border:1px solid rgba(96,165,250,0.22); border-radius:10px; background:rgba(15,23,42,0.78); gap:6px;"></div>
          <section id="${allocationId}" class="rp-point-allocation-panel rp-point-allocation-panel--prompt" hidden>
            <div class="rp-point-allocation-heading">
              <div>
                <span>Choose the points being transferred</span>
                <strong>One non-earned source plus optional earned points</strong>
              </div>
              <div class="rp-point-allocation-total">
                <span>Total being redeemed</span>
                <strong id="${allocationTotalId}">0 pts</strong>
              </div>
            </div>
            <div class="rp-point-balance-grid">
              <div><span>Welcome Benefits available</span><strong id="${welcomeAvailableId}">0 pts</strong></div>
              <div><span>Milestone Points available</span><strong id="${milestoneAvailableId}">0 pts</strong></div>
              <div><span>Earned Points available</span><strong id="${earnedAvailableId}">0 pts</strong><small>Excludes all non-earned point types</small></div>
            </div>
            <div class="rp-point-source-grid">
              <label class="field">
                <span>Redeem non-earned points?</span>
                <select id="${useWelcomeId}">
                  <option value="">Select a non-earned point type (optional)</option>
                </select>
              </label>
              <label class="field">
                <span>Selected non-earned points to redeem</span>
                <input id="${welcomePointsId}" type="number" min="0" step="0.01" inputmode="decimal" value="0" disabled />
              </label>
              <label class="field">
                <span>Earned Points to redeem</span>
                <input id="${earnedPointsId}" type="number" min="0" step="0.01" inputmode="decimal" value="0" />
              </label>
            </div>
          </section>
          <div id="${errorId}" class="ai-result-meta" style="display:none; color:#fca5a5;"></div>
        </div>
      `,
      footerHtml: `
        <button type="button" id="partnerProgramPromptRemoveBtn" class="ghost-button">Remove points</button>
        <button type="button" id="partnerProgramPromptRedeemBtn" class="ghost-button">Redeem</button>
        <button type="button" id="partnerProgramPromptConfirmBtn" class="primary-button">Continue</button>
        <button type="button" id="partnerProgramPromptCancelBtn" class="ghost-button">Cancel</button>
      `,
    });

    const partnerNameInput = document.getElementById(partnerNameId);
    const existingPartnerSelect = document.getElementById(existingPartnerId);
    const ratioInput = document.getElementById(ratioId);
    const originatingCardSelect = document.getElementById(originatingCardId);
    const infoEl = document.getElementById(infoId);
    const errorEl = document.getElementById(errorId);
    const allocationEl = document.getElementById(allocationId);
    const useWelcomeSelect = document.getElementById(useWelcomeId);
    const welcomeAvailableEl = document.getElementById(welcomeAvailableId);
    const earnedAvailableEl = document.getElementById(earnedAvailableId);
    const milestoneAvailableEl = document.getElementById(milestoneAvailableId);
    const welcomePointsInput = document.getElementById(welcomePointsId);
    const earnedPointsInput = document.getElementById(earnedPointsId);
    const allocationTotalEl = document.getElementById(allocationTotalId);
    const cancelBtn = document.getElementById("partnerProgramPromptCancelBtn");
    const removeBtn = document.getElementById("partnerProgramPromptRemoveBtn");
    const redeemBtn = document.getElementById("partnerProgramPromptRedeemBtn");
    const confirmBtn = document.getElementById("partnerProgramPromptConfirmBtn");

    // Source allocations are held in the form until Add/Update RP Spend is clicked.
    let lastAllocationCardId = "";
    const getSelectedPartnerName = () => (
      String(existingPartnerSelect?.value || "").trim()
      || String(partnerNameInput?.value || "").trim()
    );
    const syncPartnerNameFields = () => {
      if (!partnerNameInput) return;
      const hasExistingPartner = Boolean(String(existingPartnerSelect?.value || "").trim());
      partnerNameInput.disabled = hasExistingPartner;
      partnerNameInput.setAttribute("aria-disabled", hasExistingPartner ? "true" : "false");
      if (!hasExistingPartner) partnerNameInput.focus();
    };
    const getPromptAllocation = () => {
      const nonEarnedPointSourceId = String(useWelcomeSelect?.value || "").trim();
      const nonEarnedPoints = nonEarnedPointSourceId ? Math.max(0, toNumber(welcomePointsInput?.value)) : 0;
      const welcomePoints = nonEarnedPointSourceId === "welcome" ? nonEarnedPoints : 0;
      const milestonePoints = nonEarnedPointSourceId === "milestone" ? nonEarnedPoints : 0;
      const otherPoints = nonEarnedPointSourceId.startsWith("other:") ? nonEarnedPoints : 0;
      const earnedPoints = Math.max(0, toNumber(earnedPointsInput?.value));
      return { nonEarnedPointSourceId, nonEarnedPoints, welcomePoints, milestonePoints, otherPoints, earnedPoints, totalPoints: nonEarnedPoints + earnedPoints };
    };
    const syncPromptAllocation = () => {
      const allocation = getPromptAllocation();
      if (allocationTotalEl) allocationTotalEl.textContent = formatPoints(allocation.totalPoints);
      if (welcomePointsInput) {
        const useNonEarned = Boolean(useWelcomeSelect?.value);
        welcomePointsInput.disabled = !useNonEarned;
        if (!useNonEarned && toNumber(welcomePointsInput.value) !== 0) welcomePointsInput.value = "0";
        const label = welcomePointsInput.closest("label")?.querySelector("span");
        if (label) {
          const selected = useWelcomeSelect?.selectedOptions?.[0]?.textContent || "";
          label.textContent = selected ? `${selected.split(" (")[0]} to redeem` : "Selected non-earned points to redeem";
        }
      }
      const sourceCard = getCardById(String(originatingCardSelect?.value || "").trim());
      const availability = sourceCard ? getRpPointSourceAvailability(sourceCard) : null;
      const selectedAvailable = availability?.otherPointSources?.find((source) => source.id === allocation.nonEarnedPointSourceId)?.points
        ?? (allocation.nonEarnedPointSourceId === "welcome" ? availability?.welcomePoints
          : allocation.nonEarnedPointSourceId === "milestone" ? availability?.milestonePoints : 0);
      if (welcomePointsInput) welcomePointsInput.max = String(selectedAvailable || 0);
    };
    const refreshInfo = ({ resetAllocation = false } = {}) => {
      updatePartnerProgramOriginInfo(originatingCardSelect, infoEl);
      const sourceCardId = String(originatingCardSelect?.value || "").trim();
      const sourceCard = getCardById(sourceCardId);
      if (allocationEl) allocationEl.hidden = !sourceCard;
      if (!sourceCard) {
        lastAllocationCardId = "";
        return;
      }

      const availability = getRpPointSourceAvailability(sourceCard);
      const selectedSourceId = useWelcomeSelect?.value || "";
      if (useWelcomeSelect) {
        useWelcomeSelect.innerHTML = buildNonEarnedPointSourceOptions(sourceCard, availability, selectedSourceId);
        if (selectedSourceId && ![...useWelcomeSelect.options].some((option) => option.value === selectedSourceId)) {
          useWelcomeSelect.value = "";
          if (welcomePointsInput) welcomePointsInput.value = "0";
        }
      }
      if (welcomeAvailableEl) welcomeAvailableEl.textContent = formatPoints(availability.welcomePoints);
      if (earnedAvailableEl) earnedAvailableEl.textContent = formatPoints(availability.earnedPoints);
      if (milestoneAvailableEl) milestoneAvailableEl.textContent = formatPoints(availability.milestonePoints);
      const selectedAvailable = availability.otherPointSources?.find((source) => source.id === useWelcomeSelect?.value)?.points
        ?? (useWelcomeSelect?.value === "welcome" ? availability.welcomePoints
          : useWelcomeSelect?.value === "milestone" ? availability.milestonePoints : 0);
      if (welcomePointsInput) welcomePointsInput.max = String(selectedAvailable);
      if (earnedPointsInput) earnedPointsInput.max = String(availability.earnedPoints);

      const cardChanged = Boolean(lastAllocationCardId && lastAllocationCardId !== sourceCardId);
      if (resetAllocation || cardChanged) {
        if (useWelcomeSelect) useWelcomeSelect.value = "";
        if (welcomePointsInput) welcomePointsInput.value = "0";
        if (earnedPointsInput) earnedPointsInput.value = "0";
      } else if (!lastAllocationCardId) {
        const initialWelcome = Math.max(0, toNumber(initial.welcomeRedeemedPoints));
        const initialNonEarned = Math.max(0, toNumber(initial.nonEarnedRedeemedPoints)) || initialWelcome;
        const initialEarned = Math.max(0, toNumber(initial.earnedRedeemedPoints));
        const initialSourceId = initial.nonEarnedPointSourceId || (initialWelcome > 0 ? "welcome" : "");
        if (useWelcomeSelect) useWelcomeSelect.value = initialSourceId;
        if (welcomePointsInput) welcomePointsInput.value = String(initialNonEarned);
        if (earnedPointsInput) earnedPointsInput.value = String(initialEarned);
      }
      lastAllocationCardId = sourceCardId;
      syncPromptAllocation();
    };

    existingPartnerSelect?.addEventListener("change", syncPartnerNameFields);

    cancelBtn?.addEventListener("click", () => resolveAiModal(null));
    const validatePromptAllocation = ({ requirePoints = false } = {}) => {
      const sourceCard = getCardById(String(originatingCardSelect?.value || "").trim());
      const allocation = getPromptAllocation();
      if (!sourceCard) {
        if (requirePoints || allocation.totalPoints > 0) {
          showToast("Select an originating card first.");
          originatingCardSelect?.focus();
          return null;
        }
        return allocation;
      }

      const availability = getRpPointSourceAvailability(sourceCard);
      if (requirePoints && allocation.totalPoints <= 0) {
        showToast("Enter points from one non-earned source or Earned Points to redeem.");
        earnedPointsInput?.focus();
        return null;
      }
      const selectedAvailable = allocation.nonEarnedPointSourceId === "welcome" ? availability.welcomePoints
        : allocation.nonEarnedPointSourceId === "milestone" ? availability.milestonePoints
          : availability.otherPointSources?.find((source) => source.id === allocation.nonEarnedPointSourceId)?.points || 0;
      if (allocation.nonEarnedPoints > selectedAvailable) {
        showToast(`Only ${formatPoints(selectedAvailable)} points are available from the selected source.`);
        welcomePointsInput?.focus();
        return null;
      }
      if (allocation.earnedPoints > availability.earnedPoints) {
        showToast(`Only ${formatPoints(availability.earnedPoints)} Earned Points are available.`);
        earnedPointsInput?.focus();
        return null;
      }
      return allocation;
    };

    removeBtn?.addEventListener("click", async () => {
      const currentAllocation = getPromptAllocation();
      const currentPoints = currentAllocation.totalPoints;
      if (currentPoints <= 0) {
        showToast("There are no partner points to remove.");
        return;
      }

      const sourceCard = getCardById(String(originatingCardSelect?.value || "").trim())
        || { issuer: "Partner program", name: getSelectedPartnerName() || "redemption" };
      const removePoints = await showRedeemPointsPrompt({
        card: sourceCard,
        availablePoints: currentPoints,
        mode: "remove",
      });

      if (removePoints == null) return;

      let remainingToRemove = removePoints;
      const nextEarnedPoints = Math.max(0, currentAllocation.earnedPoints - remainingToRemove);
      remainingToRemove = Math.max(0, remainingToRemove - currentAllocation.earnedPoints);
      const nextNonEarnedPoints = Math.max(0, currentAllocation.nonEarnedPoints - remainingToRemove);
      if (earnedPointsInput) earnedPointsInput.value = String(nextEarnedPoints);
      if (welcomePointsInput) welcomePointsInput.value = String(nextNonEarnedPoints);
      if (useWelcomeSelect && nextNonEarnedPoints <= 0) useWelcomeSelect.value = "";
      syncPromptAllocation();
      showToast(`Removed ${formatPoints(removePoints)} from this partner redemption.`);
    });
    redeemBtn?.addEventListener("click", () => {
      const sourceCardId = String(originatingCardSelect?.value || "").trim();
      const sourceCard = getCardById(sourceCardId);
      if (!sourceCard) {
        showToast("Select an originating card first.");
        originatingCardSelect?.focus();
        return;
      }
      const allocation = validatePromptAllocation({ requirePoints: true });
      if (!allocation) return;
      showToast(`${formatPoints(allocation.totalPoints)} selected from ${formatCardShortName(sourceCard)}.`);
    });
    confirmBtn?.addEventListener("click", () => {
      const partnerName = getSelectedPartnerName();
      const ratio = String(ratioInput?.value || "").trim();

      if (errorEl) errorEl.style.display = "none";

      if (!partnerName) {
        if (errorEl) {
          errorEl.textContent = "Partner name is required.";
          errorEl.style.display = "block";
        }
        if (existingPartnerSelect?.value) {
          existingPartnerSelect.focus();
        } else {
          partnerNameInput?.focus();
        }
        return;
      }

      if (!ratio) {
        if (errorEl) {
          errorEl.textContent = "Redemption ratio is required (e.g. 1:2).";
          errorEl.style.display = "block";
        }
        ratioInput?.focus();
        return;
      }

      if (!parsePartnerTransferRatio(ratio)) {
        if (errorEl) {
          errorEl.textContent = "Invalid ratio format. Use number1:number2 (e.g. 1:2).";
          errorEl.style.display = "block";
        }
        ratioInput?.focus();
        return;
      }

      const pointAllocation = validatePromptAllocation();
      if (!pointAllocation) return;

      resolveAiModal({
        partnerName,
        ratio,
        originatingCardId: String(originatingCardSelect?.value || "").trim(),
        nonEarnedPointSourceId: pointAllocation.nonEarnedPointSourceId,
        nonEarnedRedeemedPoints: pointAllocation.nonEarnedPoints,
        welcomeRedeemedPoints: pointAllocation.welcomePoints,
        milestoneRedeemedPoints: pointAllocation.milestonePoints,
        otherRedeemedPoints: pointAllocation.otherPoints,
        earnedRedeemedPoints: pointAllocation.earnedPoints,
      });
    });

    partnerNameInput?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        ratioInput?.focus();
      }
    });

    ratioInput?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        confirmBtn?.click();
      }
    });

    useWelcomeSelect?.addEventListener("change", syncPromptAllocation);
    welcomePointsInput?.addEventListener("input", syncPromptAllocation);
    earnedPointsInput?.addEventListener("input", syncPromptAllocation);
    originatingCardSelect?.addEventListener("change", () => refreshInfo({ resetAllocation: true }));
    refreshInfo();
    if (matchedExistingPartner) {
      ratioInput?.focus();
    } else {
      partnerNameInput?.focus();
    }
  });
}

function getUnredeemedPointsSourceRecords(cardId, excludeId = "") {
  const resolvedId = cardId === "Neucoins" ? getNeuPortfolioCardId() || cardId : cardId;
  return state.rpSpends.filter((rpSpend) =>
    isUnredeemedPointsRecord(rpSpend)
    && (getRpSpendRedeemedSourceCardId(rpSpend) || rpSpend.cardId) === resolvedId
    && rpSpend.id !== excludeId
  );
}

function getUnredeemedPointsSourceRecord(cardId, excludeId = "") {
  return getUnredeemedPointsSourceRecords(cardId, excludeId)[0] || null;
}

function migrateStatementSourcesToNormalBalances() {
  const importedIds = new Set(Array.isArray(state.statementImports) ? state.statementImports : []);
  const retained = [];
  let changed = false;

  state.rpSpends.forEach((record) => {
    const importId = String(record.statementImportId || "").trim();
    if (!importId || !isUnredeemedPointsRecord(record)) {
      retained.push(record);
      return;
    }

    importedIds.add(importId);
    const sourceCardId = getRpSpendRedeemedSourceCardId(record) || record.cardId || "";
    const target = retained.find((candidate) =>
      isUnredeemedPointsRecord(candidate)
      && (getRpSpendRedeemedSourceCardId(candidate) || candidate.cardId || "") === sourceCardId
    );

    if (target) {
      target.points = toNumber(target.points) + toNumber(record.points);
      changed = true;
      return;
    }

    const normalSource = { ...record };
    delete normalSource.statementImportId;
    delete normalSource.statementPeriod;
    retained.push(normalSource);
    changed = true;
  });

  state.rpSpends = retained;
  state.statementImports = [...importedIds];
  return changed;
}

function getUnredeemedSourceConsumedPoints(sourceCardId, excludeId = "") {
  const cardId = String(sourceCardId || "").trim();
  if (!cardId) return 0;

  return state.rpSpends
    .filter((rpSpend) => rpSpend.id !== excludeId)
    .filter((rpSpend) => !isUnredeemedPointsRecord(rpSpend))
    .filter((rpSpend) => getRpSpendRedeemedSourceCardId(rpSpend) === cardId)
    .reduce((sum, rpSpend) => sum + getRpSpendRedemptionAmount(rpSpend), 0);
}

function getUnredeemedSourceBalance(sourceRecord, excludeId = "") {
  if (!sourceRecord) return 0;
  const sourceId = getRpSpendRedeemedSourceCardId(sourceRecord) || sourceRecord.cardId;
  const card = getCardById(sourceId);
  // Only earned-point debits consume these credits; Welcome Benefits have
  // their own source. Allocate consumption once across multiple credit rows.
  let consumed = card
    ? getCardPointAllocation(card).normalRedeemedPoints
    : getUnredeemedSourceConsumedPoints(sourceId, excludeId);
  if (card && excludeId) {
    consumed -= getCardPointAllocation(card).redemptionAllocations[excludeId]?.normalPoints || 0;
  }
  for (const record of getUnredeemedPointsSourceRecords(sourceId)) {
    const debit = Math.min(toNumber(record.points), Math.max(0, consumed));
    if (record.id === sourceRecord.id) return Math.max(0, toNumber(record.points) - debit);
    consumed -= debit;
  }
  return 0;
}

function getCardUnredeemedPoints(card) {
  const cardId = typeof card === "string" ? card : card?.id;
  if (!cardId) return 0;
  const resolvedCard = typeof card === "string" ? getCardById(cardId === "Neucoins" ? getNeuPortfolioCardId() : cardId) : card;
  if (resolvedCard) return getCardPointAllocation(resolvedCard).totalUnredeemedPoints;

  return getUnredeemedPointsSourceRecords(cardId)
    .reduce((sum, record) => sum + getUnredeemedSourceBalance(record), 0);
}

function getRpSpendRedemptionAmount(rpSpend) {
  if (!rpSpend || isUnredeemedPointsRecord(rpSpend) || rpSpend.pointSource === "bought") return 0;

  if (isPartnerProgramRpSpend(rpSpend)) {
    // redeemedPoints is the source-card amount explicitly consumed in RP
    // Spends to create/credit the partner balance. partnerRedeemedPoints is
    // the partner balance subsequently consumed in PPR. They represent the
    // same underlying card points, so use the larger source-card equivalent
    // instead of ignoring the RP Spends debit or counting both twice.
    const sourcePoints = getPartnerProgramSourcePoints(rpSpend);
    const rpSpendCardDebit = Math.min(sourcePoints, toNumber(rpSpend.redeemedPoints));
    const partnerRedeemedPoints = toNumber(rpSpend.partnerRedeemedPoints);
    const pprCardDebit = partnerRedeemedPoints > 0
      ? getPartnerProgramCardDebitPoints(rpSpend, partnerRedeemedPoints)
      : 0;
    const recordedCardDebit = Math.max(rpSpendCardDebit, pprCardDebit);
    if (recordedCardDebit > 0) return recordedCardDebit;

    // Retain direct RP Spend redemptions created before the PPR allocation
    // fields existed. A positive recorded value means the complete transfer
    // was redeemed there; otherwise the transfer remains unredeemed until PPR
    // records a partial or full redemption.
    return toNumber(rpSpend.pointsValue) > 0
      ? getPartnerProgramSourcePoints(rpSpend)
      : 0;
  }

  const totalPoints = getRpSpendTotalPoints(rpSpend);
  if (totalPoints <= 0) return 0;

  // Point redemption is independent of monetary value. A redemption with
  // pointsValue === 0 still consumes points. New rows retain their explicit
  // Welcome/Earned split; historical rows continue to use Welcome-first.
  const redeemedPoints = toNumber(rpSpend.redeemedPoints);
  if (redeemedPoints > 0) {
    return Math.min(totalPoints, redeemedPoints);
  }

  // An unchecked Add RP Spend row against a source with an Unredeemed Points
  // record is a product redemption. The same applies to legacy card rows
  // attached to a Welcome Benefit (Points) source.
  const sourceCardId = getRpSpendRedeemedSourceCardId(rpSpend);
  const sourceCard = getCardById(sourceCardId);
  const hasPointSource = Boolean(getUnredeemedPointsSourceRecord(sourceCardId))
    || Boolean(sourceCard?.benefits?.some((benefit) => benefit?.type === welcomeBenefitPointsType));
  if (hasPointSource) {
    return totalPoints;
  }

  return 0;
}

function restoreRpSpendRedemption(rpSpend) {
  // Point balances are now derived from the original welcome/normal point
  // sources plus the saved redemption ledger. Editing or deleting a row must
  // not mutate the source benefit itself.
  return getRpSpendRedemptionAmount(rpSpend);
}

function restoreCardPointRedemption(cardId, pointsToRestore) {
  const points = toNumber(pointsToRestore);
  if (!cardId || points <= 0) return;

  const cardIndex = state.cards.findIndex((card) => card.id === cardId);
  if (cardIndex < 0) return;

  const card = state.cards[cardIndex];
  const benefits = [...(card.benefits || [])];
  const benefitIndex = benefits.findIndex((benefit) =>
    benefit?.type === "Unredeemed Points"
    && isPointBenefit(benefit)
    && !isRpRedeemedAutoBenefit(benefit)
  );

  if (benefitIndex >= 0) {
    benefits[benefitIndex] = {
      ...benefits[benefitIndex],
      amount: toNumber(benefits[benefitIndex].amount) + points,
    };
  } else {
    benefits.push({
      id: `restored-rp-points-${createId()}`,
      type: "Unredeemed Points",
      valueType: "points",
      label: "Unredeemed Points",
      amount: points,
    });
  }

  state.cards[cardIndex] = { ...card, benefits };
}

function applyCardPointRedemption(cardId, redeemPoints) {
  const pointsToRedeem = toNumber(redeemPoints);
  if (pointsToRedeem <= 0) return { ok: false, error: "Enter a valid number of points." };

  const card = getCardById(cardId);
  const currentUnredeemed = getCardUnredeemedPoints(card || cardId);
  if (!card) return { ok: false, error: "Selected source has no Unredeemed Points record." };

  // The save handlers validate before inserting/replacing the RP row. At this
  // point the row is already in state, so validating again would count the new
  // redemption twice and reject valid saves.
  return { ok: true, currentUnredeemed };
}

let redeemPointsModalContext = null;

function showRedeemPointsPrompt({ card, availablePoints, mode = "redeem" }) {
  return new Promise((resolve) => {
    redeemPointsModalContext = {
      cardId: card?.id || "",
      availablePoints: toNumber(availablePoints),
      mode,
      resolve,
    };

    if (els.redeemPointsModalTitle) {
      els.redeemPointsModalTitle.textContent = mode === "remove" ? "Remove Points" : "Redeem Points";
    }
    if (els.redeemPointsModalCard) {
      const balanceLabel = mode === "remove" ? "Current points in this redemption" : "Current unredeemed";
      els.redeemPointsModalCard.textContent = `Card: ${formatCardShortName(card)} | ${balanceLabel}: ${formatPoints(availablePoints)}`;
    }
    if (els.redeemPointsInputLabel) {
      els.redeemPointsInputLabel.textContent = mode === "remove" ? "Points to Remove" : "Points to Redeem";
    }
    if (els.redeemPointsConfirmBtn) {
      els.redeemPointsConfirmBtn.textContent = mode === "remove" ? "Remove" : "Redeem";
    }
    if (els.redeemPointsInput) {
      els.redeemPointsInput.value = "";
    }
    if (els.redeemPointsError) {
      els.redeemPointsError.style.display = "none";
      els.redeemPointsError.textContent = "";
    }
    if (els.redeemPointsModal) {
      els.redeemPointsModal.style.display = "flex";
    }
    setTimeout(() => els.redeemPointsInput?.focus(), 0);
  });
}

function closeRedeemPointsModal() {
  if (els.redeemPointsModal) {
    els.redeemPointsModal.style.display = "none";
  }
  if (els.redeemPointsError) {
    els.redeemPointsError.style.display = "none";
    els.redeemPointsError.textContent = "";
  }

  if (redeemPointsModalContext?.resolve) {
    redeemPointsModalContext.resolve(null);
  }
  redeemPointsModalContext = null;
}

function saveRedeemedPointsFromModal() {
  if (!redeemPointsModalContext) return;

  const pointsToRedeem = toNumber(els.redeemPointsInput?.value);
  const availablePoints = toNumber(redeemPointsModalContext.availablePoints);

  if (pointsToRedeem <= 0) {
    if (els.redeemPointsError) {
      els.redeemPointsError.textContent = "Enter a valid number of points.";
      els.redeemPointsError.style.display = "block";
    }
    els.redeemPointsInput?.focus();
    return;
  }

  if (pointsToRedeem > availablePoints) {
    if (els.redeemPointsError) {
      const actionLabel = redeemPointsModalContext.mode === "remove" ? "remove" : "redeem";
      els.redeemPointsError.textContent = `You can ${actionLabel} up to ${formatPoints(availablePoints)}.`;
      els.redeemPointsError.style.display = "block";
    }
    els.redeemPointsInput?.focus();
    return;
  }

  if (els.redeemPointsError) {
    els.redeemPointsError.style.display = "none";
    els.redeemPointsError.textContent = "";
  }

  const resolver = redeemPointsModalContext.resolve;
  redeemPointsModalContext = null;
  if (els.redeemPointsModal) {
    els.redeemPointsModal.style.display = "none";
  }
  if (typeof resolver === "function") {
    resolver(pointsToRedeem);
  }
}

async function addSwipeFromForm() {
  const cardSelect = els.swipeCardSelect;
  const amountInput = els.swipeAmount;
  const typeSelect = els.swipeTypeSelect;
  const fySelect = els.swipeFySelect;
  const dateInput = els.swipeDate;
  const cardId = cardSelect?.value || "";

  if (!cardId) {
    showToast("Select a card first.");
    return;
  }

  const amount = toNumber(amountInput?.value);

  if (amount <= 0) {
    showToast("Enter valid amount.");
    return;
  }

  const editingId = els.editingSwipeId?.value || "";
  const existingIndex = editingId
    ? state.swipes.findIndex((item) => item.id === editingId)
    : -1;
  const categoryValue = els.swipeCategorySelect?.value || "";
  const typeValue = typeSelect?.value || "";
  const financialYearValue = fySelect?.value || "";

  if (!categoryValue) {
    showToast("Select a category first.");
    els.swipeCategorySelect?.focus();
    return;
  }

  if (!typeValue) {
    showToast("Select a swipe type first.");
    els.swipeTypeSelect?.focus();
    return;
  }

  if (!financialYearValue) {
    showToast("Select a financial year first.");
    els.swipeFySelect?.focus();
    return;
  }

  const swipeDateValue = normalizeDateInput(dateInput?.value || "");

  const category = normalizeSwipeCategory(categoryValue);
  const spentFor = els.swipeSpentFor?.value.trim() || "";

  if (category === "personal" && !spentFor) {
    showToast("Spent For is required for personal swipes.");
    els.swipeSpentFor?.focus();
    return;
  }

  const swipe = {
    id: editingId || createId(),
    cardId,
    amount,
    type: typeValue === "E" ? "E" : "F",
    financialYear: normalizeFinancialYear(financialYearValue),
    category,
    spentFor,
    date: swipeDateValue || "",
    createdAt: existingIndex >= 0
      ? state.swipes[existingIndex].createdAt
      : new Date().toISOString(),
  };

  if (existingIndex >= 0) {
    state.swipes[existingIndex] = swipe;
  } else {
    state.swipes.push(swipe);
  }

  await saveState();
  render();
  resetSwipeForm();

  showToast(`${getSwipeCategoryLabel(category)} swipe ${editingId ? "updated" : "added"}.`);
}
function resetSwipeForm() {

  if (els.swipeAmount) {
    els.swipeAmount.value = "";
  }

  if (els.swipeSpentFor) {
    els.swipeSpentFor.value = "";
  }

  if (els.editingSwipeId) {
    els.editingSwipeId.value = "";
  }

  if (els.addSwipeBtn) {
    els.addSwipeBtn.textContent = "Add Swipe";
  }

  if (els.swipeCardSelect) {
    els.swipeCardSelect.selectedIndex = 0;
  }

  if (els.swipeCategorySelect) {
    els.swipeCategorySelect.value = "";
  }

  refreshSwipeSpentForRequirement();

  if (els.swipeTypeSelect) {
    els.swipeTypeSelect.value = "";
  }

  if (els.swipeFySelect) {
    els.swipeFySelect.value = "";
  }

  if (els.swipeDate) {
    els.swipeDate.value = "";
  }

  if (els.editingSwipeId) {
    els.editingSwipeId.value = "";
}

  if (els.clearSwipeBtn && els.clearSwipeBtn.id !== "cancelSwipeBtn") {
    els.clearSwipeBtn.style.display = "none";
  }
}

function refreshSwipeSpentForRequirement() {
  if (!els.swipeSpentFor) return;

  const category = normalizeSwipeCategory(els.swipeCategorySelect?.value);
  const isPersonal = category === "personal";
  els.swipeSpentFor.required = isPersonal;
  els.swipeSpentFor.placeholder = isPersonal
    ? "Required for personal swipes"
    : category === "reliance"
      ? "Optional for Reliance swipes"
      : "Optional for business swipes";
}

function resetPortfolioFilters(shouldRender = true) {
  state.search = "";
  state.statusFilter = "all";
  state.sort = "netDesc";

  if (els.searchInput) els.searchInput.value = "";
  if (els.statusFilter) els.statusFilter.value = "all";
  if (els.sortSelect) els.sortSelect.value = "netDesc";

  updateSortColor();
  if (shouldRender) renderCards();
}

function resetSwipeFilters(shouldRender = true) {
  if (els.swipeFyFilter) els.swipeFyFilter.value = "all";
  if (els.swipeCategoryFilter) els.swipeCategoryFilter.value = "all";
  if (els.swipeTypeFilter) els.swipeTypeFilter.value = "all";
  if (els.swipeFromDate) els.swipeFromDate.value = "";
  if (els.swipeToDate) els.swipeToDate.value = "";
  if (els.swipeCardFilter) els.swipeCardFilter.value = "all";
  state.swipeSearch = "";
  if (els.swipeSearchInput) els.swipeSearchInput.value = "";
  swipesAllExpanded = false;
  if (shouldRender) renderSwipes();
}

function resetRpSpendFilters(shouldRender = true) {
  state.rpSpendSearch = "";
  state.rpSpendUnredeemedOnly = false;
  if (els.rpSpendSearchInput) els.rpSpendSearchInput.value = "";
  if (els.rpSpendUnredeemedOnly) els.rpSpendUnredeemedOnly.value = "all";
  rpSpendsAllExpanded = false;
  if (shouldRender) renderRpSpends();
}

function handleRpSpendUnredeemedFilterChange() {
  state.rpSpendUnredeemedOnly = els.rpSpendUnredeemedOnly?.value === "unredeemed";
  rpSpendsAllExpanded = false;
  renderRpSpends();
}

function resetLoungeFilters(shouldRender = true) {
  if (els.loungeCardFilter) els.loungeCardFilter.value = "all";
  if (els.loungeTypeFilter) els.loungeTypeFilter.value = "all";
  if (shouldRender) renderLoungeVisits();
}

function getLoungeCardLimit(cardId) {
  return state.loungeCardLimits.find((limit) => limit.cardId === cardId) || null;
}

function openLoungeLimitForm(cardId = "", editExisting = false) {
  if (!els.loungeLimitEntryModal) return;

  resetLoungeLimitForm(false);
  if (cardId && els.loungeLimitCardSelect) {
    els.loungeLimitCardSelect.value = cardId;
  }
  if (editExisting) {
    const limit = getLoungeCardLimit(cardId);
    if (limit && els.editingLoungeLimitId) {
      els.editingLoungeLimitId.value = limit.id;
      populateLoungeLimitForm();
    }
  }
  els.loungeLimitEntryModal.style.display = "flex";
  window.setTimeout(() => els.loungeLimitCardSelect?.focus(), 0);
}

function populateLoungeLimitForm() {
  const cardId = els.loungeLimitCardSelect?.value || "";
  const editingId = els.editingLoungeLimitId?.value || "";
  const limit = editingId
    ? state.loungeCardLimits.find((item) => item.id === editingId && item.cardId === cardId)
    : null;

  if (els.loungeLimitCreditTotal) {
    els.loungeLimitCreditTotal.value = limit?.totalCreditCardVisits || "";
  }
  if (els.loungeLimitPriorityTotal) {
    els.loungeLimitPriorityTotal.value = limit?.totalPriorityPassDreamfolks || "";
  }

  const card = getCardById(cardId);
  if (els.loungeLimitEntryTitle) {
    els.loungeLimitEntryTitle.textContent = limit
      ? `Edit ${card?.name || formatCardName(card)} Lounge Limit`
      : "Add Card Lounge Limit";
  }
  if (els.saveLoungeLimitBtn) {
    els.saveLoungeLimitBtn.textContent = limit ? "Update Lounge Limit" : "Save Lounge Limit";
  }
}

function resetLoungeLimitForm(keepCard = false) {
  if (els.editingLoungeLimitId) els.editingLoungeLimitId.value = "";
  if (!keepCard && els.loungeLimitCardSelect) {
    els.loungeLimitCardSelect.selectedIndex = 0;
  }
  if (els.loungeLimitCreditTotal) els.loungeLimitCreditTotal.value = "";
  if (els.loungeLimitPriorityTotal) els.loungeLimitPriorityTotal.value = "";
  if (els.loungeLimitEntryTitle) els.loungeLimitEntryTitle.textContent = "Add Card Lounge Limit";
  if (els.saveLoungeLimitBtn) els.saveLoungeLimitBtn.textContent = "Save Lounge Limit";
}

function handleLoungeLimitCardChange() {
  if (els.editingLoungeLimitId?.value) {
    resetLoungeLimitForm(true);
  }
}

function closeLoungeLimitEntryModal() {
  if (els.loungeLimitEntryModal) els.loungeLimitEntryModal.style.display = "none";
}

function openLoungeLimitsPopup() {
  if (!els.loungeLimitsModal) return;
  renderLoungeLimitsTable();
  els.loungeLimitsModal.style.display = "flex";
  window.setTimeout(() => els.closeLoungeLimitsBtn?.focus(), 0);
}

function closeLoungeLimitsPopup() {
  if (els.loungeLimitsModal) els.loungeLimitsModal.style.display = "none";
}

async function saveLoungeLimitFromForm(event) {
  event.preventDefault();

  const cardId = els.loungeLimitCardSelect?.value || "";
  const values = {
    totalCreditCardVisits: els.loungeLimitCreditTotal?.value.trim() || "",
    totalPriorityPassDreamfolks: els.loungeLimitPriorityTotal?.value.trim() || "",
  };

  if (!cardId || !getCardById(cardId)) {
    showToast("Select a card first.");
    return;
  }

  const editingId = els.editingLoungeLimitId?.value || "";
  const isEdit = Boolean(editingId);

  if (!isEdit && !Object.values(values).some(Boolean)) {
    showToast("Enter at least one lounge-limit detail.");
    return;
  }

  const existingIndex = state.loungeCardLimits.findIndex((limit) => limit.cardId === cardId);
  const existing = existingIndex >= 0 ? state.loungeCardLimits[existingIndex] : null;
  const now = new Date().toISOString();

  if (isEdit && existingIndex >= 0 && existing?.id === editingId) {
    state.loungeCardLimits[existingIndex] = normalizeLoungeCardLimit({
      ...existing,
      ...values,
      id: editingId,
      cardId,
      createdAt: existing.createdAt || now,
      updatedAt: now,
    });
  } else {
    const record = normalizeLoungeCardLimit({
      ...existing,
      totalCreditCardVisits: appendLoungeLimitText(existing?.totalCreditCardVisits, values.totalCreditCardVisits),
      totalPriorityPassDreamfolks: appendLoungeLimitText(existing?.totalPriorityPassDreamfolks, values.totalPriorityPassDreamfolks),
      id: existing?.id || createId(),
      cardId,
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    });

    if (existingIndex >= 0) {
      state.loungeCardLimits[existingIndex] = record;
    } else {
      state.loungeCardLimits.push(record);
    }
  }

  await saveState();
  render();
  if (isEdit) {
    closeLoungeLimitEntryModal();
    showToast("Card lounge limit updated.");
  } else {
    resetLoungeLimitForm(true);
    showToast("Lounge limit entry added. You can add another entry.");
  }
}

function appendLoungeLimitText(existingValue, newValue) {
  const existing = String(existingValue || "").trim();
  const next = String(newValue || "").trim();
  return [existing, next].filter(Boolean).join("\n");
}

function isLoungeBenefitVisit(visit) {
  return visit?.loungeType === "Domestic" || visit?.loungeType === "International";
}

function getLoungeVisitBenefitLabel(visit = {}) {
  const labels = {
    Domestic: "Domestic Lounge",
    International: "International Lounge",
    Domestic_Golf: "Domestic Golf",
    International_Golf: "International Golf",
    Domestic_Restaurant: "Domestic Restaurant",
    International_Restaurant: "International Restaurant",
    Domestic_Spa: "Domestic Spa",
    International_Spa: "International Spa",
    Meet_Greet: "Meet & Greet",
    Airport_Transfer: "Airport Transfer",
  };
  return labels[visit.loungeType] || visit.loungeType || "Other Benefit";
}

function getLoungeUsageRecords(cardId, accessMethods) {
  const methodSet = new Set(accessMethods.filter(Boolean));
  return state.loungeVisits
    .filter((visit) => (
      visit.cardId === cardId
      && isLoungeBenefitVisit(visit)
      && methodSet.has(visit.accessMethod)
    ))
    .slice()
    .sort((a, b) => new Date(a.date || a.createdAt || 0) - new Date(b.date || b.createdAt || 0));
}

function formatLoungeUsageDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "Date not entered";
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatLoungeUsageType(loungeType) {
  return loungeType === "International" ? "International Lounge" : "Domestic Lounge";
}

function renderLoungeUsageCell(cardId, ...accessMethods) {
  const records = getLoungeUsageRecords(cardId, accessMethods);
  if (!records.length) {
    return `<span class="lounge-limit-empty">No usage entered</span>`;
  }

  return `
    <div class="lounge-usage-records">
      ${records.map((visit) => {
        const members = toNumber(visit.members) || 1;
        const location = visit.airport || "Location not entered";
        return `
          <div class="lounge-usage-record">
            <strong>${escapeHtml(formatLoungeUsageType(visit.loungeType))}</strong>
            <span>${escapeHtml(formatLoungeUsageDate(visit.date))}</span>
            <span>${escapeHtml(location)} | ${escapeHtml(String(members))} ${members === 1 ? "member" : "members"}</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderLoungeLimitsTable() {
  if (!els.loungeLimitsTable) return;

  const cards = state.cards
    .slice()
    .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b)));

  if (!cards.length) {
    els.loungeLimitsTable.innerHTML = `
      <div class="empty-state">
        <h3>No cards in portfolio</h3>
        <p class="empty-copy">Add cards in the portfolio first, then enter their lounge limits here.</p>
      </div>
    `;
    return;
  }

  const renderEditableLimitCell = (cardId, value, field, label) => `
    <button
      type="button"
      class="lounge-limit-cell-edit"
      data-lounge-limit-edit="${escapeAttribute(cardId)}"
      data-lounge-limit-field="${escapeAttribute(field)}"
      title="Edit ${escapeAttribute(label)}"
      aria-label="Edit ${escapeAttribute(label)}"
    >
      ${value
        ? `<div class="lounge-limit-cell">${escapeHtml(value)}</div>`
        : `<span class="lounge-limit-empty">Not entered</span>`}
    </button>
  `;

  els.loungeLimitsTable.innerHTML = `
    <table class="lounge-limits-table">
      <thead>
        <tr>
          <th>Card</th>
          <th>Total Credit Card visit per year</th>
          <th>Credit Card usage</th>
          <th>Total Priority Pass / Dreamfolks</th>
          <th>Priority Pass / Dreamfolks usage</th>
        </tr>
      </thead>
      <tbody>
        ${cards.map((card) => {
          const limit = getLoungeCardLimit(card.id);
          const label = formatCardName(card);
          return `
            <tr>
              <td>
                <button type="button" class="lounge-limit-card-link" data-lounge-limit-edit="${escapeAttribute(card.id)}" title="Edit lounge limit">
                  ${escapeHtml(label)}
                </button>
              </td>
              <td>${renderEditableLimitCell(card.id, limit?.totalCreditCardVisits, "totalCreditCardVisits", "Total Credit Card visit per year")}</td>
              <td>${renderLoungeUsageCell(card.id, "Credit Card")}</td>
              <td>${renderEditableLimitCell(card.id, limit?.totalPriorityPassDreamfolks, "totalPriorityPassDreamfolks", "Total Priority Pass / Dreamfolks")}</td>
              <td>${renderLoungeUsageCell(card.id, "Priority Pass", "DreamFolks")}</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    </table>
  `;
}

function handleLoungeLimitTableAction(event) {
  const button = event.target.closest("[data-lounge-limit-edit]");
  if (!button) return;

  closeLoungeLimitsPopup();
  openLoungeLimitForm(button.dataset.loungeLimitEdit || "", true);

  const field = button.dataset.loungeLimitField || "";
  if (field === "totalCreditCardVisits" || field === "totalPriorityPassDreamfolks") {
    window.setTimeout(() => {
      const input = field === "totalCreditCardVisits"
        ? els.loungeLimitCreditTotal
        : els.loungeLimitPriorityTotal;
      input?.focus();
      if (typeof input?.setSelectionRange === "function") {
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }, 0);
  }
}

function handleSwipeAction(event) {
  const button = event.target.closest("[data-swipe-action]");
  if (!button) return;

  const swipe = state.swipes.find((s) => s.id === button.dataset.id);
  if (!swipe) return;

  if (button.dataset.swipeAction === "edit") {
    populateSwipeForm(swipe);
    scrollToPageTop();
    return;
  }

  if (button.dataset.swipeAction === "delete") {
    state.swipes = state.swipes.filter((swipe) => swipe.id !== button.dataset.id);
    saveState();
    render();
    showToast("Swipe deleted.");
  }
}

function populateSwipeForm(swipe) {

  const cardSelect = els.swipeCardSelect;

  const amountInput = els.swipeAmount;

  const typeSelect = els.swipeTypeSelect;

  const fySelect = els.swipeFySelect;

  const swipeDateInput = els.swipeDate;

  // Store editing ID
  if (els.editingSwipeId) {

    els.editingSwipeId.value =
      swipe.id || "";

    // VERY IMPORTANT
    // preserve category during update

    els.editingSwipeId.dataset.category =
      normalizeSwipeCategory(swipe.category);
  }

  if (els.swipeCategorySelect) {
    els.swipeCategorySelect.value = normalizeSwipeCategory(swipe.category);
  }

  // Card
  if (cardSelect) {
    cardSelect.value =
      swipe.cardId || "";
  }

  // Amount
  if (amountInput) {
    amountInput.value =
      swipe.amount || "";
  }

  // Type
  if (typeSelect) {
    typeSelect.value =
      swipe.type || "F";
  }

  // Financial year
  if (fySelect) {
    fySelect.value =
      swipe.financialYear || "";
  }

  if (swipeDateInput) {
    swipeDateInput.value = getSwipeRecordDate(swipe) || "";
  }

  // Spent-for note
  if (els.swipeSpentFor) {

    els.swipeSpentFor.value =
      swipe.spentFor || "";
  }

  // Button label
  if (els.addSwipeBtn) {
    els.addSwipeBtn.textContent =
      "Update Swipe";
  }

  refreshSwipeSpentForRequirement();
}

function getSwipeCreatedTime(swipe) {
  const time = new Date(swipe.createdAt || 0).getTime();
  return Number.isNaN(time) ? null : time;
}

function renderSwipes() {
  if (!els.swipesTable) return;

  renderSwipeProgress();
  els.swipesTable.innerHTML = "";

  if (state.swipes.length > 0) {
    const head = document.createElement("div");
    head.className = "table-head";
    head.innerHTML = `
      <span>Swipe Details</span>
      <span>Amount</span>
      <span>Swipe Type</span>
      <span>Type</span>
      <span></span>
    `;
    els.swipesTable.appendChild(head);
  }

  if (!state.swipes.length) {
    if (els.swipeFilteredTotal) els.swipeFilteredTotal.textContent = "Total: " + formatMoney(0);
    els.swipesTable.appendChild(createEmptyState("No swipes logged", "Add big spends from cards in your portfolio."));
    return;
  }

  const selectedFy = els.swipeFyFilter?.value || "all";
  const selectedCategory = els.swipeCategoryFilter?.value || "all";
  const selectedType = els.swipeTypeFilter?.value || "all";
  const selectedFromDate = els.swipeFromDate?.value || "";
  const selectedToDate = els.swipeToDate?.value || "";
  const selectedCard = els.swipeCardFilter?.value || "all";
  const searchQuery = state.swipeSearch?.trim().toLowerCase() || "";

  const visibleSwipes = state.swipes.filter((swipe) => {
    const matchesFy = selectedFy === "all" || swipe.financialYear === selectedFy;
    const matchesCategory = selectedCategory === "all" || normalizeSwipeCategory(swipe.category) === selectedCategory;
    const matchesType = selectedType === "all" || swipe.type === selectedType;
    const matchesCard = selectedCard === "all" || swipe.cardId === selectedCard;

    const swipeDate = getSwipeRecordDate(swipe);
    const swipeDateMs = swipeDate ? new Date(`${swipeDate}T00:00:00`).getTime() : new Date(swipe.createdAt || 0).getTime();
    const matchesFromDate = !selectedFromDate || swipeDateMs >= new Date(`${selectedFromDate}T00:00:00`).getTime();
    const matchesToDate = !selectedToDate || swipeDateMs <= new Date(`${selectedToDate}T23:59:59.999`).getTime();

    const card = getCardById(swipe.cardId) || {};
    const swipeText = [
      card.name,
      card.issuer,
      swipe.spentFor,
      swipe.financialYear,
      swipe.category,
      swipe.type === "E" ? "emi" : "full swipe",
      formatDateTime(swipe.createdAt),
      swipe.amount ? formatMoney(swipe.amount) : "",
    ].join(" ").toLowerCase();
    // Match text fields
    let matchesSearch = !searchQuery || swipeText.includes(searchQuery);

    // If search contains digits, also try matching against the raw numeric amount (e.g. "500" or "1500.50")
    if (!matchesSearch && searchQuery) {
      const numericQuery = searchQuery.replace(/[^0-9.\-]/g, "");
      if (numericQuery) {
        const amtStr = String(toNumber(swipe.amount));
        if (amtStr.includes(numericQuery)) {
          matchesSearch = true;
        }
      }
    }
    return matchesFy && matchesCategory && matchesType && matchesFromDate && matchesToDate && matchesCard && matchesSearch;
  });

  // Sort logic
  const sortedSwipes = [...visibleSwipes].sort((a, b) => {
    const dateA = new Date(`${getSwipeRecordDate(a) || a.createdAt || "1970-01-01"}T00:00:00`).getTime();
    const dateB = new Date(`${getSwipeRecordDate(b) || b.createdAt || "1970-01-01"}T00:00:00`).getTime();
    return dateB - dateA;
  });

  const visibleTotal = sortedSwipes.reduce((sum, swipe) => sum + toNumber(swipe.amount), 0);

  if (els.swipeFilteredTotal) {
    els.swipeFilteredTotal.textContent = `${selectedFy === "all" ? "All FY" : selectedFy} Total: ${formatMoney(visibleTotal)}`;
  }

  if (!visibleSwipes.length) {
    const label = selectedCategory === "all" ? "" : `${selectedCategory} `;
    els.swipesTable.appendChild(createEmptyState(`No ${label}swipes match these filters`, "Change the filters or add a swipe for this category."));
    return;
  }

  const shouldShowAllSwipes = Boolean(state.swipeSearch && state.swipeSearch.trim() !== "");
  const totalSwipes = sortedSwipes.length;
  const visibleCountSwipes = shouldShowAllSwipes ? totalSwipes : (swipesAllExpanded ? totalSwipes : INITIAL_VISIBLE_CARDS);
  const renderSwipeRow = (swipe) => {
    const title = getSwipeCategoryLabel(swipe.category);
    return `
      <article class="card-row">
        <div class="card-name">
          <strong>${escapeHtml(formatCardName(getCardById(swipe.cardId)))}</strong>
          <span class="card-meta" style="display: block; margin-top: 2px;">${escapeHtml(swipe.financialYear)} | ${title}${swipe.spentFor ? ` | ${escapeHtml(swipe.spentFor)}` : ""}</span>
        </div>
        <div class="money-cell">
          <span class="cell-label">Amount</span>
          <strong>${escapeHtml(formatMoney(swipe.amount))}</strong>
        </div>
        <div class="money-cell">
          <span class="cell-label">Swipe date</span>
          <strong>${escapeHtml(swipe.date ? formatDateTime(swipe.date) : "Date not entered")}</strong>
        </div>
        <span class="card-meta" style="font-size: 12px; color: #cbd5e1;">${swipe.type === 'E' ? 'EMI' : 'Full Swipe'}</span>
        <span class="status-pill ${title === 'Personal' ? 'profit' : 'loss'}">${title}</span>
        <div class="row-actions">
          <button class="icon-button subtle" type="button" data-swipe-action="edit" data-id="${escapeAttribute(swipe.id)}" title="Edit swipe" aria-label="Edit swipe">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>
          <button class="icon-button subtle" type="button" data-swipe-action="delete" data-id="${escapeAttribute(swipe.id)}" title="Delete swipe" aria-label="Delete swipe">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" />
            </svg>
          </button>
        </div>
      </article>
    `;
  };
  const rowsToRender = sortedSwipes.slice(0, visibleCountSwipes);
  // Keep the column header that was appended above; replacing innerHTML here
  // removed it whenever at least one swipe existed.
  els.swipesTable.insertAdjacentHTML("beforeend", rowsToRender.map(renderSwipeRow).join(""));

  if (!shouldShowAllSwipes && !swipesAllExpanded && totalSwipes > visibleCountSwipes) {
    renderLoadMoreIn(els.swipesTable, totalSwipes - visibleCountSwipes, () => {
      swipesAllExpanded = true;
      renderSwipes();
    });
  } else {
    removeLoadMoreIn(els.swipesTable);
  }
}

function renderSwipeProgress() {
  if (!els.swipeProgressPlaceholder) return;

  const totals = getSwipeCategoryTotals();
  const total = totals.business + totals.personal;

  if (total <= 0) {
    els.swipeProgressPlaceholder.innerHTML = `
      <div class="swipe-progress-summary is-empty" title="${escapeAttribute(`Total spends: ${formatMoney(0)}`)}" data-tooltip="${escapeAttribute(`Total spends: ${formatMoney(0)}`)}">
        <div class="swipe-progress-legend">
          <span><i class="business"></i>Business</span>
          <span><i class="personal"></i>Personal</span>
        </div>
        <div class="swipe-progress-track is-empty">
          <span>No swipes yet</span>
        </div>
      </div>
    `;
    return;
  }

  const businessPercent = (totals.business / total) * 100;
  const personalPercent = (totals.personal / total) * 100;
  const businessLabel = `${Math.round(businessPercent)}%`;
  const personalLabel = `${Math.round(personalPercent)}%`;

  els.swipeProgressPlaceholder.innerHTML = `
    <div class="swipe-progress-summary" title="${escapeAttribute(`Total spends: ${formatMoney(total)}`)}" data-tooltip="${escapeAttribute(`Total spends: ${formatMoney(total)}`)}">
      <div class="swipe-progress-legend">
        <span><i class="business"></i>Business</span>
        <span><i class="personal"></i>Personal</span>
      </div>
      <div class="swipe-progress-track">
        <div class="swipe-progress-segment business" style="width:${businessPercent.toFixed(2)}%;" title="${escapeAttribute(`Business spends: ${formatMoney(totals.business)}`)}">
          ${businessPercent >= 12 ? `<span>${escapeHtml(businessLabel)}</span>` : ""}
        </div>
        <div class="swipe-progress-segment personal" style="width:${personalPercent.toFixed(2)}%;" title="${escapeAttribute(`Personal spends: ${formatMoney(totals.personal)}`)}">
          ${personalPercent >= 12 ? `<span>${escapeHtml(personalLabel)}</span>` : ""}
        </div>
      </div>
    </div>
  `;
}

function updateSwipeCardFilter() {
  if (!els.swipeCardFilter) return;
  const currentSelection = els.swipeCardFilter.value;
  
  els.swipeCardFilter.innerHTML = '<option value="all">All Cards</option>';
  
  state.cards.slice().sort((a, b) => formatCardName(a).localeCompare(formatCardName(b))).forEach(card => {
    const option = document.createElement('option');
    option.value = card.id;
    option.textContent = formatCardName(card);
    els.swipeCardFilter.appendChild(option);
  });
  
  if ([...els.swipeCardFilter.options].some(opt => opt.value === currentSelection)) {
    els.swipeCardFilter.value = currentSelection;
  }
}

function getCurrentRpPaidValue() {
  return getRpSpendPaidValue({
    pointsValue: els.rpPointsValue?.value,
    redemptionCharges: els.rpRedemptionCharges?.value,
    cardPaid: els.rpCardPaid?.value,
    voucherPaid: els.rpVoucherPaid?.value,
  });
}

function updateRpPaidValue() {
  if (!els.rpPaidValue) return;
  els.rpPaidValue.value = formatMoney(getCurrentRpPaidValue());
}

async function saveRpSpendFromForm(event) {
  event?.preventDefault();
  const isBoughtPointsEntry = rpSpendEntryMode === "bought";

  const selectedCardId = els.rpCardSelect?.value || "";
  if (!selectedCardId) {
    showToast("Select a card first.");
    return;
  }

  const productName = els.rpProductName?.value.trim() || "";
  const partnerName = els.rpPurchasedFrom?.value.trim() || "";
  const originatingCardId = els.rpOriginatingCardId?.value || "";
  const partnerTransferRatio = els.rpPartnerTransferRatio?.value || "";
  const hasPartnerTransferDetails = Boolean(
    originatingCardId
    && partnerName
    && partnerTransferRatio
    && els.rpPurchasedFrom?.dataset.partnerProgramAuto === "true"
  );
  const isPartnerProgram = selectedCardId === partnerProgramPlatformValue || hasPartnerTransferDetails;
  // A source card belongs in Originating Card; the saved platform remains the partner program.
  const cardId = isPartnerProgram ? partnerProgramPlatformValue : selectedCardId;

  if (!isBoughtPointsEntry && !isPartnerProgram && !productName) {
    showToast("Enter product name.");
    els.rpProductName?.focus();
    return;
  }

  if (isPartnerProgram && els.rpCardSelect) {
    els.rpCardSelect.value = partnerProgramPlatformValue;
  }
  const pointsReceived = toNumber(els.rpPointsReceived?.value);

  if (isPartnerProgram && !partnerName) {
    showToast("Partner name is required.");
    els.rpPurchasedFrom?.focus();
    return;
  }

  if (isPartnerProgram && !partnerTransferRatio) {
    showToast("Redemption ratio is required for partner programs.");
    els.rpPartnerTransferRatio?.focus();
    return;
  }

  if (isPartnerProgram && toNumber(els.rpPoints?.value) > 0 && !originatingCardId) {
    showToast("Select the originating card for the redeemed points.");
    els.rpOriginatingCardId?.focus();
    return;
  }

  const editingId = els.editingRpSpendId?.value || "";
  const existingIndex = editingId
    ? state.rpSpends.findIndex((item) => item.id === editingId)
    : -1;
  const existingSpend = existingIndex >= 0 ? state.rpSpends[existingIndex] : null;
  if (
    existingSpend
    && isPartnerProgramRpSpend(existingSpend)
    && getPprPartnerTransferIdsUsingSource("card", existingSpend.id).size
  ) {
    showToast("Edit or delete the downstream partner transfers in PPR first.");
    return;
  }
  const purchaseId = existingIndex >= 0
    ? state.rpSpends[existingIndex].purchaseId || state.rpSpends[existingIndex].id
    : els.editingRpPurchaseId?.value || createId();

  const enteredPoints = toNumber(els.rpPoints?.value);
  const boughtAmountPaid = isBoughtPointsEntry ? toNumber(els.rpCardPaid?.value) : 0;
  if (isBoughtPointsEntry && enteredPoints <= 0) {
    showToast("Enter the number of points bought.");
    els.rpPoints?.focus();
    return;
  }
  if (isBoughtPointsEntry && boughtAmountPaid <= 0) {
    showToast("Enter the amount paid for the points.");
    els.rpCardPaid?.focus();
    return;
  }
  const selectedPortfolioCard = !isPartnerProgram ? getCardById(selectedCardId) : null;
  const isNeucoinsRedemption = selectedCardId === "Neucoins";
  const neucoinsSourceCardId = isNeucoinsRedemption
    ? String(els.rpCardSelect?.dataset.neucoinsSourceCardId || existingSpend?.neucoinsSourceCardId || getNeuPortfolioCardId()).trim()
    : "";
  const neucoinsSourceCard = getCardById(neucoinsSourceCardId);
  // A portfolio card, or Neucoins linked to a Tata Neu card, can contribute
  // points to a product redemption. Other voucher/platform rows cannot.
  const isCardProductSpend = Boolean(selectedPortfolioCard);
  const keepPointsUnredeemed = Boolean(els.rpUnredeemedPoints?.checked);
  const existingIsUnredeemedRecord = isUnredeemedPointsRecord(existingSpend);
  const isUnredeemedRecord = Boolean(selectedCardId && !isPartnerProgram && keepPointsUnredeemed);
  const balanceSourceId = isNeucoinsRedemption ? neucoinsSourceCardId : selectedCardId;
  const priorPartnerRedeemedPoints = isPartnerProgram && existingSpend
    ? toNumber(existingSpend.redeemedPoints)
    : 0;
  const currentPartnerRedeemedPoints = isPartnerProgram
    ? toNumber(els.rpRedeemedPoints?.value)
    : 0;
  const usedRedeemPopup = isPartnerProgram
    && currentPartnerRedeemedPoints > priorPartnerRedeemedPoints;
  const partnerRedeemedPointsForSpend = usedRedeemPopup
    ? currentPartnerRedeemedPoints
    : enteredPoints;

  if (keepPointsUnredeemed && (!selectedCardId || isPartnerProgram)) {
    showToast("Unredeemed Points can only be tracked against a selected card or platform.");
    return;
  }

  if (existingIsUnredeemedRecord && !isUnredeemedRecord) {
    showToast("Keep Unredeemed Points checked when editing the card's balance record.");
    return;
  }

  if (isUnredeemedRecord && existingSpend && !existingIsUnredeemedRecord && getRpSpendRedemptionAmount(existingSpend) > 0) {
    showToast("A record with redeemed points cannot be converted into the unredeemed balance record.");
    return;
  }

  const existingUnredeemedSource = isUnredeemedRecord
    ? getUnredeemedPointsSourceRecord(balanceSourceId, existingSpend?.id || "")
    : null;

  if (isNeucoinsRedemption && !neucoinsSourceCard) {
    showToast("Choose Tata Neu Infinity or Tata Neu Plus for this Neucoins entry.");
    return;
  }

  // A card keeps one authoritative normal-points source row. When another
  // Unredeemed Points entry is added, treat the entered amount as a new points
  // credit and merge it into that source. Do not rebuild the source from all
  // historical redemptions: that would also add already-redeemed Welcome
  // Benefit points back into the normal balance.
  if (isUnredeemedRecord && existingUnredeemedSource && !existingSpend) {
    if (enteredPoints <= 0) {
      showToast("Enter the unredeemed points to add.");
      els.rpPoints?.focus();
      return;
    }

    existingUnredeemedSource.points = toNumber(existingUnredeemedSource.points) + enteredPoints;
    existingUnredeemedSource.unredeemedPointsRecord = true;
    existingUnredeemedSource.unredeemedBalanceInitialized = true;
    existingUnredeemedSource.redemptionModel = "split-v2";

    syncRpRedeemedBenefitsFromSpends();
    saveState();
    render();
    resetRpSpendForm();
    showToast(`Added ${formatPoints(enteredPoints)} to the card's unredeemed points.`);
    return;
  }

  const redeemedSourceCardId = isPartnerProgram
    ? originatingCardId
    : (isCardProductSpend || isNeucoinsRedemption) && !keepPointsUnredeemed
      ? (isNeucoinsRedemption ? neucoinsSourceCardId : selectedCardId)
      : "";
  const pointAllocationActive = Boolean(
    redeemedSourceCardId
    && !isUnredeemedRecord
    && els.rpPointAllocationPanel?.dataset.active === "true"
  );
  const selectedPointAllocation = pointAllocationActive
    ? getRpPointAllocationFormValues()
    : { welcomePoints: 0, earnedPoints: 0, totalPoints: 0 };
  const pointAllocationSourceCard = redeemedSourceCardId ? getCardById(redeemedSourceCardId) : null;
  const priorPointAllocation = getRpSpendCardAllocation(existingSpend, pointAllocationSourceCard);

  const redeemedPointsForSpend = isBoughtPointsEntry
    ? 0
    : isPartnerProgram
    ? partnerRedeemedPointsForSpend
    : (isCardProductSpend || isNeucoinsRedemption) && !keepPointsUnredeemed
    ? enteredPoints
    : isUnredeemedRecord
      ? 0
      // Voucher, Neucoins, and other platform rows record points redeemed
      // without being sourced from or deducted from a portfolio card.
      : enteredPoints;
  const currentNormalBalanceBeforeEdit = isUnredeemedRecord && existingIsUnredeemedRecord
    ? getUnredeemedSourceBalance(existingSpend)
    : 0;
  const storedPoints = isUnredeemedRecord
    ? existingIsUnredeemedRecord
      // The editor shows the current normal-points balance. Adjust the saved
      // source only by the difference, preserving prior normal-point credits
      // without folding Welcome Benefit redemptions into this source.
      ? Math.max(
        0,
        toNumber(existingSpend.points) + enteredPoints - currentNormalBalanceBeforeEdit
      )
      : enteredPoints
    : els.rpPoints?.value;
  const priorSavedRedeemedPoints = toNumber(existingSpend?.redeemedPoints);
  const pointAllocationChanged = pointAllocationActive && (
    selectedPointAllocation.welcomePoints !== priorPointAllocation.welcomePoints
    || selectedPointAllocation.milestonePoints !== priorPointAllocation.milestonePoints
    || selectedPointAllocation.otherPoints !== priorPointAllocation.otherPoints
    || selectedPointAllocation.nonEarnedPointSourceId !== priorPointAllocation.nonEarnedPointSourceId
    || selectedPointAllocation.earnedPoints !== priorPointAllocation.earnedPoints
  );
  const redemptionPointsChanged = redeemedPointsForSpend !== priorSavedRedeemedPoints
    || pointAllocationChanged;
  const redeemedAt = redeemedPointsForSpend > 0
    ? redemptionPointsChanged
      ? new Date().toISOString()
      : existingSpend?.redeemedAt || existingSpend?.createdAt || new Date().toISOString()
    : "";

  const rpSpend = normalizeRpSpend({
    id: editingId || createId(),
    purchaseId,
    cardId: isUnredeemedRecord ? balanceSourceId : cardId,
    points: storedPoints,
    redeemedPoints: redeemedPointsForSpend,
    pointAllocationExplicit: pointAllocationActive,
    pointAllocationMode: pointAllocationActive ? "explicit-v1" : existingSpend?.pointAllocationMode,
    welcomeRedeemedPoints: pointAllocationActive ? selectedPointAllocation.welcomePoints : 0,
    earnedRedeemedPoints: pointAllocationActive ? selectedPointAllocation.earnedPoints : 0,
    nonEarnedPointSourceId: pointAllocationActive ? selectedPointAllocation.nonEarnedPointSourceId : "",
    nonEarnedRedeemedPoints: pointAllocationActive ? selectedPointAllocation.nonEarnedPoints : 0,
    milestoneRedeemedPoints: pointAllocationActive ? selectedPointAllocation.milestonePoints : 0,
    unredeemedPointsRecord: isUnredeemedRecord,
    unredeemedBalanceInitialized: isUnredeemedRecord
      || existingSpend?.unredeemedBalanceInitialized === true,
    redemptionModel: "split-v2",
    pointsValue: els.rpPointsValue?.value,
    redemptionCharges: els.rpRedemptionCharges?.value,
    cardPaid: els.rpCardPaid?.value,
    voucherPaid: els.rpVoucherPaid?.value,
    partnerProgram: isPartnerProgram,
    purchasedFrom: partnerName,
    partnerName,
    originatingCardId: isPartnerProgram ? originatingCardId : "",
    neucoinsSourceCardId,
    partnerTransferRatio: isPartnerProgram ? partnerTransferRatio : "",
    partnerRedeemedPoints: isPartnerProgram
      ? toNumber(existingSpend?.partnerRedeemedPoints)
      : 0,
    pprRedemptions: isPartnerProgram && Array.isArray(existingSpend?.pprRedemptions)
      ? existingSpend.pprRedemptions
      : [],
    productName,
    productValue: els.rpProductValue?.value,
    pointSource: isBoughtPointsEntry ? "bought" : "earned",
    boughtPoints: isBoughtPointsEntry ? enteredPoints : 0,
    boughtAmountPaid,
    pointsReceived: els.rpPointsReceived?.value,
    redeemedAt,
    createdAt: existingIndex >= 0
      ? state.rpSpends[existingIndex].createdAt
      : new Date().toISOString(),
  });

  const hasAnyValue = [
    rpSpend.points,
    rpSpend.redeemedPoints,
    rpSpend.pointsValue,
    rpSpend.redemptionCharges,
    rpSpend.cardPaid,
    rpSpend.voucherPaid,
    rpSpend.productValue,
    rpSpend.pointsReceived,
  ].some((value) => toNumber(value) > 0);

  const isClearedExistingPartnerSpend = Boolean(
    existingSpend
    && isPartnerProgram
    && enteredPoints === 0
  );
  if (!hasAnyValue && !(isUnredeemedRecord && enteredPoints === 0) && !isClearedExistingPartnerSpend) {
    showToast("Enter points, value, card amount, voucher amount, or product value.");
    return;
  }

  const redemptionAmount = redeemedSourceCardId
    ? getRpSpendRedemptionAmount(rpSpend)
    : 0;
  const redemptionSourceCard = pointAllocationSourceCard;
  const priorRedemptionAmount = existingSpend
    && redeemedSourceCardId
    && getRpSpendRedeemedSourceCardId(existingSpend) === redeemedSourceCardId
    ? getRpSpendRedemptionAmount(existingSpend)
    : 0;

  // Always validate the final saved debit, including partner-program edits.
  // The Partner Details popup performs an earlier convenience check, but the
  // RP Spend fields can still be changed afterwards. Validating the incremental
  // debit here prevents an existing 30,000-point transfer from being edited to
  // 31,000 when the source card has no additional 1,000 points available.
  if (redemptionAmount > 0) {
    if (!redemptionSourceCard) {
      showToast("Select a valid originating card for this redemption.");
      return;
    }

    if (pointAllocationActive) {
      const availableBySource = getRpPointSourceAvailability(redemptionSourceCard, existingSpend);
      if (selectedPointAllocation.totalPoints !== redemptionAmount) {
        showToast("The selected non-earned points and Earned Points must equal Total Points.");
        return;
      }
      const selectedNonEarnedAvailable = selectedPointAllocation.nonEarnedPointSourceId === "welcome"
        ? availableBySource.welcomePoints
        : selectedPointAllocation.nonEarnedPointSourceId === "milestone"
          ? availableBySource.milestonePoints
          : availableBySource.otherPointSources?.find((source) => source.id === selectedPointAllocation.nonEarnedPointSourceId)?.points || 0;
      if (selectedPointAllocation.nonEarnedPoints > selectedNonEarnedAvailable) {
        showToast(`Only ${formatPoints(selectedNonEarnedAvailable)} points are available from the selected source.`);
        els.rpWelcomePointsToRedeem?.focus();
        return;
      }
      if (selectedPointAllocation.earnedPoints > availableBySource.earnedPoints) {
        showToast(`Only ${formatPoints(availableBySource.earnedPoints)} Earned Points are available.`);
        els.rpEarnedPointsToRedeem?.focus();
        return;
      }
    }

    const currentUnredeemed = getCardUnredeemedPoints(redemptionSourceCard);
    const additionalPointsRequired = Math.max(0, redemptionAmount - priorRedemptionAmount);
    if (additionalPointsRequired > currentUnredeemed) {
      showToast(`Only ${formatPoints(currentUnredeemed)} more can be redeemed from ${formatCardShortName(redemptionSourceCard)}.`);
      els.rpPoints?.focus();
      return;
    }
  }

  // Platforms with an entered balance must obey the same debit limit as cards.
  // Platforms without a tracked balance can still record external redemptions.
  if (!redeemedSourceCardId && !isUnredeemedRecord && getUnredeemedPointsSourceRecord(cardId)) {
    const previousDebit = existingSpend && getRpSpendRedeemedSourceCardId(existingSpend) === cardId
      ? getRpSpendRedemptionAmount(existingSpend) : 0;
    const available = getCardUnredeemedPoints(cardId) + previousDebit;
    if (getRpSpendRedemptionAmount(rpSpend) > available + 0.000001) {
      showToast(`Only ${formatPoints(available)} are available for this redemption.`);
      return;
    }
  }

  if (existingIndex >= 0) {
    // Restore the old redemption before applying the edited row's new amount.
    restoreRpSpendRedemption(existingSpend);

    // Update the edited row
    state.rpSpends[existingIndex] = rpSpend;

    if (!isPartnerProgram) {
      // Product purchases may have multiple payment rows for one purchase.
      const purchaseId = state.rpSpends[existingIndex].purchaseId || state.rpSpends[existingIndex].id;
      const priorRep = state.rpSpends.find((row) => (row.purchaseId || row.id) === purchaseId && toNumber(row.pointsReceived) > 0);
      const priorPoints = priorRep ? toNumber(priorRep.pointsReceived) : 0;
      const newPoints = toNumber(rpSpend.pointsReceived);
      const shouldSyncPoints = newPoints !== priorPoints;
      syncRpProductFieldsForPurchase(rpSpend, shouldSyncPoints);
    }
  } else {
    state.rpSpends.push(rpSpend);
  }

  if (redemptionAmount > 0) {
    const result = applyCardPointRedemption(redeemedSourceCardId, redemptionAmount);
    if (!result.ok) {
      showToast(result.error);
      return;
    }
  }

  syncRpRedeemedBenefitsFromSpends();
  await saveState();
  render();

  if (editingId) {
    resetRpSpendForm();
    showToast("RP spend updated.");
    return;
  }

  if (isPartnerProgram) {
    resetRpSpendForm();
    showToast("Partner program RP spend saved.");
    return;
  }

  const addAnotherRow = await showRpSpendConfirmModal();

  if (addAnotherRow) {
    prepareNextRpPaymentRow(rpSpend);
    showToast("Add the next RP payment row.");
  } else {
    resetRpSpendForm();
    showToast("RP spend saved.");
  }
}

function resetRpSpendForm() {
  rpSpendEntryMode = "redemption";
  document.body.classList.remove("rp-buy-points-mode");
  if (els.editingRpSpendId) els.editingRpSpendId.value = "";
  if (els.editingRpPurchaseId) els.editingRpPurchaseId.value = "";
  clearRpPaymentFields();
  [
    els.rpPurchasedFrom,
    els.rpProductName,
    els.rpProductValue,
    els.rpPointsReceived,
  ].forEach((input) => {
    if (input) input.value = "";
  });
  if (els.rpPurchasedFrom) {
    delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
  }
  if (els.rpOriginatingCardId) {
    els.rpOriginatingCardId.value = "";
  }
  if (els.rpPartnerTransferRatio) {
    els.rpPartnerTransferRatio.value = "";
  }
  if (els.rpUseWelcomePoints) els.rpUseWelcomePoints.value = "";
  if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = "0";
  if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.value = "0";
  updateRpPointAllocationPanel({ resetValues: true });
  updateRpPointsReceivedFieldState();
  updatePartnerTransferDetailsButton();

  if (els.saveRpSpendBtn) els.saveRpSpendBtn.textContent = "Add RP Spend";
  updateRpPaidValue();
  refreshAllFieldStates();
}

let rpSpendConfirmResolver = null;

function showRpSpendConfirmModal() {
  if (!els.rpConfirmModal) {
    return Promise.resolve(
      confirm(
        "Payment row saved. Add another voucher, points, or card payment row for this same product?\n\nOK = Add another row\nCancel = Finish and clear form"
      )
    );
  }

  els.rpConfirmModal.style.display = "flex";
  els.rpConfirmModal.focus?.();

  return new Promise((resolve) => {
    rpSpendConfirmResolver = resolve;
  });
}

function handleRpSpendConfirm(addAnother) {
  if (!els.rpConfirmModal) return;

  els.rpConfirmModal.style.display = "none";

  if (typeof rpSpendConfirmResolver === "function") {
    rpSpendConfirmResolver(addAnother);
    rpSpendConfirmResolver = null;
  }
}

function clearRpPaymentFields() {
  [
    els.rpPoints,
    els.rpRedeemedPoints,
    els.rpPointsValue,
    els.rpRedemptionCharges,
    els.rpCardPaid,
    els.rpVoucherPaid,
  ].forEach((input) => {
    if (input) input.value = "";
  });
  if (els.rpUseWelcomePoints) els.rpUseWelcomePoints.value = "";
  if (els.rpWelcomePointsToRedeem) els.rpWelcomePointsToRedeem.value = "0";
  if (els.rpEarnedPointsToRedeem) els.rpEarnedPointsToRedeem.value = "0";

  if (els.rpUnredeemedPoints) els.rpUnredeemedPoints.checked = false;

  if (els.rpCardSelect) els.rpCardSelect.selectedIndex = 0;
  delete els.rpCardSelect?.dataset.neucoinsSourceCardId;
  if (els.rpOriginatingCardId) els.rpOriginatingCardId.value = "";
  updateRpPointAllocationPanel({ resetValues: true });
  updateRpPointsReceivedFieldState();
  updatePartnerTransferDetailsButton();
  updateRpPaidValue();
  refreshAllFieldStates();
}

function prepareNextRpPaymentRow(previousRow) {
  if (els.editingRpSpendId) els.editingRpSpendId.value = "";
  if (els.editingRpPurchaseId) els.editingRpPurchaseId.value = previousRow.purchaseId || previousRow.id || "";
  if (els.rpPurchasedFrom) {
    els.rpPurchasedFrom.value = previousRow.partnerName || previousRow.purchasedFrom || "";
    if (isPartnerProgramRpSpend(previousRow)) {
      els.rpPurchasedFrom.dataset.partnerProgramAuto = "true";
    } else {
      delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
    }
  }
  if (els.rpPartnerTransferRatio) {
    els.rpPartnerTransferRatio.value = previousRow.partnerTransferRatio || "";
  }
  if (els.rpProductName) els.rpProductName.value = previousRow.productName || "";
  if (els.rpProductValue) els.rpProductValue.value = previousRow.productValue || "";
  // Do not pre-fill points received for subsequent payment rows to avoid
  // duplicating the same product-level points across multiple rows.
  if (els.rpPointsReceived) els.rpPointsReceived.value = "";
  if (els.rpOriginatingCardId) {
    els.rpOriginatingCardId.value = previousRow.originatingCardId || "";
  }
  if (els.saveRpSpendBtn) els.saveRpSpendBtn.textContent = "Add Payment Row";
  clearRpPaymentFields();
  if (els.rpOriginatingCardId) {
    els.rpOriginatingCardId.value = previousRow.originatingCardId || "";
  }
  updatePartnerTransferDetailsButton();
  els.rpCardSelect?.focus();
}

function syncRpProductFieldsForPurchase(sourceRow, syncPoints = false) {
  const purchaseId = sourceRow.purchaseId || sourceRow.id;
  state.rpSpends = state.rpSpends.map((row) => {
    if ((row.purchaseId || row.id) !== purchaseId || row.id === sourceRow.id) return row;

    const updated = {
      ...row,
      partnerName: sourceRow.partnerName,
      purchasedFrom: sourceRow.purchasedFrom,
      originatingCardId: sourceRow.originatingCardId,
      productName: sourceRow.productName,
      productValue: sourceRow.productValue,
    };

    if (syncPoints) {
      // Propagate the pointsReceived change to all rows for the same purchase
      updated.pointsReceived = sourceRow.pointsReceived;
      updated.pointsReceivedProvided = sourceRow.pointsReceivedProvided === true;
    }

    return updated;
  });
}

function handleRpSpendAction(event) {
  const manualButton = event.target.closest("[data-ppr-manual-action]");
  if (manualButton) {
    const entry = getPprManualPointEntries().find((item) => item.id === manualButton.dataset.id);
    if (!entry) return;

    if (manualButton.dataset.pprManualAction === "edit") {
      openPprManualPointsModal(entry.partnerName, entry);
      return;
    }

    if (manualButton.dataset.pprManualAction === "delete") {
      if (!window.confirm(`Delete manual partner points for ${entry.partnerName}?`)) return;
      state.pprManualPoints = (state.pprManualPoints || []).filter((item) => item.id !== entry.id);
      saveState();
      render();
      showToast("Manual partner points deleted.");
      return;
    }
  }

  const button = event.target.closest("[data-rp-spend-action]");
  if (!button) return;

  const action = button.dataset.rpSpendAction;

  if (action === "delete-statement-import") {
    const contribution = getStatementContribution(button.dataset.statementImportId);
    if (!contribution) return;
    if (!window.confirm("Delete only the points added by this statement? Manual unredeemed points will remain.")) return;
    removeStatementContribution(contribution.statementImportId, contribution.cardId, contribution.points);
    syncRpRedeemedBenefitsFromSpends();
    saveState();
    render();
    showToast("Statement-added points deleted. Manual points were not changed.");
    return;
  }

  // Item-level actions (edit/delete) use data-id
  if (action === "edit" || action === "delete") {
    const rpSpend = state.rpSpends.find((item) => item.id === button.dataset.id);
    if (!rpSpend) return;

    if (action === "edit") {
      if (rpSpend.pointSource === "bought") {
        openPurchasedPointsModal(rpSpend);
        return;
      }
      populateRpSpendForm(rpSpend);
      scrollToPageTop();
      return;
    }

    if (action === "delete") {
      const dependentTransfers = isPartnerProgramRpSpend(rpSpend)
        ? getPprPartnerTransferIdsUsingSource("card", rpSpend.id)
        : new Set();
      if (dependentTransfers.size && !window.confirm(
        `This source feeds ${dependentTransfers.size} partner transfer${dependentTransfers.size === 1 ? "" : "s"}. Delete the source and restore the complete downstream chain?`
      )) return;
      if (dependentTransfers.size) removePprPartnerTransfersUsingSource("card", rpSpend.id);
      restoreRpSpendRedemption(rpSpend);
      state.rpSpends = state.rpSpends.filter((item) => item.id !== rpSpend.id);
      syncRpRedeemedBenefitsFromSpends();
      saveState();
      render();
      showToast("RP spend deleted.");
      return;
    }
  }

  // Group-level actions use data-purchase-id
  if (action === "add-to-group") {
    const pid = button.dataset.purchaseId;
    if (!pid) return;
    const rep = state.rpSpends.find((row) => (row.purchaseId || row.id) === pid);
    if (!rep) return;
    // Prepare the form to add another payment row for this product
    prepareNextRpPaymentRow(rep);
    // Ensure the purchaseId is set so the new row attaches to the group
    if (els.editingRpPurchaseId) els.editingRpPurchaseId.value = pid;
    if (els.saveRpSpendBtn) els.saveRpSpendBtn.textContent = "Add Payment Row";
    window.scrollTo({ top: 0, behavior: shouldReduceMotion() ? "auto" : "smooth" });
    return;
  }

  if (action === "delete-group") {
    const pid = button.dataset.purchaseId;
    if (!pid) return;
    state.rpSpends
      .filter((item) => (item.purchaseId || item.id) === pid)
      .forEach(restoreRpSpendRedemption);
    state.rpSpends = state.rpSpends.filter((item) => (item.purchaseId || item.id) !== pid);
    syncRpRedeemedBenefitsFromSpends();
    saveState();
    render();
    showToast("Product and its payment rows deleted.");
    return;
  }
}

function populateRpSpendForm(rpSpend) {
  document.body.classList.add("rp-entry-open");
  if (els.editingRpSpendId) els.editingRpSpendId.value = rpSpend.id || "";
  if (els.rpCardSelect) {
    els.rpCardSelect.value = rpSpend.cardId || "";
    if (rpSpend.cardId === "Neucoins") {
      els.rpCardSelect.dataset.neucoinsSourceCardId = rpSpend.neucoinsSourceCardId || getNeuPortfolioCardId();
    } else {
      delete els.rpCardSelect.dataset.neucoinsSourceCardId;
    }
  }
  if (els.rpPoints) {
    if (isUnredeemedPointsRecord(rpSpend)) {
      // Edit the balance users actually see in the card allocation. The raw
      // source row cannot be used here because it subtracts every historical
      // redemption, including redemptions allocated to Welcome Benefits.
      const currentNormalBalance = getUnredeemedSourceBalance(rpSpend);
      els.rpPoints.value = currentNormalBalance || "";
    } else {
      els.rpPoints.value = getRpSpendTotalPoints(rpSpend) || "";
    }
  }
  if (els.rpRedeemedPoints) els.rpRedeemedPoints.value = rpSpend.redeemedPoints || "";
  if (els.rpUnredeemedPoints) {
    const totalPoints = getRpSpendTotalPoints(rpSpend);
    const redeemedPoints = Math.min(totalPoints, toNumber(rpSpend.redeemedPoints));
    els.rpUnredeemedPoints.checked = isUnredeemedPointsRecord(rpSpend)
      || (!isPartnerProgramRpSpend(rpSpend) && totalPoints > 0 && redeemedPoints < totalPoints);
  }
  if (els.rpPointsValue) {
    els.rpPointsValue.value = rpSpend.pointsValue ? toNumber(rpSpend.pointsValue).toFixed(2) : "";
  }
  if (els.rpRedemptionCharges) els.rpRedemptionCharges.value = rpSpend.redemptionCharges || "";
  if (els.rpCardPaid) els.rpCardPaid.value = rpSpend.cardPaid || "";
  if (els.rpVoucherPaid) els.rpVoucherPaid.value = rpSpend.voucherPaid || "";
  if (els.rpPurchasedFrom) {
    els.rpPurchasedFrom.value = rpSpend.partnerName || rpSpend.purchasedFrom || "";
    if (isPartnerProgramRpSpend(rpSpend)) {
      els.rpPurchasedFrom.dataset.partnerProgramAuto = "true";
    } else {
      delete els.rpPurchasedFrom.dataset.partnerProgramAuto;
    }
  }
  if (els.rpOriginatingCardId) {
    els.rpOriginatingCardId.value = rpSpend.originatingCardId || "";
  }
  if (els.rpPartnerTransferRatio) {
    els.rpPartnerTransferRatio.value = rpSpend.partnerTransferRatio || "";
  }
  const sourceCardId = getRpSpendRedeemedSourceCardId(rpSpend);
  const sourceCard = getCardById(sourceCardId);
  if (sourceCard && !isUnredeemedPointsRecord(rpSpend)) {
    const pointAllocation = getRpSpendCardAllocation(rpSpend, sourceCard);
    setRpPointAllocationValues({
      cardId: sourceCardId,
      nonEarnedPointSourceId: pointAllocation.nonEarnedPointSourceId,
      nonEarnedPoints: pointAllocation.nonEarnedPoints,
      welcomePoints: pointAllocation.welcomePoints,
      milestonePoints: pointAllocation.milestonePoints,
      otherPoints: pointAllocation.otherPoints,
      earnedPoints: pointAllocation.earnedPoints,
    });
  } else {
    updateRpPointAllocationPanel({ resetValues: true });
  }
  if (els.rpProductName) els.rpProductName.value = rpSpend.productName || "";
  if (els.rpProductValue) els.rpProductValue.value = rpSpend.productValue || "";
  // If this specific row doesn't have pointsReceived set, try to find the
  // purchase-level value from any row sharing the same purchaseId so editing
  // any row for the product will pre-fill the original Neucoins value.
  if (els.rpPointsReceived) {
    const thisPurchaseId = rpSpend.purchaseId || rpSpend.id;
    const rep = state.rpSpends.find((row) => (row.purchaseId || row.id) === thisPurchaseId && toNumber(row.pointsReceived) > 0);
    els.rpPointsReceived.value = (rpSpend.pointsReceived || (rep && rep.pointsReceived)) || "";
  }
  updateRpPointsReceivedFieldState();
  if (isPartnerProgramRpSpend(rpSpend)) {
    populatePartnerProgramReceivedPoints();
  }
  if (els.saveRpSpendBtn) els.saveRpSpendBtn.textContent = "Add RP Spend";
  
  // Show info message for partner programs about row-level values and the
  // consolidated partner widget.
  if (isPartnerProgramRpSpend(rpSpend) && (rpSpend.partnerName || rpSpend.purchasedFrom)) {
    showToast("Note: Redeemed value is stored per redemption; the partner widget consolidates it.");
  }
  
  updateRpPaidValue();
  updatePartnerTransferDetailsButton();
  refreshAllFieldStates();
}

function openPurchasedPointsModal(entry = null) {
  if (!els.purchasedPointsModal) return;
  const cards = (state.cards || []).filter((card) => card.active !== false);
  if (els.purchasedPointsCard) {
    els.purchasedPointsCard.innerHTML = '<option value="">Select a card</option>'
      + cards.map((card) => `<option value="${escapeAttribute(card.id)}">${escapeHtml(formatCardName(card))}</option>`).join("");
  }
  els.purchasedPointsModal.dataset.editingId = entry?.id || "";
  if (els.purchasedPointsCard) els.purchasedPointsCard.value = entry?.cardId || "";
  if (els.purchasedPointsCount) els.purchasedPointsCount.value = entry ? toNumber(entry.boughtPoints || entry.points) : "";
  if (els.purchasedPointsAmount) els.purchasedPointsAmount.value = entry ? toNumber(entry.boughtAmountPaid || entry.cardPaid) : "";
  els.purchasedPointsModal.style.display = "flex";
  requestAnimationFrame(() => els.purchasedPointsCard?.focus());
}

function closePurchasedPointsModal() {
  if (els.purchasedPointsModal) els.purchasedPointsModal.style.display = "none";
}

async function savePurchasedPointsFromModal() {
  const cardId = els.purchasedPointsCard?.value || "";
  const points = toNumber(els.purchasedPointsCount?.value);
  const amountPaid = toNumber(els.purchasedPointsAmount?.value);
  if (!cardId) return showToast("Select a card first.");
  if (points <= 0) return showToast("Enter the points bought.");
  if (amountPaid <= 0) return showToast("Enter the amount paid.");
  const editingId = els.purchasedPointsModal?.dataset.editingId || "";
  const existing = editingId ? state.rpSpends.find((item) => item.id === editingId) : null;
  const savedEntry = normalizeRpSpend({
    id: editingId || createId(), purchaseId: existing?.purchaseId || createId(), cardId,
    points, boughtPoints: points, boughtAmountPaid: amountPaid,
    pointSource: "bought", redeemedPoints: 0,
    productName: "Bought Points", purchasedFrom: "Card points purchase",
    cardPaid: amountPaid, createdAt: existing?.createdAt || new Date().toISOString(),
  });
  if (existing) state.rpSpends = state.rpSpends.map((item) => item.id === editingId ? savedEntry : item);
  else state.rpSpends.push(savedEntry);
  await saveState();
  closePurchasedPointsModal();
  render();
  showToast(existing ? "Purchased points updated." : "Purchased points saved.");
}

function renderRpSpends() {
  if (!els.rpSpendsTable) return;

  updateRpPaidValue();
  if (els.rpSpendUnredeemedOnly) {
    els.rpSpendUnredeemedOnly.value = state.rpSpendUnredeemedOnly ? "unredeemed" : "all";
  }
  els.rpSpendsTable.innerHTML = "";

  const searchQuery = state.rpSpendSearch?.trim().toLowerCase() || "";
  const showUnredeemedOnly = Boolean(state.rpSpendUnredeemedOnly);
  const visibleRpSpends = state.rpSpends.filter(shouldDisplayRpSpendInRewardPoints);

  if (!visibleRpSpends.length) {
    els.rpSpendsTable.appendChild(
      createEmptyState("No RP spends logged", "Add reward-point purchases with card, voucher, and points value details.")
    );
    return;
  }

  // Group spends by purchaseId
  const groups = {};
  visibleRpSpends.forEach(spend => {
    // Statement imports and manually initialized balances are both
    // authoritative unredeemed sources. Present them as one card-level
    // balance in RP Spends instead of showing a separate statement row.
    const pid = isUnredeemedPointsRecord(spend) || spend.pointSource === "bought"
      ? `unredeemed-card:${getRpSpendRedeemedSourceCardId(spend) || spend.cardId || spend.id}`
      : spend.purchaseId || spend.id;
    if (!groups[pid]) {
      groups[pid] = {
        purchaseId: pid,
        items: [],
        latestDate: spend.createdAt,
        productName: isUnredeemedPointsRecord(spend) ? "Unredeemed" : spend.productName,
        purchasedFrom: isUnredeemedPointsRecord(spend) ? "Unredeemed" : spend.purchasedFrom,
        productValue: spend.productValue,
        pointsReceived: spend.pointsReceived,
        isConsolidatedUnredeemed: isUnredeemedPointsRecord(spend),
      };
    }
    groups[pid].items.push(spend);
    groups[pid].isConsolidatedUnredeemed = groups[pid].isConsolidatedUnredeemed
      || isUnredeemedPointsRecord(spend);
    if (new Date(spend.createdAt) > new Date(groups[pid].latestDate)) {
      groups[pid].latestDate = spend.createdAt;
    }
  });

  const isUnredeemedGroup = (group) => Boolean(
    group.isConsolidatedUnredeemed
    || String(group.productName || "").trim().toLowerCase() === "unredeemed"
    || String(group.purchasedFrom || "").trim().toLowerCase() === "unredeemed"
    || group.items?.some(isUnredeemedPointsRecord)
  );
  const sortedGroups = Object.values(groups).sort((a, b) => {
    const unredeemedOrder = Number(isUnredeemedGroup(a)) - Number(isUnredeemedGroup(b));
    return unredeemedOrder || new Date(b.latestDate) - new Date(a.latestDate);
  });
  const filteredGroups = sortedGroups.filter((group) => {
    // The filter should show the saved Unredeemed Points record even after
    // its balance reaches zero. A zero balance is still useful history and
    // must not make the card disappear from this view.
    if (showUnredeemedOnly && !group.items.some((item) => isUnredeemedPointsRecord(item))) {
      return false;
    }

    if (!searchQuery) return true;

    const groupCardNames = group.items
      .map((item) => formatRpSourceName(item.cardId))
      .join(" ");

    const groupSearchText = [
      group.productName,
      group.purchasedFrom,
      groupCardNames,
      group.items.map((item) => item.partnerName || item.purchasedFrom).join(" "),
      group.items.map((item) => item.productName).join(" "),
      group.items.map((item) => item.points).join(" "),
      group.items.map((item) => item.redeemedPoints).join(" "),
      group.items.map((item) => item.pointsValue).join(" "),
      group.items.map((item) => item.cardPaid).join(" "),
      group.items.map((item) => item.voucherPaid).join(" "),
      group.items.map((item) => getRpSpendPaidValue(item)).join(" "),
      group.items.map((item) => item.productValue).join(" "),
      group.items.map((item) => item.pointsReceived).join(" "),
    ]
      .join(" ")
      .toLowerCase();

    let matchesSearch = groupSearchText.includes(searchQuery);

    if (!matchesSearch) {
      const numericQuery = searchQuery.replace(/[^0-9.\-]/g, "");
      if (numericQuery) {
        matchesSearch = group.items.some((item) => {
          const numericFields = [
            toNumber(item.points),
            toNumber(item.redeemedPoints),
            toNumber(item.pointsValue),
            toNumber(item.redemptionCharges),
            toNumber(item.cardPaid),
            toNumber(item.voucherPaid),
            toNumber(item.productValue),
            toNumber(item.pointsReceived),
            toNumber(getRpSpendPaidValue(item)),
          ].map((value) => String(value));
          return numericFields.some((value) => value.includes(numericQuery));
        });
      }
    }

    return matchesSearch;
  });

  const totalGroups = filteredGroups.length;
  if (!totalGroups) {
    els.rpSpendsTable.appendChild(
      createEmptyState(
        searchQuery ? "No matching RP spends" : showUnredeemedOnly ? "No unredeemed RP spends" : "No RP spends logged",
        searchQuery
          ? "Try a different product, brand, card, points, or value."
          : showUnredeemedOnly
            ? "Turn off the filter to see all RP spends."
            : "Add reward-point purchases with card, voucher, and points value details."
      )
    );
    return;
  }

  if (totalGroups) {
    const head = document.createElement("div");
    head.className = "table-head";
    head.innerHTML = `
      <span>Product / Service Details</span>
      <span>Card / Platform</span>
      <span>Earned Points</span>
      <span>Points Value</span>
      <span>Paid Value</span>
      <span>Points Used</span>
      <span></span>
    `;
    els.rpSpendsTable.appendChild(head);
  }

  const shouldShowAll = Boolean(searchQuery);
  const visibleCount = shouldShowAll ? totalGroups : (rpSpendsAllExpanded ? totalGroups : INITIAL_VISIBLE_CARDS);
  const groupsToRender = filteredGroups.slice(0, visibleCount);

  groupsToRender.forEach((group) => {
    const row = document.createElement("article");
    row.className = "card-row rp-spend-row";
    
    const totalPaidValue = group.items.reduce((sum, item) => sum + getRpSpendPaidValue(item), 0);
    const totalPointsUsed = group.items.reduce((sum, item) => {
      if (isUnredeemedPointsRecord(item)) return sum;
      return sum + getRpSpendRedemptionAmount(item);
    }, 0);
    const totalPointsValue = group.items.reduce((sum, item) => sum + toNumber(item.pointsValue), 0);
    const totalBoughtAmount = group.items.reduce((sum, item) => sum + (item.pointSource === "bought" ? toNumber(item.boughtAmountPaid || item.cardPaid) : 0), 0);
    // Partner-program earned points are derived from the transferred points
    // and ratio when the optional received-points field is blank. Keep the
    // received value product-level so multiple payment rows do not multiply it.
    const totalEarned = group.items.some(isPartnerProgramRpSpend)
      ? getPartnerProgramPurchaseEarnedPoints(group.items)
      : toNumber(group.pointsReceived);
    const getContributingCardLabel = (item) => {
      const card = getCardById(item.originatingCardId || item.sourceCardId || "");
      return card ? [card.issuer, card.name].filter(Boolean).join(" ").trim() : "NA";
    };
    const displayItems = group.isConsolidatedUnredeemed
      ? [group.items.find((item) => !isUnredeemedPointsRecord(item) && item.pointSource !== "bought") || group.items[0]]
      : group.items;

    row.innerHTML = `
      <div class="card-name">
        <strong style="min-width:0;">${escapeHtml(group.productName || "Untitled product")}</strong>
        <span class="card-meta" style="display: block; margin-bottom: 8px;">
          ${escapeHtml(group.purchasedFrom || "N/A")}
        </span>
      </div>
      <div class="money-cell">
        <span class="cell-label">Card / Platform</span>
        <div class="benefit-breakdown" style="margin-top: 4px;">
          ${displayItems.map((item) => {
            const sourceCard = getRpSpendDisplayCard(item);
            const sourceAllocation = isUnredeemedPointsRecord(item) && sourceCard
              ? getCardPointAllocation(sourceCard)
              : null;
            const boughtPoints = item.cardId && !isPartnerProgramRpSpend(item)
              ? state.rpSpends
                .filter((source) => source.pointSource === "bought" && source.cardId === item.cardId)
                .reduce((sum, source) => sum + toNumber(source.boughtPoints || source.points), 0)
              : 0;
            const displayPointsWithBought = group.isConsolidatedUnredeemed
              ? group.items.reduce((sum, source) => sum + getRpSpendDisplayPoints(source), 0)
              : getRpSpendDisplayPoints(item);
            const displayPoints = Math.max(
              0,
              displayPointsWithBought - (isUnredeemedPointsRecord(item) ? boughtPoints : 0)
            );
            const combinedPoints = displayPoints + boughtPoints;
            const isPrimaryUnredeemedSource = Boolean(sourceAllocation
              && getUnredeemedPointsSourceRecord(sourceCard.id)?.id === item.id);
            const includedBenefits = isPrimaryUnredeemedSource
              ? getRpUnredeemedBenefitLabels(sourceCard)
              : [];
            const statementDeleteActions = group.isConsolidatedUnredeemed && sourceCard
              ? getStatementContributionsForCard(sourceCard.id).map((entry) => `
                <button class="icon-button subtle" type="button" data-rp-spend-action="delete-statement-import" data-statement-import-id="${escapeAttribute(entry.statementImportId)}" title="Delete points added by this statement"><svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg></button>
              `).join("")
              : "";

            return `
            <div class="benefit-line">
              <span class="benefit-line-name rp-spend-source-name">
                <span class="rp-spend-source-name-text">${escapeHtml(formatRpSourceName(item.cardId))}</span>
                ${boughtPoints > 0 ? `<small class="rp-welcome-balance-label">+ Bought Points</small>` : ""}
                ${includedBenefits.length ? `<small class="rp-welcome-balance-label">+ ${includedBenefits.map(escapeHtml).join(", ")}</small>` : ''}
              </span>
              <span class="benefit-line-meta">
                ${displayPoints > 0 ? `${formatPoints(displayPoints)}` : ''}
                ${boughtPoints > 0 ? ` + ${formatPoints(boughtPoints)} bought = ${formatPoints(combinedPoints)} total` : ''}
                ${toNumber(item.cardPaid) > 0 ? ` Card: ${formatMoney(item.cardPaid)}` : ''}
                ${toNumber(item.voucherPaid) > 0 ? `Voucher: ${formatMoney(item.voucherPaid)}` : ''}
              </span>
              ${isPartnerProgramRpSpend(item) ? `<span class="card-meta" style="display:block; margin-top:4px;">Card: ${escapeHtml(getContributingCardLabel(item))}</span>` : ""}
              <div class="row-actions inline-actions">
                ${statementDeleteActions}
                ${(group.isConsolidatedUnredeemed
                  ? [...group.items.filter((source) => source.pointSource !== "bought"), group.items.find((source) => source.pointSource === "bought")].filter(Boolean)
                  : [item]).map((source) => `
                  <button class="icon-button subtle" type="button" data-rp-spend-action="edit" data-id="${escapeAttribute(source.id)}" title="Edit unredeemed source"><svg viewBox="0 0 24 24" width="14"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg></button>
                  <button class="icon-button subtle" type="button" data-rp-spend-action="delete" data-id="${escapeAttribute(source.id)}" title="Delete unredeemed source"><svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg></button>
                `).join("")}
              </div>
            </div>
          `;
          }).join('')}
        </div>
      </div>
      <div class="money-cell">
        <span class="cell-label">Earned Points</span>
        <strong style="color:#10b981">+${formatPoints(totalEarned)}</strong>
      </div>
      <div class="money-cell">
        <span class="cell-label">Points Value</span>
        <strong>${formatMoney(totalPointsValue)}</strong>
      </div>
      <div class="money-cell">
        <span class="cell-label">Consolidated Paid</span>
        <strong>${formatMoney(totalPaidValue)}</strong>
        ${totalBoughtAmount > 0 ? `<span class="card-meta">Paid for points: ${formatMoney(totalBoughtAmount)}</span>` : ""}
        <span class="card-meta">Value: ${formatMoney(group.productValue)}</span>
      </div>
       <div class="money-cell">
         <span class="cell-label">Points Used</span>
         <strong>${formatPoints(totalPointsUsed)}</strong>
      </div>
      <div class="money-cell rp-spend-actions-cell">
        <span class="cell-label">Actions</span>
        <div class="row-actions" style="justify-content:flex-end;">
          ${group.isConsolidatedUnredeemed ? "" : `
            <button class="icon-button subtle" type="button" data-rp-spend-action="add-to-group" data-purchase-id="${escapeAttribute(group.purchaseId)}" title="Add payment to this product"><svg viewBox="0 0 24 24" width="14"><path d="M12 5v14M5 12h14" /></svg></button>
            <button class="icon-button subtle" type="button" data-rp-spend-action="delete-group" data-purchase-id="${escapeAttribute(group.purchaseId)}" title="Delete entire product"><svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg></button>
          `}
        </div>
      </div>
    `;
    els.rpSpendsTable.appendChild(row);
  });

  if (!shouldShowAll && !rpSpendsAllExpanded && totalGroups > visibleCount) {
    renderLoadMoreIn(els.rpSpendsTable, totalGroups - visibleCount, () => {
      rpSpendsAllExpanded = true;
      renderRpSpends();
    });
  } else {
    removeLoadMoreIn(els.rpSpendsTable);
  }

}

  function updateLoungeCalculatedValue() {
  if (!els.loungeCalculatedValue) return;

  const members = toNumber(els.loungeMembers?.value) || 1;
  const perPerson = toNumber(els.loungeVisitValue?.value);

  const domesticCount = state.loungeVisits.filter(v => v.loungeType === "Domestic").length;
  const intlCount = state.loungeVisits.filter(v => v.loungeType === "International").length;

  const currentFormTotal = members * perPerson;
  const existingLoungeTotalValue = getLoungeVisitTotal();
  const combinedTotal = currentFormTotal + existingLoungeTotalValue;

  els.loungeCalculatedValue.textContent =
    `Domestic: ${domesticCount}   |   International: ${intlCount}   |   Total Benefits: ${formatMoney(combinedTotal)}`;
}


async function saveLoungeVisitFromForm(event) {

  event.preventDefault();

  const members =
    toNumber(els.loungeMembers?.value) || 1;

  const perPerson =
    toNumber(els.loungeVisitValue?.value);

  const total = members * perPerson;
  const editingId = els.editingLoungeVisitId?.value || "";
  const existingVisit = state.loungeVisits.find((item) => item.id === editingId);

  const loungeType = els.loungeTypeSelect?.value || "Domestic";
  const accessMethod = normalizeLoungeAccessMethod(els.loungeAccessMethod?.value || "");

  if (!els.loungeCardSelect?.value) {
    showToast("Select a card first.");
    return;
  }

  if (!accessMethod) {
    showToast("Select an access method.");
    return;
  }

  const visit = {
    id: els.editingLoungeVisitId?.value || createId(),

    cardId: els.loungeCardSelect?.value || "",

    loungeType: loungeType,

    accessMethod,

    airport:
      document.getElementById("loungeAirport")?.value.trim() || "",

    notes: existingVisit?.notes || "",

    members,

    perPerson,

    total,
    createdAt: state.loungeVisits.find(v => v.id === (els.editingLoungeVisitId?.value))?.createdAt || new Date().toISOString(),
    date:
  els.loungeVisitDate?.value
    ? `${els.loungeVisitDate.value}T00:00:00`
    : new Date().toISOString(),
  };

  const existingIndex = state.loungeVisits.findIndex(
    (item) => item.id === visit.id
  );

  if (existingIndex >= 0) {
    state.loungeVisits[existingIndex] = visit;
  } else {
    state.loungeVisits.push(visit);
  }
  
  console.log("Lounge visits after save:", state.loungeVisits);
  
syncLoungeBenefitsFromVisits();
await saveState();
render();
resetLoungeVisitForm();
showToast("Benefit saved");
}

function getLoungeBenefitLabel(visit) {
  const labels = {
    Domestic: "Domestic Lounge",
    International: "International Lounge",
    Domestic_Golf: "Domestic Golf",
    International_Golf: "International Golf",
    Domestic_Restaurant: "Domestic Restaurant",
    International_Restaurant: "International Restaurant",
    Domestic_Spa: "Domestic Spa",
    International_Spa: "International Spa",
    Meet_Greet: "Meet & Greet",
    Airport_Transfer: "Airport Transfer",
  };

  const type = String(visit?.loungeType || "Benefit");
  return labels[type] || type.replace(/_/g, " ");
}

function openLoungeBenefitNotesModal(visit) {
  if (!els.loungeBenefitNotesModal) return;

  if (els.loungeBenefitNotesId) els.loungeBenefitNotesId.value = visit.id;
  if (els.loungeBenefitNotesInput) els.loungeBenefitNotesInput.value = visit.notes || "";
  if (els.loungeBenefitNotesTitle) {
    els.loungeBenefitNotesTitle.textContent = `${getLoungeBenefitLabel(visit)} Notes`;
  }
  if (els.loungeBenefitNotesSubtitle) {
    const card = getCardById(visit.cardId);
    const accessMethod = visit.accessMethod || "Access method not set";
    els.loungeBenefitNotesSubtitle.textContent = `${formatCardName(card)} | ${accessMethod}`;
  }

  els.loungeBenefitNotesModal.style.display = "flex";
  window.setTimeout(() => els.loungeBenefitNotesInput?.focus(), 0);
}

function closeLoungeBenefitNotesModal() {
  if (els.loungeBenefitNotesModal) els.loungeBenefitNotesModal.style.display = "none";
}

async function saveLoungeBenefitNotes(event) {
  event.preventDefault();

  const id = els.loungeBenefitNotesId?.value || "";
  const visit = state.loungeVisits.find((item) => item.id === id);
  if (!visit) {
    closeLoungeBenefitNotesModal();
    return;
  }

  visit.notes = els.loungeBenefitNotesInput?.value.trim() || "";
  await saveState();
  closeLoungeBenefitNotesModal();
  render();
  showToast("Benefit notes saved.");
}

function handleLoungeAction(event) {
  const button = event.target.closest("[data-lounge-action]");
  if (!button) return;

  const visit = state.loungeVisits.find((item) => item.id === button.dataset.id);
  if (!visit) return;

  if (button.dataset.loungeAction === "edit") {
    populateLoungeVisitForm(visit);
    scrollToPageTop();
    return;
  }

  if (button.dataset.loungeAction === "notes") {
    openLoungeBenefitNotesModal(visit);
    return;
  }

  if (button.dataset.loungeAction === "delete") {
    state.loungeVisits = state.loungeVisits.filter((item) => item.id !== visit.id);
    syncLoungeBenefitsFromVisits();
    saveState();
    render();
    showToast("Benefit Removed.");
  }
}

function populateLoungeVisitForm(visit) {
  document.body.classList.add("lounge-entry-open");
  if (els.editingLoungeVisitId) els.editingLoungeVisitId.value = visit.id;
  if (els.loungeCardSelect) els.loungeCardSelect.value = visit.cardId;
  if (els.loungeTypeSelect) els.loungeTypeSelect.value = visit.loungeType || "";
  if (els.loungeAccessMethod) els.loungeAccessMethod.value = visit.accessMethod || "";
  if (els.loungeMembers) els.loungeMembers.value = visit.members || "";
  if (els.loungeAirport) els.loungeAirport.value = visit.airport || "";
  if (els.loungeVisitDate) els.loungeVisitDate.value = visit.date ? visit.date.split('T')[0] : "";
  if (els.loungeVisitValue) {
    els.loungeVisitValue.value = visit.perPerson || "";
  }
  if (els.saveLoungeVisitBtn) els.saveLoungeVisitBtn.textContent = "Update Visit";
  updateLoungeCalculatedValue();
}

function resetLoungeVisitForm() {
  if (els.editingLoungeVisitId) els.editingLoungeVisitId.value = "";
  if (els.loungeMembers) els.loungeMembers.value = "";
  if (els.loungeVisitValue) els.loungeVisitValue.value = "";
  if (els.loungeAirport) els.loungeAirport.value = "";
  if (els.loungeVisitDate) els.loungeVisitDate.value = "";
  if (els.loungeTypeSelect) {
    els.loungeTypeSelect.value = "";
    els.loungeTypeSelect.selectedIndex = 0;
  }
  if (els.loungeAccessMethod) {
    els.loungeAccessMethod.value = "";
    els.loungeAccessMethod.selectedIndex = 0;
  }
  if (els.loungeCardSelect) {
    els.loungeCardSelect.selectedIndex = 0;
  }
  if (els.saveLoungeVisitBtn) els.saveLoungeVisitBtn.textContent = "Add Visit";
  updateLoungeCalculatedValue();
}

async function saveLoungeBenefitFromForm(event) {
  event.preventDefault();
  
  const cardId = els.loungeCardSelect?.value;
  const type = els.loungeBenefitType?.value || "Lounge Access";
  const label = els.loungeBenefitLabel?.value.trim() || "Lounge Benefit";
  const amount = toNumber(els.loungeBenefitValue?.value);

  if (!cardId) {
    showToast("Select a card first.");
    return;
  }
  if (amount <= 0) {
    showToast("Enter a valid benefit value.");
    return;
  }

  const card = state.cards.find(c => c.id === cardId);
  if (!card) return;

  // Create a manual lounge benefit entry
  const benefit = {
    id: `manual-lounge-${createId()}`,
    type: type,
    valueType: "cash",
    label: label,
    amount: amount
  };

  if (!card.benefits) card.benefits = [];
  card.benefits.push(benefit);

  await saveState();
  render();
  resetLoungeBenefitForm();
  showToast("Lounge benefit added to card.");
}

function resetLoungeBenefitForm() {
  if (els.loungeBenefitLabel) els.loungeBenefitLabel.value = "";
  if (els.loungeBenefitValue) els.loungeBenefitValue.value = "";
  if (els.loungeBenefitType) els.loungeBenefitType.selectedIndex = 0;
}

function syncLoungeBenefitsFromVisits() {
  // Group lounge visit totals by cardId and by benefit category
  const totalsByCard = {};
  state.loungeVisits.forEach((visit) => {
    if (!visit.cardId) return;

    // Determine category key and readable type/label
    const lt = (visit.loungeType || "").toString();
    let key = "airport-lounge";
    let typeLabel = "Airport Lounge";

    if (lt.includes("Golf")) {
      key = "golf";
      typeLabel = "Golf";
    } else if (lt.includes("Restaurant")) {
      key = "restaurant";
      typeLabel = "Airport Restaurant";
    } else if (lt.includes("Spa")) {
      key = "spa";
      typeLabel = "Spa";
    } else if (/meet\s*&\s*greet/i.test(lt) || lt.toLowerCase().includes("meet")) {
      key = "meet-greet";
      typeLabel = "Meet & Greet";
    } else if (lt.toLowerCase().includes("transfer")) {
      key = "airport-transfer";
      typeLabel = "Airport Transfer";
    } else if (lt === "International") {
      key = "airport-lounge";
      typeLabel = "International Lounge";
    }

    totalsByCard[visit.cardId] = totalsByCard[visit.cardId] || {};
    totalsByCard[visit.cardId][key] = (totalsByCard[visit.cardId][key] || 0) + toNumber(visit.total);
    // store label for key so we can reuse it later (first occurrence wins)
    totalsByCard[visit.cardId][`__label__${key}`] = totalsByCard[visit.cardId][`__label__${key}`] || typeLabel;
  });

  state.cards = state.cards.map((card) => {
    let benefits = (card.benefits || []).filter((b) => !String(b.id || "").startsWith("lounge-auto-"));
    const totals = totalsByCard[card.id] || {};

    Object.keys(totals).forEach((k) => {
      if (k.startsWith("__label__")) return;
      const amount = totals[k] || 0;
      if (amount > 0) {
        const label = totals[`__label__${k}`] || "Lounge Visits";
        benefits.push({
          id: `lounge-auto-${card.id}-${k}`,
          type: label,
          valueType: "cash",
          label: `${label} (Auto)`,
          amount: amount,
        });
      }
    });

    return { ...card, benefits };
  });
}

function updateLoungeCardFilter() {
  if (!els.loungeCardFilter) return;
  const currentSelection = els.loungeCardFilter.value;
  
  els.loungeCardFilter.innerHTML = '<option value="all">All Cards</option>';
  
  const cardNames = [...new Set(state.cards.map(card => formatCardName(card)))].sort();
  
  cardNames.forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    els.loungeCardFilter.appendChild(option);
  });
  
  if ([...els.loungeCardFilter.options].some(opt => opt.value === currentSelection)) {
    els.loungeCardFilter.value = currentSelection;
  }
}

function renderLoungeVisits() {
  if (!els.loungeTable) return;

  const loungeRenderVisits = state.loungeVisits.filter(isLoungeBenefitVisit);
  const loungeRenderValue = document.getElementById("loungeRenderValue");
  const loungeRenderUsage = document.getElementById("loungeRenderUsage");
  const loungeRenderInternational = document.getElementById("loungeRenderInternational");
  const loungeRenderDomestic = document.getElementById("loungeRenderDomestic");
  if (loungeRenderValue) loungeRenderValue.textContent = formatMoney(getLoungeVisitTotal());
  if (loungeRenderUsage) loungeRenderUsage.textContent = `${loungeRenderVisits.length} ${loungeRenderVisits.length === 1 ? "visit" : "visits"}`;
  if (loungeRenderInternational) {
    const count = loungeRenderVisits.filter((visit) => visit.loungeType === "International").length;
    loungeRenderInternational.textContent = `${count} ${count === 1 ? "visit" : "visits"}`;
  }
  if (loungeRenderDomestic) {
    const count = loungeRenderVisits.filter((visit) => visit.loungeType === "Domestic").length;
    loungeRenderDomestic.textContent = `${count} ${count === 1 ? "visit" : "visits"}`;
  }

  els.loungeTable.innerHTML = "";
  updateLoungeCalculatedValue();
  renderLoungeChart();

  if (state.loungeVisits.length > 0) {
    const head = document.createElement("div");

    head.className = "table-head";

    head.innerHTML = `
      <span>Visit Details</span>
      <span>Members</span>
      <span>Total Value</span>
      <span>Airport / Golf Course</span>
      <span>Date</span>
      <span>Notes</span>
      <span></span>
    `;

    els.loungeTable.appendChild(head);
  }

  if (!state.loungeVisits.length) {
    els.loungeTable.appendChild(
      createEmptyState(
        "No lounge visits logged",
        "Add lounge visits to sync benefits into your portfolio."
      )
    );

    return;
  }

  const filterValue = els.loungeCardFilter?.value || "all";
  const typeFilterValue = els.loungeTypeFilter?.value || "all";
  const sortBy = els.loungeSortBy?.value || "date";

  const visibleVisits = state.loungeVisits
    .slice()
    .filter((visit) => filterValue === "all" || formatCardName(getCardById(visit.cardId)) === filterValue)
    .filter((visit) => typeFilterValue === "all" || visit.loungeType === typeFilterValue)
    .sort((a, b) => {
      if (sortBy === "card") {
        return formatCardName(getCardById(a.cardId)).localeCompare(formatCardName(getCardById(b.cardId)), "en-IN", { sensitivity: "base" });
      }
      if (sortBy === "benefit") {
        return getLoungeVisitBenefitLabel(a).localeCompare(getLoungeVisitBenefitLabel(b), "en-IN", { sensitivity: "base" });
      }
      return new Date(b.date || 0) - new Date(a.date || 0);
    });

  if (!visibleVisits.length) {
    els.loungeTable.appendChild(
      createEmptyState(
        "No visits match these filters",
        "Change the card or type filter to see more visits."
      )
    );
    return;
  }

  const totalVisits = visibleVisits.length;
  const visibleCountLounge = loungeAllExpanded ? totalVisits : INITIAL_VISIBLE_CARDS;
  const visitsToRender = visibleVisits.slice(0, visibleCountLounge);

  visitsToRender.forEach((visit) => {

      const row = document.createElement("article");

      row.className = "card-row";

      const notesActionLabel = visit.notes ? "Edit benefit notes" : "Add benefit notes";
      const notesButtonClass = visit.notes ? "icon-button subtle has-note" : "icon-button subtle";

      row.innerHTML = `

        <div class="card-name">

          <strong>
            ${escapeHtml(formatCardName(getCardById(visit.cardId)))}
          </strong>

          <span class="card-meta">
            ${escapeHtml(visit.accessMethod || "Access method not set")}
            |
            ${escapeHtml(visit.loungeType)}
            |
            ${escapeHtml(getLoungeVisitBenefitLabel(visit))}
          </span>
        </div>

        <div class="money-cell">
          <span class="cell-label">Members</span>

          <strong>
            ${escapeHtml(String(visit.members))}
          </strong>
        </div>

        <div class="money-cell">
          <span class="cell-label">Total</span>

          <strong>
            ${escapeHtml(formatMoney(visit.total || (visit.members * visit.perPerson)))}
          </strong>
        </div>

        <div class="money-cell">
          <span class="cell-label">Airport</span>

          <strong>
            ${escapeHtml(visit.airport || "N/A")}
          </strong>
        </div>

        <div class="money-cell">
          <span class="cell-label">Date</span>

          <strong>
            ${escapeHtml(formatLoungeUsageDate(visit.date))}
          </strong>
        </div>

        <div class="money-cell lounge-notes-cell">
          <span class="cell-label">Notes</span>
          <span class="lounge-notes-text${visit.notes ? " has-notes" : ""}">
            ${escapeHtml(visit.notes || "No notes")}
          </span>
        </div>

        <div class="row-actions">

          <button
            class="icon-button subtle"
            type="button"
            data-lounge-action="edit"
            data-id="${escapeAttribute(visit.id)}"
            title="Edit lounge visit"
            aria-label="Edit lounge visit"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </button>

          <button
            class="${notesButtonClass}"
            type="button"
            data-lounge-action="notes"
            data-id="${escapeAttribute(visit.id)}"
            title="${notesActionLabel}"
            aria-label="${notesActionLabel}"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 4h14v16H5zM8 8h8M8 12h8M8 16h5" />
            </svg>
          </button>

          <button
            class="icon-button subtle"
            type="button"
            data-lounge-action="delete"
            data-id="${escapeAttribute(visit.id)}"
            title="Delete lounge visit"
            aria-label="Delete lounge visit"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" />
            </svg>
          </button>

        </div>
      `;

      els.loungeTable.appendChild(row);
    });

  if (!loungeAllExpanded && totalVisits > visibleCountLounge) {
    renderLoadMoreIn(els.loungeTable, totalVisits - visibleCountLounge, () => {
      loungeAllExpanded = true;
      renderLoungeVisits();
    });
  } else {
    removeLoadMoreIn(els.loungeTable);
  }
}

function renderLoungeChart() {
  const canvas = document.getElementById("loungeChartCanvas");
  if (!canvas) return;
  // Chart.js is a deferred, non-critical dependency. Keep the rest of the
  // lounge widget usable if the CDN is still loading or temporarily unavailable.
  if (typeof window.Chart === "undefined") {
    if (state.currentView === "lounge") {
      ensureChartJsLoaded().catch((error) => console.warn(error.message));
    }
    return;
  }

  // Calculate lounge visit totals by card
  const totalsByCard = {};
  const cardIds = new Set();

  state.loungeVisits.forEach((visit) => {
    if (!visit.cardId) return;
    cardIds.add(visit.cardId);
    totalsByCard[visit.cardId] = (totalsByCard[visit.cardId] || 0) + toNumber(visit.total);
  });

  // If no visits, show empty state
  if (Object.keys(totalsByCard).length === 0) {
    if (loungeChartInstance) {
      loungeChartInstance.destroy();
      loungeChartInstance = null;
    }
    return;
  }

  // Prepare chart data
  const labels = Array.from(cardIds).map((cardId) => {
    const card = getCardById(cardId);
    return card ? card.name : "Unknown";
  });

  const data = Array.from(cardIds).map((cardId) => totalsByCard[cardId]);

  // Color palette for pie chart
  const colors = [
    "rgba(34, 197, 94, 0.8)",
    "rgba(59, 130, 246, 0.8)",
    "rgba(249, 115, 22, 0.8)",
    "rgba(239, 68, 68, 0.8)",
    "rgba(168, 85, 247, 0.8)",
    "rgba(236, 72, 153, 0.8)",
    "rgba(6, 182, 212, 0.8)",
    "rgba(202, 138, 4, 0.8)",
  ];

  const backgroundColors = labels.map((_, index) => colors[index % colors.length]);
  const borderColors = backgroundColors.map((color) => color.replace("0.8", "1"));

  const chartData = {
    labels: labels,
    datasets: [
      {
        data: data,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#cbd5e1",
          font: {
            size: 12,
            weight: "600",
          },
          padding: 12,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: "rgba(30, 41, 59, 0.95)",
        titleColor: "#f8fafc",
        bodyColor: "#cbd5e1",
        borderColor: "#475569",
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: function (context) {
            return `${context.label}: ${formatMoney(context.parsed)}`;
          },
        },
      },
    },
  };

  if (loungeChartInstance) {
    loungeChartInstance.data = chartData;
    loungeChartInstance.update();
  } else {
    loungeChartInstance = new Chart(canvas, {
      type: "doughnut",
      data: chartData,
      options: chartOptions,
    });
  }
}

function syncLoungeBenefitsFromVisits() {
  const visitsByCard = new Map();
  state.loungeVisits.forEach((visit) => {
    const cardVisits = visitsByCard.get(visit.cardId) || [];
    cardVisits.push(visit);
    visitsByCard.set(visit.cardId, cardVisits);
  });

  // Update each card's benefits based on lounge visits
  state.cards = state.cards.map((card) => {
    // Filter out existing auto-generated lounge benefits to avoid duplicates
    let benefits = (card.benefits || []).filter((benefit) => {
      return !(benefit.id && String(benefit.id).startsWith("lounge-"));
    });

    // Group visits by type for this card
    const cardVisits = visitsByCard.get(card.id) || [];
    
    if (cardVisits.length > 0) {
      const groupedBenefits = {};

      // Group visits by loungeType
      cardVisits.forEach((visit) => {
        const benefitType = visit.loungeType || "Domestic";
        if (!groupedBenefits[benefitType]) {
          groupedBenefits[benefitType] = 0;
        }
        groupedBenefits[benefitType] += toNumber(visit.total);
      });

      // Create benefit for each type
      Object.entries(groupedBenefits).forEach(([benefitType, amount]) => {
        let displayLabel = benefitType;
        let benefitTypeLabel = benefitType;

        // Convert stored values into readable labels
        switch (benefitType) {
          case "Domestic":
            displayLabel = "Domestic Lounge";
            benefitTypeLabel = "Airport Lounge";
            break;
          case "International":
            displayLabel = "International Lounge";
            benefitTypeLabel = "Airport Lounge";
            break;
          case "Domestic_Golf":
            displayLabel = "Domestic Golf";
            benefitTypeLabel = "Golf";
            break;
          case "International_Golf":
            displayLabel = "International Golf";
            benefitTypeLabel = "Golf";
            break;
          case "Domestic_Restaurant":
            displayLabel = "Domestic Restaurant";
            benefitTypeLabel = "Airport Restaurant";
            break;
          case "International_Restaurant":
            displayLabel = "International Restaurant";
            benefitTypeLabel = "Airport Restaurant";
            break;
        }

        benefits.push({
          id: `lounge-${card.id}-${benefitType}`,
          type: benefitTypeLabel,
          valueType: "cash",
          label: displayLabel,
          amount,
        });
      });
    }

    return {
      ...card,
      benefits,
    };
  });
}

function getIncomeLedgerTotals() {
  const totals = state.interestLedger.reduce((result, entry) => {
    if (entry.kind === "interest") result.interest += toNumber(entry.amount);
    if (entry.kind === "misc") result.misc += toNumber(entry.amount);
    if (entry.kind === "spend") result.spends += toNumber(entry.amount);
    return result;
  }, { interest: 0, misc: 0, spends: 0 });
  totals.net = totals.interest + totals.misc - totals.spends;
  totals.yearCount = new Set(
    state.interestLedger.filter((entry) => entry.kind === "interest" && entry.year).map((entry) => entry.year)
  ).size;
  return totals;
}

function renderIncomeBankOptions(preserveSelection = true) {
  const currentBank = preserveSelection ? els.incomeBankSelect?.value : "";
  const currentSpendBank = preserveSelection ? els.incomeSpendBank?.value : "";
  state.incomeBanks = normalizeIncomeBanks(state.incomeBanks, state.interestLedger);
  const options = state.incomeBanks
    .map((bank) => `<option value="${escapeAttribute(bank)}">${escapeHtml(bank)}</option>`)
    .join("");

  if (els.incomeBankSelect) {
    els.incomeBankSelect.innerHTML = `
      <option value="">Select bank</option>
      ${options}
      <option value="__new__">+ Add new bank</option>
    `;
    if ([...els.incomeBankSelect.options].some((option) => option.value === currentBank)) {
      els.incomeBankSelect.value = currentBank;
    }
  }

  if (els.incomeSpendBank) {
    els.incomeSpendBank.innerHTML = `<option value="">Select bank</option>${options}`;
    if ([...els.incomeSpendBank.options].some((option) => option.value === currentSpendBank)) {
      els.incomeSpendBank.value = currentSpendBank;
    }
  }
}

function updateIncomeEntryFields() {
  const kind = els.incomeEntryType?.value || "interest";
  document.querySelectorAll("#interestIncomeView .income-interest-field").forEach((field) => {
    field.hidden = kind !== "interest";
  });
  document.querySelectorAll("#interestIncomeView .income-misc-field").forEach((field) => {
    field.hidden = kind !== "misc";
  });
  document.querySelectorAll("#interestIncomeView .income-spend-field").forEach((field) => {
    field.hidden = kind !== "spend";
  });

  if (els.incomeNewBankField) {
    els.incomeNewBankField.hidden = kind !== "interest" || els.incomeBankSelect?.value !== "__new__";
  }
  if (els.incomeSpendBankField) {
    els.incomeSpendBankField.hidden = kind !== "spend" || els.incomeSpendScope?.value !== "bank";
  }
  if (els.incomeDescription) {
    els.incomeDescription.placeholder = kind === "spend"
      ? "What was this amount spent on?"
      : kind === "misc"
        ? "Optional details"
        : "Optional interest description";
  }
}

function resetIncomeEntryForm() {
  els.incomeEntryForm?.reset();
  if (els.incomeEditingId) els.incomeEditingId.value = "";
  if (els.incomeEditingBadge) els.incomeEditingBadge.hidden = true;
  if (els.incomeEntryType) els.incomeEntryType.value = "interest";
  if (els.incomeFrequency) els.incomeFrequency.value = "monthly";
  if (els.incomeYear) els.incomeYear.value = String(new Date().getFullYear());
  if (els.incomeQuarter) els.incomeQuarter.value = `Q${Math.floor(new Date().getMonth() / 3) + 1}`;
  if (els.incomeSpendScope) els.incomeSpendScope.value = "overall";
  if (els.saveIncomeEntryBtn) els.saveIncomeEntryBtn.textContent = "Add Entry";
  renderIncomeBankOptions(false);
  updateIncomeEntryFields();
  refreshAllFieldStates();
}

async function saveIncomeEntryFromForm(event) {
  event?.preventDefault();
  const kind = els.incomeEntryType?.value || "interest";
  const amount = toNumber(els.incomeAmount?.value);
  if (amount <= 0) {
    showToast("Enter an amount greater than zero.");
    els.incomeAmount?.focus();
    return;
  }

  let bankName = "";
  let source = "";
  let scope = "overall";
  let shouldAddBank = false;
  if (kind === "interest") {
    const selectedBank = els.incomeBankSelect?.value || "";
    if (selectedBank === "__new__") {
      bankName = String(els.incomeNewBankName?.value || "").trim().replace(/\s+/g, " ");
      if (!bankName) {
        showToast("Enter the new bank name.");
        els.incomeNewBankName?.focus();
        return;
      }
      if (state.incomeBanks.some((bank) => normalizeIncomeBankKey(bank) === normalizeIncomeBankKey(bankName))) {
        showToast(`${bankName} already exists. Select it from the bank dropdown.`);
        els.incomeNewBankName?.focus();
        return;
      }
      shouldAddBank = true;
    } else {
      bankName = selectedBank;
    }
    const year = Math.round(toNumber(els.incomeYear?.value));
    if (!bankName) {
      showToast("Select a bank or add a new one.");
      els.incomeBankSelect?.focus();
      return;
    }
    if (year < 2000 || year > 2100) {
      showToast("Enter a valid calendar year.");
      els.incomeYear?.focus();
      return;
    }
  } else if (kind === "misc") {
    source = String(els.incomeMiscSource?.value || "").trim();
    if (!source) {
      showToast("Enter the miscellaneous income source.");
      els.incomeMiscSource?.focus();
      return;
    }
  } else {
    scope = els.incomeSpendScope?.value === "bank" ? "bank" : "overall";
    bankName = scope === "bank" ? String(els.incomeSpendBank?.value || "") : "";
    if (scope === "bank" && !bankName) {
      showToast("Select the bank for this deduction.");
      els.incomeSpendBank?.focus();
      return;
    }
  }

  const editingId = els.incomeEditingId?.value || "";
  const previous = state.interestLedger.find((entry) => entry.id === editingId);
  const now = new Date().toISOString();
  const entry = normalizeIncomeLedgerEntry({
    id: editingId || createId(),
    kind,
    bankName,
    source,
    scope,
    frequency: kind === "interest" ? els.incomeFrequency?.value : "",
    year: kind === "interest" ? els.incomeYear?.value : 0,
    quarter: kind === "interest" ? els.incomeQuarter?.value : "",
    amount,
    description: els.incomeDescription?.value,
    notes: els.incomeNotes?.value,
    imported: previous?.imported || false,
    createdAt: previous?.createdAt || now,
    updatedAt: now,
  });
  if (!entry) {
    showToast("Could not save this entry. Check the entered values.");
    return;
  }

  if (shouldAddBank) state.incomeBanks.push(bankName);

  if (editingId) {
    state.interestLedger = state.interestLedger.map((item) => item.id === editingId ? entry : item);
  } else {
    state.interestLedger.push(entry);
  }
  state.incomeBanks = normalizeIncomeBanks(state.incomeBanks, state.interestLedger);
  await saveState();
  resetIncomeEntryForm();
  render();
  showToast(editingId ? "Income entry updated." : "Income entry added.");
}

function editIncomeLedgerEntry(entryId) {
  const entry = state.interestLedger.find((item) => item.id === entryId);
  if (!entry) return;
  renderIncomeBankOptions(false);
  if (els.incomeEditingId) els.incomeEditingId.value = entry.id;
  if (els.incomeEditingBadge) els.incomeEditingBadge.hidden = false;
  if (els.incomeEntryType) els.incomeEntryType.value = entry.kind;
  if (els.incomeFrequency) els.incomeFrequency.value = entry.frequency || "monthly";
  if (els.incomeYear) els.incomeYear.value = entry.year || new Date().getFullYear();
  if (els.incomeQuarter) els.incomeQuarter.value = entry.quarter || "Q1";
  if (els.incomeBankSelect && entry.kind === "interest") els.incomeBankSelect.value = entry.bankName;
  if (els.incomeMiscSource) els.incomeMiscSource.value = entry.source || "";
  if (els.incomeSpendScope) els.incomeSpendScope.value = entry.scope || "overall";
  if (els.incomeSpendBank) els.incomeSpendBank.value = entry.bankName || "";
  if (els.incomeAmount) els.incomeAmount.value = entry.amount;
  if (els.incomeDescription) els.incomeDescription.value = entry.description || "";
  if (els.incomeNotes) els.incomeNotes.value = entry.notes || "";
  if (els.saveIncomeEntryBtn) els.saveIncomeEntryBtn.textContent = "Save Changes";
  updateIncomeEntryFields();
  refreshAllFieldStates();
  els.incomeEntryForm?.scrollIntoView({ behavior: shouldReduceMotion() ? "auto" : "smooth", block: "start" });
  window.setTimeout(() => els.incomeAmount?.focus(), shouldReduceMotion() ? 0 : 320);
}

async function deleteIncomeLedgerEntry(entryId) {
  const entry = state.interestLedger.find((item) => item.id === entryId);
  if (!entry) return;
  const label = entry.kind === "interest" ? `${entry.bankName} ${entry.quarter} ${entry.year}` : entry.source || entry.description || "this entry";
  if (!window.confirm(`Delete ${label}? The totals will be recalculated.`)) return;
  state.interestLedger = state.interestLedger.filter((item) => item.id !== entryId);
  if (els.incomeEditingId?.value === entryId) resetIncomeEntryForm();
  await saveState();
  render();
  showToast("Income entry deleted and totals recalculated.");
}

function handleIncomeLedgerAction(event) {
  const button = event.target.closest?.("[data-income-action]");
  if (!button) return;
  const entryId = button.dataset.entryId;
  if (button.dataset.incomeAction === "edit") editIncomeLedgerEntry(entryId);
  if (button.dataset.incomeAction === "delete") deleteIncomeLedgerEntry(entryId);
}

function renderIncomeEntryActions(entry) {
  return `
    <div class="income-record-actions">
      <button class="icon-button" type="button" data-income-action="edit" data-entry-id="${escapeHtml(entry.id)}" title="Edit entry" aria-label="Edit entry">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /></svg>
      </button>
      <button class="icon-button danger" type="button" data-income-action="delete" data-entry-id="${escapeHtml(entry.id)}" title="Delete entry" aria-label="Delete entry">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3m-9 0 1 13h10l1-13M10 11v5m4-5v5" /></svg>
      </button>
    </div>
  `;
}

function renderInterestQuarter(year, quarter, entries) {
  const total = entries.reduce((sum, entry) => sum + toNumber(entry.amount), 0);
  const rows = entries.length
    ? entries.map((entry) => `
        <div class="income-record-row">
          <div class="income-record-main">
            <strong>${escapeHtml(entry.bankName)}</strong>
            <span>${escapeHtml(entry.frequency === "monthly" ? "Monthly" : "Quarterly")}${entry.description && entry.description !== "Imported from Accounts workbook" ? ` · ${escapeHtml(entry.description)}` : ""}</span>
            ${entry.notes ? `<small>${escapeHtml(entry.notes)}</small>` : ""}
          </div>
          <strong class="income-record-amount">${escapeHtml(formatMoney(entry.amount))}</strong>
          ${renderIncomeEntryActions(entry)}
        </div>
      `).join("")
    : `<div class="income-quarter-empty">No interest entries</div>`;

  return `
    <section class="income-quarter-card">
      <header><div><span>${quarter}</span><small>${year}</small></div><strong>${escapeHtml(formatMoney(total))}</strong></header>
      <div class="income-quarter-records">${rows}</div>
    </section>
  `;
}

function renderIncomeLifetimeBlock(kind, title, entries) {
  const total = entries.reduce((sum, entry) => sum + toNumber(entry.amount), 0);
  const rows = entries.length
    ? entries.map((entry) => {
        const heading = kind === "misc"
          ? entry.source || "Miscellaneous income"
          : entry.description || (entry.scope === "bank" ? entry.bankName : "Overall deduction");
        const detail = kind === "spend"
          ? entry.scope === "bank" ? `Bank-specific · ${entry.bankName}` : "Overall amount"
          : "Additional income";
        return `
          <div class="income-lifetime-row">
            <div><strong>${escapeHtml(heading)}</strong><span>${escapeHtml(detail)}</span>${entry.notes ? `<small>${escapeHtml(entry.notes)}</small>` : ""}</div>
            <strong class="income-record-amount ${kind === "spend" ? "is-spend" : ""}">${kind === "spend" ? "−" : "+"}${escapeHtml(formatMoney(entry.amount))}</strong>
            ${renderIncomeEntryActions(entry)}
          </div>
        `;
      }).join("")
    : `<div class="income-quarter-empty">No ${kind === "misc" ? "miscellaneous income" : "spends"} recorded</div>`;

  return `
    <details class="income-lifetime-block" open>
      <summary><div><span>${escapeHtml(title)}</span><small>${entries.length} ${entries.length === 1 ? "entry" : "entries"}</small></div><strong>${kind === "spend" ? "−" : "+"}${escapeHtml(formatMoney(total))}</strong></summary>
      <div class="income-lifetime-records">${rows}</div>
    </details>
  `;
}

function ensureIncomeBankTotalsElement() {
  let totalsElement = document.getElementById("incomeBankTotals");
  if (totalsElement) {
    els.incomeBankTotals = totalsElement;
    return totalsElement;
  }

  const form = els.incomeEntryForm;
  const actions = form?.querySelector(".income-entry-actions");
  if (!form || !actions) return null;

  let footer = actions.closest(".income-entry-footer");
  if (!footer) {
    footer = document.createElement("div");
    footer.className = "income-entry-footer";
    actions.parentElement?.insertBefore(footer, actions);
    footer.appendChild(actions);
  }

  const summary = document.createElement("section");
  summary.className = "income-bank-contribution-summary";
  summary.setAttribute("aria-labelledby", "incomeBankTotalsTitle");
  summary.innerHTML = `
    <div class="income-bank-contribution-heading">
      <div>
        <span id="incomeBankTotalsTitle">Interest Contribution by Bank</span>
        <small>Monthly and quarterly interest combined. Deductions apply only to the overall balance.</small>
      </div>
    </div>
    <div id="incomeBankTotals" class="income-bank-total-list" aria-live="polite"></div>
  `;
  footer.insertBefore(summary, actions);
  totalsElement = summary.querySelector("#incomeBankTotals");
  els.incomeBankTotals = totalsElement;
  return totalsElement;
}

function renderInterestIncomeWidget() {
  if (!els.incomeLedgerBlocks) return;
  ensureIncomeBankTotalsElement();
  renderIncomeBankOptions(true);
  updateIncomeEntryFields();
  const totals = getIncomeLedgerTotals();
  if (els.incomeRenderInterest) els.incomeRenderInterest.textContent = formatMoney(totals.interest);
  if (els.incomeRenderMisc) els.incomeRenderMisc.textContent = formatMoney(totals.misc);
  if (els.incomeRenderSpends) els.incomeRenderSpends.textContent = formatMoney(totals.spends);
  if (els.incomeRenderNet) {
    els.incomeRenderNet.textContent = formatMoney(totals.net);
    els.incomeRenderNet.classList.toggle("is-negative", totals.net < 0);
  }

  const interestEntries = state.interestLedger.filter((entry) => entry.kind === "interest");
  if (els.incomeBankTotals) {
    const bankTotals = new Map();
    interestEntries.forEach((entry) => {
      const key = normalizeIncomeBankKey(entry.bankName);
      if (!key) return;
      const current = bankTotals.get(key) || { name: entry.bankName, total: 0, count: 0 };
      current.total += toNumber(entry.amount);
      current.count += 1;
      bankTotals.set(key, current);
    });
    const sortedBankTotals = [...bankTotals.values()].sort((a, b) => a.name.localeCompare(b.name, "en-IN"));
    els.incomeBankTotals.innerHTML = sortedBankTotals.length
      ? sortedBankTotals.map((bank) => `
          <div class="income-bank-total-item">
            <span>${escapeHtml(bank.name)}</span>
            <strong>${escapeHtml(formatMoney(bank.total))}</strong>
            <small>${bank.count} ${bank.count === 1 ? "interest entry" : "interest entries"}</small>
          </div>
        `).join("")
      : `<div class="income-bank-total-empty">No bank interest recorded yet.</div>`;
  }
  const years = [...new Set(interestEntries.map((entry) => entry.year).filter(Boolean))].sort((a, b) => b - a);
  const yearBlocks = years.map((year, index) => {
    const yearEntries = interestEntries.filter((entry) => entry.year === year);
    const yearTotal = yearEntries.reduce((sum, entry) => sum + toNumber(entry.amount), 0);
    const bankCount = new Set(yearEntries.map((entry) => normalizeIncomeBankKey(entry.bankName))).size;
    const quarterTotals = ["Q1", "Q2", "Q3", "Q4"].map((quarter) => {
      const quarterEntries = yearEntries.filter((entry) => entry.quarter === quarter);
      return {
        quarter,
        total: quarterEntries.reduce((sum, entry) => sum + toNumber(entry.amount), 0),
        count: quarterEntries.length,
      };
    });
    return `
      <details class="income-year-block" ${index === 0 ? "open" : ""}>
        <summary>
          <div class="income-year-summary-grid">
            <div class="income-year-identity">
              <span>Calendar Year</span>
              <strong>${year}</strong>
              <small>${bankCount} ${bankCount === 1 ? "bank" : "banks"} · ${yearEntries.length} entries</small>
            </div>
            ${quarterTotals.map(({ quarter, total, count }) => `
              <div class="income-year-quarter-summary">
                <span>${quarter}</span>
                <strong>${escapeHtml(formatMoney(total))}</strong>
                <small>${count} ${count === 1 ? "entry" : "entries"}</small>
              </div>
            `).join("")}
            <div class="income-year-total-summary">
              <span>Year Total</span>
              <strong>${escapeHtml(formatMoney(yearTotal))}</strong>
            </div>
          </div>
        </summary>
        <div class="income-quarter-grid">
          ${["Q1", "Q2", "Q3", "Q4"].map((quarter) => renderInterestQuarter(
            year,
            quarter,
            yearEntries
              .filter((entry) => entry.quarter === quarter)
              .sort((a, b) => a.bankName.localeCompare(b.bankName, "en-IN") || new Date(a.createdAt) - new Date(b.createdAt))
          )).join("")}
        </div>
      </details>
    `;
  }).join("");

  const miscEntries = state.interestLedger.filter((entry) => entry.kind === "misc");
  const spendEntries = state.interestLedger.filter((entry) => entry.kind === "spend");
  els.incomeLedgerBlocks.innerHTML = `
    ${yearBlocks || `<div class="income-ledger-empty">No interest years recorded yet.</div>`}
    ${renderIncomeLifetimeBlock("misc", "Miscellaneous Income", miscEntries)}
    ${renderIncomeLifetimeBlock("spend", "Spends", spendEntries)}
  `;
}

function renderInvestmentCompanyOptions(selected = "") {
  if (!els.investmentDividendCompany) return;
  const companies = normalizeInvestmentCompanies(state.investmentCompanies, state.investments);
  state.investmentCompanies = companies;
  els.investmentDividendCompany.innerHTML = `<option value="" selected>Please Select</option>${companies.map((company) => `<option value="${escapeAttribute(company)}">${escapeHtml(company)}</option>`).join("")}`;
  if (companies.includes(selected)) els.investmentDividendCompany.value = selected;
}

function updateInvestmentEntryFields() {
  const kind = els.investmentEntryType?.value || "";
  document.querySelectorAll("#investmentsView .investment-gold-field").forEach((field) => { field.hidden = kind !== "gold"; });
  document.querySelectorAll("#investmentsView .investment-dividend-field").forEach((field) => { field.hidden = kind !== "dividend"; });
  renderInvestmentCompanyOptions(els.investmentDividendCompany?.value || "");
}

function resetInvestmentEntryForm() {
  els.investmentEntryForm?.reset();
  if (els.investmentEditingId) els.investmentEditingId.value = "";
  if (els.investmentEntryType) els.investmentEntryType.value = "";
  if (els.investmentGoldType) els.investmentGoldType.value = "Coin";
  if (els.investmentGoldPurity) els.investmentGoldPurity.value = "";
  if (els.saveInvestmentEntryBtn) els.saveInvestmentEntryBtn.textContent = "Add Entry";
  renderInvestmentCompanyOptions();
  updateInvestmentEntryFields();
}

async function addInvestmentCompany(event) {
  event?.preventDefault();
  const name = String(els.investmentCompanyName?.value || "").trim().replace(/\s+/g, " ");
  if (!name) {
    showToast("Enter a stock company name.");
    els.investmentCompanyName?.focus();
    return;
  }
  if (state.investmentCompanies.some((company) => normalizeInvestmentCompanyKey(company) === normalizeInvestmentCompanyKey(name))) {
    showToast(`${name} already exists.`);
    return;
  }
  state.investmentCompanies = normalizeInvestmentCompanies([...state.investmentCompanies, name], state.investments);
  recordInvestmentActivity("added", `Added stock company ${name}.`);
  await saveState();
  if (els.investmentCompanyName) els.investmentCompanyName.value = "";
  renderInvestmentsWidget();
  showToast("Stock company added.");
}

async function saveInvestmentEntryFromForm(event) {
  event?.preventDefault();
  const kind = els.investmentEntryType?.value || "";
  if (!kind) {
    showToast("Select Gold purchase or Stock dividend.");
    els.investmentEntryType?.focus();
    return;
  }
  const editingId = els.investmentEditingId?.value || "";
  const existingEntry = editingId ? state.investments.find((item) => item.id === editingId) : null;
  let entry;

  if (kind === "gold") {
    const quantity = toNumber(els.investmentGoldQuantity?.value);
    const cost = toNumber(els.investmentGoldCostInput?.value);
    if (quantity <= 0 || cost <= 0) {
      showToast("Enter the gold quantity and total purchase cost.");
      return;
    }
    const enteredPricePerGram = String(els.investmentGoldPricePerGram?.value ?? "").trim();
    const pricePerGram = enteredPricePerGram === ""
      ? (existingEntry?.pricePerGram || 0)
      : toNumber(enteredPricePerGram);
    entry = normalizeInvestmentEntry({
      id: editingId || createId(), kind, goldType: els.investmentGoldType?.value,
      quantity, cost, purchaseDate: els.investmentGoldDate?.value,
      pricePerGram,
      purity: els.investmentGoldPurity?.value,
      vendor: els.investmentGoldVendor?.value, notes: els.investmentGoldNotes?.value,
      createdAt: editingId ? state.investments.find((item) => item.id === editingId)?.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  } else {
    const companyName = els.investmentDividendCompany?.value || "";
    if (!companyName) {
      showToast("Select a stock company.");
      els.investmentDividendCompany?.focus();
      return;
    }
    entry = normalizeInvestmentEntry({
      id: editingId || createId(), kind, companyName, amount: els.investmentDividendAmount?.value,
      creditDate: els.investmentDividendDate?.value, notes: els.investmentDividendNotes?.value,
      createdAt: editingId ? state.investments.find((item) => item.id === editingId)?.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }

  if (!entry) return;
  const index = state.investments.findIndex((item) => item.id === entry.id);
  if (index >= 0) state.investments[index] = entry;
  else state.investments.unshift(entry);
  if (entry.companyName) state.investmentCompanies = normalizeInvestmentCompanies([...state.investmentCompanies, entry.companyName], state.investments);
  recordInvestmentActivity(index >= 0 ? "updated" : "added", entry.kind === "gold"
    ? `${index >= 0 ? "Updated" : "Added"} ${entry.goldType.toLowerCase()} purchase: ${formatMoney(entry.cost)}.`
    : `${index >= 0 ? "Updated" : "Added"} dividend for ${entry.companyName}: ${formatMoney(entry.amount)}.`);
  await saveState();
  resetInvestmentEntryForm();
  renderInvestmentsWidget();
  showToast(index >= 0 ? "Investment record updated." : "Investment record added.");
}

function formatInvestmentCreditDate(value) {
  const dateValue = String(value || "").trim();
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue);
  const date = dateOnly
    ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
    : new Date(dateValue);
  if (!dateValue || Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString(undefined, { day: "2-digit", month: "short", year: "numeric" });
}

function renderInvestmentsWidget() {
  if (!els.investmentGoldList || !els.investmentDividendList) return;
  const gold = state.investments
    .filter((item) => item.kind === "gold")
    .slice()
    .sort((a, b) => {
      const dateA = new Date(`${getInvestmentRecordDate(a) || a.createdAt || "1970-01-01"}T00:00:00`).getTime();
      const dateB = new Date(`${getInvestmentRecordDate(b) || b.createdAt || "1970-01-01"}T00:00:00`).getTime();
      return dateB - dateA;
    });
  const dividends = state.investments
    .filter((item) => item.kind === "dividend")
    .slice()
    .sort((a, b) => {
      const dateA = new Date(`${getInvestmentRecordDate(a) || a.createdAt || "1970-01-01"}T00:00:00`).getTime();
      const dateB = new Date(`${getInvestmentRecordDate(b) || b.createdAt || "1970-01-01"}T00:00:00`).getTime();
      return dateB - dateA;
    });
  const dividendSearchTerm = investmentDividendSearch.trim().toLocaleLowerCase();
  const filteredDividends = dividendSearchTerm
    ? dividends.filter((entry) => String(entry.companyName || "").toLocaleLowerCase().includes(dividendSearchTerm))
    : dividends;
  const goldCost = gold.reduce((sum, item) => sum + toNumber(item.cost), 0);
  const goldQuantity = gold.reduce((sum, item) => sum + toNumber(item.quantity), 0);
  const coinQuantity = gold.filter((item) => String(item.goldType || "").toLowerCase() === "coin")
    .reduce((sum, item) => sum + toNumber(item.quantity), 0);
  const jewelleryQuantity = gold.filter((item) => String(item.goldType || "").toLowerCase() === "jewellery")
    .reduce((sum, item) => sum + toNumber(item.quantity), 0);
  const dividendTotal = dividends.reduce((sum, item) => sum + toNumber(item.amount), 0);
  const marketRates = state.goldMarketRates?.rates || {};
  const previousMarketRates = state.goldMarketRates?.previousDayRates || {};
  const getMarketRate = (entry) => toNumber(marketRates[String(entry.purity || "").toUpperCase()]);
  const entryProfitLoss = (entry) => {
    const marketRate = getMarketRate(entry);
    const purchaseRate = toNumber(entry.pricePerGram);
    return marketRate > 0 && purchaseRate > 0 ? toNumber(entry.quantity) * (marketRate - purchaseRate) : null;
  };
  const netGoldProfitLoss = gold.reduce((sum, entry) => sum + (entryProfitLoss(entry) ?? 0), 0);
  const visibleGold = investmentGoldAllExpanded
    ? gold
    : gold.slice(0, INITIAL_VISIBLE_INVESTMENT_RECORDS);
  const visibleDividends = investmentDividendAllExpanded
    ? filteredDividends
    : filteredDividends.slice(0, INITIAL_VISIBLE_INVESTMENT_RECORDS);
  const companies = normalizeInvestmentCompanies(state.investmentCompanies, state.investments);
  if (els.investmentGoldCount) {
    els.investmentGoldCount.textContent = `${goldQuantity.toLocaleString("en-IN", { maximumFractionDigits: 3 })} g`;
  }
  if (els.investmentCoinQuantity) els.investmentCoinQuantity.textContent = `${coinQuantity.toLocaleString("en-IN", { maximumFractionDigits: 3 })} g`;
  if (els.investmentJewelleryQuantity) els.investmentJewelleryQuantity.textContent = `${jewelleryQuantity.toLocaleString("en-IN", { maximumFractionDigits: 3 })} g`;
  if (els.investmentGoldCost) {
    els.investmentGoldCost.textContent = formatMoney(goldCost);
  }
  if (els.investmentGoldProfitLoss) {
    const profitLossClass = netGoldProfitLoss < 0 ? "loss" : "profit";
    const profitLossColor = netGoldProfitLoss < 0 ? "#ff7f91" : "#68e6a2";
    els.investmentGoldProfitLoss.innerHTML = `<span class="investment-pl-label">P/L:</span> <strong class="investment-pl-value ${profitLossClass}" style="color:${profitLossColor} !important">${escapeHtml(formatMoney(netGoldProfitLoss))}</strong>`;
    els.investmentGoldProfitLoss.className = "investment-pl";
  }
  const updateRateDisplay = (element, changeElement, purity) => {
    if (!element) return;
    const current = toNumber(marketRates[purity]);
    const previous = toNumber(previousMarketRates[purity]);
    const delta = current && previous ? current - previous : 0;
    element.textContent = current ? formatMoney(current) : "—";
    if (changeElement) {
      changeElement.textContent = delta > 0 ? `+${formatMoney(delta)} ▲` : delta < 0 ? `${formatMoney(delta)} ▼` : "";
      changeElement.className = `gold-market-rate-change ${delta > 0 ? "rate-up" : delta < 0 ? "rate-down" : ""}`;
      changeElement.hidden = !delta;
    }
    element.dataset.direction = "";
    element.classList.remove("rate-up", "rate-down");
  };
  updateRateDisplay(els.goldMarketRate18, els.goldMarketRateChange18, "18K");
  updateRateDisplay(els.goldMarketRate22, els.goldMarketRateChange22, "22K");
  updateRateDisplay(els.goldMarketRate24, els.goldMarketRateChange24, "24K");
  if (els.goldMarketRateStatus) {
    const updated = state.goldMarketRates?.updatedAt ? new Date(state.goldMarketRates.updatedAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" }) : "Not loaded";
    els.goldMarketRateStatus.textContent = state.goldMarketRates?.error ? `Live rate unavailable · ${state.goldMarketRates.error}` : `Chennai · Updated ${updated}`;
  }
  if (els.investmentDividendTotal) els.investmentDividendTotal.textContent = formatMoney(dividendTotal);
  if (els.investmentCompanyCount) els.investmentCompanyCount.textContent = String(companies.length);
  renderInvestmentCompanyOptions(els.investmentDividendCompany?.value || "");
  renderInvestmentCompaniesModal(companies);
  updateInvestmentEntryFields();

  const actions = (entry) => `<div class="row-actions"><button class="icon-button subtle" type="button" data-investment-edit="${escapeAttribute(entry.id)}" title="Edit" aria-label="Edit"><svg viewBox="0 0 24 24"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg></button><button class="icon-button subtle" type="button" data-investment-delete="${escapeAttribute(entry.id)}" title="Delete" aria-label="Delete"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg></button></div>`;
  els.investmentGoldList.innerHTML = gold.length ? visibleGold.map((entry) => {
    const dateValue = getInvestmentRecordDate(entry);
    const dateLabel = dateValue ? `Purchase date: ${formatInvestmentCreditDate(dateValue)}` : "Purchase date not entered";
    const pricePerGramLabel = entry.pricePerGram > 0 ? `Price/gram: ${formatMoney(entry.pricePerGram)}${entry.purity ? ` · ${escapeHtml(entry.purity)}` : ""}` : "Price/gram not entered";
    const pl = entryProfitLoss(entry);
    const plLabel = pl === null
      ? "P/L unavailable"
      : `<span class="investment-pl-label">P/L:</span> <strong class="investment-pl-value ${pl < 0 ? "loss" : "profit"}">${escapeHtml(formatMoney(pl))}</strong>`;
    return `<article class="investment-record"><div><strong>${escapeHtml(entry.goldType)} · ${escapeHtml(String(entry.quantity))} g</strong><span>${escapeHtml(dateLabel)}</span><span>${escapeHtml(entry.vendor || "Vendor not entered")}</span>${entry.notes ? `<small>${escapeHtml(entry.notes)}</small>` : ""}<span>${escapeHtml(pricePerGramLabel)}</span></div><div class="investment-record-value"><b>${escapeHtml(formatMoney(entry.cost))}</b><small class="investment-pl">${plLabel}</small></div>${actions(entry)}</article>`;
  }).join("") : `<p class="investment-empty">No gold purchases recorded.</p>`;
  if (!investmentGoldAllExpanded && gold.length > visibleGold.length) {
    renderLoadMoreIn(els.investmentGoldList, gold.length - visibleGold.length, () => {
      investmentGoldAllExpanded = true;
      renderInvestmentsWidget();
    });
  } else {
    removeLoadMoreIn(els.investmentGoldList);
  }
  els.investmentDividendList.innerHTML = dividends.length ? visibleDividends.map((entry) => {
    const dateValue = getInvestmentRecordDate(entry);
    return `<article class="investment-record"><div><strong>${escapeHtml(entry.companyName)}</strong><span>${escapeHtml(dateValue ? `Credit date: ${formatInvestmentCreditDate(dateValue)}` : "Credit date not entered")}</span>${entry.notes ? `<small>${escapeHtml(entry.notes)}</small>` : ""}</div><b>${escapeHtml(formatMoney(entry.amount))}</b>${actions(entry)}</article>`;
  }).join("") : `<p class="investment-empty">No dividends recorded.</p>`;
  if (!investmentDividendAllExpanded && filteredDividends.length > visibleDividends.length) {
    renderLoadMoreIn(els.investmentDividendList, filteredDividends.length - visibleDividends.length, () => {
      investmentDividendAllExpanded = true;
      renderInvestmentsWidget();
    });
  } else {
    removeLoadMoreIn(els.investmentDividendList);
  }
}

function renderInvestmentCompaniesModal(companies = []) {
  if (!els.investmentCompaniesBody) return;
  els.investmentCompaniesBody.innerHTML = companies.length
    ? `<div class="investment-company-table-head"><span>Company</span><span>Actions</span></div>${companies.map((company) => `<div class="investment-company-table-row"><strong>${escapeHtml(company)}</strong><div class="row-actions"><button class="icon-button subtle" type="button" data-investment-company-edit="${escapeAttribute(company)}" title="Edit company" aria-label="Edit ${escapeAttribute(company)}">✎</button><button class="icon-button subtle" type="button" data-investment-company-delete="${escapeAttribute(company)}" title="Delete company" aria-label="Delete ${escapeAttribute(company)}">×</button></div></div>`).join("")}`
    : `<p class="investment-empty">No stock companies added.</p>`;
}

function openInvestmentCompaniesModal() {
  if (!els.investmentCompaniesModal) return;
  els.investmentCompaniesModal.style.display = "flex";
  renderInvestmentCompaniesModal(normalizeInvestmentCompanies(state.investmentCompanies, state.investments));
}

function closeInvestmentCompaniesModal() {
  if (els.investmentCompaniesModal) els.investmentCompaniesModal.style.display = "none";
}

async function handleInvestmentCompanyAction(event) {
  const edit = event.target.closest("[data-investment-company-edit]");
  const remove = event.target.closest("[data-investment-company-delete]");
  const company = edit?.dataset.investmentCompanyEdit || remove?.dataset.investmentCompanyDelete;
  if (!company) return;
  const matchingEntries = state.investments.filter((entry) => entry.kind === "dividend" && normalizeInvestmentCompanyKey(entry.companyName) === normalizeInvestmentCompanyKey(company));
  if (remove) {
    if (matchingEntries.length) {
      showToast("Delete or rename the related dividend records first.");
      return;
    }
    state.investmentCompanies = state.investmentCompanies.filter((item) => normalizeInvestmentCompanyKey(item) !== normalizeInvestmentCompanyKey(company));
    recordInvestmentActivity("deleted", `Deleted stock company ${company}.`);
    await saveState();
    renderInvestmentsWidget();
    showToast("Stock company deleted.");
    return;
  }
  const nextName = window.prompt("Update stock company name", company)?.trim().replace(/\s+/g, " ");
  if (!nextName || nextName === company) return;
  if (state.investmentCompanies.some((item) => item !== company && normalizeInvestmentCompanyKey(item) === normalizeInvestmentCompanyKey(nextName))) {
    showToast(`${nextName} already exists.`);
    return;
  }
  state.investmentCompanies = state.investmentCompanies.map((item) => normalizeInvestmentCompanyKey(item) === normalizeInvestmentCompanyKey(company) ? nextName : item);
  state.investments = state.investments.map((entry) => normalizeInvestmentCompanyKey(entry.companyName) === normalizeInvestmentCompanyKey(company)
    ? { ...entry, companyName: nextName, updatedAt: new Date().toISOString() }
    : entry);
  recordInvestmentActivity("updated", `Renamed stock company ${company} to ${nextName}.`);
  await saveState();
  renderInvestmentsWidget();
  showToast("Stock company updated.");
}

function handleInvestmentAction(event) {
  const edit = event.target.closest("[data-investment-edit]");
  const remove = event.target.closest("[data-investment-delete]");
  const id = edit?.dataset.investmentEdit || remove?.dataset.investmentDelete;
  const entry = state.investments.find((item) => item.id === id);
  if (!entry) return;
  if (remove) {
    if (!window.confirm("Delete this investment record?")) return;
    state.investments = state.investments.filter((item) => item.id !== id);
    recordInvestmentActivity("deleted", entry.kind === "gold"
      ? `Deleted ${entry.goldType.toLowerCase()} purchase: ${formatMoney(entry.cost)}.`
      : `Deleted dividend for ${entry.companyName}: ${formatMoney(entry.amount)}.`);
    saveState().then(() => { renderInvestmentsWidget(); showToast("Investment record deleted."); });
    return;
  }
  if (els.investmentEditingId) els.investmentEditingId.value = entry.id;
  if (els.investmentEntryType) els.investmentEntryType.value = entry.kind;
  updateInvestmentEntryFields();
  if (entry.kind === "gold") {
    if (els.investmentGoldType) els.investmentGoldType.value = entry.goldType;
    if (els.investmentGoldQuantity) els.investmentGoldQuantity.value = entry.quantity;
    if (els.investmentGoldPricePerGram) els.investmentGoldPricePerGram.value = entry.pricePerGram || "";
    if (els.investmentGoldPurity) els.investmentGoldPurity.value = entry.purity || "";
    if (els.investmentGoldCostInput) els.investmentGoldCostInput.value = entry.cost;
    if (els.investmentGoldDate) els.investmentGoldDate.value = entry.purchaseDate;
    if (els.investmentGoldVendor) els.investmentGoldVendor.value = entry.vendor;
    if (els.investmentGoldNotes) els.investmentGoldNotes.value = entry.notes;
  } else {
    renderInvestmentCompanyOptions(entry.companyName);
    if (els.investmentDividendAmount) els.investmentDividendAmount.value = entry.amount || "";
    if (els.investmentDividendDate) els.investmentDividendDate.value = entry.creditDate;
    if (els.investmentDividendNotes) els.investmentDividendNotes.value = entry.notes;
  }
  if (els.saveInvestmentEntryBtn) els.saveInvestmentEntryBtn.textContent = "Save Changes";
  els.investmentEntryForm?.scrollIntoView({ behavior: shouldReduceMotion() ? "auto" : "smooth", block: "start" });
}

function render() {
  const activeView = normalizeViewName(state.currentView);
  // These synchronizations walk every card and activity record. Run them when
  // the visible widget depends on those totals, while save handlers continue
  // to synchronize immediately after a related data change.
  const needsPointSync = ["dashboard", "portfolio", "wallet", "rpSpends", "ppr"].includes(activeView);
  const needsLoungeSync = ["dashboard", "portfolio", "lounge"].includes(activeView);
  renderDerivedCache = null;
  if (needsPointSync) syncRpRedeemedBenefitsFromSpends();
  if (needsLoungeSync) syncLoungeBenefitsFromVisits();
  renderDerivedCache = {};

  try {
    updateAppHeaderTitle(state.currentView);
    updateWidgetActivityButton(state.currentView);
    // Rebuilding every card selector is expensive on larger portfolios. Only
    // refresh selectors for views that actually expose one.
    if (["portfolio", "wallet", "swipes", "rpSpends", "lounge", "intlTravel"].includes(normalizeViewName(state.currentView))) {
      renderCardDropdowns();
    }
    renderVisibleView(state.currentView, false);
  } finally {
    renderDerivedCache = null;
  }
}

async function refreshCurrentView(event) {
  event?.preventDefault?.();
  const button = els.refreshViewBtn;
  if (!button || button.disabled) return;

  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  const stateBeforeRefresh = createPersistentStateSnapshot();

  try {
    await loadState();
    if (normalizeViewName(state.currentView) === "investments") await refreshGoldMarketRate(true);
    render();
    showToast("View refreshed with saved data.");
  } catch (error) {
    console.error("Unable to refresh the current view", error);
    restorePersistentStateSnapshot(stateBeforeRefresh);
    render();
    showToast("Could not refresh this view. Please try again.");
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}

const GOLD_RATE_SOURCE_URL = "https://www.goodreturns.in/gold-rates/chennai.html";
const GOLD_RATE_TRACKER_URL = "https://cc-portfolio-gold-rates.sarav-cc-portfolio-gold.workers.dev/rates?refresh=1";

function parseGoldRateValue(value) {
  const number = String(value || "").replace(/[^0-9.]/g, "");
  return Number(number) || 0;
}

async function refreshGoldMarketRate(force = false) {
  const lastUpdated = Date.parse(state.goldMarketRates?.updatedAt || "");
  if (!force && lastUpdated && Date.now() - lastUpdated < 60 * 60 * 1000) return false;
  if (els.refreshGoldRateBtn) {
    els.refreshGoldRateBtn.disabled = true;
    els.refreshGoldRateBtn.setAttribute("aria-busy", "true");
  }
  if (els.dashboardRefreshGoldRateBtn) {
    els.dashboardRefreshGoldRateBtn.disabled = true;
    els.dashboardRefreshGoldRateBtn.setAttribute("aria-busy", "true");
  }
  try {
    const sources = [
      ...(GOLD_RATE_TRACKER_URL ? [GOLD_RATE_TRACKER_URL] : []),
      GOLD_RATE_SOURCE_URL,
      `https://r.jina.ai/http://${GOLD_RATE_SOURCE_URL.replace(/^https?:\/\//, "")}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(GOLD_RATE_SOURCE_URL)}`,
    ];
    let response = null;
    let html = "";
    for (const source of sources) {
      try {
        const candidate = await fetch(source, { cache: "no-store" });
        if (candidate.ok) {
          const candidateText = await candidate.text();
          if (source === GOLD_RATE_TRACKER_URL) {
            try {
              const trackerData = JSON.parse(candidateText);
              const trackerRates = trackerData?.rates || {};
              if (["18K", "22K", "24K"].every((purity) => toNumber(trackerRates[purity]) >= 1000)) {
                state.goldMarketRates = { location: "Chennai", rates: trackerRates, previousDayRates: trackerData.previousDayRates || {}, rateDate: trackerData.rateDate || "", updatedAt: trackerData.updatedAt || new Date().toISOString(), error: "" };
                await saveState({ skipActivity: true });
                renderInvestmentsWidget();
                renderDashboard();
                showToast("Chennai gold rates updated.");
                return true;
              }
              continue;
            } catch (_) {
              continue;
            }
          }
          if (source.startsWith("assets/") && !candidateText.includes('"24K"') && !candidateText.includes('"22K"')) continue;
          response = candidate;
          html = candidateText;
          break;
        }
      } catch (_) {
        // Try the free read-only fallback when the source blocks browser requests.
      }
    }
    if (!response) throw new Error("Source unavailable");
    const text = html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&#x20b9;|&#8377;|&rupee;/gi, "₹").replace(/&nbsp;/gi, " ").replace(/\s+/g, " ");
    const rates = {};
    ["24K", "22K", "18K"].forEach((purity) => {
      const idMatch = html.match(new RegExp(`id=["']${purity}-price["'][^>]*>[\\s\\S]{0,120}?(?:₹|&#x20b9;|&#8377;|&rupee;)\\s*([\\d,]+(?:\\.\\d+)?)`, "i"));
      if (idMatch) {
        const idValue = parseGoldRateValue(idMatch[1]);
        if (idValue >= 1000 && idValue <= 100000) {
          rates[purity] = idValue;
          return;
        }
      }
      const labelMatch = text.match(new RegExp(`${purity}\\s*(?:Gold\\s*)?(?:/g|per gram)`, "i"));
      if (!labelMatch || labelMatch.index === undefined) return;
      const nearby = text.slice(labelMatch.index, labelMatch.index + 180);
      const candidates = [...nearby.matchAll(/₹\s*([\d,]+(?:\.\d+)?)/g)]
        .map((match) => parseGoldRateValue(match[1]))
        .filter((value) => value >= 1000 && value <= 100000);
      if (candidates.length) rates[purity] = candidates[0];
    });
    if (!rates["24K"] || !rates["22K"] || !rates["18K"]) throw new Error("Could not read valid rupee rates for all purities");
    state.goldMarketRates = { location: "Chennai", rates, updatedAt: new Date().toISOString(), error: "" };
    await saveState({ skipActivity: true });
    renderInvestmentsWidget();
    renderDashboard();
    showToast("Chennai gold rates updated.");
    return true;
  } catch (error) {
    console.error("Unable to update Chennai gold rates", error);
    state.goldMarketRates = { ...(state.goldMarketRates || {}), location: "Chennai", error: "Refresh blocked or source format changed." };
    renderInvestmentsWidget();
    showToast("Could not update the live gold rate.");
    return false;
  } finally {
    if (els.refreshGoldRateBtn) {
      els.refreshGoldRateBtn.disabled = false;
      els.refreshGoldRateBtn.removeAttribute("aria-busy");
    }
    if (els.dashboardRefreshGoldRateBtn) {
      els.dashboardRefreshGoldRateBtn.disabled = false;
      els.dashboardRefreshGoldRateBtn.removeAttribute("aria-busy");
    }
  }
}

function renderVisibleView(view = state.currentView, includeDropdowns = false) {
  const ownsCache = !renderDerivedCache;
  if (ownsCache) renderDerivedCache = {};

  try {
    if (includeDropdowns) renderCardDropdowns();

    switch (normalizeViewName(view)) {
      case "portfolio":
        renderSummary();
        renderBenefitsEditor();
        renderCards();
        renderCategories();
        break;
      case "wallet":
        renderWallet();
        break;
      case "swipes":
        renderSwipes();
        break;
      case "rpSpends":
        renderRpSpends();
        break;
      case "ppr":
        renderPprWidget();
        break;
      case "statements":
        renderStatementsWidget();
        break;
      case "lounge":
        renderLoungeVisits();
        renderLoungeLimitsTable();
        updateLoungeCardFilter();
        break;
      case "intlTravel":
        renderIntlTravel();
        break;
      case "interestIncome":
        renderInterestIncomeWidget();
        break;
      case "investments":
        renderInvestmentsWidget();
        break;
      case "tools":
      case "expenses":
        break;
      case "dashboard":
      default:
        renderDashboard();
        break;
    }
  } finally {
    if (ownsCache) renderDerivedCache = null;
  }
}

function renderStatementsWidget() {
  if (!els.statementsTable) return;
  populateStatementsInlineCardOptions();
  const from = els.statementsFromDate?.value || "";
  const to = els.statementsToDate?.value || "";
  const query = (els.statementsCardSearch?.value || "").trim().toLowerCase();
  const records = (state.statementRecords || []).filter((record) => {
    // Visibility is presentation-only: masked cards remain in state/database,
    // but their statement rows are excluded from this widget.
    if (!isStatementCardVisible(record.cardName)) return false;
    if (query && !record.cardName.toLowerCase().includes(query)) return false;
    if (from && record.month < from.slice(0, 7)) return false;
    if (to && record.month > to.slice(0, 7)) return false;
    return true;
  });
  const groups = new Map();
  records.forEach((record) => {
    if (!groups.has(record.cardName)) groups.set(record.cardName, []);
    groups.get(record.cardName).push(record);
  });
  const total = records.reduce((sum, record) => sum + toNumber(record.amount), 0);
  if (els.statementsRenderTotal) els.statementsRenderTotal.textContent = formatMoney(total);
  if (els.statementsRenderCount) els.statementsRenderCount.textContent = String(records.length);
  if (els.statementsRenderCards) els.statementsRenderCards.textContent = String(groups.size);
  if (!records.length) {
    els.statementsTable.innerHTML = `<div class="empty-state"><strong>No statement records found</strong><span>Upload and review a statement to add monthly spend.</span></div>`;
    return;
  }
  els.statementsTable.innerHTML = `
    <div class="table-head"><span>Card</span><span>Statements</span><span>Consolidated spend</span><span></span></div>
    ${[...groups.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([cardName, cardRecords]) => {
      const cardTotal = cardRecords.reduce((sum, record) => sum + toNumber(record.amount), 0);
      const expanded = statementExpandedCard === cardName;
      return `<article class="card-row statements-card-row">
        <div class="statement-card-toggle" role="button" tabindex="0" data-statement-card="${escapeAttribute(cardName)}"><strong>${escapeHtml(cardName)}</strong><span>${cardRecords.length}</span><strong>${formatMoney(cardTotal)}</strong><button class="icon-button subtle statement-delete-card" type="button" data-statement-card-delete="${escapeAttribute(cardName)}" title="Delete all statements for this card" aria-label="Delete all statements for ${escapeAttribute(cardName)}">🗑</button><span>${expanded ? "−" : "+"}</span></div>
        ${expanded ? `<div class="statement-month-breakdown">${cardRecords.sort((a,b) => a.month.localeCompare(b.month)).map((record) => `<div><span>${escapeHtml(record.month)}<small>${escapeHtml(record.period)}</small></span><strong>${formatMoney(record.amount)}</strong><button class="icon-button subtle" type="button" data-statement-delete="${escapeAttribute(record.id)}" title="Delete this statement" aria-label="Delete statement for ${escapeAttribute(record.period || record.month)}">🗑</button></div>`).join("")}</div>` : ""}
      </article>`;
    }).join("")}`;
}

function isStatementCardVisible(cardName) {
  const normalizedName = String(cardName || "").trim().toLowerCase();
  const card = (state.cards || []).find((entry) => formatCardName(entry).trim().toLowerCase() === normalizedName);
  return !card || !card.isGreyedOut;
}

function populateStatementsInlineCardOptions() {
  const select = els.statementsInlineCard;
  if (!select) return;
  const current = select.value;
  select.replaceChildren(new Option("Please select", ""));
  state.cards.slice().sort((a, b) => formatCardName(a).localeCompare(formatCardName(b))).forEach((card) => {
    select.add(new Option(formatCardName(card), card.id));
  });
  if ([...select.options].some((option) => option.value === current)) select.value = current;
}

function renderSummary() {
  const totals = getTotals(state.cards);
  const cardCount = state.cards.length;
  const coverage = totals.deficit ? Math.min(100, (totals.surplus / totals.deficit) * 100) : totals.surplus ? 100 : 0;
  const uncovered = Math.max(0, totals.deficit - totals.surplus);
  const surplusAfterRecovery = Math.max(0, totals.surplus - totals.deficit);

  els.feeValue.textContent = formatMoney(totals.fees);
  els.feeHint.textContent = `Total fees for ${cardCount} ${cardCount === 1 ? "card" : "cards"}`;
  els.feeValue.style.cursor = "pointer";
  els.feeValue.title = "Click to view fee breakdown";
  els.pointsValue.textContent = formatPoints(totals.points);
  els.pointsValue.style.cursor = "pointer";
els.pointsValue.title = "Click to view point breakdown";
  els.pointsHint.textContent = `Total unredeemed points across all cards`;
  els.benefitValue.textContent = formatMoney(totals.grossCashBenefits);
  els.benefitValue.style.cursor = "pointer";
  els.benefitValue.title = "Click to view total cash-benefit breakdown";
  els.benefitValue.style.color = totals.grossCashBenefits > 0 ? "#10b981" : "#f8fafc";
  setWidgetValueState(els.benefitValue, totals.grossCashBenefits);
  els.benefitHint.textContent = `Gross monetary benefits before fees across ${cardCount} ${cardCount === 1 ? "card" : "cards"}`;
  els.netValue.style.color = totals.net > 0 ? "#10b981" : "#ef4444";
  setWidgetValueState(els.netValue, totals.net);
  els.netValue.textContent = formatMoney(totals.net);
  els.netHint.textContent = cardCount 
    ? totals.net >= 0
      ? `${formatMoney(surplusAfterRecovery)} net profit after fees`
      : `${formatMoney(Math.abs(totals.net))} short of break-even`
    : "No cards added";
  els.coverageValue.textContent = `${Math.round(coverage)}%`;
  els.coverageHint.textContent = totals.deficit
    ? uncovered
      ? `${formatMoney(uncovered)} loss gap remaining`
      : `${formatMoney(surplusAfterRecovery)} surplus remaining`
    : "No deficits yet";

  els.portfolioCount.textContent = `${cardCount} ${cardCount === 1 ? "Card" : "Cards"}`;
  els.recoveryBar.style.width = `${coverage}%`;

  if (!cardCount) {
    els.recoveryTitle.textContent = "Portfolio Status";
    els.recoveryText.textContent = "Add cards to see your total fee recovery and point inventory.";
  } else if (!totals.deficit) {
    els.recoveryTitle.textContent = "Fully Recovered";
    els.recoveryText.textContent = `All card fees are covered by redemptions. Total net: ${formatMoney(totals.net)}.`;
  } else if (uncovered === 0) {
    els.recoveryTitle.textContent = "Portfolio Profitable";
    els.recoveryText.textContent = `Profitable cards cover the fees of others. Net: ${formatMoney(totals.net)}.`;
  } else {
    els.recoveryTitle.textContent = "Fee Recovery Gap";
    els.recoveryText.textContent = `${formatMoney(totals.surplus)} surplus covers part of ${formatMoney(totals.deficit)} in losses.`;
  }
}

function closePointsModal() {
  const modal = document.getElementById("pointsModal");
  if (pointsModalReturnView === "cash") {
    pointsModalReturnView = null;
    showCashPopup("gross");
    return;
  }

  pointsModalReturnView = null;
  if (modal) modal.style.display = "none";
}

function showPointsPopup() {
  const pointCards = state.cards.filter((card) => {
    const totals = getCardTotals(card);
    return totals.points > 0;
  });

  if (!pointCards.length) {
    alert("No unredeemed points available.");
    return;
  }

  const popup = document.createElement("div");
  popup.className = "points-popup-overlay";

  popup.innerHTML = `
    <div class="points-popup">
      <div class="points-popup-header">
        <h3>Total Unredeemed Points</h3>
        <button class="close-popup">&times;</button>
      </div>

      <div class="points-popup-body">
        ${pointCards
          .map((card) => {
            const totals = getCardTotals(card);

            return `
              <div class="points-popup-row">
                <div>
                  <strong>${escapeHtml(card.name)}</strong>
                  <div class="points-popup-issuer">
                    ${escapeHtml(card.issuer || "")}
                  </div>
                </div>

                <div class="points-popup-points">
                  ${escapeHtml(formatPoints(totals.points))}
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </div>
  `;

  document.body.appendChild(popup);

  popup.querySelector(".close-popup").addEventListener("click", () => {
    popup.remove();
  });

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      popup.remove();
    }
  });
}

function showPointsPopup() {
  const modal = document.getElementById("pointsModal");
  const content = document.getElementById("pointsModalContent");
  pointsModalReturnView = null;
  modal.classList.remove("cash-benefits-modal");
  const title = modal.querySelector("h3");
  if (title) title.textContent = "Total Unredeemed Points";

  const pointCards = state.cards
    .map((card) => ({ card, points: getCardUnredeemedPoints(card) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points);

  const axisGroups = ["Edge Rewards", "Edge Miles"].map((program) => ({
    program,
    cards: pointCards.filter(({ card }) => getAxisProgram(card) === program),
  }));
  const groupedAxisCardIds = new Set(
    axisGroups.flatMap((group) => group.cards.map(({ card }) => card.id))
  );
  const individualCards = pointCards.filter(({ card }) => !groupedAxisCardIds.has(card.id));

  const renderIndividualCard = ({ card, points }) => `
    <div class="points-popup-row">
      <div>
        <div class="points-popup-card-name">${escapeHtml(card.issuer || "Bank")} | ${escapeHtml(card.name)}</div>
        ${getAxisProgram(card) === "Cashback" && isAxisIssuer(card.issuer)
          ? '<div class="points-popup-issuer">Axis Cashback</div>'
          : ""}
      </div>
      <div class="points-popup-points">${escapeHtml(formatPoints(points))}</div>
    </div>
  `;

  const renderAxisGroup = ({ program, cards }) => {
    const total = cards.reduce((sum, item) => sum + item.points, 0);
    return `
      <section class="points-popup-group" data-points-group>
        <button type="button" class="points-popup-group-toggle" data-points-group-toggle aria-expanded="false">
          <span class="points-popup-group-label">
            <strong>Axis ${escapeHtml(program)}</strong>
            <small>${cards.length} ${cards.length === 1 ? "card" : "cards"}</small>
          </span>
          <span class="points-popup-group-total">
            <span>${escapeHtml(formatPoints(total))}</span>
            <span class="points-popup-group-chevron" aria-hidden="true">⌄</span>
          </span>
        </button>
        <div class="points-popup-group-items" hidden>
          ${cards.length
            ? cards.map(renderIndividualCard).join("")
            : '<div class="points-popup-group-empty">No cards are classified under this Axis program yet.</div>'}
        </div>
      </section>
    `;
  };

  if (!pointCards.length) {
    content.innerHTML = `
      <div style="text-align:center; padding:20px; color:#94a3b8;">
        No unredeemed points available
      </div>
    `;
  } else {
    content.innerHTML = [
      axisGroups.map(renderAxisGroup).join(""),
      individualCards.map(renderIndividualCard).join(""),
    ].join("");
  }

  modal.style.display = "flex";

  content.querySelectorAll("[data-points-group-toggle]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const group = toggle.closest("[data-points-group]");
      const items = group?.querySelector(".points-popup-group-items");
      if (!items) return;
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      items.hidden = isExpanded;
      group.classList.toggle("is-expanded", !isExpanded);
    });
  });
}

function showFeePopup() {
  const modal = document.getElementById("pointsModal");
  const content = document.getElementById("pointsModalContent");
  pointsModalReturnView = null;
  modal.classList.remove("cash-benefits-modal");
  const title = modal.querySelector("h3");
  if (title) title.textContent = "Total Fees Breakdown";

  const feeCards = state.cards.filter((card) => {
    const totals = getCardTotals(card);
    return totals.fees > 0;
  }).sort((a, b) => {
    const totalsA = getCardTotals(a);
    const totalsB = getCardTotals(b);
    return totalsB.fees - totalsA.fees;
  });

  if (!feeCards.length) {
    content.innerHTML = `
      <div style="text-align:center; padding:20px; color:#94a3b8;">
        No fees recorded
      </div>
    `;
  } else {
    content.innerHTML = feeCards.map((card) => {
      const totals = getCardTotals(card);
        const currentFee = toNumber(card.annualFee) + toNumber(card.taxFee);
        const otherFees = [...(card.previousAnnualFees || []), ...(card.futureAnnualFees || [])];

        let feeHtml = "";
        if (currentFee > 0) {
          const joiningMonth = card.memberSince ? `Joining Fee - ${formatMonthYear(card.memberSince)}` : "Joining Fee - Joining";
          feeHtml += `<div>${joiningMonth}: ${formatMoney(currentFee)}</div>`;
        }

        for (let i = 0; i < otherFees.length; i += 2) {
          const pair = otherFees.slice(i, i + 2);
          const rowText = pair.map((f) => `${formatMonthYear(f.month)}: ${formatMoney(f.amount)}`).join(" | ");
          feeHtml += `<div>${rowText}</div>`;
        }

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:14px 0; border-bottom:1px solid #334155;">
          <div style="flex: 1;">
            <div style="font-weight:700; color:#f8fafc; font-size:14px; margin-bottom:4px;">
              ${escapeHtml(card.issuer || "Bank")} | ${escapeHtml(card.name)}
            </div>
            <div style="font-family:inherit; font-size:12px; color:#94a3b8; line-height:1.6;">
              ${feeHtml || "No breakdown available"}
            </div>
          </div>
          <div style="font-weight:700; color:#10b981; font-size:16px; margin-left:15px; white-space:nowrap;">
            ${escapeHtml(formatMoney(totals.fees))}
          </div>
        </div>
      `;
    }).join("");
  }
  content.style.maxHeight = "60vh";
  content.style.overflowY = "auto";
  modal.style.display = "flex";
}

function showCashPopup(mode = "gross") {
  const modal = document.getElementById("pointsModal");
  const content = document.getElementById("pointsModalContent");
  const title = modal.querySelector("h3");
  const showNet = mode === "net";
  pointsModalReturnView = null;
  modal.classList.add("cash-benefits-modal");
  if (title) title.textContent = showNet ? "Net P/L" : "Total Cash Benefits";

  const cashCards = [...state.cards].sort((a, b) => {
    const totalsA = getCardTotals(a);
    const totalsB = getCardTotals(b);
    const valueA = showNet ? totalsA.net : totalsA.grossCashBenefits;
    const valueB = showNet ? totalsB.net : totalsB.grossCashBenefits;
    return valueB - valueA;
  });

  if (!cashCards.length) {
    content.innerHTML = `
      <div class="cash-benefit-popup-empty" style="text-align:center; padding:20px; color:#94a3b8;">
        No cards in portfolio
      </div>
    `;
  } else {
    content.innerHTML = cashCards.map((card) => {
      const totals = getCardTotals(card);
      const displayedValue = showNet ? totals.net : totals.grossCashBenefits;
      const status = showNet
        ? getStatus(totals.net)
        : displayedValue > 0
          ? { key: "profit", label: "Benefits" }
          : { key: "breakeven", label: "No benefits" };
      const valueColor = displayedValue > 0 ? "#10b981" : displayedValue < 0 ? "#ef4444" : "#f8fafc";

      return `
        <article class="cash-benefit-popup-row${card.isGreyedOut ? " is-greyed-out" : ""}">
          <div class="cash-benefit-popup-card">
            <div class="cash-benefit-popup-name">
              ${escapeHtml(card.issuer || "Bank")} | ${escapeHtml(card.name)}
            </div>
            <div class="cash-benefit-popup-card-actions">
              <span class="cash-benefit-popup-status ${status.key}">
                ${escapeHtml(status.label)}
              </span>
              <button class="cash-benefit-show-btn" type="button" data-cash-benefits-card-id="${escapeAttribute(card.id)}">
                Show benefits
              </button>
            </div>
          </div>

          <div class="cash-benefit-popup-value" style="color:${valueColor};">
            ${escapeHtml(formatMoney(displayedValue))}
          </div>
        </article>
      `;
    }).join("");
  }

  modal.style.display = "flex";
}

function getBenefitSourceLabel(benefit) {
  const benefitId = String(benefit?.id || "");
  if (benefitId.startsWith("lounge-")) return "Lounge / Other Benefits";
  if (benefitId.startsWith(rpRedeemedBenefitPrefix) && benefit?.type === "Unredeemed Points") {
    return "RP Spends / Unredeemed Points";
  }
  if (benefitId.startsWith(rpRedeemedBenefitPrefix)) return "RP Spends / Redeemed Value";
  return "Card Benefits";
}

function getCardBenefitRecords(card) {
  const records = (card?.benefits || [])
    .filter((benefit) => toNumber(benefit.amount) !== 0)
    .map((benefit) => ({
      benefit,
      amount: toNumber(benefit.amount),
      source: getBenefitSourceLabel(benefit),
    }));

  // Welcome-point redemptions are allocated from RP Spends, but their
  // monetary value is intentionally not stored as a normal card benefit.
  // Add the derived value here so the Net P/L benefits popup shows the same
  // value that is included in the card's Net P/L calculation.
  const welcomeRedeemedValue = getCardPointAllocation(card).welcomeRedeemedValue;
  if (welcomeRedeemedValue > 0) {
    records.push({
      benefit: {
        id: `${rpRedeemedBenefitPrefix}welcome-value-${card.id}`,
        type: "Welcome Benefits Redeemed",
        valueType: "cash",
        label: "Welcome Benefits Redeemed",
      },
      amount: welcomeRedeemedValue,
      source: "RP Spends / Welcome Benefit",
    });
  }

  return records.sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount));
}

function showCardBenefitsPopup(cardId) {
  const modal = document.getElementById("pointsModal");
  const content = document.getElementById("pointsModalContent");
  const title = modal.querySelector("h3");
  const card = state.cards.find((item) => item.id === cardId);
  if (!card) return;

  pointsModalReturnView = "cash";
  const records = getCardBenefitRecords(card);
  const monetaryTotal = records
    .filter(({ benefit }) => !isPointBenefit(benefit))
    .reduce((sum, item) => sum + item.amount, 0);

  modal.classList.add("cash-benefits-modal");
  if (title) title.textContent = `${formatCardName(card)} Benefits`;

  if (!records.length) {
    content.innerHTML = `
      <div class="cash-benefit-popup-empty" style="text-align:center; padding:20px; color:#94a3b8;">
        No benefits recorded for this card
      </div>
    `;
  } else {
    content.innerHTML = `
      <div class="cash-benefit-card-detail-summary">
        <span>${records.length} benefit ${records.length === 1 ? "record" : "records"} from all connected widgets</span>
        <strong>${escapeHtml(formatMoney(monetaryTotal))}</strong>
      </div>
      ${records.map(({ benefit, amount, source }) => `
        <article class="cash-benefit-detail-record">
          <div class="cash-benefit-popup-name">${escapeHtml(benefit.label || benefit.type || "Benefit")}</div>
          <span class="cash-benefit-detail-source">${escapeHtml(source)}${isPointBenefit(benefit) ? " - Points" : " - Monetary"}</span>
          <strong class="cash-benefit-detail-value ${amount < 0 ? "is-loss" : ""}">
            ${escapeHtml(isPointBenefit(benefit) ? formatPoints(amount) : formatMoney(amount))}
          </strong>
        </article>
      `).join("")}
    `;
  }

  modal.style.display = "flex";
}

function renderBenefitsEditor() {
  els.benefitRows.innerHTML = "";

  draftBenefits.forEach((benefit, index) => {
    const welcomePoints = benefit.type === welcomeBenefitPointsType
      ? (toNumber(benefit.pointsAmount) || extractNumericPointsFromBenefitLabel(benefit.label))
      : 0;
    const isMilestonePoints = benefit.type === "Milestone Points";
    const milestonePoints = isMilestonePoints ? getMilestoneBenefitPoints(benefit) : 0;
    const typeOptions = [
      !editableBenefitTypes.includes(benefit.type) && benefit.type
        ? `<option value="${escapeAttribute(benefit.type)}" selected hidden>${escapeHtml(benefit.type)}</option>`
        : "",
      ...editableBenefitTypes.map((type) => `<option value="${escapeHtml(type)}"${benefit.type === type ? " selected" : ""}>${escapeHtml(type)}</option>`),
    ].join("");

    const valueTypeOptions = [
      !editableBenefitValueTypes.some((type) => type.value === benefit.valueType) && benefit.valueType
        ? `<option value="${escapeAttribute(benefit.valueType)}" selected hidden>${escapeHtml(benefit.valueType === "points" ? "Points (Unredeemed)" : benefit.valueType)}</option>`
        : "",
      `<option value=""${!benefit.valueType ? " selected" : ""}></option>`,
      ...editableBenefitValueTypes.map((type) => `<option value="${escapeAttribute(type.value)}"${benefit.valueType === type.value ? " selected" : ""}>${escapeHtml(type.label)}</option>`),
    ].join("");

    const row = document.createElement("div");
    row.className = `benefit-row${benefit.type === welcomeBenefitPointsType ? " has-points-field" : ""}`;
    row.dataset.index = String(index);
    row.setAttribute("data-index", index);
    row.innerHTML = `
      <label class="field benefit-type-field">
        <span>Type</span>
        <select data-benefit-field="type">
          ${typeOptions}
        </select>
      </label>
      <label class="field">
        <span>${isMilestonePoints ? "Milestone description" : "Benefit"}</span>
        <input data-benefit-field="label" type="text" value="${escapeAttribute(benefit.label)}" placeholder="${isMilestonePoints ? "e.g. Spend milestone reached" : "e.g. 5000 Pts / Amazon Voucher"}" autocomplete="off" />
      </label>
      ${isMilestonePoints ? "" : `
        <label class="field">
          <span>Value type</span>
          <select data-benefit-field="valueType">
            ${valueTypeOptions}
          </select>
        </label>
      `}
      <label class="field">
        <span>${isMilestonePoints ? "Points to add" : "Value"}</span>
        <input data-benefit-field="amount" type="number" min="0" step="any" inputmode="decimal" value="${isMilestonePoints ? milestonePoints || "" : benefit.amount || ""}" placeholder="${isMilestonePoints ? "Enter milestone points" : "0.00"}" />
      </label>
      ${benefit.type === welcomeBenefitPointsType ? `
        <label class="field benefit-points-field">
          <span>Points</span>
          <input data-benefit-field="pointsAmount" type="number" min="0" step="any" inputmode="decimal" value="${welcomePoints || ""}" placeholder="Welcome points" />
        </label>
      ` : ""}
      <button class="icon-button subtle" type="button" data-remove-benefit="${index}" title="Remove benefit" aria-label="Remove benefit">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14" />
        </svg>
      </button>
    `;
    els.benefitRows.appendChild(row);
  });
}

function renderCards() {
  const cards = getFilteredCards();
  els.cardsTable.innerHTML = "";

  // No cards at all
  if (!state.cards.length) {
    els.cardsTable.appendChild(createEmptyState("No cards in portfolio", "Add your first card or load the example portfolio."));
    removeLoadMore();
    return;
  }

  // No matches after filtering/search
  if (!cards.length) {
    els.cardsTable.appendChild(createEmptyState("No matching cards", "Adjust search, status, or sort filters."));
    removeLoadMore();
    return;
  }

  const head = document.createElement("div");
  head.className = "table-head";
  head.innerHTML = `
    <span>Card Details</span>
    <span>Fees</span>
    <span>Value & Points</span>
    <span>Net</span>
    <span>Status</span>
    <span></span>
  `;
  els.cardsTable.appendChild(head);

  // Determine how many cards to render initially.
  // If user has typed a search, show all matching cards so search finds hidden items.
  const shouldShowAll = Boolean(state.search && state.search.trim() !== "");
  const visibleCount = shouldShowAll ? cards.length : (cardsAllExpanded ? cards.length : INITIAL_VISIBLE_CARDS);

  // Render only the visible subset
  cards.slice(0, visibleCount).forEach((card) => {
    const totals = getCardTotals(card);
    const status = getStatus(totals.net);
    const netColor = totals.net > 0 ? "#10b981" : "#ef4444";
    
    const isBusiness = card.notes && card.notes.toUpperCase() === "E";
    const isPersonal = card.notes && card.notes.toUpperCase() === "F";
    
    const feeBreakdown = formatFeeBreakdown(card);
    const meta = [
      card.issuer,
      card.memberSince && `Member since: ${formatMonthYear(card.memberSince)}`,
      feeBreakdown,
    ]
      .filter(Boolean)
      .join(" | ");
    const row = document.createElement("article");
    row.className = `card-row ${card.isGreyedOut ? "greyed-out" : ""}`;
    if (card.isGreyedOut) row.style.opacity = "0.4";
    row.innerHTML = `
      <div class="card-name">
        <div style="display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap;">
          <strong>${escapeHtml(card.name || "Untitled card")}</strong>
          <span class="card-meta" style="margin-top: 0;">${escapeHtml(meta || "Issuer not set")}</span>
          ${isBusiness ? `<span class="status-pill loss" style="font-size: 10px; padding: 1px 6px; margin-left: 4px;">Business</span>` : ''}
          ${isPersonal ? `<span class="status-pill profit" style="font-size: 10px; padding: 1px 6px; margin-left: 4px;">Personal</span>` : ''}
        </div>
        ${formatCardBenefitsHtml(card)}
      </div>
      <div class="money-cell">
        <span class="cell-label">Fees</span>
        <strong>${formatMoney(totals.fees)}</strong>
      </div>
      <div class="money-cell">
        <span class="cell-label">Value/Points</span>
        ${formatBenefitSplitHtml(
          totals.benefits,
          getCardUnredeemedPoints(card),
          getCardPointAllocation(card).redeemedPoints
        )}
      </div>
      <div class="money-cell">
        <span class="cell-label">Net</span>
        <strong class="card-net-value ${status.key}" style="color: ${netColor}">${formatMoney(totals.net)}</strong>
      </div>
      <span class="status-pill ${status.key}">${status.label}</span>
      <div class="row-actions">
        <button class="icon-button subtle" type="button" data-action="toggle-grey" data-id="${escapeAttribute(card.id)}" title="Mute/Unmute card" aria-label="Mute card">
          <svg viewBox="0 0 24 24" aria-hidden="true" style="fill: ${card.isGreyedOut ? "#94a3b8" : "none"}; stroke: currentColor;">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/><line x1="1" y1="1" x2="23" y2="23" style="display: ${card.isGreyedOut ? "block" : "none"}"/>
          </svg>
        </button>
        <button class="icon-button subtle" type="button" data-action="edit" data-id="${escapeAttribute(card.id)}" title="Edit card" aria-label="Edit card">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </svg>
        </button>
        <button class="icon-button subtle" type="button" data-action="duplicate" data-id="${escapeAttribute(card.id)}" title="Duplicate card" aria-label="Duplicate card">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 8h10v12H8zM6 16H4V4h12v2" />
          </svg>
        </button>
        <button class="icon-button subtle" type="button" data-action="delete" data-id="${escapeAttribute(card.id)}" title="Delete card" aria-label="Delete card">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" />
          </svg>
        </button>
      </div>
    `;
    els.cardsTable.appendChild(row);
  });

  // If not showing all and there are more cards, render a Load more button
  if (!shouldShowAll && !cardsAllExpanded && cards.length > visibleCount) {
    renderLoadMore(cards.length - visibleCount);
  } else {
    removeLoadMore();
  }
}

function renderLoadMore(remaining) {
  removeLoadMore();
  const container = document.createElement('div');
  container.id = 'loadMoreContainer';
  container.style.cssText = 'display:flex; justify-content:center; padding:12px 0;';
  const btn = document.createElement('button');
  btn.className = 'ghost-button';
  btn.type = 'button';
  btn.textContent = `Load more (${remaining})`;
  btn.addEventListener('click', async () => {
    btn.disabled = true;
    btn.textContent = 'Loading...';
    // expand and re-render (we already have the full data in `state.cards`)
    cardsAllExpanded = true;
    renderCards();
  });
  container.appendChild(btn);
  els.cardsTable.parentNode?.insertBefore(container, els.cardsTable.nextSibling);
}

function removeLoadMore() {
  const existing = document.getElementById('loadMoreContainer');
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
}

// Generic helpers for other tables (swipes, lounge)
function renderLoadMoreIn(containerEl, remaining, onExpand) {
  if (!containerEl) return;
  removeLoadMoreIn(containerEl);
  const container = document.createElement('div');
  container.className = 'load-more-container';
  container.style.cssText = 'display:flex; justify-content:center; padding:12px 0;';
  const btn = document.createElement('button');
  btn.className = 'ghost-button';
  btn.type = 'button';
  btn.textContent = `Load more (${remaining})`;
  btn.addEventListener('click', () => {
    btn.disabled = true;
    btn.textContent = 'Loading...';
    try {
      onExpand && onExpand();
    } finally {
      removeLoadMoreIn(containerEl);
    }
  });
  container.appendChild(btn);
  containerEl.appendChild(container);
}

function removeLoadMoreIn(containerEl) {
  if (!containerEl) return;
  const existing = containerEl.querySelector('.load-more-container');
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
}

function enforceVisibleLimitIn(containerEl, visibleCount, expanded) {
  if (!containerEl) return;
  const rows = Array.from(containerEl.querySelectorAll('.card-row'));
  rows.forEach((row, idx) => {
    if (expanded) {
      row.style.display = '';
    } else {
      row.style.display = idx < visibleCount ? '' : 'none';
    }
  });
}

function renderCategories() {
  const totalsByCategory = new Map(benefitTypes.map((type) => [type, { cash: 0, points: 0 }]));
  state.cards.forEach((card) => {
    card.benefits.forEach((benefit) => {
      const current = totalsByCategory.get(benefit.type) || { cash: 0, points: 0 };
      if (isPointBenefit(benefit)) {
        current.points += toNumber(benefit.amount);
      } else {
        current.cash += toNumber(benefit.amount);
      }
      totalsByCategory.set(benefit.type, current);
    });
  });

  const rows = Array.from(totalsByCategory.entries())
    .filter(([, total]) => total.cash > 0 || total.points > 0)
    .sort((a, b) => b[1].cash - a[1].cash || b[1].points - a[1].points);
  const grandCashTotal = rows.reduce((sum, [, total]) => sum + total.cash, 0);
  const grandPointsTotal = rows.reduce((sum, [, total]) => sum + total.points, 0);
  els.categoryTotal.textContent = formatMixedValue(grandCashTotal, grandPointsTotal);
  els.categoryBars.innerHTML = "";

  if (!rows.length) {
    els.categoryBars.appendChild(createEmptyState("No benefit value yet", "Benefit categories appear after saving card benefits."));
    return;
  }

  const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#06b6d4"];
  let currentPercent = 0;
  const linearParts = [];

  const chartContainer = document.createElement("div");
  chartContainer.className = "benefits-chart-container";
  chartContainer.style.display = "flex";
  chartContainer.style.flexDirection = "column";
  chartContainer.style.alignItems = "center";
  chartContainer.style.gap = "24px";
  chartContainer.style.padding = "20px 0";

  const legendContainer = document.createElement("div");
  legendContainer.style.cssText = "width:100%; display:flex; flex-wrap:wrap; gap:12px 20px; justify-content:center; margin-top:8px;";

  rows.forEach(([type, total], i) => {
    const color = colors[i % colors.length];
    const share = grandCashTotal ? (total.cash / grandCashTotal) * 100 : (1 / rows.length) * 100;
    
    linearParts.push(`${color} ${currentPercent}% ${currentPercent + share}%`);
    currentPercent += share;

    const item = document.createElement("div");
    item.style.cssText = "display:flex; align-items:center; gap:8px; font-size:13px;";
    item.innerHTML = `
      <div style="display:flex; align-items:center; gap:10px;">
        <i style="width:12px; height:12px; border-radius:2px; background:${color}; display:inline-block;"></i>
        <span style="color:#94a3b8;">${escapeHtml(type)}</span>
      </div>
      <strong style="color:#f8fafc;">${escapeHtml(formatMixedValue(total.cash, total.points))}</strong>
    `;
    legendContainer.appendChild(item);
  });

  const bar = document.createElement("div");
  bar.style.width = "100%";
  bar.style.height = "12px";
  bar.style.borderRadius = "6px";
  bar.style.position = "relative";
  bar.style.background = `linear-gradient(to right, ${linearParts.join(", ")})`;
  bar.style.boxShadow = "inset 0 1px 3px rgba(0,0,0,0.3)";
  bar.style.border = "1px solid rgba(255,255,255,0.05)";

  bar.addEventListener("mousemove", (e) => {
    const rect = bar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width) * 100;

    let cumulativePercent = 0;
    let found = false;

    rows.forEach(([type, total]) => {
      const share = grandCashTotal ? (total.cash / grandCashTotal) * 100 : (1 / rows.length) * 100;
      const endRange = cumulativePercent + share;

      if (percent >= cumulativePercent && percent < endRange) {
        const valueText = formatMixedValue(total.cash, total.points);
        const shareText = share.toFixed(1);
        bar.title = `${type}: ${valueText} (${shareText}%)`;
        found = true;
      }
      cumulativePercent += share;
    });
    if (!found) bar.title = "";
  });

  chartContainer.appendChild(bar);
  chartContainer.appendChild(legendContainer);
  els.categoryBars.appendChild(chartContainer);
}

function getFilteredCards() {
  return state.cards
    .filter((card) => {
      const totals = getCardTotals(card);
      const status = getStatus(totals.net).key;
      const matchesText = [card.name, card.issuer, card.notes].join(" ").toLowerCase().includes(state.search);
      const matchesStatus = state.statusFilter === "all" || state.statusFilter === status;
      return matchesText && matchesStatus;
    })
    .sort((a, b) => {
      const totalsA = getCardTotals(a);
      const totalsB = getCardTotals(b);
      if (state.sort === "netDesc") return (totalsB.net || 0) - (totalsA.net || 0);
      if (state.sort === "netAsc") return (totalsA.net || 0) - (totalsB.net || 0);
      if (state.sort === "feeDesc") return (totalsB.fees || 0) - (totalsA.fees || 0);
      if (state.sort === "benefitDesc") return (totalsB.benefits || 0) - (totalsA.benefits || 0);
      if (state.sort === "pointsDesc") return (totalsB.points || 0) - (totalsA.points || 0);
      if (state.sort === "nameAsc") return (a.name || "").localeCompare(b.name || "");
      return 0;
    });
}

async function saveCardFromForm(event) 
{
  event.preventDefault();
  syncDraftBenefitsFromDom();
  syncStatementCategoryRulesFromDom();
  syncPreviousFeeFromForm();
  syncFutureFeeFromForm();

  const statementBasePoints = toNumber(document.getElementById("statementBasePoints")?.value);
  const statementBaseRateType = document.getElementById("statementBaseRateType")?.value || "points_per_spend";
  const statementBaseSpend = statementBaseRateType === "points_per_spend"
    ? toNumber(document.getElementById("statementBaseSpend")?.value)
    : 0;
  const statementCategoryRules = draftStatementCategoryRules.filter((rule) =>
    rule.match || rule.multiplier > 0 || rule.ratePoints > 0 || rule.capSpend > 0 || rule.capPoints > 0
  );
  if (statementBaseRateType === "points_per_spend" && (statementBasePoints > 0) !== (statementBaseSpend > 0)) {
    showToast("Enter both the base points and spend block, or leave both blank.");
    return;
  }
  if (statementCategoryRules.length && (
    statementBasePoints <= 0
    || (statementBaseRateType === "points_per_spend" && statementBaseSpend <= 0)
  )) {
    showToast("Set a base earning rate before adding category accelerators.");
    return;
  }
  if (statementCategoryRules.some((rule) => !rule.match || (
    rule.rateMode === "fixed_points_per_spend"
      ? rule.ratePoints <= 0 || rule.rateSpend <= 0
      : rule.multiplier < 1
  ))) {
    showToast("Each category rule needs a keyword and either a valid multiplier or fixed points-per-spend rate.");
    return;
  }

  const editingCardId = els.editingId.value;
  const existingCard = editingCardId
    ? state.cards.find((item) => item.id === editingCardId)
    : null;

  const cardBenefits = draftBenefits.filter(
    (benefit) => !isRpRedeemedAutoBenefit(benefit)
      && (benefit.label.trim() || toNumber(benefit.amount) > 0 || toNumber(benefit.pointsAmount) > 0)
  );
  const existingBenefitIds = new Set((existingCard?.benefits || []).map((benefit) => benefit.id));
  const welcomeBenefitAddedAt = new Date().toISOString();
  const savedCardBenefits = cardBenefits.map((benefit) => (
    benefit.type === welcomeBenefitPointsType
      && !existingBenefitIds.has(benefit.id)
      && !benefit.addedAt
      ? { ...benefit, addedAt: welcomeBenefitAddedAt }
      : benefit
  ));

  const card = normalizeCard({
    id: editingCardId || createId(),
    name: els.cardName.value.trim(),
    issuer: els.issuerName.value.trim(),
    axisProgram: isAxisIssuer(els.issuerName.value)
      ? (normalizeAxisProgram(els.axisProgram?.value) || "Cashback")
      : "",
    annualFee: els.annualFee.value,
    taxFee: els.taxFee.value,
    isLtf: !!els.isLtf?.checked,
    isGreyedOut: !!existingCard?.isGreyedOut,
    memberSince: els.memberSince.value.trim(),
    previousAnnualFees: draftPreviousAnnualFees,
    futureAnnualFees: draftFutureAnnualFees,
    targetValue: els.targetValue?.value || "",
    notes: els.notes.value.trim(),
    statementEarningRules: {
      baseRateType: statementBaseRateType,
      basePoints: statementBasePoints,
      baseSpend: statementBaseSpend,
      categories: statementCategoryRules,
      exclusions: String(document.getElementById("statementEarningExclusions")?.value || "")
        .split(/[,\n]/)
        .map((keyword) => keyword.trim())
        .filter(Boolean),
    },
    benefits: savedCardBenefits,
  });

  if (!card.name) {
    showToast("Card name is required.");
    els.cardName.focus();
    return;
  }

  const existingIndex = state.cards.findIndex((item) => item.id === card.id);

  if (existingIndex >= 0) {
    state.cards[existingIndex] = card;
  } else {
    state.cards.push(card);
  }

  syncLoungeBenefitsFromVisits();
  console.log("🔥 Saving to Firebase...", state.cards);

  await saveState();
  showToast(existingIndex >= 0 ? "Card updated." : "Card added.");

  resetForm();
  document.body.classList.remove("card-editor-open");
  render();
}
function handleCardAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const card = state.cards.find((item) => item.id === button.dataset.id);
  if (!card) return;

  if (button.dataset.action === "edit") {
    populateForm(card);
    document.body.classList.add("card-editor-open");
    scrollToPageTop();
    return;
  }

  if (button.dataset.action === "toggle-grey") {
    card.isGreyedOut = !card.isGreyedOut;
    saveState();
    render();
    return;
  }

  if (button.dataset.action === "duplicate") {
    const copy = normalizeCard({
      ...card,
      id: createId(),
      name: `${card.name} copy`,
      benefits: card.benefits.map((benefit) => ({ ...benefit, id: createId() })),
    });
    state.cards.push(copy);
    syncLoungeBenefitsFromVisits();
    saveState();
    render();
    showToast("Card duplicated.");
    return;
  }

  if (button.dataset.action === "delete") {
    const confirmed = confirm(`Delete ${card.name}?`);
    if (!confirmed) return;
    state.cards = state.cards.filter((item) => item.id !== card.id);
    state.swipes = state.swipes.filter((swipe) => swipe.cardId !== card.id);
    state.rpSpends = state.rpSpends.filter((rpSpend) => rpSpend.cardId !== card.id);
    state.loungeVisits = state.loungeVisits.filter((visit) => visit.cardId !== card.id);
    state.loungeCardLimits = state.loungeCardLimits.filter((limit) => limit.cardId !== card.id);
    syncLoungeBenefitsFromVisits();
    if (els.editingId.value === card.id) resetForm();
    saveState();
    render();
    showToast("Card deleted.");
  }
}

function populateForm(card) {
  els.formTitle.textContent = "Edit card";
  els.editingId.value = card.id;
  els.cardName.value = card.name;
  renderIssuerOptions(card.issuer);
  els.axisProgram.value = getAxisProgram(card) === "Cashback" ? "" : getAxisProgram(card);
  updateAxisProgramField();
  els.annualFee.value = card.annualFee || "";
  els.taxFee.value = card.taxFee || "";
  if (els.isLtf) {
    els.isLtf.checked = !!card.isLtf;
  }
  els.memberSince.value = card.memberSince || "";
  if (els.previousFeeDate) {
    els.previousFeeDate.value = "";
  }
  els.prevYearFee.value = "";
  draftPreviousAnnualFees = Array.isArray(card.previousAnnualFees)
    ? card.previousAnnualFees.map((fee) => ({ ...fee }))
    : [];
  draftFutureAnnualFees = Array.isArray(card.futureAnnualFees)
    ? card.futureAnnualFees.map((fee) => ({ ...fee }))
    : [];
  toggleFutureFeeFields(true);
  if (els.futureFeeDate) {
    els.futureFeeDate.value = "";
  }
  if (els.futureAnnualFee) {
    els.futureAnnualFee.value = "";
  }
  if (els.targetValue) {
    els.targetValue.value = card.targetValue || "";
  }
  els.notes.value = card.notes;
  const statementRules = normalizeStatementEarningRules(card.statementEarningRules);
  document.getElementById("statementBaseRateType").value = statementRules.baseRateType;
  document.getElementById("statementBasePoints").value = statementRules.basePoints || "";
  document.getElementById("statementBaseSpend").value = statementRules.baseSpend || "";
  updateStatementBaseRateFields();
  document.getElementById("statementEarningExclusions").value = statementRules.exclusions.join(", ");
  draftStatementCategoryRules = statementRules.categories.map((rule) => ({ ...rule }));
  renderStatementCategoryRuleDrafts();

  // ✅ set benefits FIRST
  draftBenefits = Array.isArray(card.benefits) && card.benefits.length > 0
    ? card.benefits
      .filter((benefit) => !isRpRedeemedAutoBenefit(benefit))
      .map((b) => ({ ...b, id: b.id || createId() }))
    : [];

  // ✅ THEN render
  renderBenefitsEditor();

  // ✅ THEN toggle fee field (no sync inside it)
  togglePreviousFeeField();
}

function resetForm() {
  els.formTitle.textContent = "Add card";
  els.editingId.value = "";
  els.cardForm.reset();
  renderIssuerOptions("");
  draftBenefits = [];
  draftStatementCategoryRules = [];
  draftPreviousAnnualFees = [];
  renderBenefitsEditor();
  document.getElementById("statementBasePoints").value = "";
  document.getElementById("statementBaseSpend").value = "";
  updateStatementBaseRateFields();
  document.getElementById("statementEarningExclusions").value = "";
  renderStatementCategoryRuleDrafts();
  togglePreviousFeeField();
  toggleFutureFeeFields(false);
}

function addBenefitDraft() {
  syncDraftBenefitsFromDom();
  draftBenefits.push(createBlankBenefit());
  renderBenefitsEditor();
}

function renderStatementCategoryRuleDrafts() {
  const container = document.getElementById("statementEarningRuleRows");
  if (!container) return;

  container.innerHTML = draftStatementCategoryRules.map((rule, index) => `
    <div class="statement-earning-rule" data-statement-rule-index="${index}">
      <label class="field">
        <span>Category / keyword</span>
        <input type="text" data-statement-rule-field="match" value="${escapeAttribute(rule.match)}" placeholder="e.g. dining, restaurants" />
      </label>
      <label class="field">
        <span>Rule type</span>
        <select data-statement-rule-field="rateMode">
          <option value="multiplier"${rule.rateMode !== "fixed_points_per_spend" ? " selected" : ""}>Multiplier</option>
          <option value="fixed_points_per_spend"${rule.rateMode === "fixed_points_per_spend" ? " selected" : ""}>Fixed points per spend block</option>
        </select>
      </label>
      <label class="field statement-rule-multiplier-field"${rule.rateMode === "fixed_points_per_spend" ? " hidden" : ""}>
        <span>Multiplier</span>
        <input type="number" min="1" step="0.000000000000001" inputmode="decimal" data-statement-rule-field="multiplier" value="${rule.multiplier || ""}" placeholder="e.g. 5" />
      </label>
      <label class="field statement-rule-fixed-field"${rule.rateMode !== "fixed_points_per_spend" ? " hidden" : ""}>
        <span>Points in block</span>
        <input type="number" min="0.01" step="0.01" inputmode="decimal" data-statement-rule-field="ratePoints" value="${rule.ratePoints || ""}" placeholder="e.g. 1" />
      </label>
      <label class="field statement-rule-fixed-field"${rule.rateMode !== "fixed_points_per_spend" ? " hidden" : ""}>
        <span>Spend block (INR)</span>
        <input type="number" min="0.01" step="0.01" inputmode="decimal" data-statement-rule-field="rateSpend" value="${rule.rateSpend || ""}" placeholder="e.g. 100" />
      </label>
      <fieldset class="statement-rule-mode"${rule.rateMode === "fixed_points_per_spend" ? " hidden" : ""}>
        <legend>Reward calculation</legend>
        <label><input type="radio" name="statement-rule-mode-${index}" value="base_plus_accelerated" data-statement-rule-field="earningMode"${(rule.earningMode || "base_plus_accelerated") === "base_plus_accelerated" ? " checked" : ""} /> Base + accelerated</label>
        <label><input type="radio" name="statement-rule-mode-${index}" value="base" data-statement-rule-field="earningMode"${rule.earningMode === "base" ? " checked" : ""} /> Base</label>
        <label><input type="radio" name="statement-rule-mode-${index}" value="accelerated" data-statement-rule-field="earningMode"${rule.earningMode === "accelerated" ? " checked" : ""} /> Accelerated</label>
      </fieldset>
      <label class="field">
        <span>Spend cap (INR)</span>
        <input type="number" min="0" step="0.01" data-statement-rule-field="capSpend" value="${rule.capSpend || ""}" placeholder="No cap" />
      </label>
      <label class="field">
        <span class="statement-rule-cap-label">${rule.rateMode === "fixed_points_per_spend" ? "Fixed-rate point cap" : "Bonus-point cap"}</span>
        <input type="number" min="0" step="1" data-statement-rule-field="capPoints" value="${rule.capPoints || ""}" placeholder="No cap" />
      </label>
      <label class="field">
        <span>Cap reset period</span>
        <select data-statement-rule-field="capPeriod">
          <option value="statement"${rule.capPeriod === "statement" ? " selected" : ""}>Statement period</option>
          <option value="month"${rule.capPeriod === "month" ? " selected" : ""}>Calendar month</option>
          <option value="year"${rule.capPeriod === "year" ? " selected" : ""}>Calendar year</option>
        </select>
      </label>
      <button type="button" class="ghost-button" data-remove-statement-rule="${index}" aria-label="Remove category earning rule">Remove</button>
    </div>
  `).join("");
}

function updateStatementBaseRateFields() {
  const rateType = document.getElementById("statementBaseRateType")?.value || "points_per_spend";
  const percentRate = rateType === "percent_of_spend";
  const spendField = document.getElementById("statementBaseSpendField");
  const pointsLabel = document.getElementById("statementBasePointsLabel");
  if (spendField) spendField.hidden = percentRate;
  if (pointsLabel) pointsLabel.textContent = percentRate ? "Rate (% of spend)" : "Points in block";
}

function syncStatementCategoryRulesFromDom() {
  const container = document.getElementById("statementEarningRuleRows");
  if (!container) return;
  draftStatementCategoryRules = Array.from(container.querySelectorAll(".statement-earning-rule")).map((row) => ({
    ...draftStatementCategoryRules[Number(row.dataset.statementRuleIndex)],
    match: row.querySelector('[data-statement-rule-field="match"]')?.value.trim() || "",
    rateMode: row.querySelector('[data-statement-rule-field="rateMode"]')?.value || "multiplier",
    multiplier: toNumber(row.querySelector('[data-statement-rule-field="multiplier"]')?.value),
    ratePoints: row.querySelector('[data-statement-rule-field="rateMode"]')?.value === "fixed_points_per_spend"
      ? toNumber(row.querySelector('[data-statement-rule-field="ratePoints"]')?.value)
      : draftStatementCategoryRules[Number(row.dataset.statementRuleIndex)]?.ratePoints || 0,
    rateSpend: row.querySelector('[data-statement-rule-field="rateMode"]')?.value === "fixed_points_per_spend"
      ? toNumber(row.querySelector('[data-statement-rule-field="rateSpend"]')?.value)
      : draftStatementCategoryRules[Number(row.dataset.statementRuleIndex)]?.rateSpend || 0,
    earningMode: row.querySelector('[data-statement-rule-field="earningMode"]:checked')?.value || "base_plus_accelerated",
    capSpend: toNumber(row.querySelector('[data-statement-rule-field="capSpend"]')?.value),
    capPoints: toNumber(row.querySelector('[data-statement-rule-field="capPoints"]')?.value),
    capPeriod: row.querySelector('[data-statement-rule-field="capPeriod"]')?.value || "statement",
  }));
}

function addStatementCategoryRule() {
  syncStatementCategoryRulesFromDom();
  draftStatementCategoryRules.push({ id: createId(), match: "", rateMode: "multiplier", multiplier: 1, ratePoints: 0, rateSpend: 0, earningMode: "base_plus_accelerated", capSpend: 0, capPoints: 0, capPeriod: "statement" });
  renderStatementCategoryRuleDrafts();
}

function updateStatementCategoryRule(event) {
  const input = event.target.closest("[data-statement-rule-field]");
  const row = input?.closest(".statement-earning-rule");
  const index = Number(row?.dataset.statementRuleIndex);
  if (!input || !Number.isInteger(index) || !draftStatementCategoryRules[index]) return;

  const field = input.dataset.statementRuleField;
  draftStatementCategoryRules[index][field] = ["match", "rateMode", "capPeriod", "earningMode"].includes(field)
    ? input.value
    : toNumber(input.value);
  if (field === "rateMode") {
    const fixedRate = input.value === "fixed_points_per_spend";
    row.querySelector(".statement-rule-multiplier-field").hidden = fixedRate;
    row.querySelectorAll(".statement-rule-fixed-field").forEach((fieldLabel) => { fieldLabel.hidden = !fixedRate; });
    row.querySelector(".statement-rule-mode").hidden = fixedRate;
    row.querySelector(".statement-rule-cap-label").textContent = fixedRate ? "Fixed-rate point cap" : "Bonus-point cap";
  }
}

function removeStatementCategoryRule(event) {
  const button = event.target.closest("[data-remove-statement-rule]");
  if (!button) return;
  syncStatementCategoryRulesFromDom();
  draftStatementCategoryRules.splice(Number(button.dataset.removeStatementRule), 1);
  renderStatementCategoryRuleDrafts();
}

function updateDraftBenefit(event) {
  const fieldEl = event.target.closest("[data-benefit-field]");
  if (!fieldEl) return;

  const row = fieldEl.closest(".benefit-row");
  const index = Number(row?.dataset.index);
  if (!Number.isInteger(index) || !draftBenefits[index]) return;

  const fieldName = fieldEl.dataset.benefitField;
  draftBenefits[index][fieldName] = ["amount", "pointsAmount"].includes(fieldName)
    ? toNumber(fieldEl.value)
    : fieldEl.value;

  if (fieldName === "type") {
    if (draftBenefits[index].type === welcomeBenefitPointsType) {
      draftBenefits[index].valueType = "cash";
    } else if (draftBenefits[index].type === "Milestone Points") {
      draftBenefits[index].valueType = "points";
    } else if (draftBenefits[index].type === "Milestone Voucher") {
      draftBenefits[index].valueType = "cash";
    }
    renderBenefitsEditor();
  }
}

function removeBenefitDraft(event) {
  const button = event.target.closest("[data-remove-benefit]");
  if (!button) return;

  syncDraftBenefitsFromDom();
  const index = Number(button.dataset.removeBenefit);
  draftBenefits.splice(index, 1);
  renderBenefitsEditor();
}

function syncDraftBenefitsFromDom() {
  draftBenefits = Array.from(els.benefitRows.querySelectorAll(".benefit-row")).map((row) => {
    const type = row.querySelector('[data-benefit-field="type"]').value;
    const valueTypeField = row.querySelector('[data-benefit-field="valueType"]');
    const valueType = valueTypeField?.value
      || (type === "Milestone Points" ? "points" : type === "Milestone Voucher" ? "cash" : "");
    const label = row.querySelector('[data-benefit-field="label"]').value.trim();
    const amount = toNumber(row.querySelector('[data-benefit-field="amount"]').value);
    const pointsField = row.querySelector('[data-benefit-field="pointsAmount"]');
    return {
      ...draftBenefits[Number(row.dataset.index)],
      id: draftBenefits[Number(row.dataset.index)]?.id || createId(),
      type,
      valueType,
      label,
      amount,
      pointsAmount: pointsField
        ? toNumber(pointsField.value)
        : toNumber(draftBenefits[Number(row.dataset.index)]?.pointsAmount),
    };
  });
}

function exportPortfolio() {
  const payload = {
    exportedAt: new Date().toISOString(),
    currency: state.currency,
    cards: state.cards,
    swipes: state.swipes,
    rpSpends: state.rpSpends,
    pprManualPoints: state.pprManualPoints,
    pprPartnerTransfers: state.pprPartnerTransfers,
    loungeVisits: state.loungeVisits,
    loungeCardLimits: state.loungeCardLimits,
    intlTravelTrips: state.intlTravelTrips,
    interestLedger: state.interestLedger,
    incomeBanks: state.incomeBanks,
    activityLog: state.activityLog,
    aiTrainer: state.aiTrainer,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `credit-card-portfolio-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Portfolio exported.");
}

function importPortfolio(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result));
      if (!Array.isArray(data.cards)) throw new Error("Missing cards");

      state.currency = data.currency || state.currency;
      state.cards = data.cards.map(normalizeCard);
      state.swipes = (data.swipes || []).map(normalizeSwipe);
      state.rpSpends = (data.rpSpends || []).map(normalizeRpSpend);
      state.pprManualPoints = (data.pprManualPoints || data.manualPprPoints || []).map(normalizePprManualPoint);
      state.pprPartnerTransfers = (data.pprPartnerTransfers || []).map(normalizePprPartnerTransfer);
      state.loungeVisits = (data.loungeVisits || []).map(normalizeLoungeVisit);
      state.loungeCardLimits = (data.loungeCardLimits || data.loungeLimits || []).map(normalizeLoungeCardLimit);
      state.intlTravelTrips = (data.intlTravelTrips || data.intlTrips || []).map(normalizeIntlTravelTrip);
      state.interestLedger = (data.interestLedger || data.incomeLedger || []).map(normalizeIncomeLedgerEntry).filter(Boolean);
      state.incomeBanks = normalizeIncomeBanks(data.incomeBanks, state.interestLedger);
      state.activityLog = (data.activityLog || []).map(normalizeActivityEntry).filter(Boolean);
      if (data.aiTrainer) state.aiTrainer = normalizeAiTrainer(data.aiTrainer);
      migrateLegacyPointsRedeemedBenefitsToRpSpends();
      removeDuplicateLegacyRpSpends();
      ensureWelcomeBenefitPointFields();
      syncLoungeBenefitsFromVisits();
      if (!state.activityLog.length) state.activityLog = buildInitialActivityLog();
      const importedAt = new Date().toISOString();
      state.activityLog = [
        ...Object.keys(widgetActivityMeta).map((widget) => createActivityEntry(widget, "updated", `Imported ${widgetActivityMeta[widget].title} records.`, importedAt)),
        ...state.activityLog,
      ].slice(0, 500);
      activitySnapshot = createActivitySnapshot();
      saveState({ skipActivity: true });
      resetForm();
      render();
      showToast("Portfolio imported.");
    } catch (error) {
      showToast("Import failed. Use a portfolio JSON export.");
    } finally {
      els.importFile.value = "";
    }
  };
  reader.readAsText(file);
}



function applyRealtimePortfolioData(data) {
  state.currency = data.currency || "INR";
  state.cards = (data.cards || []).map(normalizeCard);
  state.swipes = (data.swipes || []).map(normalizeSwipe);
  state.rpSpends = (data.rpSpends || []).map(normalizeRpSpend);
  state.pprManualPoints = (data.pprManualPoints || data.manualPprPoints || []).map(normalizePprManualPoint);
  state.pprPartnerTransfers = (data.pprPartnerTransfers || []).map(normalizePprPartnerTransfer);
  state.loungeVisits = (data.loungeVisits || []).map(normalizeLoungeVisit);
  state.loungeCardLimits = (data.loungeCardLimits || data.loungeLimits || []).map(normalizeLoungeCardLimit);
  state.intlTravelTrips = (data.intlTravelTrips || data.intlTrips || []).map(normalizeIntlTravelTrip);
  state.interestLedger = (data.interestLedger || data.incomeLedger || []).map(normalizeIncomeLedgerEntry).filter(Boolean);
  state.incomeBanks = normalizeIncomeBanks(data.incomeBanks, state.interestLedger);
  state.investments = (data.investments || []).map(normalizeInvestmentEntry).filter(Boolean);
  state.investmentCompanies = normalizeInvestmentCompanies(data.investmentCompanies, state.investments);
  state.activityLog = (data.activityLog || []).map(normalizeActivityEntry).filter(Boolean);
  state.aiTrainer = normalizeAiTrainer(data.aiTrainer);
  migrateLegacyPointsRedeemedBenefitsToRpSpends();
  removeDuplicateLegacyRpSpends();
  ensureWelcomeBenefitPointFields();
  syncLoungeBenefitsFromVisits();
  if (!state.activityLog.length) state.activityLog = buildInitialActivityLog();
  activitySnapshot = createActivitySnapshot();
  markPortfolioFieldsSynced(createPersistentStateSnapshot());
}

function applyDeferredRealtimeUpdate() {
  if (!deferredRealtimeData || pendingPortfolioSaves > 0 || activeSaveOperations.size > 0) return;
  const data = deferredRealtimeData;
  deferredRealtimeData = null;
  applyRealtimePortfolioData(data);
  if (appIsReady) render();
}

function startRealtimeSync() {
  stopRealtimeSync?.();
  const { onSnapshot } = window.firebaseFns;
  if (typeof onSnapshot !== "function") {
    console.error("Real-time portfolio sync is unavailable.");
    return;
  }

  stopRealtimeSync = onSnapshot(getPortfolioDocumentRef(), (snap) => {
    if (!snap.exists()) return;
    const data = snap.data();
    if (pendingPortfolioSaves > 0 || activeSaveOperations.size > 0) {
      deferredRealtimeData = data;
      return;
    }
    applyRealtimePortfolioData(data);
    console.log("🔄 Real-time portfolio update received");
    if (appIsReady) render();
  }, (error) => {
    console.error("Real-time portfolio sync failed", error);
  });
}

function getTotals(cards) {
  return cards.reduce(
    (totals, card) => {
      const cardTotals = getCardTotals(card);
      totals.fees += cardTotals.fees;
      totals.benefits += cardTotals.benefits;
      totals.grossCashBenefits += cardTotals.grossCashBenefits;
      totals.cashBenefitsNet += cardTotals.cashBenefitNet;
      totals.points += cardTotals.points;
      totals.net += cardTotals.net;
      totals.surplus += Math.max(0, cardTotals.net);
      totals.deficit += Math.max(0, -cardTotals.net);
      totals.benefitCount += card.benefits.length;
      totals.cashBenefitCount += cardTotals.cashBenefitCount;
      totals.pointBenefitCount += cardTotals.pointBenefitCount;
      return totals;
    },
    {
      fees: 0,
      benefits: 0,
      grossCashBenefits: 0,
      cashBenefitsNet: 0,
      points: 0,
      net: 0,
      surplus: 0,
      deficit: 0,
      benefitCount: 0,
      cashBenefitCount: 0,
      pointBenefitCount: 0,
    }
  );
}

function getCardTotals(card) {
  const cache = getRenderCacheMap("cardTotals");
  if (cache && card?.id && cache.has(card.id)) return cache.get(card.id);

  let fees = toNumber(card.annualFee) + toNumber(card.taxFee) + getPreviousAnnualFeeTotal(card) + getFutureAnnualFeeTotal(card);

  const benefits = card.benefits.reduce((sum, benefit) => (isPointBenefit(benefit) ? sum : sum + toNumber(benefit.amount)), 0);
  // RP Spend monetary values are split between Welcome Benefit points and
  // normal points by getCardPointAllocation(). The normal-point portion is
  // already mirrored into the auto "Points Redeemed" benefit above, but the
  // welcome-point portion is intentionally kept out of card.benefits so it
  // cannot be double-counted. Include that portion directly in Net P/L.
  const welcomeRedeemedValue = getCardPointAllocation(card).welcomeRedeemedValue;
  const milestoneRedeemedValue = getCardPointAllocation(card).milestoneRedeemedValue;
  const grossCashBenefits = benefits + welcomeRedeemedValue + milestoneRedeemedValue;
  const cashBenefitNet = grossCashBenefits - fees;
  const points = getCardUnredeemedPoints(card);
  const cashBenefitCount = card.benefits.filter((benefit) => !isPointBenefit(benefit)).length;
  const pointBenefitCount = card.benefits.filter(isPointBenefit).length;
  const totals = {
    fees,
    benefits,
    welcomeRedeemedValue,
    grossCashBenefits,
    cashBenefitNet,
    points,
    cashBenefitCount,
    pointBenefitCount,
    net: cashBenefitNet,
  };

  if (cache && card?.id) cache.set(card.id, totals);
  return totals;
}

function getPreviousAnnualFeeTotal(card) {
  return (card.previousAnnualFees || []).reduce((sum, fee) => sum + toNumber(fee.amount), 0);
}

function getFutureAnnualFeeTotal(card) {
  return (card.futureAnnualFees || []).reduce((sum, fee) => sum + toNumber(fee.amount), 0);
}

function getSwipeTotal() {
  return state.swipes.reduce((sum, swipe) => sum + toNumber(swipe.amount), 0);
}

function getSwipeCategoryTotals() {
  return state.swipes.reduce(
    (totals, swipe) => {
      const category = normalizeSwipeCategory(swipe.category);
      totals[category === "reliance" ? "business" : category] += toNumber(swipe.amount);
      return totals;
    },
    { business: 0, personal: 0 }
  );
}

function getRpSpendPaidValue(rpSpend) {
  return toNumber(rpSpend.pointsValue) +
    toNumber(rpSpend.redemptionCharges) +
    toNumber(rpSpend.cardPaid) +
    toNumber(rpSpend.voucherPaid);
}

function getRpSpendTotalPoints(rpSpend) {
  if (isPartnerProgramRpSpend(rpSpend)) {
    return getPartnerProgramSourcePoints(rpSpend);
  }

  const points = toNumber(rpSpend?.points);
  const redeemedPoints = toNumber(rpSpend?.redeemedPoints);
  const isSplitModel = rpSpend?.redemptionModel === "split-v2" || String(rpSpend?.id || "").startsWith("legacy-");
  return !isSplitModel && redeemedPoints > 0 ? points + redeemedPoints : points;
}

function getRpSpendRemainingPoints(rpSpend) {
  if (isUnredeemedPointsRecord(rpSpend)) {
    return getUnredeemedSourceBalance(rpSpend);
  }

  return Math.max(0, getRpSpendTotalPoints(rpSpend) - getRpSpendRedemptionAmount(rpSpend));
}

function getRpSpendDisplayPoints(rpSpend) {
  if (!rpSpend || isPartnerProgramRpSpend(rpSpend)) {
    return getRpSpendTotalPoints(rpSpend);
  }

  if (isUnredeemedPointsRecord(rpSpend)) {
    const sourceCard = getRpSpendDisplayCard(rpSpend);
    if (sourceCard) {
      const firstSource = getUnredeemedPointsSourceRecord(sourceCard.id);
      const allocation = getCardPointAllocation(sourceCard);
      const isFirstSource = firstSource?.id === rpSpend.id;
      const welcomePoints = isFirstSource ? allocation.welcomeRemainingPoints : 0;
      const milestonePoints = isFirstSource ? allocation.milestoneRemainingPoints : 0;
      return getUnredeemedSourceBalance(rpSpend) + welcomePoints + milestonePoints;
    }
    return getRpSpendRemainingPoints(rpSpend);
  }

  const redeemedPoints = getRpSpendRedemptionAmount(rpSpend);
  if (redeemedPoints > 0) {
    return redeemedPoints;
  }

  const sourceCardId = String(rpSpend.cardId || "").trim();
  if (!sourceCardId) return getRpSpendRemainingPoints(rpSpend);

  let pendingPartnerRedemptions = state.rpSpends
    .filter((item) => isPartnerProgramRpSpend(item)
      && getRpSpendRedeemedSourceCardId(item) === sourceCardId)
    .reduce((sum, item) => sum + getRpSpendTotalPoints(item), 0);

  const sourceRows = state.rpSpends
    .filter((item) => !isPartnerProgramRpSpend(item) && item.cardId === sourceCardId)
    .slice()
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));

  for (const sourceRow of sourceRows) {
    const sourcePoints = getRpSpendRemainingPoints(sourceRow);
    const redeemedFromRow = Math.min(sourcePoints, pendingPartnerRedemptions);
    pendingPartnerRedemptions -= redeemedFromRow;

    if (sourceRow.id === rpSpend.id) {
      return Math.max(0, sourcePoints - redeemedFromRow);
    }
  }

  return getRpSpendRemainingPoints(rpSpend);
}

function getRpUnredeemedBenefitLabels(card) {
  if (!card) return [];
  const allocation = getCardPointAllocation(card);
  const labels = [];
  if (allocation.welcomeRemainingPoints > 0) labels.push("Welcome Benefits");
  if (allocation.milestoneRemainingPoints > 0) labels.push("Milestone Points");
  return labels;
}

function getRpSpendTotal() {
  return state.rpSpends
    .filter(shouldDisplayRpSpendInRewardPoints)
    .reduce((sum, rpSpend) => sum + getRpSpendPaidValue(rpSpend), 0);
}

function getRpPointsUsedTotal() {
  return state.rpSpends
    .filter(shouldDisplayRpSpendInRewardPoints)
    .reduce((sum, rpSpend) => sum + getRpSpendRedemptionAmount(rpSpend), 0);
}

function getRpPointsUsageTotals() {
  const portfolioCardIds = new Set(state.cards.map((card) => String(card.id || "")));
  const totals = {
    spent: 0,
    // Card balances are derived from the full point allocation, so this
    // includes both normal unredeemed points and Welcome Benefit (Points).
    notSpent: state.cards.reduce((sum, card) => sum + getCardUnredeemedPoints(card), 0),
  };

  state.rpSpends.forEach((rpSpend) => {
    if (!shouldDisplayRpSpendInRewardPoints(rpSpend)) return;

    if (isUnredeemedPointsRecord(rpSpend)) {
      // A source record attached to a portfolio card is already included in
      // that card's allocation. Keep standalone/platform records visible too.
      if (!portfolioCardIds.has(getRpSpendRedeemedSourceCardId(rpSpend))) {
        totals.notSpent += getRpSpendRemainingPoints(rpSpend);
      }
      return;
    }

    totals.spent += getRpSpendRedemptionAmount(rpSpend);
  });

  return totals;
}

function getRpPointsReceivedTotal() {
  // Sum pointsReceived per purchase group (one value per purchase),
  // so multiple payment rows don't multiply the same Neucoins.
  const groups = {};
  state.rpSpends.filter(shouldDisplayRpSpendInRewardPoints).forEach((spend) => {
    const pid = spend.purchaseId || spend.id;
    const currentValue = toNumber(spend.pointsReceived || 0);
    if (!groups[pid] || (groups[pid] <= 0 && currentValue > 0)) {
      groups[pid] = currentValue;
    }
  });

  return Object.values(groups).reduce((sum, v) => sum + v, 0);
}

function isPartnerProgramRpSpend(rpSpend) {
  return rpSpend?.cardId === partnerProgramPlatformValue;
}

function shouldDisplayRpSpendInRewardPoints(rpSpend) {
  return !isPartnerProgramRpSpend(rpSpend);
}

function getPartnerProgramSourcePoints(rpSpend) {
  if (!isPartnerProgramRpSpend(rpSpend)) return 0;

  const explicitRedeemedPoints = toNumber(rpSpend?.redeemedPoints);
  if (explicitRedeemedPoints > 0) return explicitRedeemedPoints;

  const points = toNumber(rpSpend?.points);
  const receivedPoints = toNumber(rpSpend?.pointsReceived);
  const ratio = parsePartnerTransferRatio(rpSpend?.partnerTransferRatio);
  if (ratio && receivedPoints > 0) {
    const inferredSourcePoints = (receivedPoints * ratio.from) / ratio.to;
    if (inferredSourcePoints > 0) return inferredSourcePoints;
  }

  return points;
}

function getPartnerProgramPoints(rpSpend) {
  const receivedPoints = toNumber(rpSpend?.pointsReceived || 0);
  if (receivedPoints > 0) return Math.round(receivedPoints);
  const ratio = parsePartnerTransferRatio(rpSpend?.partnerTransferRatio);
  const partnerTransferPoints = getPartnerProgramSourcePoints(rpSpend);
  if (ratio && partnerTransferPoints > 0) {
    return computePartnerTransferPoints(partnerTransferPoints, ratio);
  }
  return partnerTransferPoints;
}

function getPartnerProgramCardDebitPoints(rpSpend, partnerPoints) {
  const points = Math.max(0, toNumber(partnerPoints));
  if (points <= 0) return 0;

  const ratio = parsePartnerTransferRatio(rpSpend?.partnerTransferRatio);
  if (ratio) {
    // Whole-point rounding at transfer time must not create an extra card debit.
    return Math.min(getPartnerProgramSourcePoints(rpSpend), points * (ratio.from / ratio.to));
  }

  // Ratios are normally recorded for partner transfers. For older records
  // without one, use the saved source/partner-point relationship so a partial
  // partner redemption still debits only its matching card share.
  const totalPartnerPoints = getPartnerProgramPoints(rpSpend);
  const totalSourcePoints = getPartnerProgramSourcePoints(rpSpend);
  if (totalPartnerPoints > 0 && totalSourcePoints > 0) {
    return points * (totalSourcePoints / totalPartnerPoints);
  }

  return points;
}

function getPartnerProgramPurchaseEarnedPoints(items = []) {
  const partnerItems = items.filter(isPartnerProgramRpSpend);
  if (!partnerItems.length) return 0;

  // Every partner row is a transfer from one originating card. Sum the
  // resulting partner points row by row so a transfer with an explicit
  // received-points value does not hide later card contributions in the same
  // partner group.
  return partnerItems.reduce((sum, item) => sum + getPartnerProgramPoints(item), 0);
}

function getPprPartnerTransferEntries() {
  return (state.pprPartnerTransfers || [])
    .map(normalizePprPartnerTransfer)
    .filter((transfer) => (
      transfer.sourcePartnerName
      && transfer.destinationPartnerName
      && transfer.sourcePoints > 0
      && transfer.destinationPoints > 0
    ));
}

function getPprSourceTransferredPoints(type, sourceId, excludeTransferId = "") {
  return getPprPartnerTransferEntries().reduce((sum, transfer) => {
    if (transfer.id === excludeTransferId) return sum;
    return sum + transfer.sourceAllocations
      .filter((allocation) => allocation.type === type && allocation.sourceId === sourceId)
      .reduce((allocationSum, allocation) => allocationSum + allocation.points, 0);
  }, 0);
}

function getPprPartnerTransferSources(partnerName = "") {
  const normalizedPartnerName = normalizePprPartnerName(partnerName);
  return getPprPartnerTransferEntries()
    .filter((transfer) => !normalizedPartnerName || normalizePprPartnerName(transfer.destinationPartnerName) === normalizedPartnerName)
    .map((transfer) => {
      const transferredPoints = getPprSourceTransferredPoints("transfer", transfer.id);
      const redeemedPoints = Math.min(transfer.destinationPoints, transfer.redeemedPoints);
      return {
        type: "transfer",
        transfer,
        sourcePoints: transfer.destinationPoints,
        redeemedPoints,
        transferredPoints,
        remainingPoints: Math.max(0, transfer.destinationPoints - redeemedPoints - transferredPoints),
        createdAt: transfer.createdAt || "",
      };
    })
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
}

function slicePprRootLineages(lineages, offsetPoints, selectedPoints) {
  let offset = Math.max(0, toNumber(offsetPoints));
  let remaining = Math.max(0, toNumber(selectedPoints));
  const selected = [];

  (lineages || []).map(normalizePprRootLineage).forEach((lineage) => {
    if (remaining <= 0) return;
    const lineagePoints = Math.max(0, lineage.partnerPoints);
    if (offset >= lineagePoints) {
      offset -= lineagePoints;
      return;
    }

    const available = lineagePoints - offset;
    const points = Math.min(available, remaining);
    const rootPoints = lineagePoints > 0
      ? lineage.rootPoints * (points / lineagePoints)
      : 0;
    selected.push({
      ...lineage,
      id: createId(),
      rootPoints,
      partnerPoints: points,
    });
    remaining -= points;
    offset = 0;
  });

  return selected;
}

function getPprTransferAvailableRootLineages(transfer) {
  const normalized = normalizePprPartnerTransfer(transfer);
  const consumedPoints = normalized.redeemedPoints + getPprSourceTransferredPoints("transfer", normalized.id);
  const remainingPoints = Math.max(0, normalized.destinationPoints - consumedPoints);
  return slicePprRootLineages(normalized.rootLineages, consumedPoints, remainingPoints);
}

function getPprRootSourceLabel(lineage) {
  if (lineage.rootType === "card") {
    const spend = state.rpSpends.find((item) => item.id === lineage.rootId);
    const card = spend ? getCardById(getRpSpendRedeemedSourceCardId(spend)) : null;
    return card ? formatCardName(card) : "Card contribution";
  }
  return "Manual partner points";
}

function getPprTransferTraceLabels(transfer) {
  const traces = new Set();
  normalizePprPartnerTransfer(transfer).rootLineages.forEach((lineage) => {
    const path = lineage.path.length
      ? lineage.path
      : [getPprRootSourceLabel(lineage), transfer.sourcePartnerName, transfer.destinationPartnerName];
    traces.add(path.join(" → "));
  });
  return Array.from(traces);
}

function buildPprRootValueAllocations(rootLineages, totalValue, redemptionId) {
  const roundCurrency = (amount) => Math.round((toNumber(amount) + Number.EPSILON) * 100) / 100;
  const lineages = (rootLineages || []).map(normalizePprRootLineage).filter((item) => item.rootPoints > 0);
  const totalRootPoints = lineages.reduce((sum, item) => sum + item.rootPoints, 0);
  if (totalRootPoints <= 0 || toNumber(totalValue) <= 0) return [];

  let allocatedValue = 0;
  return lineages.map((lineage, index) => {
    const value = index === lineages.length - 1
      ? roundCurrency(totalValue - allocatedValue)
      : roundCurrency(totalValue * (lineage.rootPoints / totalRootPoints));
    allocatedValue = roundCurrency(allocatedValue + value);
    return normalizePprTransferValueAllocation({
      id: createId(),
      redemptionId,
      rootType: lineage.rootType,
      rootId: lineage.rootId,
      rootPoints: lineage.rootPoints,
      value,
      path: lineage.path,
    });
  });
}

function getPprDownstreamValueForRpSpend(spendId) {
  return getPprPartnerTransferEntries().reduce((sum, transfer) => (
    sum + transfer.valueAllocations
      .filter((allocation) => allocation.rootType === "card" && allocation.rootId === spendId)
      .reduce((allocationSum, allocation) => allocationSum + allocation.value, 0)
  ), 0);
}

function getPprTransferUpstreamPartnerNames(partnerName) {
  const upstream = new Set();
  const visit = (name) => {
    const normalizedName = normalizePprPartnerName(name);
    getPprPartnerTransferEntries().forEach((transfer) => {
      if (normalizePprPartnerName(transfer.destinationPartnerName) !== normalizedName) return;
      const sourceKey = normalizePprPartnerName(transfer.sourcePartnerName);
      if (!sourceKey || upstream.has(sourceKey)) return;
      upstream.add(sourceKey);
      visit(transfer.sourcePartnerName);
    });
  };
  visit(partnerName);
  return upstream;
}

function getDependentPprPartnerTransferIds(transferId) {
  const dependentIds = new Set();
  const visit = (sourceId) => {
    getPprPartnerTransferEntries().forEach((transfer) => {
      if (dependentIds.has(transfer.id)) return;
      if (!transfer.sourceAllocations.some((allocation) => allocation.type === "transfer" && allocation.sourceId === sourceId)) return;
      dependentIds.add(transfer.id);
      visit(transfer.id);
    });
  };
  visit(transferId);
  return dependentIds;
}

function getPprPartnerTransferIdsUsingSource(type, sourceId) {
  const ids = new Set();
  getPprPartnerTransferEntries().forEach((transfer) => {
    if (!transfer.sourceAllocations.some((allocation) => allocation.type === type && allocation.sourceId === sourceId)) return;
    ids.add(transfer.id);
    getDependentPprPartnerTransferIds(transfer.id).forEach((id) => ids.add(id));
  });
  return ids;
}

function removePprPartnerTransfersUsingSource(type, sourceId) {
  const ids = getPprPartnerTransferIdsUsingSource(type, sourceId);
  if (!ids.size) return ids;
  state.pprPartnerTransfers = (state.pprPartnerTransfers || []).filter((transfer) => !ids.has(transfer.id));
  return ids;
}

function getPprCardContributionSources(partnerName = "") {
  const normalizedFilter = normalizePprPartnerName(partnerName);
  const sources = [];
  state.rpSpends.forEach((spend, stateIndex) => {
    if (!isPartnerProgramRpSpend(spend)) return;

    const spendPartnerName = String(spend.partnerName || spend.purchasedFrom || "Partner").trim() || "Partner";
    if (normalizedFilter && normalizePprPartnerName(spendPartnerName) !== normalizedFilter) return;

    // A partner transfer is an individual contribution from one originating
    // card. Never re-split it by purchaseId: multiple cards can legitimately
    // share a purchase group, while each row still has its own partner-point
    // balance. Re-splitting here was the reason a partial PPR redemption could
    // consume an entire card contribution.
    const sourcePoints = Math.max(0, getPartnerProgramPoints(spend));
    if (sourcePoints <= 0) return;

    const explicitlyRedeemed = Math.max(0, toNumber(spend.partnerRedeemedPoints));
    // A value entered in RP Spends means that transfer was already redeemed
    // there. PPR-created partial redemptions always carry an explicit point
    // count, including when their monetary value is zero.
    const redeemedPoints = explicitlyRedeemed > 0
      ? Math.min(sourcePoints, explicitlyRedeemed)
      : toNumber(spend.pointsValue) > 0
        ? sourcePoints
        : 0;
    const transferredPoints = Math.min(
      Math.max(0, sourcePoints - redeemedPoints),
      getPprSourceTransferredPoints("card", spend.id)
    );

    sources.push({
      purchaseId: spend.purchaseId || spend.id,
      partnerName: spendPartnerName,
      spend,
      stateIndex,
      sourcePoints,
      redeemedPoints,
      transferredPoints,
      remainingPoints: Math.max(0, sourcePoints - redeemedPoints - transferredPoints),
      createdAt: spend.createdAt || "",
    });
  });

  return sources.sort((a, b) => {
    const dateDifference = new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
    return dateDifference || a.stateIndex - b.stateIndex;
  });
}

function getPprPurchaseGroups() {
  const groups = new Map();

  getPprCardContributionSources().forEach((source) => {
    const groupKey = JSON.stringify([source.purchaseId, normalizePprPartnerName(source.partnerName)]);
    const existing = groups.get(groupKey) || {
      purchaseId: source.purchaseId,
      partnerName: source.partnerName,
      partnerPoints: 0,
      partnerValue: 0,
      partnerRedeemedPoints: 0,
      partnerTransferredPoints: 0,
      latestDate: source.createdAt || "",
    };
    existing.partnerPoints += source.sourcePoints;
    existing.partnerRedeemedPoints += source.redeemedPoints;
    existing.partnerTransferredPoints += source.transferredPoints;
    existing.partnerValue += toNumber(source.spend.pointsValue);
    if (new Date(source.createdAt || 0) > new Date(existing.latestDate || 0)) {
      existing.latestDate = source.createdAt || existing.latestDate;
    }
    groups.set(groupKey, existing);
  });

  return Array.from(groups.values()).map((group) => ({
    ...group,
    partnerRedeemedPoints: Math.min(group.partnerPoints, group.partnerRedeemedPoints),
    partnerTransferredPoints: Math.min(
      Math.max(0, group.partnerPoints - group.partnerRedeemedPoints),
      group.partnerTransferredPoints
    ),
  }));
}

function getPprManualPointEntries() {
  return (state.pprManualPoints || [])
    .map(normalizePprManualPoint)
    .filter((entry) => entry.partnerName && (
      toNumber(entry.points) > 0
      || toNumber(entry.value) > 0
      || entry.notes
      || entry.date
    ));
}

function normalizePprPartnerName(value) {
  return String(value || "").trim().replace(/\s+/g, " ").toLowerCase();
}

function getPprExistingPartnerNames() {
  const names = new Map();
  getPprPurchaseGroups().forEach((group) => {
    const partnerName = String(group.partnerName || "").trim();
    const key = normalizePprPartnerName(partnerName);
    if (key && !names.has(key)) names.set(key, partnerName);
  });
  getPprManualPointEntries().forEach((entry) => {
    const partnerName = String(entry.partnerName || "").trim();
    const key = normalizePprPartnerName(partnerName);
    if (key && !names.has(key)) names.set(key, partnerName);
  });
  getPprPartnerTransferEntries().forEach((transfer) => {
    [transfer.sourcePartnerName, transfer.destinationPartnerName].forEach((partnerName) => {
      const displayName = String(partnerName || "").trim();
      const key = normalizePprPartnerName(displayName);
      if (key && !names.has(key)) names.set(key, displayName);
    });
  });
  return Array.from(names.values()).sort((a, b) => a.localeCompare(b));
}

function getPprPartnerTransferPlan(sourcePartnerName, sourcePoints, ratioFrom, ratioTo, bonusPoints = 0) {
  const normalizedSource = normalizePprPartnerName(sourcePartnerName);
  const requestedPoints = Math.max(0, toNumber(sourcePoints));
  const transferBonusPoints = Math.max(0, Math.trunc(toNumber(bonusPoints)));
  const cardBacked = [];
  const manualBacked = [];
  const directCardBuckets = new Map();

  getPprCardContributionSources(sourcePartnerName)
    .filter((source) => source.remainingPoints > 0)
    .forEach((source) => {
      const card = getCardById(getRpSpendRedeemedSourceCardId(source.spend));
      const cardId = getRpSpendRedeemedSourceCardId(source.spend) || source.spend.id;
      const bucket = directCardBuckets.get(cardId) || [];
      bucket.push({
        type: "card",
        sourceId: source.spend.id,
        points: source.remainingPoints,
        createdAt: source.createdAt,
        rootLineages: [normalizePprRootLineage({
          rootType: "card",
          rootId: source.spend.id,
          rootPoints: getPartnerProgramCardDebitPoints(source.spend, source.remainingPoints),
          partnerPoints: source.remainingPoints,
          path: [card ? formatCardName(card) : "Card contribution", sourcePartnerName],
        })],
      });
      directCardBuckets.set(cardId, bucket);
    });

  directCardBuckets.forEach((bucket) => cardBacked.push(...bucket));

  getPprPartnerTransferSources(sourcePartnerName)
    .filter((source) => source.remainingPoints > 0)
    .forEach((source) => {
      const rootLineages = getPprTransferAvailableRootLineages(source.transfer);
      const contribution = {
        type: "transfer",
        sourceId: source.transfer.id,
        points: source.remainingPoints,
        createdAt: source.createdAt,
        rootLineages,
      };
      if (rootLineages.some((lineage) => lineage.rootType === "card")) cardBacked.push(contribution);
      else manualBacked.push(contribution);
    });

  getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizedSource)
    .forEach((entry) => {
      const transferredPoints = getPprSourceTransferredPoints("manual", entry.id);
      const remainingPoints = Math.max(0, toNumber(entry.points) - toNumber(entry.redeemedPoints) - transferredPoints);
      if (remainingPoints <= 0) return;
      manualBacked.push({
        type: "manual",
        sourceId: entry.id,
        points: remainingPoints,
        createdAt: entry.createdAt || "",
        rootLineages: [normalizePprRootLineage({
          rootType: "manual",
          rootId: entry.id,
          rootPoints: remainingPoints,
          partnerPoints: remainingPoints,
          path: ["Manual points", sourcePartnerName],
        })],
      });
    });

  const byDate = (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
  const contributions = [...cardBacked, ...manualBacked.sort(byDate)];
  const totalAvailablePoints = contributions.reduce((sum, contribution) => sum + contribution.points, 0);
  if (requestedPoints <= 0 || requestedPoints > totalAvailablePoints) {
    return {
      sourcePoints: 0,
      destinationPoints: 0,
      sourceAllocations: [],
      rootLineages: [],
      availablePoints: totalAvailablePoints,
      error: requestedPoints > totalAvailablePoints
        ? `Only ${formatPoints(totalAvailablePoints)} are available in ${sourcePartnerName}.`
        : "Enter the Partner A points to transfer.",
    };
  }

  let remaining = requestedPoints;
  const sourceAllocations = [];
  const selectedRootLineages = [];
  contributions.forEach((contribution) => {
    if (remaining <= 0) return;
    const points = Math.min(contribution.points, remaining);
    if (points <= 0) return;
    sourceAllocations.push(normalizePprTransferSourceAllocation({
      type: contribution.type,
      sourceId: contribution.sourceId,
      points,
    }));
    selectedRootLineages.push(...slicePprRootLineages(contribution.rootLineages, 0, points));
    remaining -= points;
  });

  const convertedPoints = (requestedPoints / ratioFrom) * ratioTo;
  const destinationPoints = convertedPoints + transferBonusPoints;
  const destinationScale = requestedPoints > 0 ? destinationPoints / requestedPoints : 0;
  const rootLineages = selectedRootLineages.map((lineage) => normalizePprRootLineage({
    ...lineage,
    id: createId(),
    partnerPoints: lineage.partnerPoints * destinationScale,
  }));
  const allocatedDestinationPoints = rootLineages.reduce((sum, lineage) => sum + lineage.partnerPoints, 0);
  if (rootLineages.length && Math.abs(allocatedDestinationPoints - destinationPoints) > 0.000001) {
    rootLineages[rootLineages.length - 1].partnerPoints += destinationPoints - allocatedDestinationPoints;
  }

  return {
    sourcePoints: requestedPoints,
    convertedPoints,
    bonusPoints: transferBonusPoints,
    destinationPoints,
    sourceAllocations,
    rootLineages,
    availablePoints: totalAvailablePoints,
  };
}

function getPprPartnerTransferById(transferId) {
  return getPprPartnerTransferEntries().find((transfer) => transfer.id === transferId) || null;
}

function populatePprPartnerTransferDestinations(sourcePartnerName, selectedDestination = "") {
  if (!els.pprPartnerTransferDestinationSelect) return;
  const sourceKey = normalizePprPartnerName(sourcePartnerName);
  const upstreamPartners = getPprTransferUpstreamPartnerNames(sourcePartnerName);
  const options = getPprExistingPartnerNames().filter((partnerName) => {
    const key = normalizePprPartnerName(partnerName);
    return key && key !== sourceKey && !upstreamPartners.has(key);
  });
  const selectedKey = normalizePprPartnerName(selectedDestination);
  const selectedExisting = options.find((partnerName) => normalizePprPartnerName(partnerName) === selectedKey) || "";
  els.pprPartnerTransferDestinationSelect.innerHTML = [
    '<option value="">Select</option>',
    ...options.map((partnerName) => `<option value="${escapeAttribute(partnerName)}">${escapeHtml(partnerName)}</option>`),
  ].join("");
  els.pprPartnerTransferDestinationSelect.value = selectedExisting;
}

function handlePprTransferDestinationSelection() {
  if (!els.pprPartnerTransferDestinationInput || !els.pprPartnerTransferDestinationSelect) return;
  const selected = String(els.pprPartnerTransferDestinationSelect.value || "").trim();
  els.pprPartnerTransferDestinationInput.disabled = Boolean(selected);
  if (selected) els.pprPartnerTransferDestinationInput.value = "";
  renderPprPartnerTransferPreview();
}

function getPprPartnerTransferFormRatio() {
  const rawRatio = String(els.pprPartnerTransferRatioInput?.value || "").trim();
  const match = rawRatio.match(/^(\d+)\s*:\s*(\d+)$/);
  if (!match) return null;
  const ratioFrom = Number(match[1]);
  const ratioTo = Number(match[2]);
  if (!Number.isInteger(ratioFrom) || !Number.isInteger(ratioTo) || ratioFrom <= 0 || ratioTo <= 0) return null;
  return { ratioFrom, ratioTo };
}

function renderPprPartnerTransferPreview() {
  if (!els.pprPartnerTransferPreview) return;
  const sourcePartnerName = String(els.pprPartnerTransferSource?.dataset.partnerName || "").trim();
  const destinationPartnerName = String(
    els.pprPartnerTransferDestinationSelect?.value
    || els.pprPartnerTransferDestinationInput?.value
    || "Partner B"
  ).trim();
  const ratio = getPprPartnerTransferFormRatio();
  const sourcePoints = Math.max(0, toNumber(els.pprPartnerTransferPointsInput?.value));
  const bonusPoints = Math.max(0, toNumber(els.pprPartnerTransferBonusInput?.value));
  const convertedPoints = ratio && sourcePoints > 0
    ? (sourcePoints / ratio.ratioFrom) * ratio.ratioTo
    : 0;
  const destinationPoints = convertedPoints + bonusPoints;
  const monetaryValue = Math.max(0, toNumber(els.pprPartnerTransferValueInput?.value));
  const existingTransfer = pprPartnerTransferEditingId
    ? getPprPartnerTransferById(pprPartnerTransferEditingId)
    : null;
  let sourceAllocations = existingTransfer?.sourceAllocations || [];
  let rootLineages = existingTransfer?.rootLineages || [];
  if (!existingTransfer && ratio && Number.isInteger(sourcePoints) && sourcePoints > 0) {
    const plan = getPprPartnerTransferPlan(
      sourcePartnerName,
      sourcePoints,
      ratio.ratioFrom,
      ratio.ratioTo,
      Number.isInteger(bonusPoints) ? bonusPoints : 0,
    );
    if (!plan.error) {
      sourceAllocations = plan.sourceAllocations;
      rootLineages = plan.rootLineages;
    }
  }
  const cardLabel = (cardId) => {
    const card = getCardById(cardId);
    return card ? formatCardName(card) : "";
  };
  const sourceCardLabels = [...new Set(sourceAllocations
    .filter((allocation) => allocation.type === "card")
    .map((allocation) => cardLabel(getRpSpendDisplayCard(state.rpSpends.find((spend) => spend.id === allocation.sourceId))?.id))
    .filter(Boolean))];
  const destinationCardLabels = [...new Set(rootLineages
    .filter((lineage) => lineage.rootType === "card")
    .map((lineage) => cardLabel(getRpSpendDisplayCard(state.rpSpends.find((spend) => spend.id === lineage.rootId))?.id))
    .filter(Boolean))];
  const cardNotice = [
    sourceCardLabels.length
      ? `Points used from card: ${sourceCardLabels.join(", ")}`
      : "Points used from: partner/manual points",
    monetaryValue > 0
      ? destinationCardLabels.length
        ? `Monetary value added to card: ${destinationCardLabels.join(", ")}`
        : "Monetary value added to: destination partner balance"
      : "",
  ].filter(Boolean).join(" · ");
  const multipleWarning = ratio && sourcePoints > 0 && sourcePoints % ratio.ratioFrom !== 0
    ? `<span class="ppr-transfer-preview-error">Enter ${escapeHtml(sourcePartnerName || "Partner A")} points in multiples of ${ratio.ratioFrom}.</span>`
    : "";
  els.pprPartnerTransferPreview.innerHTML = `
    <div>
      <span>${escapeHtml(sourcePartnerName || "Partner A")}</span>
      <strong>${escapeHtml(formatPoints(sourcePoints))}</strong>
    </div>
    <span class="ppr-transfer-preview-arrow" aria-hidden="true">→</span>
    <div>
      <span>${escapeHtml(destinationPartnerName || "Partner B")}</span>
      <strong>${escapeHtml(formatPoints(Number.isInteger(destinationPoints) ? destinationPoints : 0))}</strong>
    </div>
    ${bonusPoints > 0 ? `<small>${escapeHtml(formatPoints(convertedPoints))} from ratio + ${escapeHtml(formatPoints(bonusPoints))} bonus</small>` : ""}
    <small>${monetaryValue > 0 ? `${escapeHtml(formatMoney(monetaryValue))} · Redeemed` : "INR 0 · Unredeemed"}</small>
    <small class="ppr-transfer-card-notice" role="status">${escapeHtml(cardNotice)}</small>
    ${multipleWarning}
  `;
}

function openPprPartnerTransferModal(sourcePartnerName, transfer = null) {
  const existing = transfer ? normalizePprPartnerTransfer(transfer) : null;
  const sourceName = existing?.sourcePartnerName || String(sourcePartnerName || "").trim();
  if (!sourceName || getPprPartnerUnredeemedPoints(sourceName) <= 0 && !existing) {
    showToast("No unredeemed partner points are available to transfer.");
    return;
  }

  pprPartnerTransferEditingId = existing?.id || "";
  const availablePoints = getPprPartnerUnredeemedPoints(sourceName) + toNumber(existing?.sourcePoints);
  if (els.pprPartnerTransferTitle) els.pprPartnerTransferTitle.textContent = existing ? "Edit partner transfer" : "Transfer partner points";
  if (els.pprPartnerTransferSource) {
    els.pprPartnerTransferSource.textContent = `From ${sourceName}`;
    els.pprPartnerTransferSource.dataset.partnerName = sourceName;
  }
  if (els.pprPartnerTransferAvailable) els.pprPartnerTransferAvailable.textContent = formatPoints(availablePoints);
  populatePprPartnerTransferDestinations(sourceName, existing?.destinationPartnerName || "");
  const selectedExisting = String(els.pprPartnerTransferDestinationSelect?.value || "").trim();
  if (els.pprPartnerTransferDestinationInput) {
    els.pprPartnerTransferDestinationInput.value = selectedExisting ? "" : existing?.destinationPartnerName || "";
    els.pprPartnerTransferDestinationInput.disabled = Boolean(selectedExisting);
  }
  if (els.pprPartnerTransferRatioInput) {
    els.pprPartnerTransferRatioInput.value = existing ? `${existing.ratioFrom}:${existing.ratioTo}` : "";
  }
  if (els.pprPartnerTransferPointsInput) {
    els.pprPartnerTransferPointsInput.value = existing ? String(existing.sourcePoints) : "";
  }
  if (els.pprPartnerTransferBonusInput) {
    els.pprPartnerTransferBonusInput.value = existing?.bonusPoints > 0 ? String(existing.bonusPoints) : "";
  }
  if (els.pprPartnerTransferValueInput) {
    els.pprPartnerTransferValueInput.value = existing?.monetaryValue > 0 ? String(existing.monetaryValue) : "";
  }
  if (els.pprPartnerTransferDeleteBtn) els.pprPartnerTransferDeleteBtn.style.display = existing ? "inline-flex" : "none";
  if (els.pprPartnerTransferSaveBtn) els.pprPartnerTransferSaveBtn.textContent = existing ? "Save changes" : "Save transfer";
  renderPprPartnerTransferPreview();
  if (els.pprPartnerTransferModal) els.pprPartnerTransferModal.style.display = "flex";
  (selectedExisting ? els.pprPartnerTransferRatioInput : els.pprPartnerTransferDestinationInput)?.focus();
}

function closePprPartnerTransferModal() {
  if (els.pprPartnerTransferModal) els.pprPartnerTransferModal.style.display = "none";
  if (els.pprPartnerTransferSource) delete els.pprPartnerTransferSource.dataset.partnerName;
  pprPartnerTransferEditingId = "";
}

function removePprPartnerTransferTree(transferId) {
  const idsToRemove = getDependentPprPartnerTransferIds(transferId);
  idsToRemove.add(transferId);
  state.pprPartnerTransfers = (state.pprPartnerTransfers || []).filter((transfer) => !idsToRemove.has(transfer.id));
  return idsToRemove;
}

async function savePprPartnerTransfer() {
  const sourcePartnerName = String(els.pprPartnerTransferSource?.dataset.partnerName || "").trim();
  const destinationPartnerName = String(
    els.pprPartnerTransferDestinationSelect?.value
    || els.pprPartnerTransferDestinationInput?.value
    || ""
  ).trim();
  const ratio = getPprPartnerTransferFormRatio();
  const sourcePoints = toNumber(els.pprPartnerTransferPointsInput?.value);
  const bonusRaw = String(els.pprPartnerTransferBonusInput?.value || "").trim();
  const bonusPoints = bonusRaw ? Number(bonusRaw) : 0;
  const monetaryValue = toNumber(els.pprPartnerTransferValueInput?.value);
  const existing = pprPartnerTransferEditingId ? getPprPartnerTransferById(pprPartnerTransferEditingId) : null;

  if (!destinationPartnerName) {
    showToast("Select or enter Partner B.");
    els.pprPartnerTransferDestinationInput?.focus();
    return;
  }
  if (normalizePprPartnerName(destinationPartnerName) === normalizePprPartnerName(sourcePartnerName)) {
    showToast("Partner A and Partner B must be different.");
    return;
  }
  if (getPprTransferUpstreamPartnerNames(sourcePartnerName).has(normalizePprPartnerName(destinationPartnerName))) {
    showToast("This transfer would create a circular partner chain.");
    return;
  }
  if (!ratio) {
    showToast("Enter a valid whole-number ratio such as 5:1.");
    els.pprPartnerTransferRatioInput?.focus();
    return;
  }
  if (!Number.isInteger(sourcePoints) || sourcePoints <= 0) {
    showToast("Enter a whole number of Partner A points.");
    els.pprPartnerTransferPointsInput?.focus();
    return;
  }
  if (sourcePoints % ratio.ratioFrom !== 0) {
    showToast(`Enter ${sourcePartnerName} points in multiples of ${ratio.ratioFrom}.`);
    els.pprPartnerTransferPointsInput?.focus();
    return;
  }
  if (!Number.isInteger(bonusPoints) || bonusPoints < 0) {
    showToast("Enter bonus points as a non-negative whole number, or leave the field blank.");
    els.pprPartnerTransferBonusInput?.focus();
    return;
  }
  if (monetaryValue < 0) {
    showToast("Monetary value cannot be negative.");
    return;
  }
  if (existing && getDependentPprPartnerTransferIds(existing.id).size) {
    showToast("Edit or delete the downstream partner transfers first.");
    return;
  }
  if (existing && (
    existing.redemptions.some((redemption) => redemption.redemptionId !== existing.id)
    || (existing.redeemedPoints > 0 && existing.redeemedPoints < existing.destinationPoints)
  )) {
    showToast("Edit or delete this partner's PPR redemption first, then change the transfer.");
    return;
  }

  const snapshot = JSON.parse(JSON.stringify(state.pprPartnerTransfers || []));
  if (existing) {
    state.pprPartnerTransfers = (state.pprPartnerTransfers || []).filter((transfer) => transfer.id !== existing.id);
  }
  const plan = getPprPartnerTransferPlan(
    sourcePartnerName,
    sourcePoints,
    ratio.ratioFrom,
    ratio.ratioTo,
    bonusPoints
  );
  if (plan.error) {
    state.pprPartnerTransfers = snapshot;
    showToast(plan.error);
    return;
  }

  const transferId = existing?.id || createId();
  const createdAt = existing?.createdAt || new Date().toISOString();
  const redemptionId = monetaryValue > 0 ? transferId : "";
  const rootLineages = plan.rootLineages.map((lineage) => normalizePprRootLineage({
    ...lineage,
    path: [...lineage.path, destinationPartnerName],
  }));
  const transfer = normalizePprPartnerTransfer({
    id: transferId,
    sourcePartnerName,
    destinationPartnerName,
    ratioFrom: ratio.ratioFrom,
    ratioTo: ratio.ratioTo,
    sourcePoints,
    bonusPoints: plan.bonusPoints,
    destinationPoints: plan.destinationPoints,
    monetaryValue,
    redeemedPoints: monetaryValue > 0 ? plan.destinationPoints : 0,
    sourceAllocations: plan.sourceAllocations,
    rootLineages,
    redemptions: monetaryValue > 0 ? [{
      id: `${redemptionId}-1`,
      redemptionId,
      points: plan.destinationPoints,
      value: monetaryValue,
      createdAt,
    }] : [],
    valueAllocations: monetaryValue > 0
      ? buildPprRootValueAllocations(rootLineages, monetaryValue, redemptionId)
      : [],
    createdAt,
    updatedAt: new Date().toISOString(),
  });
  state.pprPartnerTransfers = [...(state.pprPartnerTransfers || []), transfer];
  syncRpRedeemedBenefitsFromSpends();
  await saveState();
  render();
  closePprPartnerTransferModal();
  const bonusCopy = plan.bonusPoints > 0 ? `, including ${formatPoints(plan.bonusPoints)} bonus` : "";
  showToast(`${formatPoints(sourcePoints)} transferred from ${sourcePartnerName} to ${destinationPartnerName} as ${formatPoints(plan.destinationPoints)}${bonusCopy}.`);
}

function deleteEditingPprPartnerTransfer() {
  deletePprPartnerTransferById(pprPartnerTransferEditingId);
}

function deletePprPartnerTransferById(transferId) {
  const transfer = getPprPartnerTransferById(transferId);
  if (!transfer) return;
  const dependentCount = getDependentPprPartnerTransferIds(transfer.id).size;
  const dependentCopy = dependentCount ? ` This also restores and removes ${dependentCount} downstream transfer${dependentCount === 1 ? "" : "s"}.` : "";
  if (!window.confirm(`Delete this transfer and restore ${formatPoints(transfer.sourcePoints)} to ${transfer.sourcePartnerName}?${dependentCopy}`)) return;
  const removedIds = removePprPartnerTransferTree(transfer.id);
  syncRpRedeemedBenefitsFromSpends();
  saveState();
  render();
  closePprPartnerTransferModal();
  closePprDetailsModal();
  showToast(`${removedIds.size} partner transfer${removedIds.size === 1 ? "" : "s"} removed and restored.`);
}

function getPprRedemptionBatchId(allocation = {}) {
  return normalizePprRedemptionAllocation(allocation).redemptionId;
}

function getPprRedemptionBatches(partnerName = "") {
  const normalizedPartnerName = normalizePprPartnerName(partnerName);
  if (!normalizedPartnerName) return [];

  const batches = new Map();
  const ensureBatch = (allocation, displayPartnerName) => {
    const normalizedAllocation = normalizePprRedemptionAllocation(allocation);
    const redemptionId = normalizedAllocation.redemptionId;
    const existing = batches.get(redemptionId) || {
      id: redemptionId,
      partnerName: displayPartnerName,
      createdAt: normalizedAllocation.createdAt,
      points: 0,
      value: 0,
      allocations: [],
    };
    if (new Date(normalizedAllocation.createdAt || 0) < new Date(existing.createdAt || 0)) {
      existing.createdAt = normalizedAllocation.createdAt;
    }
    batches.set(redemptionId, existing);
    return { batch: existing, allocation: normalizedAllocation };
  };

  state.rpSpends.forEach((spend) => {
    if (!isPartnerProgramRpSpend(spend)) return;
    const displayPartnerName = String(spend.partnerName || spend.purchasedFrom || "Partner").trim() || "Partner";
    if (normalizePprPartnerName(displayPartnerName) !== normalizedPartnerName) return;

    (Array.isArray(spend.pprRedemptions) ? spend.pprRedemptions : []).forEach((history) => {
      const { batch, allocation } = ensureBatch(history, displayPartnerName);
      const card = getCardById(getRpSpendRedeemedSourceCardId(spend));
      const cardDebitPoints = getPartnerProgramCardDebitPoints(spend, allocation.points);
      batch.points += allocation.points;
      batch.value += allocation.value;
      batch.allocations.push({
        type: "card",
        spendId: spend.id,
        allocationId: allocation.id,
        points: allocation.points,
        value: allocation.value,
        cardDebitPoints,
        sourceLabel: card ? formatCardName(card) : "Card contribution",
      });
    });
  });

  getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizedPartnerName)
    .forEach((entry) => {
      (Array.isArray(entry.redemptions) ? entry.redemptions : []).forEach((history) => {
        const { batch, allocation } = ensureBatch(history, entry.partnerName);
        batch.points += allocation.points;
        batch.value += allocation.value;
        batch.allocations.push({
          type: "manual",
          entryId: entry.id,
          allocationId: allocation.id,
          points: allocation.points,
          value: allocation.value,
          cardDebitPoints: 0,
          sourceLabel: "Manual partner points",
        });
      });
    });

  getPprPartnerTransferSources(partnerName).forEach((source) => {
    const transfer = source.transfer;
    transfer.redemptions.forEach((history) => {
      const { batch, allocation } = ensureBatch(history, transfer.destinationPartnerName);
      const rootAllocations = transfer.valueAllocations
        .filter((item) => item.redemptionId === allocation.redemptionId);
      const totalRootPoints = rootAllocations.reduce((sum, item) => sum + item.rootPoints, 0);
      batch.points += allocation.points;
      batch.value += allocation.value;
      if (rootAllocations.length && totalRootPoints > 0) {
        rootAllocations.forEach((rootAllocation) => {
          batch.allocations.push({
            type: rootAllocation.rootType,
            transferId: transfer.id,
            allocationId: allocation.id,
            points: allocation.points * (rootAllocation.rootPoints / totalRootPoints),
            value: rootAllocation.value,
            cardDebitPoints: rootAllocation.rootType === "card" ? rootAllocation.rootPoints : 0,
            sourceLabel: rootAllocation.path.join(" → ") || getPprRootSourceLabel(rootAllocation),
          });
        });
      } else {
        batch.allocations.push({
          type: "transfer",
          transferId: transfer.id,
          allocationId: allocation.id,
          points: allocation.points,
          value: allocation.value,
          cardDebitPoints: totalRootPoints,
          sourceLabel: getPprTransferTraceLabels(transfer).join("; ") || `${transfer.sourcePartnerName} → ${transfer.destinationPartnerName}`,
        });
      }
    });
  });

  return Array.from(batches.values())
    .map((batch) => ({
      ...batch,
      points: toNumber(batch.points),
      value: Math.round((toNumber(batch.value) + Number.EPSILON) * 100) / 100,
    }))
    .filter((batch) => batch.points > 0)
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
}

function getPprRedemptionBatch(partnerName, redemptionId) {
  return getPprRedemptionBatches(partnerName)
    .find((batch) => batch.id === redemptionId) || null;
}

function restorePprRedemptionBatch(partnerName, redemptionId) {
  const batch = getPprRedemptionBatch(partnerName, redemptionId);
  if (!batch) {
    return { redeemedPoints: 0, redeemedValue: 0, allocations: [], error: "That PPR redemption could not be found." };
  }

  const roundCurrency = (amount) => Math.round((toNumber(amount) + Number.EPSILON) * 100) / 100;
  state.rpSpends.forEach((spend) => {
    if (!isPartnerProgramRpSpend(spend)) return;
    const displayPartnerName = String(spend.partnerName || spend.purchasedFrom || "Partner").trim() || "Partner";
    if (normalizePprPartnerName(displayPartnerName) !== normalizePprPartnerName(partnerName)) return;

    const history = Array.isArray(spend.pprRedemptions) ? spend.pprRedemptions : [];
    const removed = history
      .map(normalizePprRedemptionAllocation)
      .filter((allocation) => allocation.redemptionId === redemptionId);
    if (!removed.length) return;

    const removedPoints = removed.reduce((sum, allocation) => sum + allocation.points, 0);
    const removedValue = removed.reduce((sum, allocation) => sum + allocation.value, 0);
    spend.partnerRedeemedPoints = Math.max(0, toNumber(spend.partnerRedeemedPoints) - removedPoints);
    // pointsValue can also contain an RP Spends redemption value. Subtract
    // only this PPR batch, leaving unrelated hotel/product redemptions intact.
    spend.pointsValue = roundCurrency(Math.max(0, toNumber(spend.pointsValue) - removedValue));
    spend.pprRedemptions = history
      .map(normalizePprRedemptionAllocation)
      .filter((allocation) => allocation.redemptionId !== redemptionId);
  });

  state.pprManualPoints = (state.pprManualPoints || []).map((entry) => {
    if (normalizePprPartnerName(entry.partnerName) !== normalizePprPartnerName(partnerName)) return entry;
    const history = Array.isArray(entry.redemptions) ? entry.redemptions : [];
    const removed = history
      .map(normalizePprRedemptionAllocation)
      .filter((allocation) => allocation.redemptionId === redemptionId);
    if (!removed.length) return entry;

    const removedPoints = removed.reduce((sum, allocation) => sum + allocation.points, 0);
    const removedValue = removed.reduce((sum, allocation) => sum + allocation.value, 0);
    return {
      ...entry,
      redeemedPoints: Math.max(0, toNumber(entry.redeemedPoints) - removedPoints),
      redeemedValue: roundCurrency(Math.max(0, toNumber(entry.redeemedValue) - removedValue)),
      redemptions: history
        .map(normalizePprRedemptionAllocation)
        .filter((allocation) => allocation.redemptionId !== redemptionId),
    };
  });

  state.pprPartnerTransfers = (state.pprPartnerTransfers || []).map((rawTransfer) => {
    const transfer = normalizePprPartnerTransfer(rawTransfer);
    if (normalizePprPartnerName(transfer.destinationPartnerName) !== normalizePprPartnerName(partnerName)) return rawTransfer;
    const removed = transfer.redemptions.filter((allocation) => allocation.redemptionId === redemptionId);
    if (!removed.length) return rawTransfer;
    const removedPoints = removed.reduce((sum, allocation) => sum + allocation.points, 0);
    const removedValue = removed.reduce((sum, allocation) => sum + allocation.value, 0);
    const isTopUpTransfer = transfer.redemptionTopUp === true
      || (normalizePprPartnerName(transfer.sourcePartnerName) === normalizePprPartnerName(transfer.destinationPartnerName)
        && transfer.ratioFrom === 1
        && transfer.ratioTo === 1
        && transfer.monetaryValue === 0
        && transfer.destinationPoints === transfer.sourcePoints);
    if (isTopUpTransfer && transfer.redemptions.length === removed.length) return null;
    return normalizePprPartnerTransfer({
      ...transfer,
      redeemedPoints: Math.max(0, transfer.redeemedPoints - removedPoints),
      monetaryValue: roundCurrency(Math.max(0, transfer.monetaryValue - removedValue)),
      redemptions: transfer.redemptions.filter((allocation) => allocation.redemptionId !== redemptionId),
      valueAllocations: transfer.valueAllocations.filter((allocation) => allocation.redemptionId !== redemptionId),
      updatedAt: new Date().toISOString(),
    });
  }).filter(Boolean);

  return {
    redeemedPoints: batch.points,
    redeemedValue: batch.value,
    allocations: batch.allocations,
    restored: true,
  };
}

function getPprSummary() {
  const purchaseGroups = getPprPurchaseGroups().filter((group) => toNumber(group.partnerPoints) > 0);
  const manualEntries = getPprManualPointEntries();
  const partnerMap = new Map();

  const ensurePartnerEntry = (partnerName) => {
    const displayName = String(partnerName || "Partner").trim() || "Partner";
    const key = normalizePprPartnerName(displayName);
    const existing = partnerMap.get(key);
    if (existing) return existing;

    const entry = {
      partnerName: displayName,
      points: 0,
      value: 0,
      purchases: 0,
      redeemedPoints: 0,
      redeemedValue: 0,
      redeemedPurchases: 0,
      cardRedeemedPoints: 0,
      cardRedeemedValue: 0,
      manualRedeemedPoints: 0,
      manualRedeemedValue: 0,
      unredeemedPoints: 0,
      unredeemedValue: 0,
      unredeemedPurchases: 0,
      cardUnredeemedPoints: 0,
      cardUnredeemedValue: 0,
      manualUnredeemedPoints: 0,
      manualUnredeemedValue: 0,
      manualPurchases: 0,
      transferPurchases: 0,
      traces: [],
    };
    partnerMap.set(key, entry);
    return entry;
  };

  purchaseGroups.forEach((group) => {
    const entry = ensurePartnerEntry(group.partnerName);

    const groupPoints = toNumber(group.partnerPoints);
    const groupValue = toNumber(group.partnerValue);
    const groupRedeemedPoints = Math.min(groupPoints, toNumber(group.partnerRedeemedPoints));
    const groupTransferredPoints = Math.min(
      Math.max(0, groupPoints - groupRedeemedPoints),
      toNumber(group.partnerTransferredPoints)
    );
    const groupUnredeemedPoints = Math.max(0, groupPoints - groupRedeemedPoints - groupTransferredPoints);
    entry.points += groupPoints;
    entry.value += groupValue;
    entry.purchases += 1;

    if (groupRedeemedPoints > 0) {
      entry.redeemedPoints += groupRedeemedPoints;
      entry.redeemedValue += groupValue;
      entry.redeemedPurchases += 1;
      entry.cardRedeemedPoints += groupRedeemedPoints;
      entry.cardRedeemedValue += groupValue;
    }
    if (groupUnredeemedPoints > 0) {
      entry.unredeemedPoints += groupUnredeemedPoints;
      entry.unredeemedValue += groupRedeemedPoints > 0 ? 0 : groupValue;
      entry.unredeemedPurchases += 1;
      entry.cardUnredeemedPoints += groupUnredeemedPoints;
      entry.cardUnredeemedValue += groupRedeemedPoints > 0 ? 0 : groupValue;
    }
  });

  manualEntries.forEach((manualEntry) => {
    const entry = ensurePartnerEntry(manualEntry.partnerName);

    const manualPoints = toNumber(manualEntry.points);
    const manualRedeemedPoints = Math.min(manualPoints, toNumber(manualEntry.redeemedPoints));
    const manualTransferredPoints = Math.min(
      Math.max(0, manualPoints - manualRedeemedPoints),
      getPprSourceTransferredPoints("manual", manualEntry.id)
    );
    const manualUnredeemedPoints = Math.max(0, manualPoints - manualRedeemedPoints - manualTransferredPoints);
    const manualUnredeemedValue = manualPoints > 0
      ? toNumber(manualEntry.value) * (manualUnredeemedPoints / manualPoints)
      : toNumber(manualEntry.value);
    entry.points += manualPoints;
    entry.value += manualUnredeemedValue;
    entry.purchases += 1;
    entry.redeemedPoints += manualRedeemedPoints;
    entry.redeemedValue += toNumber(manualEntry.redeemedValue);
    entry.redeemedPurchases += manualRedeemedPoints > 0 ? 1 : 0;
    entry.manualRedeemedPoints += manualRedeemedPoints;
    entry.manualRedeemedValue += toNumber(manualEntry.redeemedValue);
    entry.unredeemedPoints += manualUnredeemedPoints;
    entry.unredeemedValue += manualUnredeemedValue;
    entry.unredeemedPurchases += manualUnredeemedPoints > 0 ? 1 : 0;
    entry.manualUnredeemedPoints += manualUnredeemedPoints;
    entry.manualUnredeemedValue += manualUnredeemedValue;
    entry.manualPurchases += 1;
  });

  getPprPartnerTransferSources().forEach((source) => {
    const transfer = source.transfer;
    const entry = ensurePartnerEntry(transfer.destinationPartnerName);
    const transferValue = toNumber(transfer.monetaryValue);
    entry.points += transfer.destinationPoints;
    entry.value += transferValue;
    entry.purchases += 1;
    entry.transferPurchases += 1;

    if (source.redeemedPoints > 0) {
      entry.redeemedPoints += source.redeemedPoints;
      entry.redeemedValue += transferValue;
      entry.redeemedPurchases += 1;
    }
    if (source.remainingPoints > 0) {
      entry.unredeemedPoints += source.remainingPoints;
      entry.unredeemedPurchases += 1;
    }

    getPprTransferTraceLabels(transfer).forEach((trace) => {
      if (!entry.traces.includes(trace)) entry.traces.push(trace);
    });
  });

  const partnerRows = Array.from(partnerMap.values()).sort((a, b) => b.points - a.points || a.partnerName.localeCompare(b.partnerName));
  const redeemedRows = partnerRows
    .filter((row) => row.redeemedPoints > 0)
    .map((row) => ({
      ...row,
      points: row.redeemedPoints,
      value: row.redeemedValue,
      purchases: row.redeemedPurchases,
    }))
    .sort((a, b) => b.points - a.points || a.partnerName.localeCompare(b.partnerName));
  const unredeemedRows = partnerRows
    .filter((row) => row.unredeemedPoints > 0)
    .map((row) => ({
      ...row,
      points: row.unredeemedPoints,
      value: row.unredeemedValue,
      purchases: row.unredeemedPurchases,
    }))
    .sort((a, b) => b.points - a.points || a.partnerName.localeCompare(b.partnerName));
  // The dashboard/PPR headline is the live partner balance. Redeemed points
  // remain visible in the Redeemed table but no longer inflate this balance.
  const totalPoints = partnerRows.reduce((sum, row) => sum + row.unredeemedPoints, 0);

  return {
    totalPoints,
    lifetimePoints: partnerRows.reduce((sum, row) => sum + row.points, 0),
    purchaseCount: purchaseGroups.length + manualEntries.length + getPprPartnerTransferEntries().length,
    partnerCount: partnerRows.length,
    partnerRows,
    redeemedRows,
    unredeemedRows,
  };
}

function getPprValuationContext(partnerName, partnerPoints, batch = null) {
  const requestedPoints = Math.max(0, toNumber(partnerPoints));
  if (batch?.points > 0) {
    const originalPoints = (batch.allocations || []).reduce((sum, allocation) => (
      sum + Math.max(0, toNumber(allocation.cardDebitPoints))
    ), 0);
    return { partnerPoints: requestedPoints, originalPoints: originalPoints * (requestedPoints / batch.points) };
  }

  const normalizedPartnerName = normalizePprPartnerName(partnerName);
  const contributions = [];
  const cardBuckets = new Map();
  getPprCardContributionSources(partnerName)
    .filter((source) => source.remainingPoints > 0)
    .forEach((source) => {
      const cardKey = String(source.spend.originatingCardId || source.spend.id || "");
      const bucket = cardBuckets.get(cardKey) || [];
      bucket.push({ type: "card", spend: source.spend, sourcePoints: source.sourcePoints, points: source.remainingPoints });
      cardBuckets.set(cardKey, bucket);
    });
  cardBuckets.forEach((bucket) => bucket.forEach((source) => contributions.push(source)));

  const transferContributions = getPprPartnerTransferSources(partnerName)
    .filter((source) => source.remainingPoints > 0)
    .map((source) => ({
      type: "transfer",
      transfer: source.transfer,
      points: source.remainingPoints,
      rootLineages: getPprTransferAvailableRootLineages(source.transfer),
    }));
  transferContributions
    .filter((source) => source.rootLineages.some((lineage) => lineage.rootType === "card"))
    .forEach((source) => contributions.push(source));

  getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizedPartnerName)
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0))
    .forEach((entry) => {
      const availablePoints = Math.max(0, toNumber(entry.points) - toNumber(entry.redeemedPoints)
        - getPprSourceTransferredPoints("manual", entry.id));
      if (availablePoints > 0) contributions.push({ type: "manual", entry, points: availablePoints });
    });
  transferContributions
    .filter((source) => !source.rootLineages.some((lineage) => lineage.rootType === "card"))
    .forEach((source) => contributions.push(source));

  const plan = planPprRedemptionAllocations(contributions, requestedPoints, 0);
  const originalPoints = plan.allocations.reduce((sum, allocation) => {
    if (allocation.type === "card") {
      return sum + getPartnerProgramCardDebitPoints(allocation.spend, allocation.points);
    }
    if (allocation.type === "transfer") {
      return sum + (allocation.rootLineages || [])
        .filter((lineage) => lineage.rootType === "card")
        .reduce((lineageSum, lineage) => lineageSum + Math.max(0, toNumber(lineage.rootPoints)), 0);
    }
    return sum;
  }, 0);
  return { partnerPoints: plan.redeemedPoints, originalPoints };
}

function getPprCardBackedValuePerOriginalPoint(partnerName) {
  const totals = { originalPoints: 0, value: 0 };
  getPprCardContributionSources(partnerName).forEach((source) => {
    if (source.redeemedPoints <= 0) return;
    totals.originalPoints += getPartnerProgramCardDebitPoints(source.spend, source.redeemedPoints);
    totals.value += Math.max(0, toNumber(source.spend.pointsValue));
  });

  getPprPartnerTransferSources(partnerName).forEach((source) => {
    if (source.redeemedPoints <= 0) return;
    const allocations = source.transfer.valueAllocations || [];
    const cardAllocations = allocations.filter((allocation) => allocation.rootType === "card");
    if (cardAllocations.length) {
      totals.originalPoints += cardAllocations.reduce((sum, allocation) => sum + Math.max(0, toNumber(allocation.rootPoints)), 0);
      totals.value += cardAllocations.reduce((sum, allocation) => sum + Math.max(0, toNumber(allocation.value)), 0);
      return;
    }

    const lineages = slicePprRootLineages(source.transfer.rootLineages, 0, source.redeemedPoints);
    const cardLineages = lineages.filter((lineage) => lineage.rootType === "card");
    const originalPoints = cardLineages.reduce((sum, lineage) => sum + Math.max(0, toNumber(lineage.rootPoints)), 0);
    const totalRootPoints = lineages.reduce((sum, lineage) => sum + Math.max(0, toNumber(lineage.rootPoints)), 0);
    if (originalPoints > 0 && totalRootPoints > 0) {
      totals.originalPoints += originalPoints;
      totals.value += Math.max(0, toNumber(source.transfer.monetaryValue)) * (originalPoints / totalRootPoints);
    }
  });

  return totals.originalPoints > 0 ? totals.value / totals.originalPoints : null;
}

function planPprRedemptionAllocations(contributions, requestedPoints, totalRedeemedValue) {
  const totalAvailablePoints = contributions.reduce(
    (sum, contribution) => sum + Math.max(0, toNumber(contribution.points)),
    0
  );
  const selectedPoints = Math.min(Math.max(0, toNumber(requestedPoints)), totalAvailablePoints);
  if (selectedPoints <= 0) {
    return { redeemedPoints: 0, redeemedValue: 0, allocations: [] };
  }

  const roundCurrency = (amount) => Math.round((toNumber(amount) + Number.EPSILON) * 100) / 100;
  const allocations = [];
  let remainingPoints = selectedPoints;
  contributions.forEach((contribution) => {
    if (remainingPoints <= 0) return;
    const points = Math.min(Math.max(0, toNumber(contribution.points)), remainingPoints);
    if (points <= 0) return;
    const plannedAllocation = { ...contribution, points };
    if (contribution.type === "transfer") {
      plannedAllocation.rootLineages = slicePprRootLineages(contribution.rootLineages, 0, points);
    }
    allocations.push(plannedAllocation);
    remainingPoints -= points;
  });

  let allocatedValue = 0;
  allocations.forEach((allocation, index) => {
    const isLast = index === allocations.length - 1;
    allocation.value = isLast
      ? roundCurrency(totalRedeemedValue - allocatedValue)
      : roundCurrency(totalRedeemedValue * (allocation.points / selectedPoints));
    allocatedValue = roundCurrency(allocatedValue + allocation.value);
  });

  return {
    redeemedPoints: selectedPoints,
    redeemedValue: roundCurrency(totalRedeemedValue),
    allocations,
  };
}

function distributePartnerRedeemedValue(partnerName, totalRedeemedValue, scope = "all", pointsToRedeem = null, options = {}) {
  if (!partnerName || totalRedeemedValue < 0 || scope === "redeemed") {
    return { redeemedPoints: 0, redeemedValue: 0, allocations: [] };
  }

  const normalizedPartnerName = normalizePprPartnerName(partnerName);
  const cardSources = getPprCardContributionSources(partnerName)
    .filter((source) => source.remainingPoints > 0);

  // Keep every contribution from the first card together before moving to
  // the next card. The first appearance of a card establishes Card A, Card B,
  // and so on; manual points are always consumed after every card source.
  const cardBuckets = new Map();
  cardSources.forEach((source) => {
    const cardKey = String(source.spend.originatingCardId || source.spend.id || "");
    const bucket = cardBuckets.get(cardKey) || [];
    bucket.push(source);
    cardBuckets.set(cardKey, bucket);
  });

  const contributions = [];
  cardBuckets.forEach((sources) => {
    sources.forEach((source) => {
      contributions.push({
        type: "card",
        spend: source.spend,
        sourcePoints: source.sourcePoints,
        points: source.remainingPoints,
      });
    });
  });

  const transferContributions = getPprPartnerTransferSources(partnerName)
    .filter((source) => source.remainingPoints > 0)
    .map((source) => ({
      type: "transfer",
      transfer: source.transfer,
      points: source.remainingPoints,
      rootLineages: getPprTransferAvailableRootLineages(source.transfer),
    }));
  transferContributions
    .filter((source) => source.rootLineages.some((lineage) => lineage.rootType === "card"))
    .forEach((source) => contributions.push(source));

  getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizedPartnerName)
    .sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0))
    .forEach((entry) => {
      const availablePoints = Math.max(
        0,
        toNumber(entry.points)
          - toNumber(entry.redeemedPoints)
          - getPprSourceTransferredPoints("manual", entry.id)
      );
      if (availablePoints > 0) {
        contributions.push({ type: "manual", entry, points: availablePoints });
      }
    });

  transferContributions
    .filter((source) => !source.rootLineages.some((lineage) => lineage.rootType === "card"))
    .forEach((source) => contributions.push(source));

  const totalAvailablePoints = contributions.reduce((sum, contribution) => sum + contribution.points, 0);
  const requestedPoints = pointsToRedeem == null ? totalAvailablePoints : toNumber(pointsToRedeem);
  const plan = planPprRedemptionAllocations(contributions, requestedPoints, totalRedeemedValue);
  if (plan.redeemedPoints <= 0) {
    return { redeemedPoints: 0, redeemedValue: 0, allocations: [] };
  }

  // Monetary value follows the original source points carried by each
  // lineage, not the converted destination-point quantity. This keeps a
  // 1,000 card-point contribution worth the same share after a 2:1 transfer
  // produces only 500 destination points.
  const roundCurrency = (amount) => Math.round((toNumber(amount) + Number.EPSILON) * 100) / 100;
  const valueWeights = plan.allocations.map((allocation) => {
    if (allocation.type === "card") {
      return Math.max(0, getPartnerProgramCardDebitPoints(allocation.spend, allocation.points));
    }
    if (allocation.type === "transfer") {
      return allocation.rootLineages.reduce((sum, lineage) => sum + Math.max(0, toNumber(lineage.rootPoints)), 0);
    }
    return Math.max(0, toNumber(allocation.points));
  });
  const totalValueWeight = valueWeights.reduce((sum, weight) => sum + weight, 0);
  const effectiveTotalValueWeight = totalValueWeight > 0 ? totalValueWeight : plan.redeemedPoints;
  let allocatedByRootValue = 0;
  plan.allocations.forEach((allocation, index) => {
    const value = index === plan.allocations.length - 1
      ? roundCurrency(totalRedeemedValue - allocatedByRootValue)
      : roundCurrency(totalRedeemedValue * ((valueWeights[index] || allocation.points) / effectiveTotalValueWeight));
    allocation.value = value;
    allocatedByRootValue = roundCurrency(allocatedByRootValue + value);
  });

  // PPR redemptions are also card-point redemptions for card-originated
  // contributions. Validate the exact, ratio-adjusted debit before changing
  // any partner or card-ledger records. Visibility/eye state does not affect
  // this calculation: hidden cards retain the same point balance rules.
  const pendingDebitsByCard = new Map();
  plan.allocations.forEach((allocation) => {
    if (allocation.type !== "card") return;
    const cardId = getRpSpendRedeemedSourceCardId(allocation.spend);
    if (!cardId || !getCardById(cardId)) return;
    const currentCardDebit = getRpSpendRedemptionAmount(allocation.spend);
    const nextPartnerRedeemedPoints = Math.min(
      getPartnerProgramPoints(allocation.spend),
      toNumber(allocation.spend.partnerRedeemedPoints) + allocation.points
    );
    const nextPprCardDebit = getPartnerProgramCardDebitPoints(
      allocation.spend,
      nextPartnerRedeemedPoints
    );
    // RP Spends may already have consumed the full source-card transfer. A
    // later PPR redemption consumes that partner balance but must not debit the
    // same card points again. Legacy unconsumed transfers still add only their
    // genuinely incremental PPR debit.
    const incrementalDebit = Math.max(0, nextPprCardDebit - currentCardDebit);
    if (incrementalDebit <= 0) return;
    pendingDebitsByCard.set(cardId, (pendingDebitsByCard.get(cardId) || 0) + incrementalDebit);
  });

  for (const [cardId, debitPoints] of pendingDebitsByCard) {
    const card = getCardById(cardId);
    const availablePoints = getCardUnredeemedPoints(card);
    if (debitPoints > availablePoints) {
      return {
        redeemedPoints: 0,
        redeemedValue: 0,
        allocations: [],
        error: `Only ${formatPoints(availablePoints)} can be redeemed from ${formatCardShortName(card)}.`,
      };
    }
  }

  const redemptionId = String(options.redemptionId || createId());
  const redeemedAt = options.createdAt || new Date().toISOString();
  const savedAllocations = [];

  plan.allocations.forEach((allocation, index) => {
    const value = allocation.value;
    const historyEntry = normalizePprRedemptionAllocation({
      id: `${redemptionId}-${index + 1}`,
      redemptionId,
      points: allocation.points,
      value,
      createdAt: redeemedAt,
    });

    if (allocation.type === "card") {
      allocation.spend.partnerRedeemedPoints = Math.min(
        allocation.sourcePoints,
        toNumber(allocation.spend.partnerRedeemedPoints) + allocation.points
      );
      allocation.spend.pointsValue = roundCurrency(toNumber(allocation.spend.pointsValue) + value);
      allocation.spend.pprRedemptions = [
        ...(Array.isArray(allocation.spend.pprRedemptions) ? allocation.spend.pprRedemptions : []),
        historyEntry,
      ];
      savedAllocations.push({ type: "card", spendId: allocation.spend.id, ...historyEntry });
      return;
    }

    if (allocation.type === "transfer") {
      state.pprPartnerTransfers = (state.pprPartnerTransfers || []).map((rawTransfer) => {
        if (rawTransfer.id !== allocation.transfer.id) return rawTransfer;
        const transfer = normalizePprPartnerTransfer(rawTransfer);
        return normalizePprPartnerTransfer({
          ...transfer,
          redeemedPoints: Math.min(
            transfer.destinationPoints,
            transfer.redeemedPoints + allocation.points
          ),
          monetaryValue: roundCurrency(transfer.monetaryValue + value),
          redemptions: [...transfer.redemptions, historyEntry],
          valueAllocations: [
            ...transfer.valueAllocations,
            ...buildPprRootValueAllocations(allocation.rootLineages, value, redemptionId),
          ],
          updatedAt: new Date().toISOString(),
        });
      });
      savedAllocations.push({ type: "transfer", transferId: allocation.transfer.id, ...historyEntry });
      return;
    }

    state.pprManualPoints = (state.pprManualPoints || []).map((entry) => {
      if (entry.id !== allocation.entry.id) return entry;
      return {
        ...entry,
        redeemedPoints: Math.min(
          toNumber(entry.points),
          toNumber(entry.redeemedPoints) + allocation.points
        ),
        redeemedValue: roundCurrency(toNumber(entry.redeemedValue) + value),
        redemptions: [
          ...(Array.isArray(entry.redemptions) ? entry.redemptions : []),
          historyEntry,
        ],
      };
    });
    savedAllocations.push({ type: "manual", entryId: allocation.entry.id, ...historyEntry });
  });

  return {
    redeemedPoints: plan.redeemedPoints,
    redeemedValue: plan.redeemedValue,
    allocations: savedAllocations,
  };
}

function updatePartnerRedeemedValue(partnerName, totalRedeemedValue) {
  const normalizedPartnerName = normalizePprPartnerName(partnerName);
  const nextRedeemedValue = toNumber(totalRedeemedValue);

  // In PPR, a redemption is only retained when it has a monetary value.
  // Setting the value to zero reverses the partner-point redemption and puts
  // the points back into Unredeemed. The originating card balance restores at
  // the same time because its partial debit is derived from this PPR ledger.
  if (nextRedeemedValue <= 0) {
    let restoredPoints = 0;

    getPprCardContributionSources(partnerName).forEach((source) => {
      restoredPoints += source.redeemedPoints;
      source.spend.partnerRedeemedPoints = 0;
      source.spend.pointsValue = 0;
      source.spend.pprRedemptions = [];
    });

    state.pprManualPoints = (state.pprManualPoints || []).map((entry) => {
      if (normalizePprPartnerName(entry.partnerName) !== normalizedPartnerName) return entry;
      restoredPoints += Math.min(toNumber(entry.points), toNumber(entry.redeemedPoints));
      return {
        ...entry,
        redeemedPoints: 0,
        redeemedValue: 0,
        redemptions: [],
      };
    });

    return {
      redeemedPoints: restoredPoints,
      redeemedValue: 0,
      allocations: [],
      restored: true,
    };
  }

  const cardSources = getPprCardContributionSources(partnerName)
    .filter((source) => source.redeemedPoints > 0)
    .map((source) => ({
      type: "card",
      spend: source.spend,
      points: source.redeemedPoints,
    }));
  const manualSources = getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizePprPartnerName(partnerName))
    .map((entry) => ({
      type: "manual",
      entry,
      points: Math.min(toNumber(entry.points), toNumber(entry.redeemedPoints)),
    }))
    .filter((source) => source.points > 0);
  const plan = planPprRedemptionAllocations(
    [...cardSources, ...manualSources],
    [...cardSources, ...manualSources].reduce((sum, source) => sum + source.points, 0),
    nextRedeemedValue
  );
  if (!plan.redeemedPoints) return plan;

  const roundCurrency = (amount) => Math.round((toNumber(amount) + Number.EPSILON) * 100) / 100;
  const redistributeHistory = (history, value) => {
    const entries = Array.isArray(history) ? history.map(normalizePprRedemptionAllocation) : [];
    const totalPoints = entries.reduce((sum, entry) => sum + entry.points, 0);
    if (totalPoints <= 0) return entries;
    let allocated = 0;
    return entries.map((entry, index) => {
      const nextValue = index === entries.length - 1
        ? roundCurrency(value - allocated)
        : roundCurrency(value * (entry.points / totalPoints));
      allocated = roundCurrency(allocated + nextValue);
      return { ...entry, value: nextValue };
    });
  };

  plan.allocations.forEach((allocation) => {
    if (allocation.type === "card") {
      allocation.spend.pointsValue = allocation.value;
      allocation.spend.pprRedemptions = redistributeHistory(allocation.spend.pprRedemptions, allocation.value);
      return;
    }
    state.pprManualPoints = (state.pprManualPoints || []).map((entry) => entry.id === allocation.entry.id
      ? {
        ...entry,
        redeemedValue: allocation.value,
        redemptions: redistributeHistory(entry.redemptions, allocation.value),
      }
      : entry);
  });

  return plan;
}

function updatePprRedemptionBatch(partnerName, redemptionId, nextPoints, nextValue) {
  const currentBatch = getPprRedemptionBatch(partnerName, redemptionId);
  if (!currentBatch) {
    return { redeemedPoints: 0, redeemedValue: 0, allocations: [], error: "That PPR redemption could not be found." };
  }

  const requestedPoints = toNumber(nextPoints);
  const requestedValue = toNumber(nextValue);
  const rpSpendsSnapshot = JSON.parse(JSON.stringify(state.rpSpends));
  const manualPointsSnapshot = JSON.parse(JSON.stringify(state.pprManualPoints || []));
  const partnerTransfersSnapshot = JSON.parse(JSON.stringify(state.pprPartnerTransfers || []));
  const restored = restorePprRedemptionBatch(partnerName, redemptionId);
  if (restored.error) return restored;

  // A zero point count or value means this batch is no longer redeemed. This
  // reverses only the selected PPR batch and does not touch RP Spends rows.
  if (requestedPoints <= 0 || requestedValue <= 0) {
    return restored;
  }

  const result = distributePartnerRedeemedValue(
    partnerName,
    requestedValue,
    "unredeemed",
    requestedPoints,
    { redemptionId, createdAt: currentBatch.createdAt }
  );
  if (result.error || result.redeemedPoints !== requestedPoints) {
    state.rpSpends = rpSpendsSnapshot;
    state.pprManualPoints = manualPointsSnapshot;
    state.pprPartnerTransfers = partnerTransfersSnapshot;
    return {
      redeemedPoints: 0,
      redeemedValue: 0,
      allocations: [],
      error: result.error || `Only ${formatPoints(result.redeemedPoints)} could be allocated. No changes were saved.`,
    };
  }

  return { ...result, updated: true };
}

let pprValueModalPartnerName = null;
let pprValueModalScope = "all";
let pprValueModalAvailablePoints = 0;
let pprValueModalAction = "edit";
let pprValueModalTopUpOnly = false;
let pprValueModalBasePoints = 0;
let pprValueModalBaseValue = 0;
let pprValueModalTargetPurchaseId = "";

function getPprPartnerUnredeemedPoints(partnerName) {
  const row = getPprSummary().unredeemedRows
    .find((item) => normalizePprPartnerName(item.partnerName) === normalizePprPartnerName(partnerName));
  return toNumber(row?.points);
}

function formatPprBatchOption(batch, index) {
  const dateLabel = batch.createdAt ? formatDateTime(batch.createdAt) : `Redemption ${index + 1}`;
  const sourceLabels = [...new Set(batch.allocations.map((allocation) => allocation.sourceLabel).filter(Boolean))];
  const sourceLabel = sourceLabels.length ? sourceLabels.join(", ") : "PPR redemption";
  return `${sourceLabel} | ${dateLabel} | ${formatPoints(batch.points)} | ${formatMoney(batch.value)}`;
}

function renderPprRedemptionPreview(batch) {
  if (!els.pprRedemptionPreview) return;
  if (!batch) {
    els.pprRedemptionPreview.style.display = "none";
    els.pprRedemptionPreview.innerHTML = "";
    return;
  }

  els.pprRedemptionPreview.style.display = "block";
  els.pprRedemptionPreview.innerHTML = `
    <strong>${pprValueModalAction === "delete" ? "Points that will be restored" : "Allocated sources"}</strong>
    <div class="ppr-redemption-preview-list">
      ${batch.allocations.map((allocation) => `
        <div class="ppr-redemption-preview-row">
          <span>${escapeHtml(allocation.sourceLabel)}</span>
          <span>${escapeHtml(formatPoints(allocation.points))}${allocation.type === "card" && Math.abs(allocation.cardDebitPoints - allocation.points) > 0.0001 ? ` <small>(${escapeHtml(formatPoints(allocation.cardDebitPoints))} original card points)</small>` : ""} · ${escapeHtml(formatMoney(allocation.value))}</span>
        </div>
      `).join("")}
    </div>
    <p>Only this PPR redemption is changed. RP Spends hotel and product redemptions remain untouched.</p>
  `;
}

function updatePprRedemptionModalSelection() {
  if (pprValueModalScope !== "redeemed") return;
  const redemptionId = els.pprRedemptionBatchSelect?.value || "";
  const batch = getPprRedemptionBatch(pprValueModalPartnerName, redemptionId);
  if (!batch) return;

  pprValueModalAvailablePoints = batch.points + getPprPartnerUnredeemedPoints(pprValueModalPartnerName);
  if (els.pprRedeemPointsInput) {
    els.pprRedeemPointsInput.value = String(batch.points);
    els.pprRedeemPointsInput.max = String(pprValueModalAvailablePoints);
  }
  if (els.pprValueInput) els.pprValueInput.value = String(batch.value);
  renderPprRedemptionPreview(batch);
  updatePprValuationPreview();
}

function updatePprValuationPreview() {
  const partnerPoints = Math.max(0, toNumber(els.pprRedeemPointsInput?.value));
  const totalValue = Math.max(0, toNumber(els.pprValueInput?.value));
  if (!els.pprValuationPreview) return;

  const redemptionId = els.pprRedemptionBatchSelect?.value || "";
  const selectedBatch = pprValueModalScope === "redeemed"
    ? getPprRedemptionBatch(pprValueModalPartnerName, redemptionId)
    : null;
  const valuation = getPprValuationContext(pprValueModalPartnerName, partnerPoints, selectedBatch);
  const effectiveValue = valuation.originalPoints > 0 ? totalValue / valuation.originalPoints : null;
  const money = (amount) => {
    const rounded = Math.round((amount + Number.EPSILON) * 100) / 100;
    return `${state.currency} ${rounded.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };
  const effectiveLabel = effectiveValue === null
    ? "—"
    : money(effectiveValue);
  els.pprValuationPreview.innerHTML = `
    <div><span>Partner miles redeemed</span><strong>${escapeHtml(formatPoints(valuation.partnerPoints))}</strong></div>
    <div><span>Original card points used</span><strong>${escapeHtml(formatPoints(valuation.originalPoints))}</strong></div>
    <div><span>Total redemption value</span><strong>${escapeHtml(money(totalValue))}</strong></div>
    <div class="ppr-effective-point-value"><span>Effective value per original card point</span><strong>${escapeHtml(effectiveLabel)}${effectiveValue === null ? "" : " / pt"}</strong></div>
  `;
}

function showPprValueModal(partnerName, currentValue = 0, scope = "all", availablePoints = 0, action = "edit", selectedRedemptionId = "", targetPurchaseId = "") {
  pprValueModalPartnerName = partnerName;
  pprValueModalScope = scope;
  pprValueModalAvailablePoints = toNumber(availablePoints);
  pprValueModalAction = action;
  pprValueModalBasePoints = toNumber(availablePoints);
  pprValueModalBaseValue = toNumber(currentValue);
  pprValueModalTargetPurchaseId = String(targetPurchaseId || "");

  const isRedeemedBatchAction = scope === "redeemed";
  const batches = isRedeemedBatchAction ? getPprRedemptionBatches(partnerName) : [];
  const topUpOnlyRedemption = isRedeemedBatchAction && !batches.length && action !== "delete";
  pprValueModalTopUpOnly = topUpOnlyRedemption;
  if (isRedeemedBatchAction && !batches.length && action === "delete") {
    showToast(`No PPR-created redemption is available for ${partnerName}. Edit RP Spends redemptions in Reward Points.`);
    pprValueModalPartnerName = null;
    return;
  }

  if (els.pprValueModalTitle) {
    els.pprValueModalTitle.textContent = isRedeemedBatchAction
      ? action === "delete" ? "Delete PPR Redemption" : "Edit PPR Redemption"
      : "Reward Point Valuation";
  }
  if (els.pprValueModalPartner) {
    els.pprValueModalPartner.textContent = `Partner: ${partnerName}`;
  }

  if (els.pprRedemptionBatchField) {
    els.pprRedemptionBatchField.style.display = isRedeemedBatchAction && !topUpOnlyRedemption ? "block" : "none";
  }
  if (els.pprRedemptionBatchSelect) {
    els.pprRedemptionBatchSelect.innerHTML = batches.map((batch, index) => (
      `<option value="${escapeAttribute(batch.id)}">${escapeHtml(formatPprBatchOption(batch, index))}</option>`
    )).join("");
    if (selectedRedemptionId && batches.some((batch) => batch.id === selectedRedemptionId)) {
      els.pprRedemptionBatchSelect.value = selectedRedemptionId;
    }
  }

  const showInputs = !isRedeemedBatchAction || action !== "delete";
  const topUpEnabled = isRedeemedBatchAction && action !== "delete";
  if (els.pprPartnerTopUpField) els.pprPartnerTopUpField.style.display = topUpEnabled ? "block" : "none";
  if (els.pprPartnerTopUpSelect) {
    const sourcePartners = getPprExistingPartnerNames()
      .filter((name) => getPprPartnerUnredeemedPoints(name) > 0);
    els.pprPartnerTopUpSelect.innerHTML = `<option value="">No additional partner points</option>${sourcePartners.map((name) => `<option value="${escapeAttribute(name)}">${escapeHtml(name)} · ${escapeHtml(formatPoints(getPprPartnerUnredeemedPoints(name)))} available</option>`).join("")}`;
  }
  if (els.pprPartnerTopUpPoints) els.pprPartnerTopUpPoints.value = "";
  if (els.pprRedeemPointsInput) {
    els.pprRedeemPointsInput.closest(".field")?.style.setProperty("display", showInputs ? "block" : "none");
    els.pprRedeemPointsInput.value = isRedeemedBatchAction ? "" : "";
    els.pprRedeemPointsInput.max = String(pprValueModalAvailablePoints);
  }
  if (els.pprValueInput) {
    els.pprValueInput.closest(".field")?.style.setProperty("display", showInputs ? "block" : "none");
    els.pprValueInput.value = currentValue > 0 ? String(currentValue) : "";
  }
  if (els.pprValuationPreview) els.pprValuationPreview.style.display = showInputs ? "grid" : "none";
  if (els.pprValueModalDeleteBtn) {
    els.pprValueModalDeleteBtn.style.display = isRedeemedBatchAction && action === "delete" ? "inline-flex" : "none";
  }
  if (els.pprValueModalSaveBtn) {
    els.pprValueModalSaveBtn.style.display = action === "delete" ? "none" : "inline-flex";
    els.pprValueModalSaveBtn.textContent = topUpOnlyRedemption ? "Add partner points" : isRedeemedBatchAction ? "Save changes" : "Save & Distribute";
  }

  if (isRedeemedBatchAction) {
    updatePprRedemptionModalSelection();
  } else {
    renderPprRedemptionPreview(null);
    updatePprValuationPreview();
  }

  if (els.pprValueModal) els.pprValueModal.style.display = "flex";
  if (showInputs) {
    (isRedeemedBatchAction ? els.pprRedeemPointsInput : els.pprRedeemPointsInput)?.focus();
  } else {
    els.pprRedemptionBatchSelect?.focus();
  }
}

function addPprPartnerTopUpTransfer(sourcePartnerName, destinationPartnerName, points, redemptionId, createdAt, monetaryValue = 0, targetPurchaseId = "") {
  const sourceName = String(sourcePartnerName || "").trim();
  const destinationName = String(destinationPartnerName || "").trim();
  const requestedPoints = Math.max(0, Math.trunc(toNumber(points)));
  if (!sourceName || !destinationName || requestedPoints <= 0) return { error: "Enter a partner and points for the top-up." };
  const plan = getPprPartnerTransferPlan(sourceName, requestedPoints, 1, 1, 0);
  if (plan.error) return { error: plan.error };
  const allocation = normalizePprRedemptionAllocation({
    id: `${redemptionId}-topup-${createId()}`,
    redemptionId,
    points: plan.destinationPoints,
    value: monetaryValue,
    createdAt,
  });
  state.pprPartnerTransfers = [
    ...(state.pprPartnerTransfers || []),
    normalizePprPartnerTransfer({
      id: createId(),
      sourcePartnerName: sourceName,
      destinationPartnerName: destinationName,
      ratioFrom: 1,
      ratioTo: 1,
      sourcePoints: plan.sourcePoints,
      destinationPoints: plan.destinationPoints,
      redeemedPoints: plan.destinationPoints,
      monetaryValue,
      redemptionTopUp: true,
      targetPurchaseId,
      sourceAllocations: plan.sourceAllocations,
      rootLineages: plan.rootLineages,
      redemptions: [allocation],
      valueAllocations: buildPprRootValueAllocations(plan.rootLineages, monetaryValue, redemptionId),
      createdAt,
      updatedAt: createdAt,
    }),
  ];
  return { points: plan.destinationPoints };
}

function reduceRpSpendRedemptionValueForTopUp(partnerName, points, currentValue, nextValue) {
  const source = getPprCardContributionSources(partnerName).find((item) =>
    Math.abs(item.redeemedPoints - points) < 0.0001
    && Math.abs(toNumber(item.spend.pointsValue) - currentValue) < 0.01
  );
  if (!source) return false;
  const spend = source.spend;
  const ratio = currentValue > 0 ? nextValue / currentValue : 0;
  spend.pointsValue = nextValue;
  spend.pprRedemptions = (Array.isArray(spend.pprRedemptions) ? spend.pprRedemptions : []).map((entry) => ({
    ...entry,
    value: Math.round((toNumber(entry.value) * ratio + Number.EPSILON) * 100) / 100,
  }));
  return true;
}

function closePprValueModal() {
  if (els.pprValueModal) els.pprValueModal.style.display = "none";
  pprValueModalPartnerName = null;
  pprValueModalScope = "all";
  pprValueModalAvailablePoints = 0;
  pprValueModalAction = "edit";
  pprValueModalTopUpOnly = false;
  pprValueModalBasePoints = 0;
  pprValueModalBaseValue = 0;
  pprValueModalTargetPurchaseId = "";
}

async function savePprPartnerValue() {
  if (!pprValueModalPartnerName) return;

  updatePprValuationPreview();
  const pointsToRedeem = toNumber(els.pprRedeemPointsInput?.value || 0);
  const value = toNumber(els.pprValueInput?.value || 0);
  const topUpSource = String(els.pprPartnerTopUpSelect?.value || "").trim();
  const topUpPoints = Math.max(0, Math.trunc(toNumber(els.pprPartnerTopUpPoints?.value || 0)));
  const topUpAvailable = topUpSource ? getPprPartnerUnredeemedPoints(topUpSource) : 0;

  if (pointsToRedeem > pprValueModalAvailablePoints) {
    showToast(`You can redeem up to ${formatPoints(pprValueModalAvailablePoints)}.`);
    els.pprRedeemPointsInput?.focus();
    return;
  }

  if (pprValueModalScope === "unredeemed" && pointsToRedeem <= 0) {
    showToast("Enter the points to redeem.");
    els.pprRedeemPointsInput?.focus();
    return;
  }
  if (pprValueModalScope === "unredeemed" && value <= 0) {
    showToast("Enter the total redeemed value for these partner miles.");
    els.pprValueInput?.focus();
    return;
  }

  if (pprValueModalScope === "redeemed" && topUpPoints > 0) {
    if (!topUpSource) {
      showToast("Select the partner providing the additional points.");
      els.pprPartnerTopUpSelect?.focus();
      return;
    }
    if (topUpPoints > topUpAvailable) {
      showToast(`Only ${formatPoints(topUpAvailable)} are available from ${topUpSource}.`);
      els.pprPartnerTopUpPoints?.focus();
      return;
    }
  }

  const redemptionId = els.pprRedemptionBatchSelect?.value || (topUpPoints > 0 ? createId() : "");
  const selectedBatch = redemptionId ? getPprRedemptionBatch(pprValueModalPartnerName, redemptionId) : null;
  const basePoints = selectedBatch?.points || pprValueModalBasePoints;
  const baseValue = selectedBatch?.value || pprValueModalBaseValue;
  const combinedPoints = basePoints + topUpPoints;
  const topUpValue = topUpPoints > 0 && combinedPoints > 0
    ? Math.round((baseValue * (topUpPoints / combinedPoints) + Number.EPSILON) * 100) / 100
    : 0;
  const adjustedExistingValue = Math.max(0, Math.round((baseValue - topUpValue + Number.EPSILON) * 100) / 100);
  const isTopUpOnlySave = pprValueModalScope === "redeemed"
    && (pprValueModalTopUpOnly || (topUpPoints > 0 && pointsToRedeem <= 0));
  const result = pprValueModalScope === "redeemed" && !isTopUpOnlySave
    ? updatePprRedemptionBatch(
      pprValueModalPartnerName,
      redemptionId,
      pointsToRedeem,
      topUpPoints > 0 ? adjustedExistingValue : value
    )
    : pprValueModalScope === "redeemed"
      ? { redeemedPoints: topUpPoints, redeemedValue: 0, allocations: [] }
    : distributePartnerRedeemedValue(
      pprValueModalPartnerName,
      value,
      pprValueModalScope,
      pointsToRedeem || null
    );
  if (result?.error) {
    showToast(result.error);
    return;
  }
  if (pprValueModalScope === "redeemed" && topUpPoints > 0) {
    const topUpResult = addPprPartnerTopUpTransfer(topUpSource, pprValueModalPartnerName, topUpPoints, redemptionId, new Date().toISOString(), topUpValue, pprValueModalTargetPurchaseId);
    if (topUpResult.error) {
      showToast(topUpResult.error);
      return;
    }
    if (pprValueModalTopUpOnly) {
      reduceRpSpendRedemptionValueForTopUp(
        pprValueModalPartnerName,
        basePoints,
        baseValue,
        adjustedExistingValue
      );
    }
  }
  if (!result?.redeemedPoints) {
    showToast("No unredeemed partner points are available.");
    return;
  }

  const partnerName = pprValueModalPartnerName;
  const wasRedeemedEdit = pprValueModalScope === "redeemed";
  syncRpRedeemedBenefitsFromSpends();
  await saveState();
  render();
  closePprValueModal();

  showToast(result.restored
    ? `${formatPoints(result.redeemedPoints)} restored to unredeemed for ${partnerName}.`
    : wasRedeemedEdit
      ? `Updated ${formatPoints(result.redeemedPoints)} for ${partnerName}.`
      : `Redeemed ${formatPoints(result.redeemedPoints)} from ${partnerName}. ${formatMoney(result.redeemedValue)} was allocated across the consumed sources.`);
}

function deleteSelectedPprRedemption() {
  if (!pprValueModalPartnerName || pprValueModalScope !== "redeemed") return;
  const redemptionId = els.pprRedemptionBatchSelect?.value || "";
  const batch = getPprRedemptionBatch(pprValueModalPartnerName, redemptionId);
  if (!batch) {
    showToast("Select a PPR redemption to delete.");
    return;
  }
  if (!window.confirm(`Delete this ${formatPoints(batch.points)} redemption and restore its points to the original sources?`)) return;

  const partnerName = pprValueModalPartnerName;
  const result = restorePprRedemptionBatch(partnerName, redemptionId);
  if (result.error) {
    showToast(result.error);
    return;
  }
  syncRpRedeemedBenefitsFromSpends();
  saveState();
  render();
  closePprValueModal();
  showToast(`${formatPoints(result.redeemedPoints)} restored to the original ${partnerName} sources.`);
}

function populatePprManualPartnerOptions(selectedPartnerName = "") {
  if (!els.pprManualPartnerSelect) return;

  const partnerNames = getPprExistingPartnerNames();
  const selected = String(selectedPartnerName || "").trim();
  els.pprManualPartnerSelect.innerHTML = partnerNames.length
    ? partnerNames.map((partnerName) => (
      `<option value="${escapeAttribute(partnerName)}"${partnerName === selected ? " selected" : ""}>${escapeHtml(partnerName)}</option>`
    )).join("")
    : '<option value="">No partners available</option>';

  if (selected && !partnerNames.includes(selected)) {
    els.pprManualPartnerSelect.insertAdjacentHTML(
      "afterbegin",
      `<option value="${escapeAttribute(selected)}" selected>${escapeHtml(selected)}</option>`
    );
  }
}

function openPprManualPointsModal(partnerName = "", entry = null) {
  const availablePartners = getPprExistingPartnerNames();
  if (!availablePartners.length && !partnerName) {
    showToast("Add a partner program first.");
    return;
  }

  const manualEntry = entry ? normalizePprManualPoint(entry) : null;
  pprManualEditingId = manualEntry?.id || "";
  populatePprManualPartnerOptions(manualEntry?.partnerName || partnerName || availablePartners[0] || "");
  if (els.pprManualModalTitle) els.pprManualModalTitle.textContent = manualEntry ? "Edit Partner Points" : "Add Partner Points";
  if (els.pprManualSaveBtn) els.pprManualSaveBtn.textContent = manualEntry ? "Save changes" : "Add points";
  if (els.pprManualPointsInput) els.pprManualPointsInput.value = manualEntry ? String(manualEntry.points) : "";
  if (els.pprManualValueInput) els.pprManualValueInput.value = manualEntry ? String(manualEntry.value) : "";
  if (els.pprManualNotesInput) els.pprManualNotesInput.value = manualEntry?.notes || "";
  if (els.pprManualDateInput) els.pprManualDateInput.value = manualEntry?.date || "";
  if (els.pprManualModal) els.pprManualModal.style.display = "flex";
  els.pprManualPointsInput?.focus();
}

function closePprManualPointsModal() {
  if (els.pprManualModal) els.pprManualModal.style.display = "none";
  pprManualEditingId = "";
}

async function savePprManualPoints() {
  const isEditing = Boolean(pprManualEditingId);
  const partnerName = String(els.pprManualPartnerSelect?.value || "").trim();
  const points = toNumber(els.pprManualPointsInput?.value || 0);
  const existingEntry = isEditing
    ? (state.pprManualPoints || []).find((entry) => entry.id === pprManualEditingId)
    : null;
  const value = toNumber(els.pprManualValueInput?.value || 0);
  const notes = String(els.pprManualNotesInput?.value || "").trim();
  const date = String(els.pprManualDateInput?.value || "").trim();

  if (!partnerName) {
    showToast("Select a partner first.");
    els.pprManualPartnerSelect?.focus();
    return;
  }

  if (points < 0) {
    showToast("Points cannot be negative.");
    return;
  }

  if (value < 0) {
    showToast("Monetary value cannot be negative.");
    return;
  }

  const alreadyRedeemedPoints = toNumber(existingEntry?.redeemedPoints);
  const alreadyTransferredPoints = existingEntry
    ? getPprSourceTransferredPoints("manual", existingEntry.id)
    : 0;
  const committedPoints = alreadyRedeemedPoints + alreadyTransferredPoints;
  if (isEditing && points < committedPoints) {
    showToast(`Points cannot be lower than the committed ${formatPoints(committedPoints)}.`);
    els.pprManualPointsInput?.focus();
    return;
  }

  const updatedEntry = normalizePprManualPoint({
    id: pprManualEditingId || createId(),
    partnerName,
    points,
    value,
    redeemedPoints: alreadyRedeemedPoints,
    redeemedValue: toNumber(existingEntry?.redeemedValue),
    redemptions: Array.isArray(existingEntry?.redemptions) ? existingEntry.redemptions : [],
    notes,
    date,
    createdAt: pprManualEditingId
      ? (state.pprManualPoints || []).find((entry) => entry.id === pprManualEditingId)?.createdAt
      : new Date().toISOString(),
  });
  state.pprManualPoints = pprManualEditingId
    ? (state.pprManualPoints || []).map((entry) => entry.id === pprManualEditingId ? updatedEntry : entry)
    : [
      ...(state.pprManualPoints || []),
      updatedEntry,
    ];

  await saveState();
  closePprManualPointsModal();
  render();
  showToast(isEditing ? "Partner points updated." : "Partner points added.");
}

function renderPprWidget() {
  const summary = getPprSummary();

  const pprRenderPrograms = document.getElementById("pprRenderPrograms");
  const pprRenderRedeemed = document.getElementById("pprRenderRedeemed");
  const pprRenderUnredeemed = document.getElementById("pprRenderUnredeemed");
  const redeemedPartnerPoints = summary.redeemedRows.reduce((sum, row) => sum + toNumber(row.points), 0);
  const unredeemedPartnerPoints = summary.unredeemedRows.reduce((sum, row) => sum + toNumber(row.points), 0);
  if (pprRenderPrograms) pprRenderPrograms.textContent = String(summary.partnerCount);
  if (pprRenderRedeemed) pprRenderRedeemed.textContent = formatPoints(redeemedPartnerPoints);
  if (pprRenderUnredeemed) pprRenderUnredeemed.textContent = formatPoints(unredeemedPartnerPoints);

  if (els.dashboardPprValue) {
    els.dashboardPprValue.textContent = formatPoints(summary.totalPoints);
  }

  if (els.dashboardPprHint) {
    els.dashboardPprHint.textContent = "";
  }

  if (els.pprWidgetTotal) {
    els.pprWidgetTotal.textContent = formatPoints(summary.totalPoints);
  }

  if (els.pprWidgetCount) {
    els.pprWidgetCount.textContent = String(summary.partnerCount);
  }

  if (els.pprWidgetHint) {
    els.pprWidgetHint.textContent = summary.purchaseCount
      ? `${summary.purchaseCount} partner entr${summary.purchaseCount === 1 ? "y" : "ies"} recorded.`
      : "Hotel and airline partner points entered through RP Spends.";
  }

  if (!els.pprWidgetList) return;

  if (!summary.purchaseCount) {
    els.pprWidgetList.innerHTML = `
      <div class="empty-state ppr-empty-state">
        <div class="empty-icon" aria-hidden="true"></div>
        <h3>No partner rewards yet</h3>
        <p class="empty-copy">Select Hotel/Airline Partners in RP Spends and enter the partner name to see rewards here.</p>
      </div>
    `;
    return;
  }

  if (!els.pprWidgetList) return;

  if (!summary.purchaseCount) {
    els.pprWidgetList.innerHTML = `
      <div class="empty-state ppr-empty-state">
        <div class="empty-icon" aria-hidden="true"></div>
        <h3>No partner rewards yet</h3>
        <p class="empty-copy">Select Hotel/Airline Partners in RP Spends and enter the partner name to see rewards here.</p>
      </div>
    `;
    return;
  }

  const renderPprTable = ({ rows, title, pointsHeader, valueHeader, statusLabel, statusColor, scope, emptyText }) => {
    const tableRows = rows.length
      ? rows.map((row) => {
        const distributableValue = toNumber(row.value);
        const originalPointValue = scope === "redeemed"
          ? getPprCardBackedValuePerOriginalPoint(row.partnerName)
          : null;
        const originalPointValueHtml = originalPointValue !== null
          ? `<span class="ppr-original-point-value">₹ ${originalPointValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/pt</span>`
          : "";
        const originalPointValueCell = scope === "redeemed"
          ? `<div class="money-cell ppr-rate-cell">${originalPointValueHtml || '<span class="ppr-rate-unavailable">—</span>'}</div>`
          : "";
        const partnerEntryCountHtml = scope === "redeemed"
          ? ""
          : `<span class="card-meta" style="display: block; margin-top: 3px; font-size: 0.85rem;">${escapeHtml(`${row.purchases} ${row.purchases === 1 ? "entry" : "entries"}`)}</span>`;
        const addManualButton = scope === "unredeemed"
          ? `
              <button class="icon-button subtle ppr-add-manual-points" data-partner-name="${escapeAttribute(row.partnerName)}" title="Add manual partner points" aria-label="Add manual partner points" style="padding: 4px;">
                <svg viewBox="0 0 24 24" width="14">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            `
          : "";
        const deleteRedemptionButton = scope === "redeemed"
          ? `
              <button class="icon-button subtle ppr-delete-redemption" data-partner-name="${escapeAttribute(row.partnerName)}" data-ppr-scope="redeemed" title="Delete a PPR redemption" aria-label="Delete a PPR redemption" style="padding:4px;">
                <svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
              </button>
            `
          : "";
        const transferButton = scope === "unredeemed"
          ? `
              <button class="icon-button subtle ppr-transfer-points" data-partner-name="${escapeAttribute(row.partnerName)}" title="Transfer to another partner" aria-label="Transfer ${escapeAttribute(row.partnerName)} points to another partner" style="padding:4px;">
                <svg viewBox="0 0 24 24" width="14" aria-hidden="true"><path d="M5 8h11M13 5l3 3-3 3M19 16H8M11 13l-3 3 3 3" /></svg>
              </button>
            `
          : "";
        // Keep transfer paths inside the partner-details popup only; summary
        // rows should remain compact and display the usual partner fields.
        const traceHtml = "";
        return `
        <article class="card-row ppr-partner-row" data-partner-name="${escapeAttribute(row.partnerName)}" data-ppr-scope="${escapeAttribute(scope)}" tabindex="0" role="button" aria-label="View details for ${escapeAttribute(row.partnerName)}" style="padding: 10px 12px; gap: 0; align-items: center; margin: 0;">
          <div class="ppr-partner-details" style="display:flex; flex:1; min-width:0; flex-direction:column; justify-content:center; gap:4px; padding:0 6px;">
            <div class="ppr-partner-name-line" style="display:flex; width:100%; min-width:0; align-items:center; justify-content:space-between; gap:8px;">
              <span class="ppr-partner-name" style="display:block; flex:1 1 auto; min-width:0; overflow:hidden; color:#f6f8fb; font-size:.76rem; font-weight:800; line-height:1.25; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(row.partnerName || "Partner")}</span>
            </div>
            ${partnerEntryCountHtml}
            ${traceHtml}
          </div>
          ${originalPointValueCell}
          <div class="money-cell" style="min-width: 112px; padding: 0 6px; text-align: center; flex-direction: row; gap: 6px;">
            <strong style="color: #10b981; font-size: 1rem;">${escapeHtml(formatPoints(row.points))}</strong>
          </div>
          <div class="money-cell" style="min-width: 112px; padding: 0 6px; text-align: center; flex-direction: row; gap: 6px;">
            <strong style="color: #3b82f6; font-size: 1rem;">${escapeHtml(formatMoney(row.value || 0))}</strong>
          </div>
          <div class="money-cell ppr-status-cell" style="min-width: 84px; padding: 0 6px; text-align: center; flex-direction: row; gap: 6px;">
            <span style="display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: ${statusColor};"></span>
            <span style="color: ${statusColor}; font-weight: 500; font-size: 0.9rem;">${statusLabel}</span>
          </div>
          <div class="money-cell ppr-actions-cell" style="min-width: 82px; padding: 0 6px; justify-content: center;">
            <div class="row-actions inline-actions" style="gap: 4px;">
              <button class="icon-button subtle ppr-edit-value" data-partner-name="${escapeAttribute(row.partnerName)}" data-current-value="${distributableValue}" data-ppr-points="${escapeAttribute(row.points)}" data-ppr-scope="${scope}" title="Enter redeemed value" aria-label="Enter redeemed value" style="padding: 4px;">
                <span class="ppr-rupee-icon" aria-hidden="true">₹</span>
              </button>
              ${deleteRedemptionButton}
              ${transferButton}
              ${addManualButton}
            </div>
          </div>
        </article>
      `;
      }).join("")
      : `<div class="ppr-table-empty">${escapeHtml(emptyText)}</div>`;

    return `
      <section class="ppr-summary-table-panel" aria-label="${escapeAttribute(title)}">
        <div class="ppr-summary-table-title">${escapeHtml(title)}</div>
        <div class="cards-table ppr-table" data-ppr-scope="${escapeAttribute(scope)}">
          <div class="table-head" style="padding: 10px 12px; gap: 0; margin: 0; margin-bottom: 0;">
            <span style="flex: 1; padding: 0 6px;">PARTNER DETAILS</span>
            ${scope === "redeemed" ? '<span class="ppr-rate-heading">VALUE PER CARD POINT</span>' : ""}
            <span style="min-width: 112px; padding: 0 6px; text-align: center;">${escapeHtml(pointsHeader)}</span>
            <span style="min-width: 112px; padding: 0 6px; text-align: center;">${escapeHtml(valueHeader)}</span>
            <span style="min-width: 84px; padding: 0 6px; text-align: center;">STATUS</span>
            <span style="min-width: 82px; padding: 0 6px; text-align: center;"></span>
          </div>
          ${tableRows}
        </div>
      </section>
    `;
  };

  els.pprWidgetList.innerHTML = `
    <div class="ppr-summary-tables-grid">
      ${renderPprTable({
        rows: summary.redeemedRows,
        title: "Redeemed Partner Points",
        pointsHeader: "REDEEMED POINTS",
        valueHeader: "REDEEMED VALUE",
        statusLabel: "Redeemed",
        statusColor: "#10b981",
        scope: "redeemed",
        emptyText: "No redeemed partner points yet.",
      })}
      ${renderPprTable({
        rows: summary.unredeemedRows,
        title: "Unredeemed Partner Points",
        pointsHeader: "UNREDEEMED POINTS",
        valueHeader: "UNREDEEMED VALUE",
        statusLabel: "Unredeemed",
        statusColor: "#f59e0b",
        scope: "unredeemed",
        emptyText: "No unredeemed partner points.",
      })}
    </div>
  `;
}

function closePprDetailsModal() {
  if (els.pprDetailsModal) els.pprDetailsModal.style.display = "none";
}

function getPprPartnerDetailGroups(partnerName, scope = "all") {
  const displayPartnerName = String(partnerName || "").trim();
  if (!displayPartnerName) return [];

  const groups = new Map();
  getPprCardContributionSources(displayPartnerName).forEach((source) => {
    const displayPoints = scope === "redeemed"
      ? source.redeemedPoints
      : scope === "unredeemed"
        ? source.remainingPoints
        : source.sourcePoints;
    if (displayPoints <= 0) return;

    const displayValue = scope === "unredeemed" ? 0 : toNumber(source.spend.pointsValue);
    const existing = groups.get(source.purchaseId) || {
      purchaseId: source.purchaseId,
      productName: source.spend.productName || "Reward spend",
      purchasedFrom: source.spend.purchasedFrom || source.partnerName || displayPartnerName,
      latestDate: source.createdAt || "",
      points: 0,
      value: 0,
      items: [],
    };
    existing.points += displayPoints;
    existing.value += displayValue;
    existing.items.push({
      ...source.spend,
      pprDisplayPoints: displayPoints,
      pprDisplayValue: displayValue,
    });
    if (new Date(source.createdAt || 0) > new Date(existing.latestDate || 0)) {
      existing.latestDate = source.createdAt || existing.latestDate;
    }
    groups.set(source.purchaseId, existing);
  });

  const manualGroups = getPprManualPointEntries()
    .filter((entry) => normalizePprPartnerName(entry.partnerName) === normalizePprPartnerName(displayPartnerName))
    .map((entry) => {
      const entryPoints = toNumber(entry.points);
      const redeemedPoints = Math.min(entryPoints, toNumber(entry.redeemedPoints));
      const remainingPoints = Math.max(0, entryPoints - redeemedPoints);
      const points = scope === "redeemed"
        ? redeemedPoints
        : scope === "unredeemed"
          ? remainingPoints
          : entryPoints;
      if (points <= 0) return null;

      const remainingValue = entryPoints > 0
        ? toNumber(entry.value) * (remainingPoints / entryPoints)
        : toNumber(entry.value);
      const value = scope === "redeemed"
        ? toNumber(entry.redeemedValue)
        : scope === "unredeemed"
          ? remainingValue
          : remainingValue + toNumber(entry.redeemedValue);
      return {
        purchaseId: `manual-${entry.id}`,
        productName: "Manual partner points",
        purchasedFrom: displayPartnerName,
        latestDate: entry.createdAt || "",
        points,
        value,
        isManual: true,
        allowManualActions: true,
        manualEntry: entry,
        items: [],
      };
    })
    .filter(Boolean);

  const transferGroups = getPprPartnerTransferSources(displayPartnerName)
    .map((source) => {
      const transfer = source.transfer;
      const points = scope === "redeemed"
        ? source.redeemedPoints
        : scope === "unredeemed"
          ? source.remainingPoints
          : transfer.destinationPoints;
      if (points <= 0) return null;
      return {
        purchaseId: `transfer-${transfer.id}`,
        productName: `${transfer.sourcePartnerName} → ${transfer.destinationPartnerName}`,
        purchasedFrom: transfer.destinationPartnerName,
        latestDate: transfer.updatedAt || transfer.createdAt || "",
        points,
        value: scope === "unredeemed" ? 0 : transfer.monetaryValue,
        isTransfer: true,
        transfer,
        traces: getPprTransferTraceLabels(transfer),
        items: [],
      };
    })
    .filter(Boolean);

  // Redemption top-ups belong to the redemption that consumed them. Merge
  // them into that source block instead of showing an extra same-partner
  // transfer card.
  const standaloneTransferGroups = transferGroups.filter((group) => {
    if (!group.transfer?.redemptionTopUp) return true;
    const redemptionIds = new Set((group.transfer.redemptions || []).map((item) => item.redemptionId));
    let targetGroup = Array.from(groups.values()).find((candidate) =>
      (group.transfer.targetPurchaseId && candidate.purchaseId === group.transfer.targetPurchaseId)
      ||
      (candidate.items || []).some((item) =>
        (item.pprRedemptions || []).some((allocation) => redemptionIds.has(allocation.redemptionId))
      )
    );
    if (!targetGroup && !group.transfer.targetPurchaseId) {
      targetGroup = Array.from(groups.values()).sort((a, b) =>
        Math.abs(new Date(a.latestDate || 0) - new Date(group.latestDate || 0))
        - Math.abs(new Date(b.latestDate || 0) - new Date(group.latestDate || 0))
      )[0];
    }
    if (!targetGroup) return false;
    const topUpPoints = group.points;
    const topUpValue = group.value;
    targetGroup.points += topUpPoints;
    targetGroup.value += topUpValue;
    targetGroup.items.push({
      id: `topup-${group.transfer.id}`,
      productName: "Additional partner points",
      pprDisplayPoints: topUpPoints,
      pprDisplayValue: topUpValue,
      originatingCardId: "",
      topUpTrace: group.traces?.join("; ") || "Partner top-up",
      pprRedemptions: group.transfer.redemptions || [],
    });
    return false;
  });

  return [...Array.from(groups.values()), ...manualGroups, ...standaloneTransferGroups]
    .sort((a, b) => new Date(b.latestDate || 0) - new Date(a.latestDate || 0));
}

function handlePprWidgetAction(event) {
  const transferButton = event.target.closest(".ppr-transfer-points");
  if (transferButton) {
    event.stopPropagation();
    openPprPartnerTransferModal(transferButton.dataset.partnerName || "");
    return;
  }

  const addManualButton = event.target.closest(".ppr-add-manual-points");
  if (addManualButton) {
    event.stopPropagation();
    openPprManualPointsModal(addManualButton.dataset.partnerName || "");
    return;
  }

  const deleteRedemptionButton = event.target.closest(".ppr-delete-redemption");
  if (deleteRedemptionButton) {
    event.stopPropagation();
    showPprValueModal(
      deleteRedemptionButton.dataset.partnerName || "",
      0,
      "redeemed",
      0,
      "delete"
    );
    return;
  }

  const editButton = event.target.closest(".ppr-edit-value");
  if (editButton) {
    event.stopPropagation();
    const partnerName = editButton.dataset.partnerName || "";
    const currentValue = toNumber(editButton.dataset.currentValue);
    const scope = editButton.dataset.pprScope || "all";
    const availablePoints = toNumber(editButton.dataset.pprPoints);
    showPprValueModal(partnerName, currentValue, scope, availablePoints);
    return;
  }

  const row = event.target.closest(".ppr-partner-row");
  if (!row) return;

  showPprPartnerDetails(row.dataset.partnerName || row.textContent || "Partner", row.dataset.pprScope || "all");
}

function showPprPartnerDetails(partnerName, scope = "all") {
  const detailGroups = getPprPartnerDetailGroups(partnerName, scope);
  const getDetailGroupPoints = (group) => toNumber(group.points);
  const getDetailGroupValue = (group) => toNumber(group.value);
  const totalPoints = detailGroups.reduce((sum, group) => sum + getDetailGroupPoints(group), 0);
  const totalValue = detailGroups.reduce((sum, group) => sum + getDetailGroupValue(group), 0);
  const totalEntries = detailGroups.length;

  const getContributingCardLabel = (item) => {
    const card = getCardById(item.originatingCardId || item.sourceCardId || "");
    return card ? formatCardName(card) : "Card not found";
  };

  const getGroupCardLabels = (group) => {
    const labels = [...new Set(group.items.flatMap((item) => {
      if (item.topUpTrace) {
        return [String(item.topUpTrace).split(" → ")[0].trim()];
      }
      return [getContributingCardLabel(item)];
    }).filter(Boolean))];
    return labels.length ? labels : ["Card not found"];
  };

  if (els.pprDetailsModalTitle) els.pprDetailsModalTitle.textContent = partnerName;
  if (els.pprDetailsModalSubtitle) {
    const scopeLabel = scope === "redeemed" ? "redeemed" : scope === "unredeemed" ? "unredeemed" : "recorded";
    els.pprDetailsModalSubtitle.textContent = `${totalEntries} ${totalEntries === 1 ? "entry" : "entries"} | ${formatPoints(totalPoints)} ${scopeLabel} | ${formatMoney(totalValue)}`;
  }

  if (els.pprDetailsModalBody) {
    if (!detailGroups.length) {
      els.pprDetailsModalBody.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon" aria-hidden="true"></div>
          <h3>No associated RP spends</h3>
          <p class="empty-copy">No RP spend entries were found for this partner.</p>
        </div>
      `;
    } else {
      els.pprDetailsModalBody.innerHTML = detailGroups.map((group) => {
        const groupPoints = getDetailGroupPoints(group);
        const groupValue = getDetailGroupValue(group);
        const groupCardLabels = group.isManual
          ? ["Manual entry"]
          : group.isTransfer
            ? ["Partner transfer"]
            : getGroupCardLabels(group);
        const manualDate = group.isManual && group.manualEntry?.date
          ? `<div class="ppr-detail-meta">${escapeHtml(formatDateTime(group.manualEntry.date))}</div>`
          : "";
        const manualNotes = group.isManual && group.manualEntry?.notes
          ? `<div class="ppr-detail-meta">${escapeHtml(group.manualEntry.notes)}</div>`
          : "";
        const transferDetails = group.isTransfer
          ? `
              <div class="ppr-detail-meta">Ratio ${group.transfer.ratioFrom}:${group.transfer.ratioTo} · ${escapeHtml(formatPoints(group.transfer.sourcePoints))} source points${group.transfer.bonusPoints > 0 ? ` · ${escapeHtml(formatPoints(group.transfer.bonusPoints))} bonus` : ""}</div>
              <div class="ppr-detail-trace-list">${group.traces.map((trace) => `<span>${escapeHtml(trace)}</span>`).join("")}</div>
            `
          : "";
        const groupRedemptionId = group.isTransfer
          ? (group.transfer?.redemptions || [])[0]?.redemptionId || ""
          : (group.items || []).flatMap((item) => item.pprRedemptions || [])[0]?.redemptionId || "";
        const additionalPointsButton = scope === "redeemed"
          ? `<button type="button" class="primary-button ppr-open-group-topup" data-ppr-partner="${escapeAttribute(partnerName)}" data-ppr-redemption-id="${escapeAttribute(groupRedemptionId)}" data-ppr-purchase-id="${escapeAttribute(group.purchaseId)}" data-ppr-group-value="${escapeAttribute(groupValue)}" data-ppr-group-points="${escapeAttribute(groupPoints)}">Redeem additional points</button>`
          : "";
        return `
          <article class="ppr-detail-card">
            <div class="ppr-detail-card-head">
              <div>
                <strong>${escapeHtml(group.productName || "Reward spend")}</strong>
                <div class="ppr-detail-meta">${group.isManual ? "Partner-specific points" : group.isTransfer ? "Transferred partner points" : `Contributed by: ${escapeHtml(groupCardLabels.join(", "))}`}</div>
                ${manualDate}
                ${manualNotes}
                ${transferDetails}
              </div>
              <div class="ppr-detail-actions">
                <div class="ppr-detail-badges">
                <span>${escapeHtml(formatPoints(groupPoints))}</span>
                <span>${escapeHtml(formatMoney(groupValue))}</span>
                </div>
                ${group.isManual && group.allowManualActions ? `<div class="ppr-detail-manual-actions">
                  <button type="button" class="ghost-button" data-ppr-edit-manual="${escapeAttribute(group.manualEntry.id)}">Edit</button>
                  <button type="button" class="icon-button subtle" data-ppr-delete-manual="${escapeAttribute(group.manualEntry.id)}" title="Delete manual partner points" aria-label="Delete manual partner points">
                    <svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
                  </button>
                </div>` : ""}
                ${group.isTransfer ? `<div class="ppr-detail-manual-actions">
                  <button type="button" class="ghost-button" data-ppr-edit-transfer="${escapeAttribute(group.transfer.id)}">Edit</button>
                  <button type="button" class="icon-button subtle" data-ppr-delete-transfer="${escapeAttribute(group.transfer.id)}" title="Delete partner transfer" aria-label="Delete partner transfer">
                    <svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
                  </button>
                </div>` : ""}
              </div>
            </div>
            ${group.isManual || group.isTransfer ? "" : `<div class="ppr-detail-items">
              ${group.items.map((item) => `
                <div class="ppr-detail-item">
                  <div>
                    <strong>${escapeHtml(item.productName || "Reward spend")}</strong>
                    <div class="ppr-detail-meta">${escapeHtml(item.topUpTrace || getContributingCardLabel(item))}</div>
                    <div class="ppr-detail-meta">
                      ${escapeHtml(formatPoints(item.pprDisplayPoints))} | ${escapeHtml(formatMoney(item.pprDisplayValue))} redeemed value
                    </div>
                  </div>
                  <div class="ppr-detail-manual-actions">
                    ${item.topUpTrace ? "" : `${additionalPointsButton}
                    <button type="button" class="ghost-button" data-ppr-open-rp="${escapeAttribute(item.id)}">Edit source transfer</button>
                    <button type="button" class="icon-button subtle" data-ppr-delete-rp-source="${escapeAttribute(item.id)}" title="Delete source transfer" aria-label="Delete source transfer">
                      <svg viewBox="0 0 24 24" width="14"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3" /></svg>
                    </button>`}
                  </div>
                </div>
              `).join("")}
            </div>`}
          </article>
        `;
      }).join("");
    }
  }

  if (els.pprDetailsModal) els.pprDetailsModal.style.display = "flex";
}

function handlePprDetailsAction(event) {
  const topUpButton = event.target.closest(".ppr-open-group-topup");
  if (topUpButton) {
    const partnerName = topUpButton.dataset.pprPartner || "";
    const groupValue = toNumber(topUpButton.dataset.pprGroupValue);
    const groupPoints = toNumber(topUpButton.dataset.pprGroupPoints);
    closePprDetailsModal();
    showPprValueModal(partnerName, groupValue, "redeemed", groupPoints, "edit", topUpButton.dataset.pprRedemptionId || "", topUpButton.dataset.pprPurchaseId || "");
    return;
  }

  const deleteRpSourceButton = event.target.closest("[data-ppr-delete-rp-source]");
  if (deleteRpSourceButton) {
    const rpSpend = state.rpSpends.find((item) => item.id === deleteRpSourceButton.dataset.pprDeleteRpSource);
    if (!rpSpend || !isPartnerProgramRpSpend(rpSpend)) return;
    const dependentTransfers = getPprPartnerTransferIdsUsingSource("card", rpSpend.id);
    const linkedTopUps = new Set(
      (state.pprPartnerTransfers || [])
        .filter((transfer) => transfer.redemptionTopUp === true
          && (String(transfer.targetPurchaseId || "") === String(rpSpend.purchaseId || "")
            || transfer.sourceAllocations.some((allocation) => allocation.type === "card" && allocation.sourceId === rpSpend.id)))
        .map((transfer) => transfer.id)
    );
    linkedTopUps.forEach((id) => dependentTransfers.add(id));
    const dependentCopy = dependentTransfers.size
      ? ` This also removes and restores ${dependentTransfers.size} downstream transfer${dependentTransfers.size === 1 ? "" : "s"}.`
      : "";
    if (!window.confirm(`Delete this card-to-partner transfer and restore its card points?${dependentCopy}`)) return;
    if (dependentTransfers.size) {
      state.pprPartnerTransfers = (state.pprPartnerTransfers || [])
        .filter((transfer) => !dependentTransfers.has(transfer.id));
    }
    state.rpSpends = state.rpSpends.filter((item) => item.id !== rpSpend.id);
    syncRpRedeemedBenefitsFromSpends();
    saveState();
    closePprDetailsModal();
    render();
    showToast("Source transfer deleted and card points restored.");
    return;
  }

  const editTransferButton = event.target.closest("[data-ppr-edit-transfer]");
  if (editTransferButton) {
    const transfer = getPprPartnerTransferById(editTransferButton.dataset.pprEditTransfer);
    if (transfer) {
      closePprDetailsModal();
      openPprPartnerTransferModal(transfer.sourcePartnerName, transfer);
    }
    return;
  }

  const deleteTransferButton = event.target.closest("[data-ppr-delete-transfer]");
  if (deleteTransferButton) {
    deletePprPartnerTransferById(deleteTransferButton.dataset.pprDeleteTransfer);
    return;
  }

  const deleteManualButton = event.target.closest("[data-ppr-delete-manual]");
  if (deleteManualButton) {
    const entryId = deleteManualButton.dataset.pprDeleteManual;
    const entry = getPprManualPointEntries().find((item) => item.id === entryId);
    if (!entry) return;
    const dependentTransfers = getPprPartnerTransferIdsUsingSource("manual", entryId);
    const dependentCopy = dependentTransfers.size
      ? ` This also removes and restores ${dependentTransfers.size} downstream transfer${dependentTransfers.size === 1 ? "" : "s"}.`
      : "";
    if (!window.confirm(`Delete manual partner points for ${entry.partnerName}?${dependentCopy}`)) return;

    if (dependentTransfers.size) removePprPartnerTransfersUsingSource("manual", entryId);
    state.pprManualPoints = (state.pprManualPoints || []).filter((item) => item.id !== entryId);
    saveState();
    closePprDetailsModal();
    render();
    showToast("Manual partner points deleted.");
    return;
  }

  const editManualButton = event.target.closest("[data-ppr-edit-manual]");
  if (editManualButton) {
    const entry = getPprManualPointEntries().find((item) => item.id === editManualButton.dataset.pprEditManual);
    if (entry) {
      closePprDetailsModal();
      openPprManualPointsModal(entry.partnerName, entry);
    }
    return;
  }

  const button = event.target.closest("[data-ppr-open-rp]");
  if (!button) return;

  const rpSpend = state.rpSpends.find((item) => item.id === button.dataset.pprOpenRp);
  if (!rpSpend) return;

  closePprDetailsModal();
  showView("rpSpends");
  populateRpSpendForm(rpSpend);
  scrollToPageTop();
}

function getViewTitle(view) {
  switch (normalizeViewName(view)) {
    case "expenses":
      return "Expense tracker";
    case "tools":
      return "Tools";
    case "portfolio":
      return "Card Portfolio";
    case "wallet":
      return "Wallet";
    case "swipes":
      return "Swipes";
    case "rpSpends":
      return "Redemption";
    case "ppr":
      return "Partner Program Rewards";
    case "statements":
      return "Statements";
    case "lounge":
      return "Airport Lounge / Other Benefits";
    case "intlTravel":
      return "International Travel Expenses";
    case "interestIncome":
      return "Interest & Additional Income";
      case "investments":
        return "Investments";
    default:
      return "Personal Finance";
  }
}

function updateAppHeaderTitle(view = state.currentView) {
  if (els.appPageTitle) {
    els.appPageTitle.textContent = getViewTitle(view);
  }
}

function getLoungeVisitTotal() {
  return state.loungeVisits.reduce((sum, visit) => sum + toNumber(visit.total), 0);
}

function getCardById(cardId) {
  const cache = getRenderCacheMap("cardsById");
  if (cache && cardId && cache.has(cardId)) return cache.get(cardId);

  const card = state.cards.find((item) => item.id === cardId);
  if (cache && cardId) cache.set(cardId, card);
  return card;
}

function getStatus(net) { 
  if (net > 0) return { key: "profit", label: "Profit" };
  if (net < 0) return { key: "loss", label: "Loss" };
  return { key: "breakeven", label: "Recovered" };
}

function renderWallet() {
  if (!els.walletCardsGrid) return;
  const allCards = [...(state.cards || [])];
  const cards = allCards.filter((card) => !card.isGreyedOut)
    .sort((a, b) => formatCardName(a).localeCompare(formatCardName(b)));
  const getBoughtPointTotals = (card) => (state.rpSpends || [])
    .filter((spend) => spend?.pointSource === "bought" && spend.cardId === card.id)
    .reduce((result, spend) => {
      result.points += toNumber(spend.boughtPoints || spend.points);
      result.amount += toNumber(spend.boughtAmountPaid || spend.cardPaid);
      return result;
    }, { points: 0, amount: 0 });
  const totals = cards.reduce((result, card) => {
    const points = getCardPointAllocation(card);
    const bought = getBoughtPointTotals(card);
    const boughtRemaining = Math.min(bought.points, points.normalRemainingPoints);
    result.earned += Math.max(0, points.normalRemainingPoints - boughtRemaining);
    return result;
  }, { earned: 0 });

  if (els.walletEarnedPoints) els.walletEarnedPoints.textContent = formatPoints(totals.earned);
  if (els.walletCardsTracked) els.walletCardsTracked.textContent = String(cards.length);

  if (!cards.length) {
    els.walletCardsGrid.innerHTML = `<div class="wallet-empty">No cards in Card Portfolio yet.</div>`;
    return;
  }

  els.walletCardsGrid.innerHTML = cards.map((card) => {
    const allocation = getCardPointAllocation(card);
    const total = allocation.totalUnredeemedPoints;
    const bought = getBoughtPointTotals(card);
    const boughtRemaining = Math.min(bought.points, allocation.normalRemainingPoints);
    const earnedRemaining = Math.max(0, allocation.normalRemainingPoints - boughtRemaining);
    const rows = [];
    if (earnedRemaining > 0) rows.push(["Earned points", formatPoints(earnedRemaining)]);
    if (boughtRemaining > 0) rows.push(["Bought points", `${formatPoints(boughtRemaining)} @ ${formatMoney(bought.amount)}`]);
    if (allocation.welcomeRemainingPoints > 0) rows.push(["Welcome Benefits", formatPoints(allocation.welcomeRemainingPoints)]);
    if (allocation.milestoneRemainingPoints > 0) rows.push(["Milestone points", formatPoints(allocation.milestoneRemainingPoints)]);
    (allocation.otherPointSources || []).forEach((source) => {
      const balance = allocation.otherRemainingBySource?.[source.id] || 0;
      if (balance > 0) rows.push([source.label || source.typeName, formatPoints(balance)]);
    });
    const breakdown = rows.map(([label, value]) => `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`).join("");
    const issuer = card.issuer || "Card";
    const displayName = formatCardName(card);
    return `<article class="wallet-card-item">
      <div class="wallet-card-banner" aria-hidden="true">${escapeHtml(displayName)}</div>
      <div class="wallet-card-body">
        <span class="wallet-card-issuer">${escapeHtml(issuer)}</span>
        <h3 title="${escapeAttribute(displayName)}">${escapeHtml(displayName)}</h3>
        <span class="wallet-card-points" data-wallet-edit-card="${escapeAttribute(card.id)}" role="button" tabindex="0" aria-label="Edit latest points for ${escapeAttribute(displayName)}">${escapeHtml(formatPoints(total))}</span>
        <div class="wallet-points-breakdown">${breakdown || `<div><span>No point balance breakdown</span><strong>—</strong></div>`}</div>
        <button type="button" class="ghost-button" data-wallet-edit-card="${escapeAttribute(card.id)}">Edit latest points</button>
      </div>
    </article>`;
  }).join("");
}

let walletEditingCardId = "";

function openWalletPointsModal(cardId) {
  const card = getCardById(cardId);
  if (!card || !els.walletPointsModal) return;
  walletEditingCardId = card.id;
  if (els.walletPointsCardName) els.walletPointsCardName.textContent = formatCardName(card);
  if (els.walletPointsInput) els.walletPointsInput.value = String(getCardUnredeemedPoints(card));
  els.walletPointsModal.style.display = "flex";
  window.setTimeout(() => els.walletPointsInput?.focus(), 0);
}

function closeWalletPointsModal() {
  if (els.walletPointsModal) els.walletPointsModal.style.display = "none";
  walletEditingCardId = "";
}

async function saveWalletPoints() {
  const card = getCardById(walletEditingCardId);
  const entered = Number(els.walletPointsInput?.value);
  if (!card || !Number.isFinite(entered) || entered < 0) {
    showToast("Enter a valid total points balance.");
    return false;
  }

  const allocation = getCardPointAllocation(card);
  const nonEarnedBalance = allocation.welcomeRemainingPoints + allocation.milestoneRemainingPoints
    + Object.values(allocation.otherRemainingBySource || {}).reduce((sum, points) => sum + points, 0);
  if (entered < nonEarnedBalance) {
    showToast(`The total cannot be below ${formatPoints(nonEarnedBalance)} non-earned points already on this card.`);
    return false;
  }

  const purchasedPoints = state.rpSpends
    .filter((spend) => spend?.pointSource === "bought" && spend.cardId === card.id)
    .reduce((sum, spend) => sum + toNumber(spend.boughtPoints || spend.points), 0);
  if (!Number.isInteger(entered)) {
    showToast("Enter a whole-number points balance.");
    return false;
  }
  const targetSourcePoints = entered - nonEarnedBalance + allocation.normalRedeemedPoints - purchasedPoints;
  if (targetSourcePoints < 0) {
    showToast("The total cannot be lower than points already held in fixed point sources.");
    return false;
  }
  const sources = getUnredeemedPointsSourceRecords(card.id);
  if (sources.length) {
    sources.forEach((source, index) => {
      source.points = index === 0 ? targetSourcePoints : 0;
      source.unredeemedPointsRecord = true;
      source.unredeemedBalanceInitialized = true;
      source.redemptionModel = "split-v2";
    });
  } else {
    state.rpSpends.push(normalizeRpSpend({
      id: createId(), cardId: card.id, points: targetSourcePoints, redeemedPoints: 0,
      unredeemedPointsRecord: true, unredeemedBalanceInitialized: true,
      redemptionModel: "split-v2", pointSource: "earned",
      purchasedFrom: "Unredeemed", productName: "Unredeemed", createdAt: new Date().toISOString(),
    }));
  }

  try {
    syncRpRedeemedBenefitsFromSpends();
    await saveState();
  } catch (error) {
    console.error("Wallet points save failed", error);
    throw error;
  }
  closeWalletPointsModal();
  render();
  showToast(`${formatCardName(card)} points balance saved.`);
  return true;
}

function createEmptyState(title, copy) {
  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.innerHTML = `
    <div class="empty-icon" aria-hidden="true"></div>
    <h3>${escapeHtml(title)}</h3>
    <p class="empty-copy">${escapeHtml(copy)}</p>
  `;
  return empty;
}

function createBlankBenefit() {
  return {
    id: createId(),
    type: defaultManualBenefitType,
    valueType: "cash",
    label: "",
    amount: 0,
    pointsAmount: 0,
  };
}

function normalizeBenefitValueType(valueType) {
  return valueType === "points" ? "points" : "cash";
}

function isPointBenefit(benefit) {
  return normalizeBenefitValueType(benefit.valueType) === "points";
}

function createId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function toNumber(value) {
  const number = parseFloat(value);
  return !isNaN(number) && isFinite(number) ? Math.max(0, number) : 0;
}

function normalizeMonth(value) {
  const text = String(value || "").trim();
  return /^\d{4}-\d{2}/.test(text) ? text.slice(0, 7) : "";
}

function parseFinancialYearLabel(value) {
  const text = String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
  const match = text.match(/\bfy\s*(\d{2}|\d{4})\s*[-/ ]\s*(\d{2}|\d{4})\b/);
  if (!match) return "";

  let start = match[1];
  let end = match[2];

  if (start.length === 4) start = start.slice(-2);
  if (end.length === 4) end = end.slice(-2);

  return `FY ${start}-${end}`;
}

function getFinancialYearLabelFromDate(value) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const startYear = month >= 4 ? year : year - 1;
  const endYear = startYear + 1;
  return `FY ${String(startYear).slice(-2)}-${String(endYear).slice(-2)}`;
}

function getCurrentFinancialYearLabel(date = new Date()) {
  return getFinancialYearLabelFromDate(date) || "FY 25-26";
}

function normalizeFinancialYear(value) {
  const parsed = parseFinancialYearLabel(value);
  if (parsed) return parsed;
  const allowedYears = ["FY 24-25", "FY 25-26", "FY 26-27", "FY 27-28", "FY 28-29", "FY 29-30"];
  const text = String(value || "").trim();
  return allowedYears.includes(text) ? text : "FY 25-26";
}

function formatMonthYear(value) {
  const normalized = normalizeMonth(value);
  if (!normalized) return "";

  const [year, month] = normalized.split("-").map(Number);
  const date = new Date(year, month - 1, 1);

  return date.toLocaleString(undefined, {
    month: "short",
    year: "numeric",
  });
}

function formatCardName(card) {
  if (!card) return "Card not found";
  return [card.issuer, card.name].filter(Boolean).join(" | ") || "Untitled card";
}

function formatCardShortName(card) {
  if (!card) return "Card not found";
  return [card.issuer, card.name].filter(Boolean).join(" ").trim() || "Card not found";
}

function formatRpSourceName(sourceId) {
  const platformNames = {
    CRED: "CRED",
    Shopwise: "Shopwise",
    Maximize: "Maximize",
    Neucoins: "Neucoins",
    "Tata Neu Voucher": "Tata Neu Voucher",
    "Axis Rewards": "Axis Rewards",
    [partnerProgramPlatformValue]: "Hotel/Airline Partners",
  };

  if (platformNames[sourceId]) return platformNames[sourceId];

  const card = getCardById(sourceId);
  return formatCardName(card);
}

function formatDateTime(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString(undefined, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatFeeBreakdown(card) {
  const currentFee = toNumber(card.annualFee) + toNumber(card.taxFee);
  const previousFee = getPreviousAnnualFeeTotal(card);
  const upcomingFee = getFutureAnnualFeeTotal(card);
  const parts = [];

  if (currentFee > 0) {
    parts.push(`Joining: ${formatMoney(currentFee)}`);
  }

  if (previousFee > 0) {
    card.previousAnnualFees.forEach((fee) => {
      const dateLabel = formatMonthYear(fee.month);
      parts.push(`${dateLabel}: ${formatMoney(fee.amount)}`);
    });
  }

  if (upcomingFee > 0) {
    card.futureAnnualFees.forEach((fee) => {
      const dateLabel = formatMonthYear(fee.month);
      parts.push(`${dateLabel}: ${formatMoney(fee.amount)}`);
    });
  }

  if (parts.length) return parts.join(" | ");
  return card.isLtf ? "LTF" : "No fee recorded";
}

function formatMoney(value) {
  const sign = value < 0 ? "-" : "";
  const amount = Math.abs(value);
  return `${sign}${state.currency} ${amount.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })}`;
}

function formatPoints(value) {
  const sign = value < 0 ? "-" : "";
  const amount = Math.abs(value);
  const label = amount === 1 ? "pt" : "pts";
  return `${sign}${amount.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })} ${label}`;
}

function formatBenefitValue(benefit) {
  return isPointBenefit(benefit)
    ? formatPoints(benefit.type === "Milestone Points" ? getMilestoneBenefitPoints(benefit) : benefit.amount)
    : formatMoney(benefit.amount);
}

function formatMixedValue(cash, points) {
  const parts = [];
  if (cash > 0) parts.push(formatMoney(cash));
  if (points > 0) parts.push(formatPoints(points));
  return parts.length ? parts.join(" + ") : formatMoney(0);
}

function formatMixedValueHtml(cash, points, pointsFirst = false) {
  if (cash > 0 && points > 0) {
    return pointsFirst
      ? `<strong>${escapeHtml(formatPoints(points))}</strong><span class="value-subline">${escapeHtml(formatMoney(cash))}</span>`
      : `<strong>${escapeHtml(formatMoney(cash))}</strong><span class="value-subline">${escapeHtml(formatPoints(points))}</span>`;
  }

  if (points > 0) {
    return `<strong>${escapeHtml(formatPoints(points))}</strong>`;
  }

  return `<strong>${escapeHtml(formatMoney(cash))}</strong>`;
}

function formatBenefitSplitHtml(cash, points, redeemedPoints = 0) {
  const cashLine = `<span class="value-row"><span>Total</span><strong>${escapeHtml(formatMoney(cash))}</strong></span>`;
  const redeemedLine = `<span class="value-row"><span>Redeemed</span><strong>${escapeHtml(formatPoints(redeemedPoints))}</strong></span>`;
  const pointsLine = `<span class="value-row"><span>Unredeemed</span><strong>${escapeHtml(formatPoints(points))}</strong></span>`;
  return `${cashLine}${redeemedLine}${pointsLine}`;
}

function formatCardBenefitsHtml(card) {
  const allocation = getCardPointAllocation(card);
  const hasWelcomePoints = card.benefits.some((benefit) => benefit?.type === welcomeBenefitPointsType);
  const genericPointIds = new Set((allocation.otherPointSources || []).map((source) => source.id));
  const visibleBenefits = card.benefits.filter((benefit, index) =>
    benefit?.type !== welcomeBenefitPointsType
    && benefit?.type !== "Milestone Points"
    && !(isPointBenefit(benefit) && genericPointIds.has(`other:${String(benefit.id || `${index}-${benefit.type || "points"}`)}`))
    && !(benefit?.type === "Unredeemed Points" && isPointBenefit(benefit) && !isRpRedeemedAutoBenefit(benefit))
  );
  const redeemedBenefits = visibleBenefits.filter((benefit) => benefit?.type === "Points Redeemed");
  const unredeemedBenefits = visibleBenefits.filter((benefit) => benefit?.type === "Unredeemed Points");
  const otherBenefits = visibleBenefits.filter((benefit) => (
    benefit?.type !== "Points Redeemed" && benefit?.type !== "Unredeemed Points"
  ));

  const hasVisibleBenefitLine = visibleBenefits.some((benefit) => !isPointBenefit(benefit)
    ? (benefit?.type !== "Points Redeemed" || toNumber(benefit.pointsAmount) > 0)
    : toNumber(benefit.amount) > 0);
  const hasVisiblePointSourceLine = allocation.welcomeRedeemedPoints > 0
    || allocation.welcomeRemainingPoints > 0
    || allocation.milestoneRedeemedPoints > 0
    || allocation.milestoneRemainingPoints > 0
    || (allocation.otherPointSources || []).some((source) => (allocation.otherRedeemedBySource?.[source.id] || 0) > 0
      || (allocation.otherRemainingBySource?.[source.id] || 0) > 0);
  if (!hasVisibleBenefitLine && !hasVisiblePointSourceLine) {
    return `<div class="benefit-breakdown muted-breakdown">No points or redemptions logged</div>`;
  }

  const welcomeRedeemedLine = hasWelcomePoints && allocation.welcomeRedeemedPoints > 0 ? `
    <span class="benefit-line benefit-line-derived welcome-benefit-redeemed-line${allocation.welcomeRedeemedPoints > 0 ? " benefit-line-redeemed" : ""}">
      <span class="benefit-line-name" style="font-style: italic;">${escapeHtml(formatPoints(allocation.welcomeRedeemedPoints))}</span>
      <span class="benefit-line-meta" style="background: rgba(16, 185, 129, 0.12); padding: 2px 8px; border-radius: 12px; font-style: italic;">Welcome Benefit (Points) | Redeemed</span>
      <strong>${escapeHtml(formatMoney(allocation.welcomeRedeemedValue))}</strong>
    </span>
  ` : "";

  const welcomeUnredeemedLine = hasWelcomePoints && allocation.welcomeRemainingPoints > 0 ? `
    <span class="benefit-line benefit-line-derived">
      <span class="benefit-line-name" style="font-style: italic;">Welcome Benefits Unredeemed</span>
      <span class="benefit-line-meta" style="background: rgba(96, 165, 250, 0.12); padding: 2px 8px; border-radius: 12px; font-style: italic;">Welcome Benefit (Points) | Unredeemed</span>
      <span class="benefit-line-value">${formatMixedValueHtml(allocation.welcomeRemainingValue, allocation.welcomeRemainingPoints)}</span>
    </span>
  ` : "";

  const milestoneRedeemedLine = allocation.milestoneRedeemedPoints > 0 ? `
    <span class="benefit-line benefit-line-derived${allocation.milestoneRedeemedPoints > 0 ? " benefit-line-redeemed" : ""}">
      <span class="benefit-line-name" style="font-style: italic;">${escapeHtml(formatPoints(allocation.milestoneRedeemedPoints))}</span>
      <span class="benefit-line-meta">Milestone Points | Redeemed</span>
      <strong>${escapeHtml(formatMoney(allocation.milestoneRedeemedValue))}</strong>
    </span>
  ` : "";

  const milestoneUnredeemedLine = allocation.milestoneRemainingPoints > 0 ? `
    <span class="benefit-line benefit-line-derived">
      <span class="benefit-line-name" style="font-style: italic;">Milestone Points Unredeemed</span>
      <span class="benefit-line-meta">Milestone Points | Unredeemed</span>
      <strong>${escapeHtml(formatPoints(allocation.milestoneRemainingPoints))}</strong>
    </span>
  ` : "";

  const otherPointLines = (allocation.otherPointSources || []).flatMap((source) => {
    const remainingPoints = allocation.otherRemainingBySource?.[source.id] || 0;
    const redeemedPoints = allocation.otherRedeemedBySource?.[source.id] || 0;
    const redeemedValue = allocation.otherRedeemedValueBySource?.[source.id] || 0;
    const rows = [];
    if (redeemedPoints > 0) rows.push(`<span class="benefit-line benefit-line-derived benefit-line-redeemed"><span class="benefit-line-name" style="font-style: italic;">${escapeHtml(formatPoints(redeemedPoints))}</span><span class="benefit-line-meta">${escapeHtml(source.typeName)} | Redeemed</span><strong>${escapeHtml(formatMoney(redeemedValue))}</strong></span>`);
    if (remainingPoints > 0) rows.push(`<span class="benefit-line benefit-line-derived"><span class="benefit-line-name" style="font-style: italic;">${escapeHtml(source.label)} Unredeemed</span><span class="benefit-line-meta">${escapeHtml(source.typeName)} | Unredeemed</span><strong>${escapeHtml(formatPoints(remainingPoints))}</strong></span>`);
    return rows;
  }).join("");

  const renderBenefitLines = (benefits) => benefits
    .filter((benefit) => !isPointBenefit(benefit)
      ? (benefit?.type !== "Points Redeemed" || toNumber(benefit.pointsAmount) > 0)
      : toNumber(benefit.amount) > 0)
    .map((benefit) => {
      const isRedeemedMonetary = benefit?.type === "Points Redeemed" && !isPointBenefit(benefit) && toNumber(benefit.pointsAmount) > 0;
      const redeemedPoints = isPointBenefit(benefit)
        ? toNumber(benefit.amount)
        : toNumber(benefit.pointsAmount);
      const isRedeemedPoints = benefit?.type === "Points Redeemed" && redeemedPoints > 0;
      const impactLabel = isRedeemedMonetary
        ? (toNumber(benefit.amount) > 0 ? "Points + Monetary" : "Points")
        : isPointBenefit(benefit) ? "Points" : "Monetary";
      const typeLabel = isRedeemedMonetary ? (benefit.label || "Points Redeemed") : benefit.type;
      const name = isRedeemedMonetary ? formatPoints(benefit.pointsAmount) : (benefit.label || benefit.type);
      return `
        <span class="benefit-line${isRedeemedPoints ? " benefit-line-redeemed" : ""}">
          <span class="benefit-line-name" style="font-style: italic;">${escapeHtml(name)}</span>
          <span class="benefit-line-meta" style="background: rgba(148, 163, 184, 0.1); padding: 2px 8px; border-radius: 12px; font-style: italic;">${escapeHtml(typeLabel)} | ${escapeHtml(impactLabel)}</span>
          <strong>${escapeHtml(formatBenefitValue(benefit))}</strong>
        </span>
      `;
    })
    .join("");

  return `
    <div class="benefit-breakdown">
      ${welcomeRedeemedLine}
      ${renderBenefitLines(redeemedBenefits)}
      ${milestoneRedeemedLine}
      ${welcomeUnredeemedLine}
      ${milestoneUnredeemedLine}
      ${renderBenefitLines(unredeemedBenefits)}
      ${otherPointLines}
      ${renderBenefitLines(otherBenefits)}
    </div>
  `;
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2300);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}


function revealUnlockedPortfolio() {
  if (!appIsReady) return;
  document.getElementById("lockScreen").style.display = "none";
  document.getElementById("app").style.display = "block";
  showView("dashboard");
}

function showPortfolioConnectionError() {
  const error = document.getElementById("pinError");
  if (!error) return;
  error.textContent = "Could not connect to your portfolio. Please refresh and try again.";
  error.style.display = "block";
}

function readableAuthError(error) {
  const code = String(error?.code || "");
  if (code.includes("invalid-credential") || code.includes("wrong-password") || code.includes("user-not-found")) return "Incorrect email or password.";
  if (code.includes("email-already-in-use")) return "An account already exists for this email. Please sign in.";
  if (code.includes("weak-password")) return "Use a password with at least 6 characters.";
  if (code.includes("operation-not-allowed")) return "Enable Email/Password sign-in in Firebase Authentication first.";
  return "Could not sign in. Please try again.";
}

async function forgotPin() {
  const email = String(document.getElementById("authEmail")?.value || "").trim();
  const errorMessage = document.getElementById("pinError");
  const statusMessage = document.getElementById("portfolioLoadStatus");
  if (!email) {
    if (errorMessage) {
      errorMessage.textContent = "Enter your email address first, then choose Forgot PIN.";
      errorMessage.style.display = "block";
    }
    document.getElementById("authEmail")?.focus();
    return;
  }

  try {
    if (window.portfolioAuthReady) await window.portfolioAuthReady;
    if (!window.portfolioAuth?.sendPasswordReset) throw new Error("Password reset is unavailable.");
    await window.portfolioAuth.sendPasswordReset(email);
    if (errorMessage) errorMessage.style.display = "none";
    if (statusMessage) statusMessage.textContent = "Reset instructions sent. Check your email and follow the link to set a new PIN.";
  } catch (error) {
    console.error("Portfolio PIN reset failed", error);
    if (errorMessage) {
      errorMessage.textContent = readableAuthError(error).replace("Incorrect email or password.", "No reset email could be sent for this account.");
      errorMessage.style.display = "block";
    }
  }
}

async function openAuthenticatedPortfolio() {
  try {
    await initializePortfolioApp();
    revealUnlockedPortfolio();
  } catch (error) {
    console.error("Unable to open private portfolio", error);
    sessionStorage.removeItem("unlocked");
    showPortfolioConnectionError();
  }
}

async function authenticatePortfolio(createAccount = false) {
  const email = String(document.getElementById("authEmail")?.value || "").trim();
  const password = document.getElementById("authPassword")?.value || "";
  const unlockButton = document.querySelector("#lockScreen .pin-button");
  const errorMessage = document.getElementById("pinError");
  if (!email || !password) {
    if (errorMessage) {
      errorMessage.textContent = "Enter your email and password.";
      errorMessage.style.display = "block";
    }
    return;
  }

  if (!window.portfolioAuth) {
    try {
      if (window.portfolioAuthReady) {
        await window.portfolioAuthReady;
      } else {
        await new Promise((resolve) => {
          const startedAt = Date.now();
          const check = () => {
            if (window.portfolioAuth || Date.now() - startedAt >= 15000) {
              resolve();
              return;
            }
            window.setTimeout(check, 100);
          };
          check();
        });
      }
    } catch (error) {
      console.error("Firebase authentication module failed to load", error);
    }
  }
  if (!window.portfolioAuth) {
    if (errorMessage) {
      errorMessage.textContent = "Authentication could not start. Please refresh and try again.";
      errorMessage.style.display = "block";
    }
    return;
  }

  if (unlockButton) {
    unlockButton.disabled = true;
    unlockButton.textContent = createAccount ? "Creating…" : "Signing in…";
  }
  try {
    if (createAccount) await window.portfolioAuth.createAccount(email, password);
    else await window.portfolioAuth.signIn(email, password);
    sessionStorage.setItem("unlocked", "true");
    if (errorMessage) errorMessage.style.display = "none";
    await openAuthenticatedPortfolio();
  } catch (error) {
    console.error("Portfolio authentication failed", error);
    if (errorMessage) {
      errorMessage.textContent = readableAuthError(error);
      errorMessage.style.display = "block";
    }
  } finally {
    if (unlockButton?.isConnected) {
      unlockButton.disabled = false;
      unlockButton.textContent = "Sign in";
    }
  }
}

function checkPin() { return authenticatePortfolio(false); }
function createPortfolioAccount() { return authenticatePortfolio(true); }

document.addEventListener("DOMContentLoaded", () => {
  [document.getElementById("authEmail"), document.getElementById("authPassword")].filter(Boolean).forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        checkPin();
      }
    });
  });
});

function updateSortColor() {
  if (els.sortSelect) {
    if (els.sortSelect.value !== "netDesc") {
      els.sortSelect.style.color = "#f59e0b";
    } else {
      els.sortSelect.style.color = "#f8fafc";
    }
  }
}

function lockApp() {
  state.currentView = "dashboard";
  sessionStorage.setItem("currentView", "dashboard");
  updateAppBackButton();

  // clear session
  sessionStorage.removeItem("unlocked");

  // hide app
  const app = document.getElementById("app");
  app.style.display = "none";
  app.removeAttribute("data-visual-assets-ready");
  app.removeAttribute("data-visual-assets-view");

  // show lock screen
  document.getElementById("lockScreen").style.display = "flex";

  // reset input
  const email = document.getElementById("authEmail");
  const password = document.getElementById("authPassword");
  if (email) email.value = "";
  if (password) password.value = "";
  document.getElementById("pinError").style.display = "none";
}

// attach click event
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("lockBtn");
  if (btn) {
    btn.addEventListener("click", handleAppBackButton);
  }
});

function handleAppBackButton() {
  lockApp();
}
