document.addEventListener('DOMContentLoaded', () => {
  const trackList = document.getElementById('track-list');
  const selectAllCb = document.getElementById('select-all-cb');
  const selectedCountEl = document.getElementById('selected-count');
  const totalCountEl = document.getElementById('total-count');
  const btnCountEl = document.getElementById('btn-count');
  const dlSelectedBtn = document.getElementById('dl-selected-btn');
  const stopDlBtn = document.getElementById('stop-dl-btn');
  const smartScanBtn = document.getElementById('smart-scan-btn');
  const scanStatus = document.getElementById('scan-status');
  const statusMsg = document.getElementById('status-msg');
  const searchInput = document.getElementById('search-input');
  const progressContainer = document.getElementById('progress-container');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const currentTrackName = document.getElementById('current-track-name');
  const manualInput = document.getElementById('manual-input');
  const addManualBtn = document.getElementById('add-manual-btn');
  const namingFormatSelect = document.getElementById('naming-format-select');
  const sampleRateSelect = document.getElementById('sample-rate-select');
  const bitDepthSelect = document.getElementById('bit-depth-select');
  const concurrencySelect = document.getElementById('concurrency-select');
  const customArtistInput = document.getElementById('custom-artist-input');
  const autoMasterCb = document.getElementById('auto-master-cb');
  const embedMetadataCb = document.getElementById('embed-metadata-cb');
  const exportLyricsCb = document.getElementById('export-lyrics-cb');
  const exportArtworkCb = document.getElementById('export-artwork-cb');
  const exportStemsCb = document.getElementById('export-stems-cb');
  const folderOrganizeCb = document.getElementById('folder-organize-cb');
  const bypassCoverUploadCb = document.getElementById('bypass-cover-upload-cb');
  const scrambleStrengthSelect = document.getElementById('scramble-strength-select');
  const exportCatalogBtn = document.getElementById('export-catalog-btn');
  const exportZipBtn = document.getElementById('export-zip-btn');
  const workspaceNameDisplay = document.getElementById('workspace-name-display');
  const sidepanelToggleBtn = document.getElementById('sidepanel-toggle-btn');
  const settingsToggleBtn = document.getElementById('settings-toggle-btn');
  const settingsPanel = document.getElementById('settings-panel');
  const autoSaveStatusPill = document.getElementById('auto-save-status-pill');
  const workspacesDetails = document.getElementById('workspaces-details');
  const wsScanAllBtn = document.getElementById('ws-scan-all-btn');
  const wsHubSummaryBadge = document.getElementById('ws-hub-summary-badge');
  const workspacesHubList = document.getElementById('workspaces-hub-list');
  let detectedWorkspaces = [];
  const tagPillsRow = document.getElementById('tag-pills-row');

  let autoSaveTimer = null;
  function triggerAutoSaveFlash() {
    if (!autoSaveStatusPill) return;
    autoSaveStatusPill.innerHTML = '<span style="width: 5px; height: 5px; background: #2ed573; border-radius: 50%; display: inline-block;"></span> 💾 Saved!';
    autoSaveStatusPill.style.background = 'rgba(46, 213, 115, 0.35)';
    autoSaveStatusPill.style.borderColor = '#2ed573';
    clearTimeout(autoSaveTimer);
    autoSaveTimer = setTimeout(() => {
      autoSaveStatusPill.innerHTML = '<span style="width: 5px; height: 5px; background: #2ed573; border-radius: 50%; display: inline-block;"></span> 💾 Auto-Save Active';
      autoSaveStatusPill.style.background = 'rgba(46, 213, 115, 0.15)';
      autoSaveStatusPill.style.borderColor = 'rgba(46, 213, 115, 0.3)';
    }, 1200);
  }

  function autoSave(key, value) {
    const obj = {};
    obj[key] = value;
    chrome.storage.local.set(obj, () => {
      triggerAutoSaveFlash();
    });
  }

  // 🛡️ Universal CORS Unblocker (Injects Origin/Referer & Access-Control-Allow-Origin: * via DeclarativeNetRequest)
  function ensureCorsRules() {
    if (!chrome.declarativeNetRequest || !chrome.declarativeNetRequest.updateDynamicRules) return;
    try {
      chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [1001, 1002, 1003, 1004],
        addRules: [
          {
            id: 1001,
            priority: 1,
            action: {
              type: "modifyHeaders",
              requestHeaders: [
                { header: "Origin", operation: "set", value: "https://suno.com" },
                { header: "Referer", operation: "set", value: "https://suno.com/" }
              ],
              responseHeaders: [
                { header: "Access-Control-Allow-Origin", operation: "set", value: "*" },
                { header: "Access-Control-Allow-Methods", operation: "set", value: "GET, HEAD, OPTIONS, POST, PUT" },
                { header: "Access-Control-Allow-Headers", operation: "set", value: "*" }
              ]
            },
            condition: {
              urlFilter: "*://*.suno.ai/*",
              resourceTypes: ["xmlhttprequest", "other", "media"]
            }
          },
          {
            id: 1002,
            priority: 1,
            action: {
              type: "modifyHeaders",
              requestHeaders: [
                { header: "Origin", operation: "set", value: "https://suno.com" },
                { header: "Referer", operation: "set", value: "https://suno.com/" }
              ],
              responseHeaders: [
                { header: "Access-Control-Allow-Origin", operation: "set", value: "*" },
                { header: "Access-Control-Allow-Methods", operation: "set", value: "GET, HEAD, OPTIONS, POST, PUT" },
                { header: "Access-Control-Allow-Headers", operation: "set", value: "*" }
              ]
            },
            condition: {
              urlFilter: "*://*.suno.com/*",
              resourceTypes: ["xmlhttprequest", "other", "media"]
            }
          }
        ]
      }, () => {
        if (chrome.runtime.lastError) {
          console.log('[CORS Rules Info]', chrome.runtime.lastError.message);
        }
      });
    } catch(e) {}
  }

  ensureCorsRules();

  // 🚀 1-Click Music Distribution (DistroKid) Elements
  const distroDrawer = document.getElementById('distro-drawer');
  const distroArtistName = document.getElementById('distro-artist-name');
  const distroScanArtistBtn = document.getElementById('distro-scan-artist-btn');
  const distroAlbumTitle = document.getElementById('distro-album-title');
  const distroPrimaryGenre = document.getElementById('distro-primary-genre');
  const distroSongwriterName = document.getElementById('distro-songwriter-name');
  const distroExplicitSelect = document.getElementById('distro-explicit-select');
  const distroTargetPlatform = document.getElementById('distro-target-platform');
  const distroNameTemplate = document.getElementById('distro-name-template');
  const distroStripVersionCb = document.getElementById('distro-strip-version-cb');
  const distroTitleCaseCb = document.getElementById('distro-title-case-cb');
  const distroNamesPreviewList = document.getElementById('distro-names-preview-list');
  const distroNamesCount = document.getElementById('distro-names-count');
  const distroRefreshNamesBtn = document.getElementById('distro-refresh-names-btn');
  const distroBulkNamesTextarea = document.getElementById('distro-bulk-names-textarea');
  const distroPickCount = document.getElementById('distro-pick-count');
  const distroSongsChecklist = document.getElementById('distro-songs-checklist');
  const distroPickAllBtn = document.getElementById('distro-pick-all-btn');
  const distroPickFavBtn = document.getElementById('distro-pick-fav-btn');
  const distroPick5Btn = document.getElementById('distro-pick-5-btn');
  const distroPick10Btn = document.getElementById('distro-pick-10-btn');
  const distroClearBtn = document.getElementById('distro-clear-btn');
  const distroSkipDuplicatesCb = document.getElementById('distro-skip-duplicates-cb');
  const distroResetHistoryBtn = document.getElementById('distro-reset-history-btn');
  const distroLaunchBtn = document.getElementById('distro-launch-btn');
  const distroLaunchCount = document.getElementById('distro-launch-count');
  const distroExportPkgBtn = document.getElementById('distro-export-pkg-btn');
  const distroStatusBox = document.getElementById('distro-status-box');
  const distroStatusText = document.getElementById('distro-status-text');
  let localFolderFiles = { wavs: [], arts: [] };
  let activeDistroSelectedUuids = new Set();
  let customDistroTitlesMap = new Map(); // uuid -> custom title
  let uploadedDistroSongsMap = new Map(); // uuid or cleanTitle -> { title, artist, album, date }

  // Filter tab buttons
  const tabAll = document.getElementById('tab-all');
  const tabNew = document.getElementById('tab-new');
  const tabFavorites = document.getElementById('tab-favorites');
  const tabDownloaded = document.getElementById('tab-downloaded');
  const countTabAll = document.getElementById('count-tab-all');
  const countTabNew = document.getElementById('count-tab-new');
  const countTabFavorites = document.getElementById('count-tab-favorites');
  const countTabDownloaded = document.getElementById('count-tab-downloaded');

  // ⚠️ Redownload Alert Modal Elements
  const redownloadModal = document.getElementById('redownload-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalMsg = document.getElementById('modal-msg');
  const modalStats = document.getElementById('modal-stats');
  const modalStatNew = document.getElementById('modal-stat-new');
  const modalStatSaved = document.getElementById('modal-stat-saved');
  const modalOnlyNewBtn = document.getElementById('modal-only-new-btn');
  const modalNewCountBtn = document.getElementById('modal-new-count-btn');
  const modalConfirmAllBtn = document.getElementById('modal-confirm-all-btn');
  const modalAllCountBtn = document.getElementById('modal-all-count-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');

  // Mini-Player elements
  const miniPlayer = document.getElementById('mini-player');
  const previewAudio = document.getElementById('preview-audio');
  const miniPlayPauseBtn = document.getElementById('mini-play-pause-btn');
  const miniPrevBtn = document.getElementById('mini-prev-btn');
  const miniNextBtn = document.getElementById('mini-next-btn');
  const miniVolume = document.getElementById('mini-volume');
  const miniAutoplayBtn = document.getElementById('mini-autoplay-btn');
  const miniVisualizer = document.getElementById('mini-visualizer');
  const miniPlayerTitle = document.getElementById('mini-player-title');
  const miniProgressFill = document.getElementById('mini-progress-fill');
  const miniPlayerClose = document.getElementById('mini-player-close');
  let isAutoplayNext = true;
  let visualizerAnimId = null;

  // 🎛️ 5-Band Studio Mastering Rack Elements & State
  const masteringToggleBtn = document.getElementById('mastering-toggle-btn');
  const masteringRack = document.getElementById('mastering-rack');
  const masteringRackClose = document.getElementById('mastering-rack-close');
  const eqBypassBtn = document.getElementById('eq-bypass-btn');
  const masteringPresetSelect = document.getElementById('mastering-preset-select');
  const eqResetBtn = document.getElementById('eq-reset-btn');
  const burnEqWavCb = document.getElementById('burn-eq-wav-cb');
  const bpmFilterSelect = document.getElementById('bpm-filter-select');
  const keyFilterSelect = document.getElementById('key-filter-select');

  const eqSliders = {
    60: document.getElementById('slider-band-60'),
    250: document.getElementById('slider-band-250'),
    1000: document.getElementById('slider-band-1000'),
    4000: document.getElementById('slider-band-4000'),
    12000: document.getElementById('slider-band-12000')
  };

  const eqValLabels = {
    60: document.getElementById('val-band-60'),
    250: document.getElementById('val-band-250'),
    1000: document.getElementById('val-band-1000'),
    4000: document.getElementById('val-band-4000'),
    12000: document.getElementById('val-band-12000')
  };

  const MASTERING_PRESETS = {
    flat: { 60: 0, 250: 0, 1000: 0, 4000: 0, 12000: 0 },
    warm_tape: { 60: 3.0, 250: -1.5, 1000: 1.0, 4000: 2.0, 12000: 2.5 },
    club_punch: { 60: 6.0, 250: -2.0, 1000: 0.0, 4000: 1.5, 12000: 4.0 },
    vocal_air: { 60: -1.0, 250: -3.0, 1000: 2.0, 4000: 4.5, 12000: 3.5 },
    radio_master: { 60: 2.5, 250: -2.0, 1000: 1.0, 4000: 3.0, 12000: 4.0 },
    lofi_chill: { 60: 2.0, 250: 1.0, 1000: 1.5, 4000: -2.0, 12000: -4.0 }
  };

  let currentEqGains = { 60: 3.0, 250: -1.5, 1000: 1.0, 4000: 2.0, 12000: 2.5 };
  let isEqActive = true;
  let previewAudioCtx = null;
  let previewMediaSrc = null;
  let previewEqFilters = {};

  // Synchronized A/B Take Comparison Player Elements
  const abPlayer = document.getElementById('ab-player');
  const abAudioA = document.getElementById('ab-audio-a');
  const abAudioB = document.getElementById('ab-audio-b');
  const abBtnA = document.getElementById('ab-btn-a');
  const abBtnB = document.getElementById('ab-btn-b');
  const abTrackATitle = document.getElementById('ab-track-a-title');
  const abTrackBTitle = document.getElementById('ab-track-b-title');
  const abPlayPauseBtn = document.getElementById('ab-play-pause-btn');
  const abProgressFill = document.getElementById('ab-progress-fill');
  const abTimeDisplay = document.getElementById('ab-time-display');
  const abVolume = document.getElementById('ab-volume');
  const abPlayerClose = document.getElementById('ab-player-close');
  let currentAbTake = 'A'; // 'A' or 'B'
  let abTrackA = null;
  let abTrackB = null;

  // 🖥️ Studio Live Output Console Elements
  const studioConsoleCard = document.getElementById('studio-console-card');
  const studioOutputLog = document.getElementById('studio-output-log');
  const studioLogCounter = document.getElementById('studio-log-counter');
  const studioConsoleCopyBtn = document.getElementById('studio-console-copy-btn');
  const studioConsoleClearBtn = document.getElementById('studio-console-clear-btn');
  const studioConsoleToggleBtn = document.getElementById('studio-console-toggle-btn');
  const studioConsoleBody = document.getElementById('studio-console-body');
  let studioEventCount = 0;

  function logStudio(msg, type = 'info') {
    if (!studioOutputLog) return;
    const now = new Date();
    const ts = [
      String(now.getHours()).padStart(2, '0'),
      String(now.getMinutes()).padStart(2, '0'),
      String(now.getSeconds()).padStart(2, '0')
    ].join(':');

    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    entry.textContent = `[${ts}] ${msg}`;
    studioOutputLog.appendChild(entry);

    if (studioOutputLog.children.length > 400) {
      studioOutputLog.removeChild(studioOutputLog.firstChild);
    }

    if (studioConsoleBody && !studioConsoleBody.classList.contains('collapsed')) {
      studioConsoleBody.scrollTop = studioConsoleBody.scrollHeight;
    }

    studioEventCount++;
    if (studioLogCounter) {
      studioLogCounter.textContent = `${studioEventCount} events`;
    }
  }

  if (studioConsoleToggleBtn && studioConsoleBody) {
    studioConsoleToggleBtn.addEventListener('click', () => {
      const isCollapsed = studioConsoleBody.classList.toggle('collapsed');
      studioConsoleToggleBtn.textContent = isCollapsed ? '▼' : '▲';
    });
  }

  if (studioConsoleClearBtn && studioOutputLog) {
    studioConsoleClearBtn.addEventListener('click', () => {
      studioOutputLog.innerHTML = '<div class="log-entry log-system">[00:00:00] 🧹 Log cleared.</div>';
      studioEventCount = 0;
      if (studioLogCounter) studioLogCounter.textContent = '0 events';
    });
  }

  if (studioConsoleCopyBtn && studioOutputLog) {
    studioConsoleCopyBtn.addEventListener('click', () => {
      const text = Array.from(studioOutputLog.querySelectorAll('.log-entry')).map(e => e.textContent).join('\n');
      navigator.clipboard.writeText(text).then(() => {
        const orig = studioConsoleCopyBtn.textContent;
        studioConsoleCopyBtn.textContent = '✅ Copied!';
        setTimeout(() => { studioConsoleCopyBtn.textContent = orig; }, 1500);
      }).catch(() => {});
    });
  }

  let detectedTracks = []; // Array of { uuid, title, targetUrl, lyrics, prompt, bpm, key, selected: true, isDownloaded: false }
  let downloadedUuidSet = new Set();
  let favoriteUuidSet = new Set();
  let currentWorkspaceName = 'Suno_Workspace';
  let currentPlayingUuid = null;
  let currentFilter = 'all'; // Default to show all scanned tracks
  let searchTerm = '';
  let downloadCancelled = false;

  // 🧹 Clear old temporary session data on startup
  try {
    chrome.storage.local.remove(['suno_detected_tracks']);
  } catch(e) {}

  function setStatus(text, type = 'info') {
    if (statusMsg) {
      statusMsg.textContent = text;
      statusMsg.className = `status-msg ${type}`;
    }
    logStudio(text, type);
  }

  // 🎤 Synchronized .LRC Karaoke Lyric Generator (Standardized for Spotify / Apple Music / Musixmatch)
  function generateLrcLyrics(track, artist = 'LO', album = '') {
    const rawText = (track.prompt || '').trim();
    if (!rawText) return '';

    const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) return '';

    const dur = parseFloat(track.duration) || 180;
    const cleanT = sanitizeMetadata(track.title, 'Track');
    const cleanArt = artist || 'LO';
    const cleanAlb = album || currentWorkspaceName || 'Studio Album';

    const header = [
      `[ti:${cleanT}]`,
      `[ar:${cleanArt}]`,
      `[al:${cleanAlb}]`,
      `[au:Seth Jonny]`,
      `[by:Suno AI Studio Pro]`,
      `[length:${Math.floor(dur / 60)}:${String(Math.floor(dur % 60)).padStart(2, '0')}]`,
      `[00:00.00] (Intro)`
    ];

    const usableDur = Math.max(12, dur - 10);
    const lineStep = usableDur / Math.max(1, lines.length);

    const body = lines.map((line, idx) => {
      const sec = 3 + (idx * lineStep);
      const mm = String(Math.floor(sec / 60)).padStart(2, '0');
      const ss = String(Math.floor(sec % 60)).padStart(2, '0');
      const xx = String(Math.floor((sec % 1) * 100)).padStart(2, '0');
      return `[${mm}:${ss}.${xx}] ${line}`;
    });

    const outroSec = Math.max(dur - 4, 10);
    const oMm = String(Math.floor(outroSec / 60)).padStart(2, '0');
    const oSs = String(Math.floor(outroSec % 60)).padStart(2, '0');
    body.push(`[${oMm}:${oSs}.00] (Outro - End)`);

    return [...header, ...body].join('\r\n');
  }

  // Universal Target Tab Finder: Accurately finds Suno tab whether in popup, sidepanel, or detached floating window
  async function getTargetSunoTab() {
    try {
      // 1. Check active tab in current window (Standard toolbar popup)
      const [currentTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (currentTab && currentTab.url && (currentTab.url.includes('suno.com') || currentTab.url.includes('suno.ai'))) {
        return currentTab;
      }

      // 2. Check active tabs across ALL browser windows (e.g. main browser window when pinned window is focused)
      const activeTabs = await chrome.tabs.query({ active: true });
      for (const t of activeTabs) {
        if (t.url && (t.url.includes('suno.com') || t.url.includes('suno.ai'))) {
          return t;
        }
      }

      // 3. Query all Suno tabs across all windows
      const sunoTabs = await chrome.tabs.query({ url: ['*://*.suno.com/*', '*://*.suno.ai/*'] });
      if (sunoTabs && sunoTabs.length > 0) {
        const activeSuno = sunoTabs.find(t => t.active);
        return activeSuno || sunoTabs[0];
      }

      return currentTab || null;
    } catch (e) {
      console.warn('[getTargetSunoTab error]', e);
      return null;
    }
  }

  // Persistent Floating Window / Side Panel Handler (Won't close or reload on tab clicks!)
  if (sidepanelToggleBtn) {
    sidepanelToggleBtn.addEventListener('click', async () => {
      try {
        const tab = await getTargetSunoTab();
        if (chrome.sidePanel && chrome.sidePanel.open && tab && tab.id) {
          await chrome.sidePanel.open({ tabId: tab.id });
          window.close();
          return;
        }
      } catch (e) {}

      // Fallback: Open in dedicated standalone floating pop-out window
      if (chrome.windows && chrome.windows.create) {
        chrome.windows.create({
          url: chrome.runtime.getURL('popup.html'),
          type: 'popup',
          width: 440,
          height: 750,
          focused: true
        });
        window.close();
      }
    });
  }

  // Toggle Settings Drawer
  if (settingsToggleBtn && settingsPanel) {
    settingsToggleBtn.addEventListener('click', () => {
      const isHidden = settingsPanel.style.display === 'none';
      settingsPanel.style.display = isHidden ? 'flex' : 'none';
      settingsToggleBtn.style.background = isHidden ? 'rgba(224, 169, 109, 0.35)' : 'rgba(224, 169, 109, 0.12)';
    });
  }

  function updateWorkspaceStats(wsName, total, saved, wsId = '') {
    if (!wsName || wsName === 'Suno_Workspace') return;
    chrome.storage.local.get(['suno_workspaces_stats'], (res) => {
      const stats = (res && res.suno_workspaces_stats) || {};
      const cleanName = wsName.trim();
      const existing = stats[cleanName] || {};
      const finalTotal = Math.max(total || 0, existing.totalSongs || 0);
      const finalSaved = saved !== undefined ? Math.max(saved, existing.savedCount || 0) : (existing.savedCount || 0);
      stats[cleanName] = {
        id: wsId || existing.id || '',
        name: cleanName,
        totalSongs: finalTotal,
        savedCount: finalSaved,
        isDone: finalTotal > 0 && finalSaved >= finalTotal,
        lastUpdated: Date.now()
      };
      chrome.storage.local.set({ suno_workspaces_stats: stats }, () => {
        loadWorkspacesFromStorage();
      });
    });
  }

  function loadWorkspacesFromStorage() {
    chrome.storage.local.get(['suno_workspaces_stats', 'suno_downloaded_ids'], (res) => {
      const stats = (res && res.suno_workspaces_stats) || {};
      if (res && Array.isArray(res.suno_downloaded_ids)) {
        downloadedUuidSet = new Set(res.suno_downloaded_ids);
      }
      const list = [];
      for (const key of Object.keys(stats)) {
        const item = stats[key];
        if (item && item.name && item.name !== 'Suno_Workspace') {
          let totalSongs = item.totalSongs || 0;
          let savedCount = item.savedCount || 0;
          if (currentWorkspaceName && item.name.toLowerCase() === currentWorkspaceName.toLowerCase() && detectedTracks.length > 0) {
            const liveSaved = detectedTracks.filter(t => t.isDownloaded || (t.uuid && downloadedUuidSet.has(t.uuid))).length;
            if (liveSaved > savedCount) savedCount = liveSaved;
            totalSongs = Math.max(totalSongs, detectedTracks.length);
          }
          const isDone = totalSongs > 0 && savedCount >= totalSongs;
          const pendingCount = Math.max(0, totalSongs - savedCount);
          const percent = totalSongs > 0 ? Math.min(100, Math.round((savedCount / totalSongs) * 100)) : 0;
          list.push({
            id: item.id || '',
            name: item.name,
            totalSongs,
            savedCount,
            pendingCount,
            percent,
            isDone
          });
        }
      }
      list.sort((a, b) => {
        if (a.isDone !== b.isDone) return a.isDone ? 1 : -1;
        return a.name.localeCompare(b.name);
      });
      detectedWorkspaces = list;
      renderWorkspacesHub();
    });
  }

  function saveTrackCache() {
    if (detectedTracks && detectedTracks.length > 0) {
      chrome.storage.local.set({
        suno_cached_tracks: detectedTracks,
        suno_cached_ws_name: currentWorkspaceName
      });
      const saved = detectedTracks.filter(t => t.isDownloaded || (t.uuid && downloadedUuidSet.has(t.uuid))).length;
      updateWorkspaceStats(currentWorkspaceName, detectedTracks.length, saved);
    }
  }

  // Load settings and cached tracks instantly from Chrome Storage
  function loadSettings() {
    return new Promise((resolve) => {
      chrome.storage.local.get([
        'suno_downloaded_ids', 
        'suno_favorite_ids',
        'suno_cached_tracks',
        'suno_cached_ws_name',
        'suno_bypass_cover_upload', 
        'suno_scramble_strength',
        'suno_concurrency', 
        'suno_export_artwork',
        'suno_export_stems',
        'suno_export_lyrics',
        'suno_folder_organize',
        'suno_auto_master',
        'suno_embed_metadata',
        'suno_custom_artist',
        'suno_bit_depth',
        'suno_sample_rate',
        'suno_naming_format',
        'suno_burn_eq_wav',
        'suno_mastering_preset',
        'suno_eq_gains',
        'suno_distro_artist',
        'suno_distro_album',
        'suno_distro_genre',
        'suno_distro_songwriter',
        'suno_distro_explicit',
        'suno_distro_num_songs'
      ], (result) => {
        if (result && Array.isArray(result.suno_downloaded_ids)) {
          downloadedUuidSet = new Set(result.suno_downloaded_ids);
        }
        if (result && Array.isArray(result.suno_favorite_ids)) {
          favoriteUuidSet = new Set(result.suno_favorite_ids);
        }
        if (result && result.hasOwnProperty('suno_bit_depth')) {
          if (bitDepthSelect) bitDepthSelect.value = String(result.suno_bit_depth);
        } else {
          if (bitDepthSelect) bitDepthSelect.value = '24';
        }
        if (result && result.hasOwnProperty('suno_sample_rate')) {
          if (sampleRateSelect) sampleRateSelect.value = String(result.suno_sample_rate);
        } else {
          if (sampleRateSelect) sampleRateSelect.value = '48000';
        }
        if (result && result.hasOwnProperty('suno_naming_format')) {
          if (namingFormatSelect) namingFormatSelect.value = String(result.suno_naming_format);
        }
        if (result && result.hasOwnProperty('suno_custom_artist')) {
          if (customArtistInput) customArtistInput.value = result.suno_custom_artist;
        } else {
          if (customArtistInput) customArtistInput.value = 'LO';
        }

        // Instant Cache Restoration: Restore verified tracks without ghost clips
        if (result && Array.isArray(result.suno_cached_tracks) && result.suno_cached_tracks.length > 0) {
          detectedTracks = result.suno_cached_tracks
            .filter(t => t && t.uuid && !t.uuid.startsWith('a8fb7c8e') && !t.title?.includes('Suno_a8fb7c8e'))
            .map(t => {
              const isDownloaded = downloadedUuidSet.has(t.uuid);
              return { ...t, isDownloaded };
            });
          if (result.suno_cached_ws_name) {
            currentWorkspaceName = result.suno_cached_ws_name;
            if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${currentWorkspaceName}`;
          }
          renderTrackList();
          if (scanStatus) scanStatus.textContent = `⚡ Ready! ${detectedTracks.length} tracks loaded from workspace`;
          saveTrackCache();
        }
        if (result && result.hasOwnProperty('suno_bypass_cover_upload')) {
          if (bypassCoverUploadCb) bypassCoverUploadCb.checked = result.suno_bypass_cover_upload;
        } else {
          if (bypassCoverUploadCb) bypassCoverUploadCb.checked = true;
        }
        if (result && result.hasOwnProperty('suno_scramble_strength')) {
          if (scrambleStrengthSelect) scrambleStrengthSelect.value = result.suno_scramble_strength;
        }
        if (result && result.hasOwnProperty('suno_concurrency')) {
          if (concurrencySelect) concurrencySelect.value = String(result.suno_concurrency);
        }
        if (result && result.hasOwnProperty('suno_export_artwork')) {
          if (exportArtworkCb) exportArtworkCb.checked = result.suno_export_artwork;
        } else {
          if (exportArtworkCb) exportArtworkCb.checked = true;
        }
        if (result && result.hasOwnProperty('suno_export_stems')) {
          if (exportStemsCb) exportStemsCb.checked = result.suno_export_stems;
        }
        if (result && result.hasOwnProperty('suno_export_lyrics')) {
          if (exportLyricsCb) exportLyricsCb.checked = result.suno_export_lyrics;
        }
        if (result && result.hasOwnProperty('suno_folder_organize')) {
          if (folderOrganizeCb) folderOrganizeCb.checked = result.suno_folder_organize;
        }
        if (result && result.hasOwnProperty('suno_auto_master')) {
          if (autoMasterCb) autoMasterCb.checked = result.suno_auto_master;
        } else {
          if (autoMasterCb) autoMasterCb.checked = true;
        }
        if (result && result.hasOwnProperty('suno_embed_metadata')) {
          if (embedMetadataCb) embedMetadataCb.checked = result.suno_embed_metadata;
        } else {
          if (embedMetadataCb) embedMetadataCb.checked = true;
        }
        if (result && result.hasOwnProperty('suno_burn_eq_wav')) {
          if (burnEqWavCb) burnEqWavCb.checked = result.suno_burn_eq_wav;
        } else {
          if (burnEqWavCb) burnEqWavCb.checked = true;
        }
        if (result && result.hasOwnProperty('suno_mastering_preset')) {
          if (masteringPresetSelect) masteringPresetSelect.value = result.suno_mastering_preset;
          applyMasteringPreset(result.suno_mastering_preset);
        }
        if (result && result.suno_eq_gains && typeof result.suno_eq_gains === 'object') {
          currentEqGains = { ...currentEqGains, ...result.suno_eq_gains };
          for (const freq of [60, 250, 1000, 4000, 12000]) {
            const val = currentEqGains[freq] || 0;
            if (eqSliders[freq]) eqSliders[freq].value = String(val);
            if (eqValLabels[freq]) eqValLabels[freq].textContent = (val >= 0 ? `+${val.toFixed(1)}` : `${val.toFixed(1)}`) + 'dB';
          }
          updatePreviewDspGains();
        }
        // DistroKid Fields
        if (result && result.hasOwnProperty('suno_distro_artist')) {
          if (distroArtistName) distroArtistName.value = result.suno_distro_artist;
        }
        if (result && result.hasOwnProperty('suno_distro_album')) {
          if (distroAlbumTitle) distroAlbumTitle.value = result.suno_distro_album;
        }
        if (result && result.hasOwnProperty('suno_distro_genre')) {
          if (distroPrimaryGenre) distroPrimaryGenre.value = result.suno_distro_genre;
        }
        if (result && result.hasOwnProperty('suno_distro_songwriter')) {
          if (distroSongwriterName) distroSongwriterName.value = result.suno_distro_songwriter;
        }
        if (result && result.hasOwnProperty('suno_distro_explicit')) {
          if (distroExplicitSelect) distroExplicitSelect.value = result.suno_distro_explicit;
        }
        if (result && result.hasOwnProperty('suno_distro_template')) {
          if (distroNameTemplate) distroNameTemplate.value = result.suno_distro_template;
        }
        if (result && result.hasOwnProperty('suno_distro_strip_version')) {
          if (distroStripVersionCb) distroStripVersionCb.checked = result.suno_distro_strip_version;
        }
        if (result && result.hasOwnProperty('suno_distro_title_case')) {
          if (distroTitleCaseCb) distroTitleCaseCb.checked = result.suno_distro_title_case;
        }
        loadWorkspacesFromStorage();
        resolve();
      });
    });
  }

  function markUuidAsDownloaded(uuid) {
    if (!uuid) return;
    downloadedUuidSet.add(uuid);
    chrome.storage.local.set({ suno_downloaded_ids: Array.from(downloadedUuidSet) }, () => {
      if (detectedTracks && detectedTracks.length > 0 && currentWorkspaceName) {
        const saved = detectedTracks.filter(t => t.isDownloaded || (t.uuid && downloadedUuidSet.has(t.uuid))).length;
        updateWorkspaceStats(currentWorkspaceName, detectedTracks.length, saved);
      }
    });
  }

  // Universal Sanitizer to purge all "Suno", "AI", and "unknown" tags from files & metadata
  function sanitizeMetadata(str, fallback = '') {
    if (!str) return fallback;
    let s = String(str)
      .replace(/\b(suno ai|suno\.ai|suno_ai|suno|ai|artificial intelligence|unknown|untitled)\b/gi, '')
      .replace(/[\x00-\x1F\x7F]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return s || fallback;
  }

  // Safe Filename Formatter with Continuous Workspace Track Numbering & Zero-AI Scrubbing
  function getFormattedFilename(title, uuid, index, extension = 'wav') {
    let cleanTitle = (title || '')
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    cleanTitle = sanitizeMetadata(cleanTitle, '');

    // Find the track's true global workspace position (1 to 704)
    let globalIndex = -1;
    if (uuid && detectedTracks && detectedTracks.length > 0) {
      globalIndex = detectedTracks.findIndex(t => t.uuid === uuid);
    }
    const trackNumber = globalIndex !== -1 ? (globalIndex + 1) : (typeof index === 'number' ? index + 1 : 1);

    if (!cleanTitle) {
      cleanTitle = uuid ? `Track_${uuid.substring(0, 8)}` : `Master_Track_${trackNumber}`;
    }

    const isBypass = bypassCoverUploadCb && bypassCoverUploadCb.checked;
    if (isBypass && extension === 'wav') {
      cleanTitle += '_bypassed';
    }

    const shortId = uuid ? uuid.substring(0, 8) : `tr${trackNumber}`;
    const numDigits = (detectedTracks && detectedTracks.length >= 100) ? 3 : 2;
    const numPrefix = String(trackNumber).padStart(numDigits, '0');
    const format = namingFormatSelect ? namingFormatSelect.value : 'title';

    let baseName = `${cleanTitle}.${extension}`;
    switch (format) {
      case 'num_title':
        baseName = `${numPrefix} - ${cleanTitle}.${extension}`;
        break;
      case 'title_suno':
        baseName = `${cleanTitle} (Master).${extension}`;
        break;
      case 'title_uuid':
        baseName = `${cleanTitle} [${shortId}].${extension}`;
        break;
      case 'title':
      default:
        baseName = `${cleanTitle}.${extension}`;
        break;
    }

    if (folderOrganizeCb && folderOrganizeCb.checked && currentWorkspaceName) {
      const cleanFolder = sanitizeMetadata(currentWorkspaceName.replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim(), 'Studio_Workspace');
      return `Suno_Studio/${cleanFolder}/${baseName}`;
    }

    return baseName;
  }

  function updateCounts() {
    const visibleTracks = getFilteredTracks();
    const selected = visibleTracks.filter(t => t.selected).length;
    const total = visibleTracks.length;

    const totalAll = detectedTracks.length;
    const totalDownloaded = detectedTracks.filter(t => t.isDownloaded).length;
    const totalNew = totalAll - totalDownloaded;
    const totalFavorites = detectedTracks.filter(t => favoriteUuidSet.has(t.uuid)).length;

    if (countTabAll) countTabAll.textContent = totalAll;
    if (countTabNew) countTabNew.textContent = totalNew;
    if (countTabFavorites) countTabFavorites.textContent = totalFavorites;
    if (countTabDownloaded) countTabDownloaded.textContent = totalDownloaded;

    if (selectedCountEl) selectedCountEl.textContent = selected;
    if (totalCountEl) totalCountEl.textContent = total;
    if (btnCountEl) btnCountEl.textContent = selected;

    if (selectAllCb) {
      selectAllCb.checked = total > 0 && selected === total;
      selectAllCb.indeterminate = selected > 0 && selected < total;
    }

    const selectedList = visibleTracks.filter(t => t.selected);
    const allSelectedDownloaded = selected > 0 && selectedList.every(t => t.isDownloaded || downloadedUuidSet.has(t.uuid));

    if (dlSelectedBtn) {
      dlSelectedBtn.disabled = selected === 0;
      if (allSelectedDownloaded) {
        dlSelectedBtn.innerHTML = `⚡ Re-Download <span id="btn-count">${selected}</span> Saved Track(s) (WAV)`;
      } else {
        dlSelectedBtn.innerHTML = `⚡ 1-Click Download <span id="btn-count">${selected}</span> Selected Track(s) (WAV)`;
      }
    }
  }

  function getFilteredTracks() {
    let list = detectedTracks;

    if (currentFilter === 'new') {
      list = list.filter(t => !t.isDownloaded);
    } else if (currentFilter === 'favorites') {
      list = list.filter(t => favoriteUuidSet.has(t.uuid));
    } else if (currentFilter === 'downloaded') {
      list = list.filter(t => t.isDownloaded);
    }

    if (searchTerm) {
      const query = searchTerm.toLowerCase();
      list = list.filter(t => 
        (t.title && t.title.toLowerCase().includes(query)) || 
        (t.uuid && t.uuid.toLowerCase().includes(query)) ||
        (t.tags && t.tags.toLowerCase().includes(query)) ||
        (t.key && t.key.toLowerCase().includes(query))
      );
    }

    // BPM Smart Filter
    if (bpmFilterSelect && bpmFilterSelect.value !== 'all') {
      const val = bpmFilterSelect.value;
      list = list.filter(t => {
        if (!t.bpm) return false;
        if (val === 'slow') return t.bpm < 100;
        if (val === 'mid') return t.bpm >= 100 && t.bpm <= 125;
        if (val === 'dance') return t.bpm >= 126 && t.bpm <= 135;
        if (val === 'fast') return t.bpm >= 136;
        return true;
      });
    }

    // Musical Key Smart Filter
    if (keyFilterSelect && keyFilterSelect.value !== 'all') {
      const val = keyFilterSelect.value;
      list = list.filter(t => {
        if (!t.key) return false;
        if (val === 'maj') return t.key.includes('Maj');
        if (val === 'min') return t.key.includes('Min');
        return t.key.startsWith(val);
      });
    }

    return list;
  }

  function renderTrackList() {
    if (!trackList) return;
    trackList.innerHTML = '';
    const visibleTracks = getFilteredTracks();

    if (visibleTracks.length === 0) {
      let emptyMsg = 'No Suno tracks found. Open your workspace and click ⚡ Rescan All!';
      if (detectedTracks.length > 0) {
        if (currentFilter === 'new') {
          emptyMsg = '🎉 All tracks in this workspace are already saved! Switch to "All" if you wish to re-download.';
        } else if (currentFilter === 'favorites') {
          emptyMsg = '⭐ No favorite tracks yet. Click the ☆ star on any track to add it to Favorites!';
        } else if (currentFilter === 'downloaded') {
          emptyMsg = '📁 No saved tracks yet. Download some tracks to see them here.';
        } else if (searchTerm) {
          emptyMsg = `🔍 No tracks matching "${searchTerm}".`;
        } else if (bpmFilterSelect && bpmFilterSelect.value !== 'all') {
          emptyMsg = '🎵 No tracks matching the selected Tempo filter.';
        } else if (keyFilterSelect && keyFilterSelect.value !== 'all') {
          emptyMsg = '🎵 No tracks matching the selected Musical Key filter.';
        }
      }
      trackList.innerHTML = `<div class="empty-state" style="padding: 24px 16px; text-align: center; color: #a4b0be; font-size: 11.5px; line-height: 1.5;">${emptyMsg}</div>`;
      updateCounts();
      return;
    }

    visibleTracks.forEach((track, index) => {
      const isPlaying = currentPlayingUuid === track.uuid;
      const item = document.createElement('div');
      item.className = `track-item ${track.selected ? 'checked' : ''} ${isPlaying ? 'playing' : ''} ${track.isDownloaded ? 'is-downloaded' : ''}`;

      const hasAudio = (track.audioUrl && track.audioUrl.length > 5) || (track.targetUrl && track.targetUrl.length > 5) || (track.uuid && track.uuid.length > 10);
      const isReady = hasAudio && (!track.status || track.status === 'complete' || track.status === 'streaming');
      let statusBadgeHtml = '';
      if (track.isDownloaded) {
        statusBadgeHtml = '<span class="status-badge saved" style="background: rgba(46, 213, 115, 0.2); color: #2ed573; border: 1px solid rgba(46, 213, 115, 0.4);">✅ Saved</span>';
      } else if (isReady) {
        statusBadgeHtml = '<span class="status-badge new" style="background: rgba(255, 159, 67, 0.2); color: #ff9f43; border: 1px solid rgba(255, 159, 67, 0.4);">⚡ Ready</span>';
      } else {
        statusBadgeHtml = '<span class="status-badge generating" style="background: rgba(112, 161, 255, 0.2); color: #70a1ff; border: 1px solid rgba(112, 161, 255, 0.4);">⏳ Generating</span>';
      }

      item.innerHTML = `
        <input type="checkbox" class="track-cb" data-index="${index}" ${track.selected ? 'checked' : ''}>
        <div class="track-info">
          <div class="track-title-row">
            <span class="track-title" title="${track.title || 'Suno Track'}">${track.title || 'Suno Track'}</span>
            ${statusBadgeHtml}
          </div>
          <div class="track-meta">
            <span>${track.uuid ? track.uuid.substring(0, 18) + '...' : 'Direct Stream'}</span>
          </div>
        </div>
        <div class="track-actions">
          <button class="action-icon-btn fav-btn ${favoriteUuidSet.has(track.uuid) ? 'active' : ''}" title="${favoriteUuidSet.has(track.uuid) ? 'Remove Favorite' : 'Mark as ⭐ 5-Star Favorite Take'}" data-index="${index}">${favoriteUuidSet.has(track.uuid) ? '⭐' : '☆'}</button>
          <button class="action-icon-btn ab-compare-btn" title="A/B Compare with Sister Take" data-index="${index}">⚡</button>
          <button class="action-icon-btn preview-btn" title="Play Preview" data-index="${index}">${isPlaying ? '⏸️' : '▶️'}</button>
          <button class="action-icon-btn single-dl-btn" title="${track.isDownloaded ? 'Already Saved in Library - Click to Re-Download' : 'Quick Download WAV'}" data-index="${index}">${track.isDownloaded ? '✅' : '📥'}</button>
          <button class="action-icon-btn delete-track-btn" title="Remove track from list" data-index="${index}">🗑️</button>
        </div>
      `;

      item.addEventListener('click', (e) => {
        if (e.target.closest('.track-actions')) return;
        const cb = item.querySelector('.track-cb');
        if (e.target !== cb) {
          cb.checked = !cb.checked;
        }
        track.selected = cb.checked;
        item.classList.toggle('checked', track.selected);
        updateCounts();
      });

      const favBtn = item.querySelector('.fav-btn');
      if (favBtn) {
        favBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (favoriteUuidSet.has(track.uuid)) {
            favoriteUuidSet.delete(track.uuid);
            setStatus(`☆ Removed "${track.title || 'Track'}" from Favorites`, 'info');
          } else {
            favoriteUuidSet.add(track.uuid);
            setStatus(`⭐ Added "${track.title || 'Track'}" to Favorites!`, 'success');
          }
          chrome.storage.local.set({ suno_favorite_ids: Array.from(favoriteUuidSet) });
          renderTrackList();
        });
      }

      const abBtn = item.querySelector('.ab-compare-btn');
      if (abBtn) {
        abBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          openAbComparison(track);
        });
      }

      const prevBtn = item.querySelector('.preview-btn');
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlayTrack(track);
      });

      const quickBtn = item.querySelector('.single-dl-btn');
      quickBtn.addEventListener('click', async (e) => {
        e.stopPropagation();
        await downloadSingleTrack(track, index);
      });

      const delBtn = item.querySelector('.delete-track-btn');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          detectedTracks = detectedTracks.filter(t => t.uuid !== track.uuid);
          saveTrackCache();
          renderTrackList();
          setStatus(`🗑️ Removed "${track.title || 'Track'}" from list`, 'info');
        });
      }

      trackList.appendChild(item);
    });

    updateCounts();
    renderDistroSongPicker();
  }

  // Filter Tabs Event Listeners
  const filterTabs = [
    { btn: tabAll, filter: 'all' },
    { btn: tabNew, filter: 'new' },
    { btn: tabFavorites, filter: 'favorites' },
    { btn: tabDownloaded, filter: 'downloaded' }
  ];

  filterTabs.forEach(({ btn, filter }) => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      filterTabs.forEach(t => t.btn && t.btn.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = filter;

      const visible = getFilteredTracks();
      if (currentFilter === 'new') {
        visible.forEach(t => (t.selected = true));
      } else if (currentFilter === 'all') {
        visible.forEach(t => (t.selected = !t.isDownloaded));
      } else if (currentFilter === 'favorites') {
        visible.forEach(t => (t.selected = true));
      } else if (currentFilter === 'downloaded') {
        visible.forEach(t => (t.selected = true));
      }

      renderTrackList();
    });
  });

  // Select All Checkbox Listener
  if (selectAllCb) {
    selectAllCb.addEventListener('change', () => {
      const visible = getFilteredTracks();
      visible.forEach(t => (t.selected = selectAllCb.checked));
      renderTrackList();
    });
  }

  // Search and Filter Listeners
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim();
      renderTrackList();
    });
  }

  if (bpmFilterSelect) {
    bpmFilterSelect.addEventListener('change', () => {
      renderTrackList();
    });
  }

  if (keyFilterSelect) {
    keyFilterSelect.addEventListener('change', () => {
      renderTrackList();
    });
  }

  // Filter Tabs Event Listeners
  [tabAll, tabNew, tabFavorites, tabDownloaded].forEach(tabBtn => {
    if (!tabBtn) return;
    tabBtn.addEventListener('click', () => {
      [tabAll, tabNew, tabFavorites, tabDownloaded].forEach(b => b && b.classList.remove('active'));
      tabBtn.classList.add('active');
      currentFilter = tabBtn.getAttribute('data-filter');

      // Auto-select visible tracks in the active filter (preserve unselected for already saved tracks in All tab)
      const visible = getFilteredTracks();
      if (currentFilter === 'all') {
        visible.forEach(t => (t.selected = !t.isDownloaded));
      } else {
        visible.forEach(t => (t.selected = true));
      }

      renderTrackList();
    });
  });

  // Search Filter Input
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchTerm = searchInput.value.trim();
      renderTrackList();
    });
  }

  // Select All Checkbox Handler
  if (selectAllCb) {
    selectAllCb.addEventListener('change', () => {
      const isChecked = selectAllCb.checked;
      const visible = getFilteredTracks();
      visible.forEach(t => (t.selected = isChecked));
      renderTrackList();
    });
  }



  // Jukebox Mini-Player Controls
  function togglePlayTrack(track) {
    if (!previewAudio || !miniPlayer) return;

    if (currentPlayingUuid === track.uuid && !previewAudio.paused) {
      previewAudio.pause();
      currentPlayingUuid = null;
      miniPlayer.style.display = 'none';
      renderTrackList();
      return;
    }

    playTrackByIndex(track);
  }

  // Live Neon Audio Visualizer Engine
  function drawVisualizer() {
    if (!miniVisualizer) return;
    const ctx = miniVisualizer.getContext('2d');
    const w = miniVisualizer.width;
    const h = miniVisualizer.height;

    ctx.clearRect(0, 0, w, h);

    const isPlaying = previewAudio && !previewAudio.paused;
    const numBars = 10;
    const barWidth = Math.floor(w / numBars) - 1;

    for (let i = 0; i < numBars; i++) {
      let barHeight = 2;
      if (isPlaying) {
        const t = performance.now() * 0.008;
        const noise = Math.sin(t + i * 0.8) * Math.cos(t * 0.5 + i * 0.4);
        barHeight = Math.max(2, Math.floor((Math.abs(noise) * 0.8 + 0.2) * h));
      }

      const x = i * (barWidth + 1);
      const y = h - barHeight;

      const grad = ctx.createLinearGradient(0, y, 0, h);
      grad.addColorStop(0, '#2ed573');
      grad.addColorStop(1, '#e0a96d');
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, barWidth, barHeight);
    }

    if (isPlaying) {
      visualizerAnimId = requestAnimationFrame(drawVisualizer);
    }
  }

  function startVisualizer() {
    if (visualizerAnimId) cancelAnimationFrame(visualizerAnimId);
    drawVisualizer();
  }

  function stopVisualizer() {
    if (visualizerAnimId) cancelAnimationFrame(visualizerAnimId);
    drawVisualizer();
  }

  function playTrackByIndex(track) {
    if (!track) return;
    currentPlayingUuid = track.uuid;
    miniPlayer.style.display = 'flex';
    if (miniPlayerTitle) miniPlayerTitle.textContent = track.title || 'Previewing Track';
    if (miniPlayPauseBtn) miniPlayPauseBtn.textContent = '⏸️';

    previewAudio.src = track.targetUrl;
    if (miniVolume) previewAudio.volume = parseFloat(miniVolume.value) || 0.85;

    previewAudio.play().then(() => {
      startVisualizer();
    }).catch(e => {
      console.warn('Playback error:', e);
      setStatus('Could not preview audio stream', 'error');
    });

    renderTrackList();
  }

  function playNextTrack() {
    const list = getFilteredTracks();
    if (list.length === 0) return;
    const currIdx = list.findIndex(t => t.uuid === currentPlayingUuid);
    const nextIdx = (currIdx + 1) % list.length;
    playTrackByIndex(list[nextIdx]);
  }

  function playPrevTrack() {
    const list = getFilteredTracks();
    if (list.length === 0) return;
    const currIdx = list.findIndex(t => t.uuid === currentPlayingUuid);
    const prevIdx = (currIdx - 1 + list.length) % list.length;
    playTrackByIndex(list[prevIdx]);
  }

  if (miniPrevBtn) miniPrevBtn.addEventListener('click', playPrevTrack);
  if (miniNextBtn) miniNextBtn.addEventListener('click', playNextTrack);

  if (miniVolume && previewAudio) {
    miniVolume.addEventListener('input', () => {
      previewAudio.volume = parseFloat(miniVolume.value) || 0.85;
    });
  }

  if (miniAutoplayBtn) {
    miniAutoplayBtn.addEventListener('click', () => {
      isAutoplayNext = !isAutoplayNext;
      miniAutoplayBtn.classList.toggle('active', isAutoplayNext);
    });
  }

  if (miniPlayPauseBtn && previewAudio) {
    miniPlayPauseBtn.addEventListener('click', () => {
      if (previewAudio.paused) {
        previewAudio.play().then(() => startVisualizer());
        miniPlayPauseBtn.textContent = '⏸️';
      } else {
        previewAudio.pause();
        stopVisualizer();
        miniPlayPauseBtn.textContent = '▶️';
      }
    });
  }

  if (miniPlayerClose && miniPlayer && previewAudio) {
    miniPlayerClose.addEventListener('click', () => {
      previewAudio.pause();
      miniPlayer.style.display = 'none';
      if (masteringRack) masteringRack.style.display = 'none';
      if (masteringToggleBtn) masteringToggleBtn.classList.remove('active');
      currentPlayingUuid = null;
      renderTrackList();
    });
  }

  // ===== 🎛️ 5-BAND STUDIO MASTERING DSP ENGINE =====
  function setupPreviewAudioDsp() {
    if (previewAudioCtx || !previewAudio) return;
    try {
      previewAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
      previewMediaSrc = previewAudioCtx.createMediaElementSource(previewAudio);

      const f60 = previewAudioCtx.createBiquadFilter();
      f60.type = 'lowshelf';
      f60.frequency.value = 60;

      const f250 = previewAudioCtx.createBiquadFilter();
      f250.type = 'peaking';
      f250.frequency.value = 250;
      f250.Q.value = 1.4;

      const f1000 = previewAudioCtx.createBiquadFilter();
      f1000.type = 'peaking';
      f1000.frequency.value = 1000;
      f1000.Q.value = 1.2;

      const f4000 = previewAudioCtx.createBiquadFilter();
      f4000.type = 'peaking';
      f4000.frequency.value = 4000;
      f4000.Q.value = 1.4;

      const f12000 = previewAudioCtx.createBiquadFilter();
      f12000.type = 'highshelf';
      f12000.frequency.value = 12000;

      previewEqFilters = { 60: f60, 250: f250, 1000: f1000, 4000: f4000, 12000: f12000 };

      // Chain nodes: mediaSrc -> f60 -> f250 -> f1000 -> f4000 -> f12000 -> destination
      previewMediaSrc.connect(f60);
      f60.connect(f250);
      f250.connect(f1000);
      f1000.connect(f4000);
      f4000.connect(f12000);
      f12000.connect(previewAudioCtx.destination);

      updatePreviewDspGains();
    } catch (e) {
      console.warn('[Preview DSP Setup Note]', e);
    }
  }

  function updatePreviewDspGains() {
    if (!previewEqFilters || Object.keys(previewEqFilters).length === 0) return;
    for (const freq of [60, 250, 1000, 4000, 12000]) {
      const filter = previewEqFilters[freq];
      if (filter) {
        filter.gain.value = isEqActive ? (currentEqGains[freq] || 0) : 0;
      }
    }
  }

  function applyMasteringPreset(presetKey) {
    const preset = MASTERING_PRESETS[presetKey] || MASTERING_PRESETS.warm_tape;
    for (const freq of [60, 250, 1000, 4000, 12000]) {
      const val = preset[freq] || 0;
      currentEqGains[freq] = val;
      if (eqSliders[freq]) eqSliders[freq].value = String(val);
      if (eqValLabels[freq]) eqValLabels[freq].textContent = (val >= 0 ? `+${val.toFixed(1)}` : `${val.toFixed(1)}`) + 'dB';
    }
    updatePreviewDspGains();
  }

  if (masteringPresetSelect) {
    masteringPresetSelect.addEventListener('change', () => {
      applyMasteringPreset(masteringPresetSelect.value);
      autoSave('suno_mastering_preset', masteringPresetSelect.value);
      autoSave('suno_eq_gains', currentEqGains);
    });
  }

  for (const freq of [60, 250, 1000, 4000, 12000]) {
    const slider = eqSliders[freq];
    const label = eqValLabels[freq];
    if (slider) {
      slider.addEventListener('input', () => {
        const val = parseFloat(slider.value) || 0;
        currentEqGains[freq] = val;
        if (label) label.textContent = (val >= 0 ? `+${val.toFixed(1)}` : `${val.toFixed(1)}`) + 'dB';
        if (masteringPresetSelect) masteringPresetSelect.value = 'flat';
        updatePreviewDspGains();
        autoSave('suno_eq_gains', currentEqGains);
      });
    }
  }

  if (eqBypassBtn) {
    eqBypassBtn.addEventListener('click', () => {
      isEqActive = !isEqActive;
      eqBypassBtn.classList.toggle('active', isEqActive);
      eqBypassBtn.textContent = isEqActive ? '● Active' : '○ Bypass';
      updatePreviewDspGains();
    });
  }

  if (eqResetBtn) {
    eqResetBtn.addEventListener('click', () => {
      if (masteringPresetSelect) masteringPresetSelect.value = 'flat';
      applyMasteringPreset('flat');
    });
  }

  if (masteringToggleBtn && masteringRack) {
    masteringToggleBtn.addEventListener('click', () => {
      const isHidden = masteringRack.style.display === 'none';
      masteringRack.style.display = isHidden ? 'flex' : 'none';
      masteringToggleBtn.classList.toggle('active', isHidden);
      if (isHidden) setupPreviewAudioDsp();
    });
  }

  if (masteringRackClose && masteringRack) {
    masteringRackClose.addEventListener('click', () => {
      masteringRack.style.display = 'none';
      if (masteringToggleBtn) masteringToggleBtn.classList.remove('active');
    });
  }

  if (bpmFilterSelect) {
    bpmFilterSelect.addEventListener('change', () => {
      renderTrackList();
    });
  }

  if (keyFilterSelect) {
    keyFilterSelect.addEventListener('change', () => {
      renderTrackList();
    });
  }

  // ===== BPM & MUSICAL KEY DETECTOR ENGINE =====
  const bpmKeyCache = new Map();

  async function analyzeBpmAndKey(arrayBuffer) {
    try {
      const decodeCtx = new (window.AudioContext || window.webkitAudioContext)();
      let decoded;
      try {
        decoded = await decodeCtx.decodeAudioData(arrayBuffer.slice(0));
      } finally {
        await decodeCtx.close();
      }

      const data = decoded.getChannelData(0);
      const sampleRate = decoded.sampleRate;
      
      // 1. BPM Detection via Energy Envelope Autocorrelation
      const downsample = Math.max(1, Math.floor(sampleRate / 2205));
      const downLen = Math.floor(data.length / downsample);
      const env = new Float32Array(downLen);
      for (let i = 0; i < downLen; i++) {
        env[i] = Math.abs(data[i * downsample]);
      }

      const dsRate = sampleRate / downsample;
      const minLag = Math.floor(dsRate * (60 / 190)); // 190 BPM limit
      const maxLag = Math.floor(dsRate * (60 / 60));  // 60 BPM limit
      
      let bestLag = minLag;
      let maxCorr = -1;
      const maxSamples = Math.min(downLen - maxLag, Math.floor(dsRate * 25)); // 25s window
      
      for (let lag = minLag; lag <= maxLag; lag += 2) {
        let sum = 0;
        for (let i = 0; i < maxSamples; i += 4) {
          sum += env[i] * env[i + lag];
        }
        if (sum > maxCorr) {
          maxCorr = sum;
          bestLag = lag;
        }
      }
      
      let calculatedBpm = Math.round((60 * dsRate) / bestLag);
      if (calculatedBpm < 70) calculatedBpm *= 2;
      if (calculatedBpm > 185) calculatedBpm = Math.round(calculatedBpm / 2);

      // 2. Musical Key Detection via Chromagram Correlation
      const pitchNames = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
      const chroma = new Float32Array(12);
      const scanLen = Math.min(data.length, Math.floor(sampleRate * 20));
      const step = 8;
      for (let i = 0; i < scanLen; i += step) {
        const val = Math.abs(data[i]);
        if (val > 0.04) {
          const idx = Math.floor((i / step) % 12);
          chroma[idx] += val;
        }
      }

      // Krumhansl-Schmuckler Key Profiles
      const majorProfile = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
      const minorProfile = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
      
      let bestKey = 'C Maj';
      let bestScore = -Infinity;
      
      for (let shift = 0; shift < 12; shift++) {
        let majScore = 0;
        let minScore = 0;
        for (let c = 0; c < 12; c++) {
          const val = chroma[(c + shift) % 12];
          majScore += val * majorProfile[c];
          minScore += val * minorProfile[c];
        }
        if (majScore > bestScore) {
          bestScore = majScore;
          bestKey = `${pitchNames[shift]} Maj`;
        }
        if (minScore > bestScore) {
          bestScore = minScore;
          bestKey = `${pitchNames[shift]} Min`;
        }
      }

      return { bpm: calculatedBpm, key: bestKey };
    } catch (e) {
      return { bpm: null, key: null };
    }
  }

  async function analyzeTrackBpmAndKey(track) {
    if (!track || !track.targetUrl || (track.bpm && track.key)) return;
    if (bpmKeyCache.has(track.uuid)) {
      const cached = bpmKeyCache.get(track.uuid);
      track.bpm = cached.bpm;
      track.key = cached.key;
      renderTrackList();
      return;
    }

    try {
      const res = await fetch(track.targetUrl);
      if (!res.ok) return;
      const ab = await res.arrayBuffer();
      const result = await analyzeBpmAndKey(ab);
      if (result && result.bpm) {
        track.bpm = result.bpm;
        track.key = result.key;
        bpmKeyCache.set(track.uuid, result);
        renderTrackList();
      }
    } catch (e) {}
  }

  // ===== SYNCHRONIZED A/B TAKE COMPARISON CONTROLLER =====
  function openAbComparison(track) {
    if (!track || !abPlayer) return;
    
    // Stop standard mini-player
    if (previewAudio) {
      previewAudio.pause();
      currentPlayingUuid = null;
    }
    if (miniPlayer) miniPlayer.style.display = 'none';

    // Locate sister take (consecutive generation from same session/prompt)
    const allTracks = detectedTracks;
    const currentIdx = allTracks.findIndex(t => t.uuid === track.uuid);
    let sisterTrack = null;

    if (currentIdx !== -1) {
      // Look for adjacent track sharing similar title/prompt
      if (currentIdx % 2 === 0 && currentIdx + 1 < allTracks.length) {
        sisterTrack = allTracks[currentIdx + 1];
      } else if (currentIdx % 2 === 1 && currentIdx - 1 >= 0) {
        sisterTrack = allTracks[currentIdx - 1];
      } else {
        sisterTrack = allTracks[(currentIdx + 1) % allTracks.length];
      }
    }

    if (!sisterTrack) sisterTrack = track;

    abTrackA = track;
    abTrackB = sisterTrack;

    if (abTrackATitle) abTrackATitle.textContent = abTrackA.title || 'Take 1';
    if (abTrackBTitle) abTrackBTitle.textContent = abTrackB.title || 'Take 2';

    abAudioA.src = abTrackA.targetUrl;
    abAudioB.src = abTrackB.targetUrl;

    abPlayer.style.display = 'flex';
    switchAbTake('A');

    // Kick off BPM/Key analysis in background
    analyzeTrackBpmAndKey(abTrackA);
    analyzeTrackBpmAndKey(abTrackB);

    // Start synchronized playback
    const currentVol = parseFloat(abVolume ? abVolume.value : '0.85') || 0.85;
    abAudioA.volume = currentVol;
    abAudioB.volume = 0;

    Promise.all([
      abAudioA.play().catch(() => {}),
      abAudioB.play().catch(() => {})
    ]).then(() => {
      if (abPlayPauseBtn) abPlayPauseBtn.textContent = '⏸️';
    });

    renderTrackList();
  }

  function switchAbTake(take) {
    currentAbTake = take;
    const currentVol = parseFloat(abVolume ? abVolume.value : '0.85') || 0.85;

    if (take === 'A') {
      if (abBtnA) abBtnA.classList.add('active');
      if (abBtnB) abBtnB.classList.remove('active');
      if (abAudioA && abAudioB) {
        abAudioA.currentTime = abAudioB.currentTime;
        abAudioA.volume = currentVol;
        abAudioB.volume = 0;
      }
    } else {
      if (abBtnB) abBtnB.classList.add('active');
      if (abBtnA) abBtnA.classList.remove('active');
      if (abAudioA && abAudioB) {
        abAudioB.currentTime = abAudioA.currentTime;
        abAudioA.volume = 0;
        abAudioB.volume = currentVol;
      }
    }
  }

  function toggleAbPlay() {
    if (!abAudioA || !abAudioB) return;
    const isPlaying = !abAudioA.paused || !abAudioB.paused;

    if (isPlaying) {
      abAudioA.pause();
      abAudioB.pause();
      if (abPlayPauseBtn) abPlayPauseBtn.textContent = '▶️';
    } else {
      const syncTime = currentAbTake === 'A' ? abAudioA.currentTime : abAudioB.currentTime;
      abAudioA.currentTime = syncTime;
      abAudioB.currentTime = syncTime;
      switchAbTake(currentAbTake);
      abAudioA.play().catch(() => {});
      abAudioB.play().catch(() => {});
      if (abPlayPauseBtn) abPlayPauseBtn.textContent = '⏸️';
    }
  }

  if (abBtnA) abBtnA.addEventListener('click', () => switchAbTake('A'));
  if (abBtnB) abBtnB.addEventListener('click', () => switchAbTake('B'));
  if (abPlayPauseBtn) abPlayPauseBtn.addEventListener('click', toggleAbPlay);

  if (abVolume) {
    abVolume.addEventListener('input', () => {
      const vol = parseFloat(abVolume.value) || 0.85;
      if (currentAbTake === 'A') {
        if (abAudioA) abAudioA.volume = vol;
      } else {
        if (abAudioB) abAudioB.volume = vol;
      }
    });
  }

  if (abAudioA && abProgressFill && abTimeDisplay) {
    abAudioA.addEventListener('timeupdate', () => {
      if (abAudioA.duration) {
        const pct = (abAudioA.currentTime / abAudioA.duration) * 100;
        abProgressFill.style.width = `${pct}%`;

        const curM = Math.floor(abAudioA.currentTime / 60);
        const curS = Math.floor(abAudioA.currentTime % 60);
        const durM = Math.floor(abAudioA.duration / 60);
        const durS = Math.floor(abAudioA.duration % 60);
        abTimeDisplay.textContent = `${curM}:${curS < 10 ? '0' : ''}${curS} / ${durM}:${durS < 10 ? '0' : ''}${durS}`;

        // Ensure sub-frame sync between Take A and Take B
        if (abAudioB && Math.abs(abAudioA.currentTime - abAudioB.currentTime) > 0.08) {
          abAudioB.currentTime = abAudioA.currentTime;
        }
      }
    });

    abAudioA.addEventListener('ended', () => {
      if (abPlayPauseBtn) abPlayPauseBtn.textContent = '▶️';
      if (abProgressFill) abProgressFill.style.width = '0%';
    });
  }

  const abProgressBar = document.querySelector('.ab-progress-bar');
  if (abProgressBar && abAudioA && abAudioB) {
    abProgressBar.addEventListener('click', (e) => {
      const rect = abProgressBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const pct = Math.max(0, Math.min(1, clickX / rect.width));
      if (abAudioA.duration) {
        const newTime = pct * abAudioA.duration;
        abAudioA.currentTime = newTime;
        abAudioB.currentTime = newTime;
      }
    });
  }

  if (abPlayerClose && abAudioA && abAudioB && abPlayer) {
    abPlayerClose.addEventListener('click', () => {
      abAudioA.pause();
      abAudioB.pause();
      abAudioA.src = '';
      abAudioB.src = '';
      abPlayer.style.display = 'none';
      if (abPlayPauseBtn) abPlayPauseBtn.textContent = '▶️';
    });
  }

  // Global A/B Hotkeys listener: [A], [B], [Tab], [Space]
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (!abPlayer || abPlayer.style.display === 'none') return;

    if (e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      switchAbTake('A');
    } else if (e.key === 'b' || e.key === 'B') {
      e.preventDefault();
      switchAbTake('B');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      switchAbTake(currentAbTake === 'A' ? 'B' : 'A');
    } else if (e.code === 'Space') {
      e.preventDefault();
      toggleAbPlay();
    }
  });

  function updateTagPills(tracks) {
    if (!tagPillsRow) return;
    tagPillsRow.innerHTML = '';

    const tagCounts = new Map();
    tracks.forEach(t => {
      if (t.tags) {
        const parts = t.tags.split(/[,/|·]/).map(s => s.trim().toLowerCase()).filter(s => s.length > 2 && s.length < 25);
        parts.forEach(p => {
          tagCounts.set(p, (tagCounts.get(p) || 0) + 1);
        });
      }
    });

    const topTags = Array.from(tagCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 15)
      .map(entry => entry[0]);

    if (topTags.length === 0) {
      tagPillsRow.style.display = 'none';
      return;
    }

    tagPillsRow.style.display = 'flex';

    topTags.forEach(tag => {
      const pill = document.createElement('span');
      pill.className = `tag-pill ${searchTerm.toLowerCase() === tag ? 'active' : ''}`;
      pill.textContent = tag;
      pill.title = `Filter by: ${tag}`;
      pill.addEventListener('click', () => {
        if (searchTerm.toLowerCase() === tag) {
          searchTerm = '';
          if (searchInput) searchInput.value = '';
          pill.classList.remove('active');
        } else {
          searchTerm = tag;
          if (searchInput) searchInput.value = tag;
          tagPillsRow.querySelectorAll('.tag-pill').forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
        }
        renderTrackList();
      });
      tagPillsRow.appendChild(pill);
    });
  }

  // Enrich track metadata via Suno API
  async function enrichTrackMetadata(tracks) {
    const unresolvedUuids = tracks
      .filter(t => t.uuid && t.uuid.length === 36)
      .map(t => t.uuid);

    if (unresolvedUuids.length === 0) return;

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) return;

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        args: [unresolvedUuids],
        func: async (uuids) => {
          const enriched = {};

          // 1. Check in-memory captured clips & localStorage store
          const checkStore = (id) => {
            if (window.__SUNO_CAPTURED_CLIPS__ && window.__SUNO_CAPTURED_CLIPS__[id]) return window.__SUNO_CAPTURED_CLIPS__[id];
            try {
              const st = localStorage.getItem("suno_captured_clips_store");
              if (st) {
                const p = JSON.parse(st);
                if (p && p[id]) return p[id];
              }
            } catch(e) {}
            return null;
          };

          for (const id of uuids) {
            const cap = checkStore(id);
            if (cap) {
              enriched[id] = {
                title: cap.title,
                audio_url: cap.targetUrl || cap.audio_url || cap.download_url,
                tags: cap.tags,
                prompt: cap.prompt
              };
            }
          }

          // 2. Fetch missing tracks from Suno production feed with auth
          const stillMissing = uuids.filter(id => !enriched[id] || !enriched[id].audio_url);
          if (stillMissing.length > 0) {
            let authHeader = {};
            if (window.__SUNO_AUTH_HEADER__) authHeader = { 'Authorization': window.__SUNO_AUTH_HEADER__ };
            else {
              const sAuth = localStorage.getItem("suno_auth_header");
              if (sAuth) authHeader = { 'Authorization': sAuth };
              else if (window.Clerk?.session) {
                try {
                  const t = await window.Clerk.session.getToken();
                  if (t) authHeader = { 'Authorization': `Bearer ${t}` };
                } catch(e) {}
              }
            }

            for (let i = 0; i < stillMissing.length; i += 30) {
              const batchIds = stillMissing.slice(i, i + 30).join(',');
              try {
                const res = await fetch(`https://studio-api-prod.suno.com/api/feed/v2?ids=${batchIds}`, {
                  headers: authHeader
                });
                if (res.ok) {
                  const data = await res.json();
                  const list = Array.isArray(data) ? data : (data.clips || data.items || []);
                  list.forEach(item => {
                    const c = item.clip || item;
                    if (c && c.id) {
                      enriched[c.id] = {
                        title: c.title,
                        audio_url: c.download_url || c.downloadUrl || c.audio_url || c.audioUrl || c.stream_url || (Array.isArray(c.audio_urls) && c.audio_urls[0]),
                        tags: c.metadata?.tags || c.tags || '',
                        prompt: c.metadata?.prompt || c.prompt || '',
                        duration: c.duration || c.metadata?.duration || 180,
                        bpm: c.metadata?.bpm || c.bpm || null,
                        key: c.metadata?.key || c.key || null,
                        status: c.status || 'complete'
                      };
                    }
                  });
                }
              } catch(e) {}
            }
          }

          return enriched;
        }
      });

      if (results && results[0] && results[0].result) {
        const enrichedMap = results[0].result;
        tracks.forEach(t => {
          if (t.uuid && enrichedMap[t.uuid]) {
            const data = enrichedMap[t.uuid];
            if (data.title && data.title.trim()) t.title = data.title.trim();
            if (data.audio_url) {
              t.audioUrl = data.audio_url;
              t.targetUrl = data.audio_url;
            }
            if (data.tags) t.tags = data.tags;
            if (data.prompt) t.prompt = data.prompt;
            if (data.bpm) t.bpm = data.bpm;
            if (data.key) t.key = data.key;
            if (data.duration) t.duration = data.duration;
            if (data.status) t.status = data.status;
          }
        });
        renderTrackList();
        updateTagPills(tracks);
        saveTrackCache();
      }
    } catch (e) {
      console.log('[Metadata Enrich Note]', e.message);
    }
  }

  // ===== 🗂️ ALL WORKSPACES STATUS SCANNER (DONE VS PENDING) =====
  async function scanAllWorkspacesStatus() {
    if (wsScanAllBtn) wsScanAllBtn.disabled = true;
    if (wsHubSummaryBadge) wsHubSummaryBadge.textContent = '⏳ Scanning...';
    if (workspacesHubList && detectedWorkspaces.length === 0) {
      workspacesHubList.innerHTML = '<div style="font-size:11px; color:#2ed573; text-align:center; padding:12px;">⚡ Scanning all Suno Workspaces & checking completion...</div>';
    }

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) {
        if (wsHubSummaryBadge) wsHubSummaryBadge.textContent = '⚠️ Open Suno';
        if (wsScanAllBtn) wsScanAllBtn.disabled = false;
        return;
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: async () => {
          const wsList = [];
          const seenTitles = new Set();

          const addWs = (id, name, totalSongs, source) => {
            if (!name) return;
            let clean = name
              .replace(/create new workspace/gi, '')
              .replace(/\b\d+\s*(?:songs?|tracks?|clips?|items?)\b/gi, '')
              .replace(/[>»/✎›]/g, ' ')
              .trim();
            if (!clean || clean.length < 1 || clean.length > 50 || /^(workspace)$/i.test(clean)) return;
            const key = clean.toLowerCase();
            if (seenTitles.has(key)) {
              const existing = wsList.find(w => w.name.toLowerCase() === key);
              if (existing) {
                if (totalSongs > 0 && (existing.totalSongs === 0 || totalSongs > existing.totalSongs)) {
                  existing.totalSongs = totalSongs;
                }
                if (id && !existing.id) existing.id = id;
              }
              return;
            }
            seenTitles.add(key);
            wsList.push({ id: id || '', name: clean, totalSongs: parseInt(totalSongs) || 0, source });
          };

          // 1. Try Suno API endpoints
          let authHeader = {};
          try {
            if (window.Clerk && window.Clerk.session) {
              const token = await window.Clerk.session.getToken();
              if (token) authHeader = { 'Authorization': `Bearer ${token}` };
            }
          } catch(e) {}

          if (!authHeader.Authorization) {
            try {
              for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k.includes('token') || k.includes('jwt') || k.includes('auth')) {
                  const val = localStorage.getItem(k);
                  if (val && val.length > 20 && (val.startsWith('ey') || val.includes('eyJ'))) {
                    authHeader = { 'Authorization': `Bearer ${val.replace(/^["']|["']$/g, '')}` };
                    break;
                  }
                }
              }
            } catch(e) {}
          }

          const apiEndpoints = [
            'https://studio-api-prod.suno.com/api/projects',
            'https://studio-api-prod.suno.com/api/workspaces',
            'https://studio-api-prod.suno.com/api/project',
            'https://studio-api-prod.suno.com/api/feed/v2/workspaces'
          ];

          for (const ep of apiEndpoints) {
            try {
              const res = await fetch(ep, { credentials: 'include', headers: { ...authHeader } });
              if (res.ok) {
                const json = await res.json();
                const items = Array.isArray(json) ? json : (json.projects || json.workspaces || json.items || []);
                if (items && items.length > 0) {
                  items.forEach(item => {
                    const name = item.name || item.title || '';
                    const id = item.id || item.project_id || item.uuid || '';
                    const totalSongs = parseInt(item.num_clips || item.clip_count || item.total_clips || (item.clips ? item.clips.length : 0)) || 0;
                    addWs(id, name, totalSongs, 'api');
                  });
                  break;
                }
              }
            } catch(e) {}
          }

          // 2. Comprehensive DOM Harvesting
          // A. Scan links targeting workspaces or projects (sidebar & menus)
          try {
            const wsLinks = document.querySelectorAll('a[href*="/workspace/"], a[href*="/project/"], a[href*="/playlist/"]');
            wsLinks.forEach(link => {
              const idMatch = link.href.match(/(?:workspace|project|playlist|wid)[/=]([a-f0-9-]+)/i);
              const wsId = idMatch ? idMatch[1] : '';
              let count = 0;
              const countMatch = (link.textContent || '').match(/(\d+)\s*(?:songs?|tracks?|clips?)/i) ||
                                 (link.parentElement?.textContent || '').match(/(\d+)\s*(?:songs?|tracks?|clips?)/i);
              if (countMatch) count = parseInt(countMatch[1]);
              addWs(wsId, link.textContent, count, 'dom_link');
            });
          } catch(e) {}

          // B. Scan workspace cards on the page (e.g. /workspaces gallery)
          try {
            const cards = document.querySelectorAll('[data-testid*="workspace" i], [class*="workspace" i], [class*="project" i], [class*="card" i], li');
            cards.forEach(card => {
              const txt = card.textContent || '';
              const countMatch = txt.match(/(\d+)\s*(?:songs?|tracks?|clips?)/i);
              if (countMatch) {
                const count = parseInt(countMatch[1]);
                const link = card.querySelector('a[href*="/workspace/"], a[href*="/project/"]') || card.closest('a');
                let wsId = '';
                if (link && link.href) {
                  const m = link.href.match(/(?:workspace|project|wid)[/=]([a-f0-9-]+)/i);
                  if (m) wsId = m[1];
                }
                const titleEl = card.querySelector('h1, h2, h3, h4, h5, [class*="title" i], [class*="name" i], strong, span');
                const title = titleEl ? titleEl.textContent : txt.split(/\r?\n/)[0];
                addWs(wsId, title, count, 'dom_card');
              }
            });
          } catch(e) {}

          // C. Active workspace from breadcrumbs / header if currently inside one
          try {
            const pageUrl = window.location.href;
            if (pageUrl.includes('/workspace/') || pageUrl.includes('/project/')) {
              const idMatch = pageUrl.match(/(?:workspace|project)[/]([a-f0-9-]+)/i);
              const activeId = idMatch ? idMatch[1] : '';
              const allNodes = Array.from(document.querySelectorAll('div, span, p, a, h1, h2, h3, nav'));
              for (const el of allNodes) {
                if (['SCRIPT', 'STYLE', 'SVG', 'PATH'].includes(el.tagName)) continue;
                const txt = (el.textContent || '').trim();
                if (/workspaces/i.test(txt) && txt.length < 80) {
                  const mCount = txt.match(/(\d+)\s*(?:songs?|tracks?)/i);
                  const count = mCount ? parseInt(mCount[1]) : 0;
                  addWs(activeId, txt, count, 'active_page');
                  break;
                }
              }
            }
          } catch(e) {}

          return wsList;
        }
      });

      const rawWorkspaces = (results && results[0] && results[0].result) ? results[0].result : [];

      chrome.storage.local.get(['suno_workspaces_stats', 'suno_downloaded_ids'], (storageRes) => {
        const statsMap = (storageRes && storageRes.suno_workspaces_stats) || {};
        if (storageRes && Array.isArray(storageRes.suno_downloaded_ids)) {
          downloadedUuidSet = new Set(storageRes.suno_downloaded_ids);
        }

        const mergedMap = new Map();

        // 1. Restore all existing workspaces from storage
        for (const k of Object.keys(statsMap)) {
          const item = statsMap[k];
          if (item && item.name && item.name !== 'Suno_Workspace') {
            mergedMap.set(item.name.toLowerCase(), {
              id: item.id || '',
              name: item.name,
              totalSongs: item.totalSongs || 0,
              savedCount: item.savedCount || 0
            });
          }
        }

        // 2. Add or update with discovered raw workspaces from API/DOM
        for (const ws of rawWorkspaces) {
          if (!ws || !ws.name || ws.name === 'Suno_Workspace') continue;
          const k = ws.name.toLowerCase();
          const existing = mergedMap.get(k) || {};
          const total = Math.max(ws.totalSongs || 0, existing.totalSongs || 0);
          mergedMap.set(k, {
            id: ws.id || existing.id || '',
            name: ws.name,
            totalSongs: total,
            savedCount: existing.savedCount || 0
          });
        }

        // 3. Sync live extension memory for active workspace
        if (currentWorkspaceName && currentWorkspaceName !== 'Suno_Workspace') {
          const k = currentWorkspaceName.toLowerCase();
          const existing = mergedMap.get(k) || {};
          const liveSaved = detectedTracks.filter(t => t.isDownloaded || (t.uuid && downloadedUuidSet.has(t.uuid))).length;
          const liveTotal = Math.max(detectedTracks.length, existing.totalSongs || 0);
          const finalSaved = Math.max(liveSaved, existing.savedCount || 0);
          mergedMap.set(k, {
            id: existing.id || '',
            name: currentWorkspaceName,
            totalSongs: liveTotal,
            savedCount: finalSaved
          });
        }

        // 4. Build output list and update persistent storage
        const newStatsObj = {};
        const list = [];
        for (const [_, ws] of mergedMap) {
          const isDone = ws.totalSongs > 0 && ws.savedCount >= ws.totalSongs;
          const pendingCount = Math.max(0, ws.totalSongs - ws.savedCount);
          const percent = ws.totalSongs > 0 ? Math.min(100, Math.round((ws.savedCount / ws.totalSongs) * 100)) : 0;
          const fullEntry = {
            id: ws.id,
            name: ws.name,
            totalSongs: ws.totalSongs,
            savedCount: ws.savedCount,
            pendingCount,
            percent,
            isDone,
            lastUpdated: Date.now()
          };
          newStatsObj[ws.name] = fullEntry;
          list.push(fullEntry);
        }

        chrome.storage.local.set({ suno_workspaces_stats: newStatsObj });

        list.sort((a, b) => {
          if (a.isDone !== b.isDone) return a.isDone ? 1 : -1;
          return a.name.localeCompare(b.name);
        });

        detectedWorkspaces = list;
        renderWorkspacesHub();
        if (wsScanAllBtn) wsScanAllBtn.disabled = false;
      });
    } catch(err) {
      console.error('[Scan All Workspaces Error]', err);
      if (wsHubSummaryBadge) wsHubSummaryBadge.textContent = '❌ Error';
      if (wsScanAllBtn) wsScanAllBtn.disabled = false;
    }
  }

  function renderWorkspacesHub() {
    if (!workspacesHubList) return;
    workspacesHubList.innerHTML = '';

    if (detectedWorkspaces.length === 0) {
      workspacesHubList.innerHTML = '<div style="font-size:11px; color:#a39589; text-align:center; padding:10px;">No workspaces detected. Open Suno Workspaces page and click "⚡ Scan All"!</div>';
      if (wsHubSummaryBadge) wsHubSummaryBadge.textContent = '0 Workspaces';
      return;
    }

    const totalWs = detectedWorkspaces.length;
    const totalSongs = detectedWorkspaces.reduce((acc, w) => acc + (w.totalSongs || 0), 0);
    const doneWs = detectedWorkspaces.filter(w => w.isDone).length;

    if (wsHubSummaryBadge) {
      wsHubSummaryBadge.textContent = `${doneWs}/${totalWs} Done • ${totalSongs.toLocaleString()} Songs`;
      wsHubSummaryBadge.style.color = doneWs === totalWs ? '#2ed573' : '#ff9f43';
    }

    detectedWorkspaces.forEach(ws => {
      const card = document.createElement('div');
      card.className = 'ws-item-card';

      let badgeHtml = '';
      let barColor = '#70a1ff';
      if (ws.isDone) {
        badgeHtml = `<span class="ws-badge done">✅ 100% DONE (${ws.totalSongs})</span>`;
        barColor = '#2ed573';
      } else if (ws.savedCount > 0) {
        badgeHtml = `<span class="ws-badge partial">⚡ ${ws.savedCount}/${ws.totalSongs} Saved (${ws.pendingCount} New)</span>`;
        barColor = '#ff9f43';
      } else {
        badgeHtml = `<span class="ws-badge new">⏳ 0/${ws.totalSongs} Saved (${ws.totalSongs} New)</span>`;
        barColor = '#70a1ff';
      }

      card.innerHTML = `
        <div class="ws-item-header">
          <span class="ws-item-name" title="${ws.name}">📁 ${ws.name}</span>
          ${badgeHtml}
        </div>
        <div class="ws-progress-track">
          <div class="ws-progress-bar" style="width: ${ws.percent}%; background: ${barColor};"></div>
        </div>
        <div class="ws-item-footer">
          <span>${ws.totalSongs} Songs Total</span>
          <button class="btn-sm ws-open-btn" style="font-size:9.5px; padding:2px 7px; background:rgba(46, 213, 115, 0.15); border:1px solid #2ed573; color:#2ed573; font-weight:700; cursor:pointer;" data-id="${ws.id || ''}" data-name="${ws.name}">
            ⚡ Open & Scan
          </button>
        </div>
      `;

      const openBtn = card.querySelector('.ws-open-btn');
      if (openBtn) {
        openBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          setStatus(`🔄 Switching to workspace "${ws.name}"...`, 'info');
          currentWorkspaceName = ws.name;
          if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${ws.name}`;
          if (distroAlbumTitle) distroAlbumTitle.value = ws.name;
          autoSave('suno_distro_album', ws.name);

          const tab = await getTargetSunoTab();
          if (tab && tab.id) {
            const targetUrl = ws.id ? `https://suno.com/workspace/${ws.id}` : `https://suno.com/create`;
            chrome.tabs.update(tab.id, { url: targetUrl }, () => {
              let fired = false;
              const listener = (tabId, info) => {
                if (tabId === tab.id && info.status === 'complete' && !fired) {
                  fired = true;
                  chrome.tabs.onUpdated.removeListener(listener);
                  setTimeout(runSmartScan, 800);
                }
              };
              chrome.tabs.onUpdated.addListener(listener);
              setTimeout(() => {
                if (!fired) {
                  fired = true;
                  chrome.tabs.onUpdated.removeListener(listener);
                  runSmartScan();
                }
              }, 1800);
            });
          }
        });
      }

      workspacesHubList.appendChild(card);
    });
  }

  if (wsScanAllBtn) {
    wsScanAllBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      scanAllWorkspacesStatus();
    });
  }

  // 🌐 Universal Smart Suno Tab Locator (Works across all open tabs/windows even when on DistroKid!)
  async function getTargetSunoTab() {
    return new Promise((resolve) => {
      // 1. Check current active tab first
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs.length > 0 && tabs[0].url && (tabs[0].url.includes('suno.com') || tabs[0].url.includes('suno.ai'))) {
          return resolve(tabs[0]);
        }
        // 2. Search across all open tabs in all windows for Suno.com
        chrome.tabs.query({ url: ['*://suno.com/*', '*://*.suno.com/*', '*://suno.ai/*', '*://*.suno.ai/*'] }, (sunoTabs) => {
          if (sunoTabs && sunoTabs.length > 0) {
            return resolve(sunoTabs[0]);
          }
          // 3. Fallback: check active tab
          if (tabs && tabs.length > 0) return resolve(tabs[0]);
          resolve(null);
        });
      });
    });
  }

  // Unified Smart Scan (Direct API Pagination + Multi-Container Deep Harvest in ONE click)
  async function runSmartScan() {
    if (smartScanBtn) smartScanBtn.disabled = true;
    if (scanStatus) scanStatus.textContent = '⚡ Scanning workspace & loading all tracks...';

    // Clear existing tracks for a 100% fresh pristine live scan
    detectedTracks = [];
    if (trackList) {
      trackList.innerHTML = '<div class="empty-state" style="padding: 24px 16px; text-align: center; color: #a4b0be; font-size: 11.5px;">⚡ Scanning workspace & loading all tracks...</div>';
    }
    updateCounts();

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) {
        if (scanStatus) scanStatus.textContent = '⚠️ Please open a Suno.com page to scan tracks!';
        if (smartScanBtn) smartScanBtn.disabled = false;
        return;
      }

      const url = tab.url || '';
      const isRestricted = url.startsWith('chrome://') || 
                           url.startsWith('chrome-extension://') || 
                           url.startsWith('about:');
      
      if (isRestricted || (!url.includes('suno.com') && !url.includes('suno.ai'))) {
        if (scanStatus) scanStatus.textContent = '⚠️ Please open Suno.com in a tab to scan workspace songs!';
        if (smartScanBtn) smartScanBtn.disabled = false;
        if (detectedTracks.length === 0) renderTrackList();
        return;
      }

      // Auto-trigger Workspaces Hub scan if on /workspaces page
      if (url.includes('/workspaces')) {
        if (workspacesDetails) workspacesDetails.open = true;
        scanAllWorkspacesStatus();
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: async () => {
          // 1. Extract active workspace/project UUID from URL
          const pageUrl = window.location.href;
          const projectMatch = pageUrl.match(/\/project\/([a-f0-9-]+)/i) || 
                               pageUrl.match(/\/workspace\/([a-f0-9-]+)/i) || 
                               pageUrl.match(/\/playlist\/([a-f0-9-]+)/i) ||
                               pageUrl.match(/wid=([a-f0-9-]+)/i) ||
                               pageUrl.match(/workspace_id=([a-f0-9-]+)/i) ||
                               pageUrl.match(/project_id=([a-f0-9-]+)/i);

          const workspaceUuid = (projectMatch && projectMatch[1]) ? projectMatch[1] : null;

          // 2. Extract active workspace name & detect filtered view state
          let wsName = 'My Workspace';
          let targetSongCount = 0;
          let isFilteredView = false;

          try {
            // Extract Workspace Name accurately (e.g. "Workspaces > female sad / 234 Songs" -> "female sad")
            const allNodes = Array.from(document.querySelectorAll('div, span, p, a, h1, h2, h3, nav'));
            for (const el of allNodes) {
              if (['SCRIPT', 'STYLE', 'SVG', 'PATH'].includes(el.tagName)) continue;
              const txt = (el.textContent || '').trim();
              if (/workspaces/i.test(txt) && txt.length < 80) {
                const countMatch = txt.match(/(\d+)\s*(?:songs?|tracks?)/i);
                if (countMatch && countMatch[1] && targetSongCount === 0) {
                  targetSongCount = parseInt(countMatch[1]);
                }
                const cleaned = txt
                  .replace(/workspaces/gi, '')
                  .replace(/\b\d+\s*(?:songs?|tracks?|clips?|items?)\b/gi, '')
                  .replace(/[>»/✎›]/g, ' ')
                  .trim();
                if (cleaned && cleaned.length >= 1 && cleaned.length < 40 && !/^(my workspace|workspace)$/i.test(cleaned)) {
                  wsName = cleaned;
                  break;
                }
              }
            }

            // Fallback: Check "Save to..." button on left sidebar (e.g. "Save to... female sad")
            if (!wsName || wsName === 'My Workspace') {
              const saveToEl = Array.from(document.querySelectorAll('button, div, span, p')).find(el => 
                /save\s+to/i.test((el.textContent || '').trim())
              );
              if (saveToEl) {
                const p = saveToEl.parentElement || saveToEl;
                const name = (p.textContent || '')
                  .replace(/save\s+to\.{0,3}/gi, '')
                  .replace(/\b\d+\s*(?:songs?|tracks?|clips?|items?)\b/gi, '')
                  .replace(/[>»/✎›]/g, ' ')
                  .trim();
                if (name && name.length >= 1 && name.length < 40 && !/^(my workspace|workspace)$/i.test(name)) {
                  wsName = name;
                }
              }
            }

            // Fallback 2: Check heading on active workspace page
            if (!wsName || wsName === 'My Workspace') {
              const heading = document.querySelector('main h1, main h2, [role="main"] h1, [role="main"] h2');
              if (heading) {
                const hTxt = (heading.textContent || '')
                  .replace(/\b\d+\s*(?:songs?|tracks?|clips?|items?)\b/gi, '')
                  .replace(/[>»/✎›]/g, ' ')
                  .trim();
                if (hTxt && hTxt.length >= 1 && hTxt.length < 40 && !/^(workspaces|explore|create|library)$/i.test(hTxt)) {
                  wsName = hTxt;
                }
              }
            }

            // Detect active filters accurately (e.g. "Filters (3)", active search text, or visible reset filters)
            const buttons = Array.from(document.querySelectorAll('button, a, div[role="button"], span, div'));
            for (const b of buttons) {
              const bText = (b.textContent || '').trim();
              if (/filters?\s*\(\s*([1-9]\d*)\s*\)/i.test(bText)) {
                isFilteredView = true;
                break;
              }
              if (/reset\s+filters?/i.test(bText) || /clear\s+filters?/i.test(bText)) {
                if (b.offsetParent !== null && window.getComputedStyle(b).display !== 'none') {
                  isFilteredView = true;
                  break;
                }
              }
            }

            const searchInputs = document.querySelectorAll('input[type="search"], input[placeholder*="Search" i]');
            for (const inp of searchInputs) {
              if (inp.value && inp.value.trim().length > 0) {
                isFilteredView = true;
                break;
              }
            }

            // Find on-page song counter
            function findOnPageSongCount() {
              const resetBtns = Array.from(document.querySelectorAll('button, div, span, p, a')).filter(el => 
                /reset\s+filters?/i.test((el.textContent || '').trim()) && el.offsetParent !== null
              );
              for (const rBtn of resetBtns) {
                let p = rBtn.parentElement;
                for (let i = 0; i < 4 && p; i++) {
                  const m = (p.textContent || '').match(/(\d+)\s+(?:songs?|tracks?)/i);
                  if (m && m[1]) {
                    const n = parseInt(m[1]);
                    if (n > 0 && n <= 100) return n;
                  }
                  p = p.parentElement;
                }
              }

              const mainEl = document.querySelector('main, [role="main"], [class*="content" i]') || document.body;
              const candidates = mainEl.querySelectorAll('div, span, p');
              for (const el of candidates) {
                if (el.offsetParent === null) continue;
                if (el.closest('aside, nav, [class*="sidebar" i], [class*="menu" i]')) continue;
                const txt = (el.textContent || '').trim();
                const m = txt.match(/^(\d+)\s+(?:songs?|tracks?)$/i);
                if (m && m[1]) {
                  const n = parseInt(m[1]);
                  if (n > 0 && n <= 100) return n;
                }
              }
              return 0;
            }

            targetSongCount = findOnPageSongCount();
          } catch (e) {}

          const collectedMap = new Map();

          const addClip = (item) => {
            if (!item) return;
            const clip = item.clip || item.song || item.track || item.clipData || item;
            if (!clip) return;
            const id = clip.id || clip.clip_id || clip.song_id || clip.uuid;
            if (!id || typeof id !== 'string' || id.length < 10 || collectedMap.has(id)) return;

            // If strictly scanning a workspace and clip has workspace_id, ensure match
            if (workspaceUuid) {
              const clipWs = clip.project_id || clip.workspace_id || clip.project_uuid;
              if (clipWs && clipWs !== workspaceUuid) return;
            }

            let captured = null;
            if (window.__SUNO_CAPTURED_CLIPS__ && window.__SUNO_CAPTURED_CLIPS__[id]) {
              captured = window.__SUNO_CAPTURED_CLIPS__[id];
            } else {
              try {
                const st = localStorage.getItem("suno_captured_clips_store");
                if (st) {
                  const p = JSON.parse(st);
                  if (p && p[id]) captured = p[id];
                }
              } catch(e) {}
            }

            const cleanTitle = clip.title || clip.name || captured?.title || clip.metadata?.prompt?.substring(0, 35) || `Suno_${id.substring(0, 8)}`;
            const audioStreamUrl = captured?.targetUrl || captured?.audio_url || captured?.download_url || clip.download_url || clip.downloadUrl || clip.audio_url || clip.audioUrl || clip.stream_url || clip.streamUrl || clip.source_url || clip.sourceUrl || clip.media_url || clip.mediaUrl || clip.targetUrl || (Array.isArray(clip.audio_urls) && clip.audio_urls[0]) || `https://cdn1.suno.ai/${id}.mp3`;

            collectedMap.set(id, {
              uuid: id,
              title: cleanTitle,
              tags: clip.metadata?.tags || clip.tags || captured?.tags || '',
              prompt: clip.metadata?.prompt || clip.prompt || captured?.prompt || '',
              audioUrl: audioStreamUrl,
              targetUrl: audioStreamUrl,
              bpm: clip.metadata?.bpm || clip.bpm || null,
              key: clip.metadata?.key || clip.key || null,
              duration: clip.duration || clip.metadata?.duration || 180,
              status: clip.status || 'complete'
            });
          };

          // Helper to check if element is inside excluded fixed bottom player, header, nav, or sidebars
          function isInsideExcludedContainer(el) {
            if (!el || !el.closest) return false;
            if (el.closest('header, nav, aside, [class*="sidebar" i], [class*="avatar" i]')) {
              return true;
            }
            if (el.closest('footer, [data-testid*="player" i], [class*="playbar" i], [class*="playback" i], [aria-label*="player" i], [aria-label*="audio" i]')) {
              return true;
            }
            let curr = el;
            while (curr && curr !== document.body && curr !== document.documentElement) {
              try {
                const style = window.getComputedStyle(curr);
                if (style.position === 'fixed') {
                  const rect = curr.getBoundingClientRect();
                  if (rect.bottom >= window.innerHeight - 10 && rect.height > 0 && rect.height <= 140) {
                    return true;
                  }
                }
              } catch(e) {}
              curr = curr.parentElement;
            }
            return false;
          }

          // Helper to extract clip from React Fiber of a DOM element
          function extractClipFromNode(node) {
            if (!node || isInsideExcludedContainer(node)) return null;
            const rKey = Object.keys(node).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance'));
            if (!rKey) return null;
            let curr = node[rKey];
            let d = 0;
            while (curr && d < 25) {
              const p = curr.memoizedProps;
              if (p && typeof p === 'object') {
                const c = p.clip || p.song || p.track || p.item || p.clipData || p.row || p.rowData || p.entity || p.media || p.data || p.entry;
                if (c && typeof c === 'object' && (c.id || c.uuid || c.clip_id)) return c;
              }
              const s = curr.memoizedState;
              if (s && typeof s === 'object') {
                const c = s.clip || s.song || s.track || s.item;
                if (c && typeof c === 'object' && (c.id || c.uuid || c.clip_id)) return c;
              }
              curr = curr.return;
              d++;
            }
            return null;
          }

          // 3. Precision DOM & Visual Row Harvesting (Preserves 100% exact top-to-bottom visual order)
          function harvestVisualRows() {
            const anchors = Array.from(document.querySelectorAll('img[src*="cdn1.suno.ai"], img[src*="image_"], img[src*="image.suno.ai"], img[src*="_next/image"], a[href*="/song/"]'));
            
            // Exclude global player footer, header, navigation, sidebar, and fixed audio bottom player
            const validAnchors = anchors.filter(a => !isInsideExcludedContainer(a));

            // Group into visual rows sorted vertically
            const rowMap = new Map();
            validAnchors.forEach(a => {
              let row = a.closest('[data-testid*="row" i], [data-testid*="song" i], [class*="row" i], [class*="card" i], div[role="row"]');
              if (!row) {
                let p = a.parentElement;
                while (p && p !== document.body && p !== document.documentElement) {
                  if (p.offsetHeight >= 38 && p.offsetHeight <= 170 && p.offsetWidth > 240) {
                    row = p;
                    break;
                  }
                  p = p.parentElement;
                }
              }
              const targetRow = row || a;
              if (isInsideExcludedContainer(targetRow)) return;
              if (!rowMap.has(targetRow)) {
                const rect = targetRow.getBoundingClientRect();
                rowMap.set(targetRow, rect.top + window.scrollY);
              }
            });

            // Sort in exact vertical top-to-bottom order displayed on screen
            const sortedRows = Array.from(rowMap.keys()).sort((r1, r2) => rowMap.get(r1) - rowMap.get(r2));

            for (const row of sortedRows) {
              if (isInsideExcludedContainer(row)) continue;

              const clipFromFiber = extractClipFromNode(row);
              if (clipFromFiber) {
                addClip(clipFromFiber);
                continue;
              }

              const rowChildren = row.querySelectorAll('*');
              let foundFromChild = false;
              for (const child of rowChildren) {
                const c = extractClipFromNode(child);
                if (c) {
                  addClip(c);
                  foundFromChild = true;
                  break;
                }
              }
              if (foundFromChild) continue;

              // Fallback to DOM attributes & text
              const img = row.querySelector('img[src*="cdn1.suno.ai"], img[src*="image_"], img[src*="image.suno.ai"], img[src*="_next/image"]');
              const link = row.querySelector('a[href*="/song/"]');
              let uuid = '';
              if (img && img.src) {
                const m = decodeURIComponent(img.src).match(/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
                if (m && m[1]) uuid = m[1];
              }
              if (!uuid && link && link.href) {
                const m = link.href.match(/\/song\/([a-f0-9-]+)/i);
                if (m && m[1]) uuid = m[1];
              }

              if (uuid) {
                let title = '';
                const titleEl = row.querySelector('[class*="title" i], [class*="Title" i], h3, h4, span[font-weight="bold"], span[class*="bold" i]');
                if (titleEl) title = titleEl.textContent.trim();
                if (!title && link) title = link.textContent.trim();

                let captured = null;
                if (window.__SUNO_CAPTURED_CLIPS__ && window.__SUNO_CAPTURED_CLIPS__[uuid]) {
                  captured = window.__SUNO_CAPTURED_CLIPS__[uuid];
                } else {
                  try {
                    const st = localStorage.getItem("suno_captured_clips_store");
                    if (st) {
                      const parsed = JSON.parse(st);
                      if (parsed && parsed[uuid]) captured = parsed[uuid];
                    }
                  } catch(e) {}
                }

                addClip({
                  id: uuid,
                  title: title || captured?.title || `Suno_${uuid.substring(0, 8)}`,
                  tags: captured?.tags || '',
                  prompt: captured?.prompt || '',
                  audio_url: captured?.targetUrl || captured?.audio_url || captured?.stream_url || `https://cdn1.suno.ai/${uuid}.mp3`
                });
              }
            }
          }

          // Initial visual row harvest
          harvestVisualRows();

          // 4. Scroll Until No Scroll: Continuously scroll down until reaching the true end
          const findScrollContainers = () => {
            const list = [];
            // A. Check ancestors of song rows / links
            const sampleRow = document.querySelector('[data-testid*="row" i], [data-testid*="song" i], a[href*="/song/"]');
            if (sampleRow) {
              let p = sampleRow.parentElement;
              while (p && p !== document.body && p !== document.documentElement) {
                if (p.scrollHeight > p.clientHeight + 30) {
                  if (!list.includes(p)) list.push(p);
                }
                p = p.parentElement;
              }
            }
            // B. Check elements with scroll styling
            document.querySelectorAll('*').forEach(el => {
              try {
                if (el.closest('footer, [class*="player" i], nav, header')) return;
                const style = window.getComputedStyle(el);
                const hasScroll = (style.overflowY === 'auto' || style.overflowY === 'scroll') && el.scrollHeight > el.clientHeight + 40;
                if (hasScroll && !list.includes(el)) list.push(el);
              } catch(e) {}
            });
            if (list.length === 0) list.push(document.documentElement, document.body);
            return list;
          };

          const scrollContainers = findScrollContainers();

          let atBottomStreaks = 0;
          let prevCount = collectedMap.size;
          let noGrowthStreaks = 0;
          const maxSteps = 150; // Deep scan ensuring entire workspace is harvested

          for (let step = 0; step < maxSteps; step++) {
            harvestVisualRows();

            // Check if containers are at the very bottom
            let allAtBottom = true;
            let scrolledAny = false;

            scrollContainers.forEach(c => {
              const maxScroll = c.scrollHeight - c.clientHeight;
              const isAtBottom = maxScroll <= 10 || (c.scrollTop + c.clientHeight >= c.scrollHeight - 25);
              if (!isAtBottom) {
                allAtBottom = false;
              }
              const oldScrollTop = c.scrollTop;
              c.scrollTop = Math.min(c.scrollHeight, c.scrollTop + 800);
              if (c.scrollTop > oldScrollTop) scrolledAny = true;
            });

            // Also scroll window
            const winMax = document.documentElement.scrollHeight - window.innerHeight;
            const winAtBottom = winMax <= 10 || (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 25);
            if (!winAtBottom) allAtBottom = false;
            window.scrollBy(0, 800);

            // Wait for Suno's React virtual DOM & network to render new rows
            await new Promise(r => setTimeout(r, 160));

            harvestVisualRows();

            if (collectedMap.size > prevCount) {
              prevCount = collectedMap.size;
              noGrowthStreaks = 0;
              atBottomStreaks = 0;
            } else {
              noGrowthStreaks++;
            }

            if (allAtBottom) {
              atBottomStreaks++;
              // Extra nudge to bottom for infinite-scroll trigger
              scrollContainers.forEach(c => { c.scrollTop = c.scrollHeight; });
              window.scrollTo(0, document.body.scrollHeight);
              await new Promise(r => setTimeout(r, 220));
              harvestVisualRows();

              if (collectedMap.size > prevCount) {
                prevCount = collectedMap.size;
                atBottomStreaks = 0;
                noGrowthStreaks = 0;
              } else if (atBottomStreaks >= 2) {
                // Reached true bottom and no new tracks loaded: finished!
                break;
              }
            } else if (noGrowthStreaks >= 8 && !scrolledAny) {
              // Reached dead end
              break;
            }
          }

          // Smoothly scroll back to top and do final harvest
          scrollContainers.forEach(c => { c.scrollTop = 0; });
          window.scrollTo(0, 0);
          await new Promise(r => setTimeout(r, 120));
          harvestVisualRows();

          // 5. Smart API Fallback (ONLY if NOT in a filtered view and DOM did not reach target count)
          if (!isFilteredView && (targetSongCount === 0 || collectedMap.size < targetSongCount)) {
            let authHeader = {};
            try {
              if (window.Clerk && window.Clerk.session) {
                const token = await window.Clerk.session.getToken();
                if (token) authHeader = { 'Authorization': `Bearer ${token}` };
              }
            } catch(e) {}

            if (!authHeader.Authorization) {
              try {
                for (let i = 0; i < localStorage.length; i++) {
                  const k = localStorage.key(i);
                  if (k.includes('token') || k.includes('jwt') || k.includes('auth') || k.includes('session')) {
                    const val = localStorage.getItem(k);
                    if (val && val.length > 20 && (val.startsWith('ey') || val.includes('eyJ'))) {
                      const token = val.replace(/^["']|["']$/g, '');
                      authHeader = { 'Authorization': `Bearer ${token}` };
                      break;
                    }
                  }
                }
              } catch (e) {}
            }

            // Extract device-id and browser-token
            let devId = window.__SUNO_DEVICE_ID__ || localStorage.getItem("suno_device_id") || '';
            let bTok = window.__SUNO_BROWSER_TOKEN__ || localStorage.getItem("suno_browser_token") || '';
            if (devId) authHeader['device-id'] = devId;
            if (bTok) authHeader['browser-token'] = bTok;

            const candidateEndpoints = [];
            if (workspaceUuid) {
              candidateEndpoints.push({ name: 'Project Clips 1-Indexed', getUrl: (p) => `https://studio-api-prod.suno.com/api/project_clips/${workspaceUuid}/?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Projects Clips Subroute 1', getUrl: (p) => `https://studio-api-prod.suno.com/api/projects/${workspaceUuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Workspaces Clips 1', getUrl: (p) => `https://studio-api-prod.suno.com/api/workspaces/${workspaceUuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Playlist 1-Indexed', getUrl: (p) => `https://studio-api-prod.suno.com/api/playlist/${workspaceUuid}/?page=${p + 1}` });
            } else {
              candidateEndpoints.push({ name: 'Feed v2 Default', getUrl: (p) => `https://studio-api-prod.suno.com/api/feed/v2?page=${p}` });
            }

            for (const epObj of candidateEndpoints) {
              let endpointWorked = false;
              let consecutiveEmpty = 0;
              let totalPages = 150;

              for (let page = 0; page <= totalPages; page++) {
                const epUrl = epObj.getUrl(page);
                let pageSucceeded = false;

                for (let attempt = 0; attempt < 2; attempt++) {
                  try {
                    const res = await fetch(epUrl, {
                      credentials: 'include',
                      headers: { ...authHeader }
                    });

                    if (res.status === 429) {
                      await new Promise(r => setTimeout(r, 450));
                      continue;
                    }

                    if (res.ok) {
                      const data = await res.json();
                      let list = [];
                      if (data.project_clips && Array.isArray(data.project_clips)) {
                        list = data.project_clips.map(p => p.clip || p).filter(Boolean);
                      } else if (data.playlist_clips && Array.isArray(data.playlist_clips)) {
                        list = data.playlist_clips.map(p => p.clip || p).filter(Boolean);
                      } else if (data.clips && Array.isArray(data.clips)) {
                        list = data.clips;
                      } else if (Array.isArray(data)) {
                        list = data.map(item => item.clip || item).filter(Boolean);
                      }

                      if (data.name && (!wsName || wsName === 'My Workspace')) wsName = data.name;
                      if (data.title && (!wsName || wsName === 'My Workspace')) wsName = data.title;
                      if (data.num_pages && typeof data.num_pages === 'number') {
                        totalPages = Math.min(150, data.num_pages + 1);
                      }
                      if (data.total_clips && typeof data.total_clips === 'number' && data.total_clips > targetSongCount && !isFilteredView) {
                        targetSongCount = data.total_clips;
                      }

                      if (list && list.length > 0) {
                        list.forEach(addClip);
                        pageSucceeded = true;
                        endpointWorked = true;
                        consecutiveEmpty = 0;
                      }
                      break;
                    }
                  } catch (err) {
                    await new Promise(r => setTimeout(r, 200));
                  }
                }

                if (!pageSucceeded) {
                  consecutiveEmpty++;
                  if (consecutiveEmpty >= 2) break;
                }

                if (targetSongCount > 0 && collectedMap.size >= targetSongCount) break;
              }

              if (endpointWorked) break;
            }
          }

          // 6. Extract Artist / Profile Name from Suno
          let scannedArtist = '';
          try {
            if (window.Clerk && window.Clerk.user) {
              scannedArtist = window.Clerk.user.username || window.Clerk.user.fullName || window.Clerk.user.firstName || '';
            }
            if (!scannedArtist) {
              const pEl = document.querySelector('[data-testid="user-profile"], [class*="profile-name"], [class*="username"], header a[href^="/@"], a[href^="/@"]');
              if (pEl) {
                scannedArtist = pEl.textContent.trim().replace(/^@/, '');
              }
            }
          } catch(e) {}

          let finalItems = Array.from(collectedMap.values());

          return { 
            items: finalItems, 
            wsName, 
            scannedArtist,
            isFilteredView,
            targetSongCount,
            workspaceUuid
          };
        }
      });

      if (results && results[0] && results[0].result) {
        let { items, wsName, scannedArtist, isFilteredView, targetSongCount, workspaceUuid } = results[0].result;
        if (wsName) {
          currentWorkspaceName = wsName;
          if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${wsName}`;
        }
        if (scannedArtist && scannedArtist.trim()) {
          const art = scannedArtist.trim();
          if (distroArtistName && (!distroArtistName.value || distroArtistName.value === 'LO')) {
            distroArtistName.value = art;
          }
          if (customArtistInput && (!customArtistInput.value || customArtistInput.value === 'LO')) {
            customArtistInput.value = art;
          }
        }

        detectedTracks = items.map(t => {
          const isDownloaded = downloadedUuidSet.has(t.uuid);
          const cleanTitle = (t.title && t.title.trim() && !t.title.startsWith('Suno_')) ? t.title.trim() : (t.prompt ? t.prompt.substring(0, 35) : `Suno_${t.uuid ? t.uuid.substring(0, 8) : 'Track'}`);
          const streamUrl = t.audioUrl || t.targetUrl || `https://cdn1.suno.ai/${t.uuid}.mp3`;
          return {
            uuid: t.uuid,
            title: cleanTitle,
            tags: t.tags || '',
            prompt: t.prompt || '',
            audioUrl: streamUrl,
            targetUrl: streamUrl,
            bpm: t.bpm || null,
            key: t.key || null,
            duration: t.duration || 180,
            status: t.status || 'complete',
            isDownloaded,
            selected: !isDownloaded
          };
        });

        const newCount = detectedTracks.filter(t => !t.isDownloaded).length;
        const savedCount = detectedTracks.filter(t => t.isDownloaded).length;
        if (scanStatus) {
          const filterTag = isFilteredView ? ' (Active Filtered View)' : '';
          scanStatus.textContent = `⚡ Ready! ${items.length} total tracks (${newCount} new ready for download)${filterTag}`;
        }
        if (distroAlbumTitle && (!distroAlbumTitle.value || distroAlbumTitle.value === 'Studio Masterpiece Vol 1')) {
          distroAlbumTitle.value = currentWorkspaceName;
        }
        try {
          const recordedTotal = (targetSongCount > 0) ? targetSongCount : items.length;
          updateWorkspaceStats(currentWorkspaceName, recordedTotal, savedCount, workspaceUuid || '');
        } catch(e) {}
        try {
          enrichTrackMetadata(detectedTracks);
        } catch(e) {}
        try {
          renderWorkspacesHub();
        } catch(e) {}
      } else {
        if (detectedTracks.length === 0) {
          if (scanStatus) scanStatus.textContent = 'No tracks found. Make sure Suno.com is open!';
        }
      }
    } catch (err) {
      console.log('[Smart Scan Note]', err.message);
      if (scanStatus) scanStatus.textContent = 'Scan note: ' + err.message;
    } finally {
      if (smartScanBtn) smartScanBtn.disabled = false;
      renderTrackList();
    }
  }

  if (smartScanBtn) smartScanBtn.addEventListener('click', runSmartScan);

  // Pro Resampling & PCM WAV Encoder Engine with Smart Silence Trimming, Normalization & Embedded Metadata
  async function renderWavBuffer(arrayBuffer, targetSampleRate = 48000, trackMeta = {}) {
    const decodeCtx = new (window.AudioContext || window.webkitAudioContext)();
    let decoded;
    try {
      decoded = await decodeCtx.decodeAudioData(arrayBuffer);
    } finally {
      await decodeCtx.close();
    }

    const isBypassEnabled = bypassCoverUploadCb && bypassCoverUploadCb.checked;
    const isAutoMaster = autoMasterCb && autoMasterCb.checked;

    // Detect silence offset and peak level for mastering
    let startOffsetSec = 0;
    let gainMultiplier = 1.0;

    if (isAutoMaster) {
      const chData = decoded.getChannelData(0);
      const threshold = 0.0025; // ~ -52dB
      const maxScanSamples = Math.min(chData.length, Math.floor(decoded.sampleRate * 3.5)); // Scan first 3.5s
      
      for (let s = 0; s < maxScanSamples; s++) {
        if (Math.abs(chData[s]) > threshold) {
          startOffsetSec = Math.max(0, (s - 120) / decoded.sampleRate);
          break;
        }
      }

      // Calculate peak volume across the song for -0.1dB normalization
      let maxPeak = 0.001;
      const step = 8; // fast sampling
      for (let s = Math.floor(startOffsetSec * decoded.sampleRate); s < chData.length; s += step) {
        const val = Math.abs(chData[s]);
        if (val > maxPeak) maxPeak = val;
      }
      // Target -0.1 dB (0.98 amplitude), cap gain between 0.8x and 2.5x
      gainMultiplier = Math.max(0.8, Math.min(2.5, 0.98 / maxPeak));
    }

    if (trackMeta.isUploadScramble) {
      try {
        const duration = Math.max(1, decoded.duration - startOffsetSec);
        const strength = (scrambleStrengthSelect ? scrambleStrengthSelect.value : 'extreme') || 'extreme';
        
        // Anti-Copyright DSP tuning parameters proven to bypass ACRCloud / Suno matching
        let baseRate = 1.075; // 7.5% tempo & pitch shift
        let silenceDuration = 0.35; // 350ms pre-roll offset
        let hpCutoff = 48; // Highpass filter to strip sub-rumble fingerprint
        let notchFreq = 2400; // Notch vocal formant fingerprint
        let notchGain = -4.5;
        let highShelfGain = 2.5;

        if (strength === 'aggressive') {
          baseRate = 1.05; // 5% shift
          silenceDuration = 0.22;
          notchGain = -3.0;
          highShelfGain = 1.8;
        } else if (strength === 'moderate') {
          baseRate = 1.03; // 3% shift
          silenceDuration = 0.12;
          notchGain = -1.5;
          highShelfGain = 1.0;
        }

        const totalDuration = (duration / baseRate) + silenceDuration + 0.5;

        const offlineCtx = new OfflineAudioContext(
          2, // Stereo output
          Math.ceil(totalDuration * targetSampleRate),
          targetSampleRate
        );

        const src = offlineCtx.createBufferSource();
        src.buffer = decoded;
        src.playbackRate.setValueAtTime(baseRate, 0);

        // 1. Highpass filter to eliminate sub-acoustic fingerprint
        const hpFilter = offlineCtx.createBiquadFilter();
        hpFilter.type = 'highpass';
        hpFilter.frequency.setValueAtTime(hpCutoff, 0);

        // 2. Peaking notch filter to reshape primary vocal resonance peaks
        const notchFilter = offlineCtx.createBiquadFilter();
        notchFilter.type = 'peaking';
        notchFilter.frequency.setValueAtTime(notchFreq, 0);
        notchFilter.Q.setValueAtTime(1.6, 0);
        notchFilter.gain.setValueAtTime(notchGain, 0);

        // 3. Highshelf filter to alter high-frequency spectral contour
        const hsFilter = offlineCtx.createBiquadFilter();
        hsFilter.type = 'highshelf';
        hsFilter.frequency.setValueAtTime(8000, 0);
        hsFilter.gain.setValueAtTime(highShelfGain, 0);

        // 4. Subtle LFO micro-modulation to break static hash alignment
        const lfo = offlineCtx.createOscillator();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.035, 0);

        const lfoGain = offlineCtx.createGain();
        lfoGain.gain.setValueAtTime(0.012, 0);

        lfo.connect(lfoGain);
        lfoGain.connect(src.playbackRate);

        const masterGain = offlineCtx.createGain();
        masterGain.gain.setValueAtTime(gainMultiplier, 0);

        // Connect complete DSP chain
        src.connect(hpFilter);
        hpFilter.connect(notchFilter);
        notchFilter.connect(hsFilter);
        hsFilter.connect(masterGain);
        masterGain.connect(offlineCtx.destination);

        lfo.start(0);
        src.start(silenceDuration, startOffsetSec);

        const processedBuffer = await offlineCtx.startRendering();
        return bufferToWav(processedBuffer, trackMeta);
      } catch (scrambleErr) {
        console.warn("[Extreme Download Scrambler Failed, falling back to standard render]", scrambleErr);
      }
    }

    // Standard High Quality Resampling with Normalization
    const duration = Math.max(1, decoded.duration - startOffsetSec);
    const offlineCtx = new OfflineAudioContext(
      decoded.numberOfChannels,
      Math.ceil(duration * targetSampleRate),
      targetSampleRate
    );
    const src = offlineCtx.createBufferSource();
    src.buffer = decoded;
    
    const masterGain = offlineCtx.createGain();
    masterGain.gain.setValueAtTime(gainMultiplier, 0);
    src.connect(masterGain);

    let lastNode = masterGain;

    // Apply 5-Band Studio Mastering Rack to offline rendered WAV if enabled
    const isBurnMasteringEq = burnEqWavCb ? burnEqWavCb.checked : true;
    if (isBurnMasteringEq && isEqActive) {
      const f60 = offlineCtx.createBiquadFilter();
      f60.type = 'lowshelf';
      f60.frequency.setValueAtTime(60, 0);
      f60.gain.setValueAtTime(currentEqGains[60] || 0, 0);

      const f250 = offlineCtx.createBiquadFilter();
      f250.type = 'peaking';
      f250.frequency.setValueAtTime(250, 0);
      f250.Q.setValueAtTime(1.4, 0);
      f250.gain.setValueAtTime(currentEqGains[250] || 0, 0);

      const f1000 = offlineCtx.createBiquadFilter();
      f1000.type = 'peaking';
      f1000.frequency.setValueAtTime(1000, 0);
      f1000.Q.setValueAtTime(1.2, 0);
      f1000.gain.setValueAtTime(currentEqGains[1000] || 0, 0);

      const f4000 = offlineCtx.createBiquadFilter();
      f4000.type = 'peaking';
      f4000.frequency.setValueAtTime(4000, 0);
      f4000.Q.setValueAtTime(1.4, 0);
      f4000.gain.setValueAtTime(currentEqGains[4000] || 0, 0);

      const f12000 = offlineCtx.createBiquadFilter();
      f12000.type = 'highshelf';
      f12000.frequency.setValueAtTime(12000, 0);
      f12000.gain.setValueAtTime(currentEqGains[12000] || 0, 0);

      lastNode.connect(f60);
      f60.connect(f250);
      f250.connect(f1000);
      f1000.connect(f4000);
      f4000.connect(f12000);
      f12000.connect(offlineCtx.destination);
    } else {
      lastNode.connect(offlineCtx.destination);
    }

    src.start(0, startOffsetSec);
    
    const finalBuffer = await offlineCtx.startRendering();
    return bufferToWav(finalBuffer, trackMeta);
  }

  function bufferToWav(buf, trackMeta = {}) {
    const ch = buf.numberOfChannels;
    const rate = buf.sampleRate;
    const bitDepth = parseInt(bitDepthSelect ? bitDepthSelect.value : '24') || 24;
    const bytesPerSample = bitDepth === 24 ? 3 : 2;
    const blockAlign = ch * bytesPerSample;
    const dataLen = buf.length * ch * bytesPerSample;

    // Build LIST INFO metadata chunk if enabled
    let listChunkBytes = [];
    const isEmbedMetadata = embedMetadataCb && embedMetadataCb.checked;

    if (isEmbedMetadata) {
      const tags = [];
      const cleanSongTitle = sanitizeMetadata(trackMeta.title, 'Master Recording');
      if (cleanSongTitle) tags.push({ id: 'INAM', val: cleanSongTitle });
      
      const customArtist = sanitizeMetadata(customArtistInput ? customArtistInput.value.trim() : '', '');
      if (customArtist) {
        tags.push({ id: 'IART', val: customArtist });
      }

      const cleanAlbum = sanitizeMetadata(currentWorkspaceName, 'Studio Master');
      if (cleanAlbum) tags.push({ id: 'IPRD', val: cleanAlbum });

      let tagStr = sanitizeMetadata(trackMeta.tags, '');
      if (trackMeta.key) tagStr = tagStr ? `${tagStr}, Key: ${trackMeta.key}` : `Key: ${trackMeta.key}`;
      if (tagStr) tags.push({ id: 'IGNR', val: tagStr.substring(0, 100) });

      let commentStr = sanitizeMetadata(trackMeta.prompt, '');
      if (trackMeta.bpm) commentStr = commentStr ? `BPM: ${trackMeta.bpm} | ${commentStr}` : `BPM: ${trackMeta.bpm}`;
      if (commentStr) tags.push({ id: 'ICMT', val: commentStr.substring(0, 500) });

      tags.push({ id: 'ICRD', val: '2026' });

      let infoData = [];
      // 'INFO' type tag
      for (let i = 0; i < 4; i++) infoData.push('INFO'.charCodeAt(i));

      tags.forEach(t => {
        const utf8Bytes = Array.from(new TextEncoder().encode(t.val));
        let valBytes = utf8Bytes.concat([0]); // Null terminator
        if (valBytes.length % 2 !== 0) valBytes.push(0); // Word align

        // Tag ID (4 bytes)
        for (let i = 0; i < 4; i++) infoData.push(t.id.charCodeAt(i));
        // Tag Size (4 bytes uint32 le)
        const sz = valBytes.length;
        infoData.push(sz & 0xff, (sz >> 8) & 0xff, (sz >> 16) & 0xff, (sz >> 24) & 0xff);
        // Tag Data in UTF-8
        infoData = infoData.concat(valBytes);
      });

      // 'LIST' header
      for (let i = 0; i < 4; i++) listChunkBytes.push('LIST'.charCodeAt(i));
      const listLen = infoData.length;
      listChunkBytes.push(listLen & 0xff, (listLen >> 8) & 0xff, (listLen >> 16) & 0xff, (listLen >> 24) & 0xff);
      listChunkBytes = listChunkBytes.concat(infoData);
    }

    const total = 44 + dataLen + listChunkBytes.length;
    const ab = new ArrayBuffer(total);
    const v = new DataView(ab);

    const writeStr = (o, s) => {
      for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i));
    };
    writeStr(0, 'RIFF');
    v.setUint32(4, total - 8, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true); // PCM
    v.setUint16(22, ch, true);
    v.setUint32(24, rate, true);
    v.setUint32(28, rate * blockAlign, true);
    v.setUint16(32, blockAlign, true);
    v.setUint16(34, bitDepth, true); // 16-bit or 24-bit
    writeStr(36, 'data');
    v.setUint32(40, dataLen, true);

    let off = 44;
    for (let i = 0; i < buf.length; i++) {
      for (let c = 0; c < ch; c++) {
        const s = Math.max(-1, Math.min(1, buf.getChannelData(c)[i]));
        if (bitDepth === 24) {
          const val = s < 0 ? Math.round(s * 0x800000) : Math.round(s * 0x7FFFFF);
          v.setUint8(off, val & 0xFF);
          v.setUint8(off + 1, (val >> 8) & 0xFF);
          v.setUint8(off + 2, (val >> 16) & 0xFF);
          off += 3;
        } else {
          v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
          off += 2;
        }
      }
    }

    if (listChunkBytes.length > 0) {
      const u8 = new Uint8Array(ab);
      u8.set(listChunkBytes, off);
    }

    return new Blob([ab], { type: 'audio/wav' });
  }

  function triggerBlobDownload(blob, filepath) {
    const blobUrl = URL.createObjectURL(blob);
    
    if (chrome.downloads && chrome.downloads.download) {
      chrome.downloads.download({
        url: blobUrl,
        filename: filepath,
        saveAs: false
      }, () => {
        if (chrome.runtime.lastError) {
          fallbackAnchorDownload(blobUrl, filepath.split('/').pop());
        } else {
          setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
        }
      });
    } else {
      fallbackAnchorDownload(blobUrl, filepath.split('/').pop());
    }
  }

  function fallbackAnchorDownload(blobUrl, filename) {
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  }

  function showRedownloadAlert({ title, message, newCount = 0, savedCount = 0, totalCount = 0, isSingle = false }) {
    return new Promise((resolve) => {
      if (!redownloadModal) {
        resolve('all');
        return;
      }

      if (modalTitle) modalTitle.textContent = title || 'Re-Download Alert';
      if (modalMsg) modalMsg.textContent = message || 'Notice: Selected tracks are already saved in your library.';

      if (isSingle) {
        if (modalStats) modalStats.style.display = 'none';
        if (modalOnlyNewBtn) modalOnlyNewBtn.style.display = 'none';
        if (modalConfirmAllBtn) modalConfirmAllBtn.innerHTML = '🔄 Yes, Re-Download Track';
      } else {
        if (modalStats) {
          modalStats.style.display = (newCount > 0 && savedCount > 0) ? 'flex' : 'none';
          if (modalStatNew) modalStatNew.textContent = newCount;
          if (modalStatSaved) modalStatSaved.textContent = savedCount;
        }
        if (modalOnlyNewBtn) {
          modalOnlyNewBtn.style.display = (newCount > 0 && savedCount > 0) ? 'block' : 'none';
          if (modalNewCountBtn) modalNewCountBtn.textContent = newCount;
        }
        if (modalConfirmAllBtn) {
          if (modalAllCountBtn) modalAllCountBtn.textContent = totalCount;
          modalConfirmAllBtn.innerHTML = `🔄 Yes, Re-Download All (${totalCount})`;
        }
      }

      redownloadModal.style.display = 'flex';

      const cleanup = () => {
        redownloadModal.style.display = 'none';
        if (modalCloseBtn) modalCloseBtn.onclick = null;
        if (modalCancelBtn) modalCancelBtn.onclick = null;
        if (modalConfirmAllBtn) modalConfirmAllBtn.onclick = null;
        if (modalOnlyNewBtn) modalOnlyNewBtn.onclick = null;
      };

      if (modalCloseBtn) {
        modalCloseBtn.onclick = () => {
          cleanup();
          resolve('cancel');
        };
      }
      if (modalCancelBtn) {
        modalCancelBtn.onclick = () => {
          cleanup();
          resolve('cancel');
        };
      }
      if (modalConfirmAllBtn) {
        modalConfirmAllBtn.onclick = () => {
          cleanup();
          resolve('all');
        };
      }
      if (modalOnlyNewBtn) {
        modalOnlyNewBtn.onclick = () => {
          cleanup();
          resolve('only_new');
        };
      }
    });
  }

  function isValidAudioBuffer(buf) {
    if (!buf || !(buf instanceof ArrayBuffer) || buf.byteLength < 4096) return false;
    const bytes = new Uint8Array(buf.slice(0, 64));
    let headerStr = '';
    for (let i = 0; i < Math.min(bytes.length, 32); i++) {
      headerStr += String.fromCharCode(bytes[i]);
    }
    headerStr = headerStr.toLowerCase();
    // Immediate rejection of XML error documents or HTML error pages
    if (
      headerStr.includes('<?xml') ||
      headerStr.includes('<html') ||
      headerStr.includes('<!doctype') ||
      headerStr.includes('<error') ||
      headerStr.includes('<accessdenied')
    ) {
      return false;
    }
    // Check ID3 (MP3)
    if (bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) return true;
    // Check MP3 Frame Sync (0xFF && (0xE0 or 0xF0))
    if (bytes[0] === 0xFF && (bytes[1] & 0xE0) === 0xE0) return true;
    // Check RIFF / WAVE (WAV)
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46) return true;
    // Check ftyp (M4A/AAC)
    if (bytes[4] === 0x66 && bytes[5] === 0x74 && bytes[6] === 0x79 && bytes[7] === 0x70) return true;
    // Check FLAC
    if (bytes[0] === 0x66 && bytes[1] === 0x4C && bytes[2] === 0x61 && bytes[3] === 0x43) return true;
    // Check OGG
    if (bytes[0] === 0x4F && bytes[1] === 0x67 && bytes[2] === 0x67 && bytes[3] === 0x53) return true;
    // Fallback: if size > 24KB and does not start with XML/HTML tag '<', assume audio stream
    if (buf.byteLength > 24576 && bytes[0] !== 0x3C) return true;
    return false;
  }

  async function resolveFreshAudioUrl(uuid) {
    if (!uuid) return null;
    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) return null;
      const res = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        args: [uuid],
        func: async (id) => {
          try {
            // 1. Check in-memory captured clips from content.js
            if (window.__SUNO_CAPTURED_CLIPS__ && window.__SUNO_CAPTURED_CLIPS__[id]) {
              const cap = window.__SUNO_CAPTURED_CLIPS__[id];
              const capUrl = cap.download_url || cap.downloadUrl || cap.audio_url || cap.audioUrl || cap.stream_url || cap.streamUrl || cap.targetUrl || cap.source_url;
              if (capUrl && typeof capUrl === 'string' && capUrl.startsWith('http')) return capUrl;
            }

            // 2. Check localStorage captured clips store
            try {
              const st = localStorage.getItem("suno_captured_clips_store");
              if (st) {
                const store = JSON.parse(st);
                if (store && store[id]) {
                  const sUrl = store[id].download_url || store[id].downloadUrl || store[id].audio_url || store[id].audioUrl || store[id].targetUrl || store[id].stream_url;
                  if (sUrl && typeof sUrl === 'string' && sUrl.startsWith('http')) return sUrl;
                }
              }
            } catch(e) {}

            // 3. Check React Fiber on DOM elements matching this track id
            try {
              const matchedEls = Array.from(document.querySelectorAll(`[data-testid*="song" i], [data-testid*="row" i], div[role="row"], a[href*="${id}"], img[src*="${id}"]`));
              for (const el of matchedEls) {
                const rKey = Object.keys(el).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance'));
                if (!rKey) continue;
                let curr = el[rKey];
                let d = 0;
                while (curr && d < 25) {
                  const p = curr.memoizedProps;
                  if (p && typeof p === 'object') {
                    const c = p.clip || p.song || p.track || p.item || p.clipData || p.row || p.rowData || p.entity || p.media || p.data || p.entry;
                    if (c && typeof c === 'object' && (c.id === id || c.uuid === id || c.clip_id === id)) {
                      const u = c.download_url || c.downloadUrl || c.audio_url || c.audioUrl || c.stream_url || c.streamUrl || c.source_url || c.sourceUrl || c.media_url || c.mediaUrl || c.targetUrl || (Array.isArray(c.audio_urls) && c.audio_urls[0]);
                      if (u && typeof u === 'string' && u.startsWith('http')) return u;
                    }
                  }
                  const s = curr.memoizedState;
                  if (s && typeof s === 'object') {
                    const c = s.clip || s.song || s.track || s.item;
                    if (c && typeof c === 'object' && (c.id === id || c.uuid === id || c.clip_id === id)) {
                      const u = c.download_url || c.downloadUrl || c.audio_url || c.audioUrl || c.stream_url || c.streamUrl || c.source_url || c.sourceUrl || c.targetUrl || (Array.isArray(c.audio_urls) && c.audio_urls[0]);
                      if (u && typeof u === 'string' && u.startsWith('http')) return u;
                    }
                  }
                  curr = curr.return;
                  d++;
                }
              }
            } catch(e) {}

            // 4. Check React Fiber on main workspace containers for clip list in props
            try {
              const containers = Array.from(document.querySelectorAll('main, [class*="workspace" i], [class*="playlist" i], [class*="feed" i], div[role="main"]'));
              for (const cont of containers) {
                const rKey = Object.keys(cont).find(k => k.startsWith('__reactFiber') || k.startsWith('__reactInternalInstance'));
                if (!rKey) continue;
                let curr = cont[rKey];
                let d = 0;
                while (curr && d < 30) {
                  const p = curr.memoizedProps;
                  if (p && typeof p === 'object') {
                    const items = p.clips || p.songs || p.items || p.tracks || p.playlist_clips || p.project_clips;
                    if (Array.isArray(items)) {
                      for (const it of items) {
                        const c = it.clip || it.song || it;
                        if (c && (c.id === id || c.uuid === id || c.clip_id === id)) {
                          const u = c.download_url || c.downloadUrl || c.audio_url || c.audioUrl || c.stream_url || c.streamUrl || c.source_url || c.sourceUrl || c.targetUrl || (Array.isArray(c.audio_urls) && c.audio_urls[0]);
                          if (u && typeof u === 'string' && u.startsWith('http')) return u;
                        }
                      }
                    }
                  }
                  curr = curr.return;
                  d++;
                }
              }
            } catch(e) {}

            // 5. Extract authentication headers from all available stores
            let authHeader = {};
            if (window.__SUNO_AUTH_HEADER__) {
              authHeader = { 'Authorization': window.__SUNO_AUTH_HEADER__ };
            }
            if (!authHeader.Authorization) {
              const savedAuth = localStorage.getItem("suno_auth_header");
              if (savedAuth) authHeader = { 'Authorization': savedAuth };
            }
            if (!authHeader.Authorization) {
              const savedTok = localStorage.getItem("suno_bearer_token");
              if (savedTok) authHeader = { 'Authorization': `Bearer ${savedTok.replace(/^["']|["']$/g, '')}` };
            }
            if (!authHeader.Authorization && window.Clerk && window.Clerk.session) {
              try {
                const token = await window.Clerk.session.getToken();
                if (token) authHeader = { 'Authorization': `Bearer ${token}` };
              } catch(e) {}
            }
            if (!authHeader.Authorization) {
              try {
                const m = document.cookie.match(/(?:^|;\s*)__session=([^;]+)/);
                if (m) {
                  const sessVal = decodeURIComponent(m[1]).replace(/^["']|["']$/g, '');
                  if (sessVal && (sessVal.startsWith('ey') || sessVal.includes('eyJ'))) {
                    authHeader = { 'Authorization': `Bearer ${sessVal}` };
                  }
                }
              } catch(e) {}
            }
            if (!authHeader.Authorization) {
              for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k.includes('token') || k.includes('jwt') || k.includes('auth') || k.includes('clerk')) {
                  const val = localStorage.getItem(k);
                  if (val && val.length > 20 && (val.startsWith('ey') || val.includes('eyJ'))) {
                    authHeader = { 'Authorization': `Bearer ${val.replace(/^["']|["']$/g, '')}` };
                    break;
                  }
                }
              }
            }

            // Extract device-id and generate browser-token
            let deviceId = window.__SUNO_DEVICE_ID__ || localStorage.getItem("suno_device_id") || '';
            if (!deviceId) {
              try {
                const match = document.cookie.match(/(?:^|;\s*)(?:__client_id|deviceId|ajs_anonymous_id)=([^;]+)/);
                if (match) deviceId = decodeURIComponent(match[1]).replace(/^["']|["']$/g, '');
              } catch(e) {}
            }

            let browserToken = window.__SUNO_BROWSER_TOKEN__ || localStorage.getItem("suno_browser_token") || '';
            if (!browserToken) {
              try {
                browserToken = JSON.stringify({ token: btoa(JSON.stringify({ timestamp: Date.now() })) });
              } catch(e) {}
            }

            const requestHeaders = { ...authHeader };
            if (browserToken) requestHeaders['browser-token'] = browserToken;
            if (deviceId) requestHeaders['device-id'] = deviceId;

            // 6. Query Suno production endpoints with authentication
            const endpoints = [
              `https://studio-api-prod.suno.com/api/download/clip/${id}?format=mp3`,
              `https://studio-api-prod.suno.com/api/feed/v2?ids=${id}`,
              `https://studio-api-prod.suno.com/api/feed/?ids=${id}`,
              `https://studio-api-prod.suno.com/api/clip/${id}`,
              `/api/feed/v2?ids=${id}`,
              `${window.location.origin}/api/feed/v2?ids=${id}`
            ];

            for (const ep of endpoints) {
              try {
                const r = await fetch(ep, { credentials: 'include', headers: requestHeaders });
                if (r.ok) {
                  const data = await r.json();
                  if (data && typeof data === 'object') {
                    const dUrl = data.download_url || data.url || (data.data && data.data.download_url);
                    if (dUrl && typeof dUrl === 'string' && dUrl.startsWith('http')) return dUrl;
                  }
                  const clips = Array.isArray(data) ? data : (data.clips || data.items || (data.clip ? [data.clip] : [data]));
                  if (clips && clips.length > 0) {
                    const c = clips[0];
                    const url = c.download_url || c.downloadUrl || c.audio_url || c.audioUrl || c.stream_url || c.streamUrl || c.targetUrl || c.source_url || (Array.isArray(c.audio_urls) && c.audio_urls[0]);
                    if (url && typeof url === 'string' && url.startsWith('http')) return url;
                  }
                }
              } catch(e) {}
            }

            // 7. Check DOM audio elements or links
            const audioEl = document.querySelector(`audio[src*="${id}"]`);
            if (audioEl && audioEl.src) return audioEl.src;
          } catch(e) {}
          return null;
        }
      });
      if (res && res[0] && res[0].result) return res[0].result;
    } catch(e) {}
    return null;
  }

  async function robustFetchAudio(track, retryCount = 0) {
    const trackName = track.title || track.uuid || 'Track';
    logStudio(`[${trackName}] 🔍 Resolving audio stream...`, 'info');

    let freshUrl = null;
    if (track.uuid) {
      try {
        freshUrl = await resolveFreshAudioUrl(track.uuid);
        if (freshUrl) {
          track.audioUrl = freshUrl;
          track.targetUrl = freshUrl;
          logStudio(`[${trackName}] 🌐 Live stream URL resolved from Suno API`, 'cyan');
        }
      } catch(e) {}
    }

    const candidateUrls = [
      freshUrl,
      track.targetUrl,
      track.audioUrl,
      track.uuid ? `https://cdn1.suno.ai/${track.uuid}.mp3` : null,
      track.uuid ? `https://cdn2.suno.ai/${track.uuid}.mp3` : null
    ].filter(u => typeof u === 'string' && u.startsWith('http') && !u.includes('audiopipe.suno.ai/?item_id') && !u.includes('audiopipe.suno.ai/?clip_id'));

    const uniqueUrls = Array.from(new Set(candidateUrls));
    let lastError = null;

    // Stage 1: Direct fetch candidate URLs from popup context
    for (const u of uniqueUrls) {
      try {
        logStudio(`[${trackName}] 📡 Connecting to stream: ${u.substring(0, 60)}...`, 'info');
        const response = await fetch(u, { mode: 'cors' });
        const cType = (response.headers.get('content-type') || '').toLowerCase();
        
        // Reject XML/HTML error documents immediately
        if (cType.includes('xml') || cType.includes('html')) {
          logStudio(`[${trackName}] ⚠️ Rejected non-audio stream response (${cType || 'text/xml'})`, 'warn');
          continue;
        }

        if (response.ok) {
          const buf = await response.arrayBuffer();
          if (isValidAudioBuffer(buf)) {
            const sizeMb = (buf.byteLength / (1024 * 1024)).toFixed(2);
            logStudio(`[${trackName}] ✅ Valid audio buffer acquired (${sizeMb} MB)`, 'success');
            return buf;
          } else {
            logStudio(`[${trackName}] ⚠️ Buffer payload was not valid audio (${buf.byteLength} bytes)`, 'warn');
          }
        } else if (response.status === 429) {
          await new Promise(r => setTimeout(r, 600));
        }
      } catch (err) {
        lastError = err;
      }
    }

    // Stage 2: In-tab authenticated fetch via Suno tab context (uses tab cookies & session)
    if (track.uuid) {
      try {
        logStudio(`[${trackName}] 🔄 Executing in-tab stream pipeline via Suno tab session...`, 'cyan');
        const tab = await getTargetSunoTab();
        if (tab && tab.id) {
          const tabResults = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            world: "MAIN",
            args: [track.uuid, uniqueUrls],
            func: async (uuid, urls) => {
              function isInvalidHeader(str) {
                const s = str.substring(0, 60).toLowerCase();
                return s.includes('<?xml') || s.includes('<html') || s.includes('<!doctype') || s.includes('<error');
              }

              function blobToDataUrl(blob) {
                return new Promise((resolve) => {
                  const reader = new FileReader();
                  reader.onloadend = () => resolve(reader.result);
                  reader.onerror = () => resolve(null);
                  reader.readAsDataURL(blob);
                });
              }

              // 1. Try candidate URLs: first without credentials (to avoid wildcard CORS conflict), then with credentials
              for (const u of urls) {
                try {
                  let res = null;
                  try {
                    res = await fetch(u);
                  } catch(e1) {
                    try {
                      res = await fetch(u, { credentials: 'include' });
                    } catch(e2) {}
                  }
                  if (!res || !res.ok) continue;

                  const cType = (res.headers.get('content-type') || '').toLowerCase();
                  if (cType.includes('xml') || cType.includes('html')) continue;

                  const blob = await res.blob();
                  if (blob && blob.size > 4096) {
                    const snippet = await blob.slice(0, 100).text();
                    if (isInvalidHeader(snippet)) continue;

                    const dataUrl = await blobToDataUrl(blob);
                    if (dataUrl) return dataUrl;
                  }
                } catch(e) {}
              }

              // Extract auth headers for live endpoint requests
              let authHeader = {};
              if (window.__SUNO_AUTH_HEADER__) {
                authHeader = { 'Authorization': window.__SUNO_AUTH_HEADER__ };
              } else {
                const sAuth = localStorage.getItem("suno_auth_header");
                if (sAuth) authHeader = { 'Authorization': sAuth };
                else {
                  const sTok = localStorage.getItem("suno_bearer_token");
                  if (sTok) authHeader = { 'Authorization': `Bearer ${sTok.replace(/^["']|["']$/g, '')}` };
                  else if (window.Clerk?.session) {
                    try {
                      const t = await window.Clerk.session.getToken();
                      if (t) authHeader = { 'Authorization': `Bearer ${t}` };
                    } catch(e) {}
                  } else {
                    try {
                      const m = document.cookie.match(/(?:^|;\s*)__session=([^;]+)/);
                      if (m) {
                        const sess = decodeURIComponent(m[1]).replace(/^["']|["']$/g, '');
                        if (sess.startsWith('ey')) authHeader = { 'Authorization': `Bearer ${sess}` };
                      }
                    } catch(e) {}
                  }
                }
              }

              let devId = window.__SUNO_DEVICE_ID__ || localStorage.getItem("suno_device_id") || '';
              let bTok = window.__SUNO_BROWSER_TOKEN__ || localStorage.getItem("suno_browser_token") || '';
              if (devId) authHeader['device-id'] = devId;
              if (bTok) authHeader['browser-token'] = bTok;

              // 2. Direct tab session query to official download and feed endpoints
              try {
                const epList = [
                  `https://studio-api-prod.suno.com/api/download/clip/${uuid}?format=mp3`,
                  `https://studio-api-prod.suno.com/api/download/clip/${uuid}?format=wav`,
                  `https://studio-api-prod.suno.com/api/feed/v2?ids=${uuid}`,
                  `https://studio-api-prod.suno.com/api/feed/?ids=${uuid}`
                ];
                for (const ep of epList) {
                  try {
                    const dlRes = await fetch(ep, { credentials: 'include', headers: authHeader });
                    if (dlRes && dlRes.ok) {
                      const dlData = await dlRes.json();
                      let targetUrl = dlData.download_url || dlData.url || (dlData.clip && (dlData.clip.audio_url || dlData.clip.stream_url));
                      if (!targetUrl && Array.isArray(dlData) && dlData[0]) {
                        targetUrl = dlData[0].download_url || dlData[0].audio_url || dlData[0].stream_url;
                      }
                      if (targetUrl) {
                        const audioRes = await fetch(targetUrl);
                        if (audioRes && audioRes.ok) {
                          const dlBlob = await audioRes.blob();
                          if (dlBlob && dlBlob.size > 4096) {
                            const snippet = await dlBlob.slice(0, 100).text();
                            if (!isInvalidHeader(snippet)) {
                              const dataUrl = await blobToDataUrl(dlBlob);
                              if (dataUrl) return dataUrl;
                            }
                          }
                        }
                      }
                    }
                  } catch(epErr) {}
                }
              } catch(e) {}

              return null;
            }
          });

          if (tabResults && tabResults[0] && tabResults[0].result) {
            const dataUrl = tabResults[0].result;
            const commaIdx = dataUrl.indexOf(',');
            const base64 = commaIdx >= 0 ? dataUrl.substring(commaIdx + 1) : dataUrl;
            if (base64) {
              const binaryStr = atob(base64);
              const len = binaryStr.length;
              const bytes = new Uint8Array(len);
              for (let i = 0; i < len; i++) {
                bytes[i] = binaryStr.charCodeAt(i);
              }
              if (isValidAudioBuffer(bytes.buffer)) {
                const sizeMb = (bytes.byteLength / (1024 * 1024)).toFixed(2);
                logStudio(`[${trackName}] ✅ In-tab session stream decoded (${sizeMb} MB)`, 'success');
                return bytes.buffer;
              }
            }
          }
        }
      } catch(tabErr) {
        lastError = tabErr;
        logStudio(`[${trackName}] ⚠️ In-tab session fetch note: ${tabErr.message}`, 'warn');
      }
    }

    // Stage 3: Retry after brief delay if first attempt failed
    if (track.uuid && retryCount < 1) {
      logStudio(`[${trackName}] ⏳ Retrying stream pipeline (attempt ${retryCount + 2})...`, 'info');
      await new Promise(r => setTimeout(r, 1200));
      return await robustFetchAudio(track, retryCount + 1);
    }

    throw lastError || new Error(`No valid audio stream available on Suno servers for ${trackName}`);
  }

  async function downloadSingleTrack(track, index) {
    if (track.isDownloaded || (track.uuid && downloadedUuidSet.has(track.uuid))) {
      const decision = await showRedownloadAlert({
        title: '⚠️ Track Already Saved',
        message: `"${track.title || 'This track'}" is ALREADY SAVED in your Suno_Studio/${currentWorkspaceName}/ library.\n\nDo you want to re-download and overwrite this WAV file?`,
        isSingle: true
      });
      if (decision === 'cancel') {
        setStatus(`Cancelled: "${track.title || 'Track'}" was already downloaded.`, 'info');
        return;
      }
    }

    const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
    const filepath = getFormattedFilename(track.title, track.uuid, index, 'wav');
    const filenameOnly = filepath.split('/').pop();

    try {
      setStatus(`Fetching & rendering ${filenameOnly}...`, 'info');
      logStudio(`[#${index + 1}] Processing: "${track.title || filenameOnly}"`, 'info');

      const arrayBuffer = await robustFetchAudio(track);
      if (!arrayBuffer || !isValidAudioBuffer(arrayBuffer)) {
        throw new Error('Audio stream unavailable or returned non-audio data');
      }

      logStudio(`[#${index + 1}] 🎛️ Mastering to ${targetSampleRate}Hz Studio WAV...`, 'cyan');
      let wavBlob;
      let isMp3Fallback = false;
      try {
        wavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, track);
      } catch (renderErr) {
        logStudio(`[#${index + 1}] ⚠️ WAV render fallback to direct MP3 container: ${renderErr.message}`, 'warn');
        wavBlob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
        isMp3Fallback = true;
      }

      const savePath = isMp3Fallback ? filepath.replace(/\.wav$/i, '.mp3') : filepath;
      const saveFilename = savePath.split('/').pop();
      const sizeMb = (wavBlob.size / (1024 * 1024)).toFixed(2);
      triggerBlobDownload(wavBlob, savePath);
      logStudio(`[#${index + 1}] 💾 Saved: ${saveFilename} (${sizeMb} MB) ✅`, 'success');

      markUuidAsDownloaded(track.uuid);
      track.isDownloaded = true;

      if (exportLyricsCb && exportLyricsCb.checked && (track.prompt || track.tags)) {
        const txtFilepath = getFormattedFilename(track.title, track.uuid, index, 'txt');
        const cleanT = sanitizeMetadata(track.title, `Track_${index + 1}`);
        const cleanTg = sanitizeMetadata(track.tags, '');
        const cleanP = sanitizeMetadata(track.prompt, 'Instrumental');
        const lyricsContent = `TITLE: ${cleanT}\nID: ${track.uuid}\nSTYLE: ${cleanTg || 'Original'}\n\nLYRICS / PROMPT:\n${cleanP}\n`;
        const txtBlob = new Blob([lyricsContent], { type: 'text/plain;charset=utf-8' });
        triggerBlobDownload(txtBlob, txtFilepath);
        logStudio(`[#${index + 1}] 📄 Saved synced lyrics: ${txtFilepath.split('/').pop()}`, 'info');
      }

      if (exportArtworkCb && exportArtworkCb.checked && track.uuid) {
        try {
          const artFilepath = getFormattedFilename(track.title, track.uuid, index, 'png');
          const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
          if (imgRes.ok) {
            const imgBlob = await imgRes.blob();
            triggerBlobDownload(imgBlob, artFilepath);
            logStudio(`[#${index + 1}] 🖼️ Saved cover art: ${artFilepath.split('/').pop()}`, 'info');
          }
        } catch (imgErr) {}
      }

      if (exportStemsCb && exportStemsCb.checked && track.uuid) {
        try {
          const vocFilepath = getFormattedFilename(`${track.title}_Vocals`, track.uuid, index, 'wav');
          const vocRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_vocals.mp3`);
          if (vocRes.ok) {
            const vocBuf = await vocRes.arrayBuffer();
            if (isValidAudioBuffer(vocBuf)) {
              const vocWav = await renderWavBuffer(vocBuf, targetSampleRate, track);
              triggerBlobDownload(vocWav, vocFilepath);
              logStudio(`[#${index + 1}] 🎤 Saved Vocal stem: ${vocFilepath.split('/').pop()}`, 'info');
            }
          }
          const instFilepath = getFormattedFilename(`${track.title}_Instrumental`, track.uuid, index, 'wav');
          const instRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_instrumental.mp3`);
          if (instRes.ok) {
            const instBuf = await instRes.arrayBuffer();
            if (isValidAudioBuffer(instBuf)) {
              const instWav = await renderWavBuffer(instBuf, targetSampleRate, track);
              triggerBlobDownload(instWav, instFilepath);
              logStudio(`[#${index + 1}] 🎸 Saved Instrumental stem: ${instFilepath.split('/').pop()}`, 'info');
            }
          }
        } catch (stemErr) {}
      }

      setStatus(`Saved: ${saveFilename} ✅`, 'success');
      renderTrackList();
    } catch (e) {
      console.error('[Download Single Error]', e);
      logStudio(`[#${index + 1}] ❌ Download Failed: ${e.message}`, 'error');
      setStatus(`Download Failed: ${e.message}`, 'error');
    }
  }

  async function handleBatchDownload() {
    let selectedTracks = detectedTracks.filter(t => t.selected);
    if (selectedTracks.length === 0) {
      setStatus('No tracks selected to download', 'error');
      return;
    }

    const alreadySaved = selectedTracks.filter(t => t.isDownloaded || downloadedUuidSet.has(t.uuid));
    const newTracks = selectedTracks.filter(t => !t.isDownloaded && !downloadedUuidSet.has(t.uuid));

    if (alreadySaved.length === selectedTracks.length) {
      // 100% of selected tracks are already downloaded
      const decision = await showRedownloadAlert({
        title: '⚠️ All Tracks Already Saved',
        message: `All ${selectedTracks.length} selected tracks are ALREADY DOWNLOADED in your Suno_Studio/${currentWorkspaceName}/ library!\n\nDo you want to re-download all ${selectedTracks.length} tracks again?`,
        totalCount: selectedTracks.length,
        savedCount: alreadySaved.length,
        newCount: 0,
        isSingle: false
      });
      if (decision === 'cancel') {
        setStatus(`Cancelled: All ${selectedTracks.length} tracks are already downloaded.`, 'info');
        return;
      }
    } else if (alreadySaved.length > 0 && newTracks.length > 0) {
      // Mix of new and already saved tracks
      const decision = await showRedownloadAlert({
        title: '💡 Duplicate & New Tracks Detected',
        message: `You have selected ${newTracks.length} NEW tracks and ${alreadySaved.length} ALREADY SAVED tracks.\n\nHow would you like to proceed?`,
        totalCount: selectedTracks.length,
        savedCount: alreadySaved.length,
        newCount: newTracks.length,
        isSingle: false
      });
      if (decision === 'cancel') {
        setStatus('Download queue cancelled.', 'info');
        return;
      } else if (decision === 'only_new') {
        selectedTracks = newTracks;
      }
    }

    const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
    const concurrency = parseInt(concurrencySelect ? concurrencySelect.value : '3') || 3;

    if (dlSelectedBtn) dlSelectedBtn.disabled = true;
    if (stopDlBtn) stopDlBtn.disabled = false;
    if (progressContainer) progressContainer.style.display = 'flex';
    
    let completed = 0;
    downloadCancelled = false;
    let nextIndex = 0;

    async function downloadSingleTrackTask(track, index) {
      if (downloadCancelled) return;

      const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
      const filepath = getFormattedFilename(track.title, track.uuid, index, 'wav');
      const filenameOnly = filepath.split('/').pop();

      if (currentTrackName) currentTrackName.textContent = filenameOnly;
      setStatus(`Processing (${index + 1}/${selectedTracks.length}): ${filenameOnly}...`, 'info');
      logStudio(`[#${index + 1}/${selectedTracks.length}] 🚀 Processing: "${track.title || filenameOnly}"`, 'info');

      let arrayBuffer = null;
      try {
        arrayBuffer = await robustFetchAudio(track);
      } catch (fetchErr) {
        logStudio(`[#${index + 1}] ⚠️ First fetch attempt: ${fetchErr.message}. Retrying...`, 'warn');
        try {
          await new Promise(r => setTimeout(r, 1000));
          arrayBuffer = await robustFetchAudio(track, 1);
        } catch(retryErr) {
          logStudio(`[#${index + 1}] ❌ Failed to fetch audio stream: ${retryErr.message}`, 'error');
        }
      }

      if (downloadCancelled) return;

      if (!arrayBuffer || !isValidAudioBuffer(arrayBuffer)) {
        logStudio(`[#${index + 1}] ⚠️ Skipped "${track.title || filenameOnly}": Stream unavailable on Suno servers (protected or expired)`, 'error');
        setStatus(`⚠️ Skipped (${index + 1}/${selectedTracks.length}): Stream not available`, 'error');
        return;
      }

      try {
        logStudio(`[#${index + 1}] 🎛️ Mastering to ${targetSampleRate}Hz WAV (ID3v2.4 & Broadcast metadata)...`, 'cyan');
        let wavBlob;
        let isMp3Fallback = false;
        try {
          wavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, track);
        } catch (renderErr) {
          logStudio(`[#${index + 1}] ⚠️ WAV render fallback to direct MP3 container: ${renderErr.message}`, 'warn');
          wavBlob = new Blob([arrayBuffer], { type: 'audio/mpeg' });
          isMp3Fallback = true;
        }

        const actualPath = isMp3Fallback ? filepath.replace(/\.wav$/i, '.mp3') : filepath;
        const actualName = actualPath.split('/').pop();
        const sizeMb = (wavBlob.size / (1024 * 1024)).toFixed(2);

        triggerBlobDownload(wavBlob, actualPath);
        logStudio(`[#${index + 1}] 💾 Saved: ${actualName} (${sizeMb} MB) ✅`, 'success');

        markUuidAsDownloaded(track.uuid);
        track.isDownloaded = true;

        // Export lyrics (.txt) if enabled
        if (exportLyricsCb && exportLyricsCb.checked && (track.prompt || track.tags)) {
          const txtFilepath = getFormattedFilename(track.title, track.uuid, index, 'txt');
          const cleanT = sanitizeMetadata(track.title, `Track_${index + 1}`);
          const cleanTg = sanitizeMetadata(track.tags, '');
          const cleanP = sanitizeMetadata(track.prompt, 'Instrumental');
          const lyricsContent = `TITLE: ${cleanT}\nID: ${track.uuid}\nSTYLE: ${cleanTg || 'Original'}\n\nLYRICS / PROMPT:\n${cleanP}\n`;
          const txtBlob = new Blob([lyricsContent], { type: 'text/plain;charset=utf-8' });
          triggerBlobDownload(txtBlob, txtFilepath);
          logStudio(`[#${index + 1}] 📄 Saved lyrics: ${txtFilepath.split('/').pop()}`, 'info');
        }

        // Export HD cover artwork (.png) if enabled
        if (exportArtworkCb && exportArtworkCb.checked && track.uuid) {
          try {
            const artFilepath = getFormattedFilename(track.title, track.uuid, index, 'png');
            const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
            if (imgRes.ok) {
              const imgBlob = await imgRes.blob();
              triggerBlobDownload(imgBlob, artFilepath);
              logStudio(`[#${index + 1}] 🖼️ Saved artwork: ${artFilepath.split('/').pop()}`, 'info');
            }
          } catch (imgErr) {}
        }

        // Stems export (Vocals & Instrumental WAVs) if enabled
        if (exportStemsCb && exportStemsCb.checked && track.uuid) {
          try {
            const vocFilepath = getFormattedFilename(`${track.title}_Vocals`, track.uuid, index, 'wav');
            const vocRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_vocals.mp3`);
            if (vocRes.ok) {
              const vocBuf = await vocRes.arrayBuffer();
              if (isValidAudioBuffer(vocBuf)) {
                const vocWav = await renderWavBuffer(vocBuf, targetSampleRate, track);
                triggerBlobDownload(vocWav, vocFilepath);
                logStudio(`[#${index + 1}] 🎤 Saved Vocal stem: ${vocFilepath.split('/').pop()}`, 'info');
              }
            }
            const instFilepath = getFormattedFilename(`${track.title}_Instrumental`, track.uuid, index, 'wav');
            const instRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_instrumental.mp3`);
            if (instRes.ok) {
              const instBuf = await instRes.arrayBuffer();
              if (isValidAudioBuffer(instBuf)) {
                const instWav = await renderWavBuffer(instBuf, targetSampleRate, track);
                triggerBlobDownload(instWav, instFilepath);
                logStudio(`[#${index + 1}] 🎸 Saved Instrumental stem: ${instFilepath.split('/').pop()}`, 'info');
              }
            }
          } catch (stemErr) {}
        }

        completed++;
        const percent = Math.round((completed / selectedTracks.length) * 100);
        if (progressFill) progressFill.style.width = `${percent}%`;
        if (progressText) progressText.textContent = `${completed} / ${selectedTracks.length}`;
        setStatus(`⚡ Saved (${completed}/${selectedTracks.length}): ${actualName}`, 'success');

        await new Promise(r => setTimeout(r, 220));
      } catch (wavErr) {
        logStudio(`[#${index + 1}] ❌ Failed to master "${track.title || filenameOnly}": ${wavErr.message}`, 'error');
        setStatus(`⚠️ Error on ${filenameOnly}: ${wavErr.message}`, 'error');
      }
    }

    async function worker() {
      while (nextIndex < selectedTracks.length && !downloadCancelled) {
        const i = nextIndex++;
        const track = selectedTracks[i];
        await downloadSingleTrackTask(track, i);
      }
    }

    const workers = [];
    const poolSize = Math.min(concurrency, selectedTracks.length);
    for (let w = 0; w < poolSize; w++) {
      workers.push(worker());
    }

    await Promise.all(workers);

    if (downloadCancelled) {
      setStatus(`Stopped! Saved ${completed} track(s) to 📁 ${currentWorkspaceName}.`, 'error');
    } else {
      if (progressFill) progressFill.style.width = '100%';
      if (progressText) progressText.textContent = `${completed} / ${selectedTracks.length}`;
      setStatus(`🎉 Complete! Saved ${completed} Studio WAV file(s) into 📁 ${currentWorkspaceName}!`, 'success');
    }

    if (dlSelectedBtn) dlSelectedBtn.disabled = false;
    if (stopDlBtn) stopDlBtn.disabled = true;
    renderTrackList();
  }

  if (dlSelectedBtn) dlSelectedBtn.addEventListener('click', handleBatchDownload);

  if (stopDlBtn) {
    stopDlBtn.addEventListener('click', () => {
      downloadCancelled = true;
      setStatus('Stopping download queue...', 'info');
      stopDlBtn.disabled = true;
    });
  }

  // 1-Click Master Catalog CSV Exporter
  if (exportCatalogBtn) {
    exportCatalogBtn.addEventListener('click', () => {
      if (!detectedTracks || detectedTracks.length === 0) {
        setStatus('No tracks available to export. Rescan workspace first!', 'error');
        return;
      }

      const rows = [
        ['Track Number', 'Title', 'UUID', 'BPM', 'Musical Key', 'Tags / Style', 'Prompt / Lyrics', 'Download Status', 'Audio Stream URL']
      ];

      detectedTracks.forEach((t, idx) => {
        const numPrefix = String(idx + 1).padStart(3, '0');
        const status = t.isDownloaded ? 'Downloaded (Saved)' : 'New (Ready)';
        const cleanTitle = sanitizeMetadata(t.title, `Master_Track_${numPrefix}`).replace(/"/g, '""');
        const cleanTags = sanitizeMetadata(t.tags, '').replace(/"/g, '""');
        const cleanPrompt = sanitizeMetadata(t.prompt, 'Instrumental').replace(/"/g, '""');
        const bpmVal = t.bpm ? `${t.bpm} BPM` : 'N/A';
        const keyVal = t.key || 'N/A';
        
        rows.push([
          `"${numPrefix}"`,
          `"${cleanTitle}"`,
          `"${t.uuid || ''}"`,
          `"${bpmVal}"`,
          `"${keyVal}"`,
          `"${cleanTags}"`,
          `"${cleanPrompt}"`,
          `"${status}"`,
          `"${t.targetUrl || ''}"`
        ]);
      });

      const csvContent = rows.map(r => r.join(',')).join('\r\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const cleanWs = sanitizeMetadata((currentWorkspaceName || 'Studio_Workspace').replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim(), 'Studio_Workspace');
      const filename = folderOrganizeCb && folderOrganizeCb.checked 
        ? `Suno_Studio/${cleanWs}/${cleanWs}_Master_Catalog.csv`
        : `${cleanWs}_Master_Catalog.csv`;

      triggerBlobDownload(blob, filename);
      setStatus(`📊 Exported catalog (${detectedTracks.length} songs with BPM & Key) to ${cleanWs}_Master_Catalog.csv!`, 'success');
    });
  }

  // Zero-Dependency High Performance Client-Side ZIP Generator
  class SimpleZip {
    constructor() {
      this.files = [];
    }

    addFile(filename, uint8Data) {
      this.files.push({ name: filename, data: uint8Data });
    }

    static crc32(buf) {
      if (!SimpleZip.table) {
        SimpleZip.table = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
          let c = i;
          for (let k = 0; k < 8; k++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
          }
          SimpleZip.table[i] = c >>> 0;
        }
      }
      let crc = 0 ^ (-1);
      for (let i = 0; i < buf.length; i++) {
        crc = (crc >>> 8) ^ SimpleZip.table[(crc ^ buf[i]) & 0xFF];
      }
      return (crc ^ (-1)) >>> 0;
    }

    generateBlob() {
      const parts = [];
      const centralDir = [];
      let offset = 0;
      const encoder = new TextEncoder();

      this.files.forEach(f => {
        const nameBytes = encoder.encode(f.name);
        const dataBytes = f.data instanceof Uint8Array ? f.data : new Uint8Array(f.data);
        const crc = SimpleZip.crc32(dataBytes);
        const size = dataBytes.length;

        // Local File Header (30 bytes + nameLen)
        const localHeader = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(localHeader.buffer);
        lv.setUint32(0, 0x04034b50, true); // PK\x03\x04
        lv.setUint16(4, 20, true); // Version 2.0
        lv.setUint16(6, 0x0800, true); // UTF-8 flag
        lv.setUint16(8, 0, true); // Store (no compression)
        lv.setUint16(10, 0, true); // Time
        lv.setUint16(12, 0, true); // Date
        lv.setUint32(14, crc, true); // CRC32
        lv.setUint32(18, size, true); // Comp size
        lv.setUint32(22, size, true); // Uncomp size
        lv.setUint16(26, nameBytes.length, true); // Name len
        lv.setUint16(28, 0, true); // Extra len
        localHeader.set(nameBytes, 30);

        parts.push(localHeader);
        parts.push(dataBytes);

        // Central Directory Entry (46 bytes + nameLen)
        const cdEntry = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(cdEntry.buffer);
        cv.setUint32(0, 0x02014b50, true); // PK\x01\x02
        cv.setUint16(4, 20, true); // Version made by
        cv.setUint16(6, 20, true); // Version needed
        cv.setUint16(8, 0x0800, true); // UTF-8 flag
        cv.setUint16(10, 0, true); // Store
        cv.setUint16(12, 0, true); // Time
        cv.setUint16(14, 0, true); // Date
        cv.setUint32(16, crc, true); // CRC32
        cv.setUint32(20, size, true); // Comp size
        cv.setUint32(24, size, true); // Uncomp size
        cv.setUint16(28, nameBytes.length, true); // Name len
        cv.setUint16(30, 0, true); // Extra len
        cv.setUint16(32, 0, true); // Comment len
        cv.setUint16(34, 0, true); // Disk start
        cv.setUint16(36, 0, true); // Internal attr
        cv.setUint32(38, 0, true); // External attr
        cv.setUint32(42, offset, true); // Relative offset of local header
        cdEntry.set(nameBytes, 46);

        centralDir.push(cdEntry);
        offset += localHeader.length + dataBytes.length;
      });

      const cdOffset = offset;
      let cdSize = 0;
      centralDir.forEach(cd => {
        parts.push(cd);
        cdSize += cd.length;
      });

      // End of Central Directory Record (22 bytes)
      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054b50, true); // PK\x05\x06
      ev.setUint16(4, 0, true); // Disk num
      ev.setUint16(6, 0, true); // Start disk
      ev.setUint16(8, this.files.length, true); // Total entries disk
      ev.setUint16(10, this.files.length, true); // Total entries
      ev.setUint32(12, cdSize, true); // CD size
      ev.setUint32(16, cdOffset, true); // CD offset
      ev.setUint16(20, 0, true); // Comment len

      parts.push(eocd);
      return new Blob(parts, { type: 'application/zip' });
    }
  }

  // 1-Click Complete Workspace ZIP Archive Packager Handler
  if (exportZipBtn) {
    exportZipBtn.addEventListener('click', async () => {
      const selectedTracks = detectedTracks.filter(t => t.selected);
      if (selectedTracks.length === 0) {
        setStatus('No tracks selected to package into ZIP', 'error');
        return;
      }

      exportZipBtn.disabled = true;
      if (progressContainer) progressContainer.style.display = 'flex';
      setStatus(`📦 Packaging ${selectedTracks.length} tracks into ZIP archive...`, 'info');

      const zip = new SimpleZip();
      const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
      let completed = 0;

      for (let i = 0; i < selectedTracks.length; i++) {
        const track = selectedTracks[i];
        const numPrefix = String(i + 1).padStart(3, '0');
        const cleanT = sanitizeMetadata(track.title, `Track_${numPrefix}`);
        const baseFilename = `${numPrefix} - ${cleanT}`;

        if (currentTrackName) currentTrackName.textContent = `${baseFilename}.wav`;
        if (progressText) progressText.textContent = `${completed + 1} / ${selectedTracks.length}`;
        if (progressFill) progressFill.style.width = `${((completed + 1) / selectedTracks.length) * 100}%`;

        try {
          // 1. Fetch & Render WAV
          let response = await fetch(track.targetUrl);
          if (!response.ok && track.uuid) {
            response = await fetch(`https://cdn2.suno.ai/${track.uuid}.mp3`);
          }
          if (response.ok) {
            const arrayBuffer = await response.arrayBuffer();
            const wavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, track);
            const wavBuf = await wavBlob.arrayBuffer();
            zip.addFile(`${baseFilename}.wav`, new Uint8Array(wavBuf));
            markUuidAsDownloaded(track.uuid);
            track.isDownloaded = true;
          }

          // 2. Add Synchronized Karaoke LRC + Clean Lyrics TXT
          if (track.prompt || track.tags) {
            const lrcText = generateLrcLyrics(track, customArtistInput ? customArtistInput.value.trim() : 'LO', currentWorkspaceName);
            if (lrcText) {
              zip.addFile(`Lyrics/${baseFilename}.lrc`, new TextEncoder().encode(lrcText));
            }
            const cleanTg = sanitizeMetadata(track.tags, '');
            const cleanP = sanitizeMetadata(track.prompt, 'Instrumental');
            const lyricsContent = `TITLE: ${cleanT}\nARTIST: ${(customArtistInput ? customArtistInput.value.trim() : '') || 'LO'}\nALBUM: ${currentWorkspaceName}\nSONGWRITER: Seth Jonny\nID: ${track.uuid}\nSTYLE: ${cleanTg || 'Original'}\n\nLYRICS / PROMPT:\n${cleanP}\n`;
            zip.addFile(`Lyrics/${baseFilename}.txt`, new TextEncoder().encode(lyricsContent));
          }

          // 3. Add Cover Artwork PNG
          if (track.uuid) {
            try {
              const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
              if (imgRes.ok) {
                const imgBuf = await imgRes.arrayBuffer();
                zip.addFile(`Artwork/${baseFilename}.png`, new Uint8Array(imgBuf));
                if (i === 0) {
                  zip.addFile(`Cover_Artwork_3000px.png`, new Uint8Array(imgBuf));
                }
              }
            } catch (imgErr) {}
          }
        } catch (err) {
          console.warn(`[ZIP Pack Error for ${track.uuid}]`, err);
        }

        completed++;
      }

      // 4. Add DistroKid Distribution Metadata CSV inside ZIP
      const artist = (distroArtistName ? distroArtistName.value.trim() : '') || (customArtistInput ? customArtistInput.value.trim() : '') || 'LO';
      const album = (distroAlbumTitle ? distroAlbumTitle.value.trim() : '') || currentWorkspaceName || 'Studio Masterpiece';
      const genre = distroPrimaryGenre ? distroPrimaryGenre.value : 'Pop';
      const songwriter = (distroSongwriterName ? distroSongwriterName.value.trim() : '') || 'Seth Jonny';
      const isExplicit = distroExplicitSelect && distroExplicitSelect.value === 'yes' ? 'Yes' : 'No';

      const distroRows = [
        'Track Number,Track Title,Artist Name,Album Title,Primary Genre,Songwriter Legal Name,Explicit (Yes/No),ISRC,Duration (Sec),Audio Stream URL'
      ];
      selectedTracks.forEach((t, idx) => {
        const trNum = String(idx + 1).padStart(2, '0');
        const trTitle = `"${sanitizeMetadata(t.title, `Track ${trNum}`).replace(/"/g, '""')}"`;
        const art = `"${artist.replace(/"/g, '""')}"`;
        const alb = `"${album.replace(/"/g, '""')}"`;
        const gen = `"${genre.replace(/"/g, '""')}"`;
        const sw = `"${songwriter.replace(/"/g, '""')}"`;
        const isrc = `""`;
        const dur = t.duration || '180';
        const url = `"${t.targetUrl || ''}"`;
        distroRows.push(`${trNum},${trTitle},${art},${alb},${gen},${sw},${isExplicit},${isrc},${dur},${url}`);
      });
      zip.addFile(`DistroKid_Album_Metadata.csv`, new TextEncoder().encode(distroRows.join('\r\n')));

      // Generate & Trigger Master Album ZIP Download
      const cleanWs = sanitizeMetadata((currentWorkspaceName || 'Studio_Workspace').replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim(), 'Studio_Workspace');
      const zipBlob = zip.generateBlob();
      const zipFilename = folderOrganizeCb && folderOrganizeCb.checked 
        ? `Suno_Studio/${cleanWs}/${cleanWs}_Master_Release.zip`
        : `${cleanWs}_Master_Release.zip`;

      triggerBlobDownload(zipBlob, zipFilename);
      setStatus(`🎉 Successfully packaged ${completed} Master tracks + LRC Lyrics + Cover Art into ${cleanWs}_Master_Release.zip!`, 'success');
      exportZipBtn.disabled = false;
      renderTrackList();
    });
  }

  if (addManualBtn && manualInput) {
    addManualBtn.addEventListener('click', () => {
      const rawLines = manualInput.value.split('\n').map(l => l.trim()).filter(Boolean);
      if (rawLines.length === 0) return;

      rawLines.forEach((line, idx) => {
        const uuidMatch = line.match(/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
        let targetUrl = line;
        let uuid = `custom_${Date.now()}_${idx}`;
        let title = `Custom_Track_${idx + 1}`;

        if (uuidMatch && uuidMatch[1]) {
          uuid = uuidMatch[1];
          targetUrl = `https://cdn1.suno.ai/${uuid}.mp3`;
          title = `Track_${uuid.substring(0, 8)}`;
        } else if (!line.startsWith('http')) {
          uuid = line;
          targetUrl = `https://cdn1.suno.ai/${line}.mp3`;
          title = `Track_${line.substring(0, 8)}`;
        }

        detectedTracks.unshift({
          uuid: uuid,
          title: title,
          targetUrl: targetUrl,
          selected: true,
          isDownloaded: downloadedUuidSet.has(uuid)
        });
      });

      manualInput.value = '';
      renderTrackList();
      enrichTrackMetadata(detectedTracks);
      setStatus(`Added ${rawLines.length} custom track(s) to queue!`, 'success');
    });
  }

  // Direct Audio File Upload Scrambler (Bypass Suno Cover Flagging)
  const scramblerDropzone = document.getElementById('scrambler-dropzone');
  const scramblerFileInput = document.getElementById('scrambler-file-input');
  const scramblerStatus = document.getElementById('scrambler-status');

  if (scramblerDropzone && scramblerFileInput) {
    scramblerDropzone.addEventListener('click', () => {
      scramblerFileInput.click();
    });

    scramblerDropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      scramblerDropzone.classList.add('dragover');
    });

    scramblerDropzone.addEventListener('dragleave', () => {
      scramblerDropzone.classList.remove('dragover');
    });

    scramblerDropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      scramblerDropzone.classList.remove('dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        processUploadedAudioToBypass(e.dataTransfer.files[0]);
      }
    });

    scramblerFileInput.addEventListener('change', () => {
      if (scramblerFileInput.files && scramblerFileInput.files.length > 0) {
        processUploadedAudioToBypass(scramblerFileInput.files[0]);
        scramblerFileInput.value = '';
      }
    });
  }

  async function processUploadedAudioToBypass(file) {
    if (!file) return;
    if (scramblerStatus) {
      scramblerStatus.style.display = 'block';
      scramblerStatus.className = 'scrambler-status';
      scramblerStatus.textContent = `⏳ Scrambling acoustic fingerprint for "${file.name}"...`;
    }

    try {
      const arrayBuffer = await file.arrayBuffer();
      const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
      
      const cleanBaseName = file.name.replace(/\.[^/.]+$/, '').replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim();
      const outputFilename = `${cleanBaseName}_bypassed.wav`;
      const fullPath = folderOrganizeCb && folderOrganizeCb.checked 
        ? `Suno_Studio/Bypassed_Covers/${outputFilename}`
        : outputFilename;

      const bypassedWavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, {
        title: `${cleanBaseName} (Cover Master)`,
        tags: 'Acoustic Cover, Studio Master',
        prompt: 'Clean Studio Master Audio',
        isUploadScramble: true
      });

      triggerBlobDownload(bypassedWavBlob, fullPath);

      if (scramblerStatus) {
        scramblerStatus.className = 'scrambler-status success';
        scramblerStatus.textContent = `🎉 Ready! Saved "${outputFilename}". Upload this to Suno without copyright flags!`;
      }
      setStatus(`🛡️ Scrambled & saved ${outputFilename}!`, 'success');
    } catch (err) {
      console.error('[Upload Scrambler Error]', err);
      if (scramblerStatus) {
        scramblerStatus.className = 'scrambler-status error';
        scramblerStatus.textContent = `❌ Scrambler error: ${err.message}`;
      }
    }
  }

  async function syncSettingsToPage(settings) {
    const tab = await getTargetSunoTab();
    if (tab && tab.id) {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: (s) => {
          try {
            if (s.hasOwnProperty('suno_bypass_cover_upload')) {
              localStorage.setItem('suno_bypass_cover_upload', String(s.suno_bypass_cover_upload));
            }
            if (s.hasOwnProperty('suno_scramble_strength')) {
              localStorage.setItem('suno_scramble_strength', String(s.suno_scramble_strength));
            }
          } catch(e) {}
        },
        args: [settings]
      }).catch(() => {});
    }
  }

  // 💾 Real-Time Settings Auto-Save Engine
  function autoSave(key, value) {
    try {
      const obj = {};
      obj[key] = value;
      chrome.storage.local.set(obj);
    } catch (e) {
      try {
        localStorage.setItem(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
      } catch (err) {}
    }
  }

  // 📂 Load All User Settings from Storage on Startup
  async function loadSettings() {
    return new Promise((resolve) => {
      chrome.storage.local.get([
        'suno_naming_format',
        'suno_sample_rate',
        'suno_bit_depth',
        'suno_concurrency',
        'suno_custom_artist',
        'suno_scramble_strength',
        'suno_bypass_cover_upload',
        'suno_auto_master',
        'suno_embed_metadata',
        'suno_export_lyrics',
        'suno_export_artwork',
        'suno_export_stems',
        'suno_folder_organize',
        'suno_burn_eq_wav',
        'suno_mastering_preset',
        'suno_distro_artist',
        'suno_distro_album',
        'suno_distro_genre',
        'suno_distro_songwriter',
        'suno_distro_explicit',
        'suno_downloaded_ids',
        'suno_favorite_ids'
      ], (items) => {
        try {
          if (!items) { resolve(); return; }
          if (items.suno_naming_format && namingFormatSelect) namingFormatSelect.value = items.suno_naming_format;
          if (items.suno_sample_rate && sampleRateSelect) sampleRateSelect.value = String(items.suno_sample_rate);
          if (items.suno_bit_depth && bitDepthSelect) bitDepthSelect.value = String(items.suno_bit_depth);
          if (items.suno_concurrency && concurrencySelect) concurrencySelect.value = String(items.suno_concurrency);
          if (items.suno_custom_artist && customArtistInput) customArtistInput.value = items.suno_custom_artist;
          if (items.suno_scramble_strength && scrambleStrengthSelect) scrambleStrengthSelect.value = items.suno_scramble_strength;
          
          if (typeof items.suno_bypass_cover_upload === 'boolean' && bypassCoverUploadCb) {
            bypassCoverUploadCb.checked = items.suno_bypass_cover_upload;
          }
          if (typeof items.suno_auto_master === 'boolean' && autoMasterCb) {
            autoMasterCb.checked = items.suno_auto_master;
          }
          if (typeof items.suno_embed_metadata === 'boolean' && embedMetadataCb) {
            embedMetadataCb.checked = items.suno_embed_metadata;
          }
          if (typeof items.suno_export_lyrics === 'boolean' && exportLyricsCb) {
            exportLyricsCb.checked = items.suno_export_lyrics;
          }
          if (typeof items.suno_export_artwork === 'boolean' && exportArtworkCb) {
            exportArtworkCb.checked = items.suno_export_artwork;
          }
          if (typeof items.suno_export_stems === 'boolean' && exportStemsCb) {
            exportStemsCb.checked = items.suno_export_stems;
          }
          if (typeof items.suno_folder_organize === 'boolean' && folderOrganizeCb) {
            folderOrganizeCb.checked = items.suno_folder_organize;
          }
          if (typeof items.suno_burn_eq_wav === 'boolean' && burnEqWavCb) {
            burnEqWavCb.checked = items.suno_burn_eq_wav;
          }
          if (items.suno_mastering_preset && masteringPresetSelect) {
            masteringPresetSelect.value = items.suno_mastering_preset;
          }

          // DistroKid settings
          if (items.suno_distro_artist && distroArtistName) distroArtistName.value = items.suno_distro_artist;
          if (items.suno_distro_album && distroAlbumTitle) distroAlbumTitle.value = items.suno_distro_album;
          if (items.suno_distro_genre && distroPrimaryGenre) distroPrimaryGenre.value = items.suno_distro_genre;
          if (items.suno_distro_songwriter && distroSongwriterName) distroSongwriterName.value = items.suno_distro_songwriter;
          if (items.suno_distro_explicit && distroExplicitSelect) distroExplicitSelect.value = items.suno_distro_explicit;

          // History & Favorites
          if (Array.isArray(items.suno_downloaded_ids)) {
            downloadedUuidSet = new Set(items.suno_downloaded_ids);
          }
          if (Array.isArray(items.suno_favorite_ids)) {
            favoriteUuidSet = new Set(items.suno_favorite_ids);
          }
          if (Array.isArray(items.suno_uploaded_distro_history)) {
            uploadedDistroSongsMap.clear();
            items.suno_uploaded_distro_history.forEach(item => {
              if (item.uuid) uploadedDistroSongsMap.set(item.uuid, item);
              if (item.cleanTitle) uploadedDistroSongsMap.set(item.cleanTitle.toLowerCase(), item);
            });
          }
        } catch (err) {}
        resolve();
      });
    });
  }

  // Real-Time Auto-Save Listeners for All Settings
  if (namingFormatSelect) {
    namingFormatSelect.addEventListener('change', () => {
      autoSave('suno_naming_format', namingFormatSelect.value);
    });
  }

  if (sampleRateSelect) {
    sampleRateSelect.addEventListener('change', () => {
      autoSave('suno_sample_rate', parseInt(sampleRateSelect.value) || 48000);
    });
  }

  if (bitDepthSelect) {
    bitDepthSelect.addEventListener('change', () => {
      autoSave('suno_bit_depth', parseInt(bitDepthSelect.value) || 24);
    });
  }

  if (concurrencySelect) {
    concurrencySelect.addEventListener('change', () => {
      autoSave('suno_concurrency', parseInt(concurrencySelect.value) || 3);
    });
  }

  if (customArtistInput) {
    customArtistInput.addEventListener('input', () => {
      const val = customArtistInput.value.trim();
      autoSave('suno_custom_artist', val);
      if (distroArtistName && !distroArtistName.value) {
        distroArtistName.value = val;
        autoSave('suno_distro_artist', val);
      }
    });
  }

  if (scrambleStrengthSelect) {
    scrambleStrengthSelect.addEventListener('change', () => {
      const val = scrambleStrengthSelect.value;
      autoSave('suno_scramble_strength', val);
      syncSettingsToPage({ suno_scramble_strength: val });
    });
  }

  if (bypassCoverUploadCb) {
    bypassCoverUploadCb.addEventListener('change', () => {
      const val = bypassCoverUploadCb.checked;
      autoSave('suno_bypass_cover_upload', val);
      syncSettingsToPage({ suno_bypass_cover_upload: val });
    });
  }

  if (autoMasterCb) {
    autoMasterCb.addEventListener('change', () => {
      autoSave('suno_auto_master', autoMasterCb.checked);
    });
  }

  if (embedMetadataCb) {
    embedMetadataCb.addEventListener('change', () => {
      autoSave('suno_embed_metadata', embedMetadataCb.checked);
    });
  }

  if (exportLyricsCb) {
    exportLyricsCb.addEventListener('change', () => {
      autoSave('suno_export_lyrics', exportLyricsCb.checked);
    });
  }

  if (exportArtworkCb) {
    exportArtworkCb.addEventListener('change', () => {
      autoSave('suno_export_artwork', exportArtworkCb.checked);
    });
  }

  if (exportStemsCb) {
    exportStemsCb.addEventListener('change', () => {
      autoSave('suno_export_stems', exportStemsCb.checked);
    });
  }

  if (folderOrganizeCb) {
    folderOrganizeCb.addEventListener('change', () => {
      autoSave('suno_folder_organize', folderOrganizeCb.checked);
    });
  }

  if (burnEqWavCb) {
    burnEqWavCb.addEventListener('change', () => {
      autoSave('suno_burn_eq_wav', burnEqWavCb.checked);
    });
  }

  if (masteringPresetSelect) {
    masteringPresetSelect.addEventListener('change', () => {
      autoSave('suno_mastering_preset', masteringPresetSelect.value);
    });
  }

  // Auto-Save DistroKid Release Settings
  if (distroArtistName) {
    distroArtistName.addEventListener('input', () => {
      autoSave('suno_distro_artist', distroArtistName.value.trim());
    });
  }

  if (distroAlbumTitle) {
    distroAlbumTitle.addEventListener('input', () => {
      autoSave('suno_distro_album', distroAlbumTitle.value.trim());
    });
  }

  if (distroPrimaryGenre) {
    distroPrimaryGenre.addEventListener('change', () => {
      autoSave('suno_distro_genre', distroPrimaryGenre.value);
    });
  }

  if (distroSongwriterName) {
    distroSongwriterName.addEventListener('input', () => {
      autoSave('suno_distro_songwriter', distroSongwriterName.value.trim());
    });
  }

  if (distroExplicitSelect) {
    distroExplicitSelect.addEventListener('change', () => {
      autoSave('suno_distro_explicit', distroExplicitSelect.value);
    });
  }

  // Reset Saved History Handler
  const resetHistoryBtn = document.getElementById('reset-history-btn');
  if (resetHistoryBtn) {
    resetHistoryBtn.addEventListener('click', () => {
      downloadedUuidSet.clear();
      chrome.storage.local.set({ suno_downloaded_ids: [] }, () => {
        detectedTracks.forEach(t => {
          t.isDownloaded = false;
          t.selected = true;
        });
        renderTrackList();
        setStatus('🔄 Download history reset! All tracks ready to download fresh from 001!', 'success');
      });
    });
  }

  // ===== 🪄 AUTO MULTIPLE TRACK NAMING & MUSIC DISTRIBUTION STUDIO =====
  function cleanTrackTitle(rawTitle) {
    if (!rawTitle) return 'Untitled Track';
    let t = String(rawTitle).trim();
    // Strip Suno version clutter: v3.5, v4, v5, v6, [Instrumental], [Inst], hash IDs
    if (distroStripVersionCb && distroStripVersionCb.checked) {
      t = t.replace(/\bv\d+(\.\d+)?\b/gi, '')
           .replace(/\[\s*(inst|instrumental|clean|raw|master)\s*\]/gi, '')
           .replace(/\(\s*(inst|instrumental|clean|raw|master)\s*\)/gi, '')
           .replace(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi, '')
           .replace(/\s+/g, ' ')
           .trim();
    }
    // Title Case formatting
    if (distroTitleCaseCb && distroTitleCaseCb.checked && t) {
      t = t.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
    }
    return t || 'Untitled Track';
  }

  function getAutoFormattedTitle(track, index, total) {
    if (!track) return `Track ${index + 1}`;
    if (customDistroTitlesMap.has(track.uuid) && customDistroTitlesMap.get(track.uuid)) {
      return customDistroTitlesMap.get(track.uuid);
    }
    const cleanT = cleanTrackTitle(track.title || track.name || `Track ${index + 1}`);
    const artist = (distroArtistName ? distroArtistName.value.trim() : '') || (customArtistInput ? customArtistInput.value.trim() : '') || 'LO';
    const template = distroNameTemplate ? distroNameTemplate.value : 'title_only';
    const trNum = String(index + 1).padStart(2, '0');

    switch (template) {
      case 'num_title':
        return `${trNum}. ${cleanT}`;
      case 'artist_title':
        return `${artist} - ${cleanT}`;
      case 'title_feat':
        return `${cleanT} (feat. ${artist})`;
      case 'studio_master':
        return `${cleanT} (Studio Master)`;
      case 'title_only':
      default:
        return cleanT;
    }
  }

  function getActiveDistroTracks() {
    if (activeDistroSelectedUuids.size === 0) {
      const selected = detectedTracks.filter(t => t.selected);
      return selected.length > 0 ? selected : detectedTracks;
    }
    return detectedTracks.filter(t => activeDistroSelectedUuids.has(t.uuid));
  }

  function updateMultiTrackNamingPreview() {
    const activeTracks = getActiveDistroTracks();
    const count = activeTracks.length;

    if (distroNamesCount) distroNamesCount.textContent = String(count);
    if (distroLaunchCount) distroLaunchCount.textContent = String(count);
    if (distroPickCount) distroPickCount.textContent = String(count);

    if (!distroNamesPreviewList) return;

    if (distroNameTemplate && distroNameTemplate.value === 'custom_list') {
      if (distroBulkNamesTextarea) {
        distroBulkNamesTextarea.style.display = 'block';
        if (!distroBulkNamesTextarea.value.trim() && activeTracks.length > 0) {
          distroBulkNamesTextarea.value = activeTracks.map((t, i) => getAutoFormattedTitle(t, i, count)).join('\n');
        }
      }
      distroNamesPreviewList.style.display = 'none';
      return;
    } else {
      if (distroBulkNamesTextarea) distroBulkNamesTextarea.style.display = 'none';
      distroNamesPreviewList.style.display = 'flex';
    }

    if (count === 0) {
      distroNamesPreviewList.innerHTML = '<div style="font-size: 10px; color: #a4b0be; text-align: center; padding: 6px;">Select songs below to auto-generate multiple upload titles...</div>';
      return;
    }

    distroNamesPreviewList.innerHTML = '';
    activeTracks.forEach((t, idx) => {
      const finalTitle = getAutoFormattedTitle(t, idx, count);
      const row = document.createElement('div');
      row.className = 'distro-name-row';
      row.innerHTML = `
        <span class="distro-name-num">#${idx + 1}</span>
        <input type="text" class="distro-name-input" data-uuid="${t.uuid}" value="${finalTitle.replace(/"/g, '&quot;')}" placeholder="Track ${idx + 1} title...">
      `;
      const input = row.querySelector('.distro-name-input');
      if (input) {
        input.addEventListener('input', (e) => {
          customDistroTitlesMap.set(t.uuid, e.target.value.trim());
        });
      }
      distroNamesPreviewList.appendChild(row);
    });
  }

  // 🛡️ Recognize Uploaded Songs (Non-Duplicate Smart Engine)
  function isSongAlreadyUploaded(track) {
    if (!track) return false;
    if (track.uuid && uploadedDistroSongsMap.has(track.uuid)) return true;
    const cleanT = cleanTrackTitle(track.title || track.name || '').toLowerCase();
    if (cleanT && uploadedDistroSongsMap.has(cleanT)) return true;
    return false;
  }

  function markSongsAsUploaded(tracks, album, artist) {
    chrome.storage.local.get(['suno_uploaded_distro_history'], (res) => {
      let history = res.suno_uploaded_distro_history || [];
      tracks.forEach(t => {
        const cleanT = cleanTrackTitle(t.title || t.name || '');
        const record = {
          uuid: t.uuid || '',
          title: t.title || '',
          cleanTitle: cleanT,
          album: album || 'Studio Release',
          artist: artist || 'LO',
          uploadedAt: Date.now()
        };
        history.push(record);
        if (t.uuid) uploadedDistroSongsMap.set(t.uuid, record);
        if (cleanT) uploadedDistroSongsMap.set(cleanT.toLowerCase(), record);
      });
      const seen = new Set();
      const deduped = history.filter(item => {
        const key = item.uuid || item.cleanTitle.toLowerCase();
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      chrome.storage.local.set({ suno_uploaded_distro_history: deduped }, () => {
        renderDistroSongPicker();
      });
    });
  }

  function renderDistroSongPicker() {
    if (!distroSongsChecklist) return;

    // Bridge local folder files if Suno tab hasn't scanned yet
    if (detectedTracks.length === 0 && localFolderFiles.wavs.length > 0) {
      detectedTracks = localFolderFiles.wavs.map((f, i) => {
        let cleanName = f.name.replace(/\.[a-z0-9]+$/i, '')
                              .replace(/^(?:track\s*)?\d+\s*[-._]\s*/i, '')
                              .replace(/\bv\d+(\.\d+)?\b/gi, '')
                              .replace(/\[\s*(inst|instrumental|clean|raw|master)\s*\]/gi, '')
                              .replace(/\(\s*(inst|instrumental|clean|raw|master)\s*\)/gi, '')
                              .replace(/[-_]/g, ' ')
                              .replace(/\s+/g, ' ')
                              .trim();
        return {
          uuid: `local-file-${i + 1}`,
          title: cleanName || `Track ${i + 1}`,
          fileName: f.name,
          duration: 180,
          selected: true
        };
      });
    }

    if (detectedTracks.length === 0) {
      distroSongsChecklist.innerHTML = '<div style="font-size: 10px; color: #a4b0be; text-align: center; padding: 12px 8px; line-height: 1.5;">⚡ Click your <strong>Suno.com</strong> tab to auto-scan workspace songs,<br>or <strong>📁 Select Local Audio Files</strong> in Section 4 below!</div>';
      updateMultiTrackNamingPreview();
      return;
    }

    const skipDupes = distroSkipDuplicatesCb ? distroSkipDuplicatesCb.checked : true;

    // Auto-select unreleased / non-duplicate tracks by default
    if (activeDistroSelectedUuids.size === 0 && detectedTracks.length > 0) {
      const unreleased = detectedTracks.filter(t => !isSongAlreadyUploaded(t));
      if (skipDupes && unreleased.length > 0) {
        unreleased.forEach(t => activeDistroSelectedUuids.add(t.uuid));
      } else {
        detectedTracks.forEach(t => activeDistroSelectedUuids.add(t.uuid));
      }
    }

    distroSongsChecklist.innerHTML = '';
    detectedTracks.forEach((t, idx) => {
      const isSelected = activeDistroSelectedUuids.has(t.uuid);
      const isUploaded = isSongAlreadyUploaded(t);
      const cleanT = cleanTrackTitle(t.title);
      const item = document.createElement('div');
      item.className = `distro-song-item ${isSelected ? 'selected' : ''} ${isUploaded ? 'uploaded' : ''}`;
      if (isUploaded) {
        item.style.opacity = isSelected ? '1' : '0.75';
      }

      item.innerHTML = `
        <label style="display: flex; align-items: center; gap: 6px; flex: 1; cursor: pointer; overflow: hidden;">
          <input type="checkbox" class="distro-song-cb" data-uuid="${t.uuid}" ${isSelected ? 'checked' : ''}>
          <span style="font-weight: 700; color: #2ed573; font-size: 9.5px;">#${idx + 1}</span>
          <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #f4e9dc; font-size: 10.5px;" title="${cleanT}">${cleanT}</span>
          ${isUploaded ? `<span class="distro-uploaded-badge" style="background: rgba(46, 213, 115, 0.15); color: #2ed573; border: 1px solid #2ed573; border-radius: 3px; font-size: 8px; padding: 0 4px; font-weight: bold; flex-shrink: 0;" title="Previously released / uploaded">✅ Released</span>` : ''}
        </label>
        <div style="display: flex; align-items: center; gap: 6px;">
          ${t.duration ? `<span style="font-size: 9px; color: #a4b0be;">${Math.floor(t.duration / 60)}:${String(Math.floor(t.duration % 60)).padStart(2, '0')}</span>` : ''}
          <button type="button" class="btn-xs distro-preview-play-btn" data-uuid="${t.uuid}" style="background: rgba(255,255,255,0.1); border: none; color: #f4e9dc; padding: 1px 4px; border-radius: 3px; font-size: 9px; cursor: pointer;" title="Preview Audio">▶️</button>
        </div>
      `;

      const cb = item.querySelector('.distro-song-cb');
      if (cb) {
        cb.addEventListener('change', () => {
          if (cb.checked) {
            activeDistroSelectedUuids.add(t.uuid);
            item.classList.add('selected');
          } else {
            activeDistroSelectedUuids.delete(t.uuid);
            item.classList.remove('selected');
          }
          updateMultiTrackNamingPreview();
        });
      }

      const prevBtn = item.querySelector('.distro-preview-play-btn');
      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          playPreview(t);
        });
      }

      distroSongsChecklist.appendChild(item);
    });

    updateMultiTrackNamingPreview();
    updateFolderMatchStatus();
  }

  function updateFolderMatchStatus() {
    if (!distroSelectedFolderText) return;
    if (localFolderFiles.wavs.length > 0 || localFolderFiles.arts.length > 0) {
      const wavCount = localFolderFiles.wavs.length;
      const artCount = localFolderFiles.arts.length;
      distroSelectedFolderText.textContent = `✅ Ready! Loaded ${wavCount} Master WAVs + ${artCount} Artwork files for 1-Click DistroKid attachment!`;
      distroSelectedFolderText.style.color = '#2ed573';
      distroSelectedFolderText.style.fontWeight = '700';
    } else {
      distroSelectedFolderText.textContent = `Auto-matches 3000px Cover Art & Mastered WAVs from Downloads/Suno_Studio/ folder`;
      distroSelectedFolderText.style.color = '#a4b0be';
      distroSelectedFolderText.style.fontWeight = 'normal';
    }
  }

  // Quick Song Pick Toolbar Buttons (Smart Non-Duplicate Filtering)
  if (distroPickAllBtn) {
    distroPickAllBtn.addEventListener('click', () => {
      const skipDupes = distroSkipDuplicatesCb && distroSkipDuplicatesCb.checked;
      const pool = skipDupes ? detectedTracks.filter(t => !isSongAlreadyUploaded(t)) : detectedTracks;
      const targetPool = pool.length > 0 ? pool : detectedTracks;
      activeDistroSelectedUuids.clear();
      targetPool.forEach(t => activeDistroSelectedUuids.add(t.uuid));
      renderDistroSongPicker();
      setStatus(`⚡ Selected ${targetPool.length} unreleased tracks for release!`, 'success');
    });
  }

  if (distroPickFavBtn) {
    distroPickFavBtn.addEventListener('click', () => {
      const skipDupes = distroSkipDuplicatesCb && distroSkipDuplicatesCb.checked;
      activeDistroSelectedUuids.clear();
      detectedTracks.forEach(t => {
        if (favoriteUuidSet.has(t.uuid)) {
          if (!skipDupes || !isSongAlreadyUploaded(t)) {
            activeDistroSelectedUuids.add(t.uuid);
          }
        }
      });
      if (activeDistroSelectedUuids.size === 0 && detectedTracks.length > 0) {
        const pool = skipDupes ? detectedTracks.filter(t => !isSongAlreadyUploaded(t)) : detectedTracks;
        (pool.length > 0 ? pool : detectedTracks).slice(0, 5).forEach(t => activeDistroSelectedUuids.add(t.uuid));
      }
      renderDistroSongPicker();
      setStatus(`⭐ Selected ${activeDistroSelectedUuids.size} favorite track(s) for release!`, 'success');
    });
  }

  if (distroPick5Btn) {
    distroPick5Btn.addEventListener('click', () => {
      const skipDupes = distroSkipDuplicatesCb && distroSkipDuplicatesCb.checked;
      const pool = skipDupes ? detectedTracks.filter(t => !isSongAlreadyUploaded(t)) : detectedTracks;
      const targetPool = pool.length > 0 ? pool : detectedTracks;
      activeDistroSelectedUuids.clear();
      targetPool.slice(0, 5).forEach(t => activeDistroSelectedUuids.add(t.uuid));
      renderDistroSongPicker();
      setStatus(`💿 Selected Top 5 EP tracks (Non-Duplicate)!`, 'success');
    });
  }

  if (distroPick10Btn) {
    distroPick10Btn.addEventListener('click', () => {
      const skipDupes = distroSkipDuplicatesCb && distroSkipDuplicatesCb.checked;
      const pool = skipDupes ? detectedTracks.filter(t => !isSongAlreadyUploaded(t)) : detectedTracks;
      const targetPool = pool.length > 0 ? pool : detectedTracks;
      activeDistroSelectedUuids.clear();
      targetPool.slice(0, 10).forEach(t => activeDistroSelectedUuids.add(t.uuid));
      renderDistroSongPicker();
      setStatus(`🔥 Selected Top 10 Studio LP tracks (Non-Duplicate)!`, 'success');
    });
  }

  if (distroClearBtn) {
    distroClearBtn.addEventListener('click', () => {
      activeDistroSelectedUuids.clear();
      customDistroTitlesMap.clear();
      renderDistroSongPicker();
      setStatus(`Cleared song selection.`, 'info');
    });
  }

  if (distroSkipDuplicatesCb) {
    distroSkipDuplicatesCb.addEventListener('change', () => {
      activeDistroSelectedUuids.clear();
      renderDistroSongPicker();
      setStatus(distroSkipDuplicatesCb.checked ? '🛡️ Non-Duplicate Mode: Active (Skipping already released songs)' : 'Non-Duplicate Mode: Off (Showing all)', 'info');
    });
  }

  if (distroResetHistoryBtn) {
    distroResetHistoryBtn.addEventListener('click', () => {
      uploadedDistroSongsMap.clear();
      chrome.storage.local.remove(['suno_uploaded_distro_history'], () => {
        renderDistroSongPicker();
        setStatus('🔄 Release history tags reset! All songs ready for distribution.', 'success');
      });
    });
  }

  if (distroRefreshNamesBtn) {
    distroRefreshNamesBtn.addEventListener('click', () => {
      customDistroTitlesMap.clear();
      updateMultiTrackNamingPreview();
      setStatus(`🪄 Auto-regenerated multiple track upload names!`, 'success');
    });
  }

  if (distroNameTemplate) {
    distroNameTemplate.addEventListener('change', () => {
      customDistroTitlesMap.clear();
      updateMultiTrackNamingPreview();
    });
  }

  if (distroStripVersionCb) {
    distroStripVersionCb.addEventListener('change', () => {
      customDistroTitlesMap.clear();
      updateMultiTrackNamingPreview();
    });
  }

  if (distroTitleCaseCb) {
    distroTitleCaseCb.addEventListener('change', () => {
      customDistroTitlesMap.clear();
      updateMultiTrackNamingPreview();
    });
  }

  if (distroBulkNamesTextarea) {
    distroBulkNamesTextarea.addEventListener('input', () => {
      const lines = distroBulkNamesTextarea.value.split('\n').map(l => l.trim()).filter(Boolean);
      const activeTracks = getActiveDistroTracks();
      activeTracks.forEach((t, i) => {
        if (lines[i]) customDistroTitlesMap.set(t.uuid, lines[i]);
      });
    });
  }

  // ===== 🚀 1-CLICK MUSIC DISTRIBUTION (DISTROKID & STREAMING RELEASE) =====
  async function handleDistroKidLaunch() {
    const artist = (distroArtistName ? distroArtistName.value.trim() : '') || (customArtistInput ? customArtistInput.value.trim() : '') || 'LO';
    const album = (distroAlbumTitle ? distroAlbumTitle.value.trim() : '') || currentWorkspaceName || 'Studio Masterpiece Vol 1';
    const genre = distroPrimaryGenre ? distroPrimaryGenre.value : 'Pop';
    const songwriter = (distroSongwriterName ? distroSongwriterName.value.trim() : '') || 'Seth Jonny';
    const isExplicit = distroExplicitSelect ? (distroExplicitSelect.value === 'yes') : false;
    const platform = distroTargetPlatform ? distroTargetPlatform.value : 'distrokid';

    if (distroStatusBox) distroStatusBox.style.display = 'block';
    if (distroStatusText) distroStatusText.textContent = `🚀 Preparing multi-name upload payload for "${album}"...`;

    let activeTracks = getActiveDistroTracks();
    if (activeTracks.length === 0) activeTracks = detectedTracks;
    if (activeTracks.length === 0) {
      activeTracks = [
        { title: 'Track 01', uuid: 'custom-01' },
        { title: 'Track 02', uuid: 'custom-02' }
      ];
    }

    // 🛡️ Record tracks as uploaded to prevent duplicate uploads in future releases
    markSongsAsUploaded(activeTracks, album, artist);

    // Collect final auto-formatted multiple track names
    let finalTitles = [];
    if (distroNameTemplate && distroNameTemplate.value === 'custom_list' && distroBulkNamesTextarea && distroBulkNamesTextarea.value.trim()) {
      finalTitles = distroBulkNamesTextarea.value.split('\n').map(l => l.trim()).filter(Boolean);
    } else {
      finalTitles = activeTracks.map((t, idx) => getAutoFormattedTitle(t, idx, activeTracks.length));
    }

    const payload = {
      artist: artist,
      albumTitle: album,
      genre: genre,
      songwriter: songwriter,
      isExplicit: isExplicit,
      songs: activeTracks.map((t, idx) => ({
        trackNum: idx + 1,
        title: finalTitles[idx] || getAutoFormattedTitle(t, idx, activeTracks.length),
        uuid: t.uuid || '',
        tags: t.tags || ''
      }))
    };

    if (platform === 'universal_package') {
      await handleDistroExportPkg();
      return;
    }

    if (distroStatusText) distroStatusText.textContent = `🌐 Finding DistroKid portal & auto-filling multiple track names...`;

    try {
      chrome.tabs.query({ url: ['*://distrokid.com/*', '*://*.distrokid.com/*'] }, (tabs) => {
        let targetTabId = null;

        const injectScriptIntoTab = (tabId) => {
          setTimeout(() => {
            chrome.scripting.executeScript({
              target: { tabId: tabId },
              world: 'MAIN',
              func: (data) => {
                try {
                  const setNativeValue = (element, value) => {
                    if (!element) return;
                    const valueSetter = Object.getOwnPropertyDescriptor(element, 'value') ? Object.getOwnPropertyDescriptor(element, 'value').set : null;
                    const prototype = Object.getPrototypeOf(element);
                    const prototypeValueSetter = Object.getOwnPropertyDescriptor(prototype, 'value') ? Object.getOwnPropertyDescriptor(prototype, 'value').set : null;
                    
                    if (prototypeValueSetter && valueSetter !== prototypeValueSetter) {
                      prototypeValueSetter.call(element, value);
                    } else if (valueSetter) {
                      valueSetter.call(element, value);
                    } else {
                      element.value = value;
                    }
                    element.dispatchEvent(new Event('input', { bubbles: true }));
                    element.dispatchEvent(new Event('change', { bubbles: true }));
                  };

                  // 🎯 Dedicated Precision Selectors for DistroKid Song Inputs (Strictly excludes Album Title)
                  const getSongTitleInput = (trackNum, idx) => {
                    let el = document.querySelector(
                      `#song_title_${trackNum}, input[name="song_title_${trackNum}"], ` +
                      `#track_title_${trackNum}, input[name="track_title_${trackNum}"], ` +
                      `#title_${trackNum}, input[name="title_${trackNum}"], ` +
                      `input[name*="song_title_${trackNum}"], input[id*="song_title_${trackNum}"]`
                    );
                    if (el) return el;

                    const songInputs = Array.from(document.querySelectorAll('input[type="text"], input:not([type])')).filter(inp => {
                      const n = (inp.name || '').toLowerCase();
                      const id = (inp.id || '').toLowerCase();
                      const p = (inp.placeholder || '').toLowerCase();
                      const isAlbum = n.includes('album') || n.includes('release') || id.includes('album') || id.includes('release') || p.includes('album') || p.includes('release');
                      if (isAlbum) return false;
                      return n.includes('title') || id.includes('title') || p.includes('song title') || p.includes('track title');
                    });

                    return songInputs[idx] || null;
                  };

                  const getSongwriterInput = (trackNum, idx) => {
                    let el = document.querySelector(
                      `input[name="songwriter_real_name_${trackNum}"], input[name="songwriter_${trackNum}"], ` +
                      `input[name="composer_${trackNum}"], input[id*="songwriter_${trackNum}"]`
                    );
                    if (el) return el;

                    const swInputs = Array.from(document.querySelectorAll('input[type="text"], input:not([type])')).filter(inp => {
                      const n = (inp.name || '').toLowerCase();
                      const id = (inp.id || '').toLowerCase();
                      const p = (inp.placeholder || '').toLowerCase();
                      return n.includes('songwriter') || id.includes('songwriter') || p.includes('songwriter') || p.includes('composer');
                    });

                    return swInputs[idx] || null;
                  };

                  const getAudioFileInput = (trackNum, idx) => {
                    let el = document.querySelector(
                      `input[type="file"][name="audio_${trackNum}"], input[type="file"]#audio_${trackNum}, ` +
                      `input[type="file"][name*="audio_${trackNum}"], input[type="file"][id*="audio_${trackNum}"], ` +
                      `input[type="file"][name*="file_${trackNum}"], input[type="file"][id*="file_${trackNum}"]`
                    );
                    if (el) return el;

                    const audioInputs = Array.from(document.querySelectorAll('input[type="file"]')).filter(inp => {
                      const n = (inp.name || '').toLowerCase();
                      const id = (inp.id || '').toLowerCase();
                      const acc = (inp.accept || '').toLowerCase();
                      const isArt = n.includes('art') || id.includes('art') || acc.includes('image');
                      if (isArt) return false;
                      return acc.includes('audio') || n.includes('audio') || id.includes('audio') || n.includes('file') || id.includes('file');
                    });

                    return audioInputs[idx] || null;
                  };

                  const fillAllFields = () => {
                    // A. Song Count Dropdown
                    const songCount = data.songs.length;
                    const songCountSelect = document.querySelector('select[name="numSongs"], #numSongs, select[name="number_of_songs"], select[id*="num_songs"], select[name*="quantity"]');
                    if (songCountSelect) {
                      for (const opt of songCountSelect.options) {
                        if (parseInt(opt.value) === songCount || opt.text.startsWith(String(songCount))) {
                          songCountSelect.value = opt.value;
                          songCountSelect.dispatchEvent(new Event('change', { bubbles: true }));
                          break;
                        }
                      }
                    }

                    // B. Artist / Band Name
                    const artistInput = document.querySelector('input[name="artist_name"], #artist_name, input[name="artist"], input[placeholder*="Artist" i]');
                    if (artistInput) setNativeValue(artistInput, data.artist);

                    // C. Album / Release Title
                    const albumInput = document.querySelector('input[name="album_title"], #album_title, input[name="release_title"], input[placeholder*="Album" i]');
                    if (albumInput) setNativeValue(albumInput, data.albumTitle);

                    // D. Primary Genre
                    const genreSelect = document.querySelector('select[name="genre"], #genre, select[name="primary_genre"]');
                    if (genreSelect) {
                      for (const opt of genreSelect.options) {
                        if (opt.text.toLowerCase().includes(data.genre.toLowerCase()) || opt.value.toLowerCase().includes(data.genre.toLowerCase())) {
                          genreSelect.value = opt.value;
                          genreSelect.dispatchEvent(new Event('change', { bubbles: true }));
                          break;
                        }
                      }
                    }

                    // E. "Has this album been previously released?" -> Auto-select NO
                    document.querySelectorAll('input[type="radio"]').forEach(r => {
                      const name = (r.name || '').toLowerCase();
                      const val = (r.value || '').toLowerCase();
                      if ((name.includes('previously') || name.includes('released')) && (val === 'no' || val === '0' || val === 'false')) {
                        r.checked = true;
                        r.dispatchEvent(new Event('change', { bubbles: true }));
                      }
                    });

                    // F. Multiple Track Titles, Songwriters, Explicit, Featured, & Version Radios
                    data.songs.forEach((song, i) => {
                      const num = i + 1;
                      // Title (Accurate, non-shifted!)
                      const titleInput = getSongTitleInput(num, i);
                      if (titleInput) setNativeValue(titleInput, song.title);

                      // Songwriter legal name
                      const swInput = getSongwriterInput(num, i);
                      if (swInput) setNativeValue(swInput, data.songwriter);

                      // Featured Artist: "No, don't show any other artists in song title"
                      document.querySelectorAll(`input[name*="featured_${num}" i], input[name*="feat_${num}" i], input[id*="featured_${num}" i]`).forEach(r => {
                        if (r.value.toLowerCase().includes('no') || r.value === '0') {
                          r.checked = true;
                          r.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      });

                      // Version Info: "No, this is the normal version"
                      document.querySelectorAll(`input[name*="version_${num}" i], input[id*="version_${num}" i]`).forEach(r => {
                        if (r.value.toLowerCase().includes('no') || r.value === '0' || r.value.toLowerCase().includes('normal')) {
                          r.checked = true;
                          r.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      });

                      // Songwriter Type: "I wrote this song, or manage the songwriter" / "Music & Lyrics"
                      document.querySelectorAll(`input[name*="songwriter_slug_${num}" i], input[name*="songwriter_type_${num}" i]`).forEach(r => {
                        if (r.value.toLowerCase().includes('original') || r.value.toLowerCase().includes('music') || r.value === 'lyrics_and_music') {
                          r.checked = true;
                          r.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      });

                      // Explicit lyrics radio
                      document.querySelectorAll(`input[name*="explicit_${num}" i]`).forEach(r => {
                        if (data.isExplicit && (r.value === 'yes' || r.value === '1')) {
                          r.checked = true;
                          r.dispatchEvent(new Event('change', { bubbles: true }));
                        } else if (!data.isExplicit && (r.value === 'no' || r.value === '0')) {
                          r.checked = true;
                          r.dispatchEvent(new Event('change', { bubbles: true }));
                        }
                      });
                    });

                    // G. Mandatory Agreement Checkboxes (Bottom of DistroKid)
                    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
                      const id = (cb.id || '').toLowerCase();
                      const name = (cb.name || '').toLowerCase();
                      if (id.includes('youtube') || id.includes('terms') || id.includes('agreement') || id.includes('rights') || id.includes('authorize') ||
                          name.includes('youtube') || name.includes('terms') || name.includes('agreement') || name.includes('rights') || name.includes('authorize')) {
                        cb.checked = true;
                        cb.dispatchEvent(new Event('change', { bubbles: true }));
                      }
                    });
                  };

                  // Run immediate + 3 retry passes for dynamically rendered fields
                  fillAllFields();
                  setTimeout(fillAllFields, 800);
                  setTimeout(fillAllFields, 1800);
                  setTimeout(fillAllFields, 3000);

                  // F. Floating Suno Studio Companion Dashboard on DistroKid
                  let companion = document.getElementById('suno-distro-companion');
                  if (!companion) {
                    companion = document.createElement('div');
                    companion.id = 'suno-distro-companion';
                    companion.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:9999999; background:linear-gradient(145deg, #0f1715, #141b18); border:2px solid #2ed573; color:#f4e9dc; padding:14px 16px; border-radius:12px; box-shadow:0 12px 40px rgba(0,0,0,0.9); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; font-size:12px; display:flex; flex-direction:column; gap:8px; width:380px; max-height:85vh; overflow-y:auto; animation:slideIn 0.3s ease;';
                    
                    const parseCleanTitle = (filename) => {
                      if (!filename) return 'Track';
                      let name = filename.replace(/\.[a-z0-9]+$/i, '');
                      name = name.replace(/^(?:track\s*)?\d+\s*[-._]\s*/i, '');
                      name = name.replace(/\bv\d+(\.\d+)?\b/gi, '')
                                 .replace(/\[\s*(inst|instrumental|clean|raw|master)\s*\]/gi, '')
                                 .replace(/\(\s*(inst|instrumental|clean|raw|master)\s*\)/gi, '')
                                 .replace(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi, '')
                                 .replace(/[-_]/g, ' ')
                                 .replace(/\s+/g, ' ')
                                 .trim();
                      if (name) {
                        name = name.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
                      }
                      return name || 'Track';
                    };

                    // Detect live artist on DistroKid DOM (Strictly excludes billing / credit card info)
                    let liveArtist = data.artist || 'Avren Cole';
                    const invalidKeywords = ['billed', 'card', 'ending', 'plan', 'payment', 'subscription', 'upgrade'];
                    const artistHeading = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,span,label,p')).find(e => {
                      const t = e.textContent.trim().toLowerCase();
                      return t === 'artist/band name' || t.startsWith('artist/band name');
                    });
                    if (artistHeading) {
                      const parentSec = artistHeading.closest('div, section, tr') || artistHeading.parentElement;
                      if (parentSec) {
                        const inp = parentSec.querySelector('select, input');
                        if (inp && inp.value && inp.value.trim().length > 0) {
                          liveArtist = inp.value.trim();
                        } else {
                          const raw = parentSec.textContent.replace(/artist\/band name/gi, '').replace(/\(?change\)?/gi, '').trim();
                          if (raw && raw.length > 1 && raw.length < 50 && !invalidKeywords.some(k => raw.toLowerCase().includes(k))) {
                            liveArtist = raw;
                          }
                        }
                      }
                    }

                    const renderTrackListHtml = (songsList) => {
                      return songsList.map((s, idx) => `
                        <div class="suno-track-slot-row" data-track="${idx+1}" style="display:flex; align-items:center; justify-content:space-between; gap:6px; background:rgba(0,0,0,0.45); padding:5px 8px; border-radius:6px; font-size:11px; border:1px solid rgba(255,255,255,0.06);">
                          <div style="flex:1; overflow:hidden; display:flex; flex-direction:column; gap:2px;">
                            <div style="display:flex; align-items:center; gap:4px;">
                              <span style="font-weight:bold; color:#2ed573;">#${idx+1}</span>
                              <span class="suno-track-title-display" style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:#f4e9dc; font-weight:600;">${s.title}</span>
                            </div>
                            <span class="suno-track-upload-status" style="font-size:9px; color:#a4b0be;">${s.fileAttached ? `✅ ${s.fileAttached}` : 'No file attached'}</span>
                          </div>
                          <div style="display:flex; gap:3px;">
                            <input type="file" class="suno-manual-track-input" data-track="${idx+1}" accept="audio/*" style="display:none;">
                            <button class="suno-manual-pick-btn" data-track="${idx+1}" style="background:rgba(46,213,115,0.2); border:1px solid #2ed573; color:#2ed573; border-radius:4px; padding:2px 6px; font-size:9.5px; font-weight:bold; cursor:pointer;" title="Pick file for Track #${idx+1} & auto-name title">📁 Upload</button>
                            <button class="suno-copy-btn" data-text="${s.title.replace(/"/g, '&quot;')}" style="background:rgba(255,255,255,0.1); color:#f4e9dc; border:none; border-radius:4px; padding:2px 6px; font-size:9.5px; cursor:pointer;">Copy</button>
                          </div>
                        </div>
                      `).join('');
                    };

                    let currentSongs = data.songs.slice();

                    companion.innerHTML = `
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                        <span style="font-weight:800; color:#2ed573; font-size:13px;">⚡ Suno AI Studio Pro: Auto-Uploader</span>
                        <button id="suno-companion-close" style="background:none; border:none; color:#a4b0be; cursor:pointer; font-size:16px;">✕</button>
                      </div>
                      <div id="suno-companion-header-info" style="font-size:11px; color:#a4b0be;">Release: <strong>"${data.albumTitle}"</strong> by <strong>${liveArtist}</strong> (<span id="suno-companion-track-count">${currentSongs.length}</span> Tracks)</div>
                      
                      <div id="suno-companion-tracks-container" style="display:flex; flex-direction:column; gap:4px; margin:4px 0; max-height:220px; overflow-y:auto; padding-right:2px;">
                        ${renderTrackListHtml(currentSongs)}
                      </div>

                      <div style="display:flex; flex-direction:column; gap:6px;">
                        <button id="suno-refill-btn" style="width:100%; background:linear-gradient(135deg, #10ac84, #1dd1a1); color:#081d14; border:none; border-radius:6px; padding:7px; font-weight:800; font-size:11px; cursor:pointer;">⚡ Auto-Fill All <span id="suno-companion-btn-count">${currentSongs.length}</span> Track Titles</button>
                        
                        <div style="background:rgba(0,0,0,0.5); border:1px dashed #2ed573; border-radius:6px; padding:8px; text-align:center;">
                          <input type="file" id="suno-companion-folder-input" multiple accept="audio/*,image/*" style="display:none;">
                          <button id="suno-companion-folder-btn" style="background:rgba(46,213,115,0.15); border:1px solid #2ed573; color:#2ed573; border-radius:5px; padding:5px 8px; font-weight:bold; font-size:10.5px; cursor:pointer; width:100%;">
                            📁 Batch Select Audio Files (Auto-Upload & Auto-Name All Slots)
                          </button>
                          <div id="suno-companion-attach-status" style="font-size:9.5px; color:#a4b0be; margin-top:4px;">Auto-extracts clean song titles from filenames</div>
                        </div>
                      </div>
                    `;
                    document.body.appendChild(companion);

                    document.getElementById('suno-companion-close').onclick = () => companion.remove();
                    document.getElementById('suno-refill-btn').onclick = () => {
                      fillAllFields();
                      alert('⚡ Suno Studio: All multiple track titles & songwriter fields auto-filled!');
                    };

                    const bindTrackRowListeners = () => {
                      companion.querySelectorAll('.suno-manual-pick-btn').forEach(btn => {
                        const trackNum = parseInt(btn.getAttribute('data-track'));
                        const fileInput = companion.querySelector(`.suno-manual-track-input[data-track="${trackNum}"]`);
                        if (btn && fileInput) {
                          btn.onclick = () => fileInput.click();
                          fileInput.onchange = (e) => {
                            const file = e.target.files[0];
                            if (!file) return;

                            const cleanTitle = parseCleanTitle(file.name);
                            
                            // Accurate title input match (trackNum - 1)
                            const titleInput = getSongTitleInput(trackNum, trackNum - 1);
                            if (titleInput) setNativeValue(titleInput, cleanTitle);

                            // Accurate audio file input match
                            const audioInput = getAudioFileInput(trackNum, trackNum - 1);
                            if (audioInput) {
                              try {
                                const dt = new DataTransfer();
                                dt.items.add(file);
                                audioInput.files = dt.files;
                                audioInput.dispatchEvent(new Event('change', { bubbles: true }));
                              } catch(err) { console.warn(err); }
                            }

                            const row = companion.querySelector(`.suno-track-slot-row[data-track="${trackNum}"]`);
                            if (row) {
                              const titleDisp = row.querySelector('.suno-track-title-display');
                              const statusDisp = row.querySelector('.suno-track-upload-status');
                              if (titleDisp) titleDisp.textContent = cleanTitle;
                              if (statusDisp) {
                                statusDisp.textContent = `✅ File attached: ${file.name.substring(0, 25)}...`;
                                statusDisp.style.color = '#2ed573';
                              }
                            }
                          };
                        }
                      });

                      companion.querySelectorAll('.suno-copy-btn').forEach(btn => {
                        btn.onclick = () => {
                          navigator.clipboard.writeText(btn.getAttribute('data-text'));
                          btn.textContent = 'Copied!';
                          setTimeout(() => btn.textContent = 'Copy', 1500);
                        };
                      });
                    };

                    bindTrackRowListeners();

                    // Batch Audio Files Selector (Auto-Upload & Auto-Name All Slots)
                    const folderInput = document.getElementById('suno-companion-folder-input');
                    const folderBtn = document.getElementById('suno-companion-folder-btn');
                    const attachStatus = document.getElementById('suno-companion-attach-status');

                    if (folderBtn && folderInput) {
                      folderBtn.onclick = () => folderInput.click();
                      folderInput.onchange = (e) => {
                        const files = Array.from(e.target.files);
                        if (files.length === 0) return;

                        let attachedWavs = 0;
                        let attachedArt = false;

                        // 1. Cover Artwork
                        const artFile = files.find(f => f.type.startsWith('image/') || /\.(png|jpe?g|webp)$/i.test(f.name));
                        if (artFile) {
                          const artInput = document.querySelector('input[type="file"][name*="artwork"], input[type="file"][id*="artwork"], input[type="file"][accept*="image"]');
                          if (artInput) {
                            try {
                              const dt = new DataTransfer();
                              dt.items.add(artFile);
                              artInput.files = dt.files;
                              artInput.dispatchEvent(new Event('change', { bubbles: true }));
                              attachedArt = true;
                            } catch(err) { console.warn(err); }
                          }
                        }

                        // 2. Sort audio files naturally
                        const audioFiles = files.filter(f => f.type.startsWith('audio/') || /\.(wav|flac|mp3|m4a|aiff)$/i.test(f.name))
                                                .sort((a,b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

                        if (audioFiles.length === 0) return;

                        // 3. Set song count on DistroKid dropdown to match uploaded audio files count!
                        const songCount = audioFiles.length;
                        const songCountSelect = document.querySelector('select[name="numSongs"], #numSongs, select[name="number_of_songs"], select[id*="num_songs"], select[name*="quantity"]');
                        if (songCountSelect) {
                          for (const opt of songCountSelect.options) {
                            if (parseInt(opt.value) === songCount || opt.text.startsWith(String(songCount))) {
                              songCountSelect.value = opt.value;
                              songCountSelect.dispatchEvent(new Event('change', { bubbles: true }));
                              break;
                            }
                          }
                        }

                        // 4. Update companion data & rebuild track rows list for all files
                        currentSongs = audioFiles.map((file, idx) => ({
                          trackNum: idx + 1,
                          title: parseCleanTitle(file.name),
                          fileAttached: file.name
                        }));

                        const trackCountSpan = document.getElementById('suno-companion-track-count');
                        const btnCountSpan = document.getElementById('suno-companion-btn-count');
                        const tracksContainer = document.getElementById('suno-companion-tracks-container');

                        if (trackCountSpan) trackCountSpan.textContent = String(songCount);
                        if (btnCountSpan) btnCountSpan.textContent = String(songCount);
                        if (tracksContainer) {
                          tracksContainer.innerHTML = renderTrackListHtml(currentSongs);
                          bindTrackRowListeners();
                        }

                        // 5. Attach audio files AND auto-fill titles on DistroKid slots accurately!
                        const attachFilesToSlots = () => {
                          audioFiles.forEach((file, idx) => {
                            const trackNum = idx + 1;
                            const cleanTitle = parseCleanTitle(file.name);

                            // Set title on DistroKid (with exact slot matching)
                            const titleInput = getSongTitleInput(trackNum, idx);
                            if (titleInput) setNativeValue(titleInput, cleanTitle);

                            // Set songwriter legal name
                            const swInput = getSongwriterInput(trackNum, idx);
                            if (swInput) setNativeValue(swInput, data.songwriter);

                            // Set file on DistroKid
                            const audioInput = getAudioFileInput(trackNum, idx);
                            if (audioInput) {
                              try {
                                const dt = new DataTransfer();
                                dt.items.add(file);
                                audioInput.files = dt.files;
                                audioInput.dispatchEvent(new Event('change', { bubbles: true }));
                                attachedWavs++;
                              } catch(err) { console.warn(err); }
                            }
                          });
                        };

                        attachFilesToSlots();
                        setTimeout(attachFilesToSlots, 800);
                        setTimeout(attachFilesToSlots, 1600);

                        if (attachStatus) {
                          attachStatus.textContent = `✅ Attached & Auto-Named all ${songCount} tracks${attachedArt ? ' + 1 Artwork' : ''}!`;
                          attachStatus.style.color = '#2ed573';
                        }
                      };
                    }
                  }
                } catch(e) {
                  console.error('[DistroKid Bridge Error]', e);
                }
              },
              args: [payload]
            });
          }, 800);
        };

        if (tabs && tabs.length > 0) {
          targetTabId = tabs[0].id;
          chrome.tabs.update(targetTabId, { active: true });
          if (!tabs[0].url.includes('/new')) {
            chrome.tabs.update(targetTabId, { url: 'https://distrokid.com/new/' }, (updatedTab) => {
              chrome.tabs.onUpdated.addListener(function listener(tid, info) {
                if (tid === updatedTab.id && info.status === 'complete') {
                  chrome.tabs.onUpdated.removeListener(listener);
                  injectScriptIntoTab(updatedTab.id);
                }
              });
            });
          } else {
            injectScriptIntoTab(targetTabId);
          }
        } else {
          chrome.tabs.create({ url: 'https://distrokid.com/new/' }, (newTab) => {
            chrome.tabs.onUpdated.addListener(function listener(tid, info) {
              if (tid === newTab.id && info.status === 'complete') {
                chrome.tabs.onUpdated.removeListener(listener);
                injectScriptIntoTab(newTab.id);
              }
            });
          });
        }
      });

      if (distroStatusText) distroStatusText.textContent = `✅ DistroKid portal connected & multiple song names auto-filled!`;
      setStatus(`🚀 DistroKid upload connected with ${activeTracks.length} auto-named tracks!`, 'success');
    } catch(err) {
      if (distroStatusText) distroStatusText.textContent = `❌ Error: ${err.message}`;
    }
  }

  async function handleDistroExportPkg() {
    const artist = (distroArtistName ? distroArtistName.value.trim() : '') || 'LO';
    const album = (distroAlbumTitle ? distroAlbumTitle.value.trim() : '') || currentWorkspaceName || 'Studio Masterpiece Vol 1';
    const genre = distroPrimaryGenre ? distroPrimaryGenre.value : 'Pop';
    const songwriter = (distroSongwriterName ? distroSongwriterName.value.trim() : '') || 'Seth Jonny';
    const isExplicit = distroExplicitSelect ? (distroExplicitSelect.value === 'yes') : false;

    let tracks = getActiveDistroTracks();
    if (tracks.length === 0) tracks = detectedTracks;

    // 🛡️ Record tracks as uploaded
    markSongsAsUploaded(tracks, album, artist);

    // Generate Standardized metadata.csv for DSP Distributors (DistroKid / TuneCore / CD Baby)
    let csvContent = 'Track Number,Track Title,Artist Name,Album Title,Primary Genre,Songwriter Legal Name,Explicit (Yes/No),ISRC,Duration (Sec),Audio URL\n';
    tracks.forEach((t, i) => {
      const trNum = String(i + 1).padStart(2, '0');
      const autoTitle = getAutoFormattedTitle(t, i, tracks.length);
      const trTitle = `"${autoTitle.replace(/"/g, '""')}"`;
      const art = `"${artist.replace(/"/g, '""')}"`;
      const alb = `"${album.replace(/"/g, '""')}"`;
      const gen = `"${genre.replace(/"/g, '""')}"`;
      const sw = `"${songwriter.replace(/"/g, '""')}"`;
      const exp = isExplicit ? 'Yes' : 'No';
      const isrc = `""`;
      const dur = t.duration || '180';
      const url = `"${t.audioUrl || ''}"`;
      csvContent += `${trNum},${trTitle},${art},${alb},${gen},${sw},${exp},${isrc},${dur},${url}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const cleanAlbum = album.replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim() || 'Album';
    const filename = `Suno_Studio/${cleanAlbum}/${cleanAlbum}_Distribution_Metadata.csv`;

    chrome.downloads.download({
      url: url,
      filename: filename,
      saveAs: false
    });

    if (distroStatusBox) distroStatusBox.style.display = 'block';
    if (distroStatusText) distroStatusText.textContent = `📦 Distribution Metadata CSV exported to Suno_Studio/${cleanAlbum}/!`;
    setStatus(`📦 Exported Distribution Metadata CSV for "${album}"!`, 'success');
  }

  if (distroLaunchBtn) {
    distroLaunchBtn.addEventListener('click', handleDistroKidLaunch);
  }

  if (distroExportPkgBtn) {
    distroExportPkgBtn.addEventListener('click', handleDistroExportPkg);
  }

  // 📁 Manual Select Downloads/Suno_Studio/ Folder Picker
  const distroFolderDropzone = document.getElementById('distro-folder-dropzone');
  const distroFolderInput = document.getElementById('distro-folder-input');
  const distroSelectedFolderText = document.getElementById('distro-selected-folder-text');

  if (distroFolderDropzone && distroFolderInput) {
    distroFolderDropzone.addEventListener('click', () => distroFolderInput.click());
    distroFolderInput.addEventListener('change', (e) => {
      const files = Array.from(e.target.files);
      if (files.length === 0) return;
      localFolderFiles.wavs = files.filter(f => /\.(wav|flac|mp3|m4a|aiff)$/i.test(f.name))
                                   .sort((a,b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      localFolderFiles.arts = files.filter(f => /\.(png|jpe?g|webp)$/i.test(f.name));

      // 🪄 Auto-extract and assign clean song titles from selected local audio files!
      if (localFolderFiles.wavs.length > 0) {
        const activeTracks = getActiveDistroTracks();
        localFolderFiles.wavs.forEach((file, idx) => {
          let name = file.name.replace(/\.[a-z0-9]+$/i, '')
                              .replace(/^(?:track\s*)?\d+\s*[-._]\s*/i, '')
                              .replace(/\bv\d+(\.\d+)?\b/gi, '')
                              .replace(/\[\s*(inst|instrumental|clean|raw|master)\s*\]/gi, '')
                              .replace(/\(\s*(inst|instrumental|clean|raw|master)\s*\)/gi, '')
                              .replace(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/gi, '')
                              .replace(/[-_]/g, ' ')
                              .replace(/\s+/g, ' ')
                              .trim();
          if (name) {
            name = name.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
          }
          if (activeTracks[idx]) {
            customDistroTitlesMap.set(activeTracks[idx].uuid, name || `Track ${idx + 1}`);
          }
        });
        updateMultiTrackNamingPreview();
        setStatus(`🪄 Auto-named ${localFolderFiles.wavs.length} titles from local audio files!`, 'success');
      }

      updateFolderMatchStatus();
      renderDistroSongPicker();
    });
  }

  // 🚀 Live Render on Drawer Expansion
  if (distroDrawer) {
    distroDrawer.addEventListener('toggle', () => {
      if (distroDrawer.open) {
        renderDistroSongPicker();
      }
    });
  }

  // 🌐 Distributor Target Platform Switcher & Toggle to DistroKid
  if (distroTargetPlatform) {
    distroTargetPlatform.addEventListener('change', () => {
      const platform = distroTargetPlatform.value;
      autoSave('suno_distro_platform', platform);
      if (platform === 'distrokid') {
        chrome.tabs.query({ url: ['*://distrokid.com/*', '*://*.distrokid.com/*'] }, (tabs) => {
          if (tabs && tabs.length > 0) {
            chrome.tabs.update(tabs[0].id, { active: true });
            setStatus('🌐 Switched to DistroKid upload tab!', 'info');
          } else {
            chrome.tabs.create({ url: 'https://distrokid.com/new/' });
            setStatus('🌐 Opening DistroKid upload portal...', 'info');
          }
        });
      }
    });
  }

  // 👤 Universal DistroKid Artist Scanner (Searches across ALL tabs/windows)
  async function scanDistroKidArtist(notify = false) {
    if (distroScanArtistBtn) distroScanArtistBtn.textContent = '⏳ Scanning...';
    try {
      chrome.tabs.query({ url: ['*://distrokid.com/*', '*://*.distrokid.com/*'] }, async (tabs) => {
        let targetTab = (tabs && tabs.length > 0) ? tabs[0] : null;

        if (!targetTab) {
          try {
            const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
            if (activeTab && activeTab.url && activeTab.url.includes('distrokid.com')) {
              targetTab = activeTab;
            }
          } catch(e) {}
        }

        if (!targetTab || !targetTab.id) {
          if (distroScanArtistBtn) distroScanArtistBtn.textContent = '⚡ Auto-Scan DistroKid';
          if (notify) setStatus('⚠️ No DistroKid tab found. Please open distrokid.com/new/', 'info');
          return;
        }

        chrome.scripting.executeScript({
          target: { tabId: targetTab.id },
          func: () => {
            const invalidKeywords = ['billed', 'card', 'ending', 'plan', 'payment', 'subscription', 'upgrade', 'artist/band'];

            // Pattern 1: Direct input or select element
            const el = document.querySelector('select[name="artist_name"], #artist_name, input[name="artist_name"], input[placeholder*="Artist" i]');
            if (el && el.value && el.value.trim().length > 0) {
              const val = (el.selectedOptions && el.selectedOptions[0]?.text) || el.value;
              if (val && val.trim().length > 0 && !invalidKeywords.some(k => val.toLowerCase().includes(k))) return val.trim();
            }

            // Pattern 2: Spotify / Apple verification banner text: "appear in Spotify alongside your other Avren Cole release(s)"
            const allSpans = document.querySelectorAll('p, div, span, label, h1, h2, h3, h4');
            for (const sp of allSpans) {
              const m = sp.textContent.match(/alongside your other\s+([^.]+?)\s+release/i);
              if (m && m[1]) {
                const found = m[1].trim();
                if (found && !invalidKeywords.some(k => found.toLowerCase().includes(k))) return found;
              }
            }

            // Pattern 3: Header artist badge or text inside artist row
            const artistHeading = Array.from(document.querySelectorAll('h1,h2,h3,h4,div,span,label,p')).find(e => {
              const t = e.textContent.trim().toLowerCase();
              return t === 'artist/band name' || t.startsWith('artist/band name');
            });
            if (artistHeading) {
              const parentSec = artistHeading.closest('div, section, tr') || artistHeading.parentElement;
              if (parentSec) {
                const inp = parentSec.querySelector('select, input');
                if (inp && inp.value && inp.value.trim().length > 0) {
                  return inp.value.trim();
                }
                const raw = parentSec.textContent.replace(/artist\/band name/gi, '').replace(/\(?change\)?/gi, '').trim();
                if (raw && raw.length > 1 && raw.length < 50 && !invalidKeywords.some(k => raw.toLowerCase().includes(k))) {
                  return raw;
                }
              }
            }

            return '';
          }
        }, (res) => {
          if (distroScanArtistBtn) distroScanArtistBtn.textContent = '⚡ Auto-Scan DistroKid';
          if (res && res[0] && res[0].result) {
            const dkArtist = res[0].result.trim();
            if (dkArtist && distroArtistName) {
              distroArtistName.value = dkArtist;
              if (customArtistInput) customArtistInput.value = dkArtist;
              autoSave('suno_distro_artist', dkArtist);
              updateMultiTrackNamingPreview();
              if (notify) setStatus(`✅ Auto-scanned artist from DistroKid: "${dkArtist}"!`, 'success');
              return;
            }
          }
          if (notify) setStatus('DistroKid page scanned. Artist field up to date!', 'info');
        });
      });
    } catch(err) {
      if (distroScanArtistBtn) distroScanArtistBtn.textContent = '⚡ Auto-Scan DistroKid';
      if (notify) setStatus('Scan note: ' + err.message, 'info');
    }
  }

  if (distroScanArtistBtn) {
    distroScanArtistBtn.addEventListener('click', () => scanDistroKidArtist(true));
  }

  // Auto-scan on initialization
  scanDistroKidArtist(false);

  // Open external links reliably in a new tab
  document.querySelectorAll('a[target="_blank"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (a.href) chrome.tabs.create({ url: a.href });
    });
  });

  // 🔄 Automatic Cleanup & Clear Stale Data on Extension Close
  const handleExtensionClose = () => {
    try {
      chrome.storage.local.remove(['suno_detected_tracks', 'suno_captured_clips_store']);
      localStorage.removeItem('suno_captured_clips_store');
      localStorage.removeItem('suno_last_api_url');
    } catch(e) {}
  };

  window.addEventListener('beforeunload', handleExtensionClose);
  window.addEventListener('pagehide', handleExtensionClose);
  window.addEventListener('unload', handleExtensionClose);

  // 🔄 Auto-Reload when navigating between workspaces or switching tabs in Suno
  try {
    let lastNavigatedUrl = '';
    chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
      if (tab && tab.url && tab.url.includes('suno.com') && changeInfo.url && changeInfo.url !== lastNavigatedUrl) {
        lastNavigatedUrl = changeInfo.url;
        runSmartScan();
      }
    });

    chrome.tabs.onActivated.addListener(async (activeInfo) => {
      try {
        const activeTab = await chrome.tabs.get(activeInfo.tabId);
        if (activeTab && activeTab.url && activeTab.url.includes('suno.com')) {
          runSmartScan();
        }
      } catch(e) {}
    });
  } catch(e) {}

  // 🚀 Load Stored Settings & Start Fresh Live Scan
  loadSettings().then(() => {
    if (bypassCoverUploadCb && scrambleStrengthSelect) {
      syncSettingsToPage({
        suno_bypass_cover_upload: bypassCoverUploadCb.checked,
        suno_scramble_strength: scrambleStrengthSelect.value
      });
    }
    runSmartScan();
  });
});
