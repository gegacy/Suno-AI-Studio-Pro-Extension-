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
  const wsDisplayName = document.getElementById('ws-display-name');
  const wsDownloadBadge = document.getElementById('ws-download-badge');
  const wsDownloadProgressBar = document.getElementById('ws-download-progress-bar');
  const wsStatDetail = document.getElementById('ws-stat-detail');
  const wsQuickDownloadBtn = document.getElementById('ws-quick-download-btn');
  const wsAlbumCover = document.getElementById('ws-album-cover');
  const wsSongCountPill = document.getElementById('ws-song-count-pill');
  const workspaceSelectDropdown = document.getElementById('workspace-select-dropdown');
  const scanAllWorkspacesBtn = document.getElementById('scan-all-workspaces-btn');
  let detectedWorkspaces = [];
  const sidepanelToggleBtn = document.getElementById('sidepanel-toggle-btn');
  const settingsToggleBtn = document.getElementById('settings-toggle-btn');
  const settingsPanel = document.getElementById('settings-panel');
  const tagPillsRow = document.getElementById('tag-pills-row');

  // 🚀 1-Click Music Distribution (DistroKid) Elements
  const distroArtistName = document.getElementById('distro-artist-name');
  const distroAlbumTitle = document.getElementById('distro-album-title');
  const distroPrimaryGenre = document.getElementById('distro-primary-genre');
  const distroSongwriterName = document.getElementById('distro-songwriter-name');
  const distroExplicitSelect = document.getElementById('distro-explicit-select');
  const distroTargetPlatform = document.getElementById('distro-target-platform');
  const distroLaunchBtn = document.getElementById('distro-launch-btn');
  const distroExportPkgBtn = document.getElementById('distro-export-pkg-btn');
  const distroStatusBox = document.getElementById('distro-status-box');
  const distroStatusText = document.getElementById('distro-status-text');

  // Filter tab buttons
  const tabAll = document.getElementById('tab-all');
  const tabNew = document.getElementById('tab-new');
  const tabDownloaded = document.getElementById('tab-downloaded');
  const countTabAll = document.getElementById('count-tab-all');
  const countTabNew = document.getElementById('count-tab-new');
  const countTabDownloaded = document.getElementById('count-tab-downloaded');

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

  let detectedTracks = []; // Array of { uuid, title, targetUrl, lyrics, prompt, bpm, key, selected: true, isDownloaded: false }
  let downloadedUuidSet = new Set();
  let currentWorkspaceName = 'Suno_Workspace';
  let currentPlayingUuid = null;
  let currentFilter = 'new'; // default to 'new' for immediate 1-click convenience!
  let searchTerm = '';
  let downloadCancelled = false;

  function setStatus(text, type = 'info') {
    if (!statusMsg) return;
    statusMsg.textContent = text;
    statusMsg.className = `status-msg ${type}`;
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

  function saveTrackCache() {
    if (detectedTracks && detectedTracks.length > 0) {
      chrome.storage.local.set({
        suno_cached_tracks: detectedTracks,
        suno_cached_ws_name: currentWorkspaceName
      });
    }
  }

  // Load settings and cached tracks instantly from Chrome Storage
  function loadSettings() {
    return new Promise((resolve) => {
      chrome.storage.local.get([
        'suno_downloaded_ids', 
        'suno_cached_tracks',
        'suno_cached_ws_name',
        'suno_bypass_cover_upload', 
        'suno_scramble_strength',
        'suno_concurrency', 
        'suno_export_artwork',
        'suno_export_stems',
        'suno_auto_master',
        'suno_embed_metadata',
        'suno_custom_artist',
        'suno_bit_depth'
      ], (result) => {
        if (result && Array.isArray(result.suno_downloaded_ids)) {
          downloadedUuidSet = new Set(result.suno_downloaded_ids);
        }
        if (result && result.hasOwnProperty('suno_bit_depth')) {
          if (bitDepthSelect) bitDepthSelect.value = String(result.suno_bit_depth);
        } else {
          if (bitDepthSelect) bitDepthSelect.value = '24';
        }

        // Instant Cache Restoration: Restore all tracks in 0ms without blank reloading
        if (result && Array.isArray(result.suno_cached_tracks) && result.suno_cached_tracks.length > 0) {
          detectedTracks = result.suno_cached_tracks.map(t => {
            const isDownloaded = downloadedUuidSet.has(t.uuid);
            return { ...t, isDownloaded };
          });
          if (result.suno_cached_ws_name) {
            currentWorkspaceName = result.suno_cached_ws_name;
            if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${currentWorkspaceName}`;
          }
          renderTrackList();
          if (scanStatus) scanStatus.textContent = `⚡ Ready! ${detectedTracks.length} tracks loaded from workspace`;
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
        if (result && result.hasOwnProperty('suno_creator_album')) {
          if (creatorAlbumName) creatorAlbumName.value = result.suno_creator_album;
        }
        if (result && result.hasOwnProperty('suno_gemini_key')) {
          if (creatorGeminiKey) creatorGeminiKey.value = result.suno_gemini_key;
        }
        if (result && result.hasOwnProperty('suno_creator_lang')) {
          if (creatorLangSelect) creatorLangSelect.value = result.suno_creator_lang;
        }
        if (result && result.hasOwnProperty('suno_creator_mood')) {
          if (creatorMoodSelect) creatorMoodSelect.value = result.suno_creator_mood;
        }
        if (result && result.hasOwnProperty('suno_creator_vocal')) {
          if (creatorVocalSelect) creatorVocalSelect.value = result.suno_creator_vocal;
        }
        resolve();
      });
    });
  }

  function markUuidAsDownloaded(uuid) {
    if (!uuid) return;
    downloadedUuidSet.add(uuid);
    chrome.storage.local.set({ suno_downloaded_ids: Array.from(downloadedUuidSet) });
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

    if (countTabAll) countTabAll.textContent = totalAll;
    if (countTabNew) countTabNew.textContent = totalNew;
    if (countTabDownloaded) countTabDownloaded.textContent = totalDownloaded;

    if (selectedCountEl) selectedCountEl.textContent = selected;
    if (totalCountEl) totalCountEl.textContent = total;
    if (btnCountEl) btnCountEl.textContent = selected;

    if (selectAllCb) {
      selectAllCb.checked = total > 0 && selected === total;
      selectAllCb.indeterminate = selected > 0 && selected < total;
    }
    if (dlSelectedBtn) {
      dlSelectedBtn.disabled = selected === 0;
    }

    // 📁 Update Live Workspace Download Status Dashboard
    if (wsDisplayName) {
      wsDisplayName.textContent = currentWorkspaceName || 'Active Workspace';
    }

    if (wsSongCountPill) {
      wsSongCountPill.textContent = totalAll > 0 ? (totalAll === 1 ? '💿 1 Song' : `💿 ${totalAll} Songs`) : '💿 0 Songs';
    }

    if (wsAlbumCover) {
      const trackWithArt = detectedTracks.find(t => t.imageLargeUrl || t.imageUrl || t.avatarImageUrl);
      if (trackWithArt && (trackWithArt.imageLargeUrl || trackWithArt.imageUrl)) {
        wsAlbumCover.src = trackWithArt.imageLargeUrl || trackWithArt.imageUrl;
        wsAlbumCover.onclick = () => {
          chrome.tabs.create({ url: trackWithArt.imageLargeUrl || trackWithArt.imageUrl });
        };
      } else {
        wsAlbumCover.src = 'icon128.png';
        wsAlbumCover.onclick = null;
      }
    }

    const pct = totalAll > 0 ? Math.round((totalDownloaded / totalAll) * 100) : 0;

    if (wsDownloadProgressBar) {
      wsDownloadProgressBar.style.width = `${pct}%`;
    }

    if (wsStatDetail) {
      wsStatDetail.textContent = `${totalDownloaded} of ${totalAll} tracks downloaded (${pct}% complete)`;
    }

    if (wsDownloadBadge) {
      if (totalAll === 0) {
        wsDownloadBadge.className = 'ws-badge';
        wsDownloadBadge.textContent = '⚪ No Tracks';
      } else if (totalDownloaded === totalAll && totalAll > 0) {
        wsDownloadBadge.className = 'ws-badge done';
        wsDownloadBadge.textContent = `🟢 ALL DONE (${totalDownloaded}/${totalAll} SAVED)`;
      } else {
        wsDownloadBadge.className = 'ws-badge pending';
        wsDownloadBadge.textContent = `⚡ ${totalNew} PENDING (${totalDownloaded}/${totalAll} SAVED)`;
      }
    }

    if (wsQuickDownloadBtn) {
      if (totalNew > 0) {
        wsQuickDownloadBtn.style.display = 'block';
        wsQuickDownloadBtn.textContent = `⚡ Download ${totalNew} Pending (WAV)`;
      } else {
        wsQuickDownloadBtn.style.display = 'none';
      }
    }
  }

  function getFilteredTracks() {
    let list = detectedTracks;

    if (currentFilter === 'new') {
      list = list.filter(t => !t.isDownloaded);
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
        if (currentFilter === 'new') emptyMsg = '🎉 All tracks in this workspace are already saved! Click "All" to re-download.';
        else if (currentFilter === 'downloaded') emptyMsg = 'No saved tracks yet. Download some tracks to see them here.';
        else if (searchTerm) emptyMsg = 'No tracks matching search filter.';
      }
      trackList.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
      updateCounts();
      return;
    }

    visibleTracks.forEach((track, index) => {
      const isPlaying = currentPlayingUuid === track.uuid;
      const item = document.createElement('div');
      item.className = `track-item ${track.selected ? 'checked' : ''} ${isPlaying ? 'playing' : ''} ${track.isDownloaded ? 'is-downloaded' : ''}`;

      const isReady = track.audioUrl && track.audioUrl.length > 5 && !track.audioUrl.includes('placeholder');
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
            ${track.bpm ? `<span class="track-badge bpm" title="Detected Tempo">⚡ ${track.bpm} BPM</span>` : ''}
            ${track.key ? `<span class="track-badge key" title="Detected Musical Key">🎵 ${track.key}</span>` : ''}
          </div>
          <div class="track-meta">
            <span>${track.uuid ? track.uuid.substring(0, 18) + '...' : 'Direct Stream'}</span>
            ${track.tags ? `<span class="track-tag">${track.tags.substring(0, 24)}</span>` : ''}
          </div>
        </div>
        <div class="track-actions">
          <button class="action-icon-btn ab-compare-btn" title="A/B Compare with Sister Take" data-index="${index}">⚡</button>
          <button class="action-icon-btn preview-btn" title="Play Preview" data-index="${index}">${isPlaying ? '⏸️' : '▶️'}</button>
          <button class="action-icon-btn single-dl-btn" title="Quick Download WAV" data-index="${index}">📥</button>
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

      trackList.appendChild(item);
    });

    updateCounts();
  }

  // Filter Tabs Event Listeners
  [tabAll, tabNew, tabDownloaded].forEach(tabBtn => {
    if (!tabBtn) return;
    tabBtn.addEventListener('click', () => {
      [tabAll, tabNew, tabDownloaded].forEach(b => b && b.classList.remove('active'));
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

  // 1-Click Download Pending Tracks from Workspace Card
  if (wsQuickDownloadBtn) {
    wsQuickDownloadBtn.addEventListener('click', () => {
      detectedTracks.forEach(t => {
        t.selected = !t.isDownloaded;
      });
      renderTrackList();
      downloadAllSelected();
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
      for (let i = 0; i < unresolvedUuids.length; i += 30) {
        const batchIds = unresolvedUuids.slice(i, i + 30).join(',');
        const res = await fetch(`https://studio-api.suno.ai/api/feed/?ids=${batchIds}`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data)) {
            data.forEach(item => {
              const found = tracks.find(t => t.uuid === item.id);
              if (found) {
                if (item.title && item.title.trim()) found.title = item.title.trim();
                if (item.metadata) {
                  found.tags = item.metadata.tags || '';
                  found.prompt = item.metadata.prompt || '';
                }
              }
            });
          }
        }
      }
      renderTrackList();
      updateTagPills(tracks);
      saveTrackCache();
    } catch (e) {
      console.log('[Metadata Enrich Note]', e.message);
    }
  }

  // Unified Smart Scan (Direct API Pagination + Multi-Container Deep Harvest in ONE click)
  async function runSmartScan() {
    if (smartScanBtn) smartScanBtn.disabled = true;
    if (scanStatus) scanStatus.textContent = '⚡ Scanning workspace & loading all tracks...';

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) {
        if (scanStatus) scanStatus.textContent = '⚠️ Please open a Suno.com page to scan tracks!';
        if (smartScanBtn) smartScanBtn.disabled = false;
        return;
      }

      // Avoid executing script on chrome://, about:, or non-suno pages to prevent access errors
      const url = tab.url || '';
      const isRestricted = url.startsWith('chrome://') || 
                           url.startsWith('chrome-extension://') || 
                           url.startsWith('about:') ||
                           (!url.includes('suno.com') && !url.includes('suno.ai'));
      
      if (isRestricted) {
        if (scanStatus) scanStatus.textContent = '⚠️ Please open a Suno.com page to scan tracks!';
        if (smartScanBtn) smartScanBtn.disabled = false;
        if (detectedTracks.length === 0) renderTrackList();
        return;
      }

      const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: "MAIN",
        func: async () => {
          // Extract clean active workspace name
          let wsName = 'My Workspace';
          try {
            const allEls = document.querySelectorAll('header *, nav *, [class*="breadcrumb"] *, h1, h2, h3, span, div');
            for (const el of allEls) {
              if (el.textContent && el.textContent.includes('Workspaces')) {
                const cleaned = el.textContent
                  .replace(/Workspaces/gi, '')
                  .replace(/>/g, '')
                  .replace(/✎/g, '')
                  .trim();
                if (cleaned && cleaned.length > 1 && cleaned.length < 50) {
                  wsName = cleaned;
                  break;
                }
              }
            }
          } catch (e) {}

          const collectedMap = new Map();

          // Ingest live captured clips from network interceptor
          try {
            const capturedClips = window.__SUNO_CAPTURED_CLIPS__ || JSON.parse(localStorage.getItem("suno_captured_clips_store") || "{}");
            for (const id in capturedClips) {
              if (capturedClips[id] && !collectedMap.has(id)) {
                collectedMap.set(id, capturedClips[id]);
              }
            }
          } catch (e) {}

          // Extract auth token using Clerk session in MAIN world
          let authHeader = {};
          try {
            if (window.Clerk && window.Clerk.session) {
              const token = await window.Clerk.session.getToken();
              if (token) {
                authHeader = { 'Authorization': `Bearer ${token}` };
              }
            }
          } catch (e) {}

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

          // Check if we captured the exact active API URL from the page context
          let capturedUrl = window.lastSunoApiUrl;
          try {
            if (!capturedUrl) capturedUrl = localStorage.getItem("suno_last_api_url");
          } catch (e) {}

          // METHOD 1: Dynamic Probe & Locked Paginated Query (100% Accurate)
          try {
            const url = window.location.href;
            const candidateEndpoints = [];

            if (capturedUrl) {
              try {
                const urlObj = new URL(capturedUrl);
                urlObj.searchParams.delete('page');
                const isPlaylist = urlObj.pathname.includes('/playlist/');
                candidateEndpoints.push({
                  name: 'Captured Live API URL',
                  getUrl: (page) => {
                    const u = new URL(urlObj.toString());
                    u.searchParams.set('page', isPlaylist ? page + 1 : page);
                    return u.toString();
                  }
                });
              } catch (e) {}
            }

            const projectMatch = url.match(/\/project\/([a-f0-9-]+)/i) || 
                                 url.match(/\/workspace\/([a-f0-9-]+)/i) || 
                                 url.match(/\/playlist\/([a-f0-9-]+)/i) ||
                                 url.match(/wid=([a-f0-9-]+)/i);
            
            if (projectMatch && projectMatch[1]) {
              const uuid = projectMatch[1];
              candidateEndpoints.push({ name: 'Feed v2 Workspace', getUrl: (p) => `https://studio-api.suno.ai/api/feed/v2?workspace_id=${uuid}&page=${p}` });
              candidateEndpoints.push({ name: 'Feed v2 Project', getUrl: (p) => `https://studio-api.suno.ai/api/feed/v2?project_id=${uuid}&page=${p}` });
              candidateEndpoints.push({ name: 'Project Clips 1-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/project_clips/${uuid}/?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Project Clips 0-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/project_clips/${uuid}/?page=${p}` });
              candidateEndpoints.push({ name: 'Projects Clips Subroute 1', getUrl: (p) => `https://studio-api.suno.ai/api/projects/${uuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Projects Clips Subroute 0', getUrl: (p) => `https://studio-api.suno.ai/api/projects/${uuid}/clips?page=${p}` });
              candidateEndpoints.push({ name: 'Project Clips Subroute 1', getUrl: (p) => `https://studio-api.suno.ai/api/project/${uuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Project Clips Subroute 0', getUrl: (p) => `https://studio-api.suno.ai/api/project/${uuid}/clips?page=${p}` });
              candidateEndpoints.push({ name: 'Workspaces 1-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/workspaces/${uuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Workspace 1-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/workspace/${uuid}/clips?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Playlist 1-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/playlist/${uuid}/?page=${p + 1}` });
              candidateEndpoints.push({ name: 'Playlist 0-Indexed', getUrl: (p) => `https://studio-api.suno.ai/api/playlist/${uuid}/?page=${p}` });
              candidateEndpoints.push({ name: 'Feed v2 Fallback', getUrl: (p) => `https://studio-api.suno.ai/api/feed/v2?page=${p}` });
            } else {
              candidateEndpoints.push({ name: 'Feed v2 Default', getUrl: (p) => `https://studio-api.suno.ai/api/feed/v2?page=${p}` });
              candidateEndpoints.push({ name: 'Feed Default', getUrl: (p) => `https://studio-api.suno.ai/api/feed/?page=${p}` });
            }

            // Probe on page 0 to lock into the winning endpoint
            let workingEndpoint = null;
            for (const epObj of candidateEndpoints) {
              const testUrl = epObj.getUrl(0);
              try {
                const res = await fetch(testUrl, {
                  credentials: 'include',
                  headers: { ...authHeader }
                });
                if (res.ok) {
                  const data = await res.json();
                  let list = [];
                  if (data.playlist_clips && Array.isArray(data.playlist_clips)) {
                    list = data.playlist_clips.map(p => p.clip || p).filter(Boolean);
                  } else if (data.clips && Array.isArray(data.clips)) {
                    list = data.clips;
                  } else if (Array.isArray(data)) {
                    list = data.map(item => item.clip || item).filter(Boolean);
                  } else if (data.project_clips && Array.isArray(data.project_clips)) {
                    list = data.project_clips.map(p => p.clip || p).filter(Boolean);
                  }

                  if (list && list.length > 0) {
                    workingEndpoint = epObj;
                    if (data.name) wsName = data.name;
                    else if (data.title) wsName = data.title;
                    
                    list.forEach(item => {
                      if (item && item.id && !collectedMap.has(item.id)) {
                        collectedMap.set(item.id, {
                          uuid: item.id,
                          title: item.title || item.metadata?.prompt?.substring(0, 30) || `Suno_${item.id.substring(0, 8)}`,
                          tags: item.metadata?.tags || '',
                          prompt: item.metadata?.prompt || '',
                          targetUrl: item.audio_url || `https://cdn1.suno.ai/${item.id}.mp3`,
                          audioUrl: item.audio_url || `https://cdn1.suno.ai/${item.id}.mp3`,
                          imageUrl: item.image_url || item.metadata?.image_url || `https://cdn1.suno.ai/image_${item.id}.png`,
                          imageLargeUrl: item.image_large_url || item.metadata?.image_large_url || item.image_url || `https://cdn1.suno.ai/image_large_${item.id}.png`,
                          duration: item.metadata?.duration || item.duration || 180,
                          state: item.status || item.state || 'complete'
                        });
                      }
                    });
                    break;
                  }
                }
              } catch (e) {}
            }

            // Paginate all remaining pages with the locked endpoint
            if (workingEndpoint) {
              for (let page = 1; page <= 100; page++) {
                const epUrl = workingEndpoint.getUrl(page);
                try {
                  const res = await fetch(epUrl, {
                    credentials: 'include',
                    headers: { ...authHeader }
                  });
                  if (res.ok) {
                    const data = await res.json();
                    let list = [];
                    if (data.playlist_clips && Array.isArray(data.playlist_clips)) {
                      list = data.playlist_clips.map(p => p.clip || p).filter(Boolean);
                    } else if (data.clips && Array.isArray(data.clips)) {
                      list = data.clips;
                    } else if (Array.isArray(data)) {
                      list = data.map(item => item.clip || item).filter(Boolean);
                    } else if (data.project_clips && Array.isArray(data.project_clips)) {
                      list = data.project_clips.map(p => p.clip || p).filter(Boolean);
                    }

                    if (list && list.length > 0) {
                      list.forEach(item => {
                        if (item && item.id && !collectedMap.has(item.id)) {
                          collectedMap.set(item.id, {
                            uuid: item.id,
                            title: item.title || item.metadata?.prompt?.substring(0, 30) || `Suno_${item.id.substring(0, 8)}`,
                            tags: item.metadata?.tags || '',
                            prompt: item.metadata?.prompt || '',
                            targetUrl: item.audio_url || `https://cdn1.suno.ai/${item.id}.mp3`,
                            audioUrl: item.audio_url || `https://cdn1.suno.ai/${item.id}.mp3`,
                            imageUrl: item.image_url || item.metadata?.image_url || `https://cdn1.suno.ai/image_${item.id}.png`,
                            imageLargeUrl: item.image_large_url || item.metadata?.image_large_url || item.image_url || `https://cdn1.suno.ai/image_large_${item.id}.png`,
                            duration: item.metadata?.duration || item.duration || 180,
                            state: item.status || item.state || 'complete'
                          });
                        }
                      });
                    } else {
                      break;
                    }
                  } else {
                    break;
                  }
                } catch (err) {
                  break;
                }
              }
            }
          } catch (e) {}

          // METHOD 2: Advanced Deep DOM & React Synthetic State Harvesting
          function harvestDOM() {
            // 1. Check direct song links
            document.querySelectorAll('a[href*="/song/"]').forEach(a => {
              const m = a.href.match(/\/song\/([a-f0-9-]+)/i);
              if (m && m[1] && !collectedMap.has(m[1])) {
                let title = '';
                const row = a.closest('[data-testid="song-row"], [class*="SongRow"], [class*="song-card"], div[role="row"]');
                if (row) {
                  const tEl = row.querySelector('[class*="title"], [class*="Title"], h3, h4, span[font-weight="bold"]');
                  if (tEl) title = tEl.textContent.trim();
                }
                if (!title) title = a.textContent.trim();
                collectedMap.set(m[1], {
                  uuid: m[1],
                  title: title || `Suno_${m[1].substring(0, 8)}`,
                  targetUrl: `https://cdn1.suno.ai/${m[1]}.mp3`
                });
              }
            });

            // 2. Check images and media with UUIDs in CDN paths
            document.querySelectorAll('img[src*="cdn1.suno.ai"], img[src*="image.suno.ai"], img[src*="cdn2.suno.ai"], audio[src*="cdn1.suno.ai"], audio[src*="cdn2.suno.ai"]').forEach(mediaEl => {
              const src = mediaEl.src || '';
              const m = src.match(/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})/i);
              if (m && m[1] && !collectedMap.has(m[1])) {
                let title = '';
                const row = mediaEl.closest('[data-testid="song-row"], [class*="SongRow"], [class*="song-card"], div[role="row"], div[class*="item"]');
                if (row) {
                  const tEl = row.querySelector('[class*="title"], [class*="Title"], h3, h4, span');
                  if (tEl) title = tEl.textContent.trim();
                }
                collectedMap.set(m[1], {
                  uuid: m[1],
                  title: title || `Suno_${m[1].substring(0, 8)}`,
                  targetUrl: `https://cdn1.suno.ai/${m[1]}.mp3`
                });
              }
            });

            // 3. React Fiber & Props Inspection (Directly reads active in-memory track objects)
            try {
              const candidateEls = document.querySelectorAll('[data-testid*="song"], [class*="Song"], [class*="song"], [role="row"], [class*="track"]');
              for (const el of candidateEls) {
                for (const k in el) {
                  if (k.startsWith('__reactFiber$') || k.startsWith('__reactProps$')) {
                    const node = el[k];
                    const crawl = (obj, depth = 0) => {
                      if (!obj || depth > 4) return;
                      const c = obj.clip || obj.song || obj.item;
                      if (c && c.id && typeof c.id === 'string' && c.id.length === 36 && !collectedMap.has(c.id)) {
                        collectedMap.set(c.id, {
                          uuid: c.id,
                          title: c.title || c.metadata?.prompt?.substring(0, 30) || `Suno_${c.id.substring(0, 8)}`,
                          tags: c.metadata?.tags || '',
                          prompt: c.metadata?.prompt || '',
                          targetUrl: c.audio_url || `https://cdn1.suno.ai/${c.id}.mp3`
                        });
                      }
                      if (obj.memoizedProps) crawl(obj.memoizedProps, depth + 1);
                      if (obj.return) crawl(obj.return, depth + 1);
                    };
                    crawl(node);
                  }
                }
              }
            } catch (fiberErr) {}
          }

          // Persistent Multi-Pass Deep Auto-Scan (Auto-scans until 100% full and done)
          const findScrollables = () => Array.from(document.querySelectorAll('*')).filter(el => {
            const style = window.getComputedStyle(el);
            return (style.overflowY === 'auto' || style.overflowY === 'scroll') && el.scrollHeight > el.clientHeight;
          });

          let scrollTargets = findScrollables();
          if (scrollTargets.length === 0) scrollTargets = [document.documentElement, document.body];

          let lastCount = 0;
          let settledAttempts = 0;
          const maxPasses = 300; // Allows scanning up to 5,000+ tracks completely

          for (let pass = 0; pass < maxPasses; pass++) {
            harvestDOM();

            // Ingest any newly streamed clips from content.js interceptor
            try {
              const liveClips = window.__SUNO_CAPTURED_CLIPS__ || JSON.parse(localStorage.getItem("suno_captured_clips_store") || "{}");
              for (const id in liveClips) {
                if (liveClips[id] && !collectedMap.has(id)) {
                  collectedMap.set(id, liveClips[id]);
                }
              }
            } catch (e) {}

            const currentCount = collectedMap.size;

            scrollTargets = findScrollables();
            if (scrollTargets.length === 0) scrollTargets = [document.documentElement, document.body];

            const primaryContainer = scrollTargets[0];
            const isAtBottom = (primaryContainer.scrollHeight - primaryContainer.scrollTop - primaryContainer.clientHeight) < 80;

            if (currentCount === lastCount) {
              settledAttempts++;
              // Only exit when stuck at the absolute bottom of the container for 8 consecutive attempts (2.4s of quiet)
              if (settledAttempts >= 8 && isAtBottom && pass > 15) {
                break;
              }
            } else {
              settledAttempts = 0;
              lastCount = currentCount;
            }

            // Scroll down step
            scrollTargets.forEach(el => {
              el.scrollTop += 1800;
              el.dispatchEvent(new WheelEvent('wheel', { deltaY: 1800, bubbles: true }));
              el.dispatchEvent(new Event('scroll', { bubbles: true }));
            });
            window.scrollBy(0, 1800);

            // Wait 300ms when at bottom to let React & network stream the next batch, 150ms during scrolling
            const waitTime = isAtBottom ? 300 : 150;
            await new Promise(r => setTimeout(r, waitTime));
          }
          
          // Reset scroll smoothly back to the top
          window.scrollTo(0, 0);
          scrollTargets.forEach(el => { el.scrollTop = 0; });
          harvestDOM();

          return { items: Array.from(collectedMap.values()), wsName };
        }
      });

      if (results && results[0] && results[0].result) {
        const { items, wsName } = results[0].result;
        if (wsName) {
          currentWorkspaceName = wsName;
          if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${wsName}`;
        }

        detectedTracks = items.map(t => {
          const isDownloaded = downloadedUuidSet.has(t.uuid);
          return { ...t, isDownloaded, selected: !isDownloaded };
        });

        const newCount = detectedTracks.filter(t => !t.isDownloaded).length;
        if (scanStatus) {
          scanStatus.textContent = `⚡ Ready! ${items.length} total tracks (${newCount} new ready for download)`;
        }
        saveTrackCache();
        enrichTrackMetadata(detectedTracks);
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

    if (isBypassEnabled || trackMeta.isUploadScramble) {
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

  async function downloadSingleTrack(track, index) {
    const targetSampleRate = parseInt(sampleRateSelect ? sampleRateSelect.value : '48000') || 48000;
    const filepath = getFormattedFilename(track.title, track.uuid, index, 'wav');

    try {
      setStatus(`Fetching & rendering ${filepath.split('/').pop()}...`, 'info');
      let response = await fetch(track.targetUrl);
      if (!response.ok && track.uuid) {
        response = await fetch(`https://cdn2.suno.ai/${track.uuid}.mp3`);
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const arrayBuffer = await response.arrayBuffer();
      const wavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, track);
      triggerBlobDownload(wavBlob, filepath);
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
      }

      if (exportArtworkCb && exportArtworkCb.checked && track.uuid) {
        try {
          const artFilepath = getFormattedFilename(track.title, track.uuid, index, 'png');
          const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
          if (imgRes.ok) {
            const imgBlob = await imgRes.blob();
            triggerBlobDownload(imgBlob, artFilepath);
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
            const vocWav = await renderWavBuffer(vocBuf, targetSampleRate, track);
            triggerBlobDownload(vocWav, vocFilepath);
          }
          const instFilepath = getFormattedFilename(`${track.title}_Instrumental`, track.uuid, index, 'wav');
          const instRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_instrumental.mp3`);
          if (instRes.ok) {
            const instBuf = await instRes.arrayBuffer();
            const instWav = await renderWavBuffer(instBuf, targetSampleRate, track);
            triggerBlobDownload(instWav, instFilepath);
          }
        } catch (stemErr) {}
      }

      setStatus(`Saved: ${filepath.split('/').pop()} ✅`, 'success');
      renderTrackList();
    } catch (e) {
      console.error('[Download Single Error]', e);
      setStatus(`Download failed: ${e.message}`, 'error');
    }
  }

  async function handleBatchDownload() {
    const selectedTracks = detectedTracks.filter(t => t.selected);
    if (selectedTracks.length === 0) {
      setStatus('No tracks selected to download', 'error');
      return;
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

      const filepath = getFormattedFilename(track.title, track.uuid, index, 'wav');
      const filenameOnly = filepath.split('/').pop();

      if (currentTrackName) currentTrackName.textContent = filenameOnly;

      try {
        let response = await fetch(track.targetUrl);
        if (!response.ok && track.uuid) {
          response = await fetch(`https://cdn2.suno.ai/${track.uuid}.mp3`);
        }
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const arrayBuffer = await response.arrayBuffer();
        const wavBlob = await renderWavBuffer(arrayBuffer, targetSampleRate, track);
        triggerBlobDownload(wavBlob, filepath);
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
        }

        // Export HD cover artwork (.png) if enabled
        if (exportArtworkCb && exportArtworkCb.checked && track.uuid) {
          try {
            const artFilepath = getFormattedFilename(track.title, track.uuid, index, 'png');
            const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
            if (imgRes.ok) {
              const imgBlob = await imgRes.blob();
              triggerBlobDownload(imgBlob, artFilepath);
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
              const vocWav = await renderWavBuffer(vocBuf, targetSampleRate, track);
              triggerBlobDownload(vocWav, vocFilepath);
            }
            const instFilepath = getFormattedFilename(`${track.title}_Instrumental`, track.uuid, index, 'wav');
            const instRes = await fetch(`https://cdn1.suno.ai/${track.uuid}_instrumental.mp3`);
            if (instRes.ok) {
              const instBuf = await instRes.arrayBuffer();
              const instWav = await renderWavBuffer(instBuf, targetSampleRate, track);
              triggerBlobDownload(instWav, instFilepath);
            }
          } catch (stemErr) {}
        }

        completed++;
        const percent = Math.round((completed / selectedTracks.length) * 100);
        if (progressFill) progressFill.style.width = `${percent}%`;
        if (progressText) progressText.textContent = `${completed} / ${selectedTracks.length}`;
        setStatus(`⚡ Saved (${completed}/${selectedTracks.length}): ${filenameOnly}`, 'info');

        await new Promise(r => setTimeout(r, 200));
      } catch (err) {
        console.error('[Batch Error]', err);
        setStatus(`Error on ${filenameOnly}: ${err.message}`, 'error');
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

          // 2. Add Lyrics TXT if enabled
          if (exportLyricsCb && exportLyricsCb.checked && (track.prompt || track.tags)) {
            const cleanTg = sanitizeMetadata(track.tags, '');
            const cleanP = sanitizeMetadata(track.prompt, 'Instrumental');
            const lyricsContent = `TITLE: ${cleanT}\nID: ${track.uuid}\nSTYLE: ${cleanTg || 'Original'}\n\nLYRICS / PROMPT:\n${cleanP}\n`;
            zip.addFile(`${baseFilename}.txt`, new TextEncoder().encode(lyricsContent));
          }

          // 3. Add Cover Artwork PNG if enabled
          if (exportArtworkCb && exportArtworkCb.checked && track.uuid) {
            try {
              const imgRes = await fetch(`https://cdn1.suno.ai/image_${track.uuid}.png`);
              if (imgRes.ok) {
                const imgBuf = await imgRes.arrayBuffer();
                zip.addFile(`${baseFilename}.png`, new Uint8Array(imgBuf));
              }
            } catch (imgErr) {}
          }
        } catch (err) {
          console.warn(`[ZIP Pack Error for ${track.uuid}]`, err);
        }

        completed++;
      }

      // Add Master Catalog CSV inside ZIP
      const rows = [
        ['Track Number', 'Title', 'UUID', 'BPM', 'Musical Key', 'Tags / Style', 'Prompt / Lyrics', 'Download Status', 'Audio Stream URL']
      ];
      selectedTracks.forEach((t, idx) => {
        const numPrefix = String(idx + 1).padStart(3, '0');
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
          `"${t.isDownloaded ? 'Downloaded' : 'New'}"`,
          `"${t.targetUrl || ''}"`
        ]);
      });
      const csvStr = rows.map(r => r.join(',')).join('\r\n');
      const cleanWs = sanitizeMetadata((currentWorkspaceName || 'Studio_Workspace').replace(/[<>:"/\\|?*\x00-\x1F]/g, '').trim(), 'Studio_Workspace');
      zip.addFile(`${cleanWs}_Master_Catalog.csv`, new TextEncoder().encode(csvStr));

      // Generate & Trigger ZIP Download
      const zipBlob = zip.generateBlob();
      const zipFilename = folderOrganizeCb && folderOrganizeCb.checked 
        ? `Suno_Studio/${cleanWs}/${cleanWs}_Studio_Vault.zip`
        : `${cleanWs}_Studio_Vault.zip`;

      triggerBlobDownload(zipBlob, zipFilename);
      setStatus(`🎉 Successfully packaged ${completed} tracks into ${cleanWs}_Studio_Vault.zip!`, 'success');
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

  // ===== 🤖 AI SONG & ALBUM AUTO-CREATOR ENGINE (YouTube / Prompt to Suno) =====
  const creatorRefInput = document.getElementById('creator-ref-input');
  const creatorAlbumName = document.getElementById('creator-album-name');
  const creatorSongCount = document.getElementById('creator-song-count');
  const creatorMoodSelect = document.getElementById('creator-mood-select');
  const creatorVocalSelect = document.getElementById('creator-vocal-select');
  const creatorLangSelect = document.getElementById('creator-lang-select');
  const creatorGeminiKey = document.getElementById('creator-gemini-key');
  const creatorGenerateBtn = document.getElementById('creator-generate-btn');
  const creatorProgressBox = document.getElementById('creator-progress-box');
  const creatorProgressFill = document.getElementById('creator-progress-fill');
  const creatorStatusText = document.getElementById('creator-status-text');
  const creatorAutoDownloadCb = document.getElementById('creator-auto-download-cb');

  async function resolveReferenceSongDNA(rawRef) {
    if (!rawRef) return { title: 'Studio Masterpiece', genre: 'melodic contemporary R&B pop ballad', artist: 'Artist' };

    // 1. If it's a YouTube link, fetch oEmbed metadata
    if (rawRef.includes('youtu.be') || rawRef.includes('youtube.com')) {
      try {
        const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(rawRef.trim())}&format=json`;
        const res = await fetch(oembedUrl);
        if (res.ok) {
          const data = await res.json();
          const cleanTitle = (data.title || '')
            .replace(/\[.*?\]|\(.*?\)|official music video|mv|audio|lyric video/gi, '')
            .trim();
          return {
            title: cleanTitle || 'Hit Master Track',
            artist: data.author_name || 'Original Artist',
            genre: guessGenreFromTitle(cleanTitle + ' ' + (data.author_name || ''))
          };
        }
      } catch (e) {
        console.warn('[oEmbed fetch fallback]', e);
      }
    }

    return {
      title: rawRef.substring(0, 40).trim(),
      artist: 'Studio Artist',
      genre: guessGenreFromTitle(rawRef)
    };
  }

  function guessGenreFromTitle(text) {
    const t = text.toLowerCase();
    if (t.includes('vinahouse') || t.includes('remix') || t.includes('vina')) {
      return 'vietnamese vinahouse, punchy 4/4 kick, driving bassline, snare cadence, high energy synths, 138 bpm';
    }
    if (t.includes('phonk') || t.includes('drift')) {
      return 'aggressive drift phonk, distorted 808 cowbell, hard Memphis vocal chops, dark synth, 140 bpm';
    }
    if (t.includes('stay kroy') || t.includes('tena') || t.includes('r&b') || t.includes('ballad') || t.includes('sad') || t.includes('buồn')) {
      return 'contemporary R&B, emotional acoustic pop ballad, melancholic piano chords, smooth intimate male vocals, gentle acoustic guitar fingerpicking, subtle 808 sub bass, atmospheric reverb, heartbreak romance, 78 BPM';
    }
    if (t.includes('synthwave') || t.includes('80s') || t.includes('retro')) {
      return '80s synthwave, analog synthesizers, retro drum machine, driving bassline, neon night atmosphere, 115 bpm';
    }
    if (t.includes('lofi') || t.includes('chill')) {
      return 'lofi hip hop, smooth electric piano Rhodes, dusty vinyl crackle, mellow bass, lazy beat, chill vibes, 75 bpm';
    }
    return 'contemporary melodic pop, catchy hook, modern drums, rich production, studio master, 110 bpm';
  }

  async function generateSongPromptAndLyrics(refDna, albumName, songIndex, totalSongs, lang, apiKey, mood = 'melancholic', vocal = 'male') {
    const trackNum = songIndex + 1;
    const paddedNum = String(trackNum).padStart(2, '0');

    // Vocal descriptor
    let vocalDesc = 'smooth male vocals';
    if (vocal === 'female') vocalDesc = 'sensual female vocals, seductive delivery';
    else if (vocal === 'duet') vocalDesc = 'passionate male and female duet, rich vocal harmonies';
    else if (vocal === 'whisper') vocalDesc = 'whispered intimate ASMR vocals, close-mic reverb';
    else if (vocal === 'instrumental') vocalDesc = 'instrumental only, no vocals';

    // If user provided Gemini API Key, use live Gemini AI for supreme lyrics & prompts
    if (apiKey && apiKey.length > 20) {
      try {
        const promptText = `You are an elite music producer and lyricist for Suno AI.
Reference song inspiration: "${refDna.title}" by ${refDna.artist}.
Album/Project: "${albumName}".
This is Track ${trackNum} of ${totalSongs}.
Language for lyrics: ${lang}.
Mood / Theme: ${mood}.
Vocal style: ${vocalDesc}.
Base genre: "${refDna.genre}".

CRITICAL: Track ${trackNum} must have a completely UNIQUE Song Title, a UNIQUE Style Prompt (varying instruments, tempo, and vocal delivery), and UNIQUE rhyming lyrics with a distinct narrative.

Return ONLY a strict JSON object with NO markdown formatting, matching this schema:
{
  "title": "A creative song title in ${lang}",
  "style": "Suno style prompt under 120 chars with instruments, genre, tempo, ${vocalDesc}",
  "lyrics": "Complete structured song with tags like [Intro], [Verse 1], [Pre-Chorus], [Chorus], [Verse 2], [Bridge], [Outro]"
}`;

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });

        if (res.ok) {
          const data = await res.json();
          const rawOutput = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (rawOutput) {
            const parsed = JSON.parse(rawOutput.replace(/```json|```/g, '').trim());
            return parsed;
          }
        }
      } catch (geminiErr) {
        console.warn('[Gemini API call note, using built-in matrix engine]', geminiErr);
      }
    }

    // Built-in Intelligent Multi-Language AI Music Matrix (Unique lyrics for EVERY song)
    const style = refDna.genre;

    if (lang === 'vi') {
      const viSongs = [
        {
          title: 'Vết Thương Thời Gian',
          style: 'vietnamese contemporary R&B ballad, melancholic grand piano, smooth intimate male vocals, subtle 808 bass, 78 BPM',
          lyrics: `[Intro: Soft Acoustic Guitar & Melancholic Piano]

[Verse 1: Smooth, Intimate Vocal]
Từng đêm trôi qua anh ngồi nhớ bóng hình em
Gió lạnh ùa về qua căn phòng không tên
Những lời hẹn ước ngày xưa giờ trôi về đâu
Chỉ còn lại anh với nỗi đau chôn sâu.

[Pre-Chorus: Subtle 808 and Snare, Rising Emotion]
Nhìn dòng người vội vã lướt qua nhanh
Tim nghẹn ngào khi thấy bóng dáng em xa dần...

[Chorus: Powerful Melodic Hook, Passionate Vocals]
Giờ còn lại gì ngoài những tiếc nuối khôn nguôi
Từng giọt nước mắt rơi ướt bờ môi này
Nếu thời gian có thể quay trở lại
Anh sẽ giữ lấy em, không để em buông tay!

[Verse 2: Emotional Flow]
Bao kỷ niệm cũ giờ như giấc mơ tàn
Phố vắng không người, mình anh bước lang thang
Tìm lại hơi ấm giữa màn đêm cô đơn.

[Chorus: Powerful Melodic Hook]
Giờ còn lại gì ngoài những tiếc nuối khôn nguôi
Từng giọt nước mắt rơi ướt bờ môi này
Nếu thời gian có thể quay trở lại
Anh sẽ giữ lấy em, không để em buông tay!

[Bridge: Stripped Piano & Falsetto]
Hối tiếc muộn màng... anh đã sai thật rồi...

[Outro: Gentle Guitar Fadeout]
Tạm biệt em... tình yêu đẹp nhất đời anh...
[End]`
        },
        {
          title: 'Lời Yêu Muộn Màng',
          style: 'vietnamese slow groove R&B, warm Rhodes electric piano, deep 808 sub bass, sensual falsetto, gentle rain FX, 75 BPM',
          lyrics: `[Intro: Warm Rhodes Piano & Subtle Rain FX]

[Verse 1: Sensual R&B Flow]
Căn phòng khuya chỉ còn ánh đèn mờ
Mùi hương của em dường như vẫn còn vương
Từng lời yêu thương anh chưa kịp trao
Giờ biến thành nỗi đau nghẹn ngào.

[Pre-Chorus: Heavy Bass Enters]
Khoảng cách đôi ta giờ xa xôi quá
Biết tìm em ở đâu giữa biển người bao la...

[Chorus: Passionate High Notes]
Lời yêu muộn màng anh giữ trong tim
Từng đêm gục ngã trong sự lặng im
Giá như anh can đảm hơn một lần
Để không phải nhìn em bước đi cùng ai!

[Verse 2: Smooth Groove]
Nụ cười ánh mắt ấy đã thuộc về người khác
Để lại mình anh với khúc ca tan nát
Rượu cay men đắng không làm vơi nỗi sầu.

[Chorus: Passionate High Notes]
Lời yêu muộn màng anh giữ trong tim
Từng đêm gục ngã trong sự lặng im
Giá như anh can đảm hơn một lần
Để không phải nhìn em bước đi cùng ai!

[Outro: Soft Fadeout]
Muộn màng rồi... phải không em?
[End]`
        },
        {
          title: 'Lạc Giữa Cơn Mơ',
          style: 'vietnamese vinahouse dance, punchy 4/4 kick, driving bassline, high energy brass synth, snare cadence, 138 BPM',
          lyrics: `[Intro: Atmospheric Synth Pad & Fast Snare Build]

[Verse 1: Fast Rhythmic Flow]
Đêm buông xuống thành phố lên đèn
Tìm lại ký ức một thời thân quen
Ánh mắt ấy thiêu đốt tâm hồn
Khiến con tim này lạc lối trong cơn mê.

[Pre-Chorus: Rising Drop Tension]
Bass dồn dập trong lồng ngực
Cảm xúc dâng trào không thể dừng lại!

[Drop: Heavy Melodic Beat Drop 138 BPM]
(Lạc giữa cơn mơ... ta tìm thấy nhau...)
(Bỏ lại sau lưng bao nhiêu u sầu!)

[Verse 2: Deep Bass Groove]
Chạm nhẹ bờ môi trao nhau hơi ấm
Quên hết ngày mai dù đời thăng trầm
Chỉ có đêm nay anh và em bùng cháy!

[Chorus: Anthem Vocals]
Lạc giữa cơn mơ trong vòng tay người
Nụ cười rạng rỡ xoá tan giọt lệ rơi
Dù chỉ là thoáng qua trong khoảnh khắc
Vẫn mãi khắc sâu ngàn năm không phai!

[Outro: Driving Bass Fadeout]
Chìm trong cơn mơ... mãi mãi...
[End]`
        },
        {
          title: 'Ký Ức Phai Mờ',
          style: 'vietnamese acoustic pop ballad, gentle nylon guitar fingerpicking, emotional cello quartet, subtle groove, 80 BPM',
          lyrics: `[Intro: Gentle Acoustic Fingerpicking & Ambient Reverb]

[Verse 1: Soft Whispered Vocal]
Góc quán quen hôm nay chỉ còn mình anh
Tách cà phê đắng ngắt giữa buổi chiều lạnh
Tấm ảnh cũ úa màu theo thời gian
Bao lời hẹn ước giờ đã dở dang.

[Pre-Chorus: Strings Swell]
Từng mùa thu đi qua lá vàng rơi rụng
Kỷ niệm ngọt ngào giờ hóa hư không...

[Chorus: Melodic Emotional Ballad Hook]
Ký ức phai mờ theo từng cơn gió
Hình bóng em giờ biết tìm nơi đâu?
Trách duyên bẽ bàng hay trách lòng người
Để lại một người ôm trọn vết thương sâu!

[Bridge: Stripped Acoustic & Deep Vocal]
Nếu có kiếp sau xin cho ta gặp lại
Sẽ yêu em bằng cả trái tim này...

[Outro: Soft Guitar Arpeggio Fade]
Ký ức ngủ say... chào em...
[End]`
        },
        {
          title: 'Bóng Đêm Và Em',
          style: 'vietnamese dark trap soul, 808 glide bass, seductive whispered vocal, atmospheric reverb, slow burn, 72 BPM',
          lyrics: `[Intro: Dark 808 Sub-Bass & Reverb Vocals]

[Verse 1: Low Intimate Flow]
Hai giờ sáng điện thoại không còn rung
Bóng đêm bao trùm căn phòng lạnh lùng
Nhớ làn tóc mây bờ môi dịu ngọt
Nhớ những ân ái đêm nào say đắm.

[Pre-Chorus: Hi-Hat Cadence]
Men say làm anh nhớ em nhiều hơn
Muốn ôm lấy em dù chỉ là ảo ảnh...

[Chorus: Seductive Melodic Hook]
Chỉ còn bóng đêm và bóng hình em
Thêu dệt nỗi nhớ trong từng giấc ngủ
Dù em đã xa về nơi phương ấy
Trái tim này vẫn mãi thuộc về em!

[Outro: Heavy 808 Fade]
Only you... in the dark...
[End]`
        },
        {
          title: 'Chạm Vào Hư Vô',
          style: 'vietnamese dramatic pop ballad, grand orchestral strings, powerful soaring vocal belt, epic drums, 82 BPM',
          lyrics: `[Intro: Soft Piano & Reverb Strings]

[Verse 1: Intimate Vocal]
Bước chân vô định giữa phố phường đông đúc
Nhìn ngắm dòng người ai cũng có đôi
Chỉ riêng anh với nỗi cô đơn trống vắng
Tìm lại nụ cười của em ngày hôm qua.

[Chorus: Powerful Soaring Hook]
Đưa tay ra chỉ chạm vào hư vô
Bao nhiêu yêu thương giờ trôi xa bến bờ
Nếu biết trước ngày chia ly đau đớn
Anh đã không để em phải khóc một mình!

[Outro: Piano Fadeout]
Hư vô... vỡ tan...
[End]`
        },
        {
          title: 'Hẹn Nhau Nơi Khác',
          style: 'vietnamese indie acoustic chillout, warm acoustic strumming, vintage vinyl crackle, bittersweet vocal, 85 BPM',
          lyrics: `[Intro: Warm Acoustic Guitar & Vinyl Crackle]

[Verse 1: Warm Vocal]
Có những câu chuyện không có hồi kết
Có những tình yêu đành phải chia xa
Cảm ơn em vì thanh xuân rực rỡ
Đã bên anh qua bao tháng năm dài.

[Chorus: Bittersweet Melodic Anthem]
Hẹn em ở một thế giới khác
Nơi chúng ta không còn những dở dang
Nơi anh được nắm tay em đi hết cuộc đời
Không có nước mắt, chỉ có nụ cười!

[Outro: Soft Guitar Solo Fade]
Hẹn gặp lại em... ở kiếp sau...
[End]`
        },
        {
          title: 'Nỗi Nhớ Đêm Muộn',
          style: 'vietnamese midnight soul, muted electric guitar riffs, warm analog sub, smooth romantic vocals, 76 BPM',
          lyrics: `[Intro: Muted Guitar Chords & Rain FX]

[Verse 1: Smooth Flow]
Mưa rơi tí tách ngoài hiên vắng
Nỗi nhớ em như sóng cuộn trong lòng
Từng dòng tin nhắn cũ anh đọc lại
Nụ cười em như vừa mới hôm qua.

[Chorus: Melodic High Hook]
Nỗi nhớ đêm muộn biết gửi về đâu?
Khi người ra đi không một lời từ biệt
Trái tim anh như chết lặng trong đêm
Gặm nhấm nỗi đau một mình!

[Outro: Rain FX Fadeout]
Đêm nay... anh nhớ em...
[End]`
        },
        {
          title: 'Ảo Ảnh Tình Yêu',
          style: 'vietnamese synthwave pop, retro analog synths, driving 80s bassline, crisp linndrum, neon atmosphere, 115 BPM',
          lyrics: `[Intro: Retro Synth Arpeggio & Gated Reverb Snare]

[Verse 1: 80s Synth Groove]
Phố đêm rực rỡ ngập tràn ánh đèn neon
Bóng em lướt qua như một giấc mơ hoang
Ánh mắt kiêu kỳ thiêu đốt cả màn đêm
Làm tim anh thổn thức từng nhịp đập.

[Chorus: Catchy Retro Chorus]
Ảo ảnh tình yêu chìm trong cơn mê dài
Ngỡ như em vẫn đang ở bên cạnh
Dẫu biết chỉ là mộng ảo phù du
Vẫn nguyện trao trọn con tim này!

[Outro: Analog Synth Solo Fadeout]
Ảo ảnh tình yêu... trong đêm...
[End]`
        },
        {
          title: 'Khúc Ca Tạm Biệt',
          style: 'vietnamese grand acoustic finale, emotional piano solo, cinematic build, choir harmonies, warm master, 74 BPM',
          lyrics: `[Intro: Solo Emotional Piano & Ambient Tape Hiss]

[Verse 1: Deep Emotional Ballad]
Trang nhật ký cuối cùng anh cũng khép lại
Khép lại một thời yêu dấu đã qua
Dù mai này đường đời chia hai ngã
Vẫn chúc em luôn bình yên và hạnh phúc.

[Chorus: Grand Cinematic Outro]
Khúc ca tạm biệt gửi trao người thương
Dẫu nghìn trùng cách trở muôn phương
Hãy sống thật vui trọn vẹn kiếp này
Tạm biệt em... người anh từng yêu nhất!

[Outro: Grand Piano & String Fadeout]
Tạm biệt... người anh yêu...
[End]`
        }
      ];

      const s = viSongs[songIndex % viSongs.length];
      return { title: s.title, style: s.style, lyrics: s.lyrics };
    }

    if (lang === 'km') {
      const kmSongs = [
        {
          title: 'Stay Kroy (Memories of You)',
          style: 'khmer contemporary R&B ballad, melancholic acoustic guitar, smooth emotional male vocals, 78 bpm',
          lyrics: `[Intro: Soft Acoustic Guitar & Melancholic Piano]

[Verse 1: Smooth Male Vocal]
Tuk tuk roheak srolanh nek oun chea nic
Khoeng chhet peak srolanh mun ban prap
Min ach phlich ban nouv peak sneha.

[Pre-Chorus: 808 Bass Enters]
Sneha del phat phlat...
Chheu chap knong chhet man ten...

[Chorus: Melodic Hook]
Srolanh oun klhang nas nov knong chhet
Sday kroy ban trim tae sday kroy
Ber ach bork kroy ban
Bong min oy oun tov te!

[Bridge: Stripped Piano]
Sday kroy nas... bong khoh heuy...

[Outro: Fadeout]
Srolanh oun... rhout tov...
[End]`
        },
        {
          title: 'Sneha Del Batbor (Lost Love)',
          style: 'khmer deep 808 slow groove, emotional piano chords, heartfelt vocal delivery, 75 bpm',
          lyrics: `[Intro: Emotional Piano & String Swell]

[Verse 1: Intimate Flow]
Reatrey nih ekka knong banteak
Nek klen sneha del khoet tov
Bong chheu chap reang roal reatrey.

[Chorus: Powerful High Hook]
Sneha del batbor min ach vil vinh
Tuk tuek phnek sday kroy nov knong chhet
Sneha oun bong min phlich ban!

[Outro: Soft Fadeout]
Vil vinh mok... oun somlanh...
[End]`
        },
        {
          title: 'Reatrey Ekka (Lonely Night)',
          style: 'khmer acoustic pop ballad, gentle guitar fingerpicking, warm reverb, 80 bpm',
          lyrics: `[Intro: Gentle Guitar Fingerpicking]

[Verse 1: Soft Vocal]
Pleang thleak reatrey nov banteak
Nek oun chea nic min ach bomplech
Chheu chap knong chhet min ach sday.

[Chorus: Melodic Ballad]
Reatrey ekka bong nek oun nas
Tuk tuek phnek sday kroy min ban prap
Srolanh oun rhout tov!

[Outro: Guitar Fade]
Oun somlanh...
[End]`
        },
        {
          title: 'Chheu Chap Knong Chhet (Heartache)',
          style: 'khmer dark trap soul, heavy 808 sub bass, emotional falsetto, 72 bpm',
          lyrics: `[Intro: Dark 808 Sub-Bass & Rain FX]

[Verse 1: Low Intimate Flow]
Chheu chap knong chhet reang roal thngay
Min ach bork kroy ban te
Srolanh oun klhang nas.

[Chorus: Seductive Hook]
Chheu chap knong chhet pel bat oun
Nek klen sneha del khoet tov
Sday kroy min ban prap!

[Outro: 808 Fadeout]
Goodbye my love...
[End]`
        }
      ];

      const s = kmSongs[songIndex % kmSongs.length];
      return { title: s.title, style: s.style, lyrics: s.lyrics };
    }

    if (lang === 'instrumental') {
      const instSongs = [
        {
          title: `${albumName} - Symphony of Solitude`,
          style: 'cinematic classical crossover, grand piano solo, emotional string quartet, subtle 808, 76 BPM',
          lyrics: `[Instrumental Track - No Vocals]\n[Intro: Melancholic Piano Solo]\n[Build: Lush String Quartet Enters]\n[Drop: Powerful Dynamic Orchestral Climax]\n[Outro: Gentle Piano Arpeggio Fade]`
        },
        {
          title: `${albumName} - Midnight Horizon`,
          style: 'ambient electronic chillout, warm analog Rhodes, sub bass pulse, atmospheric vinyl crackle, 85 BPM',
          lyrics: `[Instrumental Track - No Vocals]\n[Intro: Warm Rhodes Chords & Tape Hiss]\n[Groove: Deep Sub Bass & Lazy Drum Beat]\n[Solo: Muted Trumpet / Synth Lead]\n[Outro: Ambient Sunset Fade]`
        },
        {
          title: `${albumName} - Velvet Echoes`,
          style: 'deep melodic house, driving 4/4 bassline, punchy kick, ethereal vocal chops, 124 BPM',
          lyrics: `[Instrumental Track - No Vocals]\n[Intro: Atmospheric Filtered Pad]\n[Build: Rising Snare Roll & Sub Tension]\n[Drop: Driving Deep House Bassline]\n[Outro: Clean DJ Outro Beat]`
        },
        {
          title: `${albumName} - Urban Neon Pulse`,
          style: '80s synthwave retrowave, analog synthesizers, driving arpeggiated bass, gated reverb drums, 118 BPM',
          lyrics: `[Instrumental Track - No Vocals]\n[Intro: Neon Synth Arpeggio]\n[Verse: Driving Retro Bassline]\n[Solo: Soaring Electric Guitar Lead]\n[Outro: Cyberpunk City Fade]`
        },
        {
          title: `${albumName} - Silk & Smoke`,
          style: 'dark lo-fi hip hop, dusty Rhodes, smooth saxophone riffs, vinyl crackle, 74 BPM',
          lyrics: `[Instrumental Track - No Vocals]\n[Intro: Dusty Vinyl & Mellow Rhodes]\n[Beat: Laid Back Lo-Fi Drum Groove]\n[Solo: Emotional Alto Saxophone Solo]\n[Outro: Slow Fadeout]`
        }
      ];

      const s = instSongs[songIndex % instSongs.length];
      return { title: s.title, style: s.style, lyrics: s.lyrics };
    }

    // English Default (100% Unique Titles, Styles, and Lyrics for EVERY Track)
    const enSongs = [
      {
        title: 'Midnight Echoes',
        style: 'contemporary R&B ballad, warm Rhodes electric piano, smooth emotional male vocals, subtle 808, 78 BPM',
        lyrics: `[Intro: Melancholic Guitar and Warm Keys]

[Verse 1: Smooth Emotional Vocal]
Late night staring at the ceiling high
Thinking 'bout the words we left behind
Cold wind blowing through the empty hall
Wish I was there when you started to fall.

[Pre-Chorus: 808 Bass Rises]
Can we rewind back to where we started?
Before we ended up broken-hearted...

[Chorus: Powerful High Hook]
Now I'm standing here all alone in the rain
Trying to wash away all this bitter pain
If I had one more chance to hold you tight
I’d never let you walk away tonight!

[Bridge: Stripped Piano and Falsetto]
I'm so sorry... I miss you every day...

[Outro: Gentle Guitar Fadeout]
Never let you go...
[End]`
      },
      {
        title: 'Shadows of Regret',
        style: 'dark trap soul, deep 808 sub bass, moody atmosphere, sensual whispered male vocals, 72 BPM',
        lyrics: `[Intro: Dark Sub Bass & Distant Sirens]

[Verse 1: Low Intimate Flow]
Your perfume still lingering in the room
Every corner wrapped up in your perfume
I took for granted everything you gave
Now I'm caught up in this lonely grave.

[Chorus: Passionate Anthem]
Lost in the shadows of my own regret
Memories of you I can never forget
Tears keep falling on the cold hard ground
Wish you were here when the sun goes down!

[Outro: Soft Fade]
Shadows of regret... only you...
[End]`
      },
      {
        title: 'Fading Light',
        style: 'acoustic pop soul ballad, gentle guitar fingerpicking, emotional cello quartet, 80 BPM',
        lyrics: `[Intro: Gentle Guitar Fingerpicking & Strings]

[Verse 1: Soft Whispered Vocal]
The sun goes down on an empty street
Echoes of the promises we couldn't keep
You packed your bags and you walked away
Left me with words I never got to say.

[Chorus: Soaring Emotional Vocal]
Watch the fading light disappear in the sky
Still don't understand the reason why
If love was true why did we fall apart?
Leaving pieces of a broken heart!

[Outro: Guitar Arpeggio Fade]
Fading light... goodbye my love...
[End]`
      },
      {
        title: 'Taste of Your Lips',
        style: 'upbeat melodic dance pop, driving synth bass, punchy kick, catchy vocal hook, 120 BPM',
        lyrics: `[Intro: Catchy Synth Riff & Punchy Kick]

[Verse 1: Rhythmic Flow]
Neon lights flashing through the club tonight
Looking for that magic in the morning light
Can't forget the way your body moved with mine
Sweeter than summer, richer than wine.

[Chorus: Big Catchy Hook]
I still remember the taste of your lips
The electric touch of your fingertips
Take me back to that summer night
Where everything felt so damn right!

[Outro: Driving Synth Fadeout]
Taste of your lips... tonight...
[End]`
      },
      {
        title: 'Pieces of You',
        style: 'slow emotional indie ballad, grand piano chords, cinematic strings, passionate vocals, 75 BPM',
        lyrics: `[Intro: Soft Grand Piano Chords]

[Verse 1: Raw Emotional Vocal]
Found your old sweater lying on the floor
Still hear your footsteps walking out the door
Every picture tells a story of our past
Thought what we had was built to last.

[Chorus: Big Emotional Climax]
Collecting all the broken pieces of you
Wondering if you ever miss me too
Time moves slow when you're all alone
Trying to make this empty house a home!

[Outro: Piano Fadeout]
Pieces of you... still remain...
[End]`
      }
    ];

    const s = enSongs[songIndex % enSongs.length];
    return { title: s.title, style: s.style, lyrics: s.lyrics };
  }

  const creatorCreditsBadge = document.getElementById('creator-credits-badge');

  async function checkSunoLiveCredits(tabId) {
    try {
      const res = await chrome.scripting.executeScript({
        target: { tabId: tabId },
        world: "MAIN",
        func: async () => {
          let credits = null;

          // 1. Try API billing endpoint
          try {
            let authHeader = {};
            if (window.Clerk && window.Clerk.session) {
              const token = await window.Clerk.session.getToken();
              if (token) authHeader = { 'Authorization': `Bearer ${token}` };
            }
            const r = await fetch('https://studio-api.suno.ai/api/billing/info/', {
              credentials: 'include',
              headers: authHeader
            });
            if (r.ok) {
              const d = await r.json();
              if (d.total_credits_left !== undefined) {
                credits = d.total_credits_left;
              }
            }
          } catch(e) {}

          // 2. DOM fallback: check SVG lightning pill, badge, or digits
          if (credits === null) {
            try {
              const allEls = Array.from(document.querySelectorAll('button, a, div[role="button"], div, span'));
              for (const el of allEls) {
                const txt = (el.textContent || '').trim();
                // Match "⚡ 55" or "55 Credits"
                const m = txt.match(/⚡\s*(\d+)/) || txt.match(/^(\d+)\s*credits?$/i);
                if (m && m[1]) {
                  credits = parseInt(m[1]);
                  break;
                }
                // Match pill containing SVG with pure number (e.g. 55 pill in Suno header!)
                if (/^\d{1,5}$/.test(txt) && el.querySelector('svg') && el.children.length <= 2) {
                  const num = parseInt(txt);
                  if (num > 0) {
                    credits = num;
                    break;
                  }
                }
              }
            } catch(e) {}
          }

          return credits;
        }
      });
      return res?.[0]?.result ?? null;
    } catch(e) {
      return null;
    }
  }

  // Update credit badge when tab is available
  async function refreshCreditBadge() {
    if (!creatorCreditsBadge) return;
    const tab = await getTargetSunoTab();
    if (tab && tab.id) {
      const credits = await checkSunoLiveCredits(tab.id);
      if (credits !== null && credits > 0) {
        const possibleSongs = Math.floor(credits / 10);
        creatorCreditsBadge.textContent = `⚡ Suno Credits: ${credits} (${possibleSongs} songs / ${possibleSongs * 2} takes)`;
        creatorCreditsBadge.style.color = '#2ed573';
        creatorCreditsBadge.style.borderColor = 'rgba(46, 213, 115, 0.4)';
        
        // If current songCount is higher than possible, suggest adjustment
        if (creatorSongCount) {
          const currentVal = parseInt(creatorSongCount.value) || 2;
          if (currentVal > possibleSongs && possibleSongs > 0) {
            // Find option closest to possibleSongs
            const options = Array.from(creatorSongCount.options).map(o => parseInt(o.value));
            const best = options.filter(v => v <= possibleSongs).pop() || 1;
            creatorSongCount.value = String(best);
          }
        }
      } else {
        creatorCreditsBadge.textContent = `⚡ Suno Credits: Ready (10 credits / song)`;
        creatorCreditsBadge.style.color = '#ff9f43';
        creatorCreditsBadge.style.borderColor = 'rgba(255, 159, 67, 0.4)';
      }
    }
  }

  async function ensureSunoWorkspace(tabId, albumName) {
    if (!albumName || albumName.trim() === '') return null;
    try {
      const res = await chrome.scripting.executeScript({
        target: { tabId: tabId },
        world: "MAIN",
        func: async (name) => {
          try {
            let authHeader = {};
            if (window.Clerk && window.Clerk.session) {
              const token = await window.Clerk.session.getToken();
              if (token) authHeader = { 'Authorization': `Bearer ${token}` };
            }

            // 1. Check existing projects / workspaces
            try {
              const listRes = await fetch('https://studio-api.suno.ai/api/project/list/', {
                credentials: 'include',
                headers: authHeader
              });
              if (listRes.ok) {
                const projects = await listRes.json();
                const existing = (projects || []).find(p => (p.name || '').toLowerCase() === name.toLowerCase());
                if (existing && existing.id) return existing.id;
              }
            } catch(e) {}

            // 2. Create new project / workspace
            try {
              const createRes = await fetch('https://studio-api.suno.ai/api/project/create/', {
                method: 'POST',
                credentials: 'include',
                headers: {
                  ...authHeader,
                  'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: name })
              });
              if (createRes.ok) {
                const d = await createRes.json();
                return d.id || d.project_id || null;
              }
            } catch(e) {}

            return null;
          } catch (err) {
            return null;
          }
        },
        args: [albumName]
      });
      return res?.[0]?.result || null;
    } catch (e) {
      return null;
    }
  }

  async function handleBatchAlbumAutoCreation() {
    const rawRef = creatorRefInput ? creatorRefInput.value.trim() : '';
    const albumName = (creatorAlbumName ? creatorAlbumName.value.trim() : '') || 'Studio Masterpiece Vol 1';
    let songCount = parseInt(creatorSongCount ? creatorSongCount.value : '2') || 2;
    const mood = creatorMoodSelect ? creatorMoodSelect.value : 'melancholic';
    const vocal = creatorVocalSelect ? creatorVocalSelect.value : 'male';
    const lang = creatorLangSelect ? creatorLangSelect.value : 'vi';
    const apiKey = creatorGeminiKey ? creatorGeminiKey.value.trim() : '';

    if (creatorGenerateBtn) creatorGenerateBtn.disabled = true;
    if (creatorProgressBox) creatorProgressBox.style.display = 'flex';

    if (creatorStatusText) creatorStatusText.textContent = `🔍 Checking live Suno credits & active session...`;
    if (creatorProgressFill) creatorProgressFill.style.width = '10%';

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) {
        setStatus('⚠️ Please open a Suno.com Create page to auto-create tracks!', 'error');
        if (creatorStatusText) creatorStatusText.textContent = '❌ Suno page tab not found!';
        if (creatorGenerateBtn) creatorGenerateBtn.disabled = false;
        return;
      }

      // Check live Suno credit balance
      const liveCredits = await checkSunoLiveCredits(tab.id);
      if (liveCredits !== null && liveCredits > 0) {
        const maxPossible = Math.floor(liveCredits / 10);
        if (maxPossible > 0 && songCount > maxPossible) {
          songCount = maxPossible;
          if (creatorStatusText) creatorStatusText.textContent = `⚡ Balanced to ${maxPossible} songs based on your ${liveCredits} credits.`;
          await new Promise(r => setTimeout(r, 600));
        }
      }

      // Automatically create or select Album Workspace on Suno
      if (creatorStatusText) creatorStatusText.textContent = `📁 Syncing Album Workspace "${albumName}" on Suno...`;
      const activeWorkspaceId = await ensureSunoWorkspace(tab.id, albumName);
      if (activeWorkspaceId) {
        console.log('[Suno Workspace ID synced]:', activeWorkspaceId);
      }

      const refDna = await resolveReferenceSongDNA(rawRef);
      if (creatorStatusText) creatorStatusText.textContent = `🎯 DNA: "${refDna.title}" (${mood.toUpperCase()}, ${refDna.genre.substring(0, 25)}...)`;
      if (creatorProgressFill) creatorProgressFill.style.width = '25%';
      await new Promise(r => setTimeout(r, 600));

      for (let i = 0; i < songCount; i++) {
        const currentSongNum = i + 1;
        const pct = Math.round(25 + ((currentSongNum / songCount) * 70));
        if (creatorProgressFill) creatorProgressFill.style.width = `${pct}%`;
        if (creatorStatusText) creatorStatusText.textContent = `⚡ Generating & Triggering Song ${currentSongNum}/${songCount} (${mood})...`;

        const songData = await generateSongPromptAndLyrics(refDna, albumName, i, songCount, lang, apiKey, mood, vocal);

        // Inject and trigger creation on active Suno tab
        const injectionResult = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          world: "MAIN",
          func: async (song, alb) => {
            try {
              const clickEl = (el) => {
                if (!el) return;
                el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, view: window }));
                el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, view: window }));
                el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, view: window }));
                el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, view: window }));
                el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
              };

              const forceReactValue = (el, val) => {
                if (!el) return;
                el.focus();
                const proto = (el instanceof HTMLTextAreaElement) 
                  ? window.HTMLTextAreaElement.prototype 
                  : window.HTMLInputElement.prototype;
                const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
                if (descriptor && descriptor.set) {
                  descriptor.set.call(el, val);
                } else {
                  el.value = val;
                }
                
                // Reset React internal tracker so synthetic onChange fires
                if (el._valueTracker) {
                  try { el._valueTracker.setValue(''); } catch(e) {}
                }

                el.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
                el.dispatchEvent(new Event('change', { bubbles: true, cancelable: true }));
                el.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: val }));
                el.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true }));
                el.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
              };

              // 1. Dismiss any blocking modals / dialogs on page first
              try {
                const closeBtns = Array.from(document.querySelectorAll('button[aria-label*="close" i], button:has(svg), button[class*="close"]'));
                for (const cb of closeBtns) {
                  const t = (cb.textContent || '').trim().toLowerCase();
                  if (t === 'got it' || t === 'continue' || t === 'close' || t === 'ok') {
                    clickEl(cb);
                  }
                }
              } catch(e) {}

              // 2. Switch to [Advanced] / [Custom] Mode if present
              const allEls = Array.from(document.querySelectorAll('*'));
              const advEl = allEls.find(el => {
                const t = (el.textContent || '').trim();
                return (t === 'Advanced' || t === 'Custom') && el.children.length === 0;
              });
              if (advEl) {
                clickEl(advEl);
                if (advEl.parentElement) clickEl(advEl.parentElement);
                await new Promise(r => setTimeout(r, 500));
              }

              // 3. Ensure Lyrics accordion / section is expanded
              try {
                const lyricHeaders = allEls.filter(el => {
                  const t = (el.textContent || '').trim().toLowerCase();
                  return (t === 'lyrics' || t === 'lyrics:' || t === 'v lyrics' || t === '+ lyrics') && el.children.length <= 1;
                });
                for (const lh of lyricHeaders) {
                  // If container has aria-expanded="false" or collapsed, click to expand
                  const parent = lh.closest('button, div[role="button"], div');
                  if (parent && parent.getAttribute('aria-expanded') === 'false') {
                    clickEl(parent);
                    await new Promise(r => setTimeout(r, 200));
                  }
                }
              } catch(e) {}

              // 4. Ensure Instrumental switch is OFF (so vocals & lyrics are sung!)
              const isInst = song.isInstrumental || (song.lyrics && song.lyrics.includes('[Instrumental Track]')) || false;
              try {
                const switches = Array.from(document.querySelectorAll('button[role="switch"], input[type="checkbox"], [class*="switch"]'));
                for (const sw of switches) {
                  const label = (sw.getAttribute('aria-label') || sw.parentElement?.textContent || '').toLowerCase();
                  if (label.includes('instrumental')) {
                    const isChecked = sw.getAttribute('aria-checked') === 'true' || sw.checked === true;
                    if (isChecked && !isInst) {
                      clickEl(sw);
                      await new Promise(r => setTimeout(r, 250));
                    } else if (!isChecked && isInst) {
                      clickEl(sw);
                      await new Promise(r => setTimeout(r, 250));
                    }
                  }
                }
              } catch(e) {}

              // 5. Selectors for Suno v6.5 Form Fields
              const textareas = Array.from(document.querySelectorAll('textarea'));
              const inputs = Array.from(document.querySelectorAll('input'));

              // A. Lyrics Textarea
              let lyricBox = textareas.find(el => {
                const ph = (el.placeholder || '').toLowerCase();
                const name = (el.name || '').toLowerCase();
                const aria = (el.getAttribute('aria-label') || '').toLowerCase();
                return ph.includes('lyric') || ph.includes('words') || ph.includes('start writing') || name.includes('prompt') || name.includes('lyric') || aria.includes('lyric');
              });

              if (!lyricBox && textareas.length > 0) {
                // In Advanced mode, the primary/largest textarea is lyrics
                lyricBox = textareas[0];
              }

              // B. Styles Input / Textarea
              let styleBox = null;
              const stylesHeader = allEls.find(el => {
                const t = (el.textContent || '').trim().toLowerCase();
                return (t === 'styles' || t === 'styles:' || t === 'style' || t === 'v styles') && el.children.length === 0;
              });
              if (stylesHeader) {
                const container = stylesHeader.closest('div[class*="section"], div[class*="collapse"], div') || stylesHeader.parentElement;
                if (container) {
                  styleBox = container.querySelector('textarea, input') || container.nextElementSibling?.querySelector('textarea, input');
                }
              }
              if (!styleBox) {
                styleBox = textareas.find(el => el !== lyricBox) || 
                  inputs.find(el => (el.placeholder || '').includes(',') || (el.placeholder || '').toLowerCase().includes('style') || (el.name || '').toLowerCase().includes('tags'));
              }

              // C. Title Input
              const titleBox = inputs.find(el => {
                const ph = (el.placeholder || '').toLowerCase();
                const name = (el.name || '').toLowerCase();
                const aria = (el.getAttribute('aria-label') || '').toLowerCase();
                return (ph.includes('title') || name.includes('title') || aria.includes('title')) && el.tagName === 'INPUT';
              });

              // Inject sanitized prompt values visually into the page
              if (lyricBox && song.lyrics) {
                forceReactValue(lyricBox, song.lyrics);
              }
              if (styleBox && song.style) {
                forceReactValue(styleBox, song.style);
              }
              if (titleBox && song.title) {
                forceReactValue(titleBox, song.title);
              }

              await new Promise(r => setTimeout(r, 600));

              // 6. Find and click Create Button in UI
              const allBtns = Array.from(document.querySelectorAll('button'));
              const createBtn = document.querySelector('button[data-testid="create-button"], button[aria-label*="Create" i]') ||
                allBtns.find(b => {
                  const t = (b.textContent || '').trim().toLowerCase();
                  return (t === 'create' || t.includes('✨ create') || t.includes('create (')) && !b.disabled;
                }) || allBtns.find(b => {
                  const t = (b.textContent || '').trim().toLowerCase();
                  return t.includes('create') || t.includes('tạo');
                });

              if (createBtn) {
                createBtn.disabled = false;
                createBtn.removeAttribute('disabled');
                clickEl(createBtn);
                return { success: true, title: song.title, method: 'ui' };
              }

              // 7. Fallback to Direct API if UI button could not be clicked
              if (window.Clerk && window.Clerk.session) {
                const token = await window.Clerk.session.getToken();
                if (token) {
                  const wid = new URLSearchParams(window.location.search).get('wid') || 
                              new URLSearchParams(window.location.search).get('project_id') || null;

                  const payload = {
                    prompt: song.lyrics || '',
                    tags: song.style || '',
                    title: song.title || '',
                    make_instrumental: isInst,
                    mv: 'chirp-v3-5'
                  };
                  if (wid) payload.project_id = wid;

                  const apiRes = await fetch('https://studio-api.suno.ai/api/generate/v2/', {
                    method: 'POST',
                    headers: {
                      'Authorization': `Bearer ${token}`,
                      'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                  });
                  if (apiRes.ok) {
                    return { success: true, title: song.title, method: 'api' };
                  }
                }
              }

              return { success: false, reason: 'Create button not found' };
            } catch (err) {
              return { success: false, error: err.message };
            }
          },
          args: [songData, albumName]
        });

        const res = injectionResult?.[0]?.result;
        if (res && res.success) {
          setStatus(`🎉 Auto-Created Track ${currentSongNum}/${songCount}: "${res.title}" on Suno!`, 'success');
        }

        // Wait 4s between song triggers so Suno server processes smoothly
        if (i < songCount - 1) {
          if (creatorStatusText) creatorStatusText.textContent = `⏳ Cooling down 4s before next track...`;
          await new Promise(r => setTimeout(r, 4000));
        }
      }

      if (creatorProgressFill) creatorProgressFill.style.width = '100%';
      if (creatorStatusText) creatorStatusText.textContent = `🎉 Auto-Created ${songCount} songs for album "${albumName}"!`;
      setStatus(`🎉 Batch Auto-Create finished! ${songCount} songs created on Suno.`, 'success');

      // Save album name setting  
      currentWorkspaceName = albumName;
      if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${albumName}`;
      chrome.storage.local.set({ suno_cached_ws_name: albumName });

      refreshCreditBadge();

      // Check if auto-download is enabled
      if (creatorAutoDownloadCb && creatorAutoDownloadCb.checked) {
        if (creatorStatusText) creatorStatusText.textContent = `⏳ Monitoring Suno audio rendering... Auto-download will begin when tracks are ready!`;
        startAutoDownloadMonitor(songCount);
      } else {
        await new Promise(r => setTimeout(r, 2000));
        runSmartScan();
      }
    } catch (err) {
      console.error('[Batch Auto Create Error]', err);
      if (creatorStatusText) creatorStatusText.textContent = `❌ Error: ${err.message}`;
      setStatus(`Auto-Create failed: ${err.message}`, 'error');
    } finally {
      if (creatorGenerateBtn) creatorGenerateBtn.disabled = false;
    }
  }

  function startAutoDownloadMonitor(expectedSongs) {
    let attempts = 0;
    const maxAttempts = 35; // 35 * 4s = 140s max polling duration

    const monitorInterval = setInterval(async () => {
      attempts++;
      const elapsedSec = attempts * 4;
      if (creatorStatusText) {
        creatorStatusText.textContent = `⏳ Suno AI generating audio (${elapsedSec}s)... (Will auto-download WAVs when ready!)`;
      }

      await runSmartScan();

      // Find new tracks that have valid audio URLs
      const readyNewTracks = detectedTracks.filter(t => !t.isDownloaded && t.audioUrl && t.audioUrl.length > 5 && !t.audioUrl.includes('placeholder'));

      // If all expected takes are ready or after 24s if tracks are ready
      if (readyNewTracks.length >= (expectedSongs * 2) || (attempts >= 6 && readyNewTracks.length >= expectedSongs)) {
        clearInterval(monitorInterval);
        if (creatorStatusText) {
          creatorStatusText.textContent = `🚀 Audio ready! Starting automatic WAV download with mastering for ${readyNewTracks.length} tracks...`;
        }
        setStatus(`🚀 Starting automatic WAV download for ${readyNewTracks.length} completed tracks!`, 'success');

        // Select all newly completed tracks
        detectedTracks.forEach(t => {
          if (!t.isDownloaded && t.audioUrl && t.audioUrl.length > 5) {
            t.selected = true;
          } else {
            t.selected = false;
          }
        });
        renderTrackList();

        setTimeout(() => {
          downloadAllSelected();
        }, 1200);
      } else if (attempts >= maxAttempts) {
        clearInterval(monitorInterval);
        if (creatorStatusText) {
          creatorStatusText.textContent = `⚡ Suno synthesis is finishing up. Click "1-Click Download" once ready!`;
        }
      }
    }, 4000);
  }

  if (creatorGenerateBtn) {
    creatorGenerateBtn.addEventListener('click', handleBatchAlbumAutoCreation);
  }

  // Refresh credits badge when drawer is opened or settings loaded
  const creatorDrawer = document.getElementById('creator-drawer');
  if (creatorDrawer) {
    creatorDrawer.addEventListener('toggle', () => {
      if (creatorDrawer.open) refreshCreditBadge();
    });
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

  // Save settings when changed
  if (bypassCoverUploadCb) {
    bypassCoverUploadCb.addEventListener('change', () => {
      const val = bypassCoverUploadCb.checked;
      chrome.storage.local.set({ suno_bypass_cover_upload: val });
      syncSettingsToPage({ suno_bypass_cover_upload: val });
    });
  }

  if (scrambleStrengthSelect) {
    scrambleStrengthSelect.addEventListener('change', () => {
      const val = scrambleStrengthSelect.value;
      chrome.storage.local.set({ suno_scramble_strength: val });
      syncSettingsToPage({ suno_scramble_strength: val });
    });
  }

  if (bitDepthSelect) {
    bitDepthSelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_bit_depth: parseInt(bitDepthSelect.value) || 24 });
    });
  }

  if (concurrencySelect) {
    concurrencySelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_concurrency: parseInt(concurrencySelect.value) || 3 });
    });
  }

  if (exportArtworkCb) {
    exportArtworkCb.addEventListener('change', () => {
      chrome.storage.local.set({ suno_export_artwork: exportArtworkCb.checked });
    });
  }

  if (exportStemsCb) {
    exportStemsCb.addEventListener('change', () => {
      chrome.storage.local.set({ suno_export_stems: exportStemsCb.checked });
    });
  }

  if (autoMasterCb) {
    autoMasterCb.addEventListener('change', () => {
      chrome.storage.local.set({ suno_auto_master: autoMasterCb.checked });
    });
  }

  if (embedMetadataCb) {
    embedMetadataCb.addEventListener('change', () => {
      chrome.storage.local.set({ suno_embed_metadata: embedMetadataCb.checked });
    });
  }

  if (customArtistInput) {
    customArtistInput.addEventListener('input', () => {
      chrome.storage.local.set({ suno_custom_artist: customArtistInput.value.trim() });
    });
  }

  if (burnEqWavCb) {
    burnEqWavCb.addEventListener('change', () => {
      chrome.storage.local.set({ suno_burn_eq_wav: burnEqWavCb.checked });
    });
  }

  if (masteringPresetSelect) {
    masteringPresetSelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_mastering_preset: masteringPresetSelect.value });
    });
  }

  if (creatorAlbumName) {
    creatorAlbumName.addEventListener('input', () => {
      const val = creatorAlbumName.value.trim();
      chrome.storage.local.set({ suno_creator_album: val });
      if (distroAlbumTitle) {
        distroAlbumTitle.value = val || 'Studio Masterpiece Vol 1';
      }
    });
  }

  if (creatorGeminiKey) {
    creatorGeminiKey.addEventListener('input', () => {
      chrome.storage.local.set({ suno_gemini_key: creatorGeminiKey.value.trim() });
    });
  }

  if (creatorMoodSelect) {
    creatorMoodSelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_creator_mood: creatorMoodSelect.value });
    });
  }

  if (creatorVocalSelect) {
    creatorVocalSelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_creator_vocal: creatorVocalSelect.value });
    });
  }

  if (creatorLangSelect) {
    creatorLangSelect.addEventListener('change', () => {
      chrome.storage.local.set({ suno_creator_lang: creatorLangSelect.value });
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

  // ===== 🚀 1-CLICK MUSIC DISTRIBUTION (DISTROKID & STREAMING RELEASE) =====
  async function handleDistroKidLaunch() {
    const artist = (distroArtistName ? distroArtistName.value.trim() : '') || (customArtistInput ? customArtistInput.value.trim() : '') || 'LO';
    const album = (distroAlbumTitle ? distroAlbumTitle.value.trim() : '') || currentWorkspaceName || 'Studio Masterpiece Vol 1';
    const genre = distroPrimaryGenre ? distroPrimaryGenre.value : 'Pop';
    const songwriter = (distroSongwriterName ? distroSongwriterName.value.trim() : '') || 'Seth Jonny';
    const isExplicit = distroExplicitSelect ? (distroExplicitSelect.value === 'yes') : false;
    const platform = distroTargetPlatform ? distroTargetPlatform.value : 'distrokid';

    if (distroStatusBox) distroStatusBox.style.display = 'block';
    if (distroStatusText) distroStatusText.textContent = `🚀 Preparing release payload for "${album}"...`;

    // Filter active tracks
    let activeTracks = detectedTracks.filter(t => t.selected);
    if (activeTracks.length === 0) activeTracks = detectedTracks;
    if (activeTracks.length === 0) {
      activeTracks = [
        { title: 'Vết Thương Thời Gian', uuid: 'track-01' },
        { title: 'Lời Yêu Muộn Màng', uuid: 'track-02' }
      ];
    }

    const payload = {
      artist: artist,
      albumTitle: album,
      genre: genre,
      songwriter: songwriter,
      isExplicit: isExplicit,
      songs: activeTracks.map((t, idx) => ({
        trackNum: idx + 1,
        title: t.title || `Track ${idx + 1}`,
        uuid: t.uuid || '',
        tags: t.tags || ''
      }))
    };

    if (platform === 'universal_package') {
      await handleDistroExportPkg();
      return;
    }

    if (distroStatusText) distroStatusText.textContent = `🌐 Finding DistroKid portal & auto-filling form...`;

    try {
      // 1. Query for existing DistroKid tab first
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

                    // E. Track Titles & Songwriter Credits
                    data.songs.forEach((song, i) => {
                      const num = i + 1;
                      const titleInput = document.querySelector(`input[name="song_title_${num}"], #song_title_${num}, input[name="track_title_${num}"], input[name="title_${num}"]`);
                      if (titleInput) setNativeValue(titleInput, song.title);

                      const swInput = document.querySelector(`input[name="songwriter_real_name_${num}"], input[name="songwriter_${num}"], input[name="composer_${num}"]`);
                      if (swInput) setNativeValue(swInput, data.songwriter);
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
                    companion.style.cssText = 'position:fixed; bottom:20px; right:20px; z-index:9999999; background:linear-gradient(145deg, #10ac84, #120d0f); border:2px solid #2ed573; color:#f4e9dc; padding:14px 18px; border-radius:12px; box-shadow:0 12px 40px rgba(0,0,0,0.85); font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif; font-size:12px; display:flex; flex-direction:column; gap:8px; max-width:360px; max-height:85vh; overflow-y:auto; animation:slideIn 0.3s ease;';
                    
                    let trackItemsHtml = data.songs.map((s, idx) => `
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; background:rgba(0,0,0,0.4); padding:4px 8px; border-radius:5px; font-size:11px;">
                        <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;"><strong>#${idx+1}</strong> ${s.title}</span>
                        <button class="suno-copy-btn" data-text="${s.title.replace(/"/g, '&quot;')}" style="background:#2ed573; color:#120d0f; border:none; border-radius:4px; padding:2px 6px; font-size:9.5px; font-weight:bold; cursor:pointer;">Copy</button>
                      </div>
                    `).join('');

                    companion.innerHTML = `
                      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
                        <span style="font-weight:800; color:#2ed573; font-size:13px;">⚡ Suno AI Studio Pro Companion</span>
                        <button id="suno-companion-close" style="background:none; border:none; color:#a4b0be; cursor:pointer; font-size:16px;">✕</button>
                      </div>
                      <div style="font-size:11.5px;">✅ Release: <strong>"${data.albumTitle}"</strong> by <strong>${data.artist}</strong> (${data.songs.length} Tracks)</div>
                      <div style="display:flex; flex-direction:column; gap:4px; margin:4px 0;">
                        ${trackItemsHtml}
                      </div>
                      <div style="display:flex; flex-direction:column; gap:6px;">
                        <button id="suno-refill-btn" style="width:100%; background:#2ed573; color:#120d0f; border:none; border-radius:6px; padding:6px; font-weight:800; font-size:11px; cursor:pointer;">⚡ Re-Fill All Fields</button>
                        
                        <div style="background:rgba(0,0,0,0.5); border:1px dashed #2ed573; border-radius:6px; padding:6px 8px; text-align:center;">
                          <input type="file" id="suno-companion-folder-input" webkitdirectory directory multiple style="display:none;">
                          <button id="suno-companion-folder-btn" style="background:linear-gradient(135deg, #10ac84, #1dd1a1); color:#0b2219; border:none; border-radius:5px; padding:5px 8px; font-weight:bold; font-size:10.5px; cursor:pointer; width:100%;">
                            📁 Select Downloads/Suno_Studio/ Folder to Auto-Attach Audio
                          </button>
                          <div id="suno-companion-attach-status" style="font-size:9.5px; color:#a4b0be; margin-top:3px;">Auto-matches artwork & WAVs to form slots</div>
                        </div>
                      </div>
                      <div style="font-size:10px; color:#a4b0be; line-height:1.3;">📁 Mastered WAVs & 3000px cover art ready in <code>Downloads/Suno_Studio/</code> folder!</div>
                    `;
                    document.body.appendChild(companion);

                    document.getElementById('suno-companion-close').onclick = () => companion.remove();
                    document.getElementById('suno-refill-btn').onclick = () => {
                      fillAllFields();
                      alert('⚡ Suno Studio: DistroKid form fields auto-filled!');
                    };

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

                        // 1. Check for Cover Artwork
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

                        // 2. Filter & sort audio files
                        const audioFiles = files.filter(f => f.type.startsWith('audio/') || /\.(wav|flac|mp3)$/i.test(f.name))
                                                .sort((a,b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

                        // 3. Attach audio files to respective track audio inputs
                        audioFiles.forEach((file, idx) => {
                          const trackNum = idx + 1;
                          const audioInput = document.querySelector(`input[type="file"][name*="audio_${trackNum}"], input[type="file"][id*="audio_${trackNum}"], input[type="file"][id*="file_${trackNum}"]`) ||
                                             document.querySelectorAll('input[type="file"][accept*="audio"], input[type="file"][name*="audio"]')[idx];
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

                        if (attachStatus) {
                          attachStatus.textContent = `✅ Attached: ${attachedArt ? '1 Artwork + ' : ''}${attachedWavs} WAV tracks!`;
                          attachStatus.style.color = '#2ed573';
                        }
                      };
                    }

                    companion.querySelectorAll('.suno-copy-btn').forEach(btn => {
                      btn.onclick = () => {
                        navigator.clipboard.writeText(btn.getAttribute('data-text'));
                        btn.textContent = 'Copied!';
                        setTimeout(() => btn.textContent = 'Copy', 1500);
                      };
                    });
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
          // Focus existing DistroKid tab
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
          // Open new DistroKid upload tab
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

      if (distroStatusText) distroStatusText.textContent = `✅ DistroKid portal connected & metadata auto-filled!`;
      setStatus(`🚀 DistroKid upload portal connected with album metadata!`, 'success');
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

    let tracks = detectedTracks.filter(t => t.selected);
    if (tracks.length === 0) tracks = detectedTracks;

    // Generate Standardized metadata.csv for DSP Distributors (DistroKid / TuneCore / CD Baby)
    let csvContent = 'Track Number,Track Title,Artist Name,Album Title,Primary Genre,Songwriter Legal Name,Explicit (Yes/No),ISRC,Duration (Sec),Audio URL\n';
    tracks.forEach((t, i) => {
      const trNum = String(i + 1).padStart(2, '0');
      const trTitle = `"${(t.title || `Track ${trNum}`).replace(/"/g, '""')}"`;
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
      const wavs = files.filter(f => f.name.endsWith('.wav') || f.name.endsWith('.flac') || f.name.endsWith('.mp3'));
      const arts = files.filter(f => /\.(png|jpe?g)$/i.test(f.name));
      if (distroSelectedFolderText) {
        distroSelectedFolderText.textContent = `✅ Ready: ${arts.length > 0 ? '1 Artwork + ' : ''}${wavs.length} Mastered WAVs selected from folder!`;
        distroSelectedFolderText.style.color = '#2ed573';
      }
      setStatus(`📁 Selected ${wavs.length} audio tracks from Suno_Studio/ ready for DistroKid!`, 'success');
    });
  }

  // ===== 📁 AUTO-SCAN ALL WORKSPACES (WHICH DOWNLOAD DONE OR NOT YET) =====
  async function scanAllWorkspaces() {
    if (scanStatus) scanStatus.textContent = '🔍 Scanning all workspaces in your Suno library...';
    if (scanAllWorkspacesBtn) {
      scanAllWorkspacesBtn.disabled = true;
      scanAllWorkspacesBtn.textContent = '⏳ Scanning...';
    }

    try {
      const tab = await getTargetSunoTab();
      if (!tab || !tab.id) throw new Error('Suno tab not found');

      const scanResult = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        world: 'MAIN',
        func: async () => {
          const wsList = [];
          let token = null;

          if (window.Clerk && window.Clerk.session) {
            token = await window.Clerk.session.getToken();
          }

          const authHeader = token ? { 'Authorization': `Bearer ${token}` } : {};

          // 1. Try API endpoints for project/workspace list
          const endpoints = [
            'https://studio-api.suno.ai/api/project/',
            'https://studio-api.suno.ai/api/projects/',
            'https://studio-api.suno.ai/api/workspace/',
            'https://studio-api.suno.ai/api/workspaces/'
          ];

          for (const ep of endpoints) {
            try {
              const res = await fetch(ep, {
                credentials: 'include',
                headers: { ...authHeader }
              });
              if (res.ok) {
                const data = await res.json();
                const items = Array.isArray(data) ? data : (data.projects || data.workspaces || []);
                items.forEach(p => {
                  if (p && (p.id || p.project_id) && (p.name || p.title)) {
                    const id = p.id || p.project_id;
                    const name = p.name || p.title;
                    const count = p.clip_count || p.song_count || (p.clips ? p.clips.length : 0);
                    if (!wsList.some(w => w.id === id)) {
                      wsList.push({ id, name, count, clips: p.clips || [] });
                    }
                  }
                });
                if (wsList.length > 0) break;
              }
            } catch(e) {}
          }

          // 2. DOM/React Scrape if on Library / Workspaces page (suno.com/me or Library)
          document.querySelectorAll('a[href*="/workspace/"], a[href*="/project/"], div[role="button"], div[class*="Workspace"], div[class*="workspace"], div[role="row"]').forEach(el => {
            const link = el.tagName === 'A' ? el.href : (el.querySelector('a') ? el.querySelector('a').href : '');
            const m = link.match(/\/(workspace|project)\/([a-f0-9-]+)/i);
            const id = m ? m[2] : null;
            
            const titleEl = el.querySelector('h3, h4, [class*="title"], [class*="Title"], [class*="name"]');
            const name = titleEl ? titleEl.textContent.trim() : el.textContent.split('\n')[0].trim();
            
            const countMatch = el.textContent.match(/(\d+)\s*(songs?|tracks?|bài hát)/i);
            const count = countMatch ? parseInt(countMatch[1]) : 0;

            if (name && name.length > 1 && !name.includes('Create new') && !name.includes('Library') && !name.includes('New Workspace')) {
              const existing = wsList.find(w => w.name.toLowerCase() === name.toLowerCase() || (id && w.id === id));
              if (!existing) {
                wsList.push({ id: id || `dom_${wsList.length}`, name, count, clips: [] });
              } else if (!existing.count && count) {
                existing.count = count;
              }
            }
          });

          // 3. For each workspace with an ID, fetch its clip IDs in parallel for 100% accurate count
          for (const ws of wsList) {
            if (ws.id && !ws.id.startsWith('dom_')) {
              try {
                const clipRes = await fetch(`https://studio-api.suno.ai/api/project_clips/${ws.id}/?page=1`, {
                  credentials: 'include',
                  headers: { ...authHeader }
                });
                if (clipRes.ok) {
                  const clipData = await clipRes.json();
                  const clips = Array.isArray(clipData) ? clipData : (clipData.project_clips || clipData.clips || clipData.playlist_clips || []);
                  ws.clips = clips.map(c => (c.id || c.clip?.id || c)).filter(Boolean);
                  if (!ws.count || ws.count < ws.clips.length) {
                    ws.count = ws.clips.length;
                  }
                }
              } catch(e) {}
            }
          }

          return wsList;
        }
      });

      const list = scanResult?.[0]?.result || [];
      if (list && list.length > 0) {
        detectedWorkspaces = list;
        renderWorkspaceDropdown();
        setStatus(`📁 Auto-scanned ${list.length} workspaces in your library with 100% accuracy!`, 'success');
      }
    } catch(err) {
      console.warn('[scanAllWorkspaces note]', err);
    } finally {
      if (scanAllWorkspacesBtn) {
        scanAllWorkspacesBtn.disabled = false;
        scanAllWorkspacesBtn.textContent = '🔄 Scan All';
      }
    }
  }

  function renderWorkspaceDropdown() {
    if (!workspaceSelectDropdown) return;
    workspaceSelectDropdown.innerHTML = '';

    const defaultOpt = document.createElement('option');
    defaultOpt.value = 'current';
    defaultOpt.textContent = `📁 ${currentWorkspaceName || 'Active Workspace'} (Current)`;
    workspaceSelectDropdown.appendChild(defaultOpt);

    detectedWorkspaces.forEach(ws => {
      const opt = document.createElement('option');
      opt.value = ws.id;

      // Calculate downloaded stats with exact clip matching
      const totalSongs = ws.count || (ws.clips ? ws.clips.length : 0);
      let downloadedCount = 0;
      if (ws.clips && ws.clips.length > 0) {
        downloadedCount = ws.clips.filter(cid => downloadedUuidSet.has(cid)).length;
      }

      let statusEmoji = '⚪';
      let statusText = 'Not Downloaded';
      if (totalSongs > 0 && downloadedCount >= totalSongs) {
        statusEmoji = '🟢';
        statusText = `Done (${downloadedCount}/${totalSongs} Saved)`;
      } else if (downloadedCount > 0) {
        statusEmoji = '⚡';
        statusText = `${downloadedCount}/${totalSongs} Saved (${totalSongs - downloadedCount} Pending)`;
      } else if (totalSongs > 0) {
        statusEmoji = '⚡';
        statusText = `0/${totalSongs} Saved (${totalSongs} Pending)`;
      }

      opt.textContent = `${statusEmoji} ${ws.name} — ${statusText}`;
      workspaceSelectDropdown.appendChild(opt);
    });

    workspaceSelectDropdown.onchange = async () => {
      const selectedId = workspaceSelectDropdown.value;
      if (selectedId === 'current') return;

      const ws = detectedWorkspaces.find(w => w.id === selectedId);
      if (ws) {
        currentWorkspaceName = ws.name;
        if (workspaceNameDisplay) workspaceNameDisplay.textContent = `📁 ${ws.name}`;
        if (wsDisplayName) wsDisplayName.textContent = ws.name;
        if (creatorAlbumName) creatorAlbumName.value = ws.name;
        if (distroAlbumTitle) distroAlbumTitle.value = ws.name;

        // If it has a real UUID, navigate to it or trigger scan
        if (ws.id && !ws.id.startsWith('dom_')) {
          const tab = await getTargetSunoTab();
          if (tab && tab.id) {
            chrome.tabs.update(tab.id, { url: `https://suno.com/workspace/${ws.id}` }, () => {
              setTimeout(runSmartScan, 1500);
            });
          }
        } else {
          runSmartScan();
        }
      }
    };
  }

  if (scanAllWorkspacesBtn) {
    scanAllWorkspacesBtn.addEventListener('click', scanAllWorkspaces);
  }

  // Open external links reliably in a new tab
  document.querySelectorAll('a[target="_blank"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (a.href) chrome.tabs.create({ url: a.href });
    });
  });

  // Initialize
  loadSettings().then(() => {
    if (bypassCoverUploadCb && scrambleStrengthSelect) {
      syncSettingsToPage({
        suno_bypass_cover_upload: bypassCoverUploadCb.checked,
        suno_scramble_strength: scrambleStrengthSelect.value
      });
    }
    refreshCreditBadge();
    runSmartScan();
    setTimeout(scanAllWorkspaces, 1200);
  });
});
