/**
 * 리트냥이 보스전 : 브레인 악셀 & 하트 악셀
 * Full Boss Fight Game Engine
 */

// ============================================================================
// 1. SOUND & AUDIO SYNTHESIZER (WEB AUDIO API)
// ============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.bgmOscs = [];
    this.bgmGain = null;
    this.masterGain = null;
    this.isMuted = false;
    this.currentPhase = 1;
    this.bgmInterval = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.5;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPenShot() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800 + Math.random() * 200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.08);
  }

  playParry() {
    if (!this.ctx) return;
    // Crisp metal gong/crystal ping
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2400, this.ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playDash() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.15);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.15);
  }

  playBossShoot() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(350 + Math.random() * 100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.12);
  }

  playLaser() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(60, this.ctx.currentTime + 0.5);
    gain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  playExplosion() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(20, this.ctx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.4);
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

    let step = 0;
    const tempo = phase === 1 ? 220 : (phase === 2 ? 170 : (phase === 3 ? 140 : 115));

    // Chords and arpeggios per phase
    const p1Notes = [220, 261.63, 329.63, 392.00, 329.63, 261.63, 220, 196]; // A minor analytical
    const p2Notes = [146.83, 220, 293.66, 370, 440, 370, 293.66, 220]; // D minor cybernetic
    const p3Notes = [110, 164.81, 220, 277.18, 329.63, 220, 164.81, 110]; // Fiery Dual Accel A minor / F#
    const p4Notes = [98, 146.83, 196, 261.63, 311.13, 392, 493.88, 392]; // D minor void hyper trance

    this.bgmInterval = setInterval(() => {
      if (!this.ctx || this.isMuted) return;
      const notes = this.currentPhase === 1 ? p1Notes : (this.currentPhase === 2 ? p2Notes : (this.currentPhase === 3 ? p3Notes : p4Notes));
      const note = notes[step % notes.length];
      const isKick = step % 4 === 0;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = this.currentPhase === 1 ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(note, this.ctx.currentTime);
      gain.gain.setValueAtTime(this.currentPhase === 1 ? 0.08 : (this.currentPhase === 4 ? 0.14 : 0.12), this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.18);

      // Bass beat on phase 2, 3 & 4
      if (this.currentPhase >= 2 && isKick) {
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(110, this.ctx.currentTime);
        kickOsc.frequency.exponentialRampToValueAtTime(25, this.ctx.currentTime + 0.15);
        kickGain.gain.setValueAtTime(this.currentPhase === 4 ? 0.45 : 0.3, this.ctx.currentTime);
        kickGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.15);
        kickOsc.connect(kickGain);
        kickGain.connect(this.masterGain);
        kickOsc.start();
        kickOsc.stop(this.ctx.currentTime + 0.15);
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

  async getRankings() {
    if (this.supabaseClient) {
      try {
        const { data, error } = await this.supabaseClient
          .from('leet_rankings')
          .select('*')
          .order('time_secs', { ascending: true })
          .limit(20);

        if (!error && Array.isArray(data)) {
          this.isOnline = true;
          if (data.length > 0) {
            return data.map(item => ({
              id: item.id,
              name: item.name,
              timeSecs: parseFloat(item.time_secs),
              timeStr: item.time_str,
              diff: item.difficulty,
              parries: item.parries || 0,
              date: item.created_at ? new Date(item.created_at).toISOString().slice(0, 10).replace(/-/g, '.') : '-'
            }));
          }
        } else if (error) {
          console.warn("Supabase query error:", error);
          this.isOnline = false;
        }
      } catch (e) {
        console.warn("Supabase fetch failed, fallback to local:", e);
        this.isOnline = false;
      }
    }
    return this.getLocalRankings();
  }

  async addScore(name, timeSecs, diff, parries) {
    const mins = Math.floor(timeSecs / 60);
    const secs = Math.floor(timeSecs % 60);
    const ms = Math.floor((timeSecs % 1) * 100);
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;

    const now = new Date();
    const dateStr = `${now.getFullYear()}.${(now.getMonth()+1).toString().padStart(2,'0')}.${now.getDate().toString().padStart(2,'0')}`;
    const cleanName = (name || '열혈수험생').trim().slice(0, 10);
    const diffStr = diff === 'HARD' ? '불수능' : '보통';
    const parryCount = parries || 0;

    // 1. Always save to local storage as fallback/cache
    const localList = this.getLocalRankings();
    const localEntry = {
      id: 'local_' + Date.now(),
      name: cleanName,
      timeSecs: parseFloat(timeSecs.toFixed(2)),
      timeStr,
      diff: diffStr,
      parries: parryCount,
      date: dateStr
    };
    localList.push(localEntry);
    localList.sort((a, b) => a.timeSecs - b.timeSecs);
    const trimmedLocal = localList.slice(0, 20);
    this.saveRankings(trimmedLocal);
    const localRank = trimmedLocal.findIndex(e => e.id === localEntry.id) + 1;

    // 2. If Supabase is connected, insert to remote DB
    if (this.supabaseClient) {
      try {
        const { data, error } = await this.supabaseClient
          .from('leet_rankings')
          .insert([{
            name: cleanName,
            time_secs: parseFloat(timeSecs.toFixed(2)),
            time_str: timeStr,
            difficulty: diffStr,
            parries: parryCount
          }])
          .select();

        if (!error && data && data.length > 0) {
          const inserted = data[0];
          this.isOnline = true;
          const all = await this.getRankings();
          const globalRank = all.findIndex(e => e.id === inserted.id) + 1;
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
            online: true
          };
        }
      } catch (e) {
        console.warn("Supabase insert failed, fallback to local:", e);
        this.isOnline = false;
      }
    }

    return { rank: localRank, entry: localEntry, online: false };
  }

  reset() {
    this.saveRankings(this.defaultRankings);
    return [...this.defaultRankings];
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
    this.imgPhase1.src = 'assets/boss_phase1.jpg';
    this.imgPhase2 = new Image();
    this.imgPhase2.src = 'assets/boss_phase2.jpg';

    // Full Body Realistic Cutout Assets (배경이 정밀하게 잘린 고해상도 실사 전신)
    this.imgFullBodyP1 = new Image();
    this.imgFullBodyP1.src = 'assets/boss_fullbody.png';
    this.imgFullBodyP2 = new Image();
    this.imgFullBodyP2.src = 'assets/boss_fullbody_phase2.png';
    this.imgFullBodyP3 = new Image();
    this.imgFullBodyP3.src = 'assets/boss_fullbody_phase3.png';

    // Game States: 'MENU', 'PLAYING', 'PAUSED', 'CUTSCENE', 'GAMEOVER', 'VICTORY'
    this.state = 'MENU';
    this.phase = 1; // 1: 통상, 2: 브레인 악셀 (50% HP), 3: 하트 악셀 (부활)
    this.difficulty = 'NORMAL'; // 'NORMAL' or 'HARD'
    this.battleStartTime = 0;
    this.stats = { parries: 0 };
    this.screenShake = 0;
    this.time = 0;

    // Leaderboard & Clear Time Management
    this.rankingManager = new RankingManager();
    this.lastVictoryTimeSecs = 0;
    this.isVictoryRegistered = false;

    // Surveillance Cameras (2페이즈부터 소환되는 초소형 감시 카메라)
    this.surveillanceCameras = [];

    // Dynamic Camera Zoom & Focus System (보스 줌인 및 드라마틱 컷신 전환)
    this.cameraZoom = 1.0;
    this.targetCameraZoom = 1.0;
    this.cameraFocusX = this.width / 2;
    this.cameraFocusY = this.height / 2;
    this.targetCameraFocusX = this.width / 2;
    this.targetCameraFocusY = this.height / 2;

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
      isInvulnerable: false,
      invulnTimer: 0,
      isParrying: false,
      parryTimer: 0,
      parryCooldown: 0,
      ultimateActive: false,
      ultimateTimer: 0,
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

    this.bindEvents();
    this.initUI();
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = this.width;
      this.canvas.height = this.height;
      if (this.targetCameraZoom === 1.0) {
        this.cameraFocusX = this.width / 2;
        this.cameraFocusY = this.height / 2;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;
      }
    });

    window.addEventListener('keydown', (e) => {
      this.keys[e.key.toLowerCase()] = true;
      if (e.code === 'Space' || e.key === 'Shift') {
        this.performDash();
      }
      if (e.key.toLowerCase() === 'k') {
        this.performParry();
      }
      if (e.key.toLowerCase() === 'e' || e.key.toLowerCase() === 'q') {
        this.performUltimate();
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys[e.key.toLowerCase()] = false;
    });

    this.canvas.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (e.button === 0) { // Left click
        this.mouse.isDown = true;
      } else if (e.button === 2) { // Right click
        this.performParry();
      }
    });

    this.canvas.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.mouse.isDown = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // --- MAIN MENU NAVIGATION BUTTONS ---
    const startBtn = document.getElementById('menu-btn-start');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        this.startGame();
      });
    }

    // Difficulty Toggle Button
    const diffBtn = document.getElementById('menu-btn-diff');
    if (diffBtn) {
      diffBtn.addEventListener('click', () => {
        if (this.difficulty === 'NORMAL') {
          this.difficulty = 'HARD';
          document.getElementById('diff-text').innerText = '난이도: 불수능 (HARD)';
          document.getElementById('diff-text').style.color = '#ff3d00';
          this.addPopupText(this.width / 2, this.height * 0.4, "🔥 불수능 모드 활성화! 보스 HP & 난이도 증가!", "#ff3d00", 22);
        } else {
          this.difficulty = 'NORMAL';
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
        this.audio.isMuted = !this.audio.isMuted;
        if (this.audio.masterGain) {
          this.audio.masterGain.gain.value = this.audio.isMuted ? 0 : 0.5;
        }
        document.getElementById('sound-icon').innerText = this.audio.isMuted ? '🔇' : '🔊';
        document.getElementById('sound-text').innerText = this.audio.isMuted ? '사운드: OFF' : '사운드: ON';
      });
    }

    // In-game Pause on ESC key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.state === 'PLAYING') {
          this.state = 'PAUSED';
          document.getElementById('pause-modal').style.display = 'flex';
        } else if (this.state === 'PAUSED') {
          this.state = 'PLAYING';
          document.getElementById('pause-modal').style.display = 'none';
        }
      }
    });

    const resumeBtn = document.getElementById('pause-resume-btn');
    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => {
        this.state = 'PLAYING';
        document.getElementById('pause-modal').style.display = 'none';
      });
    }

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

  initUI() {
    this.updateHUD();
    this.requestFrame();
  }

  startGame() {
    document.getElementById('main-menu').style.display = 'none';
    document.getElementById('defeat-modal').style.display = 'none';
    document.getElementById('victory-modal').style.display = 'none';
    document.getElementById('pause-modal').style.display = 'none';
    document.getElementById('leaderboard-modal').style.display = 'none';
    document.getElementById('ui-layer').style.display = 'flex';

    this.state = 'PLAYING';
    this.phase = 1;
    this.battleStartTime = Date.now();
    this.stats = { parries: 0 };

    // Apply difficulty
    const isHard = this.difficulty === 'HARD';
    this.boss.maxHp = isHard ? 1200 : 1000;
    this.boss.hp = this.boss.maxHp;

    this.player.hp = this.player.maxHp;
    this.player.stamina = this.player.maxStamina;
    this.player.ultimateGauge = 0;
    this.player.ultimateActive = false;
    this.player.ultimateTimer = 0;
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
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];
    this.particles = [];
    this.shockwaves = [];
    this.cutsceneActive = false;

    // Reset Camera
    this.cameraZoom = 1.0;
    this.targetCameraZoom = 1.0;
    this.cameraFocusX = this.width / 2;
    this.cameraFocusY = this.height / 2;
    this.targetCameraFocusX = this.width / 2;
    this.targetCameraFocusY = this.height / 2;

    // Reset HUD
    document.getElementById('boss-name-text').innerText = isHard ? '리트냥이 (불수능 모드)' : '리트냥이 (LEET 만점자)';
    document.getElementById('boss-badge').innerText = 'PHASE 1: 통상 모드';
    document.getElementById('boss-badge').style.borderColor = 'rgba(255, 255, 255, 0.3)';
    document.getElementById('boss-badge').style.color = '#fff';
    document.getElementById('boss-badge').style.textShadow = 'none';
    document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #9c27b0, #e91e63, #ff5722)';

    this.audio.init();
    this.audio.startBGM(1);
    this.updateHUD();
  }

  returnToMainMenu() {
    this.state = 'MENU';
    this.audio.stopBGM();
    this.surveillanceCameras = [];

    document.getElementById('ui-layer').style.display = 'none';
    document.getElementById('defeat-modal').style.display = 'none';
    document.getElementById('victory-modal').style.display = 'none';
    document.getElementById('pause-modal').style.display = 'none';
    document.getElementById('leaderboard-modal').style.display = 'none';
    document.getElementById('cutscene-layer').classList.remove('active');
    document.getElementById('brain-accel-cutscene').style.display = 'none';
    document.getElementById('heart-accel-cutscene').style.display = 'none';
    document.getElementById('triple-accel-cutscene').style.display = 'none';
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

  async renderLeaderboard(highlightId = null) {
    const tbody = document.getElementById('leaderboard-tbody');
    if (!tbody) return;

    tbody.innerHTML = `<tr><td colspan="6" style="padding: 28px; color: #00f0ff; font-weight: 700;">⚡ 랭킹을 실시간으로 동기화하는 중...</td></tr>`;

    const list = await this.rankingManager.getRankings();
    this.updateSupabaseBadge();

    if (!list || list.length === 0) {
      tbody.innerHTML = `<tr><td colspan="6" style="padding: 24px; color: #889bb0;">등록된 기록이 없습니다. 최초의 정복자가 되어보세요!</td></tr>`;
      return;
    }

    tbody.innerHTML = list.map((entry, index) => {
      const rank = index + 1;
      let medalHtml = `${rank}위`;
      if (rank === 1) medalHtml = `<span class="medal-1">🥇 1위</span>`;
      else if (rank === 2) medalHtml = `<span class="medal-2">🥈 2위</span>`;
      else if (rank === 3) medalHtml = `<span class="medal-3">🥉 3위</span>`;

      const diffClass = entry.diff === '불수능' ? 'rank-diff-hard' : 'rank-diff-normal';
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
      regMsg.innerText = `🎉 축하합니다! ${serverType} 명예의 전당 ${result.rank}위에 랭크인되었습니다!`;
      regMsg.style.color = '#69f0ae';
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

      // Direction based on keys or current facing
      let dx = 0, dy = 0;
      if (this.keys['w'] || this.keys['arrowup']) dy -= 1;
      if (this.keys['s'] || this.keys['arrowdown']) dy += 1;
      if (this.keys['a'] || this.keys['arrowleft']) dx -= 1;
      if (this.keys['d'] || this.keys['arrowright']) dx += 1;

      if (dx === 0 && dy === 0) {
        dx = Math.cos(this.player.facingAngle);
        dy = Math.sin(this.player.facingAngle);
      } else {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
      }
      this.player.dashDir = { x: dx, y: dy };
    }
  }

  performParry() {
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
    // Rebalanced: Requires 100% Awakening Gauge earned by fighting & parrying
    if (this.player.ultimateGauge >= 100 && !this.player.ultimateActive) {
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
    const angle = Math.atan2(this.mouse.y - this.player.y, this.mouse.x - this.player.x);
    this.player.facingAngle = angle;

    if (this.player.ultimateActive) {
      // Rebalanced: 2-way focused high-speed pen shots with golden ink (effective but fair)
      for (let offset of [-0.08, 0.08]) {
        this.playerBullets.push({
          x: this.player.x,
          y: this.player.y,
          vx: Math.cos(angle + offset) * 15,
          vy: Math.sin(angle + offset) * 15,
          radius: 5,
          color: '#ffd700',
          damage: 10,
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
      this.teleportBossTo(this.width * 0.2 + Math.random() * this.width * 0.6, this.height * 0.2 + Math.random() * 0.15 * this.height);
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
      this.screenShake = 6;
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
      this.teleportBossTo(this.width * 0.3 + Math.random() * this.width * 0.4, this.height * 0.2 + Math.random() * 0.2 * this.height);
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
      this.screenShake = 8;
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
      this.teleportBossTo(this.width * 0.2 + Math.random() * this.width * 0.6, this.height * 0.18 + Math.random() * 0.22 * this.height);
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
      this.screenShake = 10;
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

  // ============================================================================
  // SURVEILLANCE CAMERAS (2페이즈부터 소환되는 초소형 감시 카메라)
  // ============================================================================
  spawnSurveillanceCamera(targetX, targetY) {
    this.surveillanceCameras.push({
      x: this.boss.x,
      y: this.boss.y,
      targetX,
      targetY,
      state: 'SPAWN',
      timer: 0,
      aimAngle: 0,
      lockedAngle: 0
    });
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
        // Laser hit detection
        const dx = Math.cos(cam.lockedAngle);
        const dy = Math.sin(cam.lockedAngle);
        const vx = this.player.x - cam.x;
        const vy = this.player.y - cam.y;
        const t = vx * dx + vy * dy;

        if (t > 0 && t < 1500) {
          const cx = cam.x + dx * t;
          const cy = cam.y + dy * t;
          const distSq = (this.player.x - cx) ** 2 + (this.player.y - cy) ** 2;
          if (distSq <= 28 ** 2) {
            if (this.player.isParrying) {
              if (cam.timer % 6 === 0) {
                this.audio.playParry();
                this.stats.parries++;
                this.screenShake = 8;
                this.addPopupText(this.player.x, this.player.y - 25, "✓ 레이저 반사!", "#ffd700", 24);
                if (this.player.ultimateGauge < 100 && !this.player.ultimateActive) {
                  this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + 15);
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
                  isCheckmark: true
                });
              }
            } else if (!this.player.isInvulnerable) {
              this.playerTakeDamage(0.75);
              this.screenShake = 3;
            }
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
      this.ctx.shadowBlur = 10;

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
        this.ctx.shadowColor = '#ff5252';
        this.ctx.shadowBlur = 12;
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        this.ctx.lineTo(cam.x + Math.cos(cam.lockedAngle) * 1200, cam.y + Math.sin(cam.lockedAngle) * 1200);
        this.ctx.stroke();
        this.ctx.restore();
      }

      // 3. FIRE Laser Beam
      if (cam.state === 'FIRE') {
        const lx = cam.x + Math.cos(cam.lockedAngle) * 1400;
        const ly = cam.y + Math.sin(cam.lockedAngle) * 1400;

        this.ctx.save();
        this.ctx.strokeStyle = this.phase === 4 ? 'rgba(224, 64, 251, 0.85)' : 'rgba(255, 23, 68, 0.85)';
        this.ctx.lineWidth = 14;
        this.ctx.shadowColor = this.phase === 4 ? '#d500f9' : '#ff1744';
        this.ctx.shadowBlur = 20;
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        this.ctx.lineTo(lx, ly);
        this.ctx.stroke();

        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 5;
        this.ctx.beginPath();
        this.ctx.moveTo(cam.x, cam.y);
        this.ctx.lineTo(lx, ly);
        this.ctx.stroke();
        this.ctx.restore();
      }
    }
  }

  teleportBossTo(tx, ty) {
    // Boss flash step effect
    for (let i = 0; i < 25; i++) {
      this.particles.push({
        x: this.boss.x,
        y: this.boss.y + this.boss.hoverHeight,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        radius: Math.random() * 5 + 2,
        color: this.phase >= 3 ? '#ff6600' : '#00e5ff',
        life: 25,
        maxLife: 25
      });
    }
    this.boss.x = tx;
    this.boss.y = ty;
    this.boss.targetX = tx;
    this.boss.targetY = ty;
    this.boss.vx = 0;
    this.boss.vy = 0;
    // Reset cloth segments to new position cleanly
    this.boss.clothTails.forEach((seg, i) => {
      seg.x = tx;
      seg.y = ty + 40 + i * 16;
    });
  }

  // ============================================================================
  // 6. CUTSCENES: BRAIN ACCEL & HEART ACCEL
  // ============================================================================
  triggerBrainAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // 1. Clear any active bullets in a burst of cyan shockwave
    this.bossBullets = [];
    this.playerBullets = [];
    this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 350, 14);

    // 2. Play tension riser sound
    this.audio.playTensionRiser();

    // 3. Stage 1: Dynamic In-Game Camera Zoom directly onto the Boss!
    this.targetCameraZoom = 2.4;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y - 25;
    this.screenShake = 12;

    // Spawn gathering energy particles inward to the boss eyes
    for (let i = 0; i < 40; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 160 + Math.random() * 140;
      this.particles.push({
        x: this.boss.x + Math.cos(ang) * dist,
        y: (this.boss.y - 25) + Math.sin(ang) * dist,
        vx: -Math.cos(ang) * (dist / 16),
        vy: -Math.sin(ang) * (dist / 16),
        radius: 3 + Math.random() * 3,
        color: '#00f0ff',
        life: 20,
        maxLife: 20
      });
    }

    // 4. Stage 2: After 450ms of camera zoom, seamlessly crossfade into Domain Expansion frame
    setTimeout(() => {
      const layer = document.getElementById('cutscene-layer');
      const brainCutscene = document.getElementById('brain-accel-cutscene');

      layer.classList.add('active');
      brainCutscene.style.display = 'flex';

      this.audio.playBrainAccelRoar();
      this.triggerFlash(0.7);
      this.screenShake = 28;

      // 5. Stage 3: After 2.6s in the Domain Expansion, return to arena with smooth camera zoom-out
      setTimeout(() => {
        // Bright cyan shockwave & flash
        this.triggerFlash(0.85);
        this.screenShake = 22;
        this.createShockwave(this.boss.x, this.boss.y, '#00e5ff', 420, 18);

        // Hide cutscene overlay
        layer.classList.remove('active');
        brainCutscene.style.display = 'none';

        // Transition boss to Phase 2
        this.phase = 2;
        this.boss.phase = 2;
        this.boss.isCutsceneLocked = false;
        this.state = 'PLAYING';

        // Camera smoothly glides back to normal arena view
        this.targetCameraZoom = 1.0;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;

        // Update HUD
        const badge = document.getElementById('boss-badge');
        badge.innerText = 'PHASE 2: 브레인 악셀';
        badge.style.borderColor = '#00f0ff';
        badge.style.color = '#00f0ff';
        document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #0091ea, #00e5ff, #76ff03)';

        this.audio.startBGM(2);
        this.addPopupText(this.boss.x, this.boss.y - 70, "브레인 악셀 각성 완료!", "#00e5ff", 34);
      }, 2600);
    }, 450);
  }

  triggerHeartAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // Clear projectiles & cameras
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Stage 0: Tight focus on the falling boss
    this.targetCameraZoom = 2.2;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y;

    const layer = document.getElementById('cutscene-layer');
    const heartCutscene = document.getElementById('heart-accel-cutscene');
    const collapseContainer = document.getElementById('collapse-container');
    const ecgContainer = document.getElementById('ecg-container');
    const heartAwakening = document.getElementById('heart-awakening');
    const narrationBanner = document.getElementById('narration-banner');

    layer.classList.add('active');
    heartCutscene.style.display = 'flex';
    if (collapseContainer) collapseContainer.style.display = 'flex';
    ecgContainer.style.display = 'none';
    heartAwakening.style.display = 'none';
    narrationBanner.classList.remove('show');

    // Reset collapse animation for clean replay
    const collapseActor = document.getElementById('collapse-boss-actor');
    if (collapseActor) {
      collapseActor.style.animation = 'none';
      collapseActor.offsetHeight; // trigger reflow
      collapseActor.style.animation = 'bossCollapseSequence 2.6s cubic-bezier(0.25, 1, 0.5, 1) forwards';
    }

    // Step 0: Critical hit & collapse stagger sound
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
      ecgContainer.style.display = 'flex';

      // Draw ECG Flatline
      this.drawECGFlatline();
      this.audio.playFlatline(2.4);

      // Step 2: Heart Stops... then Resurrects with Heart Accel!
      setTimeout(() => {
        ecgContainer.style.display = 'none';
        heartAwakening.style.display = 'flex';

        // Booming Heartbeats
        this.audio.playHeartBeat();
        this.screenShake = 18;

        setTimeout(() => {
          this.audio.playHeartBeat();
          this.screenShake = 24;
        }, 400);

        setTimeout(() => {
          this.audio.playHeartAccelRoar();
          this.triggerFlash(0.95);
          this.screenShake = 32;

          // Show Narration: "두 개의 악셀을 활성화한 리트냥이는 최강이다"
          narrationBanner.classList.add('show');
        }, 800);

        // Step 3: Return to Boss Fight Phase 3!
        setTimeout(() => {
          heartCutscene.style.display = 'none';
          layer.classList.remove('active');

          this.phase = 3;
          this.boss.phase = 3;
          this.boss.hp = this.boss.maxHp; // Full Dual Accel HP!
          this.boss.isCutsceneLocked = false;
          this.state = 'PLAYING';

          // Camera smoothly glides back out
          this.targetCameraZoom = 1.0;
          this.targetCameraFocusX = this.width / 2;
          this.targetCameraFocusY = this.height / 2;

          // Update Boss HUD with Dual Accel Glory
          document.getElementById('boss-name-text').innerText = '최강의 리트냥이 (듀얼 악셀)';
          document.getElementById('boss-badge').innerText = 'PHASE 3: 브레인 + 하트 악셀';
          document.getElementById('boss-badge').style.borderColor = '#ff6600';
          document.getElementById('boss-badge').style.color = '#ff9100';
          document.getElementById('boss-badge').style.textShadow = '0 0 10px #ff3d00';
          document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #00f0ff 0%, #ff5722 50%, #ffeb3b 100%)';

          this.audio.startBGM(3);
          this.addPopupText(this.boss.x, this.boss.y - 80, "두 개의 악셀 활성화!", "#ff6600", 36);
          this.createShockwave(this.boss.x, this.boss.y, '#ff4500', 500, 10);
        }, 3600);

      }, 2500); // ECG flatline duration

    }, 2800); // Collapse duration
  }

  triggerTripleAccelCutscene() {
    this.boss.isCutsceneLocked = true;
    this.state = 'CUTSCENE';
    this.audio.stopBGM();

    // Clear projectiles & cameras
    this.bossBullets = [];
    this.playerBullets = [];
    this.surveillanceCameras = [];

    // Stage 1: Dynamic In-game Camera Zoom onto Boss
    this.targetCameraZoom = 2.6;
    this.targetCameraFocusX = this.boss.x;
    this.targetCameraFocusY = this.boss.y - 20;
    this.screenShake = 16;
    this.audio.playTensionRiser();

    // Spawn convergence particles: Cyan + Orange + Purple
    for (let i = 0; i < 60; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 180 + Math.random() * 160;
      const col = (i % 3 === 0) ? '#d500f9' : (i % 3 === 1 ? '#00f0ff' : '#ff5722');
      this.particles.push({
        x: this.boss.x + Math.cos(ang) * dist,
        y: (this.boss.y - 20) + Math.sin(ang) * dist,
        vx: -Math.cos(ang) * (dist / 14),
        vy: -Math.sin(ang) * (dist / 14),
        radius: 3 + Math.random() * 4,
        color: col,
        life: 22,
        maxLife: 22
      });
    }

    // Stage 2: Crossfade to Triple Accel Cutscene
    setTimeout(() => {
      const layer = document.getElementById('cutscene-layer');
      const tripleCutscene = document.getElementById('triple-accel-cutscene');

      layer.classList.add('active');
      tripleCutscene.style.display = 'flex';

      this.audio.playTripleAccelRoar();
      this.triggerFlash(0.9);
      this.screenShake = 35;

      // Stage 3: Return to Arena as Phase 4
      setTimeout(() => {
        this.triggerFlash(1.0);
        this.screenShake = 30;
        this.createShockwave(this.boss.x, this.boss.y, '#d500f9', 550, 20);
        this.createShockwave(this.boss.x, this.boss.y, '#00f0ff', 400, 15);

        layer.classList.remove('active');
        tripleCutscene.style.display = 'none';

        // Phase 4 activation
        this.phase = 4;
        this.boss.phase = 4;
        this.boss.maxHp = 1500;
        this.boss.hp = 1500; // Refill HP for the ultimate final phase!
        this.boss.isCutsceneLocked = false;
        this.state = 'PLAYING';

        // Camera returns smoothly
        this.targetCameraZoom = 1.0;
        this.targetCameraFocusX = this.width / 2;
        this.targetCameraFocusY = this.height / 2;

        // Update HUD for Triple Accel
        document.getElementById('boss-name-text').innerText = '최강의 리트냥이 (트리플 악셀)';
        const badge = document.getElementById('boss-badge');
        badge.innerText = 'PHASE 4: 트리플 악셀 (불수능)';
        badge.style.borderColor = '#d500f9';
        badge.style.color = '#e040fb';
        badge.style.textShadow = '0 0 14px #d500f9';
        document.getElementById('boss-hp-fill').style.background = 'linear-gradient(90deg, #00f0ff 0%, #ff5722 45%, #d500f9 100%)';

        this.audio.startBGM(4);
        this.addPopupText(this.boss.x, this.boss.y - 80, "트리플 악셀 각성 완료!!", "#e040fb", 40);
      }, 2800);
    }, 450);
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

    this.updatePlayer();
    this.updateBoss();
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
    if (this.keys['w'] || this.keys['arrowup']) dy -= 1;
    if (this.keys['s'] || this.keys['arrowdown']) dy += 1;
    if (this.keys['a'] || this.keys['arrowleft']) dx -= 1;
    if (this.keys['d'] || this.keys['arrowright']) dx += 1;

    let speed = p.speed;
    if (p.ultimateActive) speed *= 1.35;

    if (p.isDashing) {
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
      if (dx !== 0 && dy !== 0) {
        dx *= 0.7071;
        dy *= 0.7071;
      }
      p.x += dx * speed;
      p.y += dy * speed;
    }

    // Boundaries
    p.x = Math.max(p.radius + 10, Math.min(this.width - p.radius - 10, p.x));
    p.y = Math.max(p.radius + 60, Math.min(this.height - p.radius - 80, p.y));

    // Facing Angle to mouse
    p.facingAngle = Math.atan2(this.mouse.y - p.y, this.mouse.x - p.x);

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

    // Ultimate Timer & Gauge
    if (p.ultimateActive) {
      p.ultimateTimer--;
      if (p.ultimateTimer <= 0) p.ultimateActive = false;
    } else if (p.ultimateGauge < 100) {
      // Natural passive charge (+0.04% per frame)
      p.ultimateGauge = Math.min(100, p.ultimateGauge + 0.04);
    }

    // Auto-fire while mouse is held or J is pressed
    if ((this.mouse.isDown || this.keys['j']) && p.shootCooldown <= 0) {
      this.firePlayerPenBullet();
      p.shootCooldown = p.ultimateActive ? 6 : 8; // rebalanced firing rate
    }
    if (p.shootCooldown > 0) p.shootCooldown--;
  }

  updateBoss() {
    const b = this.boss;
    if (b.isCutsceneLocked) return;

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
    if (this.phase === 1) {
      this.bossAttackPhase1();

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

      this.bossAttackPhase2();

      // Trigger Phase 3 (Heart Accel) at 0% HP
      if (b.hp <= 0) {
        b.hp = 0;
        this.triggerHeartAccelCutscene();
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

      // 불수능 모드(HARD)에서 3페이즈 50% HP 도달 시 -> 4페이즈 (트리플 악셀) 각성!
      if (this.difficulty === 'HARD' && b.hp <= b.maxHp * 0.5) {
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

      // Final Victory when Phase 4 Triple Accel is defeated!
      if (b.hp <= 0) {
        b.hp = 0;
        this.triggerVictory();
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
        if (!this.boss.isCutsceneLocked) {
          const dmg = pb.damage;
          this.boss.hp -= dmg;
          this.audio.playPenShot();

          // Charge Awakening Gauge on hit
          if (this.player.ultimateGauge < 100 && !this.player.ultimateActive) {
            this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + 1.2);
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
      bb.x += bb.vx;
      bb.y += bb.vy;

      // Check collision with Player's Parry Barrier
      if (this.player.isParrying) {
        const pDist = Math.hypot(bb.x - this.player.x, bb.y - this.player.y);
        if (pDist < this.player.radius + bb.radius + 30) {
          // Parry & Reflect bullet as Golden Checkmark (✓ 정답의 일격!)
          this.audio.playParry();
          this.screenShake = 6;
          this.addPopupText(bb.x, bb.y - 20, "✓ 정답 반사!", "#ffd700", 22);

          // Substantial Awakening Gauge reward for skillful parry!
          if (this.player.ultimateGauge < 100 && !this.player.ultimateActive) {
            this.player.ultimateGauge = Math.min(100, this.player.ultimateGauge + 15);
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
            isCheckmark: true
          });

          this.bossBullets.splice(i, 1);
          continue;
        }
      }

      // Check collision with Player
      const dist = Math.hypot(bb.x - this.player.x, bb.y - this.player.y);
      if (dist < this.player.radius + bb.radius) {
        if (!this.player.isInvulnerable) {
          this.playerTakeDamage(bb.type === 'meteor' ? 22 : 12);
          this.bossBullets.splice(i, 1);
          continue;
        }
      }

      // Out of bounds
      if (bb.x < -60 || bb.x > this.width + 60 || bb.y < -60 || bb.y > this.height + 60) {
        this.bossBullets.splice(i, 1);
      }
    }
  }

  playerTakeDamage(amount) {
    this.player.hp -= amount;
    this.audio.playExplosion();
    this.screenShake = 10;
    this.triggerFlash(0.25);
    this.addPopupText(this.player.x, this.player.y - 30, `-${amount} HP`, '#ff1744', 22);

    this.player.isInvulnerable = true;
    this.player.invulnTimer = 35; // 0.6s grace period

    if (this.player.hp <= 0) {
      this.player.hp = 0;
      this.triggerDefeat();
    }
  }

  updateParticles() {
    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      if (p.life <= 0) this.particles.splice(i, 1);
    }

    // Afterimages
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const a = this.afterimages[i];
      a.alpha -= 0.05;
      if (a.alpha <= 0) this.afterimages.splice(i, 1);
    }

    // Shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.radius += s.speed;
      s.alpha -= 0.03;
      if (s.alpha <= 0) this.shockwaves.splice(i, 1);
    }

    // Text Popups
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
    // Boss HP Bar
    const bossHpPct = Math.max(0, Math.min(100, (this.boss.hp / this.boss.maxHp) * 100));
    document.getElementById('boss-hp-fill').style.width = `${bossHpPct}%`;
    document.getElementById('boss-hp-val').innerText = `${Math.ceil(bossHpPct)}%`;

    // Player HP & Stamina
    const playerHpPct = Math.max(0, Math.min(100, (this.player.hp / this.player.maxHp) * 100));
    document.getElementById('player-hp-fill').style.width = `${playerHpPct}%`;
    document.getElementById('player-hp-text').innerText = `${Math.ceil(this.player.hp)} / ${this.player.maxHp}`;

    const staminaPct = Math.max(0, Math.min(100, (this.player.stamina / this.player.maxStamina) * 100));
    document.getElementById('player-stamina-fill').style.width = `${staminaPct}%`;
    document.getElementById('player-stamina-text').innerText = `${Math.ceil(staminaPct)}%`;

    // Skill Cooldown Overlays
    const parryCd = document.getElementById('cd-parry');
    if (this.player.parryCooldown > 0) {
      parryCd.style.height = `${(this.player.parryCooldown / 150) * 100}%`;
      parryCd.innerText = (this.player.parryCooldown / 60).toFixed(1);
    } else {
      parryCd.style.height = '0%';
      parryCd.innerText = '';
    }

    const ultCd = document.getElementById('cd-ultimate');
    const ultSlot = document.getElementById('slot-ultimate');
    if (this.player.ultimateActive) {
      ultCd.style.height = '100%';
      ultCd.style.background = 'rgba(255, 215, 0, 0.45)';
      ultCd.innerText = `${(this.player.ultimateTimer / 60).toFixed(1)}s`;
      ultSlot.classList.add('ready');
    } else if (this.player.ultimateGauge >= 100) {
      ultCd.style.height = '0%';
      ultCd.innerText = 'READY';
      ultSlot.classList.add('ready');
    } else {
      ultCd.style.height = `${100 - this.player.ultimateGauge}%`;
      ultCd.style.background = 'rgba(0, 0, 0, 0.75)';
      ultCd.innerText = `${Math.floor(this.player.ultimateGauge)}%`;
      ultSlot.classList.remove('ready');
    }
  }

  triggerVictory() {
    this.state = 'VICTORY';
    this.audio.stopBGM();

    const elapsedSecs = (Date.now() - this.battleStartTime) / 1000;
    this.lastVictoryTimeSecs = elapsedSecs;
    this.isVictoryRegistered = false;

    const timeEl = document.getElementById('stat-victory-time');
    const parryEl = document.getElementById('stat-victory-parries');
    const diffEl = document.getElementById('stat-victory-diff');

    if (timeEl) timeEl.innerText = this.formatPreciseTime(elapsedSecs);
    if (parryEl) parryEl.innerText = `${this.stats.parries}회`;
    if (diffEl) {
      diffEl.innerText = this.difficulty === 'HARD' ? '불수능 (HARD)' : '보통 (NORMAL)';
      diffEl.style.color = this.difficulty === 'HARD' ? '#ff3d00' : '#69f0ae';
    }

    // Reset registration form
    const regBtn = document.getElementById('btn-submit-ranking');
    const regMsg = document.getElementById('ranking-reg-msg');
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

    const elapsedSecs = (Date.now() - this.battleStartTime) / 1000;
    const phaseNames = { 1: "PHASE 1 (통상 폼)", 2: "PHASE 2 (브레인 악셀)", 3: "PHASE 3 (하트 악셀)", 4: "PHASE 4 (트리플 악셀)" };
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
  }

  renderBoss() {
    const b = this.boss;
    const hoverY = b.y + b.hoverHeight;

    // Realistic Full-Body Sprite Selection by Phase
    let fullBodyImg = this.imgFullBodyP1;
    if (this.phase === 2) fullBodyImg = this.imgFullBodyP2;
    if (this.phase >= 3) fullBodyImg = this.imgFullBodyP3;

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
      this.ctx.shadowBlur = 20;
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
      this.ctx.shadowBlur = 25;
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
      this.ctx.shadowBlur = 25;
      this.ctx.beginPath();
      this.ctx.arc(0, 20, 115, 0, Math.PI);
      this.ctx.stroke();

      // Blue Brain Arc
      this.ctx.strokeStyle = '#00f0ff';
      this.ctx.shadowColor = '#0088ff';
      this.ctx.shadowBlur = 25;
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
      this.ctx.shadowBlur = 30;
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
    }

    // --- B. DRAW REALISTIC FULL-BODY SPRITE (배경이 투명하게 정제된 실사 전신) ---
    const spriteW = 130;
    const spriteH = 222;
    const spriteX = -65;
    const spriteY = -70;

    if (fullBodyImg && fullBodyImg.complete) {
      this.ctx.save();
      if (this.phase === 2) {
        this.ctx.shadowColor = '#00e5ff';
        this.ctx.shadowBlur = 16;
      } else if (this.phase === 3) {
        this.ctx.shadowColor = '#ff5500';
        this.ctx.shadowBlur = 25;
      } else if (this.phase === 4) {
        this.ctx.shadowColor = '#d500f9';
        this.ctx.shadowBlur = 32;
      }
      this.ctx.drawImage(fullBodyImg, spriteX, spriteY, spriteW, spriteH);
      this.ctx.restore();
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

    } else if (this.phase === 3) {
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
        fGrad.addColorStop(0, this.phase === 4 ? 'rgba(238, 130, 238, 0.7)' : 'rgba(255, 230, 100, 0.7)');
        fGrad.addColorStop(0.4, this.phase === 4 ? 'rgba(147, 0, 211, 0.6)' : 'rgba(255, 80, 0, 0.5)');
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
    }

    this.ctx.restore(); // End Boss Main Transform

    // 3. EYE FLAME RIBBON PARTICLES (Image 1의 푸른 안광 궤적)
    if (this.phase >= 2 && b.eyeTrail.length > 0) {
      this.ctx.save();
      for (const et of b.eyeTrail) {
        this.ctx.fillStyle = this.phase === 4
          ? `rgba(213, 0, 249, ${et.alpha})`
          : (this.phase === 3 ? `rgba(255, 120, 0, ${et.alpha})` : `rgba(0, 240, 255, ${et.alpha})`);
        this.ctx.shadowColor = this.phase === 4 ? '#d500f9' : (this.phase === 3 ? '#ff3700' : '#00f0ff');
        this.ctx.shadowBlur = 14;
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
    this.ctx.shadowBlur = 8;
    const title = this.phase === 1 
      ? "LEET 만점자 (통상 폼)" 
      : (this.phase === 2 ? "⚡ 브레인 악셀 (각성 폼) ⚡" : (this.phase === 3 ? "🔥 브레인 + 하트 듀얼 악셀 (최강 폼) 🔥" : "👑 초월 : 트리플 악셀 (절대 심연) 👑"));
    this.ctx.fillText(title, b.x, hoverY - 84);
    this.ctx.restore();
  }

  renderPlayer() {
    const p = this.player;

    this.ctx.save();
    this.ctx.translate(p.x, p.y);

    // Invulnerability Blink
    if (p.isInvulnerable && Math.floor(this.time / 4) % 2 === 0) {
      this.ctx.globalAlpha = 0.4;
    }

    // Parry Barrier Visual
    if (p.isParrying) {
      this.ctx.save();
      this.ctx.strokeStyle = '#00e5ff';
      this.ctx.lineWidth = 4;
      this.ctx.shadowColor = '#00f0ff';
      this.ctx.shadowBlur = 20;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.radius + 24, 0, Math.PI * 2);
      this.ctx.stroke();

      // Open Notebook Icon
      this.ctx.font = '24px sans-serif';
      this.ctx.textAlign = 'center';
      this.ctx.textBaseline = 'middle';
      this.ctx.fillText('📖', 0, 0);
      this.ctx.restore();
    }

    // Ultimate Lightning Aura
    if (p.ultimateActive) {
      this.ctx.strokeStyle = '#ffd700';
      this.ctx.lineWidth = 3;
      this.ctx.shadowColor = '#ffea00';
      this.ctx.shadowBlur = 25;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, p.radius + 12 + Math.sin(this.time * 0.2) * 4, 0, Math.PI * 2);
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
        // Golden Reflected Checkmark
        this.ctx.font = 'bold 24px "Noto Sans KR"';
        this.ctx.fillStyle = '#ffd700';
        this.ctx.shadowColor = '#ffea00';
        this.ctx.shadowBlur = 15;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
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

    // Boss Bullets
    for (const b of this.bossBullets) {
      this.ctx.save();
      this.ctx.translate(b.x, b.y);

      if (b.type === 'passage') {
        // Text Reading Card Bullet
        this.ctx.font = 'bold 12px "Noto Sans KR"';
        const txtWidth = this.ctx.measureText(b.label).width;
        this.ctx.fillStyle = b.color || '#fff';
        this.ctx.shadowColor = 'rgba(0,0,0,0.5)';
        this.ctx.shadowBlur = 6;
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
        this.ctx.shadowColor = b.glow || b.color;
        this.ctx.shadowBlur = 12;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 14px "Noto Sans KR"';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(b.label, 0, 1);

      } else {
        // Standard Energy Bullet / Laser / Proposition
        this.ctx.fillStyle = b.color;
        this.ctx.shadowColor = b.glow || b.color;
        this.ctx.shadowBlur = 14;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, b.radius, 0, Math.PI * 2);
        this.ctx.fill();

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
    for (const p of this.particles) {
      this.ctx.save();
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.life / p.maxLife;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  renderAfterimages() {
    for (const a of this.afterimages) {
      this.ctx.save();
      this.ctx.globalAlpha = a.alpha;
      this.ctx.fillStyle = a.color;
      this.ctx.beginPath();
      this.ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }
  }

  renderShockwaves() {
    for (const s of this.shockwaves) {
      this.ctx.save();
      this.ctx.strokeStyle = s.color;
      this.ctx.lineWidth = 3;
      this.ctx.globalAlpha = s.alpha;
      this.ctx.shadowColor = s.color;
      this.ctx.shadowBlur = 15;
      this.ctx.beginPath();
      this.ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.restore();
    }
  }

  renderPopupTexts() {
    for (const tp of this.textPopups) {
      this.ctx.save();
      this.ctx.font = `900 ${tp.size}px "Noto Sans KR"`;
      this.ctx.fillStyle = tp.color;
      this.ctx.globalAlpha = tp.alpha;
      this.ctx.shadowColor = '#000';
      this.ctx.shadowBlur = 6;
      this.ctx.textAlign = 'center';
      this.ctx.fillText(tp.text, tp.x, tp.y);
      this.ctx.restore();
    }
  }
}

// Instantiate and attach
window.addEventListener('DOMContentLoaded', () => {
  window.bossGame = new BossGame();
});
