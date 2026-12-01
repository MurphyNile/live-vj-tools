(() => {
  if (window.__MURPHY_VJ_V14__) return;
  window.__MURPHY_VJ_V14__ = true;

  const APP_NAME = "Murphy VJ";
  const APP_VERSION = "1.4.0";
  const STORAGE_KEY = "murphyVjDeckV14";
  const OLD_STORAGE_KEYS = ["murphyVjDeckV13", "murphyVjDeckV12", "murphyVjDeckV11", "murphyVjDeckV10", "murphyVjDeckV9", "murphyVjDeckV8", "murphyVjDeckV7", "murphyVjDeckV6", "murphyVjDeckV5", "murphyVjDeckV4", "murphyVjDeckV3", "murphyVjDeckV2", "psvjDeckV1"];
  const Z_VIDEO = "2147482000";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const now = () => performance.now();
  const safeFixed = (n, d = 4) => Number.isFinite(n) ? Number(n).toFixed(d) : "--";

  const DEFAULT_FILTERS = Object.freeze({
    speed: 1,
    accelMax: 8,
    brightness: 1,
    contrast: 1,
    saturation: 1,
    hue: 0,
    blur: 0,
    strobe: 0,
    glitch: 0,
    zoom: 1,
    invert: 0,
    mosaic: 0,
    tear: 0,
    delay: 0,
    dataIntensity: 0.45
  });

  const rangeDefs = {
    position: { label: "Position", fmt: "time" },
    speed: { label: "Speed", fmt: "x" },
    accelMax: { label: "Accel Max", fmt: "x" },
    brightness: { label: "Bright", fmt: "pct" },
    contrast: { label: "Contrast", fmt: "pct" },
    saturation: { label: "Saturate", fmt: "pct" },
    hue: { label: "Hue", fmt: "deg" },
    invert: { label: "Invert", fmt: "pct" },
    mosaic: { label: "Mosaic", fmt: "pct" },
    tear: { label: "Tear", fmt: "pct" },
    delay: { label: "Delay", fmt: "pct" },
    strobe: { label: "Strobe", fmt: "pct" },
    dataIntensity: { label: "Data", fmt: "pct" },
    audioGain: { label: "Mic Gain", fmt: "pct" },
    autoIntensity: { label: "Auto FX", fmt: "pct" },
    autoThreshold: { label: "Beat Gate", fmt: "pct" },
    glitch: { label: "Glitch", fmt: "pct" },
    zoom: { label: "Zoom", fmt: "pct" },
    blur: { label: "Blur", fmt: "px" },
    deckAFade: { label: "Deck A", fmt: "pct" },
    deckBFade: { label: "Deck B", fmt: "pct" },
    crossfade: { label: "X-Fade", fmt: "pct" }
  };

  const actionDefs = {
    position: { label: "Position / 进度", type: "range" },
    positionJog: { label: "Jog Wheel Position / 圆盘搓进度", type: "relative" },
    speed: { label: "Speed / 速度", type: "range" },
    accelMax: { label: "Accel Max / 加速上限", type: "range" },
    brightness: { label: "Brightness / 亮度", type: "range" },
    contrast: { label: "Contrast / 对比", type: "range" },
    saturation: { label: "Saturation / 饱和", type: "range" },
    hue: { label: "Hue / 色相", type: "range" },
    invert: { label: "Invert / 反色", type: "range" },
    mosaic: { label: "Mosaic / 马赛克", type: "range" },
    tear: { label: "Tear / 撕裂", type: "range" },
    delay: { label: "Delay Trail / 视频拖影", type: "range" },
    strobe: { label: "Strobe Amount / 频闪强度", type: "range" },
    dataIntensity: { label: "Data Rain Intensity / 数据强度", type: "range" },
    audioGain: { label: "Mic Gain / 麦克风增益", type: "range" },
    autoIntensity: { label: "Auto VJ Intensity / 自动强度", type: "range" },
    autoThreshold: { label: "Beat Gate / 节拍阈值", type: "range" },
    glitch: { label: "Glitch / 故障", type: "range" },
    zoom: { label: "Zoom / 缩放", type: "range" },
    blur: { label: "Blur / 模糊", type: "range" },
    deckAFade: { label: "Deck A Fade / A透明", type: "range" },
    deckBFade: { label: "Deck B Fade / B透明", type: "range" },
    crossfade: { label: "Crossfade A-B / 交叉淡入淡出", type: "range" },
    togglePlay: { label: "Play/Pause", type: "button" },
    prevTrack: { label: "Previous / 上一首", type: "button" },
    nextTrack: { label: "Next / 下一首", type: "button" },
    delayToggle: { label: "Delay Trail / 拖影", type: "button" },
    accelToggle: { label: "Accel Ramp / 加速爬升", type: "button" },
    turboPunch: { label: "Turbo Punch / 瞬时加速", type: "button" },
    speedReset: { label: "Speed Reset / 速度复位", type: "button" },
    stage: { label: "Stage Mode", type: "button" },
    clearFx: { label: "Clear FX / 清除效果", type: "button" },
    blackout: { label: "Blackout", type: "button" },
    flash: { label: "Flash", type: "button" },
    strobeToggle: { label: "Strobe Toggle / 持续频闪", type: "button" },
    loopToggle: { label: "Loop Toggle", type: "button" },
    loopIn: { label: "Loop In", type: "button" },
    loopOut: { label: "Loop Out", type: "button" },
    stutter: { label: "Stutter Quake / 地震切片", type: "button" },
    glitchPunch: { label: "Glitch Punch", type: "button" },
    emergency: { label: "Emergency", type: "button" },
    dataRain: { label: "Data Rain / 数据雨", type: "button" },
    loadDeckB: { label: "Load Deck B URL", type: "button" },
    toggleDeckB: { label: "Deck B On/Off", type: "button" },
    muteDeckB: { label: "Mute Deck B / B静音", type: "button" },
    fadeInDeckB: { label: "Deck B Fade In", type: "button" },
    fadeOutDeckB: { label: "Deck B Fade Out", type: "button" },
    clearDeckB: { label: "Clear Deck B", type: "button" },
    currentToDeckB: { label: "Current URL → Deck B", type: "button" },
    pasteLoadDeckB: { label: "Paste + Load Deck B", type: "button" },
    toggleDeckBInteractive: { label: "Deck B Click Mode", type: "button" },
    deckBPlayPause: { label: "Deck B Play/Pause", type: "button" },
    restartDeckB: { label: "Restart Deck B", type: "button" },
    scanLibraryPage: { label: "Refresh Current Queue / 刷新当前队列", type: "button" },
    autoCollectLibrary: { label: "Deep Collect Queue / 深度收集队列", type: "button" },
    clearLibrary: { label: "Clear Library / 清空库", type: "button" },
    toggleLibraryWall: { label: "Library Wall / 收藏夹墙", type: "button" },
    libraryPrev: { label: "Library Previous / 库上一条", type: "button" },
    libraryNext: { label: "Library Next / 库下一条", type: "button" },
    toggleLibraryTransport: { label: "Queue Transport / 队列接管", type: "button" },
    toggleLibraryAutoStage: { label: "Library Auto Stage / 自动舞台", type: "button" },
    micAuto: { label: "Mic Auto VJ / 麦克风自动", type: "button" },
    micStart: { label: "Mic Listen / 麦克风监听", type: "button" },
    micCalibrate: { label: "Mic Calibrate / 麦克风校准", type: "button" },
    micStop: { label: "Stop Mic / 停止麦克风", type: "button" },
    cue1: { label: "Cue 1", type: "button" },
    cue2: { label: "Cue 2", type: "button" },
    cue3: { label: "Cue 3", type: "button" },
    cue4: { label: "Cue 4", type: "button" },
    applyKorgPreset: { label: "Apply nanoKONTROL Studio Preset / 套用Korg预设", type: "button" },
    captureKorgMap: { label: "Capture Korg Map / 重新捕获Korg键位", type: "button" },
    cancelKorgCapture: { label: "Cancel Korg Capture / 取消捕获", type: "button" },
    skipKorgCaptureStep: { label: "Skip Capture Step / 跳过当前捕获", type: "button" },
    hidePanel: { label: "Panel Show/Hide / 面板显隐", type: "button" }
  };

  const state = {
    video: null,
    panel: null,
    libraryWall: null,
    overlayRoot: null,
    mosaicCanvas: null,
    delayCanvas: null,
    blackout: false,
    flashUntil: 0,
    strobeToggle: false,
    emergency: false,
    stage: false,
    accelerate: false,
    accelStartTime: 0,
    accelFrom: 1,
    turboUntil: 0,
    dataRain: false,
    glitchPunchUntil: 0,
    quakeUntil: 0,
    loop: { enabled: false, in: 0, out: 0 },
    cues: [null, null, null, null],
    filters: { ...DEFAULT_FILTERS },
    mappings: {},
    learnAction: null,
    midiMapVersion: "",
    midiLastMessage: "MIDI idle",
    midiCapture: { active: false, index: 0, steps: [], ignoreUntil: 0, last: "", started: 0 },
    midiAccess: null,
    midiInputs: [],
    lastMidiButton: {},
    midiButtonDown: {},
    storage: { mappings: {}, cuesByUrl: {}, lastFilters: null },
    lastStatusMessage: "Ready.",
    lastVideoScan: 0,
    lastLibraryAutoSync: 0,
    lastMosaicDraw: 0,
    lastDelayDraw: 0,
    mosaicFailed: false,
    delayFailed: false,
    lastTick: now(),
    tickId: null,
    uiId: null,
    rainId: null,
    stutterId: null,
    userSeeking: false,
    videoPrevCssText: null,
    lastTearShuffle: 0,
    geo: { lat: null, lon: null, acc: null, city: null, status: "click LOC" },
    net: { text: "NET checking" },
    audio: {
      enabled: false,
      auto: false,
      stream: null,
      ctx: null,
      analyser: null,
      freq: null,
      time: null,
      energy: 0,
      low: 0,
      mid: 0,
      high: 0,
      peak: 0,
      beat: false,
      lastBeat: 0,
      gain: 0.65,
      intensity: 0.72,
      threshold: 0.32,
      floorEnergy: 0.05,
      floorLow: 0.05,
      floorMid: 0.05,
      floorHigh: 0.05,
      calibratingUntil: 0,
      calibrationSamples: 0,
      fx: { brightness: 0, contrast: 0, saturation: 0, zoom: 0, strobe: 0, glitch: 0, tear: 0, mosaic: 0, delay: 0 },
      status: "MIC off"
    },
    library: {
      items: [],
      index: -1,
      filter: "",
      transport: false,
      autoStage: true,
      collecting: false,
      collectionProgress: "idle",
      source: "none"
    },
    deck: {
      aOpacity: 1,
      bOpacity: 0,
      crossfade: 0,
      bOn: false,
      bUrl: "",
      bEmbedUrl: "",
      bMuted: true,
      bPlaying: true,
      blendMode: "multiply",
      bInteractive: false,
      fadeRaf: null
    }
  };

  function safeChromeStorage() {
    return typeof chrome !== "undefined" && chrome.storage && chrome.storage.local;
  }

  function storageGetKey(key) {
    return new Promise((resolve) => {
      try {
        if (safeChromeStorage()) {
          chrome.storage.local.get([key], (res) => resolve(res && res[key] ? res[key] : null));
          return;
        }
      } catch (_) {}
      try { resolve(JSON.parse(localStorage.getItem(key) || "null")); }
      catch (_) { resolve(null); }
    });
  }

  async function storageGet() {
    const current = await storageGetKey(STORAGE_KEY);
    if (current) return current;
    for (const oldKey of OLD_STORAGE_KEYS) {
      const old = await storageGetKey(oldKey);
      if (old) return old;
    }
    return {};
  }

  function storageSet(value) {
    state.storage = value;
    try {
      if (safeChromeStorage()) {
        chrome.storage.local.set({ [STORAGE_KEY]: value });
        return;
      }
    } catch (_) {}
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(value)); } catch (_) {}
  }

  function currentUrlKey() {
    return location.origin + location.pathname;
  }

  let saveTimer = null;
  function saveStateDebounced() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveState, 300);
  }

  function saveState() {
    const next = {
      ...state.storage,
      mappings: state.mappings,
      midiMapVersion: MIDI_MAP_VERSION,
      lastFilters: state.filters,
      lastDeck: {
        bUrl: state.deck.bUrl,
        bEmbedUrl: state.deck.bEmbedUrl,
        bMuted: state.deck.bMuted,
        aOpacity: state.deck.aOpacity,
        bOpacity: state.deck.bOpacity,
        crossfade: state.deck.crossfade,
        bOn: state.deck.bOn,
        blendMode: state.deck.blendMode,
        bInteractive: state.deck.bInteractive
      },
      audioSettings: {
        gain: state.audio.gain,
        intensity: state.audio.intensity,
        threshold: state.audio.threshold
      },
      library: {
        items: state.library.items,
        index: state.library.index,
        filter: state.library.filter,
        transport: state.library.transport,
        autoStage: state.library.autoStage,
        collectionProgress: state.library.collectionProgress,
        source: state.library.source
      },
      cuesByUrl: {
        ...(state.storage.cuesByUrl || {}),
        [currentUrlKey()]: state.cues
      }
    };
    storageSet(next);
  }

  function formatTime(t) {
    if (!Number.isFinite(t)) return "--:--";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60);
    const ms = Math.floor((t % 1) * 10);
    return `${m}:${String(s).padStart(2, "0")}.${ms}`;
  }

  function formatDurationPair(video) {
    if (!video) return "--:-- / --:--";
    return `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  }

  function sliderToValue(id, raw) {
    const n = clamp(Number(raw) / 1000, 0, 1);
    switch (id) {
      case "speed": return 0.1 + n * 7.9;
      case "accelMax": return 2 + n * 14;
      case "brightness": return 0.1 + n * 2.9;
      case "contrast": return 0.2 + n * 2.8;
      case "saturation": return n * 3;
      case "hue": return n * 360;
      case "blur": return n * 14;
      case "zoom": return 1 + n * 1.4;
      case "invert":
      case "mosaic":
      case "tear":
      case "delay":
      case "dataIntensity":
      case "audioGain":
      case "autoIntensity":
      case "autoThreshold":
      case "strobe":
      case "glitch": return n;
      default: return n;
    }
  }

  function valueToSlider(id, value) {
    switch (id) {
      case "speed": return Math.round(clamp((value - 0.1) / 7.9, 0, 1) * 1000);
      case "accelMax": return Math.round(clamp((value - 2) / 14, 0, 1) * 1000);
      case "brightness": return Math.round(clamp((value - 0.1) / 2.9, 0, 1) * 1000);
      case "contrast": return Math.round(clamp((value - 0.2) / 2.8, 0, 1) * 1000);
      case "saturation": return Math.round(clamp(value / 3, 0, 1) * 1000);
      case "hue": return Math.round(clamp(value / 360, 0, 1) * 1000);
      case "blur": return Math.round(clamp(value / 14, 0, 1) * 1000);
      case "zoom": return Math.round(clamp((value - 1) / 1.4, 0, 1) * 1000);
      case "invert":
      case "mosaic":
      case "tear":
      case "delay":
      case "dataIntensity":
      case "audioGain":
      case "autoIntensity":
      case "autoThreshold":
      case "strobe":
      case "glitch": return Math.round(clamp(value, 0, 1) * 1000);
      default: return Math.round(clamp(value, 0, 1) * 1000);
    }
  }

  const DECK_RANGE_IDS = new Set(["deckAFade", "deckBFade", "crossfade"]);
  const AUDIO_RANGE_IDS = new Set(["audioGain", "autoIntensity", "autoThreshold"]);

  function isDeckRange(id) {
    return DECK_RANGE_IDS.has(id);
  }

  function isAudioRange(id) {
    return AUDIO_RANGE_IDS.has(id);
  }

  function getRangeValue(id) {
    if (id === "deckAFade") return state.deck.aOpacity;
    if (id === "deckBFade") return state.deck.bOpacity;
    if (id === "crossfade") return state.deck.crossfade;
    if (id === "audioGain") return state.audio.gain;
    if (id === "autoIntensity") return state.audio.intensity;
    if (id === "autoThreshold") return state.audio.threshold;
    return state.filters[id];
  }

  function formatRangeValue(id) {
    if (id === "position") return formatDurationPair(state.video);
    const f = state.filters;
    const value = getRangeValue(id);
    switch (rangeDefs[id]?.fmt) {
      case "x": {
        if (id === "speed" && state.video) return `${(state.video.playbackRate || value || 1).toFixed(2)}x`;
        return `${value.toFixed(2)}x`;
      }
      case "pct": return `${Math.round(value * 100)}%`;
      case "deg": return `${Math.round(value)}°`;
      case "px": return `${value.toFixed(1)}px`;
      default: return "--";
    }
  }

  function rangeRow(id) {
    const value = id === "position" ? 0 : valueToSlider(id, getRangeValue(id));
    const label = rangeDefs[id].label;
    return `
      <div class="mvj-control">
        <label for="mvj-${id}">${label}</label>
        <input id="mvj-${id}" data-range="${id}" type="range" min="0" max="1000" value="${value}">
        <span id="mvj-${id}-value">--</span>
      </div>`;
  }

  function createOverlay() {
    if (state.overlayRoot) return;
    const root = document.createElement("div");
    root.id = "mvj-overlay-root";
    root.innerHTML = `
      <div id="mvj-deck-b-wrap" class="mvj-layer">
        <iframe id="mvj-deck-b-frame" title="Murphy VJ Deck B" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
      </div>
      <div id="mvj-blackout" class="mvj-layer"></div>
      <div id="mvj-flash" class="mvj-layer"></div>
      <div id="mvj-strobe" class="mvj-layer"></div>
      <div id="mvj-scanlines" class="mvj-layer"></div>
      <div id="mvj-bars" class="mvj-layer"></div>
      <div id="mvj-tear" class="mvj-layer">
        ${Array.from({ length: 14 }).map((_, i) => `<div class="mvj-tearbar" data-tearbar="${i}"></div>`).join("")}
      </div>
      <div id="mvj-mosaic-fallback" class="mvj-layer"></div>
      <div id="mvj-rain" class="mvj-layer"></div>
      <div id="mvj-vignette" class="mvj-layer"></div>
      <div id="mvj-hud" class="mvj-layer">MURPHY VJ <span class="mvj-small">LIVE BROWSER FEED</span></div>
    `;
    document.documentElement.appendChild(root);
    const canvas = document.createElement("canvas");
    canvas.id = "mvj-mosaic-canvas";
    document.documentElement.appendChild(canvas);
    const delayCanvas = document.createElement("canvas");
    delayCanvas.id = "mvj-delay-canvas";
    document.documentElement.appendChild(delayCanvas);
    state.overlayRoot = root;
    state.mosaicCanvas = canvas;
    state.delayCanvas = delayCanvas;
  }

  function createRescueTab() {
    if ($("#mvj-rescue-tab")) return;
    const tab = document.createElement("button");
    tab.id = "mvj-rescue-tab";
    tab.type = "button";
    tab.textContent = "MURPHY VJ";
    tab.title = "Open Murphy VJ panel / Press V";
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      togglePanel(true);
    }, true);
    document.documentElement.appendChild(tab);
  }

  function updateRescueTab() {
    const tab = $("#mvj-rescue-tab");
    if (!tab) return;
    const hidden = !state.panel || state.panel.classList.contains("mvj-hidden");
    tab.style.setProperty("display", hidden ? "block" : "none", "important");
  }

  function createPanel() {
    if (state.panel) return;
    const panel = document.createElement("div");
    panel.id = "mvj-panel";

    const actionOptions = Object.entries(actionDefs)
      .map(([key, def]) => `<option value="${key}">${def.type === "range" ? "▣" : "●"} ${def.label}</option>`)
      .join("");

    panel.innerHTML = `
      <div class="mvj-topbar">
        <div class="mvj-live">
          <span class="mvj-live-dot"></span>
          <div>
            <div class="mvj-live-main">LIVE</div>
            <div class="mvj-live-sub">MURPHY VJ ${APP_VERSION}</div>
          </div>
        </div>
        <div id="mvj-time">--:--:-- AM</div>
      </div>
      <div id="mvj-signal-line">LOCAL — Coord: --, -- | NET checking</div>
      <div id="mvj-status" class="mvj-status">loading...</div>

      <div class="mvj-section-title">Signal</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="findVideo">Find</button>
        <button class="mvj-btn" data-action="stage">Stage</button>
        <button class="mvj-btn" data-action="requestLocation">LOC</button>
        <button class="mvj-btn" data-action="connectMidi">MIDI</button>
      </div>

      <div class="mvj-section-title">Transport</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="prevTrack">Prev</button>
        <button class="mvj-btn" data-action="togglePlay">Play</button>
        <button class="mvj-btn" data-action="nextTrack">Next</button>
        <button class="mvj-btn mvj-punch" data-action="delayToggle">Delay</button>
      </div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn mvj-punch" data-action="accelToggle">Accel</button>
        <button class="mvj-btn mvj-punch" data-action="turboPunch">Turbo</button>
        <button class="mvj-btn" data-action="speedReset">1x</button>
        <button class="mvj-btn" data-action="findVideo">Attach</button>
      </div>

      <div class="mvj-section-title">Microphone Auto VJ</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn mvj-punch" data-action="micAuto">Mic Auto</button>
        <button class="mvj-btn" data-action="micStart">Listen</button>
        <button class="mvj-btn" data-action="micCalibrate">Calib</button>
        <button class="mvj-btn mvj-danger" data-action="micStop">Stop</button>
      </div>
      <div id="mvj-mic-line" class="mvj-meter-line">MIC off</div>
      <div class="mvj-meter"><span id="mvj-mic-meter"></span></div>
      ${rangeRow("audioGain")}
      ${rangeRow("autoIntensity")}
      ${rangeRow("autoThreshold")}
      <div class="mvj-help">Mic Auto 会用外部声音的能量、低频冲击和高频变化自动驱动 Flash / Strobe / Glitch / Tear / Delay / Zoom。</div>

      <div class="mvj-section-title">Current YouTube Queue</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn mvj-punch" data-action="scanLibraryPage">Refresh Queue</button>
        <button class="mvj-btn" data-action="toggleLibraryWall">Queue Wall</button>
        <button class="mvj-btn" data-action="toggleLibraryAutoStage">AutoStage</button>
        <button class="mvj-btn mvj-danger" data-action="clearLibrary">Clear List</button>
      </div>
      <input id="mvj-library-filter" class="mvj-input" placeholder="Filter current playlist queue by title">
      <div id="mvj-library-line" class="mvj-meter-line">Queue waits for the current YouTube playlist panel. Prev/Next uses YouTube default.</div>
      <div id="mvj-library-list" class="mvj-library-list"></div>
      <div class="mvj-help">这里显示当前 YouTube 播放列表 / 收藏夹队列。Prev / Next 默认调用 YouTube 自带上一首、下一首；列表里的 A=切到主视频，B=加载为 Deck B 叠加。</div>

      <div class="mvj-section-title">Dual Deck / Blend</div>
      <input id="mvj-deck-b-url" class="mvj-input" placeholder="Paste YouTube / Bilibili URL for fullscreen Deck B">
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="pasteLoadDeckB">Paste B</button>
        <button class="mvj-btn" data-action="loadDeckB">Load B</button>
        <button class="mvj-btn" data-action="toggleDeckB">B On</button>
        <button class="mvj-btn" data-action="muteDeckB">Mute B</button>
      </div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn mvj-punch" data-action="fadeInDeckB">Fade In</button>
        <button class="mvj-btn mvj-punch" data-action="fadeOutDeckB">Fade Out</button>
        <button class="mvj-btn" data-action="currentToDeckB">Current → B</button>
        <button class="mvj-btn mvj-danger" data-action="clearDeckB">Clear B</button>
      </div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="deckBPlayPause">B Play</button>
        <button class="mvj-btn" data-action="restartDeckB">B Restart</button>
        <button class="mvj-btn" data-action="toggleDeckBInteractive">B Click</button>
        <select id="mvj-deck-blend" class="mvj-select" title="Deck B blend mode">
          <option value="multiply">Multiply</option>
          <option value="screen">Screen</option>
          <option value="overlay">Overlay</option>
          <option value="lighten">Lighten</option>
          <option value="normal">Normal</option>
        </select>
      </div>
      ${rangeRow("deckAFade")}
      ${rangeRow("deckBFade")}
      ${rangeRow("crossfade")}
      <div class="mvj-help">Paste B 可直接读剪贴板并加载；B Click 会临时允许你点击第二播放器处理需要手动开始的视频。</div>

      <div class="mvj-section-title">Punch FX</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="blackout">Black</button>
        <button class="mvj-btn mvj-punch" data-action="flash">Flash</button>
        <button class="mvj-btn mvj-punch" data-action="strobeToggle">Strobe</button>
        <button class="mvj-btn mvj-danger" data-action="clearFx">Clear</button>
      </div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn mvj-punch" data-action="stutter">Quake</button>
        <button class="mvj-btn mvj-punch" data-action="glitchPunch">Glitch</button>
        <button class="mvj-btn" data-action="dataRain">Data</button>
        <button class="mvj-btn mvj-danger" data-action="emergency">Alarm</button>
      </div>

      <div class="mvj-section-title">Loop / Cue</div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-action="loopIn">Loop In</button>
        <button class="mvj-btn" data-action="loopOut">Loop Out</button>
        <button class="mvj-btn" data-action="loopToggle">Loop</button>
        <button class="mvj-btn" data-action="findVideo">Attach</button>
      </div>
      <div class="mvj-grid mvj-grid-4">
        <button class="mvj-btn" data-cue="0">Cue 1</button>
        <button class="mvj-btn" data-cue="1">Cue 2</button>
        <button class="mvj-btn" data-cue="2">Cue 3</button>
        <button class="mvj-btn" data-cue="3">Cue 4</button>
      </div>
      <div class="mvj-help">Cue：点击跳转；Shift+点击设置。V 隐藏/显示，C 清除所有效果。</div>

      <div class="mvj-section-title">Performance Sliders</div>
      ${rangeRow("position")}
      ${rangeRow("speed")}
      ${rangeRow("accelMax")}
      ${rangeRow("brightness")}
      ${rangeRow("contrast")}
      ${rangeRow("saturation")}
      ${rangeRow("hue")}
      ${rangeRow("invert")}
      ${rangeRow("mosaic")}
      ${rangeRow("tear")}
      ${rangeRow("delay")}
      ${rangeRow("strobe")}
      ${rangeRow("dataIntensity")}
      ${rangeRow("glitch")}
      ${rangeRow("zoom")}
      ${rangeRow("blur")}

      <div class="mvj-section-title">MIDI Setup / nanoKONTROL Studio</div>
      <div id="mvj-midi-capture-line" class="mvj-meter-line">MIDI map not captured. Click MIDI, then Capture Korg Map.</div>
      <div id="mvj-midi-last-line" class="mvj-meter-line">Last MIDI: idle</div>
      <div class="mvj-grid mvj-grid-3">
        <button class="mvj-btn mvj-punch" data-action="captureKorgMap">Capture Korg Map</button>
        <button class="mvj-btn" data-action="skipKorgCaptureStep">Skip Step</button>
        <button class="mvj-btn mvj-danger" data-action="cancelKorgCapture">Cancel</button>
      </div>
      <div class="mvj-grid mvj-grid-3">
        <button class="mvj-btn" data-action="applyKorgPreset">Safe CC Preset</button>
        <button class="mvj-btn mvj-danger" data-action="clearMidi">Clear MIDI Map</button>
        <button class="mvj-btn" data-action="hidePanel">Hide Panel</button>
      </div>
      <div class="mvj-grid mvj-grid-2">
        <select id="mvj-learn-select" class="mvj-select">${actionOptions}</select>
        <button class="mvj-btn" data-action="learnMidi">Manual Learn</button>
      </div>
      <div class="mvj-help">v1.4 最终演出版：第一次使用建议点 Capture Korg Map，按面板提示依次动圆盘、推子、旋钮和按钮；之后会保存为精确键位。电脑键盘 A–Z 全部可用，V=Panel，C=Clear。</div>
    `;
    document.documentElement.appendChild(panel);
    state.panel = panel;
    createRescueTab();
    updateRescueTab();
    createLibraryWall();
    panel.addEventListener("click", handlePanelClick);
    panel.addEventListener("input", handlePanelInput);
    panel.addEventListener("change", handlePanelInput);

    for (const input of $$('input[type="range"]', panel)) {
      input.addEventListener("pointerdown", () => {
        if (input.dataset.range === "position") state.userSeeking = true;
      });
      input.addEventListener("pointerup", () => {
        if (input.dataset.range === "position") state.userSeeking = false;
      });
    }

    const deckInput = $("#mvj-deck-b-url", panel);
    if (deckInput) {
      deckInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          loadDeckB(deckInput.value);
        }
      });
    }
    const libFilter = $("#mvj-library-filter", panel);
    if (libFilter) {
      libFilter.addEventListener("input", () => {
        state.library.filter = libFilter.value || "";
        renderLibrary();
        saveStateDebounced();
      });
    }
  }


  function createLibraryWall() {
    if (state.libraryWall) return;
    const wall = document.createElement("div");
    wall.id = "mvj-library-wall";
    wall.className = "mvj-library-wall mvj-hidden";
    wall.innerHTML = `
      <div class="mvj-library-wall-head">
        <div>
          <div class="mvj-live-main">CURRENT QUEUE</div>
          <div id="mvj-library-wall-sub" class="mvj-live-sub">Current YouTube playlist panel</div>
        </div>
        <div class="mvj-library-wall-actions">
          <button class="mvj-btn" data-action="scanLibraryPage">Refresh</button>
          <button class="mvj-btn" data-action="prevTrack">Prev</button>
          <button class="mvj-btn mvj-punch" data-action="nextTrack">Next</button>
          <button class="mvj-btn mvj-danger" data-action="toggleLibraryWall">Close</button>
        </div>
      </div>
      <input id="mvj-library-wall-filter" class="mvj-input" placeholder="Search title / URL">
      <div id="mvj-library-wall-grid" class="mvj-library-wall-grid"></div>
    `;
    document.documentElement.appendChild(wall);
    state.libraryWall = wall;
    wall.addEventListener("click", handlePanelClick);
    const filter = $("#mvj-library-wall-filter", wall);
    if (filter) {
      filter.addEventListener("input", () => {
        state.library.filter = filter.value || "";
        const panelFilter = $("#mvj-library-filter");
        if (panelFilter && panelFilter.value !== state.library.filter) panelFilter.value = state.library.filter;
        renderLibrary();
        saveStateDebounced();
      });
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>\"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[ch]));
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function cleanTitle(text) {
    return String(text || "")
      .replace(/\s+/g, " ")
      .replace(/^(Now playing|播放中|正在播放)\s*/i, "")
      .trim()
      .slice(0, 180);
  }

  function currentVideoIdentity() {
    const yt = extractYouTubeId(location.href);
    if (yt) return `yt:${yt}`;
    const bili = extractBilibiliId(location.href);
    if (bili) return `bili:${bili.type}:${bili.id.toLowerCase()}`;
    return "";
  }

  function libraryItemKey(url) {
    const yt = extractYouTubeId(url);
    if (yt) return `yt:${yt}`;
    const bili = extractBilibiliId(url);
    if (bili) return `bili:${bili.type}:${bili.id.toLowerCase()}`;
    try {
      const u = new URL(url, location.href);
      u.hash = "";
      return `url:${u.href}`;
    } catch (_) {
      return `url:${String(url || "")}`;
    }
  }

  function canonicalVideoUrl(raw) {
    try {
      const url = new URL(raw, location.href);
      const yt = extractYouTubeId(url.href);
      if (yt) return `https://www.youtube.com/watch?v=${encodeURIComponent(yt)}`;
      const bili = extractBilibiliId(url.href);
      if (bili) return url.href;
      return url.href;
    } catch (_) {
      return String(raw || "");
    }
  }

  function youtubeThumb(id) {
    return id ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : "";
  }

  function extractThumbFromCard(card, url) {
    const img = card?.querySelector?.("img") || null;
    const raw = img?.currentSrc || img?.src || img?.getAttribute?.("src") || img?.getAttribute?.("data-src") || "";
    if (raw && !raw.startsWith("data:")) return raw;
    const yt = extractYouTubeId(url);
    if (yt) return youtubeThumb(yt);
    return "";
  }

  function extractDurationFromCard(card) {
    if (!card) return "";
    const candidates = [
      "ytd-thumbnail-overlay-time-status-renderer",
      "#text.ytd-thumbnail-overlay-time-status-renderer",
      ".ytd-thumbnail-overlay-time-status-renderer",
      ".badge-shape-wiz__text",
      "[class*='duration']",
      "span"
    ];
    for (const sel of candidates) {
      const el = card.querySelector(sel);
      const text = cleanTitle(el?.textContent || "");
      if (/^\d{1,2}:\d{2}(:\d{2})?$/.test(text)) return text;
    }
    return "";
  }

  function isElementVisibleEnough(el) {
    if (!el || typeof el.getBoundingClientRect !== "function") return false;
    const r = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    return r.width > 8 && r.height > 8 && style.display !== "none" && style.visibility !== "hidden";
  }

  function getTextBySelectors(root, selectors) {
    if (!root) return "";
    for (const sel of selectors) {
      const el = root.querySelector?.(sel);
      const text = cleanTitle(el?.textContent || el?.getAttribute?.("title") || el?.getAttribute?.("aria-label") || "");
      if (text && text.length > 1) return text;
    }
    return "";
  }

  function preservePlaylistVideoUrl(raw) {
    try {
      const u = new URL(raw, location.href);
      if (extractYouTubeId(u.href)) {
        u.hash = "";
        return u.href;
      }
      return canonicalVideoUrl(u.href);
    } catch (_) {
      return canonicalVideoUrl(raw);
    }
  }

  function findCurrentPlaylistPanel() {
    const panels = $([
      "ytd-playlist-panel-renderer",
      "ytd-playlist-panel-video-renderer",
      "ytm-playlist-panel-renderer",
      "#playlist",
      "#playlist-container",
      "#secondary ytd-playlist-panel-renderer"
    ].join(","));
    const normalized = panels.map((el) => {
      if (el.matches?.("ytd-playlist-panel-video-renderer")) return el.closest("ytd-playlist-panel-renderer") || el.parentElement;
      return el;
    }).filter(Boolean);
    const unique = Array.from(new Set(normalized));
    const scored = unique.map((panel) => {
      const count = $([
        "ytd-playlist-panel-video-renderer",
        "ytd-playlist-panel-video-wrapper-renderer",
        "ytm-playlist-panel-video-renderer",
        "a[href*='/watch']"
      ].join(","), panel).length;
      const r = panel.getBoundingClientRect?.() || { width: 0, height: 0 };
      const visibleScore = isElementVisibleEnough(panel) ? 1000 : 0;
      const sideScore = r.left > window.innerWidth * 0.35 ? 120 : 0;
      return { panel, score: visibleScore + sideScore + count * 10 + r.height * 0.04 };
    }).filter((x) => x.score > 0 && x.panel.querySelector?.("a[href*='/watch']"));
    scored.sort((a, b) => b.score - a.score);
    return scored[0]?.panel || null;
  }

  function findPlaylistScrollContainer(panel) {
    if (!panel) return null;
    const candidates = [
      panel.querySelector?.("#items"),
      panel.querySelector?.("#contents"),
      panel.querySelector?.("tp-yt-paper-listbox"),
      panel.querySelector?.("iron-list"),
      panel
    ].filter(Boolean);
    const all = [...candidates, ...$("div, ytd-playlist-panel-video-renderer, ytd-playlist-panel-renderer", panel).slice(0, 80)];
    for (const el of all) {
      try {
        const style = getComputedStyle(el);
        const canScroll = /(auto|scroll|overlay)/i.test(`${style.overflowY} ${style.overflow}`) || el.scrollHeight > el.clientHeight + 80;
        if (canScroll && el.scrollHeight > el.clientHeight + 80) return el;
      } catch (_) {}
    }
    return panel.scrollHeight > panel.clientHeight + 80 ? panel : null;
  }

  function extractPlaylistHeader(panel) {
    const title = getTextBySelectors(panel, [
      "#title",
      "#playlist-title",
      "yt-formatted-string#title",
      "h2",
      "h3",
      "[class*='playlist'][class*='title']",
      "[class*='title']"
    ]);
    const raw = title || "current playlist";
    return raw.replace(/^(VideoTube|YouTube)$/i, "current playlist") || "current playlist";
  }

  function extractPlaylistPanelCounter(panel) {
    const text = cleanTitle(panel?.textContent || "");
    const match = text.match(/(\d+)\s*\/\s*(\d+)/);
    if (match) return `${match[1]}/${match[2]}`;
    return "";
  }

  function extractPlaylistRendererIndex(renderer, fallback) {
    const indexText = getTextBySelectors(renderer, ["#index", ".index", "[class*='index']"]);
    const m = indexText.match(/\d+/);
    if (m) return Number(m[0]);
    return fallback + 1;
  }

  function extractDurationFromPlaylistRenderer(renderer) {
    const text = getTextBySelectors(renderer, [
      "#length",
      "ytd-thumbnail-overlay-time-status-renderer",
      "#text.ytd-thumbnail-overlay-time-status-renderer",
      ".ytd-thumbnail-overlay-time-status-renderer",
      "[class*='duration']"
    ]);
    const match = text.match(/\d{1,2}:\d{2}(?::\d{2})?/);
    return match ? match[0] : extractDurationFromCard(renderer);
  }

  function extractPlaylistItemFromRenderer(renderer, fallbackIndex = 0, panelTitle = "") {
    const anchor = renderer.querySelector?.([
      "a#wc-endpoint[href*='/watch']",
      "a#video-title[href*='/watch']",
      "a.yt-simple-endpoint[href*='/watch']",
      "a[href*='/watch']"
    ].join(","));
    if (!anchor || !anchor.href) return null;
    const yt = extractYouTubeId(anchor.href);
    if (!yt) return null;
    const url = preservePlaylistVideoUrl(anchor.href);
    const title = getTextBySelectors(renderer, [
      "#video-title",
      "yt-formatted-string#video-title",
      "a#video-title",
      "#meta #video-title",
      "[class*='title']"
    ]) || cleanTitle(anchor.getAttribute("title") || anchor.getAttribute("aria-label") || anchor.textContent || "") || `YouTube video ${yt}`;
    const order = extractPlaylistRendererIndex(renderer, fallbackIndex);
    const thumb = extractThumbFromCard(renderer, url) || youtubeThumb(yt);
    return {
      key: libraryItemKey(url),
      url,
      title,
      thumb,
      duration: extractDurationFromPlaylistRenderer(renderer),
      source: panelTitle ? `Playlist: ${panelTitle}` : "YouTube Playlist",
      playlistOrder: order,
      addedAt: Date.now()
    };
  }

  function getCurrentPlaylistItemsFromPanel() {
    const panel = findCurrentPlaylistPanel();
    if (!panel) return { items: [], panel: null, title: "", counter: "" };
    const panelTitle = extractPlaylistHeader(panel);
    let renderers = $([
      "ytd-playlist-panel-video-renderer",
      "ytd-playlist-panel-video-wrapper-renderer",
      "ytm-playlist-panel-video-renderer"
    ].join(","), panel);
    if (!renderers.length) {
      renderers = $("a[href*='/watch']", panel).map((a) => a.closest("ytd-playlist-panel-video-renderer, ytd-playlist-video-renderer, li, div") || a);
    }
    const map = new Map();
    renderers.forEach((renderer, i) => {
      const item = extractPlaylistItemFromRenderer(renderer, i, panelTitle);
      if (!item) return;
      if (!map.has(item.key)) map.set(item.key, item);
      else {
        const prev = map.get(item.key);
        map.set(item.key, { ...prev, ...item, playlistOrder: Math.min(prev.playlistOrder || i + 1, item.playlistOrder || i + 1) });
      }
    });
    const items = Array.from(map.values()).sort((a, b) => (a.playlistOrder || 9999) - (b.playlistOrder || 9999));
    return { items, panel, title: panelTitle, counter: extractPlaylistPanelCounter(panel) };
  }

  function extractTitleFromAnchor(anchor, card, fallbackUrl) {
    const sources = [
      anchor.getAttribute("title"),
      anchor.textContent,
      anchor.getAttribute("aria-label"),
      card?.querySelector?.("#video-title")?.textContent,
      card?.querySelector?.("a#video-title")?.getAttribute?.("title"),
      card?.querySelector?.("h3")?.textContent,
      card?.querySelector?.("[class*='title']")?.textContent,
      document.title
    ];
    for (const src of sources) {
      const title = cleanTitle(src);
      if (title && title.length > 2 && !/^YouTube$/i.test(title)) return title;
    }
    const yt = extractYouTubeId(fallbackUrl);
    return yt ? `YouTube video ${yt}` : "Untitled video";
  }

  function extractLibraryItemFromAnchor(anchor) {
    if (!anchor || !anchor.href) return null;
    const href = anchor.href;
    const yt = extractYouTubeId(href);
    const bili = extractBilibiliId(href);
    if (!yt && !bili) return null;
    const card = anchor.closest([
      "ytd-playlist-video-renderer",
      "ytd-rich-grid-media",
      "ytd-video-renderer",
      "ytd-compact-video-renderer",
      "ytd-grid-video-renderer",
      "ytd-rich-item-renderer",
      "yt-lockup-view-model",
      "li",
      "article",
      "div"
    ].join(","));
    const url = canonicalVideoUrl(href);
    const title = extractTitleFromAnchor(anchor, card, url);
    if (!title || title.length < 2) return null;
    const thumb = extractThumbFromCard(card, url);
    const key = libraryItemKey(url);
    return {
      key,
      url,
      title,
      thumb,
      duration: extractDurationFromCard(card),
      source: yt ? "YouTube" : "Bilibili",
      addedAt: Date.now()
    };
  }

  function getVisibleLibraryItemsFromPage() {
    const anchors = $$([
      "a#video-title[href]",
      "a.yt-simple-endpoint[href*='/watch']",
      "a[href*='youtube.com/watch']",
      "a[href^='/watch']",
      "a[href*='/shorts/']",
      "a[href*='youtu.be/']",
      "a[href*='bilibili.com/video/']"
    ].join(","));
    const map = new Map();
    for (const anchor of anchors) {
      const item = extractLibraryItemFromAnchor(anchor);
      if (!item) continue;
      if (map.has(item.key)) {
        const prev = map.get(item.key);
        if ((!prev.thumb && item.thumb) || item.title.length > prev.title.length) map.set(item.key, { ...prev, ...item });
      } else {
        map.set(item.key, item);
      }
    }
    return Array.from(map.values());
  }

  function replaceLibraryItems(items) {
    const map = new Map();
    for (const item of items || []) {
      if (!item || !item.url) continue;
      const key = item.key || libraryItemKey(item.url);
      if (!map.has(key)) map.set(key, { ...item, key });
      else {
        const prev = map.get(key);
        map.set(key, { ...prev, ...item, key });
      }
    }
    state.library.items = Array.from(map.values());
    const currentIdx = findCurrentLibraryIndex();
    state.library.index = currentIdx >= 0 ? currentIdx : (state.library.items.length ? 0 : -1);
    return state.library.items.length;
  }

  function mergeLibraryItems(items) {
    const old = Array.isArray(state.library.items) ? state.library.items : [];
    const map = new Map(old.map((item) => [item.key || libraryItemKey(item.url), item]));
    let added = 0;
    for (const item of items) {
      if (!item || !item.url) continue;
      const key = item.key || libraryItemKey(item.url);
      if (!map.has(key)) added += 1;
      map.set(key, { ...map.get(key), ...item, key });
    }
    state.library.items = Array.from(map.values());
    if (state.library.index >= state.library.items.length) state.library.index = state.library.items.length - 1;
    if (state.library.items.length && state.library.index < 0) state.library.index = 0;
    return added;
  }

  function filteredLibraryEntries(limit = 12) {
    const q = cleanTitle(state.library.filter || "").toLowerCase();
    const items = state.library.items || [];
    const entries = items.map((item, index) => ({ item, index }));
    const filtered = q
      ? entries.filter(({ item }) => `${item.title} ${item.url} ${item.source}`.toLowerCase().includes(q))
      : entries;
    return typeof limit === "number" ? filtered.slice(0, limit) : filtered;
  }

  function libraryCardHtml(item, index, compact = false) {
    const current = libraryItemKey(location.href) === (item.key || libraryItemKey(item.url));
    const selected = index === state.library.index;
    const cls = ["mvj-library-card", compact ? "mvj-library-card-compact" : "", current ? "mvj-current" : "", selected ? "mvj-selected" : ""].filter(Boolean).join(" ");
    const img = item.thumb ? `<img src="${escapeHtml(item.thumb)}" alt="">` : `<div class="mvj-library-no-thumb">NO IMG</div>`;
    return `
      <div class="${cls}" data-library-item="${index}">
        <div class="mvj-library-thumb">${img}<span>${escapeHtml(item.duration || "")}</span></div>
        <div class="mvj-library-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</div>
        <div class="mvj-library-meta">${index + 1} / ${escapeHtml(item.source || "WEB")}</div>
        <div class="mvj-library-actions">
          <button class="mvj-btn mvj-punch" data-lib-a="${index}">A</button>
          <button class="mvj-btn" data-lib-b="${index}">B</button>
        </div>
      </div>`;
  }

  function renderLibrary() {
    if (state.panel) {
      const filter = $("#mvj-library-filter", state.panel);
      if (filter && filter.value !== state.library.filter) filter.value = state.library.filter || "";
      const line = $("#mvj-library-line", state.panel);
      if (line) {
        const total = state.library.items.length;
        const idx = state.library.index >= 0 ? state.library.index + 1 : "--";
        line.textContent = `${total} items | index ${idx} | ${state.library.source || "source:none"} | Prev/Next = YouTube default | AutoStage ${state.library.autoStage ? "ON" : "OFF"} | ${state.library.collectionProgress || "idle"}`;
      }
      const list = $("#mvj-library-list", state.panel);
      if (list) {
        const entries = filteredLibraryEntries(8);
        list.innerHTML = entries.length
          ? entries.map(({ item, index }) => libraryCardHtml(item, index, true)).join("")
          : `<div class="mvj-help">No queue yet. Open a YouTube playlist / favorites watch page. Murphy VJ will read the current playlist panel automatically, or click Refresh Queue.</div>`;
      }
    }
    if (state.libraryWall) {
      const sub = $("#mvj-library-wall-sub", state.libraryWall);
      if (sub) sub.textContent = `${state.library.items.length} items | ${state.library.source || "source:none"} | Prev/Next = YouTube default | A=main, B=overlay`;
      const filter = $("#mvj-library-wall-filter", state.libraryWall);
      if (filter && filter.value !== state.library.filter) filter.value = state.library.filter || "";
      const grid = $("#mvj-library-wall-grid", state.libraryWall);
      if (grid) {
        const entries = filteredLibraryEntries(240);
        grid.innerHTML = entries.length
          ? entries.map(({ item, index }) => libraryCardHtml(item, index, false)).join("")
          : `<div class="mvj-help">Queue empty. Open a YouTube playlist page or click Refresh.</div>`;
      }
    }
    updateButtonStates();
  }

  function scanLibraryPage(options = {}) {
    const playlist = getCurrentPlaylistItemsFromPanel();
    let items = playlist.items || [];
    let added = 0;
    let mode = "page";

    if (items.length) {
      mode = "playlist";
      if (options.append) added = mergeLibraryItems(items);
      else {
        const before = state.library.items.length;
        replaceLibraryItems(items);
        added = Math.max(0, state.library.items.length - before);
      }
      state.library.source = `playlist:${playlist.title || "current"}`;
      const counter = playlist.counter ? ` | YouTube ${playlist.counter}` : "";
      state.library.collectionProgress = `playlist ${items.length}${counter}`;
    } else {
      items = getVisibleLibraryItemsFromPage();
      added = mergeLibraryItems(items);
      state.library.source = "page-visible-cards";
      state.library.collectionProgress = `page scan +${added} / visible ${items.length}`;
    }

    renderLibrary();
    saveStateDebounced();
    if (!options.silent) {
      if (mode === "playlist") {
        setStatus(`Current queue refreshed: ${items.length} videos${playlist.counter ? ` (${playlist.counter})` : ""}. Prev/Next still uses YouTube default.`);
      } else {
        setStatus(`No YouTube playlist panel found. Visible page queue refreshed: ${items.length} visible, ${added} new, total ${state.library.items.length}.`);
      }
    }
    return added || items.length;
  }

  async function autoCollectLibrary() {
    if (state.library.collecting) {
      state.library.collecting = false;
      state.library.collectionProgress = "auto collect stopped";
      renderLibrary();
      setStatus("Auto collect stopped.");
      return;
    }

    const playlist = getCurrentPlaylistItemsFromPanel();
    const panel = playlist.panel;
    const scrollTarget = panel ? findPlaylistScrollContainer(panel) : null;
    state.library.collecting = true;
    state.library.transport = false;
    let totalAdded = 0;

    if (panel) {
      const title = playlist.title || "current playlist";
      state.library.items = [];
      state.library.index = -1;
      state.library.source = `playlist:${title}`;
      const oldScrollTop = scrollTarget ? scrollTarget.scrollTop : 0;
      setStatus("Deep Queue: collecting the current YouTube playlist panel, not the whole page.");
      try { if (scrollTarget) scrollTarget.scrollTo({ top: 0, behavior: "instant" }); } catch (_) { if (scrollTarget) scrollTarget.scrollTop = 0; }
      await sleep(420);

      for (let i = 0; i < 28 && state.library.collecting; i += 1) {
        const result = getCurrentPlaylistItemsFromPanel();
        totalAdded += mergeLibraryItems(result.items || []);
        const counter = result.counter ? ` | ${result.counter}` : "";
        state.library.collectionProgress = `playlist auto ${i + 1}/28 | ${state.library.items.length} collected${counter}`;
        renderLibrary();
        if (!scrollTarget || scrollTarget.scrollTop + scrollTarget.clientHeight >= scrollTarget.scrollHeight - 8) break;
        try { scrollTarget.scrollBy({ top: Math.max(360, scrollTarget.clientHeight * 0.82), left: 0, behavior: "smooth" }); }
        catch (_) { scrollTarget.scrollTop += Math.max(360, scrollTarget.clientHeight * 0.82); }
        await sleep(520);
      }

      state.library.collecting = false;
      const currentIdx = findCurrentLibraryIndex();
      if (currentIdx >= 0) state.library.index = currentIdx;
      else if (state.library.items.length && state.library.index < 0) state.library.index = 0;
      state.library.collectionProgress = `playlist auto done | ${state.library.items.length} collected`;
      try { if (scrollTarget) scrollTarget.scrollTo({ top: oldScrollTop, behavior: "smooth" }); } catch (_) {}
      renderLibrary();
      saveStateDebounced();
      setStatus(`Deep Queue done: ${state.library.items.length} videos collected from the current playlist panel. Open Wall to pick A/B.`);
      return;
    }

    const startY = window.scrollY;
    setStatus("No playlist panel found. Auto collecting visible video cards by scrolling the page.");
    for (let i = 0; i < 16 && state.library.collecting; i += 1) {
      totalAdded += scanLibraryPage({ silent: true, append: true });
      state.library.collectionProgress = `page auto ${i + 1}/16 | +${totalAdded} new`;
      renderLibrary();
      window.scrollBy({ top: Math.max(520, window.innerHeight * 0.82), left: 0, behavior: "smooth" });
      await sleep(620);
    }
    state.library.collecting = false;
    state.library.collectionProgress = `page auto done | +${totalAdded} new`;
    try { window.scrollTo({ top: startY, behavior: "smooth" }); } catch (_) {}
    renderLibrary();
    saveStateDebounced();
    setStatus(`Auto collect done: +${totalAdded} new, total ${state.library.items.length}. Open Wall for thumbnail selection.`);
  }

  function clearLibrary() {
    state.library.items = [];
    state.library.index = -1;
    state.library.filter = "";
    state.library.collectionProgress = "cleared";
    state.library.source = "none";
    renderLibrary();
    saveStateDebounced();
    setStatus("Library cleared.");
  }

  function toggleLibraryWall(force) {
    createLibraryWall();
    const hide = typeof force === "boolean" ? !force : !state.libraryWall.classList.contains("mvj-hidden");
    state.libraryWall.classList.toggle("mvj-hidden", hide);
    renderLibrary();
  }

  function toggleLibraryTransport() {
    state.library.transport = !state.library.transport;
    renderLibrary();
    saveStateDebounced();
    setStatus(state.library.transport ? "Queue transport ON: Prev/Next uses collected library." : "Queue transport OFF: Prev/Next falls back to website buttons.");
  }

  function toggleLibraryAutoStage() {
    state.library.autoStage = !state.library.autoStage;
    renderLibrary();
    saveStateDebounced();
    setStatus(state.library.autoStage ? "AutoStage ON: selected library videos will attach and enter Stage after load." : "AutoStage OFF.");
  }

  function findCurrentLibraryIndex() {
    const id = currentVideoIdentity();
    if (!id) return -1;
    return state.library.items.findIndex((item) => (item.key || libraryItemKey(item.url)) === id);
  }

  function playLibraryItem(index, deck = "a") {
    const item = state.library.items[index];
    if (!item) {
      setStatus("Library item not found.");
      return false;
    }
    state.library.index = index;
    renderLibrary();
    saveState();
    if (deck === "b") {
      loadDeckB(item.url);
      setStatus(`Deck B loaded from library: ${item.title}`);
      return true;
    }
    setStatus(`Loading Library A ${index + 1}/${state.library.items.length}: ${item.title}`);
    try {
      window.location.assign(item.url);
    } catch (_) {
      location.href = item.url;
    }
    return true;
  }

  function playLibraryRelative(delta) {
    const items = state.library.items || [];
    if (!items.length) return false;
    let idx = state.library.index;
    const currentIdx = findCurrentLibraryIndex();
    if (currentIdx >= 0) idx = currentIdx;
    if (idx < 0) idx = delta >= 0 ? -1 : 0;
    const next = (idx + delta + items.length) % items.length;
    return playLibraryItem(next, "a");
  }

  function maybeAutoStageFromLibrary() {
    if (!state.library.autoStage || !state.library.items.length) return;
    const idx = findCurrentLibraryIndex();
    if (idx < 0) return;
    state.library.index = idx;
    saveStateDebounced();
    setTimeout(() => {
      if (!state.video) attachVideo();
      if (state.video) {
        try { state.video.play(); } catch (_) {}
        setStage(true);
        renderLibrary();
      }
    }, 950);
  }

  function setStatus(message) {
    state.lastStatusMessage = message;
    const el = $("#mvj-status");
    if (el) el.textContent = message;
  }

  function setLayerOpacity(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.setProperty("opacity", String(clamp(value, 0, 1)), "important");
  }

  function setLayerTransform(id, value) {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.setProperty("transform", value, "important");
  }

  function findBestVideo() {
    const videos = $$('video')
      .filter((v) => {
        const r = v.getBoundingClientRect();
        const area = Math.max(0, r.width) * Math.max(0, r.height);
        return area > 9000 || (Number.isFinite(v.duration) && v.duration > 1);
      })
      .sort((a, b) => {
        const ra = a.getBoundingClientRect();
        const rb = b.getBoundingClientRect();
        return (rb.width * rb.height) - (ra.width * ra.height);
      });
    return videos[0] || null;
  }

  function attachVideo() {
    const found = findBestVideo();
    if (!found) {
      setStatus("No visible <video> found. Open a video page, then click Find.");
      return false;
    }
    if (state.video !== found) {
      if (state.stage && state.video) restoreVideoCss();
      state.video = found;
      state.videoPrevCssText = null;
      state.mosaicFailed = false;
      restoreCuesForUrl();
      state.video.addEventListener("loadedmetadata", () => updateAllRangeUi(), { passive: true });
      state.video.addEventListener("durationchange", () => updateAllRangeUi(), { passive: true });
    }
    applyVideoVisuals();
    setStatus(`Attached: ${document.title.replace(/\s+/g, " ").slice(0, 96)}\n${formatDurationPair(state.video)}`);
    updateAllRangeUi();
    return true;
  }

  function restoreVideoCss() {
    if (!state.video || state.videoPrevCssText === null) return;
    state.video.style.cssText = state.videoPrevCssText;
    state.videoPrevCssText = null;
  }

  function setStage(on = !state.stage) {
    if (!state.video && !attachVideo()) return;
    state.stage = Boolean(on);
    if (state.stage) {
      if (state.videoPrevCssText === null) state.videoPrevCssText = state.video.style.cssText || "";
      const s = state.video.style;
      s.setProperty("position", "fixed", "important");
      s.setProperty("inset", "0", "important");
      s.setProperty("width", "100vw", "important");
      s.setProperty("height", "100vh", "important");
      s.setProperty("object-fit", "contain", "important");
      s.setProperty("background", "#000", "important");
      s.setProperty("z-index", Z_VIDEO, "important");
      s.setProperty("max-width", "none", "important");
      s.setProperty("max-height", "none", "important");
    } else {
      restoreVideoCss();
    }
    applyVideoVisuals();
    updateButtonStates();
    setStatus(state.stage ? "Stage mode ON." : "Stage mode OFF.");
  }

  function applyVideoVisuals() {
    if (!state.video) return;
    const f = state.filters;
    const afx = (state.audio.auto && state.audio.enabled) ? state.audio.fx : {};
    const eff = {
      brightness: clamp(f.brightness + (afx.brightness || 0), 0.05, 4),
      contrast: clamp(f.contrast + (afx.contrast || 0), 0.05, 4),
      saturation: clamp(f.saturation + (afx.saturation || 0), 0, 4),
      blur: f.blur,
      hue: f.hue,
      invert: f.invert,
      zoom: clamp(f.zoom + (afx.zoom || 0), 0.2, 3.2),
      glitch: clamp(f.glitch + (afx.glitch || 0), 0, 1.8),
      tear: clamp(f.tear + (afx.tear || 0), 0, 1.5)
    };
    const t = now();
    const quakePower = state.quakeUntil > t ? 1 : 0;
    const punchPower = state.glitchPunchUntil > t ? 1 : 0;
    const emergencyPower = state.emergency ? 0.55 : 0;
    const speedPower = (state.accelerate || state.turboUntil > t) ? 0.18 : 0;
    const glitchPower = clamp(eff.glitch + punchPower + emergencyPower + speedPower, 0, 1.8);
    const tearPower = clamp(eff.tear + emergencyPower * 0.6, 0, 1.5);

    const shakeX = (quakePower || glitchPower > 0.02 || tearPower > 0.02)
      ? Math.round((Math.random() - 0.5) * (quakePower * 34 + glitchPower * 16 + tearPower * 18))
      : 0;
    const shakeY = quakePower
      ? Math.round((Math.random() - 0.5) * 28)
      : Math.round((Math.random() - 0.5) * glitchPower * 5);
    const skew = tearPower > 0.02 ? ` skewX(${((Math.random() - 0.5) * tearPower * 5).toFixed(2)}deg)` : "";

    const filter = [
      `brightness(${eff.brightness.toFixed(3)})`,
      `contrast(${eff.contrast.toFixed(3)})`,
      `saturate(${eff.saturation.toFixed(3)})`,
      `hue-rotate(${eff.hue.toFixed(1)}deg)`,
      `blur(${eff.blur.toFixed(2)}px)`,
      `invert(${eff.invert.toFixed(3)})`
    ].join(" ");

    state.video.style.setProperty("filter", filter, "important");
    state.video.style.setProperty("transform-origin", "50% 50%", "important");
    state.video.style.setProperty("transform", `translate3d(${shakeX}px, ${shakeY}px, 0) scale(${eff.zoom.toFixed(3)})${skew}`, "important");
    state.video.style.setProperty("will-change", "filter, transform, opacity", "important");
    applyDeckVisuals();
  }

  function handlePanelClick(e) {
    const libA = e.target.closest("button[data-lib-a]");
    if (libA) {
      playLibraryItem(Number(libA.dataset.libA), "a");
      return;
    }
    const libB = e.target.closest("button[data-lib-b]");
    if (libB) {
      playLibraryItem(Number(libB.dataset.libB), "b");
      return;
    }
    const card = e.target.closest("[data-library-item]");
    if (card && !e.target.closest("button")) {
      state.library.index = Number(card.dataset.libraryItem);
      renderLibrary();
      saveStateDebounced();
      return;
    }
    const btn = e.target.closest("button");
    if (!btn) return;
    const cue = btn.dataset.cue;
    if (cue !== undefined) {
      const idx = Number(cue);
      if (e.shiftKey) setCue(idx);
      else triggerCue(idx);
      return;
    }
    const action = btn.dataset.action;
    if (action) runAction(action);
  }

  function handlePanelInput(e) {
    if (e.target && e.target.id === "mvj-deck-blend") {
      state.deck.blendMode = e.target.value || "multiply";
      applyDeckVisuals();
      saveStateDebounced();
      setStatus(`Deck B blend: ${state.deck.blendMode}.`);
      return;
    }
    const range = e.target.dataset.range;
    if (!range) return;
    const raw = Number(e.target.value);
    if (range === "position") {
      if (state.video && Number.isFinite(state.video.duration) && state.video.duration > 0) {
        state.video.currentTime = (raw / 1000) * state.video.duration;
      }
      updateRangeUi("position");
      return;
    }
    if (isDeckRange(range)) setDeckRange(range, sliderToValue(range, raw));
    else if (isAudioRange(range)) setAudioRange(range, sliderToValue(range, raw));
    else setFilter(range, sliderToValue(range, raw));
  }

  function setFilter(name, value) {
    if (!(name in state.filters)) return;
    state.filters[name] = value;
    if (name === "speed" && state.video && !state.accelerate) {
      setPlaybackRateSafe(value);
    }
    if (name === "dataIntensity" && state.dataRain) {
      startDataRain();
    }
    if (name === "accelMax" && state.accelerate) {
      state.accelStartTime = now();
      state.accelFrom = state.video ? (state.video.playbackRate || state.filters.speed || 1) : state.filters.speed;
    }
    updateRangeUi(name);
    updateButtonStates();
    applyVideoVisuals();
    saveStateDebounced();
  }

  function setDeckRange(name, value, options = {}) {
    const v = clamp(Number(value), 0, 1);
    if (name === "crossfade") {
      state.deck.crossfade = v;
      state.deck.aOpacity = clamp(1 - v, 0, 1);
      state.deck.bOpacity = v;
      state.deck.bOn = v > 0.01 || state.deck.bOn;
      updateRangeUi("deckAFade");
      updateRangeUi("deckBFade");
      updateRangeUi("crossfade");
    } else if (name === "deckAFade") {
      state.deck.aOpacity = v;
      if (!options.keepCrossfade) state.deck.crossfade = state.deck.bOpacity;
      updateRangeUi("deckAFade");
      updateRangeUi("crossfade");
    } else if (name === "deckBFade") {
      state.deck.bOpacity = v;
      state.deck.bOn = v > 0.01 || state.deck.bOn;
      if (!options.keepCrossfade) state.deck.crossfade = v;
      updateRangeUi("deckBFade");
      updateRangeUi("crossfade");
    }
    applyDeckVisuals();
    updateButtonStates();
    saveStateDebounced();
  }

  function setAudioRange(name, value) {
    const v = clamp(Number(value), 0, 1);
    if (name === "audioGain") state.audio.gain = v;
    else if (name === "autoIntensity") state.audio.intensity = v;
    else if (name === "autoThreshold") state.audio.threshold = v;
    updateRangeUi(name);
    updateMicStatus();
    saveStateDebounced();
  }

  function applyDeckVisuals() {
    const deckWrap = document.getElementById("mvj-deck-b-wrap");
    const deckFrame = document.getElementById("mvj-deck-b-frame");
    const bVisible = state.deck.bOn && state.deck.bOpacity > 0.01 && Boolean(state.deck.bEmbedUrl);
    if (state.overlayRoot) state.overlayRoot.style.setProperty("pointer-events", state.deck.bInteractive && bVisible ? "auto" : "none", "important");
    if (deckWrap) {
      deckWrap.style.setProperty("display", bVisible ? "block" : "none", "important");
      deckWrap.style.setProperty("opacity", String(clamp(state.deck.bOpacity, 0, 1)), "important");
      deckWrap.style.setProperty("mix-blend-mode", state.deck.blendMode || "multiply", "important");
      deckWrap.style.setProperty("pointer-events", state.deck.bInteractive && bVisible ? "auto" : "none", "important");
    }
    if (deckFrame) {
      deckFrame.style.setProperty("pointer-events", state.deck.bInteractive && bVisible ? "auto" : "none", "important");
      if (state.deck.bEmbedUrl && deckFrame.src !== state.deck.bEmbedUrl) {
        deckFrame.src = state.deck.bEmbedUrl;
      }
    }
    if (state.video) {
      state.video.style.setProperty("opacity", String(clamp(state.deck.aOpacity, 0, 1)), "important");
    }
  }

  function cancelDeckFade() {
    if (state.deck.fadeRaf) {
      cancelAnimationFrame(state.deck.fadeRaf);
      state.deck.fadeRaf = null;
    }
  }

  function animateDeckFade(targetB, duration = 900) {
    cancelDeckFade();
    const start = state.deck.bOpacity;
    const target = clamp(targetB, 0, 1);
    const t0 = now();
    state.deck.bOn = true;
    function step(t) {
      const k = clamp((t - t0) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      setDeckRange("deckBFade", start + (target - start) * eased, { keepCrossfade: true });
      if (k < 1) state.deck.fadeRaf = requestAnimationFrame(step);
      else {
        state.deck.fadeRaf = null;
        if (target <= 0.01) state.deck.bOn = false;
        applyDeckVisuals();
        updateButtonStates();
      }
    }
    state.deck.fadeRaf = requestAnimationFrame(step);
  }

  function extractYouTubeId(url) {
    try {
      const u = new URL(url, location.href);
      if (u.hostname.includes("youtu.be")) return u.pathname.split("/").filter(Boolean)[0] || "";
      if (u.hostname.includes("youtube.com")) {
        if (u.searchParams.get("v")) return u.searchParams.get("v");
        const parts = u.pathname.split("/").filter(Boolean);
        const keys = ["embed", "shorts", "live"];
        for (const key of keys) {
          const i = parts.indexOf(key);
          if (i >= 0 && parts[i + 1]) return parts[i + 1];
        }
      }
    } catch (_) {}
    return "";
  }

  function extractBilibiliId(url) {
    const text = String(url || "");
    const bv = text.match(/BV[0-9A-Za-z]+/i);
    if (bv) return { type: "bvid", id: bv[0] };
    const av = text.match(/(?:av|aid=)(\d+)/i);
    if (av) return { type: "aid", id: av[1] };
    return null;
  }

  function toEmbedUrl(raw, muted = state.deck.bMuted) {
    let url = String(raw || "").trim();
    if (!url) return "";
    if (!/^https?:\/\//i.test(url) && /^[\w.-]+\.[a-z]{2,}/i.test(url)) url = `https://${url}`;
    const yt = extractYouTubeId(url);
    if (yt) {
      const origin = encodeURIComponent(location.origin);
      return `https://www.youtube.com/embed/${encodeURIComponent(yt)}?autoplay=1&mute=${muted ? 1 : 0}&controls=0&loop=1&playlist=${encodeURIComponent(yt)}&playsinline=1&rel=0&modestbranding=1&enablejsapi=1&origin=${origin}`;
    }
    const bili = extractBilibiliId(url);
    if (bili) {
      const key = bili.type === "bvid" ? "bvid" : "aid";
      return `https://player.bilibili.com/player.html?${key}=${encodeURIComponent(bili.id)}&autoplay=1&muted=${muted ? 1 : 0}&high_quality=1&danmaku=0&as_wide=1`;
    }
    try {
      const u = new URL(url, location.href);
      return u.href;
    } catch (_) {
      return "";
    }
  }

  function loadDeckB(url) {
    const input = $("#mvj-deck-b-url");
    const raw = url || (input ? input.value : "") || state.deck.bUrl || "";
    const embed = toEmbedUrl(raw, state.deck.bMuted);
    if (!embed) {
      setStatus("Deck B URL invalid. Paste a YouTube or Bilibili public video URL.");
      return;
    }
    state.deck.bUrl = raw;
    state.deck.bEmbedUrl = embed;
    state.deck.bOn = true;
    if (input) input.value = raw;
    const frame = document.getElementById("mvj-deck-b-frame");
    if (frame) frame.src = embed;
    if (state.deck.bOpacity <= 0.01) setDeckRange("deckBFade", 0.72, { keepCrossfade: true });
    state.deck.bPlaying = true;
    applyDeckVisuals();
    updateButtonStates();
    setStatus(`Deck B loaded fullscreen. Multiply blend ON. Audio ${state.deck.bMuted ? "muted" : "unmuted"}.`);
    saveStateDebounced();
  }

  function toggleDeckB() {
    if (!state.deck.bEmbedUrl) {
      loadDeckB();
      return;
    }
    state.deck.bOn = !state.deck.bOn;
    if (state.deck.bOn && state.deck.bOpacity <= 0.01) state.deck.bOpacity = 1;
    applyDeckVisuals();
    updateRangeUi("deckBFade");
    updateButtonStates();
    setStatus(state.deck.bOn ? "Deck B ON." : "Deck B OFF.");
    saveStateDebounced();
  }

  function sendDeckBCommand(func, args = []) {
    const frame = document.getElementById("mvj-deck-b-frame");
    try {
      frame?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
    } catch (_) {}
  }

  function toggleDeckBMute() {
    state.deck.bMuted = !state.deck.bMuted;
    const yt = extractYouTubeId(state.deck.bUrl || "");
    sendDeckBCommand(state.deck.bMuted ? "mute" : "unMute");
    if (state.deck.bUrl && !yt) {
      state.deck.bEmbedUrl = toEmbedUrl(state.deck.bUrl, state.deck.bMuted);
      const frame = document.getElementById("mvj-deck-b-frame");
      if (frame) frame.src = state.deck.bEmbedUrl;
    }
    updateButtonStates();
    saveStateDebounced();
    setStatus(state.deck.bMuted ? "Deck B muted." : "Deck B unmuted. Some sites may require B Click once before sound starts.");
  }

  async function pasteLoadDeckB() {
    try {
      const text = await navigator.clipboard.readText();
      const input = $("#mvj-deck-b-url");
      if (input) input.value = text;
      loadDeckB(text);
    } catch (err) {
      setStatus(`Paste B failed: ${err.message || err}. Paste the URL manually, then click Load B.`);
    }
  }

  function toggleDeckBInteractive() {
    state.deck.bInteractive = !state.deck.bInteractive;
    applyDeckVisuals();
    updateButtonStates();
    saveStateDebounced();
    setStatus(state.deck.bInteractive ? "Deck B Click mode ON: you can click the embedded player." : "Deck B Click mode OFF: performance controls regain priority.");
  }

  function deckBPlayPause() {
    if (!state.deck.bEmbedUrl) {
      loadDeckB();
      return;
    }
    state.deck.bPlaying = !state.deck.bPlaying;
    sendDeckBCommand(state.deck.bPlaying ? "playVideo" : "pauseVideo");
    setStatus(state.deck.bPlaying ? "Deck B play command sent." : "Deck B pause command sent.");
  }

  function restartDeckB() {
    if (!state.deck.bEmbedUrl) return;
    const yt = extractYouTubeId(state.deck.bUrl || "");
    if (yt) {
      sendDeckBCommand("seekTo", [0, true]);
      sendDeckBCommand("playVideo");
    } else {
      const frame = document.getElementById("mvj-deck-b-frame");
      if (frame) {
        const src = state.deck.bEmbedUrl;
        frame.src = "about:blank";
        setTimeout(() => { frame.src = src; }, 60);
      }
    }
    state.deck.bPlaying = true;
    setStatus("Deck B restart command sent.");
  }

  function clearDeckB() {
    cancelDeckFade();
    state.deck.bOn = false;
    state.deck.bOpacity = 0;
    state.deck.crossfade = 0;
    state.deck.bUrl = "";
    state.deck.bEmbedUrl = "";
    state.deck.bMuted = true;
    state.deck.bPlaying = true;
    state.deck.bInteractive = false;
    state.deck.aOpacity = 1;
    const input = $("#mvj-deck-b-url");
    if (input) input.value = "";
    const frame = document.getElementById("mvj-deck-b-frame");
    if (frame) frame.removeAttribute("src");
    applyDeckVisuals();
    updateRangeUi("deckAFade");
    updateRangeUi("deckBFade");
    updateRangeUi("crossfade");
    updateButtonStates();
    setStatus("Deck B cleared.");
    saveStateDebounced();
  }

  function currentToDeckB() {
    const input = $("#mvj-deck-b-url");
    const current = location.href;
    if (input) input.value = current;
    loadDeckB(current);
  }

  function updateRangeUi(id) {
    const input = $(`#mvj-${id}`);
    const valueEl = $(`#mvj-${id}-value`);
    if (input && id !== "position") input.value = String(valueToSlider(id, getRangeValue(id)));
    if (valueEl) valueEl.textContent = formatRangeValue(id);
  }

  function updateAllRangeUi() {
    Object.keys(rangeDefs).forEach(updateRangeUi);
  }

  function updatePositionUi() {
    const input = $("#mvj-position");
    if (!input || state.userSeeking || !state.video || !Number.isFinite(state.video.duration) || state.video.duration <= 0) {
      updateRangeUi("position");
      return;
    }
    input.value = String(Math.round((state.video.currentTime / state.video.duration) * 1000));
    updateRangeUi("position");
  }

  function updateButtonStates() {
    if (!state.panel) return;
    const set = (action, on) => {
      $$(`button[data-action="${action}"]`, state.panel).forEach((b) => b.classList.toggle("mvj-on", Boolean(on)));
    };
    const t = now();
    set("stage", state.stage);
    set("blackout", state.blackout);
    set("flash", state.flashUntil > t);
    set("strobeToggle", state.strobeToggle);
    set("stutter", state.quakeUntil > t || Boolean(state.stutterId));
    set("glitchPunch", state.glitchPunchUntil > t);
    set("emergency", state.emergency);
    set("delayToggle", state.filters.delay > 0.01);
    set("accelToggle", state.accelerate);
    set("turboPunch", state.turboUntil > t);
    set("dataRain", state.dataRain);
    set("toggleDeckB", state.deck.bOn && state.deck.bOpacity > 0.01);
    set("muteDeckB", state.deck.bMuted);
    set("toggleDeckBInteractive", state.deck.bInteractive);
    set("micAuto", state.audio.auto);
    set("micStart", state.audio.enabled);
    set("autoCollectLibrary", state.library.collecting);
    set("toggleLibraryWall", state.libraryWall && !state.libraryWall.classList.contains("mvj-hidden"));
    set("toggleLibraryTransport", state.library.transport);
    set("toggleLibraryAutoStage", state.library.autoStage);
    set("loopToggle", state.loop.enabled);
  }

  function runAction(action) {
    switch (action) {
      case "findVideo": attachVideo(); break;
      case "stage": setStage(); break;
      case "requestLocation": requestLocation(); break;
      case "connectMidi": connectMidi(); break;
      case "learnMidi": learnMidi(); break;
      case "clearMidi": clearMidi(); break;
      case "applyKorgPreset": applyKorgPreset(); break;
      case "captureKorgMap": startKorgCapture(); break;
      case "cancelKorgCapture": cancelKorgCapture(); break;
      case "skipKorgCaptureStep": skipKorgCaptureStep(); break;
      case "hidePanel": togglePanel(); break;
      case "togglePlay": togglePlay(); break;
      case "prevTrack": switchTrack("prev"); break;
      case "nextTrack": switchTrack("next"); break;
      case "delayToggle": toggleDelayTrail(); break;
      case "accelToggle": toggleAccelerate(); break;
      case "turboPunch": triggerTurboPunch(); break;
      case "speedReset": resetSpeed(); break;
      case "blackout": toggleBlackout(); break;
      case "flash": triggerFlash(); break;
      case "strobeToggle": toggleStrobe(); break;
      case "clearFx": clearFx(); break;
      case "stutter": triggerStutter(); break;
      case "glitchPunch": triggerGlitchPunch(); break;
      case "emergency": toggleEmergency(); break;
      case "dataRain": toggleDataRain(); break;
      case "loadDeckB": loadDeckB(); break;
      case "toggleDeckB": toggleDeckB(); break;
      case "muteDeckB": toggleDeckBMute(); break;
      case "fadeInDeckB": animateDeckFade(1, 900); break;
      case "fadeOutDeckB": animateDeckFade(0, 900); break;
      case "clearDeckB": clearDeckB(); break;
      case "currentToDeckB": currentToDeckB(); break;
      case "pasteLoadDeckB": pasteLoadDeckB(); break;
      case "toggleDeckBInteractive": toggleDeckBInteractive(); break;
      case "deckBPlayPause": deckBPlayPause(); break;
      case "restartDeckB": restartDeckB(); break;
      case "scanLibraryPage": scanLibraryPage(); break;
      case "autoCollectLibrary": autoCollectLibrary(); break;
      case "clearLibrary": clearLibrary(); break;
      case "toggleLibraryWall": toggleLibraryWall(); break;
      case "libraryNext": playLibraryRelative(1); break;
      case "libraryPrev": playLibraryRelative(-1); break;
      case "toggleLibraryTransport": toggleLibraryTransport(); break;
      case "toggleLibraryAutoStage": toggleLibraryAutoStage(); break;
      case "micAuto": toggleMicAuto(); break;
      case "micStart": startMic(false); break;
      case "micCalibrate": calibrateMic(); break;
      case "micStop": stopMic(); break;
      case "loopIn": setLoopIn(); break;
      case "loopOut": setLoopOut(); break;
      case "loopToggle": toggleLoop(); break;
      case "cue1": triggerCue(0); break;
      case "cue2": triggerCue(1); break;
      case "cue3": triggerCue(2); break;
      case "cue4": triggerCue(3); break;
      default: break;
    }
  }

  function togglePanel(force) {
    if (!state.panel) {
      createPanel();
      if (!state.panel) return;
    }
    const hide = typeof force === "boolean" ? !force : !state.panel.classList.contains("mvj-hidden");
    state.panel.classList.toggle("mvj-hidden", hide);
    updateRescueTab();
  }

  function togglePlay() {
    if (!state.video && !attachVideo()) return;
    try {
      if (state.video.paused) state.video.play();
      else state.video.pause();
      setStatus(state.video.paused ? "Paused." : "Playing.");
    } catch (err) {
      setStatus(`Play error: ${err.message || err}`);
    }
    updateButtonStates();
  }

  function clickVisible(candidates) {
    for (const sel of candidates) {
      const els = $$(sel);
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const style = getComputedStyle(el);
        if (r.width > 1 && r.height > 1 && style.visibility !== "hidden" && style.display !== "none") {
          try {
            el.click();
            return true;
          } catch (_) {}
        }
      }
    }
    return false;
  }

  function dispatchShiftShortcut(key) {
    const code = `Key${key.toUpperCase()}`;
    const evt = new KeyboardEvent("keydown", {
      key: key.toUpperCase(), code, shiftKey: true, bubbles: true, cancelable: true
    });
    document.dispatchEvent(evt);
    const target = document.activeElement || document.body;
    if (target) target.dispatchEvent(evt);
  }

  function switchTrack(dir) {
    const nextSelectors = [
      ".ytp-next-button", "button[aria-label*='Next']", "a[aria-label*='Next']", "button[title*='Next']",
      "button[aria-label*='下一']", "a[aria-label*='下一']", ".bpx-player-ctrl-next", ".bilibili-player-video-btn-next",
      "[class*='next'] button", "button[class*='next']", "a[rel='next']"
    ];
    const prevSelectors = [
      "button[aria-label*='Previous']", "a[aria-label*='Previous']", "button[title*='Previous']",
      "button[aria-label*='Prev']", "a[aria-label*='Prev']", "button[aria-label*='上一']", "a[aria-label*='上一']",
      ".bpx-player-ctrl-prev", ".bilibili-player-video-btn-prev", "[class*='prev'] button", "button[class*='prev']", "a[rel='prev']"
    ];
    const clicked = clickVisible(dir === "next" ? nextSelectors : prevSelectors);
    if (!clicked) dispatchShiftShortcut(dir === "next" ? "N" : "P");
    setStatus(clicked ? `${dir === "next" ? "Next" : "Previous"} clicked.` : `${dir === "next" ? "Next" : "Previous"} shortcut sent. Works when site supports it.`);
    setTimeout(() => attachVideo(), 900);
  }

  function toggleDelayTrail() {
    const next = state.filters.delay > 0.01 ? 0 : 0.68;
    setFilter("delay", next);
    if (!next) clearDelayCanvas();
    setStatus(next ? "Delay trail ON: video ghosting / afterimage enabled." : "Delay trail OFF.");
    updateButtonStates();
  }

  function setPlaybackRateSafe(rate) {
    if (!state.video) return;
    const next = clamp(Number(rate) || 1, 0.0625, 16);
    try { state.video.playbackRate = next; } catch (_) {}
  }

  function computePerformanceRate(t = now()) {
    const base = clamp(state.filters.speed || 1, 0.0625, 16);
    if (state.turboUntil > t) return clamp(Math.max(base, state.filters.accelMax || 8), 0.0625, 16);
    if (!state.accelerate) return base;
    const target = clamp(Math.max(base, state.filters.accelMax || 8), 0.0625, 16);
    const start = clamp(state.accelFrom || base, 0.0625, 16);
    const k = clamp((t - state.accelStartTime) / 1800, 0, 1);
    const eased = 1 - Math.pow(1 - k, 3);
    return start + (target - start) * eased;
  }

  function toggleAccelerate() {
    if (!state.video && !attachVideo()) return;
    if (!state.accelerate) {
      state.accelerate = true;
      state.accelStartTime = now();
      state.accelFrom = state.video.playbackRate || state.filters.speed || 1;
      try { state.video.play(); } catch (_) {}
      state.glitchPunchUntil = now() + 260;
      setStatus(`Acceleration ramp ON → ${(state.filters.accelMax || 8).toFixed(1)}x. Press Accel again to return to Speed slider.`);
    } else {
      state.accelerate = false;
      setPlaybackRateSafe(state.filters.speed || 1);
      setStatus(`Acceleration ramp OFF. Speed = ${(state.filters.speed || 1).toFixed(2)}x.`);
    }
    updateRangeUi("speed");
    updateButtonStates();
  }

  function triggerTurboPunch() {
    if (!state.video && !attachVideo()) return;
    state.turboUntil = now() + 950;
    state.flashUntil = now() + 80;
    state.glitchPunchUntil = now() + 420;
    try { state.video.play(); } catch (_) {}
    setPlaybackRateSafe(Math.max(state.filters.speed || 1, state.filters.accelMax || 8));
    setStatus(`Turbo punch: ${(state.filters.accelMax || 8).toFixed(1)}x.`);
    updateButtonStates();
  }

  function resetSpeed() {
    state.accelerate = false;
    state.turboUntil = 0;
    setFilter("speed", 1);
    if (state.video) setPlaybackRateSafe(1);
    setStatus("Speed reset to 1.00x.");
    updateButtonStates();
  }

  function toggleBlackout() {
    state.blackout = !state.blackout;
    setStatus(state.blackout ? "Blackout ON." : "Blackout OFF.");
    updateButtonStates();
  }

  function triggerFlash() {
    const t = now();
    if (state.flashUntil > t) {
      state.flashUntil = 0;
      setLayerOpacity("mvj-flash", 0);
      setStatus("Flash OFF.");
      updateButtonStates();
      return;
    }
    state.flashUntil = t + 360;
    setLayerOpacity("mvj-flash", 1);
    setStatus("Flash punch. Press again to cut.");
    updateButtonStates();
  }

  function toggleStrobe() {
    state.strobeToggle = !state.strobeToggle;
    if (state.strobeToggle && state.filters.strobe < 0.16) {
      setFilter("strobe", 0.72);
    }
    setStatus(state.strobeToggle ? "Strobe ON. Press again to stop." : "Strobe OFF.");
    updateButtonStates();
  }

  function clearFx() {
    state.blackout = false;
    state.flashUntil = 0;
    state.strobeToggle = false;
    state.emergency = false;
    state.accelerate = false;
    state.turboUntil = 0;
    state.dataRain = false;
    state.audio.auto = false;
    state.audio.status = state.audio.enabled ? "MIC listening" : "MIC off";
    resetAudioFx();
    state.glitchPunchUntil = 0;
    state.quakeUntil = 0;
    state.loop.enabled = false;
    cancelDeckFade();
    state.deck.aOpacity = 1;
    state.deck.bOpacity = 0;
    state.deck.crossfade = 0;
    state.deck.bOn = false;
    clearInterval(state.stutterId);
    state.stutterId = null;
    state.filters = { ...DEFAULT_FILTERS };
    if (state.video) {
      try { state.video.playbackRate = 1; } catch (_) {}
    }
    setLayerOpacity("mvj-blackout", 0);
    setLayerOpacity("mvj-flash", 0);
    setLayerOpacity("mvj-strobe", 0);
    setLayerOpacity("mvj-scanlines", 0);
    setLayerOpacity("mvj-bars", 0);
    setLayerOpacity("mvj-vignette", 0);
    setLayerOpacity("mvj-tear", 0);
    setLayerOpacity("mvj-rain", 0);
    setLayerOpacity("mvj-mosaic-fallback", 0);
    if (state.mosaicCanvas) state.mosaicCanvas.style.setProperty("opacity", "0", "important");
    clearDelayCanvas();
    stopDataRain();
    applyDeckVisuals();
    updateAllRangeUi();
    updateButtonStates();
    applyVideoVisuals();
    saveStateDebounced();
    setStatus("All FX cleared. Stage mode is kept; click Stage to exit if needed.");
  }

  function triggerGlitchPunch() {
    const t = now();
    if (state.glitchPunchUntil > t) {
      state.glitchPunchUntil = 0;
      setStatus("Glitch OFF.");
      updateButtonStates();
      return;
    }
    state.glitchPunchUntil = t + 820;
    state.flashUntil = t + 70;
    setStatus("Glitch punch. Press again to cut.");
    updateButtonStates();
  }

  function triggerStutter() {
    if (!state.video && !attachVideo()) return;
    const t = now();
    if (state.quakeUntil > t || state.stutterId) {
      state.quakeUntil = 0;
      state.glitchPunchUntil = 0;
      clearInterval(state.stutterId);
      state.stutterId = null;
      setStatus("Quake / Stutter OFF.");
      updateButtonStates();
      return;
    }
    clearInterval(state.stutterId);
    state.quakeUntil = t + 1250;
    state.glitchPunchUntil = t + 1050;
    state.flashUntil = t + 90;
    const start = state.video.currentTime;
    let count = 0;
    state.stutterId = setInterval(() => {
      if (!state.video) return;
      const jump = 0.08 + Math.random() * 0.26;
      const forward = Math.random() > 0.70 ? 0.05 + Math.random() * 0.12 : 0;
      try {
        state.video.currentTime = Math.max(0, Math.min(state.video.duration || 999999, state.video.currentTime - jump + forward));
      } catch (_) {}
      count += 1;
      if (count > 16) {
        clearInterval(state.stutterId);
        state.stutterId = null;
        try {
          if (Math.abs(state.video.currentTime - start) > 1.6) state.video.currentTime = Math.max(0, start - 0.35);
        } catch (_) {}
      }
    }, 42);
    setStatus("MAX Stutter / Earthquake triggered. Press again to cut.");
    updateButtonStates();
  }

  function toggleEmergency() {
    state.emergency = !state.emergency;
    if (state.emergency) {
      if (state.filters.strobe < 0.35) setFilter("strobe", 0.42);
      if (state.filters.glitch < 0.24) setFilter("glitch", 0.34);
      if (state.filters.tear < 0.18) setFilter("tear", 0.24);
    }
    setStatus(state.emergency ? "Emergency Broadcast ON." : "Emergency Broadcast OFF.");
    updateButtonStates();
  }

  function setLoopIn() {
    if (!state.video && !attachVideo()) return;
    state.loop.in = state.video.currentTime || 0;
    if (!state.loop.out || state.loop.out <= state.loop.in) state.loop.out = Math.min((state.video.duration || state.loop.in + 4), state.loop.in + 4);
    setStatus(`Loop In: ${formatTime(state.loop.in)}`);
    saveStateDebounced();
  }

  function setLoopOut() {
    if (!state.video && !attachVideo()) return;
    state.loop.out = state.video.currentTime || 0;
    if (state.loop.out <= state.loop.in) state.loop.in = Math.max(0, state.loop.out - 1);
    setStatus(`Loop Out: ${formatTime(state.loop.out)}`);
    saveStateDebounced();
  }

  function toggleLoop() {
    if (!state.video && !attachVideo()) return;
    if (!state.loop.out || state.loop.out <= state.loop.in) {
      state.loop.in = Math.max(0, state.video.currentTime || 0);
      state.loop.out = Math.min(state.video.duration || state.loop.in + 2, state.loop.in + 2);
    }
    state.loop.enabled = !state.loop.enabled;
    setStatus(state.loop.enabled ? `Loop ON: ${formatTime(state.loop.in)} - ${formatTime(state.loop.out)}` : "Loop OFF.");
    updateButtonStates();
    saveStateDebounced();
  }

  function restoreCuesForUrl() {
    const saved = state.storage.cuesByUrl && state.storage.cuesByUrl[currentUrlKey()];
    state.cues = Array.isArray(saved) ? [...saved].slice(0, 4) : [null, null, null, null];
  }

  function setCue(idx) {
    if (!state.video && !attachVideo()) return;
    state.cues[idx] = state.video.currentTime || 0;
    setStatus(`Cue ${idx + 1} set: ${formatTime(state.cues[idx])}`);
    saveStateDebounced();
  }

  function triggerCue(idx) {
    if (!state.video && !attachVideo()) return;
    const t = state.cues[idx];
    if (!Number.isFinite(t)) {
      setCue(idx);
      return;
    }
    try {
      state.video.currentTime = clamp(t, 0, state.video.duration || t);
      setStatus(`Cue ${idx + 1}: ${formatTime(t)}`);
    } catch (_) {}
  }

  function toggleDataRain() {
    state.dataRain = !state.dataRain;
    if (state.dataRain) startDataRain();
    else stopDataRain();
    setStatus(state.dataRain ? "Data rain ON: current page/video data is falling." : "Data rain OFF.");
    updateButtonStates();
  }

  function collectDataStrings() {
    const v = state.video;
    const metaTitle = document.querySelector("meta[property='og:title']")?.content || document.title || "UNTITLED";
    const metaDesc = document.querySelector("meta[name='description']")?.content || document.querySelector("meta[property='og:description']")?.content || "";
    const conn = getConnectionInfo();
    const loc = getLocationLabel();
    const strings = [
      `SITE=${location.hostname}`,
      `URL=${location.href}`,
      `TITLE=${metaTitle.replace(/\s+/g, " ").slice(0, 120)}`,
      `DESC=${metaDesc.replace(/\s+/g, " ").slice(0, 120)}`,
      `TIME=${new Date().toLocaleTimeString("en-US", { hour12: true })}`,
      `LOCATION=${loc}`,
      `NETWORK=${conn}`,
      `VIDEO_CURRENT=${v ? formatTime(v.currentTime) : "--"}`,
      `VIDEO_DURATION=${v ? formatTime(v.duration) : "--"}`,
      `VIDEO_RATE=${v ? (v.playbackRate || 1).toFixed(2) : "--"}`,
      `VIDEO_SIZE=${v ? `${v.videoWidth || "--"}x${v.videoHeight || "--"}` : "--"}`,
      `READY_STATE=${v ? v.readyState : "--"}`,
      `NETWORK_STATE=${v ? v.networkState : "--"}`,
      `FX_STROBE=${Math.round(state.filters.strobe * 100)}`,
      `FX_GLITCH=${Math.round(state.filters.glitch * 100)}`,
      `FX_MOSAIC=${Math.round(state.filters.mosaic * 100)}`,
      `FX_TEAR=${Math.round(state.filters.tear * 100)}`,
      `MIC=${state.audio.enabled ? (state.audio.auto ? "AUTO" : "LISTEN") : "OFF"}`,
      `MIC_ENERGY=${Math.round(clamp(state.audio.energy,0,1)*100)}`,
      `MIC_LOW=${Math.round(clamp(state.audio.low,0,1)*100)}`,
      `MIC_HIGH=${Math.round(clamp(state.audio.high,0,1)*100)}`,
      `MURPHY_VJ=${APP_VERSION}`
    ];
    return strings;
  }

  function startDataRain() {
    setLayerOpacity("mvj-rain", 1);
    clearInterval(state.rainId);
    const intensity = clamp(state.filters.dataIntensity ?? 0.45, 0, 1);
    const initial = 6 + Math.round(intensity * 28);
    for (let i = 0; i < initial; i++) spawnRainLine();
    const every = Math.max(28, Math.round(220 - intensity * 185));
    state.rainId = setInterval(() => {
      const count = 1 + Math.floor((state.filters.dataIntensity ?? 0.45) * 3);
      for (let i = 0; i < count; i++) spawnRainLine();
    }, every);
  }

  function stopDataRain() {
    clearInterval(state.rainId);
    state.rainId = null;
    const rain = document.getElementById("mvj-rain");
    if (rain) rain.innerHTML = "";
    setLayerOpacity("mvj-rain", 0);
  }

  function spawnRainLine() {
    const rain = document.getElementById("mvj-rain");
    if (!rain || !state.dataRain) return;
    const intensity = clamp(state.filters.dataIntensity ?? 0.45, 0, 1);
    const data = collectDataStrings();
    const line = document.createElement("div");
    line.className = "mvj-rain-line";
    const repeat = 1 + Math.floor(Math.random() * (2 + intensity * 4));
    line.textContent = Array.from({ length: repeat }).map(() => data[Math.floor(Math.random() * data.length)]).join("   //   ");
    line.style.left = `${Math.random() * 94}vw`;
    line.style.animationDuration = `${Math.max(1.15, 4.9 - intensity * 3.4 + Math.random() * 1.4)}s`;
    line.style.fontSize = `${8 + Math.random() * (5 + intensity * 9)}px`;
    line.style.opacity = `${0.30 + intensity * 0.40 + Math.random() * 0.24}`;
    rain.appendChild(line);
    setTimeout(() => line.remove(), 7200);
    const maxLines = 50 + Math.round(intensity * 260);
    while (rain.children.length > maxLines) rain.firstElementChild?.remove();
  }

  function resetAudioFx() {
    state.audio.fx = { brightness: 0, contrast: 0, saturation: 0, zoom: 0, strobe: 0, glitch: 0, tear: 0, mosaic: 0, delay: 0 };
    state.audio.beat = false;
  }

  async function calibrateMic(duration = 2600) {
    const ok = state.audio.enabled ? true : await startMic(false);
    if (!ok) return;
    const a = state.audio;
    const t = now();
    a.calibratingUntil = t + duration;
    a.calibrationSamples = 0;
    a.floorEnergy = 0;
    a.floorLow = 0;
    a.floorMid = 0;
    a.floorHigh = 0;
    a.status = "MIC calibrating";
    setStatus("Mic calibration started. Keep room/DJ level normal for about 3 seconds.");
    updateMicStatus();
  }

  async function startMic(auto = true) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setStatus("Microphone API not available in this page. Try HTTPS video pages in Edge.");
      return false;
    }
    try {
      if (!state.audio.stream) {
        state.audio.stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: false
          },
          video: false
        });
      }
      if (!state.audio.ctx || state.audio.ctx.state === "closed") {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        state.audio.ctx = new AudioCtx();
      }
      if (state.audio.ctx.state === "suspended") await state.audio.ctx.resume();
      if (!state.audio.analyser) {
        const source = state.audio.ctx.createMediaStreamSource(state.audio.stream);
        const analyser = state.audio.ctx.createAnalyser();
        analyser.fftSize = 1024;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);
        state.audio.analyser = analyser;
        state.audio.freq = new Uint8Array(analyser.frequencyBinCount);
        state.audio.time = new Uint8Array(analyser.fftSize);
      }
      state.audio.enabled = true;
      state.audio.auto = Boolean(auto || state.audio.auto);
      if (!state.audio.floorEnergy || state.audio.floorEnergy < 0.01) {
        state.audio.floorEnergy = 0.05;
        state.audio.floorLow = 0.05;
        state.audio.floorMid = 0.05;
        state.audio.floorHigh = 0.05;
      }
      state.audio.status = state.audio.auto ? "MIC AUTO" : "MIC listening";
      updateButtonStates();
      updateMicStatus();
      setStatus(state.audio.auto ? "Mic Auto VJ ON. External sound now drives visual effects." : "Mic listening ON. Click Mic Auto to drive effects.");
      return true;
    } catch (err) {
      state.audio.enabled = false;
      state.audio.auto = false;
      state.audio.status = `MIC error: ${err.message || err}`;
      updateButtonStates();
      updateMicStatus();
      setStatus(`Mic permission/error: ${err.message || err}`);
      return false;
    }
  }

  function stopMic() {
    try { state.audio.stream?.getTracks()?.forEach((track) => track.stop()); } catch (_) {}
    try { if (state.audio.ctx && state.audio.ctx.state !== "closed") state.audio.ctx.close(); } catch (_) {}
    state.audio.stream = null;
    state.audio.ctx = null;
    state.audio.analyser = null;
    state.audio.freq = null;
    state.audio.time = null;
    state.audio.enabled = false;
    state.audio.auto = false;
    state.audio.energy = 0;
    state.audio.low = 0;
    state.audio.mid = 0;
    state.audio.high = 0;
    state.audio.peak = 0;
    state.audio.calibratingUntil = 0;
    state.audio.calibrationSamples = 0;
    state.audio.status = "MIC off";
    resetAudioFx();
    updateButtonStates();
    updateMicStatus();
    setStatus("Microphone stopped. Auto VJ OFF.");
  }

  async function toggleMicAuto() {
    if (!state.audio.enabled) {
      await startMic(true);
      return;
    }
    state.audio.auto = !state.audio.auto;
    if (!state.audio.auto) resetAudioFx();
    state.audio.status = state.audio.auto ? "MIC AUTO" : "MIC listening";
    updateButtonStates();
    updateMicStatus();
    setStatus(state.audio.auto ? "Mic Auto VJ ON." : "Mic Auto VJ OFF. Mic still listening.");
  }

  function bandAverage(data, start, end) {
    if (!data || !data.length) return 0;
    const a = clamp(Math.floor(start), 0, data.length - 1);
    const b = clamp(Math.floor(end), a + 1, data.length);
    let sum = 0;
    for (let i = a; i < b; i++) sum += data[i] || 0;
    return (sum / Math.max(1, b - a)) / 255;
  }

  function updateMicAnalysis(t, dt) {
    const a = state.audio;
    if (!a.enabled || !a.analyser || !a.freq) {
      resetAudioFx();
      return;
    }
    a.analyser.getByteFrequencyData(a.freq);

    // More stable for external speakers: use adaptive noise floor + transient-sensitive low/high bands.
    const gain = 0.55 + a.gain * 2.15;
    const lowRaw0 = bandAverage(a.freq, 1, 10) * gain;
    const midRaw0 = bandAverage(a.freq, 10, 72) * gain;
    const highRaw0 = bandAverage(a.freq, 72, a.freq.length) * gain;
    const energyRaw0 = clamp((lowRaw0 * 1.35 + midRaw0 * 0.88 + highRaw0 * 0.68) / 2.42, 0, 1.8);

    if (a.calibratingUntil && t < a.calibratingUntil) {
      const n = a.calibrationSamples || 0;
      a.floorEnergy = (a.floorEnergy * n + energyRaw0) / (n + 1);
      a.floorLow = (a.floorLow * n + lowRaw0) / (n + 1);
      a.floorMid = (a.floorMid * n + midRaw0) / (n + 1);
      a.floorHigh = (a.floorHigh * n + highRaw0) / (n + 1);
      a.calibrationSamples = n + 1;
      a.status = "MIC calibrating";
    } else if (a.calibratingUntil && t >= a.calibratingUntil) {
      a.calibratingUntil = 0;
      a.floorEnergy = clamp(a.floorEnergy * 1.08 + 0.025, 0.02, 0.45);
      a.floorLow = clamp(a.floorLow * 1.05 + 0.025, 0.02, 0.55);
      a.floorMid = clamp(a.floorMid * 1.05 + 0.025, 0.02, 0.55);
      a.floorHigh = clamp(a.floorHigh * 1.05 + 0.025, 0.02, 0.55);
      a.status = a.auto ? "MIC AUTO calibrated" : "MIC calibrated";
      setStatus(`Mic calibrated. Floor E ${Math.round(a.floorEnergy * 100)} / L ${Math.round(a.floorLow * 100)} / H ${Math.round(a.floorHigh * 100)}.`);
    } else if (!a.auto) {
      // Slow environmental tracking while only listening.
      const track = 0.006;
      a.floorEnergy = a.floorEnergy + (energyRaw0 - a.floorEnergy) * track;
      a.floorLow = a.floorLow + (lowRaw0 - a.floorLow) * track;
      a.floorMid = a.floorMid + (midRaw0 - a.floorMid) * track;
      a.floorHigh = a.floorHigh + (highRaw0 - a.floorHigh) * track;
    }

    const subtractFloor = (raw, floor) => clamp((raw - floor) / Math.max(0.20, 1.0 - floor), 0, 1.45);
    const lowRaw = subtractFloor(lowRaw0, a.floorLow || 0.05);
    const midRaw = subtractFloor(midRaw0, a.floorMid || 0.05);
    const highRaw = subtractFloor(highRaw0, a.floorHigh || 0.05);
    const energyRaw = subtractFloor(energyRaw0, a.floorEnergy || 0.05);

    const attack = 0.42;
    const release = 0.075;
    const smooth = (oldV, newV) => oldV + (newV - oldV) * (newV > oldV ? attack : release);
    a.low = smooth(a.low, clamp(lowRaw, 0, 1.25));
    a.mid = smooth(a.mid, clamp(midRaw, 0, 1.25));
    a.high = smooth(a.high, clamp(highRaw, 0, 1.25));
    a.energy = smooth(a.energy, clamp(energyRaw, 0, 1.25));
    a.peak = Math.max(a.energy, a.peak * 0.955);

    const dynamicGate = 0.10 + a.threshold * 0.50;
    const lowTransient = a.low > Math.max(dynamicGate, a.mid * 0.72, a.high * 0.56);
    const energyTransient = a.energy > Math.max(0.10, dynamicGate * 0.62);
    a.beat = Boolean(lowTransient && energyTransient && t - a.lastBeat > 145);
    if (a.beat) {
      a.lastBeat = t;
      if (a.auto) {
        state.flashUntil = Math.max(state.flashUntil, t + 36 + a.intensity * 58);
        state.glitchPunchUntil = Math.max(state.glitchPunchUntil, t + 70 + a.low * a.intensity * 210);
        if (a.low * a.intensity > 0.62) state.quakeUntil = Math.max(state.quakeUntil, t + 110 + a.low * 155);
        if (state.dataRain && a.energy > 0.45) for (let i = 0; i < 2; i++) spawnRainLine();
      }
    }

    if (!a.auto) {
      resetAudioFx();
      return;
    }
    const k = a.intensity;
    a.fx.brightness = clamp(a.energy * k * 0.32, 0, 0.78);
    a.fx.contrast = clamp(a.low * k * 0.20, 0, 0.46);
    a.fx.saturation = clamp((a.mid + a.high) * k * 0.26, 0, 0.68);
    a.fx.zoom = clamp(a.low * k * 0.15, 0, 0.30);
    a.fx.strobe = clamp(Math.pow(a.high, 1.18) * k * 0.62 + (a.beat ? 0.16 * k : 0), 0, 0.86);
    a.fx.glitch = clamp((a.low * 0.28 + a.high * 0.22) * k + (a.beat ? 0.18 * k : 0), 0, 0.95);
    a.fx.tear = clamp((a.mid * 0.26 + a.high * 0.14) * k, 0, 0.68);
    a.fx.mosaic = clamp(Math.max(0, a.energy - 0.28) * k * 0.42, 0, 0.54);
    a.fx.delay = clamp((a.mid * 0.16 + a.low * 0.10) * k, 0, 0.48);
  }

  function updateMicStatus() {
    const line = $("#mvj-mic-line");
    const meter = $("#mvj-mic-meter");
    const a = state.audio;
    const pct = clamp(a.energy, 0, 1);
    if (line) {
      const beat = a.beat ? " BEAT" : "";
      const floor = a.calibratingUntil ? ` | CAL ${Math.max(0, Math.ceil((a.calibratingUntil - now())/1000))}s` : ` | Gate ${Math.round((0.10 + a.threshold * 0.50)*100)}`;
      line.textContent = `${a.status}${beat} | E ${Math.round(clamp(a.energy,0,1)*100)} L ${Math.round(clamp(a.low,0,1)*100)} M ${Math.round(clamp(a.mid,0,1)*100)} H ${Math.round(clamp(a.high,0,1)*100)}${floor}`;
    }
    if (meter) meter.style.setProperty("width", `${Math.round(pct * 100)}%`, "important");
  }


  // Murphy VJ v1.4 MIDI system.
  // Important change: the live controller map is now exact-capture first.
  // nanoKONTROL Studio can be in different Scenes / DAW modes, so hard-coded CC guesses
  // are not reliable enough for performance. Capture Korg Map records the actual messages
  // from the user's unit and stores them as the only active live map.
  const MIDI_MAP_VERSION = "v1.4-final-map";

  const NANO_FADER_ACTIONS = ["speed", "brightness", "contrast", "saturation", "hue", "glitch", "zoom", "blur"];
  // Knobs prioritize Mic Auto precision first, then the live texture controls that need continuous adjustment.
  const NANO_KNOB_ACTIONS = ["audioGain", "autoIntensity", "autoThreshold", "strobe", "dataIntensity", "delay", "tear", "deckBFade"];
  const NANO_SELECT_ACTIONS = ["flash", "strobeToggle", "stutter", "glitchPunch", "dataRain", "delayToggle", "emergency", "clearFx"];
  const NANO_MUTE_ACTIONS = ["muteDeckB", "toggleDeckB", "fadeInDeckB", "fadeOutDeckB", "currentToDeckB", "deckBPlayPause", "hidePanel", "clearFx"];
  const NANO_SOLO_ACTIONS = ["loopIn", "loopOut", "loopToggle", "micAuto", "accelToggle", "turboPunch", "speedReset", "stage"];
  const NANO_REC_ACTIONS = ["cue1", "cue2", "cue3", "cue4", "blackout", "flash", "dataRain", "emergency"];
  const NANO_EFFECT_TOGGLE_ACTIONS = new Set([
    "flash", "strobeToggle", "stutter", "glitchPunch", "dataRain", "delayToggle", "emergency",
    "blackout", "clearFx", "micAuto", "accelToggle", "stage", "hidePanel", "toggleDeckB", "muteDeckB",
    "loopToggle"
  ]);

  function looseMidiKey(cmd, d1) {
    return `${cmd}:*:${d1}`;
  }

  function createNanoKontrolSafePresetMap() {
    // Fallback for a clean Assignable CC scene only. Capture Korg Map is the exact live-safe mode.
    const map = {};
    const cc = (num, action) => { map[looseMidiKey(0xb0, num)] = action; };
    const note = (num, action) => { map[looseMidiKey(0x90, num)] = action; map[looseMidiKey(0x80, num)] = action; };
    NANO_FADER_ACTIONS.forEach((action, i) => cc(i, action));
    NANO_KNOB_ACTIONS.forEach((action, i) => cc(16 + i, action));
    NANO_MUTE_ACTIONS.forEach((action, i) => cc(32 + i, action));
    NANO_SOLO_ACTIONS.forEach((action, i) => cc(40 + i, action));
    NANO_REC_ACTIONS.forEach((action, i) => cc(48 + i, action));
    NANO_SELECT_ACTIONS.forEach((action, i) => cc(56 + i, action));
    // Common transport aliases; kept as fallback only, never applied automatically.
    cc(58, "prevTrack");
    cc(59, "nextTrack");
    map[looseMidiKey(0xe0, "PB")] = "positionJog";
    note(48, "prevTrack");
    note(49, "nextTrack");
    note(94, "togglePlay");
    note(95, "micAuto");
    return map;
  }

  const NANO_PRESET_MAP = createNanoKontrolSafePresetMap();

  function buildKorgCaptureSteps() {
    const steps = [];
    const add = (label, action, type = null) => steps.push({ label, action, type: type || actionDefs[action]?.type || "button" });
    add("左下角大圆盘 Jog Wheel：转动一下 → Position", "positionJog", "relative");
    add("Track ◀ 上一首键 → Prev", "prevTrack", "button");
    add("Track ▶ 下一首键 → Next", "nextTrack", "button");
    add("Transport ▶ 播放键 → Play/Pause", "togglePlay", "button");
    add("Transport ● 录制圆点键 → Mic Auto VJ", "micAuto", "button");
    NANO_FADER_ACTIONS.forEach((action, i) => add(`Fader ${i + 1} 推子 → ${actionDefs[action]?.label || action}`, action, "range"));
    NANO_KNOB_ACTIONS.forEach((action, i) => add(`Knob ${i + 1} 旋钮 → ${actionDefs[action]?.label || action}`, action, "range"));
    NANO_SELECT_ACTIONS.forEach((action, i) => add(`Select ${i + 1} 按钮 → ${actionDefs[action]?.label || action}`, action, "button"));
    NANO_MUTE_ACTIONS.forEach((action, i) => add(`Mute ${i + 1} 按钮 → ${actionDefs[action]?.label || action}`, action, "button"));
    NANO_SOLO_ACTIONS.forEach((action, i) => add(`Solo ${i + 1} 按钮 → ${actionDefs[action]?.label || action}`, action, "button"));
    NANO_REC_ACTIONS.forEach((action, i) => add(`Rec ${i + 1} 按钮 → ${actionDefs[action]?.label || action}`, action, "button"));
    return steps;
  }

  function formatMidiMessage(data, inputName = "") {
    const status = data[0] || 0;
    const cmd = status & 0xf0;
    const ch = (status & 0x0f) + 1;
    const kind = cmd === 0x90 ? "NoteOn" : cmd === 0x80 ? "NoteOff" : cmd === 0xb0 ? "CC" : cmd === 0xe0 ? "PitchBend" : `0x${cmd.toString(16)}`;
    if (cmd === 0xe0) {
      const v = (((data[2] || 0) << 7) | (data[1] || 0));
      return `${inputName ? inputName + " | " : ""}${kind} ch${ch} value ${v}`;
    }
    return `${inputName ? inputName + " | " : ""}${kind} ch${ch} #${data[1] ?? "--"} value ${data[2] ?? "--"}`;
  }

  function updateMidiLines() {
    const cap = state.midiCapture;
    const line = $("#mvj-midi-capture-line");
    const last = $("#mvj-midi-last-line");
    if (line) {
      if (cap.active) {
        const step = cap.steps[cap.index];
        line.textContent = `CAPTURE ${cap.index + 1}/${cap.steps.length}: ${step ? step.label : "done"}`;
      } else {
        const count = Object.keys(state.mappings || {}).length;
        line.textContent = count ? `MIDI map ready: ${count} exact controls captured.` : "MIDI map empty. Click Capture Korg Map and follow the prompts.";
      }
    }
    if (last) last.textContent = `Last MIDI: ${state.midiLastMessage || "idle"}`;
  }

  function saveMidiMapNow() {
    state.midiMapVersion = MIDI_MAP_VERSION;
    saveStateDebounced();
    updateMidiLines();
  }

  function startKorgCapture() {
    state.midiCapture = {
      active: true,
      index: 0,
      steps: buildKorgCaptureSteps(),
      ignoreUntil: now() + 150,
      last: "",
      started: now()
    };
    state.mappings = {};
    state.learnAction = null;
    setStatus("Korg capture started. Move/press the control shown in the MIDI Setup line. Use Skip Step for controls you do not want.");
    updateMidiLines();
  }

  function cancelKorgCapture() {
    state.midiCapture.active = false;
    state.midiCapture.steps = [];
    state.midiCapture.index = 0;
    setStatus("Korg capture cancelled. Existing captured map remains active.");
    updateMidiLines();
  }

  function skipKorgCaptureStep() {
    const cap = state.midiCapture;
    if (!cap.active) {
      setStatus("No active Korg capture. Click Capture Korg Map first.");
      return;
    }
    cap.index += 1;
    cap.ignoreUntil = now() + 120;
    if (cap.index >= cap.steps.length) finishKorgCapture();
    else {
      setStatus(`Skipped. Next: ${cap.steps[cap.index].label}`);
      updateMidiLines();
    }
  }

  function finishKorgCapture() {
    state.midiCapture.active = false;
    state.midiCapture.steps = [];
    state.midiCapture.index = 0;
    saveMidiMapNow();
    setStatus("Korg capture complete. The exact nanoKONTROL map has been saved for this browser.");
  }

  function isMidiRelease(data) {
    const cmd = (data[0] || 0) & 0xf0;
    const value = data[2] ?? 0;
    return cmd === 0x80 || ((cmd === 0x90 || cmd === 0xb0) && value === 0);
  }

  function captureMidiStep(data, inputName = "") {
    const cap = state.midiCapture;
    if (!cap.active) return false;
    const t = now();
    if (t < cap.ignoreUntil && isMidiRelease(data)) return true;
    const step = cap.steps[cap.index];
    if (!step) {
      finishKorgCapture();
      return true;
    }
    if (step.type === "button" && isMidiRelease(data)) return true;
    const key = midiKey(data);
    const oldAction = state.mappings[key];
    state.mappings[key] = step.action;
    state.midiLastMessage = `${formatMidiMessage(data, inputName)} → ${step.action}`;
    cap.last = state.midiLastMessage;
    cap.index += 1;
    cap.ignoreUntil = t + 180;
    if (oldAction && oldAction !== step.action) {
      setStatus(`Warning: same MIDI control was remapped from ${oldAction} to ${step.action}.`);
    } else {
      setStatus(`Captured: ${step.label}`);
    }
    if (cap.index >= cap.steps.length) finishKorgCapture();
    else updateMidiLines();
    saveMidiMapNow();
    return true;
  }

  function applyKorgPreset() {
    // Optional fallback for a clean CC scene only. It is not applied automatically because
    // guessing CCs caused scrambled controls in real performance testing.
    state.mappings = { ...NANO_PRESET_MAP };
    state.midiMapVersion = "v1.4-safe-cc-preset";
    state.storage.mappings = {};
    saveStateDebounced();
    setStatus("Safe CC preset applied. If any control is wrong, use Capture Korg Map; capture stores the exact controls from your nanoKONTROL Scene.");
    updateMidiLines();
  }

  function getPresetMidiAction(data, key, loose) {
    // v1.4: exact capture first. Safe CC preset is optional and never forced.
    return "";
  }

  function midiNormalizedValue(data) {
    const status = data[0] || 0;
    const cmd = status & 0xf0;
    if (cmd === 0xe0) {
      const lsb = data[1] || 0;
      const msb = data[2] || 0;
      return clamp(((msb << 7) | lsb) / 16383, 0, 1);
    }
    return clamp((data[2] ?? 0) / 127, 0, 1);
  }

  function handlePositionJog(value, data) {
    if (!state.video && !attachVideo()) return;
    const status = data[0] || 0;
    const cmd = status & 0xf0;
    let delta = 0;
    if (cmd === 0xb0) {
      if (value >= 65) delta = -(128 - value);
      else if (value > 0 && value <= 64) delta = value;
      else if (value === 0) delta = 0;
    } else if (cmd === 0xe0) {
      const n = midiNormalizedValue(data);
      delta = (n - 0.5) * 18;
    } else if (value > 0) {
      delta = 1;
    }
    if (!delta) return;
    const step = clamp(delta, -18, 18) * 0.14;
    try {
      state.video.currentTime = clamp(state.video.currentTime + step, 0, Math.max(0, state.video.duration || 999999));
    } catch (_) {}
    updateRangeUi("position");
    setStatus(`Position scrub: ${formatTime(state.video.currentTime || 0)}`);
  }

  function autoSyncCurrentQueue(t = now()) {
    if (state.library.collecting || t - state.lastLibraryAutoSync < 1800) return;
    state.lastLibraryAutoSync = t;
    const result = getCurrentPlaylistItemsFromPanel();
    const items = result.items || [];
    if (!items.length) return;
    const before = state.library.items.length;
    const source = `playlist:${result.title || "current"}${result.counter ? ` ${result.counter}` : ""}`;
    if (!state.library.items.length || (state.library.source && state.library.source !== source && state.library.source !== "none" && !state.library.source.startsWith(`playlist:${result.title || "current"}`))) {
      replaceLibraryItems(items);
    } else {
      mergeLibraryItems(items);
    }
    state.library.source = source;
    state.library.collectionProgress = `auto queue ${state.library.items.length}${result.counter ? ` | ${result.counter}` : ""}`;
    const idx = findCurrentLibraryIndex();
    if (idx >= 0) state.library.index = idx;
    if (state.library.items.length !== before || idx >= 0) renderLibrary();
  }

  async function connectMidi() {
    if (!navigator.requestMIDIAccess) {
      setStatus("Web MIDI is not available in this browser/context. Use keyboard or panel controls.");
      return;
    }
    try {
      const access = await navigator.requestMIDIAccess({ sysex: false });
      state.midiAccess = access;
      state.midiInputs = Array.from(access.inputs.values());
      state.midiInputs.forEach((input) => {
        input.onmidimessage = handleMidiMessage;
      });
      access.onstatechange = () => {
        state.midiInputs = Array.from(access.inputs.values());
        state.midiInputs.forEach((input) => { input.onmidimessage = handleMidiMessage; });
        setStatus(`MIDI devices: ${state.midiInputs.map((i) => i.name).join(", ") || "none"}`);
      };
      setStatus(`MIDI connected: ${state.midiInputs.map((i) => i.name).join(", ") || "no input"}`);
    } catch (err) {
      setStatus(`MIDI permission/error: ${err.message || err}`);
    }
  }

  function midiKey(data) {
    const status = data[0] || 0;
    const cmd = status & 0xf0;
    const channel = status & 0x0f;
    const d1 = data[1] || 0;
    if (cmd === 0xe0) return `${cmd}:${channel}:PB`;
    return `${cmd}:${channel}:${d1}`;
  }

  function midiKeyLoose(data) {
    const status = data[0] || 0;
    const cmd = status & 0xf0;
    const d1 = data[1] || 0;
    if (cmd === 0xe0) return `${cmd}:*:PB`;
    return `${cmd}:*:${d1}`;
  }

  function handleMidiMessage(event) {
    const data = Array.from(event.data || []);
    if (data.length < 2) return;
    const inputName = event?.target?.name || "";
    state.midiLastMessage = formatMidiMessage(data, inputName);
    updateMidiLines();

    if (captureMidiStep(data, inputName)) return;

    const key = midiKey(data);
    const loose = midiKeyLoose(data);
    const value = data[2] ?? 0;

    if (state.learnAction) {
      state.mappings[key] = state.learnAction;
      state.midiLastMessage = `${formatMidiMessage(data, inputName)} → learned ${state.learnAction}`;
      setStatus(`Learned ${state.learnAction}: MIDI ${key}`);
      state.learnAction = null;
      state.midiMapVersion = MIDI_MAP_VERSION;
      saveStateDebounced();
      updateMidiLines();
      return;
    }

    const action = state.mappings[key] || state.mappings[loose] || getPresetMidiAction(data, key, loose);
    if (!action) return;
    const def = actionDefs[action];
    if (!def) return;

    if (def.type === "relative") {
      if (action === "positionJog") handlePositionJog(value, data);
      return;
    }

    if (def.type === "range") {
      if (action === "position") {
        const input = $("#mvj-position");
        if (input) input.value = String(Math.round(midiNormalizedValue(data) * 1000));
        if (state.video && Number.isFinite(state.video.duration) && state.video.duration > 0) {
          state.video.currentTime = midiNormalizedValue(data) * state.video.duration;
        }
        updateRangeUi("position");
      } else {
        const raw = Math.round(midiNormalizedValue(data) * 1000);
        if (isDeckRange(action)) setDeckRange(action, sliderToValue(action, raw));
        else if (isAudioRange(action)) setAudioRange(action, sliderToValue(action, raw));
        else setFilter(action, sliderToValue(action, raw));
      }
      return;
    }

    const tNow = now();
    const last = state.lastMidiButton[key] || 0;
    const isZero = isMidiRelease(data);

    if (isZero) {
      const dt = tNow - last;
      state.midiButtonDown[key] = false;
      if (NANO_EFFECT_TOGGLE_ACTIONS.has(action) && dt > 260) {
        if (tNow - last < 80) return;
        state.lastMidiButton[key] = tNow;
        runAction(action);
      }
      return;
    }

    if (tNow - last < 90) return;
    state.midiButtonDown[key] = true;
    state.lastMidiButton[key] = tNow;
    runAction(action);
  }
  function learnMidi() {
    const sel = $("#mvj-learn-select");
    state.learnAction = sel ? sel.value : "togglePlay";
    setStatus(`Move/press a MIDI control now → ${state.learnAction}`);
  }

  function clearMidi() {
    state.mappings = {};
    state.learnAction = null;
    saveStateDebounced();
    setStatus("MIDI map cleared. Click Capture Korg Map to rebuild the exact nanoKONTROL layout.");
    updateMidiLines();
  }

  function requestLocation() {
    if (!navigator.geolocation) {
      state.geo.status = "geolocation unavailable";
      updateSignalLine();
      return;
    }
    state.geo.status = "locating";
    updateSignalLine();
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.geo.lat = pos.coords.latitude;
        state.geo.lon = pos.coords.longitude;
        state.geo.acc = pos.coords.accuracy;
        state.geo.city = getTimezoneCity();
        state.geo.status = "ok";
        updateSignalLine();
        setStatus(`Location locked: ${getLocationLabel()}`);
      },
      (err) => {
        state.geo.status = err.message || "denied";
        updateSignalLine();
        setStatus(`Location not available: ${state.geo.status}`);
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 30000 }
    );
  }

  function getTimezoneCity() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
    return (tz.split("/").pop() || tz || "Local").replace(/_/g, " ");
  }

  function getLocationLabel() {
    const city = state.geo.city || getTimezoneCity();
    if (Number.isFinite(state.geo.lat) && Number.isFinite(state.geo.lon)) {
      return `${city} — Coord: ${safeFixed(state.geo.lat, 5)}, ${safeFixed(state.geo.lon, 5)}`;
    }
    return `${city} — Coord: --, --`;
  }

  function getConnectionInfo() {
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const online = navigator.onLine ? "ONLINE" : "OFFLINE";
    if (!c) return `${online}`;
    const parts = [online];
    if (c.effectiveType) parts.push(String(c.effectiveType).toUpperCase());
    if (Number.isFinite(c.downlink)) parts.push(`${c.downlink}Mbps`);
    if (Number.isFinite(c.rtt)) parts.push(`${c.rtt}ms`);
    return parts.join(" ");
  }

  function updateNetworkState() {
    state.net.text = getConnectionInfo();
    updateSignalLine();
  }

  function updateSignalLine() {
    const el = $("#mvj-signal-line");
    if (!el) return;
    const loc = getLocationLabel();
    const geoState = state.geo.status && state.geo.status !== "ok" ? ` (${state.geo.status})` : "";
    el.textContent = `${loc}${geoState} | NET ${getConnectionInfo()}`;
  }

  function updateClock() {
    const el = $("#mvj-time");
    if (!el) return;
    const d = new Date();
    el.textContent = d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    updateSignalLine();
  }

  function updateOverlay(t) {
    const f = state.filters;
    const afx = (state.audio.auto && state.audio.enabled) ? state.audio.fx : {};
    const flashOpacity = state.flashUntil > t ? 1 : 0;
    const strobeActive = state.strobeToggle || f.strobe > 0.01 || (afx.strobe || 0) > 0.01 || state.emergency;
    const strobeAmount = clamp(Math.max(f.strobe, afx.strobe || 0, state.strobeToggle ? 0.72 : 0, state.emergency ? 0.42 : 0), 0, 1);
    const strobeHz = 6 + strobeAmount * 22;
    const strobePulse = strobeActive ? ((Math.sin((t / 1000) * Math.PI * 2 * strobeHz) > 0.2) ? 1 : 0) : 0;
    const punch = state.glitchPunchUntil > t ? 1 : 0;
    const quake = state.quakeUntil > t ? 1 : 0;
    const glitch = clamp(f.glitch + (afx.glitch || 0) + punch + state.emergency * 0.42, 0, 1.5);
    const tear = clamp(f.tear + (afx.tear || 0) + state.emergency * 0.22 + punch * 0.16, 0, 1.2);

    setLayerOpacity("mvj-blackout", state.blackout ? 1 : 0);
    setLayerOpacity("mvj-flash", flashOpacity);
    setLayerOpacity("mvj-strobe", strobePulse * strobeAmount * 0.92);
    setLayerOpacity("mvj-scanlines", clamp(glitch * 0.75 + tear * 0.25, 0, 0.9));
    setLayerOpacity("mvj-bars", clamp(glitch * 0.64 + quake * 0.35, 0, 0.95));
    setLayerOpacity("mvj-vignette", state.emergency ? 0.9 : clamp(glitch * 0.18 + tear * 0.22, 0, 0.35));
    setLayerOpacity("mvj-tear", clamp(tear, 0, 0.96));
    setLayerTransform("mvj-bars", `translate3d(${Math.round((Math.random() - 0.5) * glitch * 90)}px, 0, 0)`);
    updateTearBars(t, tear);
  }

  function updateTearBars(t, power) {
    if (power <= 0.01) return;
    if (t - state.lastTearShuffle < 50) return;
    state.lastTearShuffle = t;
    const bars = $$(".mvj-tearbar");
    bars.forEach((bar, i) => {
      const top = (i * 7 + Math.sin(t / 350 + i) * 2 + Math.random() * power * 3) % 100;
      const height = 1.5 + Math.random() * 5.5 * power;
      const x = (Math.random() - 0.5) * power * 180;
      const opacity = 0.24 + Math.random() * 0.62;
      bar.style.setProperty("top", `${top}vh`, "important");
      bar.style.setProperty("height", `${height}vh`, "important");
      bar.style.setProperty("transform", `translate3d(${x.toFixed(1)}px, 0, 0)`, "important");
      bar.style.setProperty("opacity", String(opacity), "important");
    });
  }

  function updateMosaic(t) {
    const afx = (state.audio.auto && state.audio.enabled) ? state.audio.fx : {};
    const amount = Math.max(state.filters.mosaic, afx.mosaic || 0);
    const canvas = state.mosaicCanvas;
    if (!canvas) return;
    if (!state.video || amount <= 0.01) {
      canvas.style.setProperty("opacity", "0", "important");
      setLayerOpacity("mvj-mosaic-fallback", 0);
      return;
    }
    const rect = state.video.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) {
      canvas.style.setProperty("opacity", "0", "important");
      return;
    }
    canvas.style.setProperty("left", `${rect.left}px`, "important");
    canvas.style.setProperty("top", `${rect.top}px`, "important");
    canvas.style.setProperty("width", `${rect.width}px`, "important");
    canvas.style.setProperty("height", `${rect.height}px`, "important");

    if (t - state.lastMosaicDraw < 32) return;
    state.lastMosaicDraw = t;
    const lowW = Math.max(20, Math.round(300 - amount * 276));
    const lowH = Math.max(12, Math.round(lowW * rect.height / Math.max(1, rect.width)));
    if (canvas.width !== lowW) canvas.width = lowW;
    if (canvas.height !== lowH) canvas.height = lowH;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    try {
      ctx.clearRect(0, 0, lowW, lowH);
      ctx.drawImage(state.video, 0, 0, lowW, lowH);
      state.mosaicFailed = false;
      canvas.style.setProperty("opacity", String(clamp(0.32 + amount * 0.72, 0, 1)), "important");
      setLayerOpacity("mvj-mosaic-fallback", 0);
    } catch (_) {
      state.mosaicFailed = true;
      canvas.style.setProperty("opacity", "0", "important");
      setLayerOpacity("mvj-mosaic-fallback", clamp(amount * 0.72, 0, 0.8));
    }
  }

  function clearDelayCanvas() {
    const canvas = state.delayCanvas;
    if (!canvas) return;
    try {
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    } catch (_) {}
    canvas.style.setProperty("opacity", "0", "important");
  }

  function updateDelayTrail(t) {
    const afx = (state.audio.auto && state.audio.enabled) ? state.audio.fx : {};
    const amount = clamp(Math.max(state.filters.delay || 0, afx.delay || 0), 0, 1);
    const canvas = state.delayCanvas;
    if (!canvas) return;
    if (!state.video || amount <= 0.01) {
      clearDelayCanvas();
      return;
    }
    const rect = state.video.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) {
      clearDelayCanvas();
      return;
    }
    canvas.style.setProperty("left", `${rect.left}px`, "important");
    canvas.style.setProperty("top", `${rect.top}px`, "important");
    canvas.style.setProperty("width", `${rect.width}px`, "important");
    canvas.style.setProperty("height", `${rect.height}px`, "important");
    canvas.style.setProperty("opacity", String(clamp(0.20 + amount * 0.70, 0, 0.92)), "important");
    canvas.style.setProperty("filter", `blur(${(amount * 2.8).toFixed(2)}px)`, "important");

    const maxW = 960;
    const cw = Math.max(160, Math.round(Math.min(maxW, rect.width)));
    const ch = Math.max(90, Math.round(cw * rect.height / Math.max(1, rect.width)));
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
      state.lastDelayDraw = 0;
    }
    const interval = 74 - amount * 56;
    if (t - state.lastDelayDraw < interval) return;
    state.lastDelayDraw = t;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;
    try {
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${(0.07 + (1 - amount) * 0.20).toFixed(3)})`;
      ctx.fillRect(0, 0, cw, ch);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.12 + amount * 0.32;
      ctx.drawImage(state.video, 0, 0, cw, ch);
      ctx.restore();
      state.delayFailed = false;
    } catch (_) {
      state.delayFailed = true;
      clearDelayCanvas();
      if (amount > 0.15) setLayerOpacity("mvj-bars", Math.min(0.45, amount * 0.45));
    }
  }

  function tick() {
    const t = now();
    const dt = Math.min(0.1, (t - state.lastTick) / 1000);
    state.lastTick = t;
    updateMicAnalysis(t, dt);

    if ((!state.video || !document.contains(state.video)) && t - state.lastVideoScan > 1200) {
      state.lastVideoScan = t;
      const found = findBestVideo();
      if (found) {
        state.video = found;
        state.videoPrevCssText = null;
        state.mosaicFailed = false;
        restoreCuesForUrl();
        applyVideoVisuals();
        maybeAutoStageFromLibrary();
        updateAllRangeUi();
      }
    }

    if (state.video) {
      if (state.loop.enabled && Number.isFinite(state.loop.out) && state.loop.out > state.loop.in) {
        if (state.video.currentTime >= state.loop.out) {
          try { state.video.currentTime = state.loop.in; } catch (_) {}
        }
      }
      setPlaybackRateSafe(computePerformanceRate(t));
      applyVideoVisuals();
    }

    updateOverlay(t);
    updateMosaic(t);
    updateDelayTrail(t);
    state.tickId = requestAnimationFrame(tick);
  }

  function uiTick() {
    updateClock();
    updateMicStatus();
    updatePositionUi();
    updateRangeUi("speed");
    autoSyncCurrentQueue();
    updateButtonStates();
    state.uiId = setTimeout(uiTick, 250);
  }

  function toggleBinaryFilter(name, onValue = 1) {
    const current = state.filters[name] || 0;
    setFilter(name, current > 0.01 ? 0 : onValue);
    setStatus(`${rangeDefs[name]?.label || name} ${current > 0.01 ? "OFF" : "ON"}.`);
  }

  function handleLetterShortcut(key) {
    switch (key) {
      case "a": runAction("accelToggle"); break;       // Accel
      case "b": runAction("blackout"); break;          // Blackout
      case "c": runAction("clearFx"); break;           // Clear FX
      case "d": runAction("dataRain"); break;          // Data Rain
      case "e": runAction("emergency"); break;         // Emergency
      case "f": runAction("flash"); break;             // Flash
      case "g": runAction("glitchPunch"); break;       // Glitch
      case "h": runAction("hidePanel"); break;         // Hide panel
      case "i": toggleBinaryFilter("invert", 1); break; // Invert
      case "j": runAction("prevTrack"); break;         // Previous
      case "k": runAction("toggleDeckB"); break;       // Deck B on/off
      case "l": runAction("loopToggle"); break;        // Loop
      case "m": runAction("micAuto"); break;           // Mic Auto
      case "n": runAction("nextTrack"); break;         // Next
      case "o": runAction("stage"); break;             // Stage on/off
      case "p": runAction("togglePlay"); break;        // Play/Pause
      case "q": runAction("stutter"); break;           // Quake
      case "r": runAction("delayToggle"); break;       // Delay trail
      case "s": runAction("strobeToggle"); break;      // Strobe
      case "t": runAction("turboPunch"); break;        // Turbo
      case "u": runAction("muteDeckB"); break;         // Un/mute Deck B
      case "v": runAction("hidePanel"); break;         // Panel show/hide
      case "w": runAction("toggleLibraryWall"); break; // Queue Wall
      case "x": runAction("clearDeckB"); break;        // Clear Deck B
      case "y": runAction("speedReset"); break;        // 1x speed
      case "z": toggleBinaryFilter("zoom", 1.55); break; // Zoom punch/toggle
      default: return false;
    }
    return true;
  }

  function handleKeydown(e) {
    const target = e.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : "";
    const typing = tag === "input" || tag === "textarea" || tag === "select" || (target && target.isContentEditable);
    const insideMurphyPanel = !!(target && target.closest && target.closest("#mvj-panel"));
    const key = e.key.toLowerCase();

    // Letter-only backup keyboard: all 26 letters are mapped. It is disabled only while typing in inputs.
    if (!typing && key.length === 1 && key >= "a" && key <= "z" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      handleLetterShortcut(key);
      return;
    }

    // Rescue fallback for V/C if YouTube eats focus; do not steal input while typing inside Murphy panel.
    if (!insideMurphyPanel && !typing && key === "v" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      togglePanel();
      return;
    }
    if (!insideMurphyPanel && !typing && key === "c" && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      clearFx();
      return;
    }
    if (typing) return;

    if (e.altKey) {
      const n = Number(e.key);
      if (n >= 1 && n <= 4) {
        e.preventDefault();
        if (e.shiftKey) setCue(n - 1);
        else triggerCue(n - 1);
        return;
      }
      switch (key) {
        case "s": e.preventDefault(); setStage(); break;
        case "p": e.preventDefault(); togglePlay(); break;
        case "b": e.preventDefault(); toggleBlackout(); break;
        case "g": e.preventDefault(); triggerGlitchPunch(); break;
        case "l": e.preventDefault(); toggleLoop(); break;
        case "e": e.preventDefault(); toggleEmergency(); break;
        case "n": e.preventDefault(); switchTrack("next"); break;
        case "m": e.preventDefault(); switchTrack("prev"); break;
        default: break;
      }
    }
  }

  async function init() {
    createOverlay();
    createPanel();
    const saved = await storageGet();
    state.storage = saved || {};
    if (state.storage.midiMapVersion === MIDI_MAP_VERSION || state.storage.midiMapVersion === "v1.4-safe-cc-preset") {
      state.mappings = { ...(state.storage.mappings || {}) };
      state.midiMapVersion = state.storage.midiMapVersion;
    } else {
      state.mappings = {};
      state.midiMapVersion = "";
    }
    if (state.storage.lastFilters) {
      state.filters = { ...DEFAULT_FILTERS, ...state.storage.lastFilters };
      state.filters.speed = 1;
      state.filters.accelMax = state.filters.accelMax || 8;
      state.filters.strobe = 0;
      state.filters.glitch = 0;
      state.filters.mosaic = 0;
      state.filters.tear = 0;
      state.filters.delay = 0;
      state.filters.dataIntensity = state.filters.dataIntensity ?? 0.45;
      state.filters.invert = 0;
    }
    if (state.storage.lastDeck) {
      state.deck = { ...state.deck, ...state.storage.lastDeck, bOn: false, bOpacity: 0, crossfade: 0, aOpacity: 1, bMuted: state.storage.lastDeck?.bMuted ?? true, bInteractive: false };
      const input = $("#mvj-deck-b-url");
      if (input && state.deck.bUrl) input.value = state.deck.bUrl;
      const blend = $("#mvj-deck-blend");
      if (blend) blend.value = state.deck.blendMode || "multiply";
    }
    if (state.storage.audioSettings) {
      state.audio.gain = clamp(state.storage.audioSettings.gain ?? state.audio.gain, 0, 1);
      state.audio.intensity = clamp(state.storage.audioSettings.intensity ?? state.audio.intensity, 0, 1);
      state.audio.threshold = clamp(state.storage.audioSettings.threshold ?? state.audio.threshold, 0, 1);
    }
    if (state.storage.library) {
      const lib = state.storage.library || {};
      state.library = {
        ...state.library,
        ...lib,
        items: Array.isArray(lib.items) ? lib.items : [],
        index: Number.isFinite(lib.index) ? lib.index : -1,
        filter: lib.filter || "",
        transport: false,
        autoStage: lib.autoStage !== false,
        collecting: false
      };
    }
    renderLibrary();
    restoreCuesForUrl();
    attachVideo();
    maybeAutoStageFromLibrary();
    updateAllRangeUi();
    updateClock();
    updateNetworkState();
    window.addEventListener("keydown", handleKeydown, true);
    window.addEventListener("online", updateNetworkState, { passive: true });
    window.addEventListener("offline", updateNetworkState, { passive: true });
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && c.addEventListener) c.addEventListener("change", updateNetworkState);
    updateMidiLines();
    setStatus("Ready. v1.4 final performance map. Keyboard A–Z active; V=Panel, C=Clear. Click MIDI → Capture Korg Map for exact nanoKONTROL binding.");
    tick();
    uiTick();
  }

  init().catch((err) => {
    console.error(`[${APP_NAME}] init failed`, err);
  });
})();
