/**
 * 리트냥이 보스전 : 브레인 악셀 & 하트 악셀
 * Full Boss Fight Game Engine
 */

const GAME_VERSION = '3.3.0';

// ============================================================================
// 1. SOUND & AUDIO SYNTHESIZER (WEB AUDIO API)
// ============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.bgmOscs = [];
    this.bgmGain = null;
    this.masterGain = null;
    try {
      this.isMuted = localStorage.getItem('LEET_BOSS_SOUND_MUTED') === 'true';
    } catch (e) {
      this.isMuted = false;
    }
    this.currentPhase = 1;
    this.bgmInterval = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.65, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  ensureContext() {
    if (!this.ctx) {
      this.init();
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return Boolean(this.ctx);
  }

  toggleMute() {
    this.ensureContext();
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.65, this.ctx.currentTime);
    }
    try {
      localStorage.setItem('LEET_BOSS_SOUND_MUTED', this.isMuted ? 'true' : 'false');
    } catch (e) {}
    return this.isMuted;
  }

  playPenShot() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800 + Math.random() * 200, t);
    osc.frequency.exponentialRampToValueAtTime(150, t + 0.08);
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  playParry() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(2400, t + 0.2);
    gain.gain.setValueAtTime(0.55, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  playDash() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 0.15);
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.15);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  playBossShoot() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(350 + Math.random() * 100, t);
    osc.frequency.exponentialRampToValueAtTime(120, t + 0.12);
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.12);
  }

  playLaser() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(200, t);
    osc.frequency.linearRampToValueAtTime(60, t + 0.5);
    gain.gain.setValueAtTime(0.38, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.5);
  }

  playExplosion() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.exponentialRampToValueAtTime(25, t + 0.4);
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  playTensionRiser() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(850, t + 0.45);

    gain.gain.setValueAtTime(0.01, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 0.4);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    osc.stop(t + 0.5);
  }

  playBrainAccelRoar() {
    if (!this.ctx) return;
    // Riser into massive bass shockwave
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(800, t + 0.4);
    osc.frequency.exponentialRampToValueAtTime(60, t + 1.2);

    sub.type = 'sine';
    sub.frequency.setValueAtTime(60, t);
    sub.frequency.setValueAtTime(45, t + 0.4);

    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);

    osc.connect(gain);
    sub.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    sub.start(t);
    osc.stop(t + 1.5);
    sub.stop(t + 1.5);
  }

  playFlatline(duration = 2.0) {
    if (!this.ctx) return null;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, t); // High pitched hospital flatline tone
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.setValueAtTime(0.25, t + duration - 0.1);
    gain.gain.linearRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration);
    return osc;
  }

  playShatter() {
    if (this.isMuted || !this.ensureContext()) return;
    const t = this.ctx.currentTime;

    // 0. Heavy bass impact thud
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(130, t);
    sub.frequency.exponentialRampToValueAtTime(34, t + 0.35);
    subGain.gain.setValueAtTime(0.85, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
    sub.connect(subGain);
    subGain.connect(this.masterGain);
    sub.start(t);
    sub.stop(t + 0.37);

    // 1. Sharp glass/barrier shatter noise burst
    const bufSize = Math.floor(this.ctx.sampleRate * 0.55);
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1350, t);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.9, t);
    nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(this.masterGain);
    noise.start(t);

    // 2. Cascading crystal/glass shard pings
    [3400, 2600, 1950, 3900, 1500, 2950].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      const st = t + idx * 0.04;
      osc.frequency.setValueAtTime(freq, st);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.25, st + 0.24);
      g.gain.setValueAtTime(0.42, st);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.24);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.25);
    });
  }

  playStaggerCrash() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    // Fatal stagger impact + pitch downward ramp
    const osc = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, t);
    osc.frequency.exponentialRampToValueAtTime(35, t + 0.65);

    sub.type = 'square';
    sub.frequency.setValueAtTime(110, t);
    sub.frequency.exponentialRampToValueAtTime(20, t + 0.75);

    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.75);

    osc.connect(gain);
    sub.connect(gain);
    gain.connect(this.masterGain);

    osc.start(t);
    sub.start(t);
    osc.stop(t + 0.75);
    sub.stop(t + 0.75);
  }

  playHeartBeat() {
    if (!this.ctx) return;
    // Deep heavy double thump
    const t = this.ctx.currentTime;
    const playThump = (timeOffset, freq, vol) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + timeOffset);
      osc.frequency.exponentialRampToValueAtTime(25, t + timeOffset + 0.18);
      gain.gain.setValueAtTime(vol, t + timeOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, t + timeOffset + 0.18);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t + timeOffset);
      osc.stop(t + timeOffset + 0.18);
    };

    playThump(0.0, 75, 0.7);
    playThump(0.22, 60, 0.55);
  }

  playHeartAccelRoar() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    // Explosive burning roar
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 1.8);
    gain.gain.setValueAtTime(0.6, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.8);
  }

  playTripleAccelRoar() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const sub = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(340, t);
    osc1.frequency.exponentialRampToValueAtTime(45, t + 2.2);

    osc2.type = 'square';
    osc2.frequency.setValueAtTime(180, t);
    osc2.frequency.exponentialRampToValueAtTime(30, t + 2.2);

    sub.type = 'sine';
    sub.frequency.setValueAtTime(95, t);
    sub.frequency.exponentialRampToValueAtTime(25, t + 2.2);

    gain.gain.setValueAtTime(0.75, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 2.2);

    osc1.connect(gain);
    osc2.connect(gain);
    sub.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(t);
    osc2.start(t);
    sub.start(t);
    osc1.stop(t + 2.2);
    osc2.stop(t + 2.2);
    sub.stop(t + 2.2);
  }

  playCameraLaser() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(950, t);
    osc.frequency.exponentialRampToValueAtTime(180, t + 0.32);
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.32);
  }

  // Dynamic BGM Arpeggiator
  startBGM(phase = 1) {
    this.currentPhase = phase;
    if (this.bgmInterval) clearInterval(this.bgmInterval);
    this.ensureContext();

    let step = 0;
    const tempo = phase === 1 ? 210 : (phase === 2 ? 165 : (phase === 3 ? 135 : 115));

    // Chords and arpeggios per phase
    const p1Notes = [220, 261.63, 329.63, 392.00, 329.63, 261.63, 220, 196]; // A minor analytical
    const p2Notes = [146.83, 220, 293.66, 370, 440, 370, 293.66, 220]; // D minor cybernetic
    const p3Notes = [110, 164.81, 220, 277.18, 329.63, 220, 164.81, 110]; // Fiery Dual Accel A minor / F#
    const p4Notes = [98, 146.83, 196, 261.63, 311.13, 392, 493.88, 392]; // D minor void hyper trance

    this.bgmInterval = setInterval(() => {
      if (this.isMuted || !this.ensureContext()) return;
      const t = this.ctx.currentTime;
      const notes = this.currentPhase === 1 ? p1Notes : (this.currentPhase === 2 ? p2Notes : (this.currentPhase === 3 ? p3Notes : p4Notes));
      const note = notes[step % notes.length];
      const isKick = step % 4 === 0;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = this.currentPhase === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(note, t);
      const bgmVol = this.currentPhase === 1 ? 0.16 : (this.currentPhase === 4 ? 0.22 : 0.18);
      gain.gain.setValueAtTime(bgmVol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.18);

      // Bass beat on phase 2, 3 & 4
      if (this.currentPhase >= 2 && isKick) {
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(110, t);
        kickOsc.frequency.exponentialRampToValueAtTime(25, t + 0.15);
        kickGain.gain.setValueAtTime(this.currentPhase === 4 ? 0.5 : 0.38, t);
        kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        kickOsc.connect(kickGain);
        kickGain.connect(this.masterGain);
        kickOsc.start(t);
        kickOsc.stop(t + 0.15);
      }

      step++;
    }, tempo);
  }

  stopBGM() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

// ============================================================================
// 2. GAME CONSTANTS & TEXT DATA (수능 & LEET 지문)
// ============================================================================
const EXAM_PASSAGES = [
  "헤겔의 미학", "브레턴우즈 체제", "양자역학의 불확정성",
  "점유개정과 반환청구권", "DNS 스푸핑의 원리", "기축통화와 트리핀 딜레마",
  "칸트의 판단력 비판", "개체성의 조건과 공생발생설", "부유식 해상풍력 발전",
  "LEET 언어이해 1번", "LEET 추리논증 35번", "비트겐슈타인의 논리철학논고"
];

const LOGIC_PROPOSITIONS = ["참 (T)", "거짓 (F)", "동치 (≡)", "명제 (P→Q)", "모순 (⊥)"];
const CHOICES_TEXT = ["①", "②", "③", "④", "⑤"];

// ============================================================================
// 2.5 RANKING & LEADERBOARD MANAGER (Supabase Real-time Cloud + Local Fallback)
// ============================================================================
class RankingManager {
  constructor() {
    this.storageKey = 'LEET_BOSS_RANKINGS_V1';
    this.supabaseConfigKey = 'LEET_SUPABASE_CONFIG_V1';
    this.supabaseClient = null;
    this.isOnline = false;

    // Free Tier Ultra-Saving Per-Difficulty In-Memory Cache (60s TTL)
    // Prevents redundant Supabase API hits while ensuring LEET/CHEAT records aren't buried by faster NORMAL/HARD clears
    this.cacheByDiff = {};
    this.cacheTtl = 60 * 1000; // 60 seconds TTL

    this.defaultRankings = [
      { id: 'def1', name: '리트만점고양이', timeSecs: 74.28, timeStr: '01:14.28', diff: '불수능', parries: 18, date: '2026.11.20' },
      { id: 'def2', name: '로스쿨수석냥', timeSecs: 89.54, timeStr: '01:29.54', diff: '불수능', parries: 15, date: '2026.11.22' },
      { id: 'def3', name: '각성한수험생', timeSecs: 105.10, timeStr: '01:45.10', diff: '보통', parries: 12, date: '2026.11.24' },
      { id: 'def4', name: '오답노트장인', timeSecs: 122.85, timeStr: '02:02.85', diff: '보통', parries: 10, date: '2026.11.25' },
      { id: 'def5', name: '벼락치기마스터', timeSecs: 148.40, timeStr: '02:28.40', diff: '보통', parries: 8, date: '2026.11.26' }
    ];
    this.initSupabase();
  }

  getSupabaseConfig() {
    let url = '';
    let anonKey = '';
    if (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.url) {
      url = window.SUPABASE_CONFIG.url;
      anonKey = window.SUPABASE_CONFIG.anonKey || '';
    }
    try {
      const stored = localStorage.getItem(this.supabaseConfigKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.url) url = parsed.url;
        if (parsed.anonKey) anonKey = parsed.anonKey;
      }
    } catch (e) {}
    return { url, anonKey };
  }

  saveSupabaseConfig(url, anonKey) {
    try {
      if (!url && !anonKey) {
        localStorage.removeItem(this.supabaseConfigKey);
      } else {
        localStorage.setItem(this.supabaseConfigKey, JSON.stringify({ url, anonKey }));
      }
    } catch (e) {}
    return this.initSupabase();
  }

  initSupabase() {
    const config = this.getSupabaseConfig();
    if (config.url && config.anonKey && window.supabase && typeof window.supabase.createClient === 'function') {
      try {
        this.supabaseClient = window.supabase.createClient(config.url.trim(), config.anonKey.trim());
        this.isOnline = true;
        return true;
      } catch (e) {
        console.warn('Supabase initialization error:', e);
        this.supabaseClient = null;
        this.isOnline = false;
        return false;
      }
    } else {
      this.supabaseClient = null;
      this.isOnline = false;
      return false;
    }
  }

  async testConnection(url, anonKey) {
    if (!url || !anonKey) {
      return { success: false, message: 'URL과 Anon Key를 모두 입력해주세요.' };
    }
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      return { success: false, message: 'Supabase 라이브러리를 불러오지 못했습니다. 네트워크 연결을 확인하세요.' };
    }
    try {
      const client = window.supabase.createClient(url.trim(), anonKey.trim());
      const { data, error } = await client.from('leet_rankings').select('id').limit(1);
      if (error) {
        return { success: false, message: `DB 오류: ${error.message} (supabase_setup.sql 쿼리를 실행했는지 확인하세요)` };
      }
      return { success: true };
    } catch (err) {
      return { success: false, message: `연결 실패: ${err.message || err}` };
    }
  }

  getLocalRankings() {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (!data) {
        this.saveRankings(this.defaultRankings);
        return [...this.defaultRankings];
      }
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
      return [...this.defaultRankings];
    } catch (e) {
      return [...this.defaultRankings];
    }
  }

  saveRankings(list) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(list));
    } catch (e) {
      console.warn("Could not save rankings to localStorage", e);
    }
  }

  dedupeBestByNameAndDiff(records) {
    const sorted = [...records].sort((a, b) => a.timeSecs - b.timeSecs);
    const seen = new Set();
    return sorted.filter(item => {
      const key = `${(item.name || '').trim().toLowerCase()}__${item.diff || ''}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  async getRankings(diffFilter = 'ALL', forceRefresh = false) {
    const now = Date.now();
    const diffDbMap = {
      LEET: 'LEET',
      LEET_PLUS: 'LEET?',
      CHEAT: '부정시험',
      HARD: '불수능',
      NORMAL: '보통'
    };
    const dbDiff = diffDbMap[diffFilter] || null;
    const cached = this.cacheByDiff[diffFilter];

    // 1. FREE-TIER ULTRA-SAVING: Per-difficulty in-memory cache (60s TTL)
    if (!forceRefresh && cached && (now - cached.timestamp < this.cacheTtl)) {
      return cached.data;
    }

    if (this.supabaseClient) {
      try {
        // Query directly per difficulty so slower modes (LEET / 부정시험) are never pushed out of top 30
        let query = this.supabaseClient
          .from('leet_rankings')
          .select('id, name, time_secs, time_str, difficulty, parries, created_at')
          .order('time_secs', { ascending: true })
          .limit(30);

        if (dbDiff) {
          query = query.eq('difficulty', dbDiff);
        }

        const { data, error } = await query;

        if (!error && Array.isArray(data)) {
          this.isOnline = true;
          const mapped = this.dedupeBestByNameAndDiff(data.map(item => ({
            id: item.id,
            name: item.name,
            timeSecs: parseFloat(item.time_secs),
            timeStr: item.time_str,
            diff: item.difficulty,
            parries: item.parries || 0,
            date: item.created_at ? new Date(item.created_at).toISOString().slice(0, 10).replace(/-/g, '.') : '-'
          })));
          this.cacheByDiff[diffFilter] = { data: mapped, timestamp: now };
          if (diffFilter === 'ALL') {
            this.saveRankings(mapped);
          }
          return mapped;
        } else if (error) {
          console.warn("Supabase query error:", error);
          this.isOnline = false;
        }
      } catch (e) {
        console.warn("Supabase fetch failed, fallback to local:", e);
        this.isOnline = false;
      }
    }

    const localRecords = this.dedupeBestByNameAndDiff(this.getLocalRankings());
    if (dbDiff) {
      return localRecords.filter(item => item.diff === dbDiff);
    }
    return localRecords;
  }

  async addScore(name, timeSecs, diff, parries) {
    const mins = Math.floor(timeSecs / 60);
    const secs = Math.floor(timeSecs % 60);
    const ms = Math.floor((timeSecs % 1) * 100);
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;

    const now = new Date();
    const dateStr = `${now.getFullYear()}.${(now.getMonth()+1).toString().padStart(2,'0')}.${now.getDate().toString().padStart(2,'0')}`;
    const cleanName = (name || '열혈수험생').trim().slice(0, 10);
    const diffStr = diff === 'LEET_PLUS' ? 'LEET?' : (diff === 'CHEAT' ? '부정시험' : (diff === 'LEET' ? 'LEET' : (diff === 'HARD' ? '불수능' : '보통')));
    const parryCount = parries || 0;

    const newTimeSecs = parseFloat(timeSecs.toFixed(2));

    // 1. Always save to local storage as fallback/cache (merge same name + diff to best time)
    let localList = this.getLocalRankings();
    const existingLocalIdx = localList.findIndex(
      e => (e.name || '').trim().toLowerCase() === cleanName.toLowerCase() && e.diff === diffStr
    );
    let localEntry = {
      id: 'local_' + Date.now(),
      name: cleanName,
      timeSecs: newTimeSecs,
      timeStr,
      diff: diffStr,
      parries: parryCount,
      date: dateStr
    };
    let isLocalExistingBest = false;
    let isLocalUpdatedBest = false;

    if (existingLocalIdx !== -1) {
      if (newTimeSecs < localList[existingLocalIdx].timeSecs) {
        localList[existingLocalIdx] = localEntry;
        isLocalUpdatedBest = true;
      } else {
        localEntry = localList[existingLocalIdx];
        isLocalExistingBest = true;
      }
    } else {
      localList.push(localEntry);
    }

    localList = this.dedupeBestByNameAndDiff(localList);
    // Keep up to 20 records per difficulty so slower modes (LEET / 부정시험) are never evicted
    const perDiffCounts = {};
    const trimmedLocal = localList.filter(item => {
      const k = item.diff || '보통';
      perDiffCounts[k] = (perDiffCounts[k] || 0) + 1;
      return perDiffCounts[k] <= 20;
    });
    this.saveRankings(trimmedLocal);
    const localRank = trimmedLocal.filter(e => e.diff === diffStr).findIndex(e => e.id === localEntry.id) + 1;

    // 2. If Supabase is connected, merge/upsert best record per (name, difficulty)
    if (this.supabaseClient) {
      try {
        const { data: existingRows } = await this.supabaseClient
          .from('leet_rankings')
          .select('id, name, time_secs, time_str, difficulty, parries, created_at')
          .eq('name', cleanName)
          .eq('difficulty', diffStr)
          .order('time_secs', { ascending: true })
          .limit(5);

        if (Array.isArray(existingRows) && existingRows.length > 0) {
          const bestRow = existingRows[0];
          const bestTime = parseFloat(bestRow.time_secs);

          if (newTimeSecs >= bestTime) {
            this.isOnline = true;
            const sameDiffList = await this.getRankings(diff, true);
            const globalRank = sameDiffList.findIndex(e => e.id === bestRow.id) + 1;
            return {
              rank: globalRank > 0 ? globalRank : 1,
              entry: {
                id: bestRow.id,
                name: bestRow.name,
                timeSecs: bestTime,
                timeStr: bestRow.time_str,
                diff: bestRow.difficulty,
                parries: bestRow.parries || 0,
                date: bestRow.created_at ? new Date(bestRow.created_at).toISOString().slice(0, 10).replace(/-/g, '.') : dateStr
              },
              online: true,
              isExistingBest: true
            };
          }

          // New record is faster! Try updating existing row to save DB storage
          const { data: updData, error: updErr } = await this.supabaseClient
            .from('leet_rankings')
            .update({
              time_secs: newTimeSecs,
              time_str: timeStr,
              parries: parryCount
            })
            .eq('id', bestRow.id)
            .select();

          if (!updErr && updData && updData.length > 0) {
            const updated = updData[0];
            this.isOnline = true;
            this.cacheByDiff = {};
            const sameDiffList = await this.getRankings(diff, true);
            const globalRank = sameDiffList.findIndex(e => e.id === updated.id) + 1;
            return {
              rank: globalRank > 0 ? globalRank : 1,
              entry: {
                id: updated.id,
                name: updated.name,
                timeSecs: parseFloat(updated.time_secs),
                timeStr: updated.time_str,
                diff: updated.difficulty,
                parries: updated.parries || 0,
                date: dateStr
              },
              online: true,
              isUpdatedBest: true
            };
          }
        }

        const { data, error } = await this.supabaseClient
          .from('leet_rankings')
          .insert([{
            name: cleanName,
            time_secs: newTimeSecs,
            time_str: timeStr,
            difficulty: diffStr,
            parries: parryCount
          }])
          .select();

        if (!error && data && data.length > 0) {
          const inserted = data[0];
          this.isOnline = true;
          this.cacheByDiff = {}; // Invalidate per-difficulty cache on new score registration
          const sameDiffList = await this.getRankings(diff, true);
          const globalRank = sameDiffList.findIndex(e => e.id === inserted.id) + 1;
          return {
            rank: globalRank > 0 ? globalRank : 1,
            entry: {
              id: inserted.id,
              name: inserted.name,
              timeSecs: parseFloat(inserted.time_secs),
              timeStr: inserted.time_str,
              diff: inserted.difficulty,
              parries: inserted.parries || 0,
              date: dateStr
            },
            online: true,
            isUpdatedBest: existingRows && existingRows.length > 0
          };
        }
      } catch (e) {
        console.warn("Supabase insert failed, fallback to local:", e);
        this.isOnline = false;
      }
    }

    return {
      rank: localRank,
      entry: localEntry,
      online: false,
      isExistingBest: isLocalExistingBest,
      isUpdatedBest: isLocalUpdatedBest
    };
  }

  reset() {
    this.saveRankings(this.defaultRankings);
    return [...this.defaultRankings];
  }
}

// ============================================================================
// 2.8 KEYBINDINGS & CONTROL SETTINGS MANAGER (Local Persistence per Device)
// ============================================================================
class KeybindManager {
  constructor() {
    this.storageKey = 'LEET_BOSS_KEYBINDS_V2';
    this.defaultBindings = {
      moveUp: { label: '위로 이동', icon: '⬆️', keys: ['w', 'arrowup'] },
      moveDown: { label: '아래로 이동', icon: '⬇️', keys: ['s', 'arrowdown'] },
      moveLeft: { label: '좌로 이동', icon: '⬅️', keys: ['a', 'arrowleft'] },
      moveRight: { label: '우로 이동', icon: '➡️', keys: ['d', 'arrowright'] },
      attack: { label: '샤프 공격 (발사)', icon: '✒️', keys: ['mouseleft', 'j'] },
      dash: { label: '수험표 대시', icon: '⚡', keys: ['space', 'shift'] },
      parry: { label: '오답노트 패링', icon: '📖', keys: ['mouseright', 'k'] },
      ultimate: { label: '고카페인 각성', icon: '🥫', keys: ['e', 'q'] },
      autoaim: { label: '자동 조준 토글', icon: '🎯', keys: ['t'] },
      pause: { label: '일시정지 (PAUSE)', icon: '⏸️', keys: ['escape'] }
    };
    this.bindings = this.loadBindings();
  }

  loadBindings() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        const merged = {};
        for (const [action, def] of Object.entries(this.defaultBindings)) {
          const loadedKeys = parsed[action];
          merged[action] = {
            ...def,
            keys: Array.isArray(loadedKeys) && loadedKeys.length > 0
              ? loadedKeys.map(k => this.normalizeKey(k)).filter(Boolean)
              : [...def.keys]
          };
        }
        return merged;
      }
    } catch (e) {
      console.warn('Failed to load keybindings from localStorage:', e);
    }
    const defaults = {};
    for (const [k, v] of Object.entries(this.defaultBindings)) {
      defaults[k] = { ...v, keys: [...v.keys] };
    }
    return defaults;
  }

  saveBindings() {
    try {
      const toSave = {};
      for (const [action, def] of Object.entries(this.bindings)) {
        toSave[action] = def.keys;
      }
      localStorage.setItem(this.storageKey, JSON.stringify(toSave));
    } catch (e) {
      console.warn('Failed to save keybindings to localStorage:', e);
    }
  }

  reset() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch (e) {}
    const defaults = {};
    for (const [k, v] of Object.entries(this.defaultBindings)) {
      defaults[k] = { ...v, keys: [...v.keys] };
    }
    this.bindings = defaults;
    return this.bindings;
  }

  normalizeKey(key) {
    if (!key) return '';
    const k = String(key).toLowerCase().trim();
    if (k === ' ' || k === 'space' || k === 'spacebar') return 'space';
    if (k === 'esc' || k === 'escape') return 'escape';
    if (k === 'l-click' || k === 'leftclick' || k === 'mouse0') return 'mouseleft';
    if (k === 'r-click' || k === 'rightclick' || k === 'mouse2') return 'mouseright';
    if (k === 'm-click' || k === 'middleclick' || k === 'mouse1') return 'mousemiddle';
    return k;
  }

  formatKeyName(key) {
    const k = this.normalizeKey(key);
    if (k === 'space') return 'SPACE';
    if (k === 'arrowup') return '↑ (UP)';
    if (k === 'arrowdown') return '↓ (DOWN)';
    if (k === 'arrowleft') return '← (LEFT)';
    if (k === 'arrowright') return '→ (RIGHT)';
    if (k === 'mouseleft') return 'L-CLICK';
    if (k === 'mouseright') return 'R-CLICK';
    if (k === 'mousemiddle') return 'M-CLICK';
    if (k === 'shift') return 'SHIFT';
    if (k === 'escape') return 'ESC';
    if (k === 'tab') return 'TAB';
    if (k === 'control' || k === 'ctrl') return 'CTRL';
    if (k === 'alt') return 'ALT';
    if (k === 'enter') return 'ENTER';
    if (k === 'backspace') return 'BACK';
    return k.toUpperCase();
  }

  formatActionKeys(action) {
    const b = this.bindings[action];
    if (!b || !b.keys || b.keys.length === 0) return '없음';
    return b.keys.map(k => this.formatKeyName(k)).join(' / ');
  }

  getKeys(action) {
    return (this.bindings[action] && this.bindings[action].keys) ? this.bindings[action].keys : [];
  }

  setKey(action, slotIndex, newKey) {
    if (!this.bindings[action]) return false;
    const normalized = this.normalizeKey(newKey);
    if (!normalized) return false;

    const keys = [...this.bindings[action].keys];
    keys[slotIndex] = normalized;

    // Filter duplicates within the same action
    const seen = new Set();
    const uniqueKeys = [];
    for (const k of keys) {
      if (k && !seen.has(k)) {
        seen.add(k);
        uniqueKeys.push(k);
      }
    }
    this.bindings[action].keys = uniqueKeys;
    this.saveBindings();
    return true;
  }

  matchesEvent(action, e) {
    const keys = this.getKeys(action);
    const key = e.key ? e.key.toLowerCase() : '';
    const code = e.code ? e.code.toLowerCase() : '';

    for (const k of keys) {
      if (k === 'space' && (code === 'space' || key === ' ')) return true;
      if (k === 'escape' && (code === 'escape' || key === 'escape')) return true;
      if (k === 'shift' && (code === 'shiftleft' || code === 'shiftright' || key === 'shift')) return true;
      if (k === key || k === code) return true;
    }
    return false;
  }

  matchesMouse(action, button) {
    const keys = this.getKeys(action);
    const mouseKey = button === 0 ? 'mouseleft' : button === 2 ? 'mouseright' : button === 1 ? 'mousemiddle' : null;
    return mouseKey ? keys.includes(mouseKey) : false;
  }
}

// ============================================================================
// 3. MAIN GAME CONTROLLER & CANVAS
// ============================================================================
class BossGame {
  constructor() {
    this.canvas = document.getElementById('game-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.audio = new SoundEngine();

    // Responsive Canvas
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    // Assets
    this.imgPhase1 = new Image();
    this.imgPhase1.src = 'assets/boss/boss_phase1.jpg';
    this.imgPhase2 = new Image();
    this.imgPhase2.src = 'assets/boss/boss_phase2.jpg';

    // Full Body Realistic Cutout Assets (배경이 정밀하게 잘린 고해상도 실사 전신)
    this.imgFullBodyP1 = new Image();
    this.imgFullBodyP1.src = 'assets/boss/boss_fullbody.png';
    this.imgFullBodyP2 = new Image();
    this.imgFullBodyP2.src = 'assets/boss/boss_fullbody_phase2.png';
    this.imgFullBodyP3 = new Image();
    this.imgFullBodyP3.src = 'assets/boss/boss_fullbody_phase3.png';

    // Teleport Action Motion Sprites (순간이동 딜레이 모션 4단 스프라이트)
    this.imgTp1Charge = new Image();
    this.imgTp1Charge.src = 'assets/teleport/boss_tp_1_charge.png';
    this.imgTp2Dissolve = new Image();
    this.imgTp2Dissolve.src = 'assets/teleport/boss_tp_2_dissolve.png';
    this.imgTp3Portal = new Image();
    this.imgTp3Portal.src = 'assets/teleport/boss_tp_3_portal.png';
    this.imgTp4Land = new Image();
    this.imgTp4Land.src = 'assets/teleport/boss_tp_4_land.png';

    // Brain Accel 4-Stage Motion Sprites (브레인 악셀 컷씬 전 4단 모션)
    this.imgBrain1 = new Image();
    this.imgBrain1.src = 'assets/awakening/boss_brain_1.png';
    this.imgBrain2 = new Image();
    this.imgBrain2.src = 'assets/awakening/boss_brain_2.png';
    this.imgBrain3 = new Image();
    this.imgBrain3.src = 'assets/awakening/boss_brain_3.png';
    this.imgBrain4 = new Image();
    this.imgBrain4.src = 'assets/awakening/boss_brain_4.png';

    // Heart Accel 4-Stage Motion Sprites (하트 악셀 컷씬 전 4단 모션)
    this.imgHeart1 = new Image();
    this.imgHeart1.src = 'assets/awakening/boss_heart_1.png';
    this.imgHeart2 = new Image();
    this.imgHeart2.src = 'assets/awakening/boss_heart_2.png';
    this.imgHeart3 = new Image();
    this.imgHeart3.src = 'assets/awakening/boss_heart_3.png';
    this.imgHeart4 = new Image();
    this.imgHeart4.src = 'assets/awakening/boss_heart_4.png';

    // Triple Accel 4-Stage Motion Sprites (트리플 악셀 컷씬 전 4단 모션)
    this.imgTriple1 = new Image();
    this.imgTriple1.src = 'assets/awakening/boss_triple_1.png';
    this.imgTriple2 = new Image();
    this.imgTriple2.src = 'assets/awakening/boss_triple_2.png';
    this.imgTriple3 = new Image();
    this.imgTriple3.src = 'assets/awakening/boss_triple_3.png';
    this.imgTriple4 = new Image();
    this.imgTriple4.src = 'assets/awakening/boss_triple_4.png';

    // Golden Brain Full Accel 4-Stage Motion Sprites (브레인 풀악셀 컷씬 전 황금빛 4단 모션)
    this.imgGolden1 = new Image();
    this.imgGolden1.src = 'assets/awakening/boss_golden_1.png';
    this.imgGolden2 = new Image();
    this.imgGolden2.src = 'assets/awakening/boss_golden_2.png';
    this.imgGolden3 = new Image();
    this.imgGolden3.src = 'assets/awakening/boss_golden_3.png';
    this.imgGolden4 = new Image();
    this.imgGolden4.src = 'assets/awakening/boss_golden_4.png';

    // Phase 6: Perfect Reading & Punch Shatter Sprites
    this.imgPerfect = [];
    for (let i = 1; i <= 4; i++) {
      const img = new Image();
      img.src = `assets/perfect_reading/boss_perfect_${i}.png`;
      this.imgPerfect.push(img);
    }
    this.imgPunch = [];
    for (let i = 1; i <= 10; i++) {
      const img = new Image();
      img.src = `assets/perfect_reading/boss_punch_${i}.png`;
      this.imgPunch.push(img);
    }
    this.imgKick = [];
    for (let i = 1; i <= 5; i++) {
      const img = new Image();
      img.src = `assets/perfect_reading/boss_kick_${i}.png`;
      this.imgKick.push(img);
    }
    this.perfectFocus = {
      active: false,
      timer: 0,
      cooldown: 540,
      kicking: false,
      kickFrame: 0,
      kickTimer: 0
    };
    this.perfectLightnings = [];
    this.perfectShards = [];
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.perfectShards = [];
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.ultimateDisabled = false;
    this.perfectPunchActive = false;
    this.perfectLightnings = [];
    this.perfectShards = [];
    this.perfectFinalMode = false;
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.perfectPunchFrame = 0;
    // Admin/Creator Mode (disabled for production):
    // this.devGodMode = false;
    // this.usedDevModeInRun = false;

    // Game States: 'MENU', 'PLAYING', 'PAUSED', 'CUTSCENE', 'GAMEOVER', 'VICTORY'
    this.state = 'MENU';
    this.phase = 1; // 1: 통상, 2: 브레인 악셀 (50% HP), 3: 하트 악셀 (부활)
    // 보스마다 난이도를 별도로 보관한다. 현재 공개된 리트냥이는 NORMAL만 열려 있다.
    this.selectedBossId = 'leet-cat';
    this.bossDifficulties = { 'leet-cat': 'NORMAL', 'coming-soon': 'NORMAL' };
    this.difficulty = this.bossDifficulties[this.selectedBossId];
    this.battleStartTime = 0;
    this.battlePlayFrames = 0; // Fair game ticks counter (60 ticks = 1 sec, immune to frame drops)
    this.stats = { parries: 0 };
    this.screenShake = 0;
    this.time = 0;

    // Leaderboard & Clear Time Management
    this.rankingManager = new RankingManager();
    this.keybindManager = new KeybindManager();
    this.activeRebind = null; // { action: string, slotIndex: number }
    this.lastVictoryTimeSecs = 0;
    this.isVictoryRegistered = false;
    this.leaderboardFilter = 'ALL'; // 'ALL', 'NORMAL', 'HARD'

    // Surveillance Cameras (2페이즈부터 소환되는 초소형 감시 카메라)
    this.surveillanceCameras = [];

    // 부정 시험 (CHEAT) mode gimmick state
    this.cheatExam = {
      riskLevel: 0,
      proctorActive: false,
      proctorX: 0,
      proctorDir: 1,
      proctorSpawnTimer: 0,
      proctorDetectTimer: 0,
      proctorAlertTimer: 0,
      noiseWaves: [],
      noiseCooldown: 0,
      invertZones: [],
      invertZoneCooldown: 0,
      inInvertZone: false,
      cheatZone: null,
      cheatZoneCooldown: 0,
      flipActive: false,
      flipTimer: 0,
      flipWarningTimer: 0,
      flipCooldown: 0,
      alertMode: false,
      alertTimer: 0,
      slowActive: false,
      slowTimer: 0,
      damageBuffTimer: 0,
      omrScan: null,
      omrScanCooldown: 600,
      elimWall: null,
      elimWallCooldown: 960,
      rushState: 'IDLE',
      rushTimer: 0,
      rushShots: 0,
      rushCooldown: 780,
      boomerangCooldown: 480,
      proctorCrossCooldown: 0,
      donutZone: null,
      donutCooldown: 1140,
      notes: [],
      notesTimer: 0,
      notesCooldown: 1020,
      chargeActive: false,
      chargeTimer: 0,
      chargeHits: 0,
      chargeTarget: 12,
      chargeCooldown: 1260,
      bossGroggyTimer: 0,
    };

    // Dynamic Camera Zoom & Focus System (보스 줌인 및 드라마틱 컷신 전환)
    this.cameraZoom = 1.0;
    this.targetCameraZoom = 1.0;
    this.cameraFocusX = this.width / 2;
    this.cameraFocusY = this.height / 2;
    this.targetCameraFocusX = this.width / 2;
    this.targetCameraFocusY = this.height / 2;

    // Auto-Aim & Smart Lock-on (PC & Mobile Unified)
    this.autoAim = true;

    // Mobile & Tablet Touch Detection & Virtual Controls
    this.isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.matchMedia('(pointer: coarse)').matches);
    this.joystick = { active: false, touchId: null, startX: 0, startY: 0, dx: 0, dy: 0, maxR: 55 };

    // Keys and Mouse
    this.keys = {};
    this.mouse = { x: this.width / 2, y: this.height / 2, isDown: false };

    // Player Object
    this.player = {
      x: this.width / 2,
      y: this.height * 0.78,
      radius: 20,
      speed: 5.5,
      hp: 100,
      maxHp: 100,
      stamina: 100,
      maxStamina: 100,
      isDashing: false,
      dashTimer: 0,
      dashCooldown: 0,
      dashDir: { x: 0, y: 0 },
      lastMoveDir: { x: 0, y: -1 },
      isInvulnerable: false,
      invulnTimer: 0,
      isParrying: false,
      parryTimer: 0,
      parryCooldown: 0,
      ultimateActive: false,
      ultimateTimer: 0,
      ultimateCooldown: 0,
      ultimateGauge: 0, // Rebalanced 0~100 gauge (각성 게이지)
      shootCooldown: 0,
      facingAngle: 0
    };

    // Boss Object (Full Body with Smooth Multi-Joint Physics)
    this.boss = {
      x: this.width / 2,
      y: this.height * 0.28,
      targetX: this.width / 2,
      targetY: this.height * 0.28,
      vx: 0,
      vy: 0,
      ax: 0,
      ay: 0,
      tilt: 0,
      hoverHeight: 0,
      radius: 55, // Hitbox radius around upper body
      hp: 1000,
      maxHp: 1000,
      phase: 1, // 1, 2, 3
      isCutsceneLocked: false,
      moveTimer: 0,
      attackTimer: 0,
      specialTimer: 0,
      auraAngle: 0,
      teleportTimer: 0,
      isTeleporting: false,
      teleportState: 'IDLE', // 'IDLE', 'CHARGE', 'DISSOLVE', 'VANISHED', 'PORTAL', 'LAND'
      teleportDest: null,
      teleportOnLand: null,
      teleportAlpha: 1.0,
      pulseRingTimer: 0,
      anticipation: 0,
      clothTails: [
        { x: this.width / 2, y: this.height * 0.28 + 40 },
        { x: this.width / 2, y: this.height * 0.28 + 56 },
        { x: this.width / 2, y: this.height * 0.28 + 72 },
        { x: this.width / 2, y: this.height * 0.28 + 88 },
        { x: this.width / 2, y: this.height * 0.28 + 104 }
      ],
      eyeTrail: []
    };

    // Projectiles & Entities
    this.playerBullets = [];
    this.bossBullets = [];
    this.particles = [];
    this.textPopups = [];
    this.afterimages = [];
    this.shockwaves = [];

    // Cutscene Animation Reference
    this.cutsceneActive = false;
    this.cutscenePrePhase = null; // 'BRAIN' | 'HEART' | null
    this.cutscenePreStage = 1;     // 1, 2, 3, 4

    this.bindEvents();
    this.initTouchControls();
    this.initUI();
  }

  /* Admin/Creator Mode (disabled for production):
  toggleDevGodMode() {
    this.devGodMode = !this.devGodMode;
    if (this.devGodMode && this.state === 'PLAYING') {
      this.usedDevModeInRun = true;
    }
    this.addPopupText(
      this.width / 2,
      this.height * 0.38,
      this.devGodMode
        ? '🛠️ 제작자 무적 모드 ON (보스 HP% 3연타 또는 Ctrl+Shift+K: 페이즈 스킵)'
        : '🛠️ 제작자 무적 모드 OFF',
      this.devGodMode ? '#00e676' : '#ff5252',
      19
    );
  }

  devSkipPhase() {
    if (!this.devGodMode || this.state !== 'PLAYING' || this.boss.isCutsceneLocked) return;
    const b = this.boss;
    const halfHp = Math.floor(b.maxHp * 0.5);
    if ((this.phase === 1 || this.phase === 3 || this.phase === 4) && b.hp > halfHp) {
      b.hp = Math.max(1, halfHp - 1);
    } else {
      b.hp = 1;
    }
    this.addPopupText(b.x, b.y - 50, '⚡ [DEV] 페이즈 스킵!', '#00e676', 20);
  }
  */

  updateCanvasSize() {
    const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    this.width = Math.round(vw || window.innerWidth);
    this.height = Math.round(vh || window.innerHeight);
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    if (this.targetCameraZoom === 1.0) {
      this.cameraFocusX = this.width / 2;
      this.cameraFocusY = this.height / 2;
      this.targetCameraFocusX = this.width / 2;
      this.targetCameraFocusY = this.height / 2;
    }
  }

  isFullscreenActive() {
    return !!(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.mozFullScreenElement ||
      document.msFullscreenElement
    );
  }

  updateFullscreenUI() {
    const active = this.isFullscreenActive();
    document.querySelectorAll('.fullscreen-btn-text').forEach(el => {
      el.innerText = active ? '전체화면 종료' : '전체화면';
    });
    const pauseFsBtn = document.getElementById('pause-fullscreen-btn');
    if (pauseFsBtn) {
      pauseFsBtn.innerText = active ? '⛶ 전체화면 종료' : '⛶ 전체화면';
    }
  }

  async toggleFullscreen() {
    // Already in standalone PWA mode (iOS/Android Home Screen)
    if (window.navigator.standalone || window.matchMedia('(display-mode: standalone)').matches) {
      this.addPopupText(this.width / 2, this.height * 0.4, '이미 전체화면 앱 모드로 실행 중입니다!', '#00e5ff', 20);
      return;
    }

    if (this.isFullscreenActive()) {
      const exitFn = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
      if (exitFn) {
        try {
          await exitFn.call(document);
        } catch (err) {}
      }
      this.updateFullscreenUI();
      setTimeout(() => this.updateCanvasSize(), 80);
      return;
    }

    const targets = [document.documentElement, document.getElementById('game-container'), this.canvas].filter(Boolean);
    let entered = false;

    for (const target of targets) {
      const reqFn = target.requestFullscreen || target.webkitRequestFullscreen || target.webkitRequestFullScreen || target.mozRequestFullScreen || target.msRequestFullscreen;
      if (!reqFn) continue;
      try {
        const res = reqFn.call(target, { navigationUI: 'hide' });
        if (res && typeof res.then === 'function') {
          await res;
        }
        entered = true;
        break;
      } catch (err) {
        // Retry without options object for older mobile browsers/iPadOS
        try {
          const res2 = reqFn.call(target);
          if (res2 && typeof res2.then === 'function') {
            await res2;
          }
          entered = true;
          break;
        } catch (err2) {}
      }
    }

    if (entered || this.isFullscreenActive()) {
      this.updateFullscreenUI();
      setTimeout(() => this.updateCanvasSize(), 100);
    } else {
      // iOS Safari / restricted mobile WebView fallback
      window.scrollTo(0, 1);
      this.updateCanvasSize();
      this.addPopupText(
        this.width / 2,
        this.height * 0.38,
        "📱 iOS/모바일 브라우저는 '공유 → 홈 화면에 추가'로 전체화면 플레이가 가능합니다!",
        '#ffd700',
        18
      );
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.updateCanvasSize());
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.updateCanvasSize(), 150);
    });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => this.updateCanvasSize());
    }
    const onFsChange = () => {
      this.updateFullscreenUI();
      setTimeout(() => this.updateCanvasSize(), 80);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    window.addEventListener('keydown', (e) => {
      // Rebinding interceptor
      if (this.activeRebind) {
        e.preventDefault();
        e.stopPropagation();
        this.handleRebindKey(e);
        return;
      }

      this.keys[e.key.toLowerCase()] = true;
      if (e.code === 'Space') this.keys['space'] = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.keys['shift'] = true;
      if (e.code && e.code.toLowerCase().startsWith('arrow')) this.keys[e.code.toLowerCase()] = true;

      if (this.keybindManager.matchesEvent('dash', e)) {
        this.performDash();
      }
      if (this.keybindManager.matchesEvent('parry', e)) {
        this.performParry();
      }
      if (this.keybindManager.matchesEvent('ultimate', e)) {
        this.performUltimate();
      }
      if (this.keybindManager.matchesEvent('autoaim', e)) {
        this.toggleAutoAim();
      }
      if (this.keybindManager.matchesEvent('pause', e)) {
        this.togglePause();
      }
      // Secret Creator Mode (disabled for production):
      // if (e.ctrlKey && e.shiftKey && e.code === 'KeyG') {
      //   e.preventDefault();
      //   this.toggleDevGodMode();
      // }
      // if (e.ctrlKey && e.shiftKey && e.code === 'KeyK') {
      //   e.preventDefault();
      //   this.devSkipPhase();
      // }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
      if (e.code === 'Space') this.keys['space'] = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') this.keys['shift'] = false;
      if (e.code && e.code.toLowerCase().startsWith('arrow')) this.keys[e.code.toLowerCase()] = false;
    });

    window.addEventListener('blur', () => {
      this.keys = {};
    });

    this.canvas.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) { // Left click
        this.mouse.isDown = true;
        if (this.keybindManager.matchesMouse('parry', 0)) {
          this.performParry();
        }
      } else if (e.button === 2) { // Right click
        if (this.keybindManager.matchesMouse('parry', 2)) {
          this.performParry();
        } else if (this.keybindManager.matchesMouse('dash', 2)) {
          this.performDash();
        }
      }
    });

    this.canvas.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouse.isDown = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Window mouse events for key rebinding
    window.addEventListener('contextmenu', (e) => {
      if (this.activeRebind) {
        e.preventDefault();
        this.keybindManager.setKey(this.activeRebind.action, this.activeRebind.slotIndex, 'mouseright');
        this.activeRebind = null;
        this.renderKeybindsModal();
        this.updateHUDKeybindBadges();
      }
    });

    window.addEventListener('mousedown', (e) => {
      if (this.activeRebind && e.button === 1) { // Middle click
        e.preventDefault();
        this.keybindManager.setKey(this.activeRebind.action, this.activeRebind.slotIndex, 'mousemiddle');
        this.activeRebind = null;
        this.renderKeybindsModal();
        this.updateHUDKeybindBadges();
      }
    });

    // --- MAIN MENU NAVIGATION BUTTONS ---
    const startBtn = document.getElementById('menu-btn-start');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        this.startGame();
      });
    }

    // Difficulty Toggle Button (NORMAL -> HARD -> LEET -> CHEAT -> NORMAL, hold LEET 0.9s -> LEET_PLUS)
    const diffBtn = document.getElementById('menu-btn-diff');
    if (diffBtn) {
      let diffHoldTimer = null;
      let diffLongPressTriggered = false;

      const cancelDiffHold = () => {
        if (diffHoldTimer) {
          clearTimeout(diffHoldTimer);
          diffHoldTimer = null;
        }
      };

      const startDiffHold = () => {
        cancelDiffHold();
        diffLongPressTriggered = false;
        if (this.difficulty === 'LEET') {
          diffHoldTimer = setTimeout(() => {
            diffHoldTimer = null;
            diffLongPressTriggered = true;
            this.difficulty = 'LEET_PLUS';
            this.bossDifficulties[this.selectedBossId] = this.difficulty;
            document.getElementById('diff-text').innerText = '난이도: LEET 시험? (HIDDEN)';
            document.getElementById('diff-text').style.color = '#ff4081';
            this.audio.init();
            this.audio.playTensionRiser();
            this.triggerFlash(0.45);
            this.addPopupText(this.width / 2, this.height * 0.4, "👁️‍🗨️ 히든 난이도 해금: LEET 시험? (초월 강화판!)", "#ff4081", 23);
          }, 900);
        }
      };

      diffBtn.addEventListener('pointerdown', startDiffHold);
      diffBtn.addEventListener('pointerup', cancelDiffHold);
      diffBtn.addEventListener('pointerleave', cancelDiffHold);
      diffBtn.addEventListener('pointercancel', cancelDiffHold);
      diffBtn.addEventListener('contextmenu', (e) => e.preventDefault());

      diffBtn.addEventListener('click', () => {
        if (diffLongPressTriggered) {
          diffLongPressTriggered = false;
          return;
        }
        if (this.difficulty === 'NORMAL') {
          this.difficulty = 'HARD';
          this.bossDifficulties[this.selectedBossId] = this.difficulty;
          document.getElementById('diff-text').innerText = '난이도: 불수능 (HARD)';
          document.getElementById('diff-text').style.color = '#ff3d00';
          this.addPopupText(this.width / 2, this.height * 0.4, "🔥 불수능 모드 활성화! 보스 HP & 난이도 증가!", "#ff3d00", 22);
        } else if (this.difficulty === 'HARD') {
          this.difficulty = 'LEET';
          this.bossDifficulties[this.selectedBossId] = this.difficulty;
          document.getElementById('diff-text').innerText = '난이도: LEET 시험 (LEET)';
          document.getElementById('diff-text').style.color = '#ffd700';
          this.addPopupText(this.width / 2, this.height * 0.4, "⚡👑 LEET 시험 모드 활성화! 보스 HP +50% & 5페이즈 브레인 풀악셀!", "#ffd700", 22);
        } else if (this.difficulty === 'LEET' || this.difficulty === 'LEET_PLUS') {
          this.difficulty = 'CHEAT';
          this.bossDifficulties[this.selectedBossId] = this.difficulty;
          document.getElementById('diff-text').innerText = '난이도: 부정 시험 (CHEAT)';
          document.getElementById('diff-text').style.color = '#ff1744';
          this.addPopupText(this.width / 2, this.height * 0.4, "🚨 부정 시험 모드! 감독관의 눈을 피하라!", "#ff1744", 22);
        } else {
          this.difficulty = 'NORMAL';
          this.bossDifficulties[this.selectedBossId] = this.difficulty;
          document.getElementById('diff-text').innerText = '난이도: 보통 (NORMAL)';
          document.getElementById('diff-text').style.color = '#cfd8dc';
          this.addPopupText(this.width / 2, this.height * 0.4, "평가원 표준 난이도 (보통)", "#00e5ff", 20);
        }
      });
    }

    // Sound Toggle Button
    const soundBtn = document.getElementById('menu-btn-sound');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        const isMuted = this.audio.toggleMute();
        const icon = document.getElementById('sound-icon');
        const text = document.getElementById('sound-text');
        if (icon) icon.innerText = isMuted ? '🔇' : '🔊';
        if (text) text.innerText = isMuted ? '사운드: OFF' : '사운드: ON';
        if (!isMuted) {
          this.audio.playPenShot();
        }
      });
    }

    // Auto-Aim Button on PC HUD
    const autoAimBtn = document.getElementById('btn-toggle-autoaim');
    if (autoAimBtn) {
      autoAimBtn.addEventListener('click', () => {
        this.toggleAutoAim();
      });
    }

    // Auto-Aim Button on Main Menu
    const menuAutoAimBtn = document.getElementById('menu-btn-autoaim');
    if (menuAutoAimBtn) {
      menuAutoAimBtn.addEventListener('click', () => {
        this.toggleAutoAim();
      });
    }

    // In-game Pause Button on HUD
    const inGamePauseBtn = document.getElementById('btn-in-game-pause');
    if (inGamePauseBtn) {
      inGamePauseBtn.addEventListener('click', () => {
        this.togglePause();
      });
    }

    const resumeBtn = document.getElementById('pause-resume-btn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        this.state = 'PLAYING';
        document.getElementById('pause-modal').style.display = 'none';
      });
    }

    // Keybinds Button on Main Menu
    const menuKeybindsBtn = document.getElementById('menu-btn-keybinds');
    if (menuKeybindsBtn) {
      menuKeybindsBtn.addEventListener('click', () => {
        this.openKeybindsModal();
      });
    }

    // Keybinds Button in Pause Modal
    const pauseKeybindsBtn = document.getElementById('pause-keybinds-btn');
    if (pauseKeybindsBtn) {
      pauseKeybindsBtn.addEventListener('click', () => {
        this.openKeybindsModal();
      });
    }

    // Close Keybinds Modal
    const closeKeybindsBtn = document.getElementById('btn-close-keybinds');
    if (closeKeybindsBtn) {
      closeKeybindsBtn.addEventListener('click', () => {
        this.closeKeybindsModal();
      });
    }

    // Joystick Scale Slider in Keybinds Modal
    // Joystick & Action Buttons Scale Sliders + Layout Edit in Keybinds Modal
    const joySlider = document.getElementById('joystick-scale-slider');
    if (joySlider) {
      joySlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10) || 100;
        const layout = this.getMobileLayout();
        layout.joystickScale = val;
        this.saveMobileLayout(layout);
        this.applyMobileLayout();
      });
    }

    const actionSlider = document.getElementById('action-btns-scale-slider');
    if (actionSlider) {
      actionSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10) || 100;
        const layout = this.getMobileLayout();
        layout.actionScale = val;
        this.saveMobileLayout(layout);
        this.applyMobileLayout();
      });
    }

    const editLayoutBtn = document.getElementById('btn-edit-mobile-layout');
    if (editLayoutBtn) {
      editLayoutBtn.addEventListener('click', () => {
        this.enterMobileLayoutEditMode();
      });
    }

    const doneLayoutBtn = document.getElementById('btn-done-mobile-layout');
    if (doneLayoutBtn) {
      doneLayoutBtn.addEventListener('click', () => {
        this.exitMobileLayoutEditMode();
      });
    }

    const resetLayoutBtn = document.getElementById('btn-reset-mobile-layout');
    if (resetLayoutBtn) {
      resetLayoutBtn.addEventListener('click', () => {
        const layout = this.getMobileLayout();
        layout.joystickPos = null;
        layout.actionPos = null;
        this.saveMobileLayout(layout);
        this.applyMobileLayout();
      });
    }

    // Reset Keybinds Defaults
    const resetKeybindsBtn = document.getElementById('btn-reset-keybinds');
    if (resetKeybindsBtn) {
      resetKeybindsBtn.addEventListener('click', () => {
        if (confirm('모든 조작키와 모바일 UI 배치를 기본값으로 초기화하시겠습니까?')) {
          this.keybindManager.reset();
          localStorage.removeItem('LEET_BOSS_JOYSTICK_SCALE');
          localStorage.removeItem('LEET_BOSS_MOBILE_LAYOUT_V1');
          this.applyMobileLayout();
          this.activeRebind = null;
          this.renderKeybindsModal();
          this.updateHUDKeybindBadges();
        }
      });
    }

    // Fullscreen Buttons (HUD, Main Menu, Pause Modal)
    ['btn-toggle-fullscreen', 'menu-btn-fullscreen', 'pause-fullscreen-btn'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          this.toggleFullscreen();
        });
      }
    });

    /* Secret Creator Mode Tap Trigger for Phase Skip (disabled for production)
    const bossHpVal = document.getElementById('boss-hp-val');
    if (bossHpVal) {
      let bossHpTaps = 0;
      let bossHpTapTimer = null;
      bossHpVal.addEventListener('click', () => {
        if (!this.devGodMode) return;
        bossHpTaps++;
        clearTimeout(bossHpTapTimer);
        bossHpTapTimer = setTimeout(() => { bossHpTaps = 0; }, 1400);
        if (bossHpTaps >= 3) {
          bossHpTaps = 0;
          this.devSkipPhase();
        }
      });
    }
    */

    // Leaderboard (명예의 전당 랭킹) Button on Main Menu
    const rankingBtn = document.getElementById('menu-btn-ranking');
    if (rankingBtn) {
      rankingBtn.addEventListener('click', () => {
        this.openLeaderboard();
      });
    }

    // Leaderboard Close Button
    const lbCloseBtn = document.getElementById('leaderboard-close-btn');
    if (lbCloseBtn) {
      lbCloseBtn.addEventListener('click', () => {
        document.getElementById('leaderboard-modal').style.display = 'none';
      });
    }

    // Leaderboard Reset Button
    const resetRankingsBtn = document.getElementById('btn-reset-rankings');
    if (resetRankingsBtn) {
      resetRankingsBtn.addEventListener('click', async () => {
        if (confirm('명예의 전당 로컬 기록을 초기화하시겠습니까? (기본 랭킹으로 복구됩니다)')) {
          this.rankingManager.reset();
          await this.renderLeaderboard();
        }
      });
    }

    // Leaderboard Difficulty Filter Tabs
    document.querySelectorAll('.lb-tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const diff = e.currentTarget.dataset.diff;
        this.renderLeaderboard(null, diff);
      });
    });

    // Supabase Settings Modal Handlers
    const sbSettingsBtn = document.getElementById('btn-supabase-settings');
    if (sbSettingsBtn) {
      sbSettingsBtn.addEventListener('click', () => {
        const modal = document.getElementById('supabase-modal');
        const urlInput = document.getElementById('supabase-url-input');
        const keyInput = document.getElementById('supabase-key-input');
        const msg = document.getElementById('supabase-test-msg');
        if (modal && urlInput && keyInput) {
          const conf = this.rankingManager.getSupabaseConfig();
          urlInput.value = conf.url || '';
          keyInput.value = conf.anonKey || '';
          if (msg) msg.innerText = '';
          modal.style.display = 'flex';
        }
      });
    }

    const sbCloseBtn = document.getElementById('btn-close-supabase');
    if (sbCloseBtn) {
      sbCloseBtn.addEventListener('click', () => {
        const modal = document.getElementById('supabase-modal');
        if (modal) modal.style.display = 'none';
      });
    }

    const sbSaveBtn = document.getElementById('btn-save-supabase');
    if (sbSaveBtn) {
      sbSaveBtn.addEventListener('click', async () => {
        const urlInput = document.getElementById('supabase-url-input');
        const keyInput = document.getElementById('supabase-key-input');
        const msg = document.getElementById('supabase-test-msg');
        const url = urlInput ? urlInput.value.trim() : '';
        const key = keyInput ? keyInput.value.trim() : '';

        if (!url && !key) {
          this.rankingManager.saveSupabaseConfig('', '');
          if (msg) {
            msg.style.color = '#94a3b8';
            msg.innerText = '설정이 해제되었습니다. 로컬 랭킹 모드로 동작합니다.';
          }
          this.updateSupabaseBadge();
          await this.renderLeaderboard();
          setTimeout(() => {
            const modal = document.getElementById('supabase-modal');
            if (modal) modal.style.display = 'none';
          }, 800);
          return;
        }

        if (msg) {
          msg.style.color = '#00f0ff';
          msg.innerText = '🔄 Supabase 서버 연결 테스트 중...';
        }
        sbSaveBtn.disabled = true;

        const test = await this.rankingManager.testConnection(url, key);
        sbSaveBtn.disabled = false;

        if (test.success) {
          this.rankingManager.saveSupabaseConfig(url, key);
          if (msg) {
            msg.style.color = '#3ecf8e';
            msg.innerText = '✅ 연결 성공! 글로벌 랭킹이 활성화되었습니다.';
          }
          this.updateSupabaseBadge();
          await this.renderLeaderboard();
          setTimeout(() => {
            const modal = document.getElementById('supabase-modal');
            if (modal) modal.style.display = 'none';
          }, 1000);
        } else {
          if (msg) {
            msg.style.color = '#ff5252';
            msg.innerText = test.message;
          }
        }
      });
    }

    // Open Leaderboard from Victory Screen
    const lbFromVictory = document.getElementById('btn-view-leaderboard-from-victory');
    if (lbFromVictory) {
      lbFromVictory.addEventListener('click', () => {
        this.openLeaderboard();
      });
    }

    // Submit Ranking Score from Victory Screen
    const submitRankBtn = document.getElementById('btn-submit-ranking');
    if (submitRankBtn) {
      submitRankBtn.addEventListener('click', () => {
        this.submitRankingScore();
      });
    }

    // Return to Main Menu Buttons (Defeat / Victory / Pause)
    document.querySelectorAll('.menu-return-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.returnToMainMenu();
      });
    });

    // Retry Buttons
    document.querySelectorAll('.restart-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('defeat-modal').style.display = 'none';
        document.getElementById('victory-modal').style.display = 'none';
        document.getElementById('pause-modal').style.display = 'none';
        this.startGame();
      });
    });
  }

  toggleAutoAim() {
    this.autoAim = !this.autoAim;
    this.updateAutoAimUI();
    const statusStr = this.autoAim ? "ON (활성화)" : "OFF (비활성화)";
    this.addPopupText(this.player.x, this.player.y - 50, `🎯 자동 조준: ${statusStr}`, this.autoAim ? '#00f0ff' : '#ff9800', 20);
    this.audio.playPenShot();
  }

  updateAutoAimUI() {
    const pcBtn = document.getElementById('btn-toggle-autoaim');
    const autoAimText = document.getElementById('autoaim-text');
    const touchBtn = document.getElementById('touch-btn-autoaim');
    const menuBtnText = document.getElementById('menu-autoaim-text');

    if (autoAimText) autoAimText.innerText = `자동 조준: ${this.autoAim ? 'ON' : 'OFF'}`;
    if (pcBtn) {
      if (this.autoAim) pcBtn.classList.add('active');
      else pcBtn.classList.remove('active');
    }
    if (touchBtn) {
      if (this.autoAim) touchBtn.classList.add('active');
      else touchBtn.classList.remove('active');
      const label = touchBtn.querySelector('.t-label');
      if (label) label.innerText = `조준 ${this.autoAim ? 'ON' : 'OFF'}`;
    }
    if (menuBtnText) menuBtnText.innerText = `자동 조준: ${this.autoAim ? 'ON' : 'OFF'}`;
  }

  initTouchControls() {
    const mobileControls = document.getElementById('mobile-controls');
    if (!mobileControls) return;

    if (this.isTouchDevice) {
      mobileControls.style.display = 'block';
    }

    // 1. Virtual Joystick (Left Hand)
    const joystickZone = document.getElementById('joystick-zone');
    const joystickBase = document.getElementById('joystick-base');
    const joystickKnob = document.getElementById('joystick-knob');

    if (joystickZone && joystickBase && joystickKnob) {
      const handleTouchStart = (e) => {
        if (this.isEditingMobileLayout) return;
        e.preventDefault();
        if (this.audio && this.audio.ctx && this.audio.ctx.state === 'suspended') {
          this.audio.ctx.resume();
        }

        if (this.joystick.active) return;
        const touch = e.changedTouches[0];
        const rect = joystickZone.getBoundingClientRect();

        this.joystick.active = true;
        this.joystick.touchId = touch.identifier;
        this.joystick.startX = touch.clientX - rect.left;
        this.joystick.startY = touch.clientY - rect.top;

        joystickBase.style.left = `${this.joystick.startX}px`;
        joystickBase.style.top = `${this.joystick.startY}px`;
        joystickBase.style.display = 'block';
        joystickKnob.style.transform = 'translate(-50%, -50%)';

        this.joystick.dx = 0;
        this.joystick.dy = 0;
      };

      const handleTouchMove = (e) => {
        if (this.isEditingMobileLayout) return;
        e.preventDefault();
        if (!this.joystick.active) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          const touch = e.changedTouches[i];
          if (touch.identifier === this.joystick.touchId) {
            const rect = joystickZone.getBoundingClientRect();
            const currX = touch.clientX - rect.left;
            const currY = touch.clientY - rect.top;
            const deltaX = currX - this.joystick.startX;
            const deltaY = currY - this.joystick.startY;
            const dist = Math.hypot(deltaX, deltaY);
            const maxR = this.joystick.maxR;
            const angle = Math.atan2(deltaY, deltaX);
            const clampedDist = Math.min(dist, maxR);

            const knobX = Math.cos(angle) * clampedDist;
            const knobY = Math.sin(angle) * clampedDist;
            joystickKnob.style.transform = `translate(calc(-50% + ${knobX}px), calc(-50% + ${knobY}px))`;

            this.joystick.dx = knobX / maxR;
            this.joystick.dy = knobY / maxR;
            break;
          }
        }
      };

      const handleTouchEnd = (e) => {
        if (this.isEditingMobileLayout) return;
        e.preventDefault();
        if (!this.joystick.active) return;
        for (let i = 0; i < e.changedTouches.length; i++) {
          const touch = e.changedTouches[i];
          if (touch.identifier === this.joystick.touchId) {
            this.joystick.active = false;
            this.joystick.touchId = null;
            this.joystick.dx = 0;
            this.joystick.dy = 0;
            joystickBase.style.display = 'none';
            break;
          }
        }
      };

      joystickZone.addEventListener('touchstart', handleTouchStart, { passive: false });
      joystickZone.addEventListener('touchmove', handleTouchMove, { passive: false });
      joystickZone.addEventListener('touchend', handleTouchEnd, { passive: false });
      joystickZone.addEventListener('touchcancel', handleTouchEnd, { passive: false });
    }

    // 2. Action Buttons (Right Hand)
    const bindTouchAction = (id, actionFn) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('touchstart', (e) => {
          e.preventDefault();
          if (this.audio && this.audio.ctx && this.audio.ctx.state === 'suspended') {
            this.audio.ctx.resume();
          }
          actionFn();
        }, { passive: false });
      }
    };

    bindTouchAction('touch-btn-parry', () => this.performParry());
    bindTouchAction('touch-btn-dash', () => this.performDash());
    bindTouchAction('touch-btn-ult', () => this.performUltimate());
    bindTouchAction('touch-btn-autoaim', () => this.toggleAutoAim());

    // 3. Audio Context Unlock on any user interaction (Mobile & Desktop Autoplay Support)
    const unlockAudio = () => {
      if (this.audio) {
        this.audio.ensureContext();
      }
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('touchend', unlockAudio);
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('mousedown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('touchend', unlockAudio, { passive: true });
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('mousedown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
  }

  initUI() {
    this.dom = {
      bossHpFill: document.getElementById('boss-hp-fill'),
      bossHpVal: document.getElementById('boss-hp-val'),
      playerHpFill: document.getElementById('player-hp-fill'),
      playerHpText: document.getElementById('player-hp-text'),
      playerStaminaFill: document.getElementById('player-stamina-fill'),
      playerStaminaText: document.getElementById('player-stamina-text'),
      cdParry: document.getElementById('cd-parry'),
      cdUltimate: document.getElementById('cd-ultimate'),
      slotUltimate: document.getElementById('slot-ultimate'),
      touchBtnUlt: document.getElementById('touch-btn-ult'),
      touchBtnParry: document.getElementById('touch-btn-parry'),
      touchBtnDash: document.getElementById('touch-btn-dash'),
      riskBarFill: document.getElementById('risk-bar-fill'),
      riskBarVal: document.getElementById('risk-bar-val')
    };
    // Sync sound toggle button UI state
    const soundIcon = document.getElementById('sound-icon');
    const soundText = document.getElementById('sound-text');
    if (soundIcon) soundIcon.innerText = this.audio.isMuted ? '🔇' : '🔊';
    if (soundText) soundText.innerText = this.audio.isMuted ? '사운드: OFF' : '사운드: ON';

    // Boss carousel: locked bosses remain visible, but cannot be selected or launched.
    document.querySelectorAll('.boss-card').forEach(card => {
      card.addEventListener('click', () => {
        if (card.classList.contains('locked')) return;
        this.selectedBossId = card.dataset.bossId;
        this.difficulty = this.bossDifficulties[this.selectedBossId] || 'NORMAL';
        document.querySelectorAll('.boss-card').forEach(item => item.classList.toggle('selected', item === card));
        const diffText = document.getElementById('diff-text');
        const difficultyLabels = {
          NORMAL: '난이도: 보통 (NORMAL)', HARD: '난이도: 불수능 (HARD)',
          LEET: '난이도: LEET 시험 (LEET)', LEET_PLUS: '난이도: LEET 시험? (HIDDEN)',
          CHEAT: '난이도: 부정 시험 (CHEAT)'
        };
        if (diffText) diffText.innerText = difficultyLabels[this.difficulty] || difficultyLabels.NORMAL;
      });
    });

    // Touch, trackpad, mouse drag, and buttons all move the same carousel.
    const carousel = document.getElementById('boss-carousel');
    const moveCarousel = (direction) => carousel?.scrollBy({ left: direction * 288, behavior: 'smooth' });
    document.getElementById('boss-carousel-prev')?.addEventListener('click', () => moveCarousel(-1));
    document.getElementById('boss-carousel-next')?.addEventListener('click', () => moveCarousel(1));
    if (carousel) {
      let dragging = false;
      let startX = 0;
      let startScroll = 0;
      carousel.addEventListener('pointerdown', (event) => {
        dragging = true;
        startX = event.clientX;
        startScroll = carousel.scrollLeft;
        carousel.setPointerCapture(event.pointerId);
      });
      carousel.addEventListener('pointermove', (event) => {
        if (!dragging) return;
        carousel.scrollLeft = startScroll - (event.clientX - startX);
      });
      const endDrag = () => { dragging = false; };
      carousel.addEventListener('pointerup', endDrag);
      carousel.addEventListener('pointercancel', endDrag);
    }

    // Patch Notes Modal (show on load unless dismissed)
    const patchModal = document.getElementById('patch-notes-modal');
    if (patchModal) {
      const patchKey = 'LEET_BOSS_PATCH_DISMISSED_V330';
      if (localStorage.getItem(patchKey) !== 'true') {
        patchModal.style.display = 'flex';
      }
      const closeBtn = document.getElementById('btn-patch-close');
      const dismissBtn = document.getElementById('btn-patch-dismiss-forever');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          patchModal.style.display = 'none';
        });
      }
      if (dismissBtn) {
        dismissBtn.addEventListener('click', () => {
          localStorage.setItem(patchKey, 'true');
          patchModal.style.display = 'none';
        });
      }
    }

    this.updateHUD();
    this.updateAutoAimUI();
    this.updateHUDKeybindBadges();
    this.applyMobileLayout();
    this.bindMobileLayoutDrag();

    // Live Update Version Checker
    this.latestRemoteVersion = GAME_VERSION;
    const reloadBtn = document.getElementById('btn-update-reload');
    const updateDismissBtn = document.getElementById('btn-update-dismiss');
    const updateBanner = document.getElementById('update-alert-banner');
    if (reloadBtn) {
      reloadBtn.addEventListener('click', () => {
        const v = encodeURIComponent(this.latestRemoteVersion || Date.now());
        window.location.href = `${window.location.pathname}?v=${v}`;
      });
    }
    if (updateDismissBtn && updateBanner) {
      updateDismissBtn.addEventListener('click', () => {
        updateBanner.style.display = 'none';
      });
    }
    setTimeout(() => this.checkForUpdates(), 2000);
    setInterval(() => {
      if (this.state !== 'PLAYING' && this.state !== 'CUTSCENE') {
        this.checkForUpdates();
      }
    }, 60 * 1000);

    this.requestFrame();
  }

  async checkForUpdates() {
    try {
      const res = await fetch(`version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.version && data.version !== GAME_VERSION) {
        this.latestRemoteVersion = data.version;
        const banner = document.getElementById('update-alert-banner');
        const text = document.getElementById('update-alert-text');
        if (text) {
          text.innerText = `🆕 새 업데이트(v${data.version})가 배포되었습니다! 최신 패치를 적용하려면 새로고침하세요.`;
        }
        if (banner) {
          banner.style.display = 'flex';
        }
      }
    } catch (e) {}
  }

  togglePause() {
    const pauseModal = document.getElementById('pause-modal');
    const keybindsModal = document.getElementById('keybinds-modal');
    if (keybindsModal && keybindsModal.style.display === 'flex') {
      keybindsModal.style.display = 'none';
      this.activeRebind = null;
      return;
    }
    if (this.state === 'PLAYING') {
      this.state = 'PAUSED';
      if (pauseModal) pauseModal.style.display = 'flex';
    } else if (this.state === 'PAUSED') {
      this.state = 'PLAYING';
      if (pauseModal) pauseModal.style.display = 'none';
    }
  }

  isActionActive(action) {
    const keys = this.keybindManager.getKeys(action);
    for (const k of keys) {
      if (k === 'mouseleft' && this.mouse.isDown) return true;
      if (this.keys[k]) return true;
      if (k === 'space' && (this.keys[' '] || this.keys['space'])) return true;
      if (k === 'shift' && this.keys['shift']) return true;
    }
    return false;
  }

  getMobileLayout() {
    try {
      const raw = localStorage.getItem('LEET_BOSS_MOBILE_LAYOUT_V1');
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          joystickScale: parsed.joystickScale || 100,
          actionScale: parsed.actionScale || 100,
          joystickPos: parsed.joystickPos || null,
          actionPos: parsed.actionPos || null
        };
      }
    } catch (e) {}
    const legacyJoy = parseInt(localStorage.getItem('LEET_BOSS_JOYSTICK_SCALE') || '100', 10);
    return {
      joystickScale: isNaN(legacyJoy) ? 100 : legacyJoy,
      actionScale: 100,
      joystickPos: null,
      actionPos: null
    };
  }

  saveMobileLayout(layout) {
    try {
      localStorage.setItem('LEET_BOSS_MOBILE_LAYOUT_V1', JSON.stringify(layout));
    } catch (e) {}
  }

  applyJoystickScale(explicitPct = null) {
    if (explicitPct !== null) {
      const layout = this.getMobileLayout();
      layout.joystickScale = explicitPct;
      this.saveMobileLayout(layout);
    }
    this.applyMobileLayout();
  }

  applyMobileLayout() {
    const layout = this.getMobileLayout();
    const joyPct = Math.max(70, Math.min(160, layout.joystickScale || 100));
    const actPct = Math.max(70, Math.min(160, layout.actionScale || 100));
    const joyFactor = joyPct / 100;
    const actFactor = actPct / 100;

    if (this.joystick) {
      this.joystick.maxR = Math.round(55 * joyFactor);
    }
    const base = document.getElementById('joystick-base');
    const knob = document.getElementById('joystick-knob');
    if (base) {
      const bSize = Math.round(150 * joyFactor);
      base.style.width = `${bSize}px`;
      base.style.height = `${bSize}px`;
    }
    if (knob) {
      const kSize = Math.round(64 * joyFactor);
      knob.style.width = `${kSize}px`;
      knob.style.height = `${kSize}px`;
    }

    const joyZone = document.getElementById('joystick-zone');
    if (joyZone) {
      if (layout.joystickPos) {
        joyZone.style.left = `${layout.joystickPos.leftPct}%`;
        joyZone.style.top = `${layout.joystickPos.topPct}%`;
        joyZone.style.bottom = 'auto';
        joyZone.style.width = '42%';
        joyZone.style.height = '46%';
      } else {
        joyZone.style.left = '0';
        joyZone.style.top = 'auto';
        joyZone.style.bottom = '0';
        joyZone.style.width = '50%';
        joyZone.style.height = '55%';
      }
    }

    const actionZone = document.getElementById('action-buttons-zone');
    if (actionZone) {
      if (layout.actionPos) {
        actionZone.style.left = `${layout.actionPos.leftPct}%`;
        actionZone.style.top = `${layout.actionPos.topPct}%`;
        actionZone.style.right = 'auto';
        actionZone.style.bottom = 'auto';
        actionZone.style.transformOrigin = 'top left';
      } else {
        actionZone.style.left = 'auto';
        actionZone.style.top = 'auto';
        actionZone.style.right = '25px';
        actionZone.style.bottom = '25px';
        actionZone.style.transformOrigin = 'bottom right';
      }
      actionZone.style.transform = `scale(${actFactor})`;
    }

    const joySlider = document.getElementById('joystick-scale-slider');
    const joyVal = document.getElementById('joystick-scale-val');
    if (joySlider) joySlider.value = String(joyPct);
    if (joyVal) joyVal.innerText = `${joyPct}%`;

    const actSlider = document.getElementById('action-btns-scale-slider');
    const actVal = document.getElementById('action-btns-scale-val');
    if (actSlider) actSlider.value = String(actPct);
    if (actVal) actVal.innerText = `${actPct}%`;
  }

  enterMobileLayoutEditMode() {
    this.isEditingMobileLayout = true;
    const kbModal = document.getElementById('keybinds-modal');
    if (kbModal) kbModal.style.display = 'none';
    const mc = document.getElementById('mobile-controls');
    if (mc) mc.classList.add('editing-layout');
    const tb = document.getElementById('mobile-layout-toolbar');
    if (tb) tb.style.display = 'flex';
    this.applyMobileLayout();
  }

  exitMobileLayoutEditMode() {
    this.isEditingMobileLayout = false;
    const mc = document.getElementById('mobile-controls');
    if (mc) mc.classList.remove('editing-layout');
    const tb = document.getElementById('mobile-layout-toolbar');
    if (tb) tb.style.display = 'none';
    const kbModal = document.getElementById('keybinds-modal');
    if (kbModal) kbModal.style.display = 'flex';
  }

  bindMobileLayoutDrag() {
    const setupDrag = (elId, posKey) => {
      const el = document.getElementById(elId);
      if (!el) return;
      let dragging = false;
      let startX = 0, startY = 0, origLeft = 0, origTop = 0;

      el.addEventListener('pointerdown', (e) => {
        if (!this.isEditingMobileLayout) return;
        e.preventDefault();
        e.stopPropagation();
        dragging = true;
        el.setPointerCapture?.(e.pointerId);
        const rect = el.getBoundingClientRect();
        startX = e.clientX;
        startY = e.clientY;
        origLeft = rect.left;
        origTop = rect.top;
      });

      el.addEventListener('pointermove', (e) => {
        if (!dragging || !this.isEditingMobileLayout) return;
        e.preventDefault();
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        const rect = el.getBoundingClientRect();
        const maxLeft = Math.max(0, vw - rect.width);
        const maxTop = Math.max(0, vh - rect.height);
        const newLeft = Math.max(0, Math.min(maxLeft, origLeft + dx));
        const newTop = Math.max(0, Math.min(maxTop, origTop + dy));
        const leftPct = parseFloat(((newLeft / vw) * 100).toFixed(2));
        const topPct = parseFloat(((newTop / vh) * 100).toFixed(2));

        const layout = this.getMobileLayout();
        layout[posKey] = { leftPct, topPct };
        this.saveMobileLayout(layout);
        this.applyMobileLayout();
      });

      const stopDrag = () => { dragging = false; };
      el.addEventListener('pointerup', stopDrag);
      el.addEventListener('pointercancel', stopDrag);
    };

    setupDrag('joystick-zone', 'joystickPos');
    setupDrag('action-buttons-zone', 'actionPos');
  }

  openKeybindsModal() {
    this.activeRebind = null;
    this.renderKeybindsModal();
    const modal = document.getElementById('keybinds-modal');
    if (modal) modal.style.display = 'flex';
  }

  closeKeybindsModal() {
    this.activeRebind = null;
    const modal = document.getElementById('keybinds-modal');
    if (modal) modal.style.display = 'none';
  }

  renderKeybindsModal() {
    const listEl = document.getElementById('keybinds-list');
    if (!listEl) return;

    let html = '';
    const actions = this.keybindManager.bindings;

    for (const [actionKey, def] of Object.entries(actions)) {
      const isListeningSlot0 = this.activeRebind && this.activeRebind.action === actionKey && this.activeRebind.slotIndex === 0;
      const isListeningSlot1 = this.activeRebind && this.activeRebind.action === actionKey && this.activeRebind.slotIndex === 1;

      const key0 = def.keys[0];
      const key1 = def.keys[1];

      const label0 = isListeningSlot0 ? '⏳ 키 입력 대기...' : (key0 ? this.keybindManager.formatKeyName(key0) : '비어있음');
      const label1 = isListeningSlot1 ? '⏳ 키 입력 대기...' : (key1 ? this.keybindManager.formatKeyName(key1) : '+ 추가');

      html += `
        <div class="keybind-row">
          <div class="keybind-info">
            <span class="keybind-icon">${def.icon}</span>
            <span class="keybind-name">${def.label}</span>
          </div>
          <div class="keybind-keys-group">
            <button class="key-pill-btn ${isListeningSlot0 ? 'listening' : ''}" data-action="${actionKey}" data-slot="0" title="기본 키 변경">${label0}</button>
            <button class="key-pill-btn ${isListeningSlot1 ? 'listening' : ''}" data-action="${actionKey}" data-slot="1" title="보조 키 변경">${label1}</button>
          </div>
        </div>
      `;
    }

    if (this.activeRebind) {
      const activeDef = actions[this.activeRebind.action];
      html = `
        <div style="background: rgba(255, 215, 0, 0.12); border: 1px solid rgba(255, 215, 0, 0.4); border-radius: 8px; padding: 10px 14px; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
          <div style="color: #ffd700; font-size: 13px; font-weight: 700;">
            ⚡ [${activeDef ? activeDef.label : ''}] 새 키를 누르세요 (마우스 우클릭 가능 / 취소: ESC)
          </div>
          <div style="display: flex; gap: 6px;">
            <button id="btn-bind-mouseleft" class="key-pill-btn" style="background: #1e293b; color: #38bdf8; font-size: 11px; padding: 3px 8px;">🖱️ L-CLICK 지정</button>
            <button id="btn-cancel-rebind" class="key-pill-btn" style="background: #334155; color: #f87171; font-size: 11px; padding: 3px 8px;">취소</button>
          </div>
        </div>
      ` + html;
    }

    listEl.innerHTML = html;

    listEl.querySelectorAll('.key-pill-btn[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        const slot = parseInt(btn.dataset.slot, 10);
        if (this.activeRebind && this.activeRebind.action === action && this.activeRebind.slotIndex === slot) {
          this.activeRebind = null;
        } else {
          this.activeRebind = { action, slotIndex: slot };
        }
        this.renderKeybindsModal();
      });
    });

    const bindMouseLeftBtn = document.getElementById('btn-bind-mouseleft');
    if (bindMouseLeftBtn) {
      bindMouseLeftBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.activeRebind) {
          this.keybindManager.setKey(this.activeRebind.action, this.activeRebind.slotIndex, 'mouseleft');
          this.activeRebind = null;
          this.renderKeybindsModal();
          this.updateHUDKeybindBadges();
        }
      });
    }

    const cancelRebindBtn = document.getElementById('btn-cancel-rebind');
    if (cancelRebindBtn) {
      cancelRebindBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.activeRebind = null;
        this.renderKeybindsModal();
      });
    }
  }

  handleRebindKey(e) {
    if (!this.activeRebind) return;

    if (e.key === 'Escape' && this.activeRebind.action !== 'pause') {
      this.activeRebind = null;
      this.renderKeybindsModal();
      return;
    }

    let keyStr = e.key.toLowerCase();
    if (e.code === 'Space' || keyStr === ' ') keyStr = 'space';
    else if (e.code === 'Escape' || keyStr === 'escape') keyStr = 'escape';
    else if (keyStr === 'shift') keyStr = 'shift';
    else if (e.code && e.code.toLowerCase().startsWith('arrow')) keyStr = e.code.toLowerCase();

    if ((e.key === 'Backspace' || e.key === 'Delete') && this.activeRebind.slotIndex === 1) {
      const keys = this.keybindManager.getKeys(this.activeRebind.action);
      if (keys.length > 1) {
        keys.splice(1, 1);
        this.keybindManager.saveBindings();
        this.activeRebind = null;
        this.renderKeybindsModal();
        this.updateHUDKeybindBadges();
        return;
      }
    }

    this.keybindManager.setKey(this.activeRebind.action, this.activeRebind.slotIndex, keyStr);
    this.activeRebind = null;
    this.renderKeybindsModal();
    this.updateHUDKeybindBadges();
  }

  updateHUDKeybindBadges() {
    const attackKey = document.querySelector('#slot-attack .skill-key');
    if (attackKey) attackKey.innerText = this.keybindManager.formatActionKeys('attack');

    const parryKey = document.querySelector('#slot-parry .skill-key');
    if (parryKey) parryKey.innerText = this.keybindManager.formatActionKeys('parry');

    const dashKey = document.querySelector('#slot-dash .skill-key');
    if (dashKey) dashKey.innerText = this.keybindManager.formatActionKeys('dash');

    const ultKey = document.querySelector('#slot-ultimate .skill-key');
    if (ultKey) ultKey.innerText = this.keybindManager.formatActionKeys('ultimate');
  }

  startGame() {
    // Difficulty is intentionally isolated by boss; no selection can inherit another boss's setting.
    this.difficulty = this.bossDifficulties[this.selectedBossId] || 'NORMAL';
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('defeat-modal').style.display = 'none';
    document.getElementById('victory-modal').style.display = 'none';
    document.getElementById('pause-modal').style.display = 'none';
    document.getElementById('leaderboard-modal').style.display = 'none';
    document.getElementById('ui-layer').style.display = 'flex';

    // Reset Cutscene Layer & Stages
    const cutsceneLayer = document.getElementById('cutscene-layer');
    if (cutsceneLayer) cutsceneLayer.classList.remove('active');
    ['brain-accel-cutscene', 'heart-accel-cutscene', 'triple-accel-cutscene', 'golden-accel-cutscene'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });

    this.state = 'PLAYING';
    this.phase = 1;
    this.battleStartTime = Date.now();
    this.battlePlayFrames = 0;
    // this.usedDevModeInRun = this.devGodMode;
    this.stats = { parries: 0 };

    // Reset CHEAT mode gimmick state
    this.cheatExam = {
      riskLevel: 0,
      proctorActive: false,
      proctorX: 0,
      proctorY: 0,
      proctorDir: 1,
      proctorSpawnTimer: 360,
      proctorDetectTimer: 0,
      proctorAlertTimer: 0,
      noiseWaves: [],
      noiseCooldown: 420,
      invertZones: [],
      invertZoneCooldown: 540,
      inInvertZone: false,
      cheatZone: null,
      cheatZoneCooldown: 720,
      inCheatZone: false,
      flipActive: false,
      flipTimer: 0,
      flipWarningTimer: 0,
      flipCooldown: 900,
      alertMode: false,
      alertTimer: 0,
      slowActive: false,
      slowTimer: 0,
      freezeTimer: 0,
      omrZone: null,
      omrCooldown: 420,
      inspectState: 'IDLE', // 'IDLE' | 'WARN' | 'CHECK'
      inspectTimer: 0,
      inspectCooldown: 780,
      inspectHitCooldown: 0,
      inspectLastX: 0,
      inspectLastY: 0,
      inspectFailed: false,
      healOrb: null,
      healOrbCooldown: 600,
      damageBuffTimer: 0,
      omrScan: null,
      omrScanCooldown: 540,
      elimWall: null,
      elimWallCooldown: 960,
      rushState: 'IDLE',
      rushTimer: 0,
      rushShots: 0,
      rushCooldown: 780,
      boomerangCooldown: 480,
      proctorCrossCooldown: 0,
      donutZone: null,
      donutCooldown: 1140,
      notes: [],
      notesTimer: 0,
      notesCooldown: 1020,
      chargeActive: false,
      chargeTimer: 0,
      chargeHits: 0,
      chargeTarget: 12,
      chargeCooldown: 1260,
      bossGroggyTimer: 0,
    };

    // Show/hide risk meter
    const riskContainer = document.getElementById('risk-meter-container');
    if (riskContainer) riskContainer.style.display = this.difficulty === 'CHEAT' ? 'flex' : 'none';

    // Apply difficulty
    this.boss.maxHp = this.difficulty === 'LEET_PLUS' ? 2400 : (this.difficulty === 'LEET' ? 1800 : (this.difficulty === 'HARD' ? 1200 : (this.difficulty === 'CHEAT' ? 15000 : 1000)));
    this.boss.hp = this.boss.maxHp;

    this.player.hp = this.player.maxHp;
    this.player.stamina = this.player.maxStamina;
    this.player.ultimateGauge = 0;
    this.player.ultimateActive = false;
    this.player.ultimateTimer = 0;
    this.player.ultimateCooldown = 0;
    this.ultimateDisabled = false;
    this.perfectPunchActive = false;
    this.perfectLightnings = [];
    this.perfectShards = [];
    this.perfectFinalMode = false;
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.perfectPunchFrame = 0;
    this.perfectFocus = { active: false, timer: 0, cooldown: 540, kicking: false, kickFrame: 0, kickTimer: 0 };
    this.perfectLightnings = [];
    this.perfectShards = [];
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.perfectShards = [];
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    this.player.knockbackVx = 0;
    this.player.knockbackVy = 0;
    this.player.knockbackWallHit = false;
    const slotUlt = document.getElementById('slot-ultimate');
    if (slotUlt) slotUlt.classList.remove('shattered');
    const touchUlt = document.getElementById('touch-btn-ult');
    if (touchUlt) touchUlt.classList.remove('shattered');
    const fbEl = document.getElementById('perfect-flashback-cutscene');
    if (fbEl) fbEl.style.display = 'none';
    this.player.x = this.width / 2;
    this.player.y = this.height * 0.78;

    this.boss.phase = 1;
    this.boss.x = this.width / 2;
    this.boss.y = this.height * 0.28;
    this.boss.targetX = this.width / 2;
    this.boss.targetY = this.height * 0.28;
    this.boss.vx = 0;
    this.boss.vy = 0;
    this.boss.tilt = 0;
    this.boss.clothTails.forEach((seg, i) => {
      seg.x = this.width / 2;
      seg.y = this.height * 0.28 + 40 + i * 16;
    });
    this.boss.isCutsceneLocked = false;
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';
    this.boss.teleportTimer = 0;
    this.boss.teleportDest = null;
    this.boss.teleportOnLand = null;
    this.boss.teleportAlpha = 1.0;
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];
    this.particles = [];
    this.shockwaves = [];
    this.cutsceneActive = false;
    this.cutscenePrePhase = null;
    this.cutscenePreStage = 1;

    // Reset Camera
    this.cameraZoom = 1.0;
    this.targetCameraZoom = 1.0;
    this.cameraFocusX = this.width / 2;
    this.cameraFocusY = this.height / 2;
    this.targetCameraFocusX = this.width / 2;
    this.targetCameraFocusY = this.height / 2;

    // Reset HUD
    document.getElementById('boss-name-text').innerText = '리트냥이 (LEET 만점자)';
    document.getElementById('boss-badge').innerText = 'PHASE 1: 통상 모드';
    document.getElementById('boss-badge').style.borderColor = 'rgba(255, 255, 255, 0.3)';
    document.getElementById('boss-badge').style.color = '#fff';
    document.getElementById('boss-badge').style.textShadow = 'none';
    document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #9c27b0, #e91e63, #ff5722)';

    this.audio.init();
    this.audio.startBGM(1);
    this.updateHUD();
    this.updateAutoAimUI();

    if (this.isTouchDevice) {
      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.style.display = 'block';
    }
  }

  returnToMainMenu() {
    this.state = 'MENU';
    this.audio.stopBGM();
    this.surveillanceCameras = [];

    const riskContainer = document.getElementById('risk-meter-container');
    if (riskContainer) riskContainer.style.display = 'none';

    const mobileControls = document.getElementById('mobile-controls');
    if (mobileControls) mobileControls.style.display = 'none';

    document.getElementById('ui-layer').style.display = 'none';
    document.getElementById('defeat-modal').style.display = 'none';
    document.getElementById('victory-modal').style.display = 'none';
    document.getElementById('pause-modal').style.display = 'none';
    document.getElementById('leaderboard-modal').style.display = 'none';
    document.getElementById('cutscene-layer').classList.remove('active');
    document.getElementById('brain-accel-cutscene').style.display = 'none';
    document.getElementById('heart-accel-cutscene').style.display = 'none';
    document.getElementById('triple-accel-cutscene').style.display = 'none';
    const fbEl = document.getElementById('perfect-flashback-cutscene');
    if (fbEl) fbEl.style.display = 'none';
    this.ultimateDisabled = false;
    this.perfectPunchActive = false;
    this.perfectLightnings = [];
    this.perfectShards = [];
    this.perfectFinalMode = false;
    this.perfectEffects = {
      passageWalls: [],
      slashLines: [],
      contextFog: null,
      clones: [],
      chainLeft: 0,
      chainTimer: 0,
      patternCooldown: 150,
      healOrb: null,
      healOrbCooldown: 900,
      hitHealCounter: 0,
      finalSplitZone: null
    };
    this.perfectFinalMode = false;
    const slotUlt = document.getElementById('slot-ultimate');
    if (slotUlt) slotUlt.classList.remove('shattered');
    const touchUlt = document.getElementById('touch-btn-ult');
    if (touchUlt) touchUlt.classList.remove('shattered');
    document.getElementById('main-menu').style.display = 'flex';
  }

  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  formatPreciseTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  }

  updateSupabaseBadge() {
    const badge = document.getElementById('supabase-status-badge');
    if (!badge) return;

    if (this.rankingManager.isOnline) {
      badge.innerHTML = `
        <span class="status-dot online"></span>
        <span id="supabase-status-text">글로벌 실시간 서버 연결됨 (Supabase Online)</span>
      `;
    } else {
      badge.innerHTML = `
        <span class="status-dot offline"></span>
        <span id="supabase-status-text">로컬 저장소 모드 (오프라인 / DB 미설정)</span>
      `;
    }
  }

  openLeaderboard(highlightId = null) {
    this.updateSupabaseBadge();
    document.getElementById('leaderboard-modal').style.display = 'flex';
    this.renderLeaderboard(highlightId);
  }

  async renderLeaderboard(highlightId = null, filter = this.leaderboardFilter || 'ALL') {
    this.leaderboardFilter = filter;

    // Update active tab buttons
    document.querySelectorAll('.lb-tab-btn').forEach(btn => {
      if (btn.dataset.diff === filter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const tbody = document.getElementById('leaderboard-tbody');
    if (!tbody) return;

    tbody.innerHTML = `<tr><td colspan="6" style="padding: 28px; color: #00f0ff; font-weight: 700;">⚡ 랭킹을 실시간으로 동기화하는 중...</td></tr>`;

    const list = await this.rankingManager.getRankings(filter);
    this.updateSupabaseBadge();

    if (!list || list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="padding: 24px; color: #889bb0;">해당 난이도의 등록된 기록이 없습니다. 최초의 정복자가 되어보세요!</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((entry, index) => {
      const rank = index + 1;
      let medalHtml = `${rank}위`;
      if (rank === 1) medalHtml = `<span class="medal-1">🥇 1위</span>`;
      else if (rank === 2) medalHtml = `<span class="medal-2">🥈 2위</span>`;
      else if (rank === 3) medalHtml = `<span class="medal-3">🥉 3위</span>`;

      const diffClass = entry.diff === 'LEET?' ? 'rank-diff-leet-plus' : (entry.diff === '부정시험' ? 'rank-diff-cheat' : (entry.diff === 'LEET' ? 'rank-diff-leet' : (entry.diff === '불수능' ? 'rank-diff-hard' : 'rank-diff-normal')));
      const isHighlighted = highlightId && entry.id === highlightId;
      const highlightClass = isHighlighted ? 'row-highlight' : '';

      return `
        <tr class="${highlightClass}">
          <td>${medalHtml}</td>
          <td style="font-weight: 700;">${this.escapeHtml(entry.name)}</td>
          <td style="font-family: 'Orbitron', monospace; font-weight: 700; color: #00f0ff;">${entry.timeStr}</td>
          <td class="${diffClass}">${entry.diff}</td>
          <td>${entry.parries || 0}회</td>
          <td style="color: #889bb0; font-size: 12px;">${entry.date || '-'}</td>
        </tr>
      `;
    }).join('');
  }

  async submitRankingScore() {
    if (this.isVictoryRegistered) return;
    /* Admin/Creator Mode ranking guard (disabled with admin mode):
    if (this.usedDevModeInRun || this.devGodMode) {
      const regMsg = document.getElementById('ranking-reg-msg');
      if (regMsg) {
        regMsg.innerText = '🛠️ 제작자 무적 모드를 사용한 기록은 랭킹에 등록되지 않습니다.';
        regMsg.style.color = '#ffab00';
      }
      return;
    }
    */

    const nickInput = document.getElementById('ranking-nickname-input');
    const nickname = (nickInput && nickInput.value.trim()) ? nickInput.value.trim() : '열혈수험생';

    const regBtn = document.getElementById('btn-submit-ranking');
    const regMsg = document.getElementById('ranking-reg-msg');

    if (regBtn) {
      regBtn.disabled = true;
      regBtn.innerText = '⏳ 기록 등록 중...';
    }

    const result = await this.rankingManager.addScore(
      nickname,
      this.lastVictoryTimeSecs,
      this.difficulty,
      this.stats.parries
    );

    this.isVictoryRegistered = true;

    if (regBtn) {
      regBtn.innerText = '✅ 등록 완료!';
    }
    if (regMsg) {
      const serverType = result.online ? '🌐 글로벌 서버' : '💾 로컬 저장소';
      if (result.isExistingBest) {
        regMsg.innerText = `📌 동일 닉네임의 기존 최고 기록(${result.entry.timeStr})이 더 빨라 기존 기록으로 유지되었습니다! (${result.rank}위)`;
        regMsg.style.color = '#ffd700';
      } else if (result.isUpdatedBest) {
        regMsg.innerText = `🔥 신기록 갱신! ${serverType} 명예의 전당 ${result.rank}위에 통합 등록되었습니다!`;
        regMsg.style.color = '#69f0ae';
      } else {
        regMsg.innerText = `🎉 축하합니다! ${serverType} 명예의 전당 ${result.rank}위에 랭크인되었습니다!`;
        regMsg.style.color = '#69f0ae';
      }
    }

    setTimeout(() => {
      this.openLeaderboard(result.entry.id);
    }, 600);
  }

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  requestFrame() {
    requestAnimationFrame(() => this.gameLoop());
  }

  // ============================================================================
  // 4. PLAYER ACTIONS (ATTACKS, PARRY, DASH, ULTIMATE)
  // ============================================================================
  performDash() {
    if (this.player.stamina >= 25 && this.player.dashCooldown <= 0) {
      this.player.stamina -= 25;
      this.player.isDashing = true;
      this.player.dashTimer = 14;
      this.player.dashCooldown = 28;
      this.player.isInvulnerable = true;
      this.player.invulnTimer = 16;
      this.audio.playDash();

      // Direction based on keys, virtual joystick, or current movement/facing
      let dx = 0, dy = 0;
      if (this.isActionActive('moveUp')) dy -= 1;
      if (this.isActionActive('moveDown')) dy += 1;
      if (this.isActionActive('moveLeft')) dx -= 1;
      if (this.isActionActive('moveRight')) dx += 1;

      // Incorporate Mobile/Tablet Virtual Joystick
      if (this.joystick && this.joystick.active && (this.joystick.dx !== 0 || this.joystick.dy !== 0)) {
        dx += this.joystick.dx;
        dy += this.joystick.dy;
      }

      if (dx === 0 && dy === 0) {
        if (this.player.lastMoveDir && (this.player.lastMoveDir.x !== 0 || this.player.lastMoveDir.y !== 0)) {
          dx = this.player.lastMoveDir.x;
          dy = this.player.lastMoveDir.y;
        } else {
          dx = Math.cos(this.player.facingAngle);
          dy = Math.sin(this.player.facingAngle);
        }
      } else {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
      }
      this.player.dashDir = { x: dx, y: dy };
    }
  }

  performParry() {
    if (this.difficulty === 'CHEAT' && this.cheatExam.alertMode) {
      this.addPopupText(this.player.x, this.player.y - 30, "🚫 일제 점검 중! 패링 불가!", "#ff1744", 20);
      return;
    }
    if (this.phase === 6 && this.perfectFocus && this.perfectFocus.active && !this.perfectFocus.kicking) {
      // Focus Counter! Boss teleports to player, shatters parry, and back-kicks them to nearest wall!
      const p = this.player;
      const b = this.boss;
      p.isParrying = false;
      p.parryTimer = 0;
      p.parryCooldown = 180;

      // Nearest wall vector
      const dLeft = p.x - (p.radius + 10);
      const dRight = (this.width - p.radius - 10) - p.x;
      const dTop = p.y - (p.radius + 60);
      const dBottom = (this.height - p.radius - 80) - p.y;
      const minD = Math.min(dLeft, dRight, dTop, dBottom);
      let kx = 0, ky = 0;
      if (minD === dLeft) kx = -1;
      else if (minD === dRight) kx = 1;
      else if (minD === dTop) ky = -1;
      else ky = 1;

      b.x = Math.max(60, Math.min(this.width - 60, p.x - kx * 58));
      b.y = Math.max(80, Math.min(this.height - 80, p.y - ky * 42));
      b.hoverHeight = 0;

      this.perfectFocus.kicking = true;
      this.perfectFocus.kickFrame = 1;
      this.perfectFocus.kickTimer = 0;
      this.perfectFocus.kickDir = kx < 0 ? -1 : 1;

      p.knockbackVx = kx * 28;
      p.knockbackVy = ky * 28;
      p.knockbackWallHit = false;

      this.audio.playShatter();
      this.screenShake = 42;
      this.triggerFlash(0.6);
      this.createShockwave(p.x, p.y, '#ff1744', 220, 12);
      this.addPopupText(p.x, p.y - 45, '💥 패링 파괴! 뒤돌려차기!!', '#ff1744', 28);
      return;
    }
    if (this.player.parryCooldown <= 0) {
      this.player.isParrying = true;
      this.player.parryTimer = 35; // 0.6 seconds active parry window
      this.player.parryCooldown = 150; // 2.5s cooldown
      this.audio.playParry();

      this.addPopupText(this.player.x, this.player.y - 30, "오답노트 전개!", "#00e5ff");
      this.createShockwave(this.player.x, this.player.y, '#00e5ff', 50, 4);
    }
  }

  performUltimate() {
    if (this.ultimateDisabled) {
      this.addPopupText(this.player.x, this.player.y - 30, "💥 궁극기 UI가 파괴되어 사용 불가!", "#ff5252", 18);
      return;
    }
    // Rebalanced: Requires 100% Awakening Gauge and cooldown cleared
    if (this.player.ultimateGauge >= 100 && !this.player.ultimateActive && (!this.player.ultimateCooldown || this.player.ultimateCooldown <= 0)) {
      this.player.ultimateGauge = 0;
      this.player.ultimateActive = true;
      this.player.ultimateTimer = 240; // 4 seconds focused boost
      this.audio.playExplosion();

      // Tactical defensive shockwave: Deflects bullets within 140px (balanced, not wiping entire map permanently)
      for (let i = this.bossBullets.length - 1; i >= 0; i--) {
        const bb = this.bossBullets[i];
        const dist = Math.hypot(bb.x - this.player.x, bb.y - this.player.y);
        if (dist < 140) {
          // Push away / clear immediate threats
          this.bossBullets.splice(i, 1);
        }
      }

      this.triggerFlash(0.3);
      this.screenShake = 10;
      this.addPopupText(this.player.x, this.player.y - 40, "★ 고카페인 집중 각성! ★", "#ffd700", 26);
      this.createShockwave(this.player.x, this.player.y, '#ffd700', 160, 8);
    }
  }

  firePlayerPenBullet() {
    let angle = Math.atan2(this.mouse.y - this.player.y, this.mouse.x - this.player.x);
    if (this.autoAim && this.boss && !this.boss.isCutsceneLocked) {
      angle = Math.atan2(this.boss.y - this.player.y, this.boss.x - this.player.x);
    }
    this.player.facingAngle = angle;

    if (this.player.ultimateActive) {
      // Rebalanced: 2-way focused high-speed pen shots with golden ink (발당 12 데미지)
      for (let offset of [-0.08, 0.08]) {
        this.playerBullets.push({
          x: this.player.x,
          y: this.player.y,
          vx: Math.cos(angle + offset) * 15,
          vy: Math.sin(angle + offset) * 15,
          radius: 5,
          color: '#ffd700',
          damage: 12,
          isPen: true
        });
      }
    } else {
      // Single sharp OMR pen bullet
      this.playerBullets.push({
        x: this.player.x,
        y: this.player.y,
        vx: Math.cos(angle) * 13,
        vy: Math.sin(angle) * 13,
        radius: 4,
        color: '#111',
        damage: 8,
        isPen: true
      });
    }

    this.audio.playPenShot();
  }

  // ============================================================================
  // 5. BOSS ATTACK PATTERNS (수능 & LEET 테마)
  // ============================================================================
  bossAttackPhase1() {
    const cycle = Math.floor(this.time / 80) % 4;
    const subTick = this.time % 80;

    // Pattern 1: 5지선다 탄막 (5 choices circling outward)
    if (cycle === 0 && subTick % 20 === 0) {
      const baseAngle = this.time * 0.05;
      for (let i = 0; i < 5; i++) {
        const a = baseAngle + (i * Math.PI * 2) / 5;
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 4.2,
          vy: Math.sin(a) * 4.2,
          radius: 14,
          label: CHOICES_TEXT[i],
          color: '#3f51b5',
          glow: '#7986cb',
          type: 'choice'
        });
      }
      this.audio.playBossShoot();
    }

    // Pattern 2: 비문학 지문 카드 투척 (Reading Passages)
    if (cycle === 1 && subTick % 25 === 0) {
      const text = EXAM_PASSAGES[Math.floor(Math.random() * EXAM_PASSAGES.length)];
      const targetAngle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
      const spread = (Math.random() - 0.5) * 0.4;
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(targetAngle + spread) * 5,
        vy: Math.sin(targetAngle + spread) * 5,
        radius: 18,
        label: text,
        color: '#fff',
        textColor: '#000',
        type: 'passage'
      });
      this.audio.playBossShoot();
    }

    // Pattern 3: OMR 수성사인펜 레이저 조준
    if (cycle === 2 && subTick === 10) {
      const angle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
      for (let i = -2; i <= 2; i++) {
        const a = angle + i * 0.12;
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 6,
          vy: Math.sin(a) * 6,
          radius: 8,
          color: '#e91e63',
          glow: '#ff4081',
          type: 'omr'
        });
      }
      this.audio.playLaser();
    }

    // Pattern 4: 참/거짓 명제 논리탄 (True/False Logic)
    if (cycle === 3 && subTick % 18 === 0) {
      const isTrue = Math.random() > 0.5;
      const angle = Math.random() * Math.PI * 2;
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(angle) * 4,
        vy: Math.sin(angle) * 4,
        radius: 12,
        label: isTrue ? "참(T)" : "거짓(F)",
        color: isTrue ? "#00e676" : "#ff1744",
        type: 'proposition'
      });
      this.audio.playBossShoot();
    }
  }

  bossAttackPhase2() {
    // PHASE 2: BRAIN ACCEL (Faster, blue cybernetic, domain expansion)
    const cycle = Math.floor(this.time / 60) % 4;
    const subTick = this.time % 60;

    // Pattern 1: 초사고 연산 3단 논법 (Cross Hyper-Lasers)
    if (cycle === 0 && subTick === 15) {
      this.teleportBossTo(
        this.width * 0.2 + Math.random() * this.width * 0.6,
        this.height * 0.2 + Math.random() * 0.15 * this.height,
        () => {
          for (let i = 0; i < 16; i++) {
            const angle = (i * Math.PI * 2) / 16;
            this.bossBullets.push({
              x: this.boss.x,
              y: this.boss.y,
              vx: Math.cos(angle) * 6.5,
              vy: Math.sin(angle) * 6.5,
              radius: 10,
              color: '#00e5ff',
              glow: '#00b0ff',
              type: 'brain'
            });
          }
          this.audio.playLaser();
          this.screenShake = 8;
        }
      );
    }

    // Pattern 2: 영역 전개: 무하한 언어이해 (Infinite Reading Passage Storm)
    if (cycle === 1 && subTick % 10 === 0) {
      const text = EXAM_PASSAGES[Math.floor(Math.random() * EXAM_PASSAGES.length)];
      const startX = Math.random() * this.width;
      this.bossBullets.push({
        x: startX,
        y: 0,
        vx: (Math.random() - 0.5) * 2,
        vy: 5.5 + Math.random() * 2,
        radius: 16,
        label: text,
        color: '#e0f7fa',
        textColor: '#006064',
        type: 'passage'
      });
      this.audio.playBossShoot();
    }

    // Pattern 3: 킬러문항 5지선다 나선 탄막 (Spiral 5-choice)
    if (cycle === 2 && subTick % 8 === 0) {
      const a = (this.time * 0.15) % (Math.PI * 2);
      const choiceIdx = Math.floor(this.time / 8) % 5;
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a) * 6,
        vy: Math.sin(a) * 6,
        radius: 14,
        label: CHOICES_TEXT[choiceIdx],
        color: '#00f0ff',
        glow: '#2979ff',
        type: 'choice'
      });
      this.audio.playBossShoot();
    }

    // Pattern 4: 브레인 악셀 안광 저격 (Targeting Eye Beams)
    if (cycle === 3 && subTick % 20 === 0) {
      const angle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(angle) * 9,
        vy: Math.sin(angle) * 9,
        radius: 12,
        color: '#00ffff',
        glow: '#0077ff',
        type: 'laser'
      });
      this.audio.playLaser();
    }

    // Pattern 5: 초소형 감시 카메라 소환 및 레이저 저격 (2페이즈 신규 패턴)
    if (this.time % 600 === 180 && this.surveillanceCameras.length === 0) {
      this.addPopupText(this.boss.x, this.boss.y - 60, "⚠️ 초소형 감시 카메라 기동!", "#00e5ff", 22);
      this.spawnSurveillanceCamera(this.width * 0.22, this.height * 0.26);
      this.spawnSurveillanceCamera(this.width * 0.78, this.height * 0.26);
    }
  }

  bossAttackPhase3() {
    // PHASE 3: HEART ACCEL (Dual Accel: Brain Cyan + Heart Orange)
    const cycle = Math.floor(this.time / 50) % 4;
    const subTick = this.time % 50;

    // Pulse Ring Every 2.5s (심장 고동 충격파!)
    if (this.time % 120 === 0) {
      this.audio.playHeartBeat();
      this.screenShake = 12;
      this.createShockwave(this.boss.x, this.boss.y, '#ff4500', 400, 6);
      this.addPopupText(this.boss.x, this.boss.y - 80, "심장 박동 충격파!", "#ff5500", 24);

      // Expanding bullet ring that player must dodge or dash through
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI * 2) / 24;
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 4.5,
          vy: Math.sin(a) * 4.5,
          radius: 10,
          color: '#ff3d00',
          glow: '#ff9100',
          type: 'heart'
        });
      }
    }

    // Pattern 1: 브레인 & 하트 융합 빔 (Dual Convergence Barrage)
    if (cycle === 0 && subTick % 12 === 0) {
      const a = (this.time * 0.12);
      // Cyan Brain Bullet
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a) * 6,
        vy: Math.sin(a) * 6,
        radius: 11,
        color: '#00f0ff',
        glow: '#0077ff',
        type: 'brain'
      });
      // Orange Heart Bullet
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a + Math.PI) * 6,
        vy: Math.sin(a + Math.PI) * 6,
        radius: 11,
        color: '#ff6600',
        glow: '#ff0000',
        type: 'heart'
      });
      this.audio.playBossShoot();
    }

    // Pattern 2: 5지선다 불꽃 메테오 (Fiery 1~5 Meteors Falling)
    if (cycle === 1 && subTick % 15 === 0) {
      const rx = Math.random() * this.width;
      const choice = CHOICES_TEXT[Math.floor(Math.random() * 5)];
      this.bossBullets.push({
        x: rx,
        y: -10,
        vx: (this.player.x - rx) * 0.015,
        vy: 6.5,
        radius: 20,
        label: choice,
        color: '#ff5722',
        glow: '#ffd600',
        type: 'meteor'
      });
      this.audio.playExplosion();
    }

    // Pattern 3: 광속 논리 폭주 (Rapid teleport & burst)
    if (cycle === 2 && subTick === 10) {
      this.teleportBossTo(
        this.width * 0.3 + Math.random() * this.width * 0.4,
        this.height * 0.2 + Math.random() * 0.2 * this.height,
        () => {
          const angle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
          for (let i = -3; i <= 3; i++) {
            const a = angle + i * 0.15;
            this.bossBullets.push({
              x: this.boss.x,
              y: this.boss.y,
              vx: Math.cos(a) * 8.5,
              vy: Math.sin(a) * 8.5,
              radius: 12,
              color: (i % 2 === 0) ? '#00f0ff' : '#ff4500',
              glow: '#fff',
              type: 'laser'
            });
          }
          this.audio.playLaser();
          this.screenShake = 9;
        }
      );
    }

    // Pattern 4: 전과목 킬러 지문 소환
    if (cycle === 3 && subTick % 20 === 0) {
      const text = EXAM_PASSAGES[Math.floor(Math.random() * EXAM_PASSAGES.length)];
      const a = Math.random() * Math.PI * 2;
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a) * 5,
        vy: Math.sin(a) * 5,
        radius: 22,
        label: text,
        color: '#fff3e0',
        textColor: '#d84315',
        type: 'passage'
      });
      this.audio.playBossShoot();
    }

    // Pattern 5: 감시 카메라 3방향 삼각 포위망
    if (this.time % 540 === 150 && this.surveillanceCameras.length === 0) {
      this.addPopupText(this.boss.x, this.boss.y - 60, "⚠️ 감시 카메라 삼각 포위망 전개!", "#ff9100", 22);
      this.spawnSurveillanceCamera(this.width * 0.2, this.height * 0.25);
      this.spawnSurveillanceCamera(this.width * 0.8, this.height * 0.25);
      this.spawnSurveillanceCamera(this.width * 0.5, this.height * 0.45);
    }
  }

  bossAttackPhase4() {
    // PHASE 4: TRIPLE ACCEL (불수능 전용: Brain + Heart + Purple Void Singularity)
    const cycle = Math.floor(this.time / 45) % 4;
    const subTick = this.time % 45;

    // Pulse Ring Every 2.0s (트리플 공허 박동 파동)
    if (this.time % 100 === 0) {
      this.audio.playHeartBeat();
      this.screenShake = 15;
      this.createShockwave(this.boss.x, this.boss.y, '#d500f9', 450, 7);
      this.createShockwave(this.boss.x, this.boss.y, '#00f0ff', 350, 6);
      this.addPopupText(this.boss.x, this.boss.y - 85, "트리플 공허 파동!", "#d500f9", 26);

      // Expanding 3-color bullet vortex
      for (let i = 0; i < 27; i++) {
        const a = (i * Math.PI * 2) / 27;
        const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff3d00');
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 5.2,
          vy: Math.sin(a) * 5.2,
          radius: 11,
          color: col,
          glow: '#fff',
          type: 'triple'
        });
      }
    }

    // Pattern 1: 초소형 감시 카메라 4방향 전방위 레이저 격자
    if (this.time % 420 === 120 && this.surveillanceCameras.length === 0) {
      this.addPopupText(this.boss.x, this.boss.y - 60, "🚨 4방향 감시 카메라 레이저 격자 가동!", "#e040fb", 22);
      this.spawnSurveillanceCamera(this.width * 0.15, this.height * 0.22);
      this.spawnSurveillanceCamera(this.width * 0.85, this.height * 0.22);
      this.spawnSurveillanceCamera(this.width * 0.15, this.height * 0.65);
      this.spawnSurveillanceCamera(this.width * 0.85, this.height * 0.65);
    }

    // Pattern 2: 삼위일체 나선 탄막 (Spiral Tri-Element Barrage)
    if (cycle === 0 && subTick % 7 === 0) {
      const a = (this.time * 0.16);
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a) * 7.5,
        vy: Math.sin(a) * 7.5,
        radius: 12,
        color: '#00f0ff',
        glow: '#0077ff',
        type: 'brain'
      });
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a + (Math.PI * 2) / 3) * 7.5,
        vy: Math.sin(a + (Math.PI * 2) / 3) * 7.5,
        radius: 12,
        color: '#ff5722',
        glow: '#ff0000',
        type: 'heart'
      });
      this.bossBullets.push({
        x: this.boss.x,
        y: this.boss.y,
        vx: Math.cos(a + (Math.PI * 4) / 3) * 7.5,
        vy: Math.sin(a + (Math.PI * 4) / 3) * 7.5,
        radius: 12,
        color: '#d500f9',
        glow: '#aa00ff',
        type: 'triple'
      });
      this.audio.playBossShoot();
    }

    // Pattern 3: 보랏빛 허수 킬러문항 메테오 폭격
    if (cycle === 1 && subTick % 12 === 0) {
      const rx = Math.random() * this.width;
      const choice = CHOICES_TEXT[Math.floor(Math.random() * 5)];
      this.bossBullets.push({
        x: rx,
        y: -15,
        vx: (this.player.x - rx) * 0.02,
        vy: 7.5,
        radius: 22,
        label: choice,
        color: '#d500f9',
        glow: '#e040fb',
        type: 'meteor'
      });
      this.audio.playExplosion();
    }

    // Pattern 4: 순간이동 7단 논법 광폭화 저격
    if (cycle === 2 && subTick === 10) {
      this.teleportBossTo(
        this.width * 0.2 + Math.random() * this.width * 0.6,
        this.height * 0.18 + Math.random() * 0.22 * this.height,
        () => {
          const angle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
          for (let i = -4; i <= 4; i++) {
            const a = angle + i * 0.14;
            const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff4500');
            this.bossBullets.push({
              x: this.boss.x,
              y: this.boss.y,
              vx: Math.cos(a) * 9.5,
              vy: Math.sin(a) * 9.5,
              radius: 13,
              color: col,
              glow: '#fff',
              type: 'laser'
            });
          }
          this.audio.playLaser();
          this.screenShake = 11;
        }
      );
    }

    // Pattern 5: 심연의 수능 지문 폭풍
    if (cycle === 3 && subTick % 16 === 0) {
      const text = EXAM_PASSAGES[Math.floor(Math.random() * EXAM_PASSAGES.length)];
      this.bossBullets.push({
        x: Math.random() * this.width,
        y: -10,
        vx: (Math.random() - 0.5) * 3,
        vy: 6.5,
        radius: 24,
        label: text,
        color: '#f3e5f5',
        textColor: '#4a148c',
        type: 'passage'
      });
      this.audio.playBossShoot();
    }
  }

  bossAttackPhase5() {
    // FINAL PHASE 5: BRAIN FULL ACCEL & 리트냥이 (LEET CAT) SUPREME BATTLE
    const cycle = Math.floor(this.time / 45) % 4;
    const subTick = this.time % 45;

    // Periodic Divine Golden Pulse (1.6s마다 브레인 풀악셀 황금 심연 파동)
    if (this.time % 80 === 0) {
      this.audio.playHeartBeat();
      this.screenShake = 16;
      this.createShockwave(this.boss.x, this.boss.y, '#ffd700', 500, 8);
      this.createShockwave(this.boss.x, this.boss.y, '#ffffff', 380, 6);
      this.addPopupText(this.boss.x, this.boss.y - 85, "✨ 브레인 풀악셀 황금 파동!", "#ffd700", 28);

      // Expanding 32-way holy golden paw bullet vortex
      for (let i = 0; i < 32; i++) {
        const a = (i * Math.PI * 2) / 32;
        const col = (i % 2 === 0) ? '#ffd700' : '#ffffff';
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 5.8,
          vy: Math.sin(a) * 5.8,
          radius: 12,
          color: col,
          glow: '#ffea00',
          label: '🐾',
          type: 'catpaw'
        });
      }
    }

    // Pattern 1: 🐾 냥냥 젤리 펀치 & 삼단 스크래치 난무 (3단 쾌속 발톱 참격)
    if (cycle === 0 && subTick % 10 === 0) {
      const step = Math.floor(subTick / 10);
      const labels = ['냥!', '냥냥!', '냥냥냥! 🐾'];
      const text = labels[step % 3];
      const targetAngle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);
      
      this.addPopupText(this.boss.x + (Math.random() - 0.5) * 50, this.boss.y - 60, text, '#ffd700', 22);
      this.audio.playBossShoot();

      // Sweeping claw slash fan (5 claw blades)
      for (let k = -2; k <= 2; k++) {
        const a = targetAngle + k * 0.16;
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(a) * 8.5,
          vy: Math.sin(a) * 8.5,
          radius: 14,
          color: '#ffd700',
          glow: '#fff',
          label: '⚡',
          type: 'catclaw'
        });
      }
    }

    // Pattern 2: 🐟 츄르(Churu) 마약 캣닢 유혹 & 16방향 냥발 폭풍
    if (cycle === 1 && subTick === 12) {
      this.addPopupText(this.boss.x, this.boss.y - 75, "🐟 츄르 & 캣닢 유혹 투척! 🐾", "#ff9800", 24);
      this.audio.playExplosion();

      // Launch 3 bouncing Churu treats across the field
      for (let c = -1; c <= 1; c++) {
        const tx = this.player.x + c * 140;
        const ty = this.player.y + (Math.random() - 0.5) * 80;
        const angle = Math.atan2(ty - this.boss.y, tx - this.boss.x);
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(angle) * 6.5,
          vy: Math.sin(angle) * 6.5,
          radius: 18,
          label: c === 0 ? '🐟[특급츄르]' : '🌿[마약캣닢]',
          color: '#ff9800',
          glow: '#ffd700',
          type: 'churu'
        });
      }

      // Simultaneously burst a 16-way radial paw ring
      for (let p = 0; p < 16; p++) {
        const pa = (p * Math.PI * 2) / 16;
        this.bossBullets.push({
          x: this.boss.x,
          y: this.boss.y,
          vx: Math.cos(pa) * 5.2,
          vy: Math.sin(pa) * 5.2,
          radius: 12,
          label: '🐾',
          color: '#ffea00',
          glow: '#fff',
          type: 'catpaw'
        });
      }
    }

    // Pattern 3: 📜 법전 난무 & 냥냥 판례 메테오 (LEET 최강 법전 낙하)
    if (cycle === 2 && subTick % 11 === 0) {
      const codebooks = ['[민법전]', '[형법전]', '[헌법전]', '[냥법전]', '[로스쿨판례]'];
      const chosen = codebooks[Math.floor(Math.random() * codebooks.length)];
      const rx = Math.random() * this.width;

      this.bossBullets.push({
        x: rx,
        y: -15,
        vx: (this.player.x - rx) * 0.022,
        vy: 8.2,
        radius: 26,
        label: chosen,
        color: '#ffd700',
        textColor: '#000000',
        glow: '#ffffff',
        type: 'codebook'
      });
      this.audio.playExplosion();
    }

    // Pattern 4: ⚡ 광속 냥냥 텔레포트 7단 냥냥권 기습 (Hyperspeed Cat Pounce)
    if (cycle === 3 && subTick === 10) {
      // Teleport close to or behind player
      const destX = Math.max(60, Math.min(this.width - 60, this.player.x + (Math.random() < 0.5 ? -130 : 130)));
      const destY = Math.max(80, Math.min(this.height * 0.55, this.player.y - 120));

      this.teleportBossTo(
        destX,
        destY,
        () => {
          this.addPopupText(this.boss.x, this.boss.y - 70, "⚡ 냐옹~! 광속 냥냥권 기습! 🐾", "#ffd700", 25);
          const baseAngle = Math.atan2(this.player.y - this.boss.y, this.player.x - this.boss.x);

          // 7-Fold Golden Beam Laser Barrage
          for (let i = -3; i <= 3; i++) {
            const a = baseAngle + i * 0.12;
            this.bossBullets.push({
              x: this.boss.x,
              y: this.boss.y,
              vx: Math.cos(a) * 11.5,
              vy: Math.sin(a) * 11.5,
              radius: 11,
              color: '#ffd700',
              glow: '#ffffff',
              label: '🐾',
              type: 'catpaw'
            });
          }
          this.audio.playLaser();
          this.screenShake = 14;
        }
      );
    }
  }

  bossAttackPhase6() {
    // FINAL PHASE 6: PERFECT READING (절대지성 각성 · 궁극기 파괴 상태)
    const isFinal = !!this.perfectFinalMode;
    const cycle = Math.floor(this.time / (isFinal ? 44 : 50)) % 4;
    const subTick = this.time % (isFinal ? 44 : 50);
    const b = this.boss;
    const p = this.player;
    const bounce = isFinal ? 1 : 0;

    if (this.bossBullets.length >= 165) return;

    // Periodic White-Silver Perfect Reading Pulse (every 90f; fewer bullets in Final Mode, 1 wall bounce)
    if (this.time % 90 === 0) {
      this.audio.playHeartBeat();
      this.screenShake = 12;
      this.createShockwave(b.x, b.y, isFinal ? '#ff8a80' : '#ffffff', 420, 8);
      this.addPopupText(b.x, b.y - 80, isFinal ? '📖 최종 독해: 도탄 파동!' : '📖 퍼팩트 리딩: 완전 독해!', isFinal ? '#ff8a80' : '#ffffff', 26);

      const count = isFinal ? 10 : 18;
      const spd = isFinal ? 6.1 : 5.6;
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count + this.time * 0.02;
        this.bossBullets.push({
          x: b.x,
          y: b.y + b.hoverHeight,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          radius: 9,
          color: i % 2 === 0 ? '#ffffff' : '#b0bec5',
          glow: '#e0f7fa',
          bouncesLeft: bounce,
          type: 'normal'
        });
      }
    }

    // Pattern 1 (Cycle 0): Rotating White Rune Spiral (4 arms -> 2 symmetric arms in Final Mode + bounce)
    if (cycle === 0 && subTick % (isFinal ? 10 : 8) === 0) {
      this.audio.playBossShoot();
      const baseAngle = this.time * 0.14;
      const arms = isFinal ? 2 : 4;
      for (let arm = 0; arm < arms; arm++) {
        const a = baseAngle + (arm * Math.PI * 2) / arms;
        this.bossBullets.push({
          x: b.x,
          y: b.y + b.hoverHeight,
          vx: Math.cos(a) * (isFinal ? 6.0 : 5.8),
          vy: Math.sin(a) * (isFinal ? 6.0 : 5.8),
          radius: 8,
          color: arm % 2 === 0 ? '#ffffff' : '#80deea',
          glow: '#ffffff',
          bouncesLeft: bounce,
          type: 'normal'
        });
      }
      if (subTick === 20 || subTick === 24) {
        const aim = Math.atan2(p.y - (b.y + b.hoverHeight), p.x - b.x);
        const offsets = isFinal ? [-0.14, 0.14] : [-0.18, 0, 0.18];
        for (const off of offsets) {
          this.bossBullets.push({
            x: b.x, y: b.y + b.hoverHeight,
            vx: Math.cos(aim + off) * 7.6,
            vy: Math.sin(aim + off) * 7.6,
            radius: 10, color: '#ffffff', glow: '#00e5ff', bouncesLeft: bounce, type: 'meteor'
          });
        }
      }
    }

    // Pattern 2 (Cycle 1): Sequential Multi-Laser Surveillance Cameras (2 reflected lasers in Final Mode!)
    if (cycle === 1) {
      const fireTicks = isFinal ? [8, 24] : [6, 16, 26, 36];
      if (fireTicks.includes(subTick) && this.surveillanceCameras.length < 8) {
        if (subTick === fireTicks[0]) {
          this.addPopupText(b.x, b.y - 65, isFinal ? '🔦 반사 정밀 레이저 전개!' : '🔦 순차 정밀 레이저 조준!', isFinal ? '#ff8a80' : '#ffffff', 22);
        }
        const idx = fireTicks.indexOf(subTick);
        const camPositions = [
          { x: Math.max(70, this.width * 0.16), y: Math.max(110, this.height * 0.24) },
          { x: Math.min(this.width - 70, this.width * 0.84), y: Math.max(110, this.height * 0.24) },
          { x: Math.max(70, this.width * 0.14), y: this.height * 0.52 },
          { x: Math.min(this.width - 70, this.width * 0.86), y: this.height * 0.52 }
        ];
        const pos = camPositions[idx % camPositions.length];
        this.spawnSurveillanceCamera(pos.x, pos.y);
      }
      if (subTick % 16 === 0) {
        const ang = Math.atan2(p.y - (b.y + b.hoverHeight), p.x - b.x);
        const fan = isFinal ? [-1, 0, 1] : [-2, -1, 0, 1, 2];
        for (const k of fan) {
          const a = ang + k * 0.18;
          this.bossBullets.push({
            x: b.x, y: b.y + b.hoverHeight,
            vx: Math.cos(a) * 7.2, vy: Math.sin(a) * 7.2,
            radius: 9, color: '#ffffff', glow: '#b0bec5', bouncesLeft: bounce, type: 'normal'
          });
        }
      }
    }

    // Pattern 3 (Cycle 2): Pause-and-Snap Homing "정답 추적탄" (5 -> 3 in Final Mode)
    if (cycle === 2 && subTick === 12) {
      this.addPopupText(b.x, b.y - 65, '⚡ 필연적 귀결: 추론 추적!', '#e0f7fa', 20);
      const count = isFinal ? 3 : 5;
      for (let i = 0; i < count; i++) {
        const a = Math.PI * 0.2 + (i / Math.max(1, count - 1)) * Math.PI * 0.6;
        this.bossBullets.push({
          x: b.x,
          y: b.y + b.hoverHeight,
          vx: Math.cos(a) * 4.5,
          vy: Math.sin(a) * 4.5,
          radius: 9,
          color: '#ffffff',
          glow: '#00e5ff',
          type: 'boomerang',
          boomState: 'OUT',
          boomTimer: 30,
          bouncesLeft: bounce,
          turnSign: (i % 2 === 0 ? 1 : -1) * 0.4
        });
      }
    }

    // Pattern 4 (Cycle 3): Teleport Strike OR Collapsing White Ring with Safe Gap
    if (cycle === 3 && subTick === 15) {
      if (Math.random() < 0.55) {
        const side = Math.random() < 0.5 ? -1 : 1;
        const destX = Math.max(100, Math.min(this.width - 100, p.x + side * 230));
        const destY = Math.max(110, Math.min(this.height * 0.48, p.y - 130));
        this.teleportBossTo(destX, destY, () => {
          this.addPopupText(b.x, b.y - 70, '📖 절대 독해 섬광!', '#ffffff', 24);
          const aim = Math.atan2(p.y - b.y, p.x - b.x);
          const half = isFinal ? 2 : 3;
          for (let k = -half; k <= half; k++) {
            const a = aim + k * 0.14;
            this.bossBullets.push({
              x: b.x, y: b.y,
              vx: Math.cos(a) * 9.5, vy: Math.sin(a) * 9.5,
              radius: 9, color: '#ffffff', glow: '#80deea', bouncesLeft: bounce, type: 'normal'
            });
          }
          this.audio.playLaser();
          this.screenShake = 10;
        });
      } else {
        const ringCount = isFinal ? 10 : 14;
        const gap = Math.floor(Math.random() * ringCount);
        const r = 240;
        for (let i = 0; i < ringCount; i++) {
          if (i === gap || i === (gap + 1) % ringCount) continue;
          const ang = (Math.PI * 2 * i) / ringCount;
          const sx = Math.max(20, Math.min(this.width - 20, p.x + Math.cos(ang) * r));
          const sy = Math.max(60, Math.min(this.height - 60, p.y + Math.sin(ang) * r));
          const toP = Math.atan2(p.y - sy, p.x - sx);
          this.bossBullets.push({
            x: sx, y: sy,
            vx: Math.cos(toP) * 3.9, vy: Math.sin(toP) * 3.9,
            radius: 8, color: '#ffffff', glow: '#b0bec5', bouncesLeft: bounce, type: 'normal'
          });
        }
      }
    }
  }

  // ============================================================================
  // SURVEILLANCE CAMERAS (2페이즈부터 소환되는 초소형 감시 카메라)
  // ============================================================================
  pointToSegmentDist(px, py, x1, y1, x2, y2) {
    const ldx = x2 - x1;
    const ldy = y2 - y1;
    const lenSq = ldx * ldx + ldy * ldy || 1;
    const t = Math.max(0, Math.min(1, ((px - x1) * ldx + (py - y1) * ldy) / lenSq));
    return Math.hypot(px - (x1 + t * ldx), py - (y1 + t * ldy));
  }

  computeReflectedRay(ox, oy, angle) {
    let dx = Math.cos(angle);
    let dy = Math.sin(angle);
    if (Math.abs(dx) < 1e-5) dx = 1e-5;
    if (Math.abs(dy) < 1e-5) dy = 1e-5;
    const tx = dx > 0 ? (this.width - ox) / dx : -ox / dx;
    const ty = dy > 0 ? (this.height - oy) / dy : -oy / dy;
    const tHit = Math.max(10, Math.min(tx, ty));
    const hx = ox + dx * tHit;
    const hy = oy + dy * tHit;
    const rdx = tx <= ty ? -dx : dx;
    const rdy = ty < tx ? -dy : dy;
    return { hx, hy, ex: hx + rdx * 1400, ey: hy + rdy * 1400 };
  }

  spawnSurveillanceCamera(targetX, targetY) {
    this.surveillanceCameras.push({
      x: this.boss.x,
      y: this.boss.y,
      targetX,
      targetY,
      state: 'SPAWN',
      timer: 0,
      aimAngle: 0,
      lockedAngle: 0,
      reflect: this.phase === 6 && !!this.perfectFinalMode
    });
  }

  // ============================================================================
  // 부정 시험 (CHEAT) GIMMICK SYSTEM (6 Gimmicks, Zero-Lag Canvas Rendering)
  // ============================================================================
  updateCheatExamGimmicks() {
    const ce = this.cheatExam;
    const p = this.player;
    const b = this.boss;

    // 1. Risk Meter passive tension & decay, plus 100% Alert Mode ("일제 점검")
    // Attacking/fighting slowly builds exam tension (+0.025/frame), otherwise slow decay (-0.01/frame)
    const isAttacking = (this.autoAim && !this.boss.isCutsceneLocked) || this.isActionActive('attack');
    if (isAttacking && !ce.alertMode) {
      ce.riskLevel = Math.min(100, ce.riskLevel + 0.025);
    } else {
      ce.riskLevel = Math.max(0, ce.riskLevel - 0.01);
    }
    if (ce.riskLevel >= 100 && !ce.alertMode) {
      ce.alertMode = true;
      ce.alertTimer = 240; // 4 seconds
      p.isParrying = false;
      p.parryTimer = 0;
      this.screenShake = 18;
      this.triggerFlash(0.45);
      this.addPopupText(this.width / 2, this.height * 0.35, "🚨 일제 점검 발동! (4초간 패링 불가!)", "#ff1744", 28);
    }
    if (ce.damageBuffTimer > 0) ce.damageBuffTimer--;

    if (ce.alertMode) {
      ce.alertTimer--;
      // Extreme concentric ring bullets every 24 frames (capped for zero lag)
      if (ce.alertTimer % 24 === 0 && this.bossBullets.length < 160) {
        const count = 8;
        const gapIdx = Math.floor(Math.random() * count);
        const ringR = 230;
        for (let i = 0; i < count; i++) {
          if (i === gapIdx) continue;
          const angle = (Math.PI * 2 * i) / count + this.time * 0.03;
          const sx = Math.max(20, Math.min(this.width - 20, p.x + Math.cos(angle) * ringR));
          const sy = Math.max(60, Math.min(this.height - 60, p.y + Math.sin(angle) * ringR));
          const toPlayer = Math.atan2(p.y - sy, p.x - sx);
          this.bossBullets.push({
            x: sx,
            y: sy,
            vx: Math.cos(toPlayer) * 3.6,
            vy: Math.sin(toPlayer) * 3.6,
            radius: 7,
            color: '#ff1744',
            type: 'normal'
          });
        }
      }
      if (ce.alertTimer <= 0) {
        ce.alertMode = false;
        ce.riskLevel = 50;
        this.addPopupText(this.width / 2, this.height * 0.35, "일제 점검 종료 (의심도 50%)", "#ffab00", 20);
      }
    } else if (ce.riskLevel >= 50 && this.time % 90 === 0 && this.bossBullets.length < 130) {
      // Risk >= 50%: increased boss attack density
      const baseAngle = Math.atan2(p.y - b.y, p.x - b.x);
      for (let k = -2; k <= 2; k++) {
        const a = baseAngle + k * 0.22;
        this.bossBullets.push({
          x: b.x,
          y: b.y + b.hoverHeight,
          vx: Math.cos(a) * 4.5,
          vy: Math.sin(a) * 4.5,
          radius: 7,
          color: '#ff5252',
          type: 'normal'
        });
      }
    }

    // 2. Proctor Patrol ("감독관 순찰")
    if (ce.proctorAlertTimer > 0) ce.proctorAlertTimer--;
    if (!ce.proctorActive) {
      ce.proctorSpawnTimer--;
      if (ce.proctorSpawnTimer <= 0) {
        ce.proctorActive = true;
        ce.proctorDir = Math.random() < 0.5 ? 1 : -1;
        ce.proctorX = ce.proctorDir === 1 ? -40 : this.width + 40;
        ce.proctorY = this.height * (0.45 + Math.random() * 0.28);
        ce.proctorDetectTimer = 0;
        this.addPopupText(this.width / 2, this.height * 0.3, "🕵️ 감독관 순찰 시작!", "#ffab00", 22);
      }
    } else {
      ce.proctorX += ce.proctorDir * 1.4;
      const py = ce.proctorY || this.height * 0.55;
      const dx = p.x - ce.proctorX;
      const dy = p.y - py;
      const dist = Math.hypot(dx, dy);
      const facingAngle = ce.proctorDir === 1 ? 0 : Math.PI;
      const angleToPlayer = Math.atan2(dy, dx);
      let angleDiff = Math.abs(angleToPlayer - facingAngle);
      if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;

      if (dist <= 220 && angleDiff <= Math.PI / 3 && ce.proctorAlertTimer <= 0) {
        ce.proctorDetectTimer++;
        if (ce.proctorDetectTimer >= 30) {
          ce.proctorDetectTimer = 0;
          ce.proctorAlertTimer = 90;
          ce.slowActive = true;
          ce.slowTimer = Math.max(ce.slowTimer, 150); // 2.5s slow
          ce.riskLevel = Math.min(100, ce.riskLevel + 20);
          this.screenShake = 8;
          this.addPopupText(p.x, p.y - 35, "👀 발각! 이동속도 감소 & 의심도 +20%", "#ff1744", 22);
        }
      } else {
        ce.proctorDetectTimer = Math.max(0, ce.proctorDetectTimer - 1);
      }

      if ((ce.proctorDir === 1 && ce.proctorX > this.width + 80) ||
          (ce.proctorDir === -1 && ce.proctorX < -80)) {
        ce.proctorActive = false;
        ce.proctorSpawnTimer = 1080; // ~18s
      }
    }

    // 3. Noise Wave ("소음 간섭 파동")
    ce.noiseCooldown--;
    if (ce.noiseCooldown <= 0) {
      ce.noiseCooldown = 600; // ~10s
      if (ce.noiseWaves.length < 4) {
        ce.noiseWaves.push({
          x: b.x,
          y: b.y + b.hoverHeight,
          radius: 20,
          maxR: 420,
          hitPlayer: false
        });
      }
    }
    if (ce.freezeTimer > 0) ce.freezeTimer--;
    for (let i = ce.noiseWaves.length - 1; i >= 0; i--) {
      const w = ce.noiseWaves[i];
      w.radius += 2.6;
      if (!w.hitPlayer) {
        const dist = Math.hypot(p.x - w.x, p.y - w.y);
        if (Math.abs(dist - w.radius) < 16) {
          w.hitPlayer = true;
          if (ce.slowActive) {
            ce.freezeTimer = 60; // 1s freeze on 2x stack
            this.addPopupText(p.x, p.y - 35, "🧊 소음 중첩! 1초 정지!", "#80d8ff", 22);
          } else {
            ce.slowActive = true;
            ce.slowTimer = Math.max(ce.slowTimer, 90); // 1.5s slow
            this.addPopupText(p.x, p.y - 35, "🔇 소음 간섭! 이동 감속", "#b388ff", 20);
          }
        }
      }
      if (w.radius >= w.maxR) ce.noiseWaves.splice(i, 1);
    }

    // 4. Inversion Zone ("정답 역전 구역")
    ce.invertZoneCooldown--;
    if (ce.invertZoneCooldown <= 0) {
      ce.invertZoneCooldown = 900; // ~15s
      const count = Math.random() < 0.5 ? 2 : 3;
      for (let k = 0; k < count && ce.invertZones.length < 3; k++) {
        ce.invertZones.push({
          x: 110 + Math.random() * Math.max(100, this.width - 220),
          y: this.height * (0.38 + Math.random() * 0.42),
          radius: 72,
          timer: 480 // 8s
        });
      }
      this.addPopupText(this.width / 2, this.height * 0.25, "⛔ 부정 구역 생성! (패링 반사 무효화)", "#ff5252", 20);
    }
    ce.inInvertZone = false;
    for (let i = ce.invertZones.length - 1; i >= 0; i--) {
      const z = ce.invertZones[i];
      z.timer--;
      if (Math.hypot(p.x - z.x, p.y - z.y) <= z.radius) {
        ce.inInvertZone = true;
      }
      if (z.timer <= 0) ce.invertZones.splice(i, 1);
    }

    // 5. Cheating Zone ("커닝 특권 존")
    if (!ce.cheatZone) {
      ce.inCheatZone = false;
      ce.cheatZoneCooldown--;
      if (ce.cheatZoneCooldown <= 0) {
        ce.cheatZoneCooldown = 1200; // ~20s
        ce.cheatZone = {
          x: 120 + Math.random() * Math.max(100, this.width - 240),
          y: this.height * (0.42 + Math.random() * 0.36),
          radius: 62,
          timer: 360, // 6s
          wasInside: false
        };
        this.addPopupText(ce.cheatZone.x, ce.cheatZone.y - 75, "★ 커닝 특권 존! (화력 2배 / 궁 3배)", "#ffd700", 20);
      }
    } else {
      const cz = ce.cheatZone;
      cz.timer--;
      const inside = Math.hypot(p.x - cz.x, p.y - cz.y) <= cz.radius;
      if (inside) {
        cz.wasInside = true;
        ce.inCheatZone = true;
      } else {
        if (ce.inCheatZone) {
          // Left zone after entering
          ce.riskLevel = Math.min(100, ce.riskLevel + 15);
          this.addPopupText(p.x, p.y - 30, "⚠️ 특권 존 이탈! 의심도 +15%", "#ffab00", 19);
        }
        ce.inCheatZone = false;
      }
      if (cz.timer <= 0) {
        if (cz.wasInside && inside) {
          ce.riskLevel = Math.min(100, ce.riskLevel + 15);
          this.addPopupText(p.x, p.y - 30, "⚠️ 특권 존 종료! 의심도 +15%", "#ffab00", 19);
        }
        ce.inCheatZone = false;
        ce.cheatZone = null;
      }
    }

    // 6. Answer Flip Alert ("답안지 뒤집기 경보")
    if (ce.flipWarningTimer > 0) {
      ce.flipWarningTimer--;
      if (ce.flipWarningTimer <= 0) {
        ce.flipActive = true;
        ce.flipTimer = 300; // 5s
        this.addPopupText(this.width / 2, this.height * 0.32, "🔄 답안지 역전! 탄막 좌우 반전!", "#00e5ff", 24);
      }
    } else if (ce.flipActive) {
      ce.flipTimer--;
      if (ce.flipTimer <= 0) {
        ce.flipActive = false;
      }
    } else {
      ce.flipCooldown--;
      if (ce.flipCooldown <= 0) {
        ce.flipCooldown = 1200; // ~20s
        ce.flipWarningTimer = 90; // 1.5s warning
        this.addPopupText(this.width / 2, this.height * 0.32, "⚠️ 답안지 역전 임박!", "#ffab00", 24);
      }
    }

    // 7. OMR Marking Check ("📝 OMR 체크!" — Step in to heal & lower risk, or take damage on timeout!)
    if (!ce.omrZone) {
      ce.omrCooldown--;
      if (ce.omrCooldown <= 0) {
        ce.omrCooldown = 900; // ~15s
        ce.omrZone = {
          x: 110 + Math.random() * Math.max(100, this.width - 220),
          y: this.height * (0.42 + Math.random() * 0.36),
          radius: 62,
          timer: 270, // 4.5s
          maxTimer: 270
        };
        this.addPopupText(ce.omrZone.x, ce.omrZone.y - 75, "📝 OMR 체크! 원 안으로 이동!", "#00e676", 21);
      }
    } else {
      const oz = ce.omrZone;
      oz.timer--;
      if (Math.hypot(p.x - oz.x, p.y - oz.y) <= oz.radius) {
        p.hp = Math.min(p.maxHp, p.hp + 15);
        ce.riskLevel = Math.max(0, ce.riskLevel - 15);
        ce.damageBuffTimer = 360; // 6s 3x damage buff
        this.addPopupText(oz.x, oz.y - 25, "📝 OMR 완료! HP+15 / 의심도-15% / 🔥데미지 3배!", "#00e676", 22);
        this.createShockwave(oz.x, oz.y, '#00e676', 120, 8);
        ce.omrZone = null;
      } else if (oz.timer <= 0) {
        this.playerTakeDamage(18);
        ce.riskLevel = Math.min(100, ce.riskLevel + 15);
        this.addPopupText(p.x, p.y - 45, "❌ OMR 미제출! -18 HP / 의심도 +15%", "#ff1744", 22);
        ce.omrZone = null;
      }
    }

    // 8. Surprise Freeze Inspection ("🚨 불시 검문: 정지!" — Stay still to heal, move = take damage!)
    if (ce.inspectHitCooldown > 0) ce.inspectHitCooldown--;
    if (ce.inspectState === 'IDLE') {
      ce.inspectCooldown--;
      if (ce.inspectCooldown <= 0) {
        ce.inspectCooldown = 1320; // ~22s
        ce.inspectState = 'WARN';
        ce.inspectTimer = 90; // 1.5s warning
        ce.inspectFailed = false;
        this.addPopupText(this.width / 2, this.height * 0.24, "🚨 불시 검문! 1.5초 후 움직이지 마라!", "#ffab00", 24);
      }
    } else if (ce.inspectState === 'WARN') {
      ce.inspectTimer--;
      if (ce.inspectTimer <= 0) {
        ce.inspectState = 'CHECK';
        ce.inspectTimer = 72; // 1.2s freeze check
        ce.inspectLastX = p.x;
        ce.inspectLastY = p.y;
        this.addPopupText(this.width / 2, this.height * 0.24, "🛑 정지! 움직이면 발각!", "#ff1744", 28);
      }
    } else if (ce.inspectState === 'CHECK') {
      ce.inspectTimer--;
      const moved = Math.hypot(p.x - ce.inspectLastX, p.y - ce.inspectLastY);
      if (moved > 2.0 && ce.inspectHitCooldown <= 0) {
        ce.inspectFailed = true;
        ce.inspectHitCooldown = 45;
        ce.inspectLastX = p.x;
        ce.inspectLastY = p.y;
        this.playerTakeDamage(15);
        ce.riskLevel = Math.min(100, ce.riskLevel + 15);
        this.addPopupText(p.x, p.y - 40, "🚨 움직임 발각! -15 HP / 의심도 +15%", "#ff1744", 22);
      }
      if (ce.inspectTimer <= 0) {
        if (!ce.inspectFailed) {
          p.hp = Math.min(p.maxHp, p.hp + 10);
          ce.riskLevel = Math.max(0, ce.riskLevel - 20);
          ce.damageBuffTimer = 360; // 6s 3x damage buff
          this.addPopupText(p.x, p.y - 35, "✅ 검문 통과! HP+10 / 의심도-20% / 🔥데미지 3배!", "#69f0ae", 22);
        }
        ce.inspectState = 'IDLE';
      }
    }

    // 9. Focus Recovery Orb ("💊 각성 드링크" — Player healing & stamina/risk recovery)
    if (!ce.healOrb) {
      ce.healOrbCooldown--;
      if (ce.healOrbCooldown <= 0) {
        ce.healOrbCooldown = 1080; // ~18s
        ce.healOrb = {
          x: 100 + Math.random() * Math.max(100, this.width - 200),
          y: this.height * (0.45 + Math.random() * 0.35),
          radius: 18,
          timer: 480 // 8s
        };
      }
    } else {
      const ho = ce.healOrb;
      ho.timer--;
      if (Math.hypot(p.x - ho.x, p.y - ho.y) <= p.radius + ho.radius + 8) {
        p.hp = Math.min(p.maxHp, p.hp + 12);
        p.stamina = Math.min(p.maxStamina, p.stamina + 30);
        ce.riskLevel = Math.max(0, ce.riskLevel - 10);
        ce.damageBuffTimer = 360; // 6s 3x damage buff
        this.addPopupText(ho.x, ho.y - 25, "💊 집중력 회복! HP+12 / 🔥데미지 3배!", "#69f0ae", 21);
        this.createShockwave(ho.x, ho.y, '#69f0ae', 90, 6);
        ce.healOrb = null;
      } else if (ho.timer <= 0) {
        ce.healOrb = null;
      }
    }

    // 10. OMR Marking Scan ("📑 OMR 마킹 스캔" — 5 horizontal lanes, 1 safe answer lane!)
    if (ce.bossGroggyTimer > 0) ce.bossGroggyTimer--;
    if (!ce.omrScan) {
      ce.omrScanCooldown--;
      if (ce.omrScanCooldown <= 0) {
        ce.omrScanCooldown = 1080; // ~18s
        const laneCount = 5;
        const safeIdx = Math.floor(Math.random() * laneCount);
        const topY = this.height * 0.34;
        const laneH = (this.height * 0.56) / laneCount;
        const lanes = [];
        for (let i = 0; i < laneCount; i++) {
          lanes.push({ y: topY + i * laneH, h: laneH });
        }
        ce.omrScan = { lanes, safeIdx, state: 'WARN', timer: 90, hitCooldown: 0 };
        this.addPopupText(this.width / 2, this.height * 0.28, `📑 OMR 스캔! 정답 ${safeIdx + 1}번 줄로 회피!`, '#00e5ff', 22);
      }
    } else {
      const scan = ce.omrScan;
      if (scan.hitCooldown > 0) scan.hitCooldown--;
      scan.timer--;
      if (scan.state === 'WARN' && scan.timer <= 0) {
        scan.state = 'FIRE';
        scan.timer = 36; // 0.6s active beam
        this.screenShake = 8;
      } else if (scan.state === 'FIRE') {
        for (let i = 0; i < scan.lanes.length; i++) {
          if (i === scan.safeIdx) continue;
          const lane = scan.lanes[i];
          if (p.y >= lane.y && p.y <= lane.y + lane.h && scan.hitCooldown <= 0 && !p.isInvulnerable && ce.inspectState !== 'CHECK') {
            scan.hitCooldown = 30;
            this.playerTakeDamage(14);
            ce.riskLevel = Math.min(100, ce.riskLevel + 8);
          }
        }
        if (scan.timer <= 0) ce.omrScan = null;
      }
    }

    // 11. Elimination Wall ("✂️ 소거법 압박" — Shrinking red side walls)
    if (!ce.elimWall) {
      ce.elimWallCooldown--;
      if (ce.elimWallCooldown <= 0) {
        ce.elimWallCooldown = 1560; // ~26s
        ce.elimWall = {
          progress: 0, // 0 -> 1 over 210f
          holdTimer: 90,
          maxWidth: this.width * 0.28,
          hitCooldown: 0
        };
        this.addPopupText(this.width / 2, this.height * 0.28, '✂️ 소거법 압박! 중앙으로 모여라!', '#ff5252', 22);
      }
    } else {
      const ew = ce.elimWall;
      if (ew.hitCooldown > 0) ew.hitCooldown--;
      if (ew.progress < 1) {
        ew.progress = Math.min(1, ew.progress + 1 / 210);
      } else {
        ew.holdTimer--;
      }
      const wallW = ew.maxWidth * ew.progress;
      if ((p.x - p.radius < wallW || p.x + p.radius > this.width - wallW) && ew.hitCooldown <= 0 && !p.isInvulnerable && ce.inspectState !== 'CHECK') {
        ew.hitCooldown = 45;
        this.playerTakeDamage(12);
        ce.riskLevel = Math.min(100, ce.riskLevel + 15);
        this.addPopupText(p.x, p.y - 30, '✂️ 오답 벽 접촉! 의심도 +15%', '#ff1744', 19);
      }
      if (ew.holdTimer <= 0) ce.elimWall = null;
    }

    // 12. Final 10s Rush ("⏳ 시험 종료 10초 전 러시" — Countdown + 3 aimed heavy bursts)
    if (ce.rushState === 'IDLE') {
      ce.rushCooldown--;
      if (ce.rushCooldown <= 0) {
        ce.rushCooldown = 1200; // ~20s
        ce.rushState = 'COUNT';
        ce.rushTimer = 90; // 1.5s countdown (3..2..1)
        ce.rushShots = 3;
      }
    } else if (ce.rushState === 'COUNT') {
      if (ce.rushTimer === 90) this.addPopupText(b.x, b.y - 70, '⏳ 종료 임박! 3...', '#ffab00', 24);
      else if (ce.rushTimer === 60) this.addPopupText(b.x, b.y - 70, '⏳ 2...', '#ff9100', 26);
      else if (ce.rushTimer === 30) this.addPopupText(b.x, b.y - 70, '⏳ 1... 발사!', '#ff1744', 28);
      ce.rushTimer--;
      if (ce.rushTimer <= 0) {
        ce.rushState = 'FIRE';
        ce.rushTimer = 1;
      }
    } else if (ce.rushState === 'FIRE') {
      ce.rushTimer--;
      if (ce.rushTimer <= 0) {
        if (this.bossBullets.length < 155) {
          const ang = Math.atan2(p.y - (b.y + b.hoverHeight), p.x - b.x);
          for (let k = -1; k <= 1; k++) {
            const a = ang + k * 0.14;
            this.bossBullets.push({
              x: b.x,
              y: b.y + b.hoverHeight,
              vx: Math.cos(a) * 6.2,
              vy: Math.sin(a) * 6.2,
              radius: 10,
              color: '#ff1744',
              glow: '#ffd600',
              type: 'meteor'
            });
          }
        }
        ce.rushShots--;
        if (ce.rushShots <= 0) ce.rushState = 'IDLE';
        else ce.rushTimer = 18;
      }
    }

    // 13. Answer Disruption Boomerang ("🌀 정답지 교란" — Pause & turn bullets)
    ce.boomerangCooldown--;
    if (ce.boomerangCooldown <= 0) {
      ce.boomerangCooldown = 840; // ~14s
      if (this.bossBullets.length < 145) {
        const count = 6;
        for (let i = 0; i < count; i++) {
          const a = (Math.PI * 0.25) + (i / (count - 1)) * (Math.PI * 0.5);
          this.bossBullets.push({
            x: b.x,
            y: b.y + b.hoverHeight,
            vx: Math.cos(a) * 4.2,
            vy: Math.sin(a) * 4.2,
            radius: 8,
            color: '#e040fb',
            glow: '#ffffff',
            type: 'boomerang',
            boomState: 'OUT',
            boomTimer: 35,
            turnSign: i % 2 === 0 ? 1 : -1
          });
        }
        this.addPopupText(b.x, b.y - 60, '🌀 정답지 교란!', '#e040fb', 20);
      }
    }

    // 14. Proctor Crossfire ("🔦 감독관 합동 포위" — Boss fans opposite proctor facing)
    if (ce.proctorActive) {
      ce.proctorCrossCooldown--;
      if (ce.proctorCrossCooldown <= 0) {
        ce.proctorCrossCooldown = 75;
        if (this.bossBullets.length < 145) {
          const baseAng = ce.proctorDir === 1 ? Math.PI * 0.72 : Math.PI * 0.28;
          for (let k = -2; k <= 2; k++) {
            const a = baseAng + k * 0.16;
            this.bossBullets.push({
              x: b.x,
              y: b.y + b.hoverHeight,
              vx: Math.cos(a) * 4.4,
              vy: Math.sin(a) * 4.4,
              radius: 7,
              color: '#ff9100',
              type: 'normal'
            });
          }
        }
      }
    } else {
      ce.proctorCrossCooldown = 30;
    }

    // 15. Silence Roulette Donut ("🔇 침묵의 룰렛" — Safe inner ring, outer bullet ring!)
    if (!ce.donutZone) {
      ce.donutCooldown--;
      if (ce.donutCooldown <= 0) {
        ce.donutCooldown = 1500; // ~25s
        const cx = Math.max(140, Math.min(this.width - 140, this.width * 0.5 + (Math.random() - 0.5) * 160));
        const cy = Math.max(220, Math.min(this.height - 150, this.height * 0.62));
        ce.donutZone = { x: cx, y: cy, radius: 92, timer: 132 }; // 2.2s
        this.addPopupText(cx, cy - 105, '🔇 침묵의 룰렛! 고리 안이 안전지대!', '#80d8ff', 21);
      }
    } else {
      const dz = ce.donutZone;
      dz.timer--;
      if (dz.timer === 60 && this.bossBullets.length < 145) {
        // Outer ring bursts inward around the safe zone
        const ringCount = 12;
        for (let i = 0; i < ringCount; i++) {
          const ang = (Math.PI * 2 * i) / ringCount;
          const sx = dz.x + Math.cos(ang) * 260;
          const sy = dz.y + Math.sin(ang) * 260;
          this.bossBullets.push({
            x: sx,
            y: sy,
            vx: Math.cos(ang) * 3.8,
            vy: Math.sin(ang) * 3.8,
            radius: 7,
            color: '#80d8ff',
            type: 'normal'
          });
        }
      } else if (dz.timer <= 0) {
        // Damage player if outside safe donut at detonation
        if (Math.hypot(p.x - dz.x, p.y - dz.y) > dz.radius && !p.isInvulnerable && ce.inspectState !== 'CHECK') {
          this.playerTakeDamage(12);
        }
        this.createShockwave(dz.x, dz.y, '#80d8ff', dz.radius, 8);
        ce.donutZone = null;
      }
    }

    // 16. Deceptive Golden Parry Bullets ("🔄 기만 답안" — Mixed during flipActive)
    if (ce.flipActive && this.time % 32 === 0 && this.bossBullets.length < 150) {
      const ang = Math.atan2(p.y - (b.y + b.hoverHeight), p.x - b.x);
      this.bossBullets.push({
        x: b.x,
        y: b.y + b.hoverHeight,
        vx: Math.cos(ang) * 4.5,
        vy: Math.sin(ang) * 4.5,
        radius: 9,
        color: '#ffd700',
        glow: '#ffffff',
        isGoldenParry: true,
        type: 'normal'
      });
    }

    // 17. Exam Notes Pickup ("📝 기출 족보 줍기" — Collect 2 notes to convert ALL boss bullets to ✓!)
    if (ce.notes.length === 0) {
      ce.notesCooldown--;
      if (ce.notesCooldown <= 0) {
        ce.notesCooldown = 1680; // ~28s
        ce.notesTimer = 330; // 5.5s
        ce.notes = [
          { x: 110 + Math.random() * Math.max(80, this.width * 0.35), y: this.height * (0.45 + Math.random() * 0.35), radius: 20 },
          { x: this.width * 0.55 + Math.random() * Math.max(80, this.width * 0.35 - 110), y: this.height * (0.45 + Math.random() * 0.35), radius: 20 }
        ];
        this.addPopupText(this.width / 2, this.height * 0.25, '📄 기출 족보 2개 회수 시 탄막 전체 반사!', '#ffd700', 21);
      }
    } else {
      ce.notesTimer--;
      for (let i = ce.notes.length - 1; i >= 0; i--) {
        const n = ce.notes[i];
        if (Math.hypot(p.x - n.x, p.y - n.y) <= p.radius + n.radius + 8) {
          ce.notes.splice(i, 1);
        }
      }
      if (ce.notes.length === 0) {
        // Success: convert all active boss bullets into golden checkmarks!
        let converted = 0;
        for (const bb of this.bossBullets) {
          if (this.playerBullets.length >= 45) break;
          const ang = Math.atan2((b.y + b.hoverHeight) - bb.y, b.x - bb.x);
          this.playerBullets.push({
            x: bb.x,
            y: bb.y,
            vx: Math.cos(ang) * 16,
            vy: Math.sin(ang) * 16,
            radius: 10,
            color: '#ffd700',
            damage: 28,
            isCheckmark: true,
            invertReduced: false
          });
          converted++;
        }
        this.bossBullets = [];
        ce.riskLevel = Math.max(0, ce.riskLevel - 15);
        this.createShockwave(p.x, p.y, '#ffd700', 220, 12);
        this.addPopupText(p.x, p.y - 35, `📄 족보 완성! 탄막 ${converted}개 역반사!`, '#ffd700', 24);
      } else if (ce.notesTimer <= 0) {
        ce.notes = [];
        if (this.bossBullets.length < 150) {
          for (let i = 0; i < 10; i++) {
            const ang = (Math.PI * 2 * i) / 10;
            this.bossBullets.push({
              x: b.x,
              y: b.y + b.hoverHeight,
              vx: Math.cos(ang) * 4.6,
              vy: Math.sin(ang) * 4.6,
              radius: 8,
              color: '#ff5252',
              type: 'normal'
            });
          }
        }
        this.addPopupText(this.width / 2, this.height * 0.25, '❌ 족보 회수 실패! 광역 탄막 발사!', '#ff5252', 20);
      }
    }

    // 18. Cheating Sight Block / Charge Cancel ("⚡ 컨닝 시선 차단" — Hit 12 times in 3.5s to groggy boss!)
    if (!ce.chargeActive) {
      ce.chargeCooldown--;
      if (ce.chargeCooldown <= 0) {
        ce.chargeCooldown = 1800; // ~30s
        ce.chargeActive = true;
        ce.chargeTimer = 210; // 3.5s
        ce.chargeHits = 0;
        ce.chargeTarget = 12;
        this.addPopupText(b.x, b.y - 75, '⚡ 보스 기 모으기! 12타 명중 시 캔슬!', '#00e5ff', 23);
      }
    } else {
      ce.chargeTimer--;
      if (ce.chargeHits >= ce.chargeTarget) {
        ce.chargeActive = false;
        ce.bossGroggyTimer = 120; // 2s groggy
        ce.damageBuffTimer = 360; // 6s 3x buff
        this.screenShake = 14;
        this.createShockwave(b.x, b.y, '#00e5ff', 240, 14);
        this.addPopupText(b.x, b.y - 75, '💥 차징 캔슬! 2초 그로기 & 🔥데미지 3배!', '#69f0ae', 25);
      } else if (ce.chargeTimer <= 0) {
        ce.chargeActive = false;
        ce.riskLevel = Math.min(100, ce.riskLevel + 15);
        if (this.bossBullets.length < 145) {
          for (let i = 0; i < 14; i++) {
            const ang = (Math.PI * 2 * i) / 14;
            this.bossBullets.push({
              x: b.x,
              y: b.y + b.hoverHeight,
              vx: Math.cos(ang) * 5.2,
              vy: Math.sin(ang) * 5.2,
              radius: 9,
              color: '#ff1744',
              type: 'normal'
            });
          }
        }
        this.addPopupText(b.x, b.y - 75, '⚡ 차징 폭발! 의심도 +15%!', '#ff1744', 22);
      }
    }
  }

  renderCheatExamGimmicks() {
    if (this.difficulty !== 'CHEAT') return;
    const ctx = this.ctx;
    const ce = this.cheatExam;

    ctx.save();

    // 1. Inversion Zones (Red circles with "부정")
    if (ce.invertZones.length > 0) {
      ctx.font = 'bold 16px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const z of ce.invertZones) {
        const fade = z.timer < 60 ? z.timer / 60 : 1;
        ctx.globalAlpha = fade;
        ctx.fillStyle = 'rgba(255, 23, 68, 0.14)';
        ctx.strokeStyle = 'rgba(255, 23, 68, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(z.x, z.y, z.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 82, 82, 0.85)';
        ctx.fillText('✕ 부정 (패링 반감)', z.x, z.y);
      }
    }

    // 2. Cheating Zone (Golden pulsing circle)
    if (ce.cheatZone) {
      const cz = ce.cheatZone;
      const pulse = 0.85 + Math.sin(this.time * 0.15) * 0.15;
      ctx.globalAlpha = cz.timer < 60 ? cz.timer / 60 : 1;
      ctx.fillStyle = 'rgba(255, 215, 0, 0.18)';
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cz.x, cz.y, cz.radius * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 15px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffd700';
      ctx.fillText('★ 특권 (화력2x)', cz.x, cz.y);
    }

    // 3. Noise Waves (Faint expanding rings, NO shadowBlur)
    if (ce.noiseWaves.length > 0) {
      ctx.lineWidth = 3;
      for (const w of ce.noiseWaves) {
        const alpha = Math.max(0, 0.45 * (1 - w.radius / w.maxR));
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#b388ff';
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 4. Proctor Patrol (Gray silhouette + detection cone)
    if (ce.proctorActive) {
      const py = ce.proctorY || this.height * 0.55;
      const facing = ce.proctorDir === 1 ? 0 : Math.PI;
      ctx.globalAlpha = 1;
      // Detection cone
      const detectRatio = ce.proctorDetectTimer / 30;
      ctx.fillStyle = detectRatio > 0 ? `rgba(255, 23, 68, ${0.18 + detectRatio * 0.25})` : 'rgba(255, 171, 0, 0.13)';
      ctx.beginPath();
      ctx.moveTo(ce.proctorX, py);
      ctx.arc(ce.proctorX, py, 220, facing - Math.PI / 3, facing + Math.PI / 3);
      ctx.closePath();
      ctx.fill();

      // Silhouette body
      ctx.fillStyle = 'rgba(120, 144, 156, 0.75)';
      ctx.strokeStyle = '#eceff1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ce.proctorX, py - 14, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(ce.proctorX - 12, py - 2, 24, 26, 6);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 12px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd700';
      ctx.fillText('감독관', ce.proctorX, py - 30);
    }

    // 5. OMR Marking Zone ("📝 OMR 체크")
    if (ce.omrZone) {
      const oz = ce.omrZone;
      const ratio = Math.max(0, oz.timer / oz.maxTimer);
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(0, 230, 118, 0.16)';
      ctx.strokeStyle = '#00e676';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(oz.x, oz.y, oz.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Shrinking countdown ring
      ctx.strokeStyle = ratio < 0.3 ? '#ff1744' : '#69f0ae';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(oz.x, oz.y, oz.radius * ratio, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#00e676';
      ctx.fillText(`📝 OMR (${(oz.timer / 60).toFixed(1)}s)`, oz.x, oz.y);
    }

    // 6. Focus Recovery Orb ("💊 각성 드링크")
    if (ce.healOrb) {
      const ho = ce.healOrb;
      const bob = Math.sin(this.time * 0.12) * 4;
      ctx.globalAlpha = ho.timer < 60 ? ho.timer / 60 : 1;
      ctx.fillStyle = 'rgba(105, 240, 174, 0.25)';
      ctx.strokeStyle = '#69f0ae';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ho.x, ho.y + bob, ho.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('💊+HP', ho.x, ho.y + bob);
    }

    // 7. OMR Scan Lanes
    if (ce.omrScan) {
      const scan = ce.omrScan;
      ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < scan.lanes.length; i++) {
        const lane = scan.lanes[i];
        const isSafe = i === scan.safeIdx;
        ctx.globalAlpha = 1;
        if (isSafe) {
          ctx.fillStyle = 'rgba(0, 230, 118, 0.14)';
          ctx.fillRect(0, lane.y, this.width, lane.h);
          ctx.fillStyle = '#00e676';
          ctx.fillText(`✓ ${i + 1}번 안전`, 16, lane.y + lane.h / 2);
        } else if (scan.state === 'WARN') {
          ctx.fillStyle = 'rgba(255, 23, 68, 0.14)';
          ctx.fillRect(0, lane.y, this.width, lane.h);
          ctx.strokeStyle = 'rgba(255, 82, 82, 0.65)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(0, lane.y, this.width, lane.h);
          ctx.fillStyle = '#ff8a80';
          ctx.fillText(`✕ ${i + 1}번 위험 (${(scan.timer / 60).toFixed(1)}s)`, 16, lane.y + lane.h / 2);
        } else {
          ctx.fillStyle = 'rgba(255, 23, 68, 0.55)';
          ctx.fillRect(0, lane.y, this.width, lane.h);
        }
      }
    }

    // 8. Elimination Walls
    if (ce.elimWall) {
      const ew = ce.elimWall;
      const wallW = ew.maxWidth * ew.progress;
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(255, 23, 68, 0.25)';
      ctx.fillRect(0, 0, wallW, this.height);
      ctx.fillRect(this.width - wallW, 0, wallW, this.height);
      ctx.strokeStyle = '#ff1744';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(wallW, 0); ctx.lineTo(wallW, this.height);
      ctx.moveTo(this.width - wallW, 0); ctx.lineTo(this.width - wallW, this.height);
      ctx.stroke();
    }

    // 9. Silence Roulette Donut Safe Zone
    if (ce.donutZone) {
      const dz = ce.donutZone;
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(128, 216, 255, 0.14)';
      ctx.strokeStyle = '#80d8ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(dz.x, dz.y, dz.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#80d8ff';
      ctx.fillText(`🔇 안전 고리 (${(dz.timer / 60).toFixed(1)}s)`, dz.x, dz.y);
    }

    // 10. Exam Notes Pickups ("📄 족보")
    if (ce.notes.length > 0) {
      const bob = Math.sin(this.time * 0.14) * 4;
      ctx.globalAlpha = 1;
      ctx.font = 'bold 14px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const n of ce.notes) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.25)';
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y + bob, n.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`📄족보`, n.x, n.y + bob);
      }
    }

    // 11. Boss Charge Gauge / Groggy Banner
    if (ce.chargeActive) {
      const barW = 140;
      const bx = this.boss.x - barW / 2;
      const by = this.boss.y - 85;
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(bx, by, barW, 14);
      ctx.fillStyle = '#00e5ff';
      ctx.fillRect(bx, by, barW * Math.min(1, ce.chargeHits / ce.chargeTarget), 14);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, barW, 14);
      ctx.font = 'bold 12px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffd700';
      ctx.fillText(`⚡ 차징 저지: ${ce.chargeHits}/${ce.chargeTarget} (${(ce.chargeTimer / 60).toFixed(1)}s)`, this.boss.x, by - 10);
    } else if (ce.bossGroggyTimer > 0) {
      ctx.globalAlpha = 1;
      ctx.font = 'bold 16px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#69f0ae';
      ctx.fillText(`💫 보스 그로기! (${(ce.bossGroggyTimer / 60).toFixed(1)}s)`, this.boss.x, this.boss.y - 85);
    }

    // 12. Flip Active / Inspect / Alert Mode subtle HUD banner on canvas
    ctx.globalAlpha = 1;
    if (ce.inspectState === 'WARN') {
      ctx.font = 'bold 18px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffab00';
      ctx.fillText(`🚨 불시 검문 예고: ${(ce.inspectTimer / 60).toFixed(1)}s 후 정지!`, this.width / 2, 125);
    } else if (ce.inspectState === 'CHECK') {
      ctx.strokeStyle = 'rgba(255, 171, 0, 0.55)';
      ctx.lineWidth = 8;
      ctx.strokeRect(10, 10, this.width - 20, this.height - 20);
      // Player freeze-inspection shield ring (bullet/laser invulnerable)
      ctx.fillStyle = 'rgba(0, 229, 255, 0.14)';
      ctx.strokeStyle = '#00e5ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(this.player.x, this.player.y, this.player.radius + 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 20px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff1744';
      ctx.fillText(`🛑 정지! (탄환 무적 · 움직이면 발각! ${(ce.inspectTimer / 60).toFixed(1)}s)`, this.width / 2, 125);
    }
    if (ce.alertMode) {
      ctx.strokeStyle = `rgba(255, 23, 68, ${0.35 + Math.sin(this.time * 0.3) * 0.2})`;
      ctx.lineWidth = 10;
      ctx.strokeRect(5, 5, this.width - 10, this.height - 10);
      ctx.font = 'bold 18px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff1744';
      ctx.fillText(`🚨 일제 점검 중! 패링 불가 (${(ce.alertTimer / 60).toFixed(1)}s)`, this.width / 2, 155);
    }
    if (ce.damageBuffTimer > 0) {
      ctx.font = 'bold 17px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffab00';
      ctx.fillText(`🔥 기믹 보상: 데미지 3배 (${(ce.damageBuffTimer / 60).toFixed(1)}s)`, this.width / 2, 180);
    }
    if (ce.flipActive) {
      ctx.font = 'bold 16px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#00e5ff';
      ctx.fillText(`🔄 답안지 역전 중 (${(ce.flipTimer / 60).toFixed(1)}s)`, this.width / 2, 95);
    }

    ctx.restore();
  }

  updateSurveillanceCameras() {
    for (let i = this.surveillanceCameras.length - 1; i >= 0; i--) {
      const cam = this.surveillanceCameras[i];
      cam.timer++;

      if (cam.state === 'SPAWN') {
        cam.x += (cam.targetX - cam.x) * 0.14;
        cam.y += (cam.targetY - cam.y) * 0.14;
        if (cam.timer >= 25) {
          cam.state = 'AIM';
          cam.timer = 0;
        }
      } else if (cam.state === 'AIM') {
        cam.aimAngle = Math.atan2(this.player.y - cam.y, this.player.x - cam.x);
        if (cam.timer >= 50) {
          cam.state = 'LOCK';
          cam.lockedAngle = cam.aimAngle;
          cam.timer = 0;
        }
      } else if (cam.state === 'LOCK') {
        if (cam.timer >= 18) {
          cam.state = 'FIRE';
          cam.timer = 0;
          this.audio.playCameraLaser();
          this.screenShake = 6;
        }
      } else if (cam.state === 'FIRE') {
        // Laser hit detection (supports 1-bounce reflected ray when cam.reflect is true)
        let isHit = false;
        if (cam.reflect) {
          const ray = this.computeReflectedRay(cam.x, cam.y, cam.lockedAngle);
          const d1 = this.pointToSegmentDist(this.player.x, this.player.y, cam.x, cam.y, ray.hx, ray.hy);
          const d2 = this.pointToSegmentDist(this.player.x, this.player.y, ray.hx, ray.hy, ray.ex, ray.ey);
          isHit = Math.min(d1, d2) <= 26;
        } else {
          const dx = Math.cos(cam.lockedAngle);
          const dy = Math.sin(cam.lockedAngle);
          const vx = this.player.x - cam.x;
          const vy = this.player.y - cam.y;
          const t = vx * dx + vy * dy;
          if (t > 0 && t < 1500) {
            const cx = cam.x + dx * t;
            const cy = cam.y + dy * t;
            isHit = ((this.player.x - cx) ** 2 + (this.player.y - cy) ** 2) <= 28 ** 2;
          }
        }

        if (isHit) {
            if (this.player.isParrying) {
              if (cam.timer % 6 === 0) {
                this.audio.playParry();
                this.stats.parries++;
                this.screenShake = 8;
                this.addPopupText(this.player.x, this.player.y - 25, "✓ 레이저 반사!", "#ffd700", 24);
                if (this.player.ultimateGauge < 100 && !this.player.ultimateActive && (!this.player.ultimateCooldown || this.player.ultimateCooldown <= 0)) {
                  this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + 10);
                }
                const refAngle = Math.atan2((this.boss.y + this.boss.hoverHeight) - this.player.y, this.boss.x - this.player.x);
                this.playerBullets.push({
                  x: this.player.x,
                  y: this.player.y,
                  vx: Math.cos(refAngle) * 20,
                  vy: Math.sin(refAngle) * 20,
                  radius: 12,
                  color: '#ffd700',
                  damage: 35,
                  isCheckmark: true,
                  invertReduced: this.difficulty === 'CHEAT' && this.cheatExam.inInvertZone
                });
              }
            } else if (!this.player.isInvulnerable && !(this.difficulty === 'CHEAT' && this.cheatExam.inspectState === 'CHECK')) {
              this.playerTakeDamage(0.75);
              this.screenShake = 3;
          }
        }

        if (cam.timer >= 25) {
          cam.state = 'DONE';
          cam.timer = 0;
        }
      } else if (cam.state === 'DONE') {
        for (let p = 0; p < 5; p++) {
          this.particles.push({
            x: cam.x + (Math.random() - 0.5) * 20,
            y: cam.y + (Math.random() - 0.5) * 20,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            radius: Math.random() * 3 + 1,
            color: this.phase === 4 ? '#e040fb' : '#00f0ff',
            life: 15,
            maxLife: 15
          });
        }
        this.surveillanceCameras.splice(i, 1);
      }
    }
  }

  renderSurveillanceCameras() {
    for (const cam of this.surveillanceCameras) {
      this.ctx.save();
      this.ctx.translate(cam.x, cam.y);

      const angle = (cam.state === 'LOCK' || cam.state === 'FIRE') ? cam.lockedAngle : cam.aimAngle;
      this.ctx.rotate(angle);

      // Camera body
      this.ctx.fillStyle = '#111827';
      this.ctx.strokeStyle = this.phase === 4 ? '#e040fb' : '#00e5ff';
      this.ctx.lineWidth = 2;
      this.ctx.shadowColor = this.phase === 4 ? '#d500f9' : '#00e5ff';
      // shadowBlur removed for 60fps

      this.ctx.beginPath();
      this.ctx.arc(0, 0, 13, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.stroke();

      // Front lens cone
      this.ctx.fillStyle = '#1e293b';
      this.ctx.beginPath();
      this.ctx.arc(6, 0, 8, -Math.PI / 2, Math.PI / 2);
      this.ctx.fill();

      // Glowing lens center
      this.ctx.fillStyle = cam.state === 'FIRE' ? '#ff1744' : (cam.state === 'LOCK' ? '#ffea00' : (this.phase === 4 ? '#e040fb' : '#00f0ff'));
      this.ctx.beginPath();
      this.ctx.arc(8, 0, 4, 0, Math.PI * 2);
      this.ctx.fill();

      // Blinking REC light
      const blink = Math.floor(this.time / 14) % 2 === 0;
      this.ctx.fillStyle = blink ? '#ff1744' : '#450a0a';
      this.ctx.beginPath();
      this.ctx.arc(0, -9, 2.5, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();

      // 1. AIM Warning guide line
      if (cam.state === 'AIM') {
        this.ctx.save();
        this.ctx.strokeStyle = 'rgba(255, 23, 68, 0.45)';
        this.ctx.lineWidth = 1.5;
        this.ctx.setLineDash([8, 6]);
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        this.ctx.lineTo(cam.x + Math.cos(cam.aimAngle) * 1200, cam.y + Math.sin(cam.aimAngle) * 1200);
        this.ctx.stroke();
        this.ctx.restore();
      }

      // 2. LOCK Warning line
      if (cam.state === 'LOCK') {
        this.ctx.save();
        this.ctx.strokeStyle = '#ff1744';
        this.ctx.lineWidth = 2.5;
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        if (cam.reflect) {
          const ray = this.computeReflectedRay(cam.x, cam.y, cam.lockedAngle);
          this.ctx.lineTo(ray.hx, ray.hy);
          this.ctx.lineTo(ray.ex, ray.ey);
        } else {
          this.ctx.lineTo(cam.x + Math.cos(cam.lockedAngle) * 1200, cam.y + Math.sin(cam.lockedAngle) * 1200);
        }
        this.ctx.stroke();
        this.ctx.restore();
      }

      // 3. FIRE Laser Beam
      if (cam.state === 'FIRE') {
        this.ctx.save();
        this.ctx.strokeStyle = cam.reflect ? 'rgba(255, 82, 82, 0.88)' : (this.phase === 4 ? 'rgba(224, 64, 251, 0.85)' : 'rgba(255, 23, 68, 0.85)');
        this.ctx.lineWidth = 14;
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        if (cam.reflect) {
          const ray = this.computeReflectedRay(cam.x, cam.y, cam.lockedAngle);
          this.ctx.lineTo(ray.hx, ray.hy);
          this.ctx.lineTo(ray.ex, ray.ey);
        } else {
          this.ctx.lineTo(cam.x + Math.cos(cam.lockedAngle) * 1400, cam.y + Math.sin(cam.lockedAngle) * 1400);
        }
        this.ctx.stroke();

        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 5;
        this.ctx.stroke();
        this.ctx.stroke();
        this.ctx.restore();
      }
    }
  }

  teleportBossTo(tx, ty, onLand = null) {
    const b = this.boss;
    if (b.isTeleporting || b.isCutsceneLocked) return;

    b.isTeleporting = true;
    b.teleportState = 'CHARGE';
    b.teleportTimer = 0;
    b.teleportAlpha = 1.0;
    b.teleportDest = { x: tx, y: ty };
    b.teleportOnLand = onLand;

    // Initial audio cue: charging tension riser
    this.audio.playTensionRiser();

    // Floating combat text warning at destination
    this.addPopupText(tx, ty - 60, "⚠️ 차원 전이 감지!", "#ff1744", 20);
  }

  updateBossTeleport() {
    const b = this.boss;
    b.teleportTimer++;

    // During teleport, freeze translational inertia so boss stays put
    b.vx = 0;
    b.vy = 0;

    if (b.teleportState === 'CHARGE') {
      // Stage 1: Charge up (15 frames)
      if (Math.random() < 0.6) {
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 50,
          y: b.y + 60 + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 2,
          vy: -Math.random() * 4 - 2,
          radius: Math.random() * 3 + 2,
          color: '#d500f9',
          glow: '#aa00ff',
          life: 20,
          maxLife: 20
        });
      }

      if (b.teleportTimer >= 15) {
        b.teleportState = 'DISSOLVE';
        b.teleportTimer = 0;
      }
    } else if (b.teleportState === 'DISSOLVE') {
      // Stage 2: Glitch & Dissolve (12 frames)
      b.teleportAlpha = Math.max(0, 1.0 - (b.teleportTimer / 12));
      for (let i = 0; i < 2; i++) {
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 60,
          y: b.y + (Math.random() - 0.5) * 120,
          vx: (Math.random() - 0.5) * 10,
          vy: (Math.random() - 0.5) * 2,
          radius: Math.random() * 4 + 1,
          color: Math.random() < 0.5 ? '#d500f9' : '#00f0ff',
          glow: '#ffffff',
          life: 15,
          maxLife: 15
        });
      }

      if (b.teleportTimer >= 12) {
        b.teleportState = 'VANISHED';
        b.teleportTimer = 0;
        b.teleportAlpha = 0;
      }
    } else if (b.teleportState === 'VANISHED') {
      // Stage 3: Vanished & Telegraphed at Destination (18 frames)
      if (b.teleportDest && Math.random() < 0.5) {
        this.particles.push({
          x: b.teleportDest.x + (Math.random() - 0.5) * 60,
          y: b.teleportDest.y + 50,
          vx: (Math.random() - 0.5) * 3,
          vy: -Math.random() * 3 - 1,
          radius: Math.random() * 3 + 2,
          color: '#ff1744',
          glow: '#ff5252',
          life: 18,
          maxLife: 18
        });
      }

      if (b.teleportTimer >= 18) {
        // Warp boss coordinates directly to destination
        b.x = b.teleportDest.x;
        b.y = b.teleportDest.y;
        b.targetX = b.x;
        b.targetY = b.y;
        b.clothTails.forEach((seg, i) => {
          seg.x = b.x;
          seg.y = b.y + 40 + i * 16;
        });

        b.teleportState = 'PORTAL';
        b.teleportTimer = 0;
        b.teleportAlpha = 0.2;
      }
    } else if (b.teleportState === 'PORTAL') {
      // Stage 4: Portal Emergence (12 frames)
      b.teleportAlpha = Math.min(1.0, 0.2 + (b.teleportTimer / 12) * 0.8);
      const angle = b.teleportTimer * 0.6;
      for (let i = 0; i < 2; i++) {
        const a = angle + i * Math.PI;
        this.particles.push({
          x: b.x + Math.cos(a) * 45,
          y: b.y + Math.sin(a) * 30,
          vx: -Math.sin(a) * 4,
          vy: Math.cos(a) * 4,
          radius: Math.random() * 3 + 2,
          color: '#d500f9',
          glow: '#aa00ff',
          life: 14,
          maxLife: 14
        });
      }

      if (b.teleportTimer >= 12) {
        b.teleportState = 'LAND';
        b.teleportTimer = 0;
        b.teleportAlpha = 1.0;

        // Ground Slam Impact!
        this.screenShake = 12;
        this.createShockwave(b.x, b.y + 50, '#d500f9', 280, 12);
        this.audio.playExplosion();

        // Expanding ground dust & purple sparks
        for (let i = 0; i < 22; i++) {
          const dir = (i % 2 === 0 ? 1 : -1);
          this.particles.push({
            x: b.x + dir * (Math.random() * 20),
            y: b.y + 50 + (Math.random() - 0.5) * 10,
            vx: dir * (Math.random() * 8 + 3),
            vy: -Math.random() * 3 - 0.5,
            radius: Math.random() * 5 + 3,
            color: Math.random() < 0.6 ? '#d500f9' : '#ffffff',
            glow: '#d500f9',
            life: 25,
            maxLife: 25
          });
        }

        // Fire onLand attack callback!
        if (typeof b.teleportOnLand === 'function') {
          b.teleportOnLand();
        }
      }
    } else if (b.teleportState === 'LAND') {
      // Stage 5: Land Recovery (15 frames)
      if (b.teleportTimer >= 15) {
        b.isTeleporting = false;
        b.teleportState = 'IDLE';
        b.teleportTimer = 0;
        b.teleportAlpha = 1.0;
        b.teleportDest = null;
        b.teleportOnLand = null;
      }
    }
  }

  // ============================================================================
  // 6. CUTSCENES: BRAIN ACCEL, HEART ACCEL, TRIPLE ACCEL & GOLDEN ACCEL
  // ============================================================================
  showCutsceneStage(stageId) {
    const layer = document.getElementById('cutscene-layer');
    if (layer) layer.classList.add('active');
    ['brain-accel-cutscene', 'heart-accel-cutscene', 'triple-accel-cutscene', 'golden-accel-cutscene'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = (id === stageId) ? 'flex' : 'none';
    });
  }

  hideAllCutscenes() {
    const layer = document.getElementById('cutscene-layer');
    if (layer) layer.classList.remove('active');
    ['brain-accel-cutscene', 'heart-accel-cutscene', 'triple-accel-cutscene', 'golden-accel-cutscene', 'perfect-flashback-cutscene'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
  }

  triggerBrainAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // 1. Clear any active bullets in a burst of cyan shockwave
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Reset teleport state
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';
    this.boss.teleportTimer = 0;
    this.boss.teleportDest = null;
    this.boss.teleportOnLand = null;
    this.boss.teleportAlpha = 1.0;

    // In-game 4-Stage Pre-Cutscene Motion Sequence (0.5s per motion = total 2.0s)
    this.cutscenePrePhase = 'BRAIN';
    this.cutscenePreStage = 1;

    // Stage 1 (0.0s): 손인(Hand sign) & 안광 스파크
    this.targetCameraZoom = 2.4;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y - 25;
    this.screenShake = 8;
    this.audio.playTensionRiser();
    this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 220, 10);
    this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 집중력 극대화... (1/4)", "#00f0ff", 22);

    for (let i = 0; i < 35; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 140 + Math.random() * 100;
      this.particles.push({
        x: this.boss.x + Math.cos(ang) * dist,
        y: (this.boss.y - 25) + Math.sin(ang) * dist,
        vx: -Math.cos(ang) * (dist / 14),
        vy: -Math.sin(ang) * (dist / 14),
        radius: 3 + Math.random() * 3,
        color: '#00f0ff',
        life: 20,
        maxLife: 20
      });
    }

    // Stage 2 (0.5s): 낮은 크라우치 자세 & 바닥 번개 파동
    setTimeout(() => {
      this.cutscenePreStage = 2;
      this.screenShake = 14;
      this.createShockwave(this.boss.x, this.boss.y + 40, '#00e5ff', 260, 12);
      this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 논리 회로 오버클럭! (2/4)", "#00e5ff", 24);

      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = 30 + Math.random() * 60;
        this.particles.push({
          x: this.boss.x + Math.cos(a) * d,
          y: this.boss.y + 40 + Math.sin(a) * (d * 0.4),
          vx: Math.cos(a) * 4,
          vy: Math.sin(a) * 2,
          radius: Math.random() * 4 + 2,
          color: '#00e5ff',
          glow: '#ffffff',
          life: 18,
          maxLife: 18
        });
      }
    }, 500);

    // Stage 3 (1.0s): 전신 폭발 아우라 & 푸른 화염 안광 방출
    setTimeout(() => {
      this.cutscenePreStage = 3;
      this.screenShake = 20;
      this.audio.playBrainAccelRoar();
      this.triggerFlash(0.5);
      this.createShockwave(this.boss.x, this.boss.y, '#00b0ff', 360, 16);
      this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 브레인 리미터 해제! (3/4)", "#00b0ff", 26);

      for (let i = 0; i < 40; i++) {
        this.particles.push({
          x: this.boss.x + (Math.random() - 0.5) * 60,
          y: this.boss.y + 40 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 6,
          vy: -Math.random() * 7 - 2,
          radius: Math.random() * 5 + 2,
          color: '#00f0ff',
          glow: '#2979ff',
          life: 22,
          maxLife: 22
        });
      }
    }, 1000);

    // Stage 4 (1.5s): 브레인 악셀!!! 캘리그래피 & 초월 오라 폭발
    setTimeout(() => {
      this.cutscenePreStage = 4;
      this.screenShake = 30;
      this.triggerFlash(0.8);
      this.createShockwave(this.boss.x, this.boss.y, '#00f0ff', 480, 20);
      this.addPopupText(this.boss.x, this.boss.y - 95, "⚡⚡ 브레인 악셀 전개!! (4/4) ⚡⚡", "#ffffff", 34);

      for (let i = 0; i < 50; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 9 + 3;
        this.particles.push({
          x: this.boss.x,
          y: this.boss.y - 20,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          radius: Math.random() * 6 + 3,
          color: Math.random() < 0.5 ? '#00f0ff' : '#ffffff',
          glow: '#00e5ff',
          life: 25,
          maxLife: 25
        });
      }
    }, 1500);

    // Stage 5 (2.0s): 4단 모션 완료 후 도메인 익스팬션 컷씬 레이어로 매끄럽게 전환! (부정 시험은 컷씬 생략 후 즉시 전환)
    setTimeout(() => {
      this.cutscenePrePhase = null;

      const finishBrainAccel = () => {
        this.triggerFlash(0.85);
        this.screenShake = 22;
        this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 420, 18);

        this.hideAllCutscenes();

        // Transition boss to Phase 2
        this.phase = 2;
        this.boss.phase = 2;
        this.boss.isCutsceneLocked = false;
        this.boss.isTeleporting = false;
        this.boss.teleportState = 'IDLE';
        this.boss.teleportTimer = 0;
        this.boss.teleportDest = null;
        this.boss.teleportOnLand = null;
        this.boss.teleportAlpha = 1.0;
        this.state = 'PLAYING';

        this.targetCameraZoom = 1.0;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;

        const badge = document.getElementById('boss-badge');
        if (this.difficulty === 'CHEAT') {
          document.getElementById('boss-name-text').innerText = '리트냥이 (브레인 악셀 · 부정 시험)';
          badge.innerText = '부정 시험: 브레인 악셀 (FINAL)';
          badge.style.borderColor = '#ff1744';
          badge.style.color = '#ff1744';
          document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #ff1744 0%, #00e5ff 60%, #d500f9 100%)';
          this.cheatExam.riskLevel = Math.min(100, this.cheatExam.riskLevel + 15);
        } else {
          badge.innerText = 'PHASE 2: 브레인 악셀';
          badge.style.borderColor = '#00f0ff';
          badge.style.color = '#00f0ff';
          document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #0091ea, #00e5ff, #76ff03)';
        }

        this.audio.startBGM(2);
        this.addPopupText(this.boss.x, this.boss.y - 70, "브레인 악셀 각성 완료!", "#00e5ff", 34);
      };

      if (this.difficulty === 'CHEAT') {
        this.audio.playBrainAccelRoar();
        finishBrainAccel();
        return;
      }

      this.showCutsceneStage('brain-accel-cutscene');

      this.audio.playBrainAccelRoar();
      this.triggerFlash(0.7);
      this.screenShake = 28;

      // After 2.6s in the Domain Expansion, return to arena with smooth camera zoom-out
      setTimeout(finishBrainAccel, 2600);
    }, 2000);
  }

  triggerHeartAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // Clear active projectiles & cameras
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Reset teleport state
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';
    this.boss.teleportTimer = 0;
    this.boss.teleportDest = null;
    this.boss.teleportOnLand = null;
    this.boss.teleportAlpha = 1.0;

    // Reset pre-phase flag
    this.cutscenePrePhase = null;

    // =========================================================================
    // STEP 1: 심정지 연출 (COLLAPSE & ECG FLATLINE)
    // =========================================================================
    const collapseContainer = document.getElementById('collapse-container');
    const ecgContainer = document.getElementById('ecg-container');
    const heartAwakening = document.getElementById('heart-awakening');
    const narrationBanner = document.getElementById('narration-banner');

    this.showCutsceneStage('heart-accel-cutscene');
    if (collapseContainer) collapseContainer.style.display = 'flex';
    if (ecgContainer) ecgContainer.style.display = 'none';
    if (heartAwakening) heartAwakening.style.display = 'none'; // 하트 악셀 구 컷씬 제거
    if (narrationBanner) narrationBanner.classList.remove('show');

    // Camera zooms to falling boss
    this.targetCameraZoom = 2.2;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y;

    // Reset collapse animation for clean replay
    const collapseActor = document.getElementById('collapse-boss-actor');
    if (collapseActor) {
      collapseActor.style.animation = 'none';
      collapseActor.offsetHeight; // trigger reflow
      collapseActor.style.animation = 'bossCollapseSequence 2.6s cubic-bezier(0.25, 1, 0.5, 1) forwards';
    }

    // Critical hit & collapse stagger sound
    this.audio.playStaggerCrash();
    this.screenShake = 28;
    this.triggerFlash(0.7);

    // Fading, gasping heartbeats while the boss falls
    setTimeout(() => {
      this.audio.playHeartBeat();
      this.screenShake = 9;
    }, 600);

    setTimeout(() => {
      this.audio.playHeartBeat();
      this.screenShake = 6;
    }, 1400);

    setTimeout(() => {
      this.audio.playHeartBeat();
      this.screenShake = 4;
    }, 2100);

    // Step 1: Transition to ECG Flatline (Cardiac Arrest)
    setTimeout(() => {
      if (collapseContainer) collapseContainer.style.display = 'none';
      if (ecgContainer) ecgContainer.style.display = 'flex';

      // Draw ECG Flatline
      this.drawECGFlatline();
      this.audio.playFlatline(2.2);

      // =======================================================================
      // STEP 2: 하트 악셀 모션 (심정지 종료 후 인게임 4단 모션 0.5초 단위 전개)
      // =======================================================================
      setTimeout(() => {
        // Hide cutscene overlay, return to in-game canvas
        this.hideAllCutscenes();
        if (ecgContainer) ecgContainer.style.display = 'none';

        // Camera tightly focuses on the boss for the 4-stage awakening
        this.targetCameraZoom = 2.4;
        this.targetCameraFocusX = this.boss.x;
        this.targetCameraFocusY = this.boss.y - 25;

        // Stage 1 (0.0s): 손인 & 안광 스파크 (원본 색상 에셋)
        this.cutscenePrePhase = 'HEART';
        this.cutscenePreStage = 1;
        this.audio.playTensionRiser();
        this.audio.playHeartBeat();
        this.screenShake = 8;
        this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 220, 10);
        this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 심장 재기동... (1/4)", "#00f0ff", 22);

        for (let i = 0; i < 35; i++) {
          const ang = Math.random() * Math.PI * 2;
          const dist = 140 + Math.random() * 100;
          this.particles.push({
            x: this.boss.x + Math.cos(ang) * dist,
            y: (this.boss.y - 25) + Math.sin(ang) * dist,
            vx: -Math.cos(ang) * (dist / 14),
            vy: -Math.sin(ang) * (dist / 14),
            radius: 3 + Math.random() * 3,
            color: '#00f0ff',
            life: 20,
            maxLife: 20
          });
        }

        // Stage 2 (0.5s): 낮은 크라우치 자세 & 바닥 전격 파동 (원본 색상)
        setTimeout(() => {
          this.cutscenePreStage = 2;
          this.screenShake = 14;
          this.audio.playHeartBeat();
          this.createShockwave(this.boss.x, this.boss.y + 40, '#00e5ff', 260, 12);
          this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 전신 신경망 재접속! (2/4)", "#00e5ff", 24);

          for (let i = 0; i < 24; i++) {
            const a = Math.random() * Math.PI * 2;
            const d = 30 + Math.random() * 60;
            this.particles.push({
              x: this.boss.x + Math.cos(a) * d,
              y: this.boss.y + 40 + Math.sin(a) * (d * 0.4),
              vx: Math.cos(a) * 4,
              vy: Math.sin(a) * 2,
              radius: Math.random() * 4 + 2,
              color: '#00e5ff',
              glow: '#ffffff',
              life: 18,
              maxLife: 18
            });
          }
        }, 500);

        // Stage 3 (1.0s): 전신 폭발 아우라 & 화염 안광 방출 (원본 색상)
        setTimeout(() => {
          this.cutscenePreStage = 3;
          this.screenShake = 20;
          this.audio.playBrainAccelRoar();
          this.triggerFlash(0.5);
          this.createShockwave(this.boss.x, this.boss.y, '#00b0ff', 360, 16);
          this.addPopupText(this.boss.x, this.boss.y - 95, "⚡ 하트 악셀 한계 돌파! (3/4)", "#00b0ff", 26);

          for (let i = 0; i < 40; i++) {
            this.particles.push({
              x: this.boss.x + (Math.random() - 0.5) * 60,
              y: this.boss.y + 40 - Math.random() * 120,
              vx: (Math.random() - 0.5) * 6,
              vy: -Math.random() * 7 - 2,
              radius: Math.random() * 5 + 2,
              color: '#00f0ff',
              glow: '#2979ff',
              life: 22,
              maxLife: 22
            });
          }
        }, 1000);

        // Stage 4 (1.5s): 하트 악셀 점화 오라 대폭발 (원본 색상)
        setTimeout(() => {
          this.cutscenePreStage = 4;
          this.screenShake = 30;
          this.triggerFlash(0.8);
          this.createShockwave(this.boss.x, this.boss.y, '#00f0ff', 480, 20);
          this.addPopupText(this.boss.x, this.boss.y - 95, "⚡⚡ 하트 악셀 점화!! (4/4) ⚡⚡", "#ffffff", 34);

          for (let i = 0; i < 50; i++) {
            const a = Math.random() * Math.PI * 2;
            const spd = Math.random() * 9 + 3;
            this.particles.push({
              x: this.boss.x,
              y: this.boss.y - 20,
              vx: Math.cos(a) * spd,
              vy: Math.sin(a) * spd,
              radius: Math.random() * 6 + 3,
              color: Math.random() < 0.5 ? '#00f0ff' : '#ffffff',
              glow: '#00e5ff',
              life: 25,
              maxLife: 25
            });
          }
        }, 1500);

        // Step 3 (2.0s): 4단 모션 완료 후 곧바로 3페이즈 시작!
        setTimeout(() => {
          this.cutscenePrePhase = null;

          this.phase = 3;
          this.boss.phase = 3;
          this.boss.maxHp = this.difficulty === 'LEET_PLUS' ? 3600 : (this.difficulty === 'LEET' ? 2700 : (this.difficulty === 'HARD' ? 1800 : 1500));
          this.boss.hp = this.boss.maxHp;
          this.boss.isCutsceneLocked = false;
          this.boss.isTeleporting = false;
          this.boss.teleportState = 'IDLE';
          this.boss.teleportTimer = 0;
          this.boss.teleportDest = null;
          this.boss.teleportOnLand = null;
          this.boss.teleportAlpha = 1.0;
          this.state = 'PLAYING';

          // Camera smoothly glides back out
          this.targetCameraZoom = 1.0;
          this.targetCameraFocusX = this.width / 2;
          this.targetCameraFocusY = this.height / 2;

          // Update Boss HUD with Dual Accel Glory
          document.getElementById('boss-name-text').innerText = '최강의 리트냥이 (듀얼 악셀)';
          document.getElementById('boss-badge').innerText = 'PHASE 3: 브레인 + 하트 악셀';
          document.getElementById('boss-badge').style.borderColor = '#00f0ff';
          document.getElementById('boss-badge').style.color = '#00f0ff';
          document.getElementById('boss-badge').style.textShadow = '0 0 10px #00e5ff';
          document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #00f0ff 0%, #ff5722 50%, #ffeb3b 100%)';

          this.audio.startBGM(3);
          this.addPopupText(this.boss.x, this.boss.y - 80, "두 개의 악셀 활성화!", "#00e5ff", 36);
          this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 500, 14);
        }, 2000);

      }, 2300); // ECG flatline duration (2.3s)

    }, 2600); // Collapse duration (2.6s)
  }

  triggerTripleAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // Clear projectiles & cameras
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Reset teleport state
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';
    this.boss.teleportTimer = 0;
    this.boss.teleportDest = null;
    this.boss.teleportOnLand = null;
    this.boss.teleportAlpha = 1.0;

    // In-game 4-Stage Pre-Cutscene Motion Sequence (0.5s per motion = total 2.0s)
    this.cutscenePrePhase = 'TRIPLE';
    this.cutscenePreStage = 1;

    // Stage 1 (0.0s): 심연의 의식 집중 (손인 & 보랏빛 기운)
    this.targetCameraZoom = 2.6;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y - 25;
    this.screenShake = 10;
    this.audio.playTensionRiser();
    this.createShockwave(this.boss.x, this.boss.y, '#d500f9', 240, 10);
    this.addPopupText(this.boss.x, this.boss.y - 95, "👑 심연의 의식 집중... (1/4)", "#e040fb", 22);

    // Spawn convergence particles: Cyan + Orange + Purple
    for (let i = 0; i < 40; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 160 + Math.random() * 120;
      const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff5722');
      this.particles.push({
        x: this.boss.x + Math.cos(ang) * dist,
        y: (this.boss.y - 25) + Math.sin(ang) * dist,
        vx: -Math.cos(ang) * (dist / 14),
        vy: -Math.sin(ang) * (dist / 14),
        radius: 3 + Math.random() * 4,
        color: col,
        life: 20,
        maxLife: 20
      });
    }

    // Stage 2 (0.5s): 삼위일체 원소 공명 크라우치 자세
    setTimeout(() => {
      this.cutscenePreStage = 2;
      this.screenShake = 16;
      this.createShockwave(this.boss.x, this.boss.y + 40, '#d500f9', 280, 14);
      this.addPopupText(this.boss.x, this.boss.y - 95, "👑 삼위일체 원소 공명! (2/4)", "#d500f9", 24);

      for (let i = 0; i < 25; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = 30 + Math.random() * 60;
        const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff5722');
        this.particles.push({
          x: this.boss.x + Math.cos(a) * d,
          y: this.boss.y + 40 + Math.sin(a) * (d * 0.4),
          vx: Math.cos(a) * 4,
          vy: Math.sin(a) * 2,
          radius: Math.random() * 4 + 2,
          color: col,
          glow: '#ffffff',
          life: 18,
          maxLife: 18
        });
      }
    }, 500);

    // Stage 3 (1.0s): 공허의 절대 특이점 폭발 & 화염 안광
    setTimeout(() => {
      this.cutscenePreStage = 3;
      this.screenShake = 22;
      this.audio.playTripleAccelRoar();
      this.triggerFlash(0.6);
      this.createShockwave(this.boss.x, this.boss.y, '#aa00ff', 380, 16);
      this.addPopupText(this.boss.x, this.boss.y - 95, "👑 공허의 절대 특이점! (3/4)", "#aa00ff", 26);

      for (let i = 0; i < 40; i++) {
        const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff5722');
        this.particles.push({
          x: this.boss.x + (Math.random() - 0.5) * 60,
          y: this.boss.y + 40 - Math.random() * 120,
          vx: (Math.random() - 0.5) * 6,
          vy: -Math.random() * 8 - 2,
          radius: Math.random() * 5 + 3,
          color: col,
          glow: '#d500f9',
          life: 22,
          maxLife: 22
        });
      }
    }, 1000);

    // Stage 4 (1.5s): 트리플 악셀!!! 캘리그래피 & 공허 폭풍 대폭발
    setTimeout(() => {
      this.cutscenePreStage = 4;
      this.screenShake = 32;
      this.triggerFlash(0.9);
      this.createShockwave(this.boss.x, this.boss.y, '#d500f9', 520, 22);
      this.addPopupText(this.boss.x, this.boss.y - 95, "👑👑 트리플 악셀 개안!! (4/4) 👑👑", "#ffffff", 34);

      for (let i = 0; i < 55; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 10 + 4;
        const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff5722');
        this.particles.push({
          x: this.boss.x,
          y: this.boss.y - 20,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          radius: Math.random() * 6 + 3,
          color: col,
          glow: '#d500f9',
          life: 26,
          maxLife: 26
        });
      }
    }, 1500);

    // Stage 5 (2.0s): 4단 모션 완료 후 컷신 없이 즉시 4페이즈 배틀로 돌입! (모션만 유지하고 컷신 삭제)
    setTimeout(() => {
      this.cutscenePrePhase = null;
      this.hideAllCutscenes();

      this.audio.playTripleAccelRoar();
      this.triggerFlash(1.0);
      this.screenShake = 32;
      this.createShockwave(this.boss.x, this.boss.y, '#d500f9', 550, 20);
      this.createShockwave(this.boss.x, this.boss.y, '#00f0ff', 400, 15);

      // Phase 4 activation
      this.phase = 4;
      this.boss.phase = 4;
      this.boss.maxHp = this.difficulty === 'LEET_PLUS' ? 3000 : (this.difficulty === 'LEET' ? 2250 : 1500);
      this.boss.hp = this.boss.maxHp; // Refill HP for the ultimate phase!
      this.boss.isCutsceneLocked = false;
      this.boss.isTeleporting = false;
      this.boss.teleportState = 'IDLE';
      this.boss.teleportTimer = 0;
      this.boss.teleportDest = null;
      this.boss.teleportOnLand = null;
      this.boss.teleportAlpha = 1.0;
      this.state = 'PLAYING';

      // Camera returns smoothly
      this.targetCameraZoom = 1.0;
      this.targetCameraFocusX = this.width / 2;
      this.targetCameraFocusY = this.height / 2;

      // Update HUD for Triple Accel
      document.getElementById('boss-name-text').innerText = '최강의 리트냥이 (트리플 악셀)';
      const badge = document.getElementById('boss-badge');
      badge.innerText = this.difficulty === 'LEET_PLUS' ? 'PHASE 4: 트리플 악셀 (LEET?)' : (this.difficulty === 'LEET' ? 'PHASE 4: 트리플 악셀 (LEET)' : 'PHASE 4: 트리플 악셀 (불수능)');
      badge.style.borderColor = '#d500f9';
      badge.style.color = '#e040fb';
      badge.style.textShadow = '0 0 14px #d500f9';
      document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #00f0ff 0%, #ff5722 45%, #d500f9 100%)';

      this.audio.startBGM(4);
      this.addPopupText(this.boss.x, this.boss.y - 80, "트리플 악셀 각성 완료!!", "#e040fb", 40);
    }, 2000);
  }

  triggerGoldenAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // Clear projectiles & cameras
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Reset teleport state
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';
    this.boss.teleportTimer = 0;
    this.boss.teleportDest = null;
    this.boss.teleportOnLand = null;
    this.boss.teleportAlpha = 1.0;

    // In-game 4-Stage Pre-Cutscene Motion Sequence (0.5s per motion = total 2.0s)
    this.cutscenePrePhase = 'GOLDEN';
    this.cutscenePreStage = 1;

    // Stage 1 (0.0s): 황금빛 초월 의식 집중
    this.targetCameraZoom = 2.7;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y - 25;
    this.screenShake = 12;
    this.audio.playTensionRiser();
    this.createShockwave(this.boss.x, this.boss.y, '#ffd700', 260, 12);
    this.addPopupText(this.boss.x, this.boss.y - 95, "✨ 황금빛 초월 의식 집중... (1/4)", "#ffd700", 24);

    // Spawn convergence particles: Holy Gold + Pure Amber + Celestial White
    for (let i = 0; i < 45; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 180 + Math.random() * 120;
      const col = (i % 3 === 0) ? '#ffd700' : (i % 3 === 1 ? '#fff9c4' : '#ffab00');
      this.particles.push({
        x: this.boss.x + Math.cos(ang) * dist,
        y: (this.boss.y - 25) + Math.sin(ang) * dist,
        vx: -Math.cos(ang) * (dist / 14),
        vy: -Math.sin(ang) * (dist / 14),
        radius: 3 + Math.random() * 5,
        color: col,
        life: 20,
        maxLife: 20
      });
    }

    // Stage 2 (0.5s): 황금 뇌파 절대 공명
    setTimeout(() => {
      this.cutscenePreStage = 2;
      this.screenShake = 18;
      this.createShockwave(this.boss.x, this.boss.y + 40, '#ffd700', 320, 16);
      this.addPopupText(this.boss.x, this.boss.y - 95, "✨ 황금 뇌파 절대 공명! (2/4)", "#ffea00", 26);

      for (let i = 0; i < 30; i++) {
        const a = Math.random() * Math.PI * 2;
        const d = 30 + Math.random() * 70;
        const col = (i % 3 === 0) ? '#ffd700' : (i % 3 === 1 ? '#ffffff' : '#ffb300');
        this.particles.push({
          x: this.boss.x + Math.cos(a) * d,
          y: this.boss.y + 40 + Math.sin(a) * (d * 0.4),
          vx: Math.cos(a) * 4.5,
          vy: Math.sin(a) * 2.2,
          radius: Math.random() * 4 + 2,
          color: col,
          glow: '#ffffff',
          life: 18,
          maxLife: 18
        });
      }
    }, 500);

    // Stage 3 (1.0s): 브레인 풀악셀 영혼 점화
    setTimeout(() => {
      this.cutscenePreStage = 3;
      this.screenShake = 25;
      this.audio.playTripleAccelRoar();
      this.triggerFlash(0.7);
      this.createShockwave(this.boss.x, this.boss.y, '#ffab00', 420, 18);
      this.addPopupText(this.boss.x, this.boss.y - 95, "✨ 브레인 풀악셀 영혼 점화! (3/4)", "#ffab00", 28);

      for (let i = 0; i < 45; i++) {
        const col = (i % 3 === 0) ? '#ffd700' : (i % 3 === 1 ? '#fff59d' : '#ff9100');
        this.particles.push({
          x: this.boss.x + (Math.random() - 0.5) * 70,
          y: this.boss.y + 40 - Math.random() * 130,
          vx: (Math.random() - 0.5) * 7,
          vy: -Math.random() * 9 - 3,
          radius: Math.random() * 6 + 3,
          color: col,
          glow: '#ffd700',
          life: 24,
          maxLife: 24
        });
      }
    }, 1000);

    // Stage 4 (1.5s): 브레인 풀악셀 개안!! 황금 캘리그래피 & 대폭발
    setTimeout(() => {
      this.cutscenePreStage = 4;
      this.screenShake = 35;
      this.triggerFlash(0.95);
      this.createShockwave(this.boss.x, this.boss.y, '#ffd700', 580, 24);
      this.addPopupText(this.boss.x, this.boss.y - 95, "👑✨ 브레인 풀악셀 개안!! (4/4) ✨👑", "#ffffff", 36);

      for (let i = 0; i < 60; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = Math.random() * 11 + 4;
        const col = (i % 3 === 0) ? '#ffd700' : (i % 3 === 1 ? '#ffffff' : '#ffab00');
        this.particles.push({
          x: this.boss.x,
          y: this.boss.y - 20,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          radius: Math.random() * 7 + 3,
          color: col,
          glow: '#ffd700',
          life: 28,
          maxLife: 28
        });
      }
    }, 1500);

    // Stage 5 (2.0s): 풀스크린 브레인 풀악셀 컷씬 레이어로 전환!
    setTimeout(() => {
      this.cutscenePrePhase = null;

      this.showCutsceneStage('golden-accel-cutscene');

      this.audio.playTripleAccelRoar();
      this.triggerFlash(0.95);
      this.screenShake = 38;

      // Stage 6: Return to Arena as Phase 5 (FINAL PHASE)
      setTimeout(() => {
        this.triggerFlash(1.0);
        this.screenShake = 32;
        this.createShockwave(this.boss.x, this.boss.y, '#ffd700', 600, 22);
        this.createShockwave(this.boss.x, this.boss.y, '#ffffff', 420, 16);

        this.hideAllCutscenes();

        // Phase 5 activation
        this.phase = 5;
        this.boss.phase = 5;
        this.boss.maxHp = this.difficulty === 'LEET_PLUS' ? 2240 : 1600;
        this.boss.hp = this.boss.maxHp; // Refill HP for Final Phase 5
        this.boss.isCutsceneLocked = false;
        this.boss.isTeleporting = false;
        this.boss.teleportState = 'IDLE';
        this.boss.teleportTimer = 0;
        this.boss.teleportDest = null;
        this.boss.teleportOnLand = null;
        this.boss.teleportAlpha = 1.0;
        this.state = 'PLAYING';

        // Camera returns smoothly
        this.targetCameraZoom = 1.0;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;

        // Update HUD for Brain Full Accel
        document.getElementById('boss-name-text').innerText = '최강의 리트냥이 (브레인 풀악셀)';
        const badge = document.getElementById('boss-badge');
        badge.innerText = this.difficulty === 'LEET_PLUS' ? 'FINAL PHASE 5: 브레인 풀악셀 (LEET?)' : 'FINAL PHASE 5: 브레인 풀악셀 (LEET)';
        badge.style.borderColor = '#ffd700';
        badge.style.color = '#ffd700';
        badge.style.textShadow = '0 0 16px #ffd700';
        document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #ffd700 0%, #ffab00 50%, #ffffff 100%)';

        this.audio.startBGM(4);
        this.player.hp = this.player.maxHp;
        this.player.stamina = this.player.maxStamina;
        this.updateHUD();
        this.addPopupText(this.player.x, this.player.y - 35, "✨ 브레인 풀악셀 돌파 보상! 체력 100% 회복!", "#69f0ae", 22);
        this.addPopupText(this.boss.x, this.boss.y - 80, "✨👑 브레인 풀악셀 최종 강림! 👑✨", "#ffd700", 42);
      }, 2800);
    }, 2000);
  }

  triggerPerfectReadingCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];
    this.boss.isTeleporting = false;
    this.boss.teleportState = 'IDLE';

    const fbStage = document.getElementById('perfect-flashback-cutscene');
    const fbImg = document.getElementById('flashback-img');
    const fbMock = document.getElementById('flashback-mockeries');
    const fbSub = document.getElementById('flashback-subtitle');
    const layer = document.getElementById('cutscene-layer');

    const mockeries = [
      { text: '"야 저게 리트 만점자래 ㅋㅋ"', x: '8%', y: '14%', delay: 200 },
      { text: '"또 레이드 당해서 눕네 ㅉㅉ"', x: '58%', y: '18%', delay: 600 },
      { text: '"패링 한 번에 녹는 허접 보스"', x: '12%', y: '38%', delay: 1000 },
      { text: '"고카페인 궁극기만 켜도 잡히네 ㅋㅋ"', x: '52%', y: '44%', delay: 1400 },
      { text: '"만점자 타이틀 반납해라 ㅋㅋ"', x: '15%', y: '64%', delay: 1850 },
      { text: '"이제 끝물 아니냐?"', x: '64%', y: '68%', delay: 2300 },
    ];

    if (layer && fbStage && fbImg && fbMock && fbSub) {
      this.hideAllCutscenes();
      layer.classList.add('active');
      fbStage.style.display = 'flex';
      fbImg.src = 'assets/perfect_reading/flashback_1.jpg';
      fbImg.classList.remove('zooming');
      void fbImg.offsetWidth;
      fbImg.classList.add('zooming');
      fbMock.innerHTML = '';
      fbSub.innerText = '“…왜 다들 나만 조롱하고 괴롭히는 거지?”';

      this.audio.playTensionRiser();

      mockeries.forEach(m => {
        setTimeout(() => {
          if (this.state !== 'CUTSCENE') return;
          const div = document.createElement('div');
          div.className = 'mockery-quote';
          div.style.left = m.x;
          div.style.top = m.y;
          div.innerText = m.text;
          fbMock.appendChild(div);
        }, m.delay);
      });
    }

    // Stage 2 (3.2s): Angry Awakening Flashback 2
    setTimeout(() => {
      if (fbImg && fbMock && fbSub) {
        this.triggerFlash(0.65);
        this.screenShake = 18;
        this.audio.playHeartBeat();
        fbMock.innerHTML = '';
        fbImg.src = 'assets/perfect_reading/flashback_2.jpg';
        fbSub.innerText = '“더 이상은 못 참아… 그 잘난 ‘궁극기’부터 부숴주지.”';
      }
    }, 3200);

    // Stage 3 (5.1s): Return to arena -> Boss smoothly flies to Ultimate UI & Punches to Shatter!
    setTimeout(() => {
      this.hideAllCutscenes();
      this.boss.x = this.width / 2;
      this.boss.y = this.height * 0.28;
      this.boss.hoverHeight = 0;
      this.perfectPunchActive = true;
      this.perfectPunchFrame = 0;

      // Target #slot-ultimate (or #touch-btn-ult on mobile)
      const ultSlot = document.getElementById('slot-ultimate');
      const touchUlt = document.getElementById('touch-btn-ult');
      let targetX = this.width * 0.72;
      let targetY = this.height * 0.85;
      const activeEl = (ultSlot && ultSlot.getBoundingClientRect().width > 0) ? ultSlot : touchUlt;
      if (activeEl) {
        const rect = activeEl.getBoundingClientRect();
        if (rect.width > 0) {
          targetX = rect.left + rect.width / 2;
          targetY = rect.top + rect.height / 2;
        }
      }

      // Keep full arena visible so the boss flying from center to UI is clearly seen!
      this.targetCameraZoom = 1.0;
      this.targetCameraFocusX = this.width / 2;
      this.targetCameraFocusY = this.height / 2;

      const startX = this.boss.x;
      const startY = this.boss.y;
      const punchStandX = Math.max(80, targetX - 75);
      const punchStandY = Math.max(80, targetY - 25);

      // Phase A (0 ~ 650ms): Smoothly dash to the Ultimate UI with afterimages
      const flyStart = performance.now();
      const flyDuration = 650;
      const flyStep = (now) => {
        if (!this.perfectPunchActive) return;
        const t = Math.min(1, (now - flyStart) / flyDuration);
        const ease = 1 - Math.pow(1 - t, 3);
        this.boss.x = startX + (punchStandX - startX) * ease;
        this.boss.y = startY + (punchStandY - startY) * ease;
        if (Math.random() < 0.5) {
          this.afterimages.push({ x: this.boss.x, y: this.boss.y, radius: 34, alpha: 0.55, color: '#ffffff' });
        }
        if (t < 1) {
          requestAnimationFrame(flyStep);
        }
      };
      requestAnimationFrame(flyStep);

      // Phase B (650ms ~ 1850ms): Play 10-frame punch animation right next to Ultimate UI!
      for (let step = 0; step < 10; step++) {
        setTimeout(() => {
          this.perfectPunchFrame = step;
          if (step === 6) {
            // IMPACT: Shatter Ultimate UI!
            this.ultimateDisabled = true;
            this.player.ultimateActive = false;
            this.player.ultimateTimer = 0;
            this.player.ultimateGauge = 0;
            if (ultSlot) ultSlot.classList.add('shattered');
            if (touchUlt) touchUlt.classList.add('shattered');

            this.audio.playExplosion();
            this.triggerFlash(0.9);
            this.screenShake = 36;
            this.createShockwave(targetX, targetY, '#ffffff', 280, 14);
            this.createShockwave(targetX, targetY, '#ff1744', 180, 10);
            this.addPopupText(targetX, targetY - 50, '💥 궁극기 UI 파괴!!', '#ff1744', 30);

            for (let k = 0; k < 28; k++) {
              const a = Math.random() * Math.PI * 2;
              const spd = Math.random() * 8 + 3;
              this.particles.push({
                x: targetX, y: targetY,
                vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
                radius: Math.random() * 5 + 2,
                color: k % 2 === 0 ? '#ffffff' : '#ff5252',
                life: 30, maxLife: 30
              });
            }

            // Spawn 18 Ultimate Shards that burst out then fly to player for FULL HP heal!
            this.perfectShards = [];
            for (let s = 0; s < 18; s++) {
              const ang = (Math.PI * 2 * s) / 18 + Math.random() * 0.25;
              const spd = 5 + Math.random() * 6;
              this.perfectShards.push({
                x: targetX,
                y: targetY,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                delay: 16 + Math.floor(s * 0.8),
                color: s % 3 === 0 ? '#ffd700' : (s % 3 === 1 ? '#69f0ae' : '#ffffff'),
                size: 6 + (s % 3) * 2
              });
            }
          }
        }, 650 + step * 120);
      }
    }, 5100);

    // Stage 4 (7.0s): Boss returns to center & plays 4-stage Perfect Reading Awakening!
    setTimeout(() => {
      // Ensure player is fully healed from absorbed shards if any remained
      if (this.player.hp < this.player.maxHp) {
        this.player.hp = this.player.maxHp;
        this.player.stamina = this.player.maxStamina;
        this.updateHUD();
      }
      this.perfectPunchActive = false;
      this.boss.x = this.width / 2;
      this.boss.y = this.height * 0.44;
      this.targetCameraZoom = 1.35;
      this.targetCameraFocusX = this.boss.x;
      this.targetCameraFocusY = this.boss.y;

      this.cutscenePrePhase = 'PERFECT';
      this.cutscenePreStage = 1;
      this.audio.playTensionRiser();
      this.createShockwave(this.boss.x, this.boss.y, '#ffffff', 220, 10);
      this.addPopupText(this.boss.x, this.boss.y - 115, '📖 모든 지문을 꿰뚫는다... (1/4)', '#ffffff', 22);

      setTimeout(() => {
        this.cutscenePreStage = 2;
        this.screenShake = 14;
        this.createShockwave(this.boss.x, this.boss.y, '#e0f7fa', 280, 12);
        this.addPopupText(this.boss.x, this.boss.y - 115, '📖 사고 속도 극대화! (2/4)', '#e0f7fa', 24);
      }, 500);

      setTimeout(() => {
        this.cutscenePreStage = 3;
        this.screenShake = 22;
        this.audio.playBrainAccelRoar();
        this.triggerFlash(0.55);
        this.createShockwave(this.boss.x, this.boss.y, '#ffffff', 380, 16);
        this.addPopupText(this.boss.x, this.boss.y - 115, '📖 절대 지성 해방! (3/4)', '#ffffff', 26);
      }, 1000);

      setTimeout(() => {
        this.cutscenePreStage = 4;
        this.screenShake = 30;
        this.triggerFlash(0.85);
        this.createShockwave(this.boss.x, this.boss.y, '#ffffff', 500, 20);
        this.addPopupText(this.boss.x, this.boss.y - 115, '📖 『퍼팩트 리딩──────!!!』', '#ffffff', 30);
      }, 1500);

      // Stage 5 (2.1s after Stage 4 start): Activate Phase 6!
      setTimeout(() => {
        this.cutscenePrePhase = null;
        this.phase = 6;
        this.boss.phase = 6;
        this.boss.y = this.height * 0.28;
        this.boss.maxHp = 4480; // 2x nerfed Phase 5 HP (2240 * 2)
        this.boss.hp = this.boss.maxHp;
        this.boss.isCutsceneLocked = false;
        this.state = 'PLAYING';

        this.targetCameraZoom = 1.0;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;

        document.getElementById('boss-name-text').innerText = '절대지성 리트냥이 (퍼팩트 리딩)';
        const badge = document.getElementById('boss-badge');
        badge.innerText = 'FINAL PHASE 6: 퍼팩트 리딩 (궁극기 파괴)';
        badge.style.borderColor = '#ffffff';
        badge.style.color = '#ffffff';
        badge.style.textShadow = '0 0 14px #ffffff';
        document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #ffffff 0%, #b0bec5 50%, #80deea 100%)';

        this.audio.startBGM(4);
        this.addPopupText(this.boss.x, this.boss.y - 80, '📖 퍼팩트 리딩 강림! (패링 -90% / 궁극기 봉인)', '#ffffff', 28);
      }, 1900);
    }, 7000);
  }

  drawECGFlatline() {
    const canvas = document.getElementById('ecg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth || 700;
    canvas.height = 100;

    let x = 0;
    const midY = canvas.height / 2;
    ctx.strokeStyle = '#ff2222';
    ctx.lineWidth = 3;
    ctx.shadowColor = '#ff0000';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, midY);

    const animECG = () => {
      if (x < canvas.width) {
        x += 8;
        if (x < 180) {
          // Normal heartbeat wave
          const offset = Math.sin(x * 0.1) * (x % 60 < 20 ? 30 : 0);
          ctx.lineTo(x, midY - offset);
        } else {
          // Flatline flat straight line
          ctx.lineTo(x, midY);
        }
        ctx.stroke();
        requestAnimationFrame(animECG);
      }
    };
    animECG();
  }

  // ============================================================================
  // 7. GAME LOOP & UPDATE LOGIC
  // ============================================================================
  gameLoop() {
    this.time++;

    this.update();
    this.render();

    this.requestFrame();
  }

  update() {
    // Dynamic Camera Zoom & Pan Interpolation
    this.cameraZoom += (this.targetCameraZoom - this.cameraZoom) * 0.12;
    this.cameraFocusX += (this.targetCameraFocusX - this.cameraFocusX) * 0.12;
    this.cameraFocusY += (this.targetCameraFocusY - this.cameraFocusY) * 0.12;

    if (this.screenShake > 0) this.screenShake--;

    if (this.state === 'MENU') {
      this.updateParticles();
      return;
    }
    if (this.state === 'CUTSCENE') {
      this.updateParticles();
      return;
    }
    if (this.state !== 'PLAYING') return;

    this.battlePlayFrames++;

    this.updatePlayer();
    this.updateBoss();
    if (this.difficulty === 'CHEAT') {
      this.updateCheatExamGimmicks();
    }
    this.updateProjectiles();
    this.updateSurveillanceCameras();
    this.updateParticles();
    this.checkCollisions();
    this.updateHUD();
  }

  updatePlayer() {
    const p = this.player;

    // Movement
    let dx = 0, dy = 0;
    if (this.isActionActive('moveUp')) dy -= 1;
    if (this.isActionActive('moveDown')) dy += 1;
    if (this.isActionActive('moveLeft')) dx -= 1;
    if (this.isActionActive('moveRight')) dx += 1;

    // Incorporate Mobile/Tablet Virtual Joystick
    if (this.joystick && this.joystick.active) {
      dx += this.joystick.dx;
      dy += this.joystick.dy;
    }

    let speed = p.speed;
    if (p.ultimateActive) speed *= 1.35;
    if (this.difficulty === 'CHEAT') {
      if (this.cheatExam.freezeTimer > 0) {
        speed = 0;
      } else if (this.cheatExam.slowActive) {
        speed *= 0.4;
      }
      if (this.cheatExam.slowTimer > 0) {
        this.cheatExam.slowTimer--;
        if (this.cheatExam.slowTimer <= 0) this.cheatExam.slowActive = false;
      }
      // Standing still slowly increases suspicion
      if (dx === 0 && dy === 0 && !p.isDashing) {
        this.cheatExam.riskLevel = Math.min(100, this.cheatExam.riskLevel + 0.06);
      }
    }

    if (Math.hypot(p.knockbackVx || 0, p.knockbackVy || 0) > 1.2) {
      p.x += p.knockbackVx;
      p.y += p.knockbackVy;
      this.afterimages.push({ x: p.x, y: p.y, radius: p.radius, alpha: 0.7, color: '#ff1744' });

      const minX = p.radius + 10;
      const maxX = this.width - p.radius - 10;
      const minY = p.radius + 60;
      const maxY = this.height - p.radius - 80;
      let hitWall = false;
      if (p.x <= minX) { p.x = minX; p.knockbackVx = Math.abs(p.knockbackVx) * 0.45; hitWall = true; }
      else if (p.x >= maxX) { p.x = maxX; p.knockbackVx = -Math.abs(p.knockbackVx) * 0.45; hitWall = true; }
      if (p.y <= minY) { p.y = minY; p.knockbackVy = Math.abs(p.knockbackVy) * 0.45; hitWall = true; }
      else if (p.y >= maxY) { p.y = maxY; p.knockbackVy = -Math.abs(p.knockbackVy) * 0.45; hitWall = true; }

      if (hitWall && !p.knockbackWallHit) {
        p.knockbackWallHit = true;
        this.screenShake = 32;
        this.audio.playExplosion();
        this.createShockwave(p.x, p.y, '#ff5252', 160, 10);
        this.addPopupText(p.x, p.y - 35, '💥 벽 충돌!!', '#ff1744', 24);
        this.playerTakeDamage(18);
      }

      p.knockbackVx *= 0.90;
      p.knockbackVy *= 0.90;
    } else if (p.isDashing) {
      p.x += p.dashDir.x * speed * 2.2;
      p.y += p.dashDir.y * speed * 2.2;
      p.dashTimer--;

      // Spawn Ghost Afterimage
      if (p.dashTimer % 3 === 0) {
        this.afterimages.push({
          x: p.x,
          y: p.y,
          radius: p.radius,
          alpha: 0.6,
          color: '#00e5ff'
        });
      }

      if (p.dashTimer <= 0) p.isDashing = false;
    } else {
      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        if (len > 0.001) {
          p.lastMoveDir = { x: dx / len, y: dy / len };
        }
        if (len > 1) {
          dx /= len;
          dy /= len;
        }
      }
      p.x += dx * speed;
      p.y += dy * speed;
    }

    // Boundaries
    p.x = Math.max(p.radius + 10, Math.min(this.width - p.radius - 10, p.x));
    p.y = Math.max(p.radius + 60, Math.min(this.height - p.radius - 80, p.y));

    // Facing Angle (Locked to boss if Auto-Aim ON, otherwise mouse)
    if (this.autoAim && this.boss && !this.boss.isCutsceneLocked) {
      p.facingAngle = Math.atan2(this.boss.y - p.y, this.boss.x - p.x);
    } else {
      p.facingAngle = Math.atan2(this.mouse.y - p.y, this.mouse.x - p.x);
    }

    // Stamina Regen
    if (p.stamina < p.maxStamina) p.stamina = Math.min(p.maxStamina, p.stamina + 0.35);

    // Cooldowns
    if (p.dashCooldown > 0) p.dashCooldown--;
    if (p.invulnTimer > 0) {
      p.invulnTimer--;
      if (p.invulnTimer <= 0) p.isInvulnerable = false;
    }

    // Parry Timer
    if (p.isParrying) {
      p.parryTimer--;
      if (p.parryTimer <= 0) p.isParrying = false;
    }
    if (p.parryCooldown > 0) p.parryCooldown--;

    // Ultimate Timer, Cooldown & Gauge
    if (p.ultimateActive) {
      p.ultimateTimer--;
      if (p.ultimateTimer <= 0) {
        p.ultimateActive = false;
        p.ultimateCooldown = 180; // 3초 쿨타임
      }
    } else if (p.ultimateCooldown > 0) {
      p.ultimateCooldown--;
    } else if (p.ultimateGauge < 100) {
      // Natural passive charge (+0.025% per frame; 3x inside Cheating Zone)
      const passiveGain = (this.difficulty === 'CHEAT' && this.cheatExam.inCheatZone) ? 0.075 : 0.025;
      p.ultimateGauge = Math.min(100, p.ultimateGauge + passiveGain);
    }

    // Auto-fire while Auto-Aim is on, or attack action active (mouse click or attack key held)
    const shouldFire = (this.autoAim && this.state === 'PLAYING' && !this.boss.isCutsceneLocked) ||
                       this.isActionActive('attack');
    if (shouldFire && p.shootCooldown <= 0) {
      this.firePlayerPenBullet();
      const baseCd = p.ultimateActive ? 6 : 8;
      p.shootCooldown = (this.difficulty === 'CHEAT' && this.cheatExam.inCheatZone) ? Math.max(2, Math.floor(baseCd / 2)) : baseCd;
    }
    if (p.shootCooldown > 0) p.shootCooldown--;
  }

  updateBoss() {
    const b = this.boss;
    if (b.isCutsceneLocked) return;

    if (b.isTeleporting) {
      this.updateBossTeleport();
      return;
    }

    // Natural, Smooth Multi-Joint Physics & Gliding Movement
    b.moveTimer++;
    if (b.moveTimer % 150 === 0) {
      // Smooth sinusoidal orbital patrolling around top area
      const angle = this.time * 0.015;
      b.targetX = this.width * 0.5 + Math.sin(angle) * (this.width * 0.28);
      b.targetY = this.height * 0.22 + Math.cos(angle * 1.6) * (this.height * 0.07);
    }

    // Spring damping for super smooth fluid glide (no robotic linear snapping)
    const dx = b.targetX - b.x;
    const dy = b.targetY - b.y;
    b.ax = dx * 0.0035;
    b.ay = dy * 0.0035;
    b.vx = (b.vx + b.ax) * 0.92;
    b.vy = (b.vy + b.ay) * 0.92;
    b.x += b.vx;
    b.y += b.vy;

    // Smooth floating hover bobbing
    b.hoverHeight = Math.sin(this.time * 0.045) * 12 + Math.cos(this.time * 0.02) * 5;

    // Dynamic banking tilt with movement inertia
    const targetTilt = Math.max(-0.22, Math.min(0.22, b.vx * 0.035));
    b.tilt += (targetTilt - b.tilt) * 0.08;

    // Multi-segment Cloth Dynamics (Flowing Coat Tails)
    let prevX = b.x;
    let prevY = b.y + 35 + b.hoverHeight;
    for (let i = 0; i < b.clothTails.length; i++) {
      const seg = b.clothTails[i];
      const targetSegX = prevX - b.vx * (i + 1) * 0.75 + Math.sin(this.time * 0.08 + i) * 3;
      const targetSegY = prevY + 16 - b.vy * 0.4;
      seg.x += (targetSegX - seg.x) * 0.25;
      seg.y += (targetSegY - seg.y) * 0.25;
      prevX = seg.x;
      prevY = seg.y;
    }

    // Eye flame ribbon trail (Phase 2 & 3: Anchored to realistic face coordinates)
    if (this.phase >= 2) {
      const localEyeX = 19.5;
      const localEyeY = -52.2;
      const eyeX = b.x + localEyeX * Math.cos(b.tilt) - localEyeY * Math.sin(b.tilt);
      const eyeY = b.y + b.hoverHeight + localEyeX * Math.sin(b.tilt) + localEyeY * Math.cos(b.tilt);
      b.eyeTrail.push({
        x: eyeX,
        y: eyeY,
        vx: -b.vx * 0.5 - 1.4 + (Math.random() - 0.5) * 0.8,
        vy: -b.vy * 0.5 - 1.6 + (Math.random() - 0.5) * 0.8,
        size: Math.random() * 4.5 + 3,
        alpha: 1.0,
        life: 22
      });

      for (let i = b.eyeTrail.length - 1; i >= 0; i--) {
        const et = b.eyeTrail[i];
        et.x += et.vx;
        et.y += et.vy;
        et.alpha -= 0.045;
        et.size *= 0.95;
        if (et.alpha <= 0) b.eyeTrail.splice(i, 1);
      }
    }

    b.auraAngle += 0.03;

    // Execute Attacks according to Phase
    const isCheatingGroggy = this.difficulty === 'CHEAT' && this.cheatExam.bossGroggyTimer > 0;
    if (this.phase === 1) {
      if (!isCheatingGroggy) {
        const prevLen = this.bossBullets.length;
        this.bossAttackPhase1();
        if (this.difficulty === 'CHEAT' && this.cheatExam.flipActive) {
          for (let i = prevLen; i < this.bossBullets.length; i++) {
            this.bossBullets[i].x = this.width - this.bossBullets[i].x;
            this.bossBullets[i].vx = -this.bossBullets[i].vx;
          }
        }
      }

      // Trigger Phase 2 at 50% HP
      if (b.hp <= b.maxHp * 0.5) {
        this.triggerBrainAccelCutscene();
      }
    } else if (this.phase === 2) {
      // Continuous Brain Accel Blue Eye & Aura Sparks
      if (Math.random() < 0.6) {
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 55,
          y: b.y + b.hoverHeight + (Math.random() - 0.5) * 80,
          vx: (Math.random() - 0.5) * 3,
          vy: -Math.random() * 4 - 1,
          radius: Math.random() * 4 + 2,
          color: Math.random() < 0.7 ? '#00e5ff' : '#2979ff',
          life: 25,
          maxLife: 25
        });
      }

      if (!isCheatingGroggy) {
        const prevLen = this.bossBullets.length;
        this.bossAttackPhase2();
        if (this.difficulty === 'CHEAT' && this.cheatExam.flipActive) {
          for (let i = prevLen; i < this.bossBullets.length; i++) {
            this.bossBullets[i].x = this.width - this.bossBullets[i].x;
            this.bossBullets[i].vx = -this.bossBullets[i].vx;
          }
        }
      }

      // Trigger Phase 3 (Heart Accel) at 0% HP (CHEAT mode ends in Victory!)
      if (b.hp <= 0) {
        b.hp = 0;
        if (this.difficulty === 'CHEAT') {
          this.triggerVictory();
        } else {
          this.triggerHeartAccelCutscene();
        }
      }
    } else if (this.phase === 3) {
      // Continuous Burning Orange Fire & Blue Brain Flames (Realistic Combustion)
      for (let k = 0; k < 3; k++) {
        // Orange / Red heart fire along coat tails and torso
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 65,
          y: b.y + b.hoverHeight + (Math.random() - 0.5) * 110 + 20,
          vx: (Math.random() - 0.5) * 3.5,
          vy: -Math.random() * 5.5 - 2, // rising flames
          radius: Math.random() * 6 + 2,
          color: Math.random() < 0.6 ? '#ff3d00' : (Math.random() < 0.5 ? '#ff9100' : '#ffd600'),
          life: 28,
          maxLife: 28
        });
      }
      // Blue eye / brain sparks from Left Book ("브레인 악셀 1")
      if (Math.random() < 0.6) {
        this.particles.push({
          x: b.x - 5 + (Math.random() - 0.5) * 20,
          y: b.y + b.hoverHeight + 25 + (Math.random() - 0.5) * 20,
          vx: (Math.random() - 0.5) * 2,
          vy: -Math.random() * 3 - 1,
          radius: Math.random() * 3 + 1,
          color: '#00e5ff',
          life: 20,
          maxLife: 20
        });
      }

      this.bossAttackPhase3();

      // 불수능 모드(HARD) 및 LEET 시험 모드(LEET / LEET_PLUS)에서 3페이즈 50% HP 도달 시 -> 4페이즈 (트리플 악셀) 각성!
      if ((this.difficulty === 'HARD' || this.difficulty === 'LEET' || this.difficulty === 'LEET_PLUS') && b.hp <= b.maxHp * 0.5) {
        this.triggerTripleAccelCutscene();
      } else if (b.hp <= 0) {
        b.hp = 0;
        this.triggerVictory();
      }
    } else if (this.phase === 4) {
      // Continuous Triple Accel Void Flames (Cyan + Orange + Purple)
      for (let k = 0; k < 4; k++) {
        const col = (k % 3 === 0) ? '#d500f9' : (k % 3 === 1 ? '#00e5ff' : '#ff3d00');
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 75,
          y: b.y + b.hoverHeight + (Math.random() - 0.5) * 120 + 20,
          vx: (Math.random() - 0.5) * 4,
          vy: -Math.random() * 6 - 2,
          radius: Math.random() * 6 + 2,
          color: col,
          life: 30,
          maxLife: 30
        });
      }

      this.bossAttackPhase4();

      // LEET 난이도에서 4페이즈 50% HP 이하 도달 시 -> 5페이즈 (브레인 풀악셀) 각성!
      if ((this.difficulty === 'LEET' || this.difficulty === 'LEET_PLUS') && b.hp <= b.maxHp * 0.5) {
        this.triggerGoldenAccelCutscene();
      } else if (b.hp <= 0) {
        b.hp = 0;
        this.triggerVictory();
      }
    } else if (this.phase === 5) {
      // Continuous Golden Accel Holy Flames (Holy Gold + White + Amber)
      for (let k = 0; k < 5; k++) {
        const col = (k % 3 === 0) ? '#ffd700' : (k % 3 === 1 ? '#fff9c4' : '#ffab00');
        this.particles.push({
          x: b.x + (Math.random() - 0.5) * 85,
          y: b.y + b.hoverHeight + (Math.random() - 0.5) * 130 + 20,
          vx: (Math.random() - 0.5) * 4.5,
          vy: -Math.random() * 7 - 2.5,
          radius: Math.random() * 7 + 2,
          color: col,
          life: 32,
          maxLife: 32
        });
      }

      this.bossAttackPhase5();

      // Final Victory when Phase 5 Brain Full Accel is defeated (LEET_PLUS awakens to Phase 6: Perfect Reading!)
      if (b.hp <= 0) {
        b.hp = 0;
        if (this.difficulty === 'LEET_PLUS') {
          this.triggerPerfectReadingCutscene();
        } else {
          this.triggerVictory();
        }
      }
    } else if (this.phase === 6) {
      // Phase 6: 50% HP Final Reading Desperation Trigger (no refill, final boss escalation!)
      if (b.hp <= b.maxHp * 0.5 && b.hp > 0 && !this.perfectFinalMode) {
        this.perfectFinalMode = true;
        this.perfectFocus.cooldown = Math.min(this.perfectFocus.cooldown, 660);
        this.screenShake = 24;
        this.triggerFlash(0.65);
        this.audio.playBrainAccelRoar();
        this.createShockwave(b.x, b.y, '#ff1744', 440, 14);
        this.createShockwave(b.x, b.y, '#ffffff', 300, 10);
        this.addPopupText(b.x, b.y - 90, '📖 『최종 독해 : 절대 명제 전개!!』', '#ff8a80', 30);
        const badge = document.getElementById('boss-badge');
        if (badge) {
          badge.innerText = 'FINAL: 퍼팩트 리딩 (최종 독해)';
          badge.style.borderColor = '#ff5252';
          badge.style.color = '#ff8a80';
        }
        document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #ff5252 0%, #ffffff 50%, #80deea 100%)';
      }

      // Phase 6: Perfect Reading Focus Stance & White-Silver Aura Sparks
      const focusCd = this.perfectFinalMode ? 660 : 840;
      if (this.perfectFocus.kicking) {
        this.perfectFocus.kickTimer++;
        const frameDur = this.perfectFocus.kickFrame >= 4 ? 18 : 10;
        if (this.perfectFocus.kickTimer >= frameDur) {
          this.perfectFocus.kickTimer = 0;
          this.perfectFocus.kickFrame++;
          if (this.perfectFocus.kickFrame > 4) {
            this.perfectFocus.kicking = false;
            this.perfectFocus.active = false;
            this.perfectFocus.cooldown = focusCd;
          }
        }
      } else {
        if (this.perfectFocus.active) {
          this.perfectFocus.timer--;
          if (this.perfectFocus.timer <= 0) {
            this.perfectFocus.active = false;
            this.perfectFocus.cooldown = focusCd;
            // 4. Focus patience heal reward (+8 HP)
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 8);
            this.addPopupText(this.player.x, this.player.y - 32, '🧘 집중 인내 성공! +8 HP', '#69f0ae', 20);
          }
        } else {
          this.perfectFocus.cooldown--;
          if (this.perfectFocus.cooldown <= 0) {
            this.perfectFocus.active = true;
            this.perfectFocus.timer = 240; // 4s danger window
            this.addPopupText(b.x, b.y - 80, '⚠️ 보스 집중 상태! 패링 금지!', '#ff1744', 24);
          }
        }
        if (Math.random() < 0.7) {
          this.particles.push({
            x: b.x + (Math.random() - 0.5) * 85,
            y: b.y + b.hoverHeight + (Math.random() - 0.5) * 130 + 15,
            vx: (Math.random() - 0.5) * 4,
            vy: -Math.random() * 6 - 2,
            radius: Math.random() * 5 + 2,
            color: Math.random() < 0.6 ? '#ffffff' : '#b0bec5',
            life: 28,
            maxLife: 28
          });
        }
        this.bossAttackPhase6();
      }

      // Random-position Lightning Strikes (Phase 6)
      if (this.time % 85 === 0 && this.perfectLightnings.length <= 4) {
        const count = 2 + (Math.random() < 0.45 ? 1 : 0);
        for (let i = 0; i < count; i++) {
          this.perfectLightnings.push({
            x: 70 + Math.random() * Math.max(80, this.width - 140),
            y: this.height * (0.34 + Math.random() * 0.50),
            radius: 54,
            warnTimer: 60,
            maxWarn: 60,
            strikeTimer: 16,
            struck: false
          });
        }
      }
      for (let i = this.perfectLightnings.length - 1; i >= 0; i--) {
        const lt = this.perfectLightnings[i];
        if (lt.warnTimer > 0) {
          lt.warnTimer--;
        } else {
          if (!lt.struck) {
            lt.struck = true;
            this.audio.playExplosion();
            this.screenShake = Math.max(this.screenShake, 10);
            this.createShockwave(lt.x, lt.y, '#80deea', lt.radius * 1.4, 8);
            const pDist = Math.hypot(this.player.x - lt.x, this.player.y - lt.y);
            if (pDist < lt.radius + this.player.radius * 0.65 && !this.player.isInvulnerable) {
              this.playerTakeDamage(16);
            }
          }
          lt.strikeTimer--;
          if (lt.strikeTimer <= 0) {
            this.perfectLightnings.splice(i, 1);
          }
        }
      }

      // 5 New Phase 6 Special Patterns (Passage Walls, Web Slash, Context Fog, Chain Lightning, Clones)
      this.updatePerfectEffects();

      if (b.hp <= 0) {
        b.hp = 0;
        this.triggerVictory();
      }
    }

    // LEET_PLUS ("LEET 시험?") Enhanced Extra Volley (Zero-lag capped)
    if (this.difficulty === 'LEET_PLUS' && this.time % 75 === 0 && this.bossBullets.length < 150) {
      const p = this.player;
      const baseAng = Math.atan2(p.y - (b.y + b.hoverHeight), p.x - b.x);
      if (this.phase <= 2) {
        for (let k = -1; k <= 1; k++) {
          const a = baseAng + k * 0.22;
          this.bossBullets.push({
            x: b.x, y: b.y + b.hoverHeight,
            vx: Math.cos(a) * 5.2, vy: Math.sin(a) * 5.2,
            radius: 8, color: '#ff4081', glow: '#ffd700', type: 'normal'
          });
        }
      } else if (this.phase <= 4) {
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI * 2 * k) / 6 + this.time * 0.04;
          this.bossBullets.push({
            x: b.x, y: b.y + b.hoverHeight,
            vx: Math.cos(a) * 4.8, vy: Math.sin(a) * 4.8,
            radius: 8, color: '#ff4081', glow: '#ffffff', type: 'normal'
          });
        }
      } else {
        for (let k = -2; k <= 2; k++) {
          const a = baseAng + k * 0.16;
          this.bossBullets.push({
            x: b.x, y: b.y + b.hoverHeight,
            vx: Math.cos(a) * 5.8, vy: Math.sin(a) * 5.8,
            radius: 9, color: '#ffd700', glow: '#ff4081', type: 'meteor'
          });
        }
      }
    }
  }

  updateProjectiles() {
    // Player Bullets
    for (let i = this.playerBullets.length - 1; i >= 0; i--) {
      const pb = this.playerBullets[i];
      pb.x += pb.vx;
      pb.y += pb.vy;

      // Particle Trail
      if (Math.random() < 0.4) {
        this.particles.push({
          x: pb.x,
          y: pb.y,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: Math.random() * 2 + 1,
          color: pb.color,
          life: 12,
          maxLife: 12
        });
      }

      // Check hit on Boss
      const dist = Math.hypot(pb.x - this.boss.x, pb.y - (this.boss.y + this.boss.hoverHeight));
      if (dist < this.boss.radius + pb.radius) {
        if (!this.boss.isCutsceneLocked && this.boss.teleportState !== 'VANISHED') {
          let dmg = pb.damage;
          if (pb.isCheckmark) {
            if (this.difficulty === 'CHEAT') {
              dmg = pb.invertReduced ? 8 : Math.max(1, Math.round(dmg * 0.25));
            } else if (this.phase === 6) {
              dmg = Math.max(1, Math.round(dmg * 0.1)); // 퍼팩트 리딩: 패링 반사 데미지 90% 감소
            } else if (this.difficulty === 'LEET_PLUS' && this.phase === 5) {
              dmg = Math.max(1, Math.round(dmg * 0.625)); // LEET? 브레인 풀악셀: 반사 데미지 경감 절반 완화 (-75% -> -37.5%)
            } else if (this.difficulty === 'LEET' && this.phase === 5) {
              dmg = Math.max(1, Math.round(dmg * 0.25)); // LEET 브레인 풀악셀: 패링 반사 데미지 75% 감소
            }
          }
          if (this.difficulty === 'CHEAT' && this.cheatExam.damageBuffTimer > 0 && !pb.invertReduced) {
            dmg *= 3;
          }
          this.boss.hp -= dmg;
          if (this.phase === 6 && this.perfectEffects) {
            // 5. Steady attack safety heal (every 38 hits -> +5 HP)
            this.perfectEffects.hitHealCounter = (this.perfectEffects.hitHealCounter || 0) + 1;
            if (this.perfectEffects.hitHealCounter >= 38) {
              this.perfectEffects.hitHealCounter = 0;
              this.player.hp = Math.min(this.player.maxHp, this.player.hp + 5);
              this.addPopupText(this.player.x, this.player.y - 28, '🩹 독해 리듬 회복! +5 HP', '#69f0ae', 19);
            }
          }
          if (this.difficulty === 'CHEAT' && this.cheatExam.chargeActive) {
            this.cheatExam.chargeHits++;
          }
          this.audio.playPenShot();

          // Charge Awakening Gauge on hit (3x faster in Cheating Zone)
          if (this.player.ultimateGauge < 100 && !this.player.ultimateActive && (!this.player.ultimateCooldown || this.player.ultimateCooldown <= 0)) {
            const ultGain = (this.difficulty === 'CHEAT' && this.cheatExam.inCheatZone) ? 2.25 : 0.75;
            this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + ultGain);
          }

          // Splatter ink effect
          this.addPopupText(pb.x, pb.y - 15, `-${dmg}`, pb.color === '#ffd700' ? '#ffd700' : '#fff', 18);
          for (let k = 0; k < 6; k++) {
            this.particles.push({
              x: pb.x,
              y: pb.y,
              vx: (Math.random() - 0.5) * 5,
              vy: (Math.random() - 0.5) * 5,
              radius: Math.random() * 3 + 1,
              color: '#000',
              life: 18,
              maxLife: 18
            });
          }
        }

        if (!pb.pierce || --pb.pierce <= 0) {
          this.playerBullets.splice(i, 1);
          continue;
        }
      }

      // Out of bounds
      if (pb.x < -20 || pb.x > this.width + 20 || pb.y < -20 || pb.y > this.height + 20) {
        this.playerBullets.splice(i, 1);
      }
    }

    // Boss Bullets
    for (let i = this.bossBullets.length - 1; i >= 0; i--) {
      const bb = this.bossBullets[i];
      if (bb.type === 'boomerang') {
        if (bb.boomState === 'OUT') {
          bb.x += bb.vx;
          bb.y += bb.vy;
          bb.boomTimer--;
          if (bb.boomTimer <= 0) {
            bb.boomState = 'PAUSE';
            bb.boomTimer = 24;
          }
        } else if (bb.boomState === 'PAUSE') {
          bb.boomTimer--;
          if (bb.boomTimer <= 0) {
            bb.boomState = 'TURN';
            const ang = Math.atan2(this.player.y - bb.y, this.player.x - bb.x) + (bb.turnSign || 1) * 0.28;
            bb.vx = Math.cos(ang) * 5.2;
            bb.vy = Math.sin(ang) * 5.2;
          }
        } else {
          bb.x += bb.vx;
          bb.y += bb.vy;
        }
      } else {
        bb.x += bb.vx;
        bb.y += bb.vy;
      }

      // Check collision with Player's Parry Barrier
      if (this.player.isParrying) {
        const pDist = Math.hypot(bb.x - this.player.x, bb.y - this.player.y);
        if (pDist < this.player.radius + bb.radius + 30) {
          // Parry & Reflect bullet as Golden Checkmark (✓ 정답의 일격!)
          this.audio.playParry();
          this.screenShake = 6;
          if (this.difficulty === 'CHEAT' && bb.isGoldenParry) {
            this.cheatExam.riskLevel = Math.max(0, this.cheatExam.riskLevel - 10);
            this.cheatExam.damageBuffTimer = Math.min(480, this.cheatExam.damageBuffTimer + 120);
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 3);
            this.addPopupText(bb.x, bb.y - 20, "✓ 기만 패링! 의심도-10% & 버프+2s!", "#ffd700", 22);
          } else if (this.difficulty === 'CHEAT' && !this.cheatExam.inInvertZone) {
            this.player.hp = Math.min(this.player.maxHp, this.player.hp + 3);
            this.addPopupText(bb.x, bb.y - 20, "✓ 정답 반사! (+3 HP)", "#69f0ae", 22);
          } else {
            this.addPopupText(bb.x, bb.y - 20, "✓ 정답 반사!", "#ffd700", 22);
          }

          // Substantial Awakening Gauge reward for skillful parry!
          if (this.player.ultimateGauge < 100 && !this.player.ultimateActive && (!this.player.ultimateCooldown || this.player.ultimateCooldown <= 0)) {
            this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + 10);
          }

          const refAngle = Math.atan2((this.boss.y + this.boss.hoverHeight) - bb.y, this.boss.x - bb.x);
          this.playerBullets.push({
            x: bb.x,
            y: bb.y,
            vx: Math.cos(refAngle) * 18,
            vy: Math.sin(refAngle) * 18,
            radius: 10,
            color: '#ffd700',
            damage: 40,
            isCheckmark: true,
            invertReduced: this.difficulty === 'CHEAT' && this.cheatExam.inInvertZone
          });

          this.bossBullets.splice(i, 1);
          continue;
        }
      }

      // Check collision with Player
      const dist = Math.hypot(bb.x - this.player.x, bb.y - this.player.y);
      if (dist < this.player.radius + bb.radius) {
        if (this.difficulty === 'CHEAT' && this.cheatExam.inspectState === 'CHECK') {
          // Immune to boss bullets during freeze inspection
          this.bossBullets.splice(i, 1);
          continue;
        }
        if (!this.player.isInvulnerable) {
          const baseDmg = bb.type === 'meteor' ? 22 : 12;
          this.playerTakeDamage(this.difficulty === 'LEET_PLUS' ? baseDmg + 3 : baseDmg);
          this.bossBullets.splice(i, 1);
          continue;
        }
      }

      // 1-Bounce Wall Ricochet (for Final Reading bullets with bouncesLeft > 0)
      if (bb.bouncesLeft > 0) {
        let bounced = false;
        if (bb.x <= 8) { bb.x = 8; bb.vx = Math.abs(bb.vx); bounced = true; }
        else if (bb.x >= this.width - 8) { bb.x = this.width - 8; bb.vx = -Math.abs(bb.vx); bounced = true; }
        if (bb.y <= 8) { bb.y = 8; bb.vy = Math.abs(bb.vy); bounced = true; }
        else if (bb.y >= this.height - 8) { bb.y = this.height - 8; bb.vy = -Math.abs(bb.vy); bounced = true; }
        if (bounced) {
          bb.bouncesLeft--;
          bb.color = '#ff8a80';
          bb.glow = '#ffffff';
        }
      }

      // Out of bounds
      if (bb.x < -60 || bb.x > this.width + 60 || bb.y < -60 || bb.y > this.height + 60) {
        this.bossBullets.splice(i, 1);
      }
    }
  }

  playerTakeDamage(amount) {
    /* Admin/Creator Mode invulnerability (disabled for production):
    if (this.devGodMode) {
      this.usedDevModeInRun = true;
      return;
    }
    */
    let finalDmg = amount;
    if (this.player.ultimateActive) {
      finalDmg = amount * 0.5; // 궁 활성화 시 받는 피해 -50%
    }
    this.player.hp -= finalDmg;
    if (this.difficulty === 'CHEAT') {
      this.cheatExam.riskLevel = Math.min(100, this.cheatExam.riskLevel + 12);
    }
    this.audio.playExplosion();
    this.screenShake = 10;
    this.triggerFlash(0.25);
    const dmgDisplay = Number.isInteger(finalDmg) ? finalDmg : finalDmg.toFixed(1);
    const popupText = this.player.ultimateActive ? `-${dmgDisplay} HP (피해 50% 방어!)` : `-${dmgDisplay} HP`;
    this.addPopupText(this.player.x, this.player.y - 30, popupText, this.player.ultimateActive ? '#ffd700' : '#ff1744', 22);

    this.player.isInvulnerable = true;
    this.player.invulnTimer = 35; // 0.6s grace period

    if (this.player.hp <= 0) {
      this.player.hp = 0;
      this.triggerDefeat();
    }
  }

  updatePerfectShards() {
    if (!this.perfectShards || this.perfectShards.length === 0) return;
    const p = this.player;
    for (let i = this.perfectShards.length - 1; i >= 0; i--) {
      const s = this.perfectShards[i];
      if (s.delay > 0) {
        s.delay--;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.90;
        s.vy *= 0.90;
      } else {
        const dx = p.x - s.x;
        const dy = p.y - s.y;
        const dist = Math.hypot(dx, dy);
        if (dist < p.radius + 14) {
          this.perfectShards.splice(i, 1);
          if (this.perfectShards.length === 0) {
            p.hp = p.maxHp;
            p.stamina = p.maxStamina;
            this.updateHUD();
            this.audio.playParry();
            this.createShockwave(p.x, p.y, '#69f0ae', 190, 10);
            this.addPopupText(p.x, p.y - 38, '✨ 궁극기 파편 흡수! 체력 100% 회복!', '#69f0ae', 24);
          }
          continue;
        }
        const spd = 16;
        s.x += (dx / dist) * spd;
        s.y += (dy / dist) * spd;
      }
    }
  }

  updatePerfectEffects() {
    const pe = this.perfectEffects;
    const p = this.player;
    const b = this.boss;

    // 1. Trigger next special Phase 6 pattern every ~200 frames (faster in Final Mode)
    pe.patternCooldown--;
    if (pe.patternCooldown <= 0) {
      pe.patternCooldown = this.perfectFinalMode ? 175 : 200;
      const pickCount = this.perfectFinalMode ? 6 : 5;
      const pick = Math.floor(Math.random() * pickCount);

      if (pick === 5 && !pe.finalSplitZone) {
        // ① 최종 논증: 정답 소거 (3 vertical lanes, 2 explode, 1 safe lane heals +10 HP)
        const safeLane = Math.floor(Math.random() * 3);
        pe.finalSplitZone = { safeLane, timer: 132 }; // 2.2s
        this.addPopupText(this.width / 2, this.height * 0.25, `⚖️ 최종 논증! ${safeLane + 1}번 정답 구역으로 대시!`, '#ff8a80', 24);
      } else if (pick === 0 && pe.passageWalls.length < 2) {
        // 📖 지문 전격 해체 (Horizontal passage wall with 1 safe gap)
        const gapW = 135;
        const gapX = 80 + Math.random() * Math.max(80, this.width - 160 - gapW);
        pe.passageWalls.push({ y: -24, h: 28, vy: 4.1, gapX, gapW, hitCd: 0, passedHeal: false });
        this.addPopupText(b.x, b.y - 65, '📖 지문 전격 해체! 빈칸으로 통과!', '#ffffff', 22);
      } else if (pick === 1 && pe.slashLines.length === 0) {
        if (this.perfectFinalMode) {
          // ② 8방향 X/+ 대참격 (centered around player)
          const cx = p.x, cy = p.y;
          for (let i = 0; i < 4; i++) {
            const ang = (Math.PI * i) / 4;
            const dx = Math.cos(ang) * 1400;
            const dy = Math.sin(ang) * 1400;
            pe.slashLines.push({ x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy, warnTimer: 72, fireTimer: 14, hit: false });
          }
          this.addPopupText(this.width / 2, this.height * 0.25, '🕸️ X/+ 8방향 대참격!!', '#ff8a80', 24);
        } else {
          // 🕸️ 인과관계 거미줄 (5 warning lines across arena -> fast slash)
          for (let i = 0; i < 5; i++) {
            const horizontal = i % 2 === 0;
            if (horizontal) {
              const y1 = this.height * (0.25 + Math.random() * 0.6);
              const y2 = this.height * (0.25 + Math.random() * 0.6);
              pe.slashLines.push({ x1: 0, y1, x2: this.width, y2, warnTimer: 65, fireTimer: 14, hit: false });
            } else {
              const x1 = this.width * (0.15 + Math.random() * 0.7);
              const x2 = this.width * (0.15 + Math.random() * 0.7);
              pe.slashLines.push({ x1, y1: 0, x2, y2: this.height, warnTimer: 65, fireTimer: 14, hit: false });
            }
          }
          this.addPopupText(this.width / 2, this.height * 0.25, '🕸️ 인과관계 거미줄! 예고선 회피!', '#e0f7fa', 22);
        }
      } else if (pick === 2 && !pe.contextFog) {
        // 👁️ 문맥 강제 이동 (White fog everywhere except 1 safe zone)
        const sx = Math.max(130, Math.min(this.width - 130, 120 + Math.random() * (this.width - 240)));
        const sy = Math.max(200, Math.min(this.height - 140, this.height * (0.42 + Math.random() * 0.36)));
        pe.contextFog = { x: sx, y: sy, radius: 105, timer: 165 };
        this.addPopupText(sx, sy - 115, '👁️ 문맥 강제 이동! 정답 구역으로 대시!', '#80deea', 22);
      } else if (pick === 3 && pe.chainLeft <= 0) {
        // ③ 연쇄 지문 폭발 (+ 8방향 도탄 회전탄 in Final Mode!)
        pe.chainLeft = 3;
        pe.chainTimer = 1;
        if (this.perfectFinalMode && this.bossBullets.length < 150) {
          for (let k = 0; k < 8; k++) {
            const a = (Math.PI * 2 * k) / 8 + this.time * 0.05;
            this.bossBullets.push({
              x: b.x, y: b.y + b.hoverHeight,
              vx: Math.cos(a) * 5.2, vy: Math.sin(a) * 5.2,
              radius: 9, color: '#ffffff', glow: '#ff8a80', bouncesLeft: 1, type: 'normal'
            });
          }
        }
        this.addPopupText(p.x, p.y - 45, '⚡ 연쇄 지문 낙뢰 추격!', '#ffd700', 22);
      } else if (pe.clones.length === 0) {
        // 💠 절대 지성 분신 (2 translucent white clones firing cross volleys)
        pe.clones.push(
          { x: Math.max(80, b.x - 190), y: b.y + 30, timer: 120 },
          { x: Math.min(this.width - 80, b.x + 190), y: b.y + 30, timer: 120 }
        );
        this.addPopupText(b.x, b.y - 65, '💠 절대 지성 분신 출현!', '#ffffff', 22);
      }
    }

    // Update Passage Walls
    for (let i = pe.passageWalls.length - 1; i >= 0; i--) {
      const pw = pe.passageWalls[i];
      pw.y += pw.vy;
      if (pw.hitCd > 0) pw.hitCd--;
      if (p.y + p.radius > pw.y && p.y - p.radius < pw.y + pw.h) {
        const inGap = p.x - p.radius * 0.5 >= pw.gapX && p.x + p.radius * 0.5 <= pw.gapX + pw.gapW;
        if (!inGap && pw.hitCd <= 0 && !p.isInvulnerable) {
          pw.hitCd = 35;
          this.playerTakeDamage(15);
        }
      } else if (!pw.passedHeal && pw.y > p.y + p.radius) {
        pw.passedHeal = true;
        if (p.x >= pw.gapX && p.x <= pw.gapX + pw.gapW) {
          // 2b. Passage gap clear heal (+5 HP)
          p.hp = Math.min(p.maxHp, p.hp + 5);
          this.addPopupText(p.x, p.y - 28, '📖 빈칸 통과! +5 HP', '#69f0ae', 19);
        }
      }
      if (pw.y > this.height + 40) pe.passageWalls.splice(i, 1);
    }

    // Update Web Slash Lines
    for (let i = pe.slashLines.length - 1; i >= 0; i--) {
      const sl = pe.slashLines[i];
      if (sl.warnTimer > 0) {
        sl.warnTimer--;
      } else {
        if (!sl.hit && !p.isInvulnerable) {
          // Point-to-segment distance
          const ldx = sl.x2 - sl.x1;
          const ldy = sl.y2 - sl.y1;
          const lenSq = ldx * ldx + ldy * ldy || 1;
          const t = Math.max(0, Math.min(1, ((p.x - sl.x1) * ldx + (p.y - sl.y1) * ldy) / lenSq));
          const cx = sl.x1 + t * ldx;
          const cy = sl.y1 + t * ldy;
          if (Math.hypot(p.x - cx, p.y - cy) < p.radius + 8) {
            sl.hit = true;
            this.playerTakeDamage(16);
          }
        }
        if (sl.fireTimer === 14) {
          this.audio.playLaser();
          this.screenShake = Math.max(this.screenShake, 8);
        }
        sl.fireTimer--;
        if (sl.fireTimer <= 0) pe.slashLines.splice(i, 1);
      }
    }

    // Update Final Split Zone ("⚖️ 최종 논증: 정답 소거")
    if (pe.finalSplitZone) {
      const fz = pe.finalSplitZone;
      fz.timer--;
      if (fz.timer <= 0) {
        const laneW = this.width / 3;
        const playerLane = Math.max(0, Math.min(2, Math.floor(p.x / laneW)));
        this.audio.playExplosion();
        this.screenShake = Math.max(this.screenShake, 18);
        this.triggerFlash(0.45);
        if (playerLane !== fz.safeLane && !p.isInvulnerable) {
          this.playerTakeDamage(20);
        } else {
          p.hp = Math.min(p.maxHp, p.hp + 10);
          this.addPopupText(p.x, p.y - 32, '✓ 최종 정답 생존! +10 HP', '#69f0ae', 20);
        }
        pe.finalSplitZone = null;
      }
    }

    // Update Context Fog
    if (pe.contextFog) {
      const cf = pe.contextFog;
      cf.timer--;
      if (cf.timer <= 0) {
        this.audio.playExplosion();
        this.screenShake = Math.max(this.screenShake, 14);
        this.createShockwave(cf.x, cf.y, '#ffffff', 320, 12);
        if (Math.hypot(p.x - cf.x, p.y - cf.y) > cf.radius && !p.isInvulnerable) {
          this.playerTakeDamage(18);
        } else {
          // 2a. Safe zone clear heal (+10 HP)
          p.hp = Math.min(p.maxHp, p.hp + 10);
          this.addPopupText(p.x, p.y - 32, '✓ 정독 성공! +10 HP', '#69f0ae', 20);
        }
        pe.contextFog = null;
      }
    }

    // 3. Residual Ultimate Shard Heal Orb (every 16s -> +15 HP & +50% Stamina)
    if (!pe.healOrb) {
      pe.healOrbCooldown--;
      if (pe.healOrbCooldown <= 0) {
        pe.healOrbCooldown = 960; // 16s
        pe.healOrb = {
          x: 100 + Math.random() * Math.max(100, this.width - 200),
          y: this.height * (0.42 + Math.random() * 0.38),
          radius: 20,
          timer: 480 // 8s
        };
      }
    } else {
      const ho = pe.healOrb;
      ho.timer--;
      if (Math.hypot(p.x - ho.x, p.y - ho.y) <= p.radius + ho.radius + 8) {
        p.hp = Math.min(p.maxHp, p.hp + 15);
        p.stamina = Math.min(p.maxStamina, p.stamina + 50);
        this.audio.playParry();
        this.createShockwave(ho.x, ho.y, '#69f0ae', 110, 8);
        this.addPopupText(ho.x, ho.y - 25, '✨ 잔류 파편 흡수! +15 HP', '#69f0ae', 21);
        pe.healOrb = null;
      } else if (ho.timer <= 0) {
        pe.healOrb = null;
      }
    }

    // Update Chain Lightning
    if (pe.chainLeft > 0) {
      pe.chainTimer--;
      if (pe.chainTimer <= 0) {
        pe.chainLeft--;
        pe.chainTimer = 28; // ~0.46s apart
        this.perfectLightnings.push({
          x: p.x,
          y: p.y,
          radius: 46,
          warnTimer: 36,
          maxWarn: 36,
          strikeTimer: 16,
          struck: false
        });
      }
    }

    // Update Clones
    for (let i = pe.clones.length - 1; i >= 0; i--) {
      const cl = pe.clones[i];
      cl.timer--;
      if ((cl.timer === 80 || cl.timer === 40) && this.bossBullets.length < 155) {
        const ang = Math.atan2(p.y - cl.y, p.x - cl.x);
        for (let k = -1; k <= 1; k++) {
          const a = ang + k * 0.2;
          this.bossBullets.push({
            x: cl.x, y: cl.y,
            vx: Math.cos(a) * 6.5, vy: Math.sin(a) * 6.5,
            radius: 8, color: '#e0f7fa', glow: '#ffffff', type: 'normal'
          });
        }
      }
      if (cl.timer <= 0) pe.clones.splice(i, 1);
    }
  }

  updateParticles() {
    this.updatePerfectShards();
    // Particles (cap to 100 for zero lag)
    if (this.particles.length > 100) {
      this.particles.splice(0, this.particles.length - 100);
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    // Afterimages (cap to 25)
    if (this.afterimages.length > 25) {
      this.afterimages.splice(0, this.afterimages.length - 25);
    }
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.alpha -= 0.05;
      if (a.alpha <= 0) this.afterimages.splice(i, 1);
    }

    // Shockwaves (cap to 15)
    if (this.shockwaves.length > 15) {
      this.shockwaves.splice(0, this.shockwaves.length - 15);
    }
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.radius += s.speed;
      s.alpha -= 0.03;
      if (s.alpha <= 0) this.shockwaves.splice(i, 1);
    }

    // Text Popups (cap to 25)
    if (this.textPopups.length > 25) {
      this.textPopups.splice(0, this.textPopups.length - 25);
    }
    for (let i = this.textPopups.length - 1; i >= 0; i--) {
      const tp = this.textPopups[i];
      tp.y -= 1.2;
      tp.alpha -= 0.025;
      if (tp.alpha <= 0) this.textPopups.splice(i, 1);
    }
  }

  checkCollisions() {
    // Handled inside projectile loops for optimal performance
  }

  updateHUD() {
    if (!this.dom || !this.dom.bossHpFill) {
      this.dom = {
        bossHpFill: document.getElementById('boss-hp-fill'),
        bossHpVal: document.getElementById('boss-hp-val'),
        playerHpFill: document.getElementById('player-hp-fill'),
        playerHpText: document.getElementById('player-hp-text'),
        playerStaminaFill: document.getElementById('player-stamina-fill'),
        playerStaminaText: document.getElementById('player-stamina-text'),
        cdParry: document.getElementById('cd-parry'),
        cdUltimate: document.getElementById('cd-ultimate'),
        slotUltimate: document.getElementById('slot-ultimate'),
        touchBtnUlt: document.getElementById('touch-btn-ult'),
        touchParryBtn: document.getElementById('touch-btn-parry'),
        riskBarFill: document.getElementById('risk-bar-fill'),
        riskBarVal: document.getElementById('risk-bar-val')
      };
    }
    const d = this.dom;

    // Boss HP Bar
    const bossHpPct = Math.max(0, Math.min(100, (this.boss.hp / this.boss.maxHp) * 100));
    if (d.bossHpFill) d.bossHpFill.style.width = `${bossHpPct}%`;
    if (d.bossHpVal) d.bossHpVal.innerText = `${Math.ceil(bossHpPct)}%`;

    // Player HP & Stamina
    const playerHpPct = Math.max(0, Math.min(100, (this.player.hp / this.player.maxHp) * 100));
    if (d.playerHpFill) d.playerHpFill.style.width = `${playerHpPct}%`;
    if (d.playerHpText) d.playerHpText.innerText = `${Math.ceil(this.player.hp)} / ${this.player.maxHp}`;

    const staminaPct = Math.max(0, Math.min(100, (this.player.stamina / this.player.maxStamina) * 100));
    if (d.playerStaminaFill) d.playerStaminaFill.style.width = `${staminaPct}%`;
    if (d.playerStaminaText) d.playerStaminaText.innerText = `${Math.ceil(staminaPct)}%`;

    if (this.difficulty === 'CHEAT') {
      const risk = Math.max(0, Math.min(100, this.cheatExam.riskLevel));
      if (d.riskBarFill) {
        d.riskBarFill.style.width = `${risk}%`;
        d.riskBarFill.style.background = risk < 40 ? '#69f0ae' : (risk < 70 ? '#ffab00' : '#ff1744');
      }
      if (d.riskBarVal) d.riskBarVal.innerText = `${Math.floor(risk)}%`;
    }

    // Skill Cooldown Overlays
    if (d.cdParry) {
      if (this.player.parryCooldown > 0) {
        d.cdParry.style.height = `${(this.player.parryCooldown / 150) * 100}%`;
        d.cdParry.innerText = (this.player.parryCooldown / 60).toFixed(1);
      } else {
        d.cdParry.style.height = '0%';
        d.cdParry.innerText = '';
      }
    }

    if (d.cdUltimate && d.slotUltimate) {
      if (this.ultimateDisabled) {
        d.cdUltimate.style.height = '100%';
        d.cdUltimate.style.background = 'rgba(40, 0, 0, 0.85)';
        d.cdUltimate.innerText = '파괴됨';
        d.slotUltimate.classList.remove('ready');
      } else if (this.player.ultimateActive) {
        d.cdUltimate.style.height = '100%';
        d.cdUltimate.style.background = 'rgba(255, 215, 0, 0.45)';
        d.cdUltimate.innerText = `${(this.player.ultimateTimer / 60).toFixed(1)}s`;
        d.slotUltimate.classList.add('ready');
      } else if (this.player.ultimateCooldown > 0) {
        d.cdUltimate.style.height = `${(this.player.ultimateCooldown / 180) * 100}%`;
        d.cdUltimate.style.background = 'rgba(0, 0, 0, 0.8)';
        d.cdUltimate.innerText = `${(this.player.ultimateCooldown / 60).toFixed(1)}s`;
        d.slotUltimate.classList.remove('ready');
      } else if (this.player.ultimateGauge >= 100) {
        d.cdUltimate.style.height = '0%';
        d.cdUltimate.innerText = 'READY';
        d.slotUltimate.classList.add('ready');
      } else {
        d.cdUltimate.style.height = `${100 - this.player.ultimateGauge}%`;
        d.cdUltimate.style.background = 'rgba(0, 0, 0, 0.75)';
        d.cdUltimate.innerText = `${Math.floor(this.player.ultimateGauge)}%`;
        d.slotUltimate.classList.remove('ready');
      }
    }

    // Update Mobile Touch Buttons
    if (d.touchBtnUlt) {
      if (this.ultimateDisabled) {
        d.touchBtnUlt.disabled = true;
        d.touchBtnUlt.classList.remove('ready');
      } else if ((this.player.ultimateActive || this.player.ultimateGauge >= 100) && (!this.player.ultimateCooldown || this.player.ultimateCooldown <= 0)) {
        d.touchBtnUlt.disabled = false;
        d.touchBtnUlt.classList.add('ready');
      } else {
        d.touchBtnUlt.disabled = true;
        d.touchBtnUlt.classList.remove('ready');
      }
    }

    if (d.touchParryBtn) {
      d.touchParryBtn.style.opacity = this.player.parryCooldown > 0 ? '0.5' : '1.0';
    }
  }

  triggerVictory() {
    this.state = 'VICTORY';
    this.audio.stopBGM();

    // 렉/프레임 저하로 인한 불이익 방지: 실제 게임 플레이 틱(60fps 기준)과 경과 시간 중 공정한 시간 채택
    const wallSecs = (Date.now() - this.battleStartTime) / 1000;
    const tickSecs = this.battlePlayFrames > 0 ? (this.battlePlayFrames / 60) : wallSecs;
    const elapsedSecs = Math.min(wallSecs, tickSecs);
    this.lastVictoryTimeSecs = elapsedSecs;
    this.isVictoryRegistered = false;

    const timeEl = document.getElementById('stat-victory-time');
    const parryEl = document.getElementById('stat-victory-parries');
    const diffEl = document.getElementById('stat-victory-diff');

    if (timeEl) timeEl.innerText = this.formatPreciseTime(elapsedSecs);
    if (parryEl) parryEl.innerText = `${this.stats.parries}회`;
    if (diffEl) {
      if (this.difficulty === 'LEET_PLUS') {
        diffEl.innerText = 'LEET 시험? (HIDDEN)';
        diffEl.style.color = '#ff4081';
      } else if (this.difficulty === 'CHEAT') {
        diffEl.innerText = '부정 시험 (CHEAT)';
        diffEl.style.color = '#ff1744';
      } else if (this.difficulty === 'LEET') {
        diffEl.innerText = 'LEET 시험 (LEET)';
        diffEl.style.color = '#ffd700';
      } else if (this.difficulty === 'HARD') {
        diffEl.innerText = '불수능 (HARD)';
        diffEl.style.color = '#ff3d00';
      } else {
        diffEl.innerText = '보통 (NORMAL)';
        diffEl.style.color = '#69f0ae';
      }
    }

    // Reset registration form
    const regBtn = document.getElementById('btn-submit-ranking');
    const regMsg = document.getElementById('ranking-reg-msg');
    const nickInput = document.getElementById('ranking-nickname-input');
    // const devBlocked = !!(this.usedDevModeInRun || this.devGodMode);
    if (nickInput) nickInput.disabled = false;
    if (regBtn) {
      regBtn.disabled = false;
      regBtn.innerText = '🚀 랭킹 등록';
    }
    if (regMsg) {
      regMsg.innerText = '';
    }

    document.getElementById('victory-modal').style.display = 'flex';
  }

  triggerDefeat() {
    this.state = 'GAMEOVER';
    this.audio.stopBGM();

    const wallSecs = (Date.now() - this.battleStartTime) / 1000;
    const elapsedSecs = this.battlePlayFrames > 0 ? Math.min(wallSecs, this.battlePlayFrames / 60) : wallSecs;
    const phaseNames = { 1: "PHASE 1 (통상 폼)", 2: "PHASE 2 (브레인 악셀)", 3: "PHASE 3 (하트 악셀)", 4: "PHASE 4 (트리플 악셀)", 5: "PHASE 5 (브레인 풀악셀)", 6: "FINAL PHASE 6 (퍼팩트 리딩)" };
    const bossHpPct = Math.max(0, Math.min(100, (this.boss.hp / this.boss.maxHp) * 100));

    const timeEl = document.getElementById('stat-defeat-time');
    const phaseEl = document.getElementById('stat-defeat-phase');
    const hpEl = document.getElementById('stat-defeat-hp');
    const parryEl = document.getElementById('stat-defeat-parries');

    if (timeEl) timeEl.innerText = this.formatTime(elapsedSecs);
    if (phaseEl) phaseEl.innerText = phaseNames[this.phase] || "PHASE 1";
    if (hpEl) hpEl.innerText = `${Math.ceil(bossHpPct)}%`;
    if (parryEl) parryEl.innerText = `${this.stats.parries}회`;

    document.getElementById('defeat-modal').style.display = 'flex';
  }

  triggerFlash(intensity = 0.5) {
    const flash = document.getElementById('flash-screen');
    flash.style.opacity = intensity;
    setTimeout(() => { flash.style.opacity = '0'; }, 80);
  }

  addPopupText(x, y, text, color = '#fff', size = 18) {
    this.textPopups.push({
      x, y, text, color, size, alpha: 1.0
    });
  }

  createShockwave(x, y, color, maxRadius = 150, speed = 8) {
    this.shockwaves.push({
      x, y, color, radius: 10, maxRadius, speed, alpha: 0.8
    });
  }

  // ============================================================================
  // 8. RENDERING (HTML5 CANVAS)
  // ============================================================================
  render() {
    // 1. Clear full canvas viewport first
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.ctx.save();

    // 2. Cinematic Camera Transform (Centering & Smooth Zoom)
    if (Math.abs(this.cameraZoom - 1.0) > 0.001 || Math.abs(this.cameraFocusX - this.width / 2) > 1 || Math.abs(this.cameraFocusY - this.height / 2) > 1) {
      this.ctx.translate(this.width / 2, this.height / 2);
      this.ctx.scale(this.cameraZoom, this.cameraZoom);
      this.ctx.translate(-this.cameraFocusX, -this.cameraFocusY);
    }

    // 3. Screen Shake Offset
    if (this.screenShake > 0) {
      const rx = (Math.random() - 0.5) * this.screenShake;
      const ry = (Math.random() - 0.5) * this.screenShake;
      this.ctx.translate(rx, ry);
    }

    // Dynamic Arena Background
    this.renderBackground();

    if (this.state === 'MENU') {
      this.renderPopupTexts();
      this.ctx.restore();
      return;
    }

    // Afterimages
    this.renderAfterimages();

    // Shockwaves
    this.renderShockwaves();

    // Boss Bullets & Player Bullets
    this.renderBullets();

    // Surveillance Cameras & Lasers
    this.renderSurveillanceCameras();

    // 부정 시험 (CHEAT) Gimmicks Overlay
    this.renderCheatExamGimmicks();

    // Phase 6: Random Lightning Warnings & Strikes
    this.renderPerfectLightnings();

    // Phase 6: Ultimate Shards & 5 Special Patterns
    this.renderPerfectEffects();

    // Teleport Destination Warning (Red Exclamation Mark & Contracting Ring)
    this.renderTeleportLandingWarning();

    // Boss Sprite & Auras
    this.renderBoss();

    // Player Sprite
    this.renderPlayer();

    // Particles
    this.renderParticles();

    // Floating Texts
    this.renderPopupTexts();

    this.ctx.restore();
  }

  renderPerfectLightnings() {
    if (!this.perfectLightnings || this.perfectLightnings.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    for (const lt of this.perfectLightnings) {
      if (lt.warnTimer > 0) {
        const progress = 1 - lt.warnTimer / lt.maxWarn;
        ctx.fillStyle = 'rgba(255, 23, 68, 0.16)';
        ctx.strokeStyle = '#ff5252';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(lt.x, lt.y, lt.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Expanding fill ring toward impact
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(lt.x, lt.y, lt.radius * progress, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = 'bold 20px "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffd700';
        ctx.fillText('⚡', lt.x, lt.y);
      } else {
        // Active jagged lightning bolt from top of screen to (lt.x, lt.y)
        const alpha = Math.max(0, lt.strikeTimer / 16);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#80deea';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(lt.x + (Math.random() - 0.5) * 18, 0);
        const segs = 6;
        for (let s = 1; s < segs; s++) {
          const sy = (lt.y * s) / segs;
          const sx = lt.x + (Math.random() - 0.5) * 34;
          ctx.lineTo(sx, sy);
        }
        ctx.lineTo(lt.x, lt.y);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.beginPath();
        ctx.arc(lt.x, lt.y, lt.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    ctx.restore();
  }

  renderPerfectEffects() {
    const ctx = this.ctx;

    // 1. Ultimate Shards flying to player (during Cutscene / Stage 3-4)
    if (this.perfectShards && this.perfectShards.length > 0) {
      ctx.save();
      for (const s of this.perfectShards) {
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (this.phase !== 6 || !this.perfectEffects) return;
    const pe = this.perfectEffects;
    ctx.save();

    // 2. Final Split Zone ("⚖️ 최종 논증: 정답 소거")
    if (pe.finalSplitZone) {
      const fz = pe.finalSplitZone;
      const laneW = this.width / 3;
      ctx.font = 'bold 18px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < 3; i++) {
        const lx = i * laneW;
        const isSafe = i === fz.safeLane;
        ctx.fillStyle = isSafe ? 'rgba(0, 230, 118, 0.14)' : 'rgba(255, 23, 68, 0.18)';
        ctx.fillRect(lx, 0, laneW, this.height);
        ctx.strokeStyle = isSafe ? '#69f0ae' : '#ff5252';
        ctx.lineWidth = 2;
        ctx.strokeRect(lx, 0, laneW, this.height);
        ctx.fillStyle = isSafe ? '#69f0ae' : '#ff8a80';
        ctx.fillText(isSafe ? `✓ ${i + 1}번 정답` : `✕ 소거 (${(fz.timer / 60).toFixed(1)}s)`, lx + laneW / 2, this.height * 0.52);
      }
    }

    // 2b. Context Fog ("👁️ 문맥 강제 이동")
    if (pe.contextFog) {
      const cf = pe.contextFog;
      // Draw safe circle clearly + dim outer danger border
      ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.fillStyle = 'rgba(0, 230, 118, 0.18)';
      ctx.strokeStyle = '#69f0ae';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cf.x, cf.y, cf.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 15px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#69f0ae';
      ctx.fillText(`✓ 정답 구역 (${(cf.timer / 60).toFixed(1)}s)`, cf.x, cf.y);
    }

    // 3. Passage Walls ("📖 지문 전격 해체")
    for (const pw of pe.passageWalls) {
      ctx.fillStyle = 'rgba(224, 247, 250, 0.85)';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      if (pw.gapX > 0) {
        ctx.fillRect(0, pw.y, pw.gapX, pw.h);
        ctx.strokeRect(0, pw.y, pw.gapX, pw.h);
      }
      const rightStart = pw.gapX + pw.gapW;
      if (rightStart < this.width) {
        ctx.fillRect(rightStart, pw.y, this.width - rightStart, pw.h);
        ctx.strokeRect(rightStart, pw.y, this.width - rightStart, pw.h);
      }
      ctx.font = 'bold 13px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#0d1b2a';
      if (pw.gapX > 60) ctx.fillText('전제 · 반론', pw.gapX / 2, pw.y + pw.h / 2);
      if (this.width - rightStart > 60) ctx.fillText('논지 · 추론', rightStart + (this.width - rightStart) / 2, pw.y + pw.h / 2);
      ctx.fillStyle = '#69f0ae';
      ctx.fillText('▼ 빈칸 ▼', pw.gapX + pw.gapW / 2, pw.y + pw.h / 2);
    }

    // 4. Web Slash Lines ("🕸️ 인과관계 거미줄")
    for (const sl of pe.slashLines) {
      ctx.beginPath();
      ctx.moveTo(sl.x1, sl.y1);
      ctx.lineTo(sl.x2, sl.y2);
      if (sl.warnTimer > 0) {
        ctx.strokeStyle = 'rgba(255, 82, 82, 0.65)';
        ctx.lineWidth = 2;
      } else {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 10;
      }
      ctx.stroke();
    }

    // 5. Boss Clones ("💠 절대 지성 분신")
    if (pe.clones.length > 0 && this.imgPerfect[3] && this.imgPerfect[3].complete) {
      const sprite = this.imgPerfect[3];
      const sh = 190;
      const sw = Math.round(sh * (sprite.width / sprite.height));
      ctx.globalAlpha = 0.55;
      for (const cl of pe.clones) {
        ctx.drawImage(sprite, cl.x - sw / 2, cl.y - 70, sw, sh);
      }
      ctx.globalAlpha = 1;
    }

    // 6. Residual Ultimate Heal Orb ("✨ 파편")
    if (pe.healOrb) {
      const ho = pe.healOrb;
      const bob = Math.sin(this.time * 0.12) * 4;
      ctx.globalAlpha = ho.timer < 60 ? ho.timer / 60 : 1;
      ctx.fillStyle = 'rgba(105, 240, 174, 0.25)';
      ctx.strokeStyle = '#69f0ae';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ho.x, ho.y + bob, ho.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 13px "Noto Sans KR", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('✨+HP', ho.x, ho.y + bob);
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  }

  renderBackground() {
    // Exam Paper Grid Effect
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    this.ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < this.width; x += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.height);
      this.ctx.stroke();
    }
    for (let y = 0; y < this.height; y += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
    }

    // Phase 2: Cybernetic Matrix Code Grid
    if (this.phase === 2) {
      this.ctx.fillStyle = 'rgba(0, 240, 255, 0.02)';
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    // Phase 3: Burning Dual Accel Arena (Magma + Cyber Blue)
    if (this.phase === 3) {
      const grad = this.ctx.createRadialGradient(
        this.boss.x, this.boss.y, 20,
        this.boss.x, this.boss.y, 500
      );
      grad.addColorStop(0, 'rgba(255, 69, 0, 0.12)');
      grad.addColorStop(0.5, 'rgba(0, 229, 255, 0.06)');
      grad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = grad;
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    // Phase 6 Final Mode (50% HP): Subtle Platinum-Crimson Tension Pulse
    if (this.phase === 6 && this.perfectFinalMode) {
      const pPulse = 0.06 + Math.sin(this.time * 0.1) * 0.03;
      this.ctx.fillStyle = `rgba(255, 60, 80, ${pPulse})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
    }

    // Phase 6: Focus Stance Red Danger Tint
    if (this.phase === 6 && this.perfectFocus && this.perfectFocus.active) {
      const pulse = 0.13 + Math.sin(this.time * 0.18) * 0.05;
      this.ctx.fillStyle = `rgba(255, 20, 40, ${pulse})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.strokeStyle = 'rgba(255, 23, 68, 0.55)';
      this.ctx.lineWidth = 8;
      this.ctx.strokeRect(4, 4, this.width - 8, this.height - 8);
    }
  }

  renderTeleportLandingWarning() {
    const b = this.boss;
    if (!b.isTeleporting || !b.teleportDest) return;
    const { x, y } = b.teleportDest;

    // Total prep frames before impact: CHARGE(15) + DISSOLVE(12) + VANISHED(18) + PORTAL(12) = 57 frames
    const totalPrepFrames = 57;
    let elapsed = 0;
    if (b.teleportState === 'CHARGE') elapsed = b.teleportTimer;
    else if (b.teleportState === 'DISSOLVE') elapsed = 15 + b.teleportTimer;
    else if (b.teleportState === 'VANISHED') elapsed = 27 + b.teleportTimer;
    else if (b.teleportState === 'PORTAL') elapsed = 45 + b.teleportTimer;
    else return; // In LAND state, impact has already occurred!

    const progress = Math.min(1.0, elapsed / totalPrepFrames);
    const pulse = Math.sin(this.time * 0.25);

    this.ctx.save();

    // 1. Ground Hazard Area (Pulsing Red Outer Danger Zone)
    const hazardRadius = 80;
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.ellipse(x, y + 55, hazardRadius, hazardRadius * 0.42, 0, 0, Math.PI * 2);
    this.ctx.fillStyle = `rgba(255, 23, 68, ${0.16 + pulse * 0.08})`;
    this.ctx.fill();
    this.ctx.strokeStyle = '#ff1744';
    this.ctx.lineWidth = 2.5;
    this.ctx.setLineDash([8, 6]);
    this.ctx.lineDashOffset = -this.time * 1.5;
    this.ctx.shadowColor = '#ff1744';
    // shadowBlur removed for 60fps
    this.ctx.stroke();
    this.ctx.restore();

    // 2. Contracting Countdown Ring (shrinks down to center point)
    const shrinkRadius = Math.max(16, hazardRadius * (1.0 - progress * 0.85));
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.ellipse(x, y + 55, shrinkRadius, shrinkRadius * 0.42, 0, 0, Math.PI * 2);
    this.ctx.strokeStyle = progress > 0.65 ? '#ff1744' : '#ffd600';
    this.ctx.lineWidth = 3.5;
    this.ctx.shadowColor = progress > 0.65 ? '#ff1744' : '#ffd600';
    // shadowBlur removed for 60fps
    this.ctx.stroke();
    this.ctx.restore();

    // 3. Central Target Crosshair
    this.ctx.save();
    this.ctx.strokeStyle = 'rgba(255, 23, 68, 0.7)';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(x - 28, y + 55);
    this.ctx.lineTo(x + 28, y + 55);
    this.ctx.moveTo(x, y + 55 - 14);
    this.ctx.lineTo(x, y + 55 + 14);
    this.ctx.stroke();
    this.ctx.restore();

    // 4. Floating Red Exclamation Mark Badge (!)
    const badgeY = y - 10 + pulse * 5;
    this.ctx.save();
    this.ctx.translate(x, badgeY);

    // Glowing Diamond Badge
    const badgeSize = 24 + Math.abs(pulse) * 3;
    this.ctx.beginPath();
    this.ctx.moveTo(0, -badgeSize);
    this.ctx.lineTo(badgeSize * 0.9, 0);
    this.ctx.lineTo(0, badgeSize);
    this.ctx.lineTo(-badgeSize * 0.9, 0);
    this.ctx.closePath();
    this.ctx.fillStyle = '#ff1744';
    this.ctx.shadowColor = '#ff1744';
    // shadowBlur removed for 60fps
    this.ctx.fill();

    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 2.5;
    this.ctx.stroke();

    // Bold Exclamation Mark '!'
    this.ctx.fillStyle = '#ffffff';
    this.ctx.font = '900 26px "Orbitron", "Noto Sans KR", sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';
    this.ctx.shadowColor = '#000000';
    // shadowBlur removed for 60fps
    this.ctx.fillText('!', 0, 1);

    // 5. Danger Warning Label
    this.ctx.font = 'bold 13px "Noto Sans KR", sans-serif';
    this.ctx.fillStyle = '#ff5252';
    this.ctx.shadowColor = '#000000';
    // shadowBlur removed for 60fps
    this.ctx.fillText('⚠️ 착지 경고', 0, badgeSize + 16);

    // 6. Gauge Countdown Bar
    const barW = 50;
    const barH = 5;
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(-barW / 2, badgeSize + 24, barW, barH);
    this.ctx.fillStyle = progress > 0.65 ? '#ff1744' : '#ffd600';
    this.ctx.fillRect(-barW / 2, badgeSize + 24, barW * progress, barH);
    this.ctx.strokeStyle = '#ffffff';
    this.ctx.lineWidth = 1;
    this.ctx.strokeRect(-barW / 2, badgeSize + 24, barW, barH);

    this.ctx.restore();

    this.ctx.restore();
  }

  renderBoss() {
    const b = this.boss;
    const hoverY = b.y + b.hoverHeight;

    // Realistic Full-Body Sprite Selection by Phase
    let fullBodyImg = this.imgFullBodyP1;
    if (this.phase === 2) fullBodyImg = this.imgFullBodyP2;
    if (this.phase === 3 || this.phase === 4) fullBodyImg = this.imgFullBodyP3;
    if (this.phase === 5) fullBodyImg = this.imgGolden4;
    if (this.phase === 6) fullBodyImg = this.imgPerfect[3];

    // Punch-Shatter Ultimate UI Cutscene Sprite
    if (this.perfectPunchActive) {
      this.ctx.save();
      this.ctx.translate(b.x, hoverY);
      const pImg = this.imgPunch[Math.min(this.imgPunch.length - 1, Math.max(0, this.perfectPunchFrame))];
      if (pImg && pImg.complete) {
        this.ctx.drawImage(pImg, -90, -90, 180, 220);
      }
      this.ctx.restore();
      return;
    }

    // Phase 6: Focus Stance (boss_kick_1) & Spinning Back-Kick (boss_kick_2..5)
    if (this.phase === 6 && this.perfectFocus && (this.perfectFocus.kicking || this.perfectFocus.active)) {
      this.ctx.save();
      this.ctx.translate(b.x, hoverY);
      const kIdx = this.perfectFocus.kicking ? Math.min(4, Math.max(1, this.perfectFocus.kickFrame)) : 0;
      const kImg = this.imgKick[kIdx];
      if (kImg && kImg.complete && kImg.height > 0) {
        const kh = 230;
        const kw = Math.round(kh * (kImg.width / kImg.height));
        if (this.perfectFocus.kicking && this.perfectFocus.kickDir === -1) {
          this.ctx.scale(-1, 1);
        }
        this.ctx.drawImage(kImg, -Math.round(kw / 2), -95, kw, kh);
      }
      if (!this.perfectFocus.kicking) {
        this.ctx.font = 'bold 15px "Noto Sans KR", sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = '#ff5252';
        this.ctx.fillText('⚠️ 집중 중 (패링 금지!)', 0, -105);
      }
      this.ctx.restore();
      return;
    }

    // Pre-Cutscene 4-Stage Awakening Motion Rendering (Brain Accel, Heart Accel, Triple Accel, Golden Full Accel)
    if (this.cutscenePrePhase) {
      // Ground shadow
      this.ctx.save();
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      this.ctx.beginPath();
      this.ctx.ellipse(b.x, b.y + 148, 55, 15, 0, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      this.ctx.save();
      this.ctx.translate(b.x, hoverY);
      this.ctx.rotate(b.tilt);

      let sprite = null;
      let sw = 140, sh = 225, sx = -70, sy = -70;

      if (this.cutscenePrePhase === 'BRAIN') {
        this.ctx.shadowColor = '#00f0ff';
        // shadowBlur removed for 60fps
        if (this.cutscenePreStage === 1) {
          sprite = this.imgBrain1;
          sw = 138; sh = 228; sx = -69; sy = -72;
        } else if (this.cutscenePreStage === 2) {
          sprite = this.imgBrain2;
          sw = 154; sh = 220; sx = -77; sy = -68;
        } else if (this.cutscenePreStage === 3) {
          sprite = this.imgBrain3;
          sw = 148; sh = 232; sx = -74; sy = -75;
        } else if (this.cutscenePreStage === 4) {
          sprite = this.imgBrain4;
          sw = 178; sh = 245; sx = -89; sy = -82;
        }
      } else if (this.cutscenePrePhase === 'HEART') {
        this.ctx.shadowColor = '#ff6d00';
        // shadowBlur removed for 60fps
        if (this.cutscenePreStage === 1) {
          sprite = this.imgHeart1;
          sw = 138; sh = 228; sx = -69; sy = -72;
        } else if (this.cutscenePreStage === 2) {
          sprite = this.imgHeart2;
          sw = 154; sh = 220; sx = -77; sy = -68;
        } else if (this.cutscenePreStage === 3) {
          sprite = this.imgHeart3;
          sw = 148; sh = 232; sx = -74; sy = -75;
        } else if (this.cutscenePreStage === 4) {
          sprite = this.imgHeart4;
          sw = 180; sh = 248; sx = -90; sy = -85;
        }
      } else if (this.cutscenePrePhase === 'TRIPLE') {
        this.ctx.shadowColor = '#d500f9';
        // shadowBlur removed for 60fps
        if (this.cutscenePreStage === 1) {
          sprite = this.imgTriple1;
          sw = 138; sh = 230; sx = -69; sy = -74;
        } else if (this.cutscenePreStage === 2) {
          sprite = this.imgTriple2;
          sw = 154; sh = 222; sx = -77; sy = -70;
        } else if (this.cutscenePreStage === 3) {
          sprite = this.imgTriple3;
          sw = 150; sh = 240; sx = -75; sy = -80;
        } else if (this.cutscenePreStage === 4) {
          sprite = this.imgTriple4;
          sw = 182; sh = 250; sx = -91; sy = -86;
        }
      } else if (this.cutscenePrePhase === 'GOLDEN') {
        this.ctx.shadowColor = '#ffd700';
        // shadowBlur removed for 60fps
        if (this.cutscenePreStage === 1) {
          sprite = this.imgGolden1;
          sw = 138; sh = 230; sx = -69; sy = -74;
        } else if (this.cutscenePreStage === 2) {
          sprite = this.imgGolden2;
          sw = 154; sh = 222; sx = -77; sy = -70;
        } else if (this.cutscenePreStage === 3) {
          sprite = this.imgGolden3;
          sw = 150; sh = 240; sx = -75; sy = -80;
        } else if (this.cutscenePreStage === 4) {
          sprite = this.imgGolden4;
          sw = 182; sh = 250; sx = -91; sy = -86;
        }
      } else if (this.cutscenePrePhase === 'PERFECT') {
        const idx = Math.min(3, Math.max(0, this.cutscenePreStage - 1));
        sprite = this.imgPerfect[idx];
        if (sprite && sprite.complete && sprite.height > 0) {
          sh = 250;
          sw = Math.round(sh * (sprite.width / sprite.height));
          sx = -Math.round(sw / 2);
          sy = -95;
        } else {
          sw = 140; sh = 250; sx = -70; sy = -95;
        }
      }

      if (sprite && sprite.complete) {
        this.ctx.drawImage(sprite, sx, sy, sw, sh);
      } else if (fullBodyImg && fullBodyImg.complete) {
        this.ctx.drawImage(fullBodyImg, -65, -70, 130, 222);
      }

      this.ctx.restore();
      return;
    }

    // Teleportation Specialized Rendering
    if (b.isTeleporting) {
      if (b.teleportState === 'VANISHED') {
        // Completely vanished into the void
        return;
      }

      // Shadow during teleport
      this.ctx.save();
      const shadowOpacity = b.teleportState === 'DISSOLVE' ? b.teleportAlpha * 0.4 : 0.4;
      this.ctx.fillStyle = `rgba(0, 0, 0, ${shadowOpacity})`;
      this.ctx.beginPath();
      this.ctx.ellipse(b.x, b.y + (b.teleportState === 'LAND' ? 70 : 148), 50, 14, 0, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();

      // Main Teleport Pose Transform
      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, Math.min(1.0, b.teleportAlpha));
      this.ctx.translate(b.x, hoverY);
      this.ctx.rotate(b.tilt);

      let tpImg = null;
      let tpW = 140, tpH = 225, tpX = -70, tpY = -70;

      if (b.teleportState === 'CHARGE') {
        tpImg = this.imgTp1Charge;
        tpW = 142; tpH = 232; tpX = -71; tpY = -75;
        this.ctx.shadowColor = '#d500f9';
        // shadowBlur removed for 60fps
      } else if (b.teleportState === 'DISSOLVE') {
        tpImg = this.imgTp2Dissolve;
        tpW = 155; tpH = 220; tpX = -77; tpY = -70;
        this.ctx.shadowColor = '#00f0ff';
        // shadowBlur removed for 60fps
      } else if (b.teleportState === 'PORTAL') {
        tpImg = this.imgTp3Portal;
        tpW = 145; tpH = 240; tpX = -72; tpY = -80;
        this.ctx.shadowColor = '#d500f9';
        // shadowBlur removed for 60fps
      } else if (b.teleportState === 'LAND') {
        tpImg = this.imgTp4Land;
        tpW = 160; tpH = 226; tpX = -80; tpY = -65;
        this.ctx.shadowColor = '#aa00ff';
        // shadowBlur removed for 60fps
      }

      if (tpImg && tpImg.complete) {
        this.ctx.drawImage(tpImg, tpX, tpY, tpW, tpH);
      } else if (fullBodyImg && fullBodyImg.complete) {
        this.ctx.drawImage(fullBodyImg, -65, -70, 130, 222);
      }

      this.ctx.restore();

      // In LAND state, show floating title
      if (b.teleportState === 'LAND') {
        this.ctx.save();
        this.ctx.font = 'bold 15px "Noto Sans KR", sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.fillStyle = '#fff';
        this.ctx.shadowColor = '#000';
        // shadowBlur removed for 60fps
        const title = this.phase === 1 
          ? "LEET 만점자 (통상 폼)" 
          : (this.phase === 2 ? "⚡ 브레인 악셀 (각성 폼) ⚡" : (this.phase === 3 ? "🔥 브레인 + 하트 듀얼 악셀 (최강 폼) 🔥" : "👑 초월 : 트리플 악셀 (절대 심연) 👑"));
        this.ctx.fillText(title, b.x, hoverY - 84);
        this.ctx.restore();
      }

      return;
    }

    // 1. DYNAMIC REALISTIC GROUND SHADOW (자연스러운 바닥 앰비언트 섀도우)
    this.ctx.save();
    const shadowOpacity = Math.max(0.2, 0.46 - b.hoverHeight * 0.012);
    const shadowRx = Math.max(28, 48 + b.hoverHeight * 0.35);
    const shadowRy = Math.max(8, 14 + b.hoverHeight * 0.1);
    this.ctx.fillStyle = `rgba(0, 0, 0, ${shadowOpacity})`;
    this.ctx.beginPath();
    this.ctx.ellipse(b.x, b.y + 148, shadowRx, shadowRy, 0, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.restore();

    // 2. BOSS MAIN TRANSFORM (전신 렌더링)
    this.ctx.save();
    this.ctx.translate(b.x, hoverY);
    this.ctx.rotate(b.tilt);

    // Subtle breathing / hovering squash & stretch
    const breathY = 1.0 + Math.sin(this.time * 0.05) * 0.015;
    const breathX = 1.0 - Math.sin(this.time * 0.05) * 0.01;
    this.ctx.scale(breathX, breathY);

    // --- A. PHASE BACKGROUND AURAS (페이즈별 배경 아우라) ---
    if (this.phase === 1) {
      // Phase 1: Intellectual Wisdom Aura & Floating Mathematical Runes
      this.ctx.save();
      this.ctx.strokeStyle = 'rgba(179, 136, 255, 0.35)';
      this.ctx.lineWidth = 2;
      this.ctx.shadowColor = '#b388ff';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.ellipse(0, 20, 68, 110, 0, 0, Math.PI * 2);
      this.ctx.stroke();

      const runes = ['∑', '∫', 'P→Q', '∀x', 'LEET'];
      this.ctx.font = 'bold 12px "Orbitron", sans-serif';
      this.ctx.fillStyle = 'rgba(237, 231, 246, 0.55)';
      for (let i = 0; i < runes.length; i++) {
        const ra = this.time * 0.02 + (i * Math.PI * 2) / runes.length;
        const rx = Math.cos(ra) * 85;
        const ry = 20 + Math.sin(ra) * 115;
        this.ctx.fillText(runes[i], rx - 10, ry);
      }
      this.ctx.restore();

    } else if (this.phase === 2) {
      // Phase 2: Electric Cyan Brain Wave Aura & Lightning Pulse
      this.ctx.save();
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.lineWidth = 3;
      this.ctx.shadowColor = '#00e5ff';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.ellipse(0, 20, 72, 115, 0, 0, Math.PI * 2);
      this.ctx.stroke();

      // Cyber sparks
      if (Math.random() < 0.4) {
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        const sx = (Math.random() - 0.5) * 70;
        const sy = (Math.random() - 0.5) * 130 + 10;
        this.ctx.moveTo(sx, sy);
        this.ctx.lineTo(sx + (Math.random() - 0.5) * 22, sy + (Math.random() - 0.5) * 22);
        this.ctx.stroke();
      }
      this.ctx.restore();

    } else if (this.phase === 3) {
      // Phase 3: Dual Accel Fiery Cosmic Rings (Half Orange Heart, Half Cyan Brain)
      this.ctx.save();
      this.ctx.rotate(b.auraAngle * 2);
      this.ctx.lineWidth = 4.5;

      // Orange Flame Arc
      this.ctx.strokeStyle = '#ff5500';
      this.ctx.shadowColor = '#ff2200';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 115, 0, Math.PI);
      this.ctx.stroke();

      // Blue Brain Arc
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.shadowColor = '#0088ff';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 115, Math.PI, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.restore();
    } else if (this.phase === 4) {
      // Phase 4: Triple Accel Tri-Element Void Halo (Cyan + Orange + Deep Purple)
      this.ctx.save();
      this.ctx.rotate(b.auraAngle * 2.5);
      this.ctx.lineWidth = 5;

      // 1. Purple Void Arc (120 deg)
      this.ctx.strokeStyle = '#d500f9';
      this.ctx.shadowColor = '#aa00ff';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 120, 0, (Math.PI * 2) / 3);
      this.ctx.stroke();

      // 2. Cyan Brain Arc (120 deg)
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.shadowColor = '#00b0ff';
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 120, (Math.PI * 2) / 3, (Math.PI * 4) / 3);
      this.ctx.stroke();

      // 3. Orange Heart Arc (120 deg)
      this.ctx.strokeStyle = '#ff3d00';
      this.ctx.shadowColor = '#ff6d00';
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 120, (Math.PI * 4) / 3, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.restore();
    } else if (this.phase === 5) {
      // Phase 5: Divine Brain Full Accel Holy Golden Halo
      this.ctx.save();
      this.ctx.rotate(b.auraAngle * 3.0);
      this.ctx.lineWidth = 6;
      this.ctx.strokeStyle = '#ffd700';
      this.ctx.shadowColor = '#ffab00';
      // shadowBlur removed for 60fps
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 125, 0, Math.PI * 2);
      this.ctx.stroke();

      // Secondary radiant white inner ring
      this.ctx.lineWidth = 2.5;
      this.ctx.strokeStyle = '#ffffff';
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 105, 0, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.restore();
    }

    // --- B. DRAW REALISTIC FULL-BODY SPRITE (배경이 투명하게 정제된 실사 전신, Zero shadowBlur for max FPS) ---
    let spriteW = 130;
    let spriteH = 222;
    let spriteX = -65;
    let spriteY = -70;

    if (this.phase === 6 && fullBodyImg && fullBodyImg.complete && fullBodyImg.height > 0) {
      spriteH = 235;
      spriteW = Math.round(spriteH * (fullBodyImg.width / fullBodyImg.height));
      spriteX = -Math.round(spriteW / 2);
      spriteY = -85;
    }

    if (fullBodyImg && fullBodyImg.complete) {
      this.ctx.drawImage(fullBodyImg, spriteX, spriteY, spriteW, spriteH);
    }

    // --- C. DYNAMIC LIGHTING & PARTICLES ON TOP OF SPRITE ---
    if (this.phase === 2) {
      // Pulsing cyan glow on Left Book ("브레인 악셀 1")
      const bookPulse = 0.7 + Math.sin(this.time * 0.12) * 0.3;
      const bGrad = this.ctx.createRadialGradient(1, 25.5, 2, 1, 25.5, 28);
      bGrad.addColorStop(0, `rgba(0, 240, 255, ${bookPulse * 0.8})`);
      bGrad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = bGrad;
      this.ctx.beginPath();
      this.ctx.arc(1, 25.5, 28, 0, Math.PI * 2);
      this.ctx.fill();

    } else if (this.phase >= 3 && this.phase <= 5) {
      // 1. Dual Books Glow: Left Book Cyan, Right Book Molten Orange
      const dualPulse = 0.7 + Math.sin(this.time * 0.14) * 0.3;
      // Left Book: Cyan Brain
      const lbGrad = this.ctx.createRadialGradient(1, 25.5, 2, 1, 25.5, 30);
      lbGrad.addColorStop(0, `rgba(0, 240, 255, ${dualPulse * 0.85})`);
      lbGrad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = lbGrad;
      this.ctx.beginPath();
      this.ctx.arc(1, 25.5, 30, 0, Math.PI * 2);
      this.ctx.fill();

      // Right Book: Orange Heart Flame
      const rbGrad = this.ctx.createRadialGradient(51, 37.6, 2, 51, 37.6, 32);
      rbGrad.addColorStop(0, `rgba(255, 90, 0, ${dualPulse * 0.9})`);
      rbGrad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = rbGrad;
      this.ctx.beginPath();
      this.ctx.arc(51, 37.6, 32, 0, Math.PI * 2);
      this.ctx.fill();

      // 2. Pulsing Heart Core in chest (심장 박동)
      const heartPulse = 1.0 + Math.sin(this.time * 0.18) * 0.28;
      const hGrad = this.ctx.createRadialGradient(23.8, -6.1, 2, 23.8, -6.1, 25 * heartPulse);
      hGrad.addColorStop(0, '#ffffff');
      hGrad.addColorStop(0.3, '#ff9900');
      hGrad.addColorStop(0.7, '#ff3300');
      hGrad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = hGrad;
      this.ctx.beginPath();
      this.ctx.arc(23.8, -6.1, 25 * heartPulse, 0, Math.PI * 2);
      this.ctx.fill();

      // 3. Realistic Volumetric Flame tongues rising along coat
      for (let i = 0; i < 4; i++) {
        const fx = -45 + i * 28 + Math.sin(this.time * 0.2 + i) * 6;
        const fy = 60 + Math.cos(this.time * 0.15 + i) * 8;
        const fGrad = this.ctx.createRadialGradient(fx, fy, 2, fx, fy - 18, 22);
        fGrad.addColorStop(0, this.phase === 5 ? 'rgba(255, 255, 220, 0.85)' : (this.phase === 4 ? 'rgba(238, 130, 238, 0.7)' : 'rgba(255, 230, 100, 0.7)'));
        fGrad.addColorStop(0.4, this.phase === 5 ? 'rgba(255, 215, 0, 0.75)' : (this.phase === 4 ? 'rgba(147, 0, 211, 0.6)' : 'rgba(255, 80, 0, 0.5)'));
        fGrad.addColorStop(1, 'transparent');
        this.ctx.fillStyle = fGrad;
        this.ctx.beginPath();
        this.ctx.ellipse(fx, fy - 8, 14, 20, 0, 0, Math.PI * 2);
        this.ctx.fill();
      }

      // 4. Phase 4: Void Singularity Halo (트리플 악셀 보랏빛 기운)
      if (this.phase === 4) {
        const voidPulse = 1.0 + Math.sin(this.time * 0.22) * 0.32;
        const vGrad = this.ctx.createRadialGradient(23.8, -6.1, 2, 23.8, -6.1, 34 * voidPulse);
        vGrad.addColorStop(0, '#ffffff');
        vGrad.addColorStop(0.35, '#e040fb');
        vGrad.addColorStop(0.7, '#651fff');
        vGrad.addColorStop(1, 'transparent');
        this.ctx.fillStyle = vGrad;
        this.ctx.beginPath();
        this.ctx.arc(23.8, -6.1, 34 * voidPulse, 0, Math.PI * 2);
        this.ctx.fill();
      }

      // 5. Phase 5: Divine Brain Full Accel Golden Solar Flare Core
      if (this.phase === 5) {
        const goldPulse = 1.0 + Math.sin(this.time * 0.25) * 0.35;
        const gGrad = this.ctx.createRadialGradient(23.8, -6.1, 2, 23.8, -6.1, 38 * goldPulse);
        gGrad.addColorStop(0, '#ffffff');
        gGrad.addColorStop(0.35, '#fff59d');
        gGrad.addColorStop(0.7, '#ffd700');
        gGrad.addColorStop(1, 'transparent');
        this.ctx.fillStyle = gGrad;
        this.ctx.beginPath();
        this.ctx.arc(23.8, -6.1, 38 * goldPulse, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }

    this.ctx.restore(); // End Boss Main Transform

    // 3. EYE FLAME RIBBON PARTICLES (Image 1의 푸른 안광 궤적)
    if (this.phase >= 2 && b.eyeTrail.length > 0) {
      this.ctx.save();
      for (const et of b.eyeTrail) {
        this.ctx.fillStyle = this.phase === 5
          ? `rgba(255, 215, 0, ${et.alpha})`
          : (this.phase === 4
            ? `rgba(213, 0, 249, ${et.alpha})`
            : (this.phase === 3 ? `rgba(255, 120, 0, ${et.alpha})` : `rgba(0, 240, 255, ${et.alpha})`));
        this.ctx.shadowColor = this.phase === 5 ? '#ffd700' : (this.phase === 4 ? '#d500f9' : (this.phase === 3 ? '#ff3700' : '#00f0ff'));
        // shadowBlur removed for 60fps
        this.ctx.beginPath();
        this.ctx.arc(et.x, et.y, et.size, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    }

    // 4. FLOATING TITLE BANNER ABOVE BOSS
    this.ctx.save();
    this.ctx.font = 'bold 15px "Noto Sans KR", sans-serif';
    this.ctx.textAlign = 'center';
    this.ctx.fillStyle = '#fff';
    this.ctx.shadowColor = '#000';
    // shadowBlur removed for 60fps
    const title = this.phase === 1 
      ? "LEET 만점자 (통상 폼)" 
      : (this.phase === 2
        ? "⚡ 브레인 악셀 (각성 폼) ⚡"
        : (this.phase === 3
          ? "🔥 브레인 + 하트 듀얼 악셀 (최강 폼) 🔥"
          : (this.phase === 4 ? "👑 초월 : 트리플 악셀 (절대 심연) 👑" : "✨👑 신화적 지성 : 브레인 풀악셀 (LEET) 👑✨")));
    this.ctx.fillText(title, b.x, hoverY - 84);
    this.ctx.restore();

    // 5. AUTO-AIM LOCK-ON RETICLE (PC & Mobile Unified)
    if (this.autoAim && !b.isCutsceneLocked && this.state === 'PLAYING') {
      this.ctx.save();
      this.ctx.translate(b.x, hoverY);
      const rot = this.time * 0.04;
      this.ctx.rotate(rot);
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.lineWidth = 2.0;
      this.ctx.shadowColor = '#00f0ff';
      // shadowBlur removed for 60fps

      const r = 58 + Math.sin(this.time * 0.08) * 4;
      for (let i = 0; i < 4; i++) {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r, i * Math.PI / 2 + 0.18, (i + 1) * Math.PI / 2 - 0.18);
        this.ctx.stroke();
      }
      this.ctx.beginPath();
      this.ctx.arc(0, 0, 4, 0, Math.PI * 2);
      this.ctx.fillStyle = '#00f0ff';
      this.ctx.fill();

      this.ctx.rotate(-rot);
      this.ctx.font = 'bold 10px "Orbitron", monospace';
      this.ctx.fillStyle = '#00f0ff';
      this.ctx.textAlign = 'center';
      this.ctx.fillText("TARGET LOCKED", 0, -r - 10);
      this.ctx.restore();
    }
  }

  renderPlayer() {
    const p = this.player;

    this.ctx.save();
    this.ctx.translate(p.x, p.y);

    // Invulnerability Blink
    if (p.isInvulnerable && Math.floor(this.time / 4) % 2 === 0) {
      this.ctx.globalAlpha = 0.4;
    }

    // Parry Barrier Visual (Zero shadowBlur)
    if (p.isParrying) {
      this.ctx.save();
      this.ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
      this.ctx.lineWidth = 8;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.radius + 24, 0, Math.PI * 2);
      this.ctx.stroke();

      this.ctx.strokeStyle = '#00e5ff';
      this.ctx.lineWidth = 3;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.radius + 24, 0, Math.PI * 2);
      this.ctx.stroke();

      // Open Notebook Icon
      this.ctx.font = '22px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText('📖', 0, 0);
      this.ctx.restore();
    }

    // Ultimate Lightning Aura (Zero shadowBlur)
    if (p.ultimateActive) {
      this.ctx.strokeStyle = 'rgba(255, 234, 0, 0.35)';
      this.ctx.lineWidth = 7;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.radius + 12 + Math.sin(this.time * 0.2) * 4, 0, Math.PI * 2);
      this.ctx.stroke();

      this.ctx.strokeStyle = '#ffd700';
      this.ctx.lineWidth = 2.5;
      this.ctx.stroke();
    }

    // Player Body (Academic Cap & Aura)
    this.ctx.fillStyle = '#0072ff';
    this.ctx.beginPath();
    this.ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.strokeStyle = '#fff';
    this.ctx.lineWidth = 2.5;
    this.ctx.stroke();

    // Direction Pointer (Pen Aim)
    this.ctx.rotate(p.facingAngle);
    this.ctx.fillStyle = '#111';
    this.ctx.fillRect(p.radius - 2, -3, 14, 6); // OMR Marker Tip
    this.ctx.fillStyle = '#00e5ff';
    this.ctx.fillRect(p.radius + 8, -2, 4, 4);

    this.ctx.restore();
  }

  renderBullets() {
    // Player Bullets
    for (const b of this.playerBullets) {
      this.ctx.save();
      this.ctx.translate(b.x, b.y);

      if (b.isCheckmark) {
        // Golden Reflected Checkmark (Zero shadowBlur)
        this.ctx.font = 'bold 24px "Noto Sans KR"';
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 3;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.strokeText('✓', 0, 0);
        this.ctx.fillStyle = '#ffd700';
        this.ctx.fillText('✓', 0, 0);
      } else {
        // Sharp OMR Ink Projectile
        this.ctx.fillStyle = b.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 1;
        this.ctx.stroke();
      }
      this.ctx.restore();
    }

    // Boss Bullets (Optimized for maximum FPS & zero lag)
    for (const b of this.bossBullets) {
      this.ctx.save();
      this.ctx.translate(b.x, b.y);

      if (b.type === 'passage') {
        // Text Reading Card Bullet
        this.ctx.font = 'bold 12px "Noto Sans KR"';
        const txtWidth = this.ctx.measureText(b.label).width;
        this.ctx.fillStyle = b.color || '#fff';
        this.ctx.fillRect(-txtWidth / 2 - 8, -12, txtWidth + 16, 24);

        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(-txtWidth / 2 - 8, -12, txtWidth + 16, 24);

        this.ctx.fillStyle = b.textColor || '#000';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label, 0, 0);

      } else if (b.type === 'choice') {
        // 5-Choice Circular Bullet ① ② ③ ④ ⑤
        this.ctx.fillStyle = b.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 1.2;
        this.ctx.stroke();

        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 14px "Noto Sans KR"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label, 0, 1);

      } else if (b.type === 'codebook') {
        // LEET Legal Codebook Meteor Bullet
        this.ctx.font = 'bold 13px "Noto Sans KR"';
        const txtWidth = this.ctx.measureText(b.label).width;
        this.ctx.fillStyle = '#1e293b';
        this.ctx.fillRect(-txtWidth / 2 - 10, -15, txtWidth + 20, 30);

        this.ctx.strokeStyle = '#ffd700';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(-txtWidth / 2 - 10, -15, txtWidth + 20, 30);

        this.ctx.fillStyle = '#ffd700';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label, 0, 0);

      } else if (b.type === 'churu') {
        // Churu / Catnip Bait Bullet
        this.ctx.font = 'bold 12px "Noto Sans KR"';
        const txtWidth = this.ctx.measureText(b.label).width;
        this.ctx.fillStyle = '#e65100';
        this.ctx.fillRect(-txtWidth / 2 - 6, -12, txtWidth + 12, 24);

        this.ctx.strokeStyle = '#fff';
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(-txtWidth / 2 - 6, -12, txtWidth + 12, 24);

        this.ctx.fillStyle = '#fff';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label, 0, 0);

      } else if (b.type === 'catpaw' || b.type === 'catclaw') {
        // Golden Cat Paw / Claw Bullet
        this.ctx.fillStyle = b.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.strokeStyle = '#ffd700';
        this.ctx.lineWidth = 1.5;
        this.ctx.stroke();

        this.ctx.fillStyle = b.color === '#ffffff' ? '#b8860b' : '#1a1a1a';
        this.ctx.font = 'bold 13px "Noto Sans KR"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label || '🐾', 0, 0);

      } else {
        // Standard Energy Bullet / Laser / Proposition
        this.ctx.fillStyle = b.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();

        if (b.glow) {
          this.ctx.strokeStyle = b.glow;
          this.ctx.lineWidth = 1.2;
          this.ctx.stroke();
        }
        if (b.isGoldenParry) {
          this.ctx.fillStyle = '#000';
          this.ctx.font = 'bold 11px "Noto Sans KR"';
          this.ctx.textAlign = 'center';
          this.ctx.textBaseline = 'middle';
          this.ctx.fillText('✓', 0, 0);
        }

        if (b.label) {
          this.ctx.fillStyle = '#fff';
          this.ctx.font = 'bold 10px "Noto Sans KR"';
          this.ctx.textAlign = 'center';
          this.ctx.textBaseline = 'middle';
          this.ctx.fillText(b.label, 0, 0);
        }
      }

      this.ctx.restore();
    }
  }

  renderParticles() {
    if (this.particles.length === 0) return;
    this.ctx.save();
    for (const p of this.particles) {
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.life / p.maxLife;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.restore();
  }

  renderAfterimages() {
    if (this.afterimages.length === 0) return;
    this.ctx.save();
    for (const a of this.afterimages) {
      this.ctx.globalAlpha = a.alpha;
      this.ctx.fillStyle = a.color;
      this.ctx.beginPath();
      this.ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.restore();
  }

  renderShockwaves() {
    if (this.shockwaves.length === 0) return;
    this.ctx.save();
    this.ctx.lineWidth = 2.5;
    for (const s of this.shockwaves) {
      this.ctx.strokeStyle = s.color;
      this.ctx.globalAlpha = s.alpha;
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      this.ctx.stroke();
    }
    this.ctx.restore();
  }

  renderPopupTexts() {
    this.ctx.save();
    this.ctx.textAlign = 'center';
    this.ctx.lineWidth = 3;
    this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
    for (const tp of this.textPopups) {
      this.ctx.font = `900 ${tp.size}px "Noto Sans KR"`;
      this.ctx.globalAlpha = tp.alpha;
      this.ctx.strokeText(tp.text, tp.x, tp.y);
      this.ctx.fillStyle = tp.color;
      this.ctx.fillText(tp.text, tp.x, tp.y);
    }
    this.ctx.restore();
  }
}

// Instantiate and attach
window.addEventListener('DOMContentLoaded', () => {
  window.bossGame = new BossGame();
});
