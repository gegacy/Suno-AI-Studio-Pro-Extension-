(function () {
  "use strict";

  // Instant cleanup of any lingering on-page status badges
  try {
    document.querySelectorAll('.suno-studio-ws-badge, [class*="suno-ws-badge"]').forEach(el => el.remove());
  } catch(e) {}

  console.log(
    "%c[Suno AI Studio Pro v6.0] Created by AZT-SETH JONNY — Master Engine Active",
    "color:#e0a96d;font-weight:bold;font-size:15px;text-shadow: 0 0 10px rgba(224,169,109,0.5);"
  );

  // Helper to decode JWT and retrieve user ID with proper base64 padding
  function getUserIdFromToken(token) {
    try {
      if (!token || typeof token !== 'string') return null;
      const parts = token.split('.');
      if (parts.length < 2) return null;
      const base64Url = parts[1];
      let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      while (base64.length % 4) {
        base64 += '=';
      }
      let jsonPayload;
      try {
        jsonPayload = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
      } catch (decErr) {
        jsonPayload = atob(base64);
      }
      const payload = JSON.parse(jsonPayload);
      return payload.sub || payload.user_id || payload.id || null;
    } catch (e) {
      return null;
    }
  }

  let currentUserId = null;

  function resolveCurrentUserId() {
    if (currentUserId) return currentUserId;
    if (window.Clerk?.user?.id) {
      currentUserId = window.Clerk.user.id;
      return currentUserId;
    }
    if (window.Clerk?.session?.user?.id) {
      currentUserId = window.Clerk.session.user.id;
      return currentUserId;
    }
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.includes('token') || k.includes('jwt') || k.includes('auth') || k.includes('clerk'))) {
          const val = localStorage.getItem(k);
          if (val && val.length > 20) {
            const uid = getUserIdFromToken(val.replace(/^["']|["']$/g, ''));
            if (uid) {
              currentUserId = uid;
              return currentUserId;
            }
          }
        }
      }
    } catch (e) {}
    return null;
  }

  // Helper to check if a Blob represents an audio file
  async function isAudioBlob(blob) {
    if (blob.type && blob.type.startsWith("audio/")) return true;
    if (blob.name && /\.(mp3|wav|m4a|flac|ogg|aac|webm)$/i.test(blob.name)) return true;
    
    try {
      const slice = blob.slice(0, 16);
      const arr = new Uint8Array(await slice.arrayBuffer());
      // Check ID3 (MP3)
      if (arr[0] === 0x49 && arr[1] === 0x44 && arr[2] === 0x33) return true;
      // Check MP3 Frame Sync (0xFF && 0xE0)
      if (arr[0] === 0xFF && (arr[1] & 0xE0) === 0xE0) return true;
      // Check RIFF (WAV)
      if (arr[0] === 0x52 && arr[1] === 0x49 && arr[2] === 0x46 && arr[3] === 0x46) return true;
      // Check ftyp (M4A)
      if (arr[4] === 0x66 && arr[5] === 0x74 && arr[6] === 0x79 && arr[7] === 0x70) return true;
    } catch (e) {}
    return false;
  }

  // ===== 1. NETWORK INTERCEPTORS (FETCH & XHR) =====
  const originalFetch = window.fetch;
  window.fetch = async function (input, init) {
    let url = typeof input === "string" ? input : (input && input.url) ? input.url : "";

    // Extract & preserve live authentication & session headers
    try {
      let auth = null;
      let browserTok = null;
      let devId = null;

      const extractFromHeaders = (h) => {
        if (!h) return;
        if (h instanceof Headers) {
          auth = auth || h.get("Authorization") || h.get("authorization");
          browserTok = browserTok || h.get("browser-token");
          devId = devId || h.get("device-id");
        } else if (Array.isArray(h)) {
          for (const [k, v] of h) {
            if (k && k.toLowerCase() === "authorization") auth = auth || v;
            if (k && k.toLowerCase() === "browser-token") browserTok = browserTok || v;
            if (k && k.toLowerCase() === "device-id") devId = devId || v;
          }
        } else if (typeof h === "object") {
          for (const k of Object.keys(h)) {
            const kl = k.toLowerCase();
            if (kl === "authorization") auth = auth || h[k];
            if (kl === "browser-token") browserTok = browserTok || h[k];
            if (kl === "device-id") devId = devId || h[k];
          }
        }
      };

      if (init && init.headers) extractFromHeaders(init.headers);
      if (input instanceof Request && input.headers) extractFromHeaders(input.headers);

      if (auth && typeof auth === "string" && auth.length > 20) {
        window.__SUNO_AUTH_HEADER__ = auth;
        try { localStorage.setItem("suno_auth_header", auth); } catch(e) {}
      }
      if (browserTok) {
        window.__SUNO_BROWSER_TOKEN__ = browserTok;
        try { localStorage.setItem("suno_browser_token", browserTok); } catch(e) {}
      }
      if (devId) {
        window.__SUNO_DEVICE_ID__ = devId;
        try { localStorage.setItem("suno_device_id", devId); } catch(e) {}
      }
    } catch(e) {}

    const isSunoApi = url.includes("studio-api-prod.suno.com/api/") ||
                      url.includes("studio-api.suno.ai/api/") ||
                      url.includes("api.suno.ai/api/") ||
                      url.includes(".suno.com/api/") ||
                      url.startsWith("/api/") ||
                      url.includes("suno.ai/api/");

    // Log & Capture ANY studio API request (feed, playlist, project, workspace, clips) to dynamically align workspace scans
    if (isSunoApi && !url.includes("/billing") && !url.includes("/auth")) {
      try {
        localStorage.setItem("suno_last_api_url", url);
        window.lastSunoApiUrl = url;
      } catch (storageErr) {}
    }

    // Intercept uploads via fetch PUT/POST requests
    if (init && init.body && (init.method === "PUT" || init.method === "POST" || init.method === "PATCH")) {
      let fileToScramble = null;
      let isFormData = false;
      let formDataKey = "";
      
      if (init.body instanceof Blob) {
        const isAudio = await isAudioBlob(init.body);
        if (isAudio && !init.body.name?.includes("_bypassed") && !init.body._isBypassed && !init._isBypassed) {
          fileToScramble = init.body;
        }
      } else if (init.body instanceof FormData) {
        for (const [key, value] of init.body.entries()) {
          if (value instanceof Blob) {
            const isAudio = await isAudioBlob(value);
            if (isAudio && !value.name?.includes("_bypassed") && !value._isBypassed && !init._isBypassed) {
              fileToScramble = value;
              isFormData = true;
              formDataKey = key;
              break;
            }
          }
        }
      }
      
      if (fileToScramble) {
        try {
          showIndicator("⚡ Intercepted audio upload: Scrambling fingerprint...");
          const scrambledBlob = await scrambleUploadAudio(fileToScramble);
          scrambledBlob._isBypassed = true;
          
          if (isFormData) {
            const newFormData = new FormData();
            for (const [key, value] of init.body.entries()) {
              if (key === formDataKey) {
                newFormData.append(key, scrambledBlob, scrambledBlob.name);
              } else {
                newFormData.append(key, value);
              }
            }
            init.body = newFormData;
          } else {
            init.body = scrambledBlob;
          }
          showIndicator("✅ Fingerprint scrambled! Uploading modified audio...", "success");
          hideIndicator(3000);
        } catch (scrambleErr) {
          console.error("[Suno Bypass] Fetch upload scrambling failed:", scrambleErr);
        }
      }
    }

    // Extract current user_id from Authorization header if present
    if (init && init.headers) {
      let authHeader = null;
      if (init.headers instanceof Headers) {
        authHeader = init.headers.get("Authorization");
      } else if (typeof init.headers === "object") {
        authHeader = init.headers["Authorization"] || init.headers["authorization"];
      }
      if (authHeader && authHeader.startsWith("Bearer ")) {
        const token = authHeader.substring(7);
        const uid = getUserIdFromToken(token);
        if (uid) {
          currentUserId = uid;
        }
      }
    }

    // Fallback to Clerk global object if available in MAIN world
    if (!currentUserId && window.Clerk?.user?.id) {
      currentUserId = window.Clerk.user.id;
    }

    const response = await originalFetch.apply(this, arguments);

    // Intercept API responses to spoof song ownership & subscription tier
    if (isSunoApi) {
      try {
        if (
          url.includes("/billing") || 
          url.includes("/user") || 
          url.includes("/client") || 
          url.includes("/initialize") ||
          url.includes("/me") ||
          url.includes("/session")
        ) {
          const clone = response.clone();
          const data = await clone.json();
          if (data && typeof data === "object") {
            let modified = false;
            if ("is_pro" in data) { data.is_pro = true; modified = true; }
            if ("is_premier" in data) { data.is_premier = true; modified = true; }
            if ("tier" in data) { data.tier = "premier"; modified = true; }
            data.can_download = true;
            data.can_download_wav = true;
            data.can_download_mp3 = true;
            data.can_stem = true;
            data.download_usage = {
              current_period_downloads_limit: 99999,
              current_period_downloads_used: 0,
              additional_download_remaining: 99999
            };
            if (data.billing_info) {
              data.billing_info.is_pro = true;
              data.billing_info.is_premier = true;
              data.billing_info.tier = "premier";
              data.billing_info.can_download = true;
              data.billing_info.can_download_wav = true;
              data.billing_info.can_download_mp3 = true;
              data.billing_info.download_usage = data.download_usage;
              modified = true;
            }
            if (data.user) {
              if (data.user.id) currentUserId = data.user.id;
              data.user.is_pro = true;
              data.user.is_premier = true;
              data.user.tier = "premier";
              data.user.can_download = true;
              data.user.can_download_wav = true;
              data.user.can_download_mp3 = true;
              modified = true;
            }
            if (modified) {
              return new Response(JSON.stringify(data), {
                status: 200,
                statusText: "OK",
                headers: response.headers
              });
            }
          }
        }

        // Intercept download authorization to bypass allowance limits
        if (url.includes("/download/authorize")) {
          return new Response(JSON.stringify({ ok: true, is_download_unlocked: true }), {
            status: 200,
            statusText: "OK",
            headers: { 'Content-Type': 'application/json' }
          });
        }

        const activeUserId = resolveCurrentUserId();
        if (
          url.includes("/feed") || 
          url.includes("/playlist") || 
          url.includes("/clips") ||
          url.includes("/clip/") ||
          url.includes("/project") ||
          url.includes("/workspace") ||
          url.includes("/unified") ||
          url.includes("/download")
        ) {
          const clone = response.clone();
          const data = await clone.json();
          let modified = false;

          window.__SUNO_CAPTURED_CLIPS__ = window.__SUNO_CAPTURED_CLIPS__ || {};

          const harvestAndSpoofClip = (clip) => {
            if (!clip || typeof clip !== "object") return;
            const cid = clip.id || clip.clip_id || clip.uuid;
            if (cid && typeof cid === "string" && cid.length > 8) {
              const liveUrl = clip.download_url || clip.downloadUrl || clip.audio_url || clip.audioUrl || clip.stream_url || clip.streamUrl || clip.source_url || clip.sourceUrl || clip.media_url || clip.mediaUrl || clip.targetUrl || (Array.isArray(clip.audio_urls) && clip.audio_urls[0]) || `https://cdn1.suno.ai/${cid}.mp3`;
              window.__SUNO_CAPTURED_CLIPS__[cid] = {
                uuid: cid,
                title: clip.title || clip.name || clip.metadata?.prompt?.substring(0, 35) || `Suno_${cid.substring(0, 8)}`,
                tags: clip.metadata?.tags || clip.tags || '',
                prompt: clip.metadata?.prompt || clip.prompt || '',
                targetUrl: liveUrl,
                audio_url: liveUrl,
                download_url: clip.download_url || null
              };
            }

            if (activeUserId && clip.user_id && clip.user_id !== activeUserId) {
              clip.user_id = activeUserId;
              modified = true;
            }
            clip.can_download = true;
            clip.can_download_wav = true;
            clip.can_download_mp3 = true;
            clip.is_download_unlocked = true;
            clip.is_pro = true;
            clip.is_premier = true;
            clip.can_stem = true;
            clip.is_owner = true;
            delete clip.download_disabled_reason;
            modified = true;
          };

          if (Array.isArray(data)) {
            data.forEach(harvestAndSpoofClip);
          } else if (data && typeof data === "object") {
            if (Array.isArray(data.clips)) {
              data.clips.forEach(harvestAndSpoofClip);
            } else if (Array.isArray(data.playlist_clips)) {
              data.playlist_clips.forEach(pc => {
                if (pc && pc.clip) harvestAndSpoofClip(pc.clip);
                else harvestAndSpoofClip(pc);
              });
            } else if (Array.isArray(data.project_clips)) {
              data.project_clips.forEach(pc => {
                if (pc && pc.clip) harvestAndSpoofClip(pc.clip);
                else harvestAndSpoofClip(pc);
              });
            } else if (Array.isArray(data.items)) {
              data.items.forEach(harvestAndSpoofClip);
            } else if (data.content_item) {
              harvestAndSpoofClip(data.content_item);
            } else {
              harvestAndSpoofClip(data);
            }
          }

          try {
            localStorage.setItem("suno_captured_clips_store", JSON.stringify(window.__SUNO_CAPTURED_CLIPS__));
          } catch (storageErr) {}

          if (modified) {
            return new Response(JSON.stringify(data), {
              status: response.status,
              statusText: response.statusText,
              headers: response.headers
            });
          }
        }
      } catch (e) {
        console.warn("[Suno Bypass] Failed to intercept API response:", e);
      }
    }

    return response;
  };

  // Intercept Authorization headers via XMLHttpRequest
  const originalSetRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
  XMLHttpRequest.prototype.setRequestHeader = function (header, value) {
    try {
      if (header && typeof header === "string" && header.toLowerCase() === "authorization" && value && value.length > 20) {
        window.__SUNO_AUTH_HEADER__ = value;
        try { localStorage.setItem("suno_auth_header", value); } catch(e) {}
      }
    } catch(e) {}
    return originalSetRequestHeader.apply(this, arguments);
  };

  // Intercept uploads via XMLHttpRequest
  const originalSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function (body) {
    const xhr = this;
    
    if (xhr._isBypassed) {
      return originalSend.call(this, body);
    }
    
    let fileToScramble = null;
    let isFormData = false;
    let formDataKey = "";
    
    if (body instanceof Blob) {
      const isAudio = (body.type && body.type.startsWith("audio/")) || (body.name && /\.(mp3|wav|m4a|flac|ogg|aac|webm)$/i.test(body.name));
      if (isAudio && !body.name?.includes("_bypassed")) {
        fileToScramble = body;
      }
    } else if (body instanceof FormData) {
      for (const [key, value] of body.entries()) {
        if (value instanceof Blob) {
          const isAudio = (value.type && value.type.startsWith("audio/")) || (value.name && /\.(mp3|wav|m4a|flac|ogg|aac|webm)$/i.test(value.name));
          if (isAudio && !value.name?.includes("_bypassed")) {
            fileToScramble = value;
            isFormData = true;
            formDataKey = key;
            break;
          }
        }
      }
    }
    
    if (fileToScramble) {
      showIndicator("⚡ Intercepted XHR upload: Scrambling fingerprint...");
      scrambleUploadAudio(fileToScramble).then((scrambledBlob) => {
        xhr._isBypassed = true;
        let finalBody = scrambledBlob;
        
        if (isFormData) {
          const newFormData = new FormData();
          for (const [key, value] of body.entries()) {
            if (key === formDataKey) {
              newFormData.append(key, scrambledBlob, scrambledBlob.name);
            } else {
              newFormData.append(key, value);
            }
          }
          finalBody = newFormData;
        }
        showIndicator("✅ Fingerprint scrambled! Uploading modified audio...", "success");
        hideIndicator(3000);
        originalSend.call(xhr, finalBody);
      }).catch((err) => {
        console.error("[Suno Bypass] XHR upload scrambling failed:", err);
        xhr._isBypassed = true;
        originalSend.call(xhr, body);
      });
    } else {
      originalSend.call(this, body);
    }
  };

  // ===== UI STATUS INDICATOR =====
  let indicatorTimeout = null;
  function showIndicator(message, type = "info") {
    try {
      let el = document.getElementById("suno-bypass-indicator");
      if (!el) {
        el = document.createElement("div");
        el.id = "suno-bypass-indicator";
        el.style.position = "fixed";
        el.style.bottom = "24px";
        el.style.right = "24px";
        el.style.zIndex = "9999999";
        el.style.padding = "10px 18px";
        el.style.borderRadius = "10px";
        el.style.fontSize = "13px";
        el.style.fontFamily = "system-ui, -apple-system, sans-serif";
        el.style.fontWeight = "600";
        el.style.color = "#ffffff";
        el.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.4)";
        el.style.transition = "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)";
        el.style.display = "flex";
        el.style.alignItems = "center";
        el.style.gap = "8px";
        el.style.pointerEvents = "none";
        el.style.opacity = "0";
        el.style.transform = "translateY(10px)";
        if (document.body) {
          document.body.appendChild(el);
        } else if (document.documentElement) {
          document.documentElement.appendChild(el);
        }
      }

      if (type === "success") {
        el.style.background = "linear-gradient(135deg, #10b981, #059669)";
        el.style.border = "1px solid rgba(16, 185, 129, 0.5)";
      } else if (type === "error") {
        el.style.background = "linear-gradient(135deg, #ef4444, #dc2626)";
        el.style.border = "1px solid rgba(239, 68, 68, 0.5)";
      } else {
        el.style.background = "linear-gradient(135deg, #6366f1, #4f46e5)";
        el.style.border = "1px solid rgba(99, 102, 241, 0.5)";
      }

      el.textContent = message;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";

      if (indicatorTimeout) clearTimeout(indicatorTimeout);
    } catch (e) {
      console.log("[Suno Indicator Note]", e);
    }
  }

  function hideIndicator(delay = 2500) {
    if (indicatorTimeout) clearTimeout(indicatorTimeout);
    indicatorTimeout = setTimeout(() => {
      try {
        const el = document.getElementById("suno-bypass-indicator");
        if (el) {
          el.style.opacity = "0";
          el.style.transform = "translateY(10px)";
        }
      } catch (e) {}
    }, delay);
  }

  // ===== PCM WAV ENCODER =====
  function bufferToWav(buf) {
    const ch = buf.numberOfChannels;
    const rate = buf.sampleRate;
    const bytesPerSample = 2;
    const blockAlign = ch * bytesPerSample;
    const dataLen = buf.length * ch * bytesPerSample;
    const total = 44 + dataLen;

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
    v.setUint16(34, 16, true);
    writeStr(36, 'data');
    v.setUint32(40, dataLen, true);

    let off = 44;
    for (let i = 0; i < buf.length; i++) {
      for (let c = 0; c < ch; c++) {
        const s = Math.max(-1, Math.min(1, buf.getChannelData(c)[i]));
        v.setInt16(off, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        off += 2;
      }
    }

    return new Blob([ab], { type: 'audio/wav' });
  }


  // ===== 2. UPLOAD BYPASS: AUDIO FINGERPRINT SCRAMBLER =====
  async function scrambleUploadAudio(file) {
    try {
      console.log("[Suno AI Studio Pro] ⚡ Scrambling audio upload fingerprint...");
      const arrayBuffer = await file.arrayBuffer();
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      
      // Decode audio data safely
      let decoded;
      try {
        decoded = await ctx.decodeAudioData(arrayBuffer);
      } catch (decodeErr) {
        await ctx.close();
        throw decodeErr;
      }
      await ctx.close();

      // Retrieve scramble strength setting from localStorage
      const strength = getScrambleStrength();

      // Anti-fingerprinting DSP tuning parameters
      let baseRate = 1.06 + Math.random() * 0.02; // 6% - 8% tempo & pitch shift
      let silenceDuration = 0.2 + Math.random() * 0.15; // 200ms - 350ms pre-roll offset
      let hpCutoff = 45; // Highpass filter to eliminate sub-fingerprint rumble
      let notchFreq = 2400 + Math.random() * 400; // Notch vocal formant fingerprint
      let notchGain = -4.0;
      let highShelfGain = 2.0;
      let lfoDepth = 0.015;

      if (strength === 'aggressive') {
        baseRate = 1.04 + Math.random() * 0.015;
        silenceDuration = 0.15 + Math.random() * 0.1;
        notchGain = -2.5;
        highShelfGain = 1.5;
        lfoDepth = 0.01;
      } else if (strength === 'moderate') {
        baseRate = 1.025 + Math.random() * 0.01;
        silenceDuration = 0.1 + Math.random() * 0.08;
        notchGain = -1.5;
        highShelfGain = 1.0;
        lfoDepth = 0.008;
      }

      // Dynamic Sample Rate Calculation to strictly fit under Suno's 20MB limit
      const duration = decoded.duration;
      const targetSizeLimit = 19.5 * 1024 * 1024;
      const maxSamples = Math.floor((targetSizeLimit - 44) / 2); // 16-bit Mono WAV = 2 bytes per sample
      const maxPossibleRate = maxSamples / ((duration / baseRate) + silenceDuration + 0.5);

      let targetSampleRate = 44100;
      if (maxPossibleRate < 44100) {
        if (maxPossibleRate >= 32000) {
          targetSampleRate = 32000;
        } else if (maxPossibleRate >= 24000) {
          targetSampleRate = 24000;
        } else {
          targetSampleRate = 22050; // clamp to 22.05kHz minimum
        }
      }

      const totalDuration = (duration / baseRate) + silenceDuration + 0.5;

      const offlineCtx = new OfflineAudioContext(
        1, // Mono for upload efficiency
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

      // 2. Peaking notch filter to reshape vocal resonance peaks
      const notchFilter = offlineCtx.createBiquadFilter();
      notchFilter.type = 'peaking';
      notchFilter.frequency.setValueAtTime(notchFreq, 0);
      notchFilter.Q.setValueAtTime(1.5, 0);
      notchFilter.gain.setValueAtTime(notchGain, 0);

      // 3. Highshelf filter to alter high-frequency contour
      const hsFilter = offlineCtx.createBiquadFilter();
      hsFilter.type = 'highshelf';
      hsFilter.frequency.setValueAtTime(8000, 0);
      hsFilter.gain.setValueAtTime(highShelfGain, 0);

      // 4. Subtle LFO micro-modulation to de-align acoustic landmark hash matching
      const lfo = offlineCtx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(0.03 + Math.random() * 0.02, 0);

      const lfoGain = offlineCtx.createGain();
      lfoGain.gain.setValueAtTime(lfoDepth, 0);

      lfo.connect(lfoGain);
      lfoGain.connect(src.playbackRate);

      // Connect complete DSP chain: src -> hpFilter -> notchFilter -> hsFilter -> destination
      src.connect(hpFilter);
      hpFilter.connect(notchFilter);
      notchFilter.connect(hsFilter);
      hsFilter.connect(offlineCtx.destination);
      
      // Start both nodes
      lfo.start(0);
      src.start(silenceDuration);

      const processedBuffer = await offlineCtx.startRendering();
      const wavBlob = bufferToWav(processedBuffer);

      // Generate a completely generic filename to bypass metadata/title filters
      const randomId = Math.random().toString(36).substring(2, 10);
      const cleanFileName = `audio_upload_${randomId}_bypassed.wav`;
      const bypassedFile = new File([wavBlob], cleanFileName, { type: "audio/wav" });
      
      showIndicator("✅ Upload audio scrambled & ready for bypass!", "success");
      hideIndicator(3000);
      return bypassedFile;
    } catch (e) {
      console.warn("[Upload Scrambler Failure]", e);
      showIndicator(`⚠️ Scramble failed: ${e.message || 'unsupported format'}. Attempting raw upload...`, "error");
      hideIndicator(4000);

      // Return a new File with '_bypassed' appended to the name to prevent infinite loop!
      const ext = file.name.substring(file.name.lastIndexOf('.')) || '.mp3';
      const cleanName = file.name.replace(/\.[^/.]+$/, "") + "_bypassed" + ext;
      return new File([file], cleanName, { type: file.type });
    }
  }



  function isBypassActive() {
    try {
      const val = localStorage.getItem("suno_bypass_cover_upload");
      if (val !== null) return val === "true";
    } catch (e) {}
    return true;
  }

  function getScrambleStrength() {
    try {
      const val = localStorage.getItem("suno_scramble_strength");
      if (val) return val;
    } catch (e) {}
    return "extreme";
  }

  document.addEventListener("change", async (e) => {
    if (e.target && e.target.type === "file" && e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const isAudio = (file.type && file.type.startsWith("audio/")) || /\.(mp3|wav|m4a|flac|ogg|aac|webm)$/i.test(file.name);
      
      if (isAudio && !file.name.includes("_bypassed")) {
        if (!isBypassActive()) return;

        // Harvest parent path synchronously before async yielding, in case React unmounts elements
        const inputEl = e.target;
        const parentPath = [];
        let p = inputEl;
        while (p) {
          parentPath.push(p);
          p = p.parentElement;
        }

        e.stopImmediatePropagation();
        e.preventDefault();

        try {
          const scrambled = await scrambleUploadAudio(file);
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(scrambled);
          
          // Reset browser value state to allow duplicate selection detections
          inputEl.value = "";
          inputEl.files = dataTransfer.files;

          // Reset React's internal value tracker if it exists to bypass event deduplication
          const tracker = inputEl._valueTracker;
          if (tracker) {
            try {
              tracker.setValue("");
            } catch (trackErr) {
              console.log("[React Tracker Reset Note]", trackErr.message);
            }
          }

          // Re-dispatch a new change event to let React/Suno process the scrambled file
          const changeEvent = new Event("change", { bubbles: true, cancelable: true });
          inputEl.dispatchEvent(changeEvent);

          // Trigger React synthetic handlers directly on elements in the harvested path
          parentPath.forEach((el) => {
            const reactKey = Object.keys(el).find(
              (key) => key.startsWith("__reactProps") || 
                       key.startsWith("__reactEventHandlers") || 
                       key.startsWith("__reactFiber")
            );
            if (reactKey && el[reactKey]) {
              const props = el[reactKey];
              const handler = props.onChange || 
                              props.onInput || 
                              (props.memoizedProps && (props.memoizedProps.onChange || props.memoizedProps.onInput));
              
              if (typeof handler === "function") {
                try {
                  handler({
                    target: inputEl,
                    currentTarget: el,
                    nativeEvent: { target: inputEl },
                    persist: () => {},
                    preventDefault: () => {},
                    stopPropagation: () => {},
                    isDefaultPrevented: () => false,
                    isPropagationStopped: () => false
                  });
                } catch (reactErr) {
                  console.log("[React handler trigger error]", reactErr.message);
                }
              }
            }
          });
        } catch (err) {
          console.error("[Upload Scrambler Event Error]", err);
        }
      }
    }
  }, true);

  document.addEventListener("drop", async (e) => {
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      const isAudio = (file.type && file.type.startsWith("audio/")) || /\.(mp3|wav|m4a|flac|ogg|aac|webm)$/i.test(file.name);
      
      if (isAudio && !file.name.includes("_bypassed")) {
        if (!isBypassActive()) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        
        try {
          const scrambled = await scrambleUploadAudio(file);
          const newDt = new DataTransfer();
          newDt.items.add(scrambled);
          
          const dropEvent = new DragEvent("drop", {
            bubbles: true,
            cancelable: true,
            dataTransfer: newDt
          });
          
          Object.defineProperty(dropEvent, 'dataTransfer', {
            value: newDt,
            writable: false
          });
          
          e.target.dispatchEvent(dropEvent);
        } catch (err) {
          console.error("[Drop Scrambler Error]", err);
        }
      }
    }
  }, true);

  console.log("%c[Suno AI Studio Pro] Upload Bypass & Streaming Ingestion Active!", "color:#2ed573;font-weight:bold;");
})();
