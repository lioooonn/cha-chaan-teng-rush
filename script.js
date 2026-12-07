(() => {
  'use strict';

  const GAME_DURATION = 35.0;
  const RUSH_COMBO_THRESHOLD = 5;
  const PENALTY_SECONDS = 2.0;
  const BEST_SCORE_KEY = 'cha_chaan_teng_rush_best_v1';

  // 港式茶記餐牌資料庫（46款經典港味）
  const MENU_ITEMS = [
    // 左側：主食與點心 (food)
    { name: '干炒牛河', sub: '鑊氣十足・大碟炒河', emoji: '🍜', category: 'food' },
    { name: '叉燒飯', sub: '半肥瘦・黯然銷魂', emoji: '🍖', category: 'food' },
    { name: '菠蘿油', sub: '熱辣酥皮・夾厚牛油', emoji: '🥐', category: 'food' },
    { name: '蛋撻', sub: '酥皮香脆・新鮮出爐', emoji: '🥧', category: 'food' },
    { name: '西多士', sub: '花生醬夾心・淋糖漿', emoji: '🍞', category: 'food' },
    { name: '腸粉', sub: '滑溜米漿・混醬最正', emoji: '🥢', category: 'food' },
    { name: '沙嗲牛肉麵', sub: '濃郁沙嗲・配出前一丁', emoji: '🍲', category: 'food' },
    { name: '餐肉煎蛋飯', sub: '經典雙蛋・豉油撈飯', emoji: '🍳', category: 'food' },
    { name: '奶醬多', sub: '煉奶花生醬・香甜脆口', emoji: '🥪', category: 'food' },
    { name: '蝦餃燒賣', sub: '一籠點心・茶記早市', emoji: '🥟', category: 'food' },
    { name: '焗豬扒飯', sub: '茄汁芝士・金黃焗飯', emoji: '🍛', category: 'food' },
    { name: '公司三文治', sub: '三層足料・烘底切邊', emoji: '🥪', category: 'food' },
    { name: '五香肉丁麵', sub: '經典常餐・配煎雙蛋', emoji: '🍜', category: 'food' },
    { name: '火腿通粉', sub: '清湯滾通・早市必食', emoji: '🥣', category: 'food' },
    { name: '揚州炒飯', sub: '蝦仁叉燒・粒粒分明', emoji: '🍚', category: 'food' },
    { name: '星洲炒米', sub: '咖哩微辣・鑊氣米粉', emoji: '🍝', category: 'food' },
    { name: '羅宋湯意粉', sub: '紅湯足料・茶記碟頭', emoji: '🍝', category: 'food' },
    { name: '雞扒撈丁', sub: '香脆煎雞扒・配麻油丁麵', emoji: '🍗', category: 'food' },
    { name: '瑞士雞翼飯', sub: '甜豉油汁・入味嫩滑', emoji: '🍗', category: 'food' },
    { name: '滑蛋蝦仁飯', sub: '金黃嫩滑・爽口大蝦', emoji: '🍤', category: 'food' },
    { name: '鮮牛肉通粉', sub: '嫩滑牛肉・早餐靈魂', emoji: '🥣', category: 'food' },
    { name: '炸雞髀薯條', sub: '下午茶王・外脆內嫩', emoji: '🍗', category: 'food' },
    { name: '豬扒包', sub: '脆皮豬仔包・夾厚煎豬扒', emoji: '🥖', category: 'food' },
    { name: '魚蛋燒賣', sub: '街頭小食・甜豉油辣油', emoji: '🍢', category: 'food' },

    // 右側：特飲與甜品 (drink)
    { name: '凍檸茶', sub: '少甜少冰・篤爆檸檬', emoji: '🍋', category: 'drink' },
    { name: '絲襪奶茶', sub: '茶濃奶滑・撞茶功夫', emoji: '🧋', category: 'drink' },
    { name: '紅豆冰', sub: '粒粒紅豆・加花奶', emoji: '🍧', category: 'drink' },
    { name: '檸樂煲薑', sub: '驅寒暖胃・熱飲首選', emoji: '🥤', category: 'drink' },
    { name: '鴛鴦', sub: '咖啡溝奶茶・港式靈魂', emoji: '☕', category: 'drink' },
    { name: '燉奶', sub: '雙皮奶香・滑嫩甜品', emoji: '🍮', category: 'drink' },
    { name: '凍阿華田', sub: '麥芽可可・童年回憶', emoji: '🍫', category: 'drink' },
    { name: '咸檸七', sub: '開胃潤喉・七喜加青檸', emoji: '🧊', category: 'drink' },
    { name: '杏仁霜', sub: '香濃杏仁・暖笠笠', emoji: '🥛', category: 'drink' },
    { name: '楊枝甘露', sub: '芒果西米・消暑甜品', emoji: '🥭', category: 'drink' },
    { name: '紅豆沙', sub: '陳皮老火・綿密糖水', emoji: '🥣', category: 'drink' },
    { name: '滾水蛋', sub: '和尚跳海・懷舊熱飲', emoji: '🥚', category: 'drink' },
    { name: '凍好立克', sub: '麥芽奶香・經典熱賣', emoji: '🥛', category: 'drink' },
    { name: '熱朱古力', sub: '香濃可可・暖笠笠', emoji: '☕', category: 'drink' },
    { name: '菠蘿冰', sub: '冰涼菠蘿粒・消暑特飲', emoji: '🍍', category: 'drink' },
    { name: '雜果賓治', sub: '七彩鮮果・懷舊特飲', emoji: '🍹', category: 'drink' },
    { name: '黑牛', sub: '可樂加朱古力雪糕', emoji: '🍨', category: 'drink' },
    { name: '白雪公主', sub: '雪碧加雲呢拿雪糕', emoji: '🍨', category: 'drink' },
    { name: '凍檸蜜', sub: '清潤蜂蜜・滋潤喉嚨', emoji: '🍯', category: 'drink' },
    { name: '檸檬利賓納', sub: '黑加侖子・酸甜開胃', emoji: '🍇', category: 'drink' },
    { name: '芝麻糊', sub: '石磨香濃・懷舊糖水', emoji: '🥣', category: 'drink' },
    { name: '豆腐花', sub: '滑溜豆香・黃糖薑汁', emoji: '🍮', category: 'drink' }
  ];

  // 茶記阿姐／水吧大佬搞怪對白
  const GOOD_QUOTES = [
    '靚仔！手腳好快喎！',
    '唔該晒，呢單出得！',
    '寫單快靚正，抵讚！',
    '熟客都話你醒目！',
    '嘩！呢手功夫幾流暢！'
  ];

  const RUSH_QUOTES = [
    '🔥 午市爆場！頂住呀伙記！',
    '⚡ 水吧著火啦！雙倍搶分！',
    '🚀 出餐快過閃電，老闆加人工！',
    '🔥 全場嗌緊唔該，繼續衝！'
  ];

  const BAD_QUOTES = [
    '喂！呢單唔係放呢邊呀！',
    '阿叔等緊食飯，你送去水吧做咩？',
    '落錯單扣兩秒，睇清楚先好出！',
    '哎呀！廚房阿哥問你做緊咩呀！',
    '唔好手震呀，穩住陣腳！'
  ];

  // DOM 元素
  const hudTimer = document.getElementById('hud-timer');
  const hudTimeCard = document.querySelector('.hud-time');
  const timeFill = document.getElementById('time-fill');
  const hudScore = document.getElementById('hud-score');
  const hudBest = document.getElementById('hud-best');
  const hudCombo = document.getElementById('hud-combo');
  const rushPill = document.getElementById('rush-pill');
  const rushBanner = document.getElementById('rush-banner');
  const arena = document.getElementById('arena');

  const chefBar = document.getElementById('chef-bar');
  const chefAvatar = document.getElementById('chef-avatar');
  const chefQuote = document.getElementById('chef-quote');

  const zoneLeft = document.getElementById('zone-left');
  const zoneRight = document.getElementById('zone-right');
  const activeCard = document.getElementById('active-card');
  const ticketNo = document.getElementById('ticket-no');
  const ticketTag = document.getElementById('ticket-tag');
  const cardEmoji = document.getElementById('card-emoji');
  const cardName = document.getElementById('card-name');
  const cardSub = document.getElementById('card-sub');
  const cardStamp = document.getElementById('card-stamp');

  const nextEmoji = document.getElementById('next-emoji');
  const nextName = document.getElementById('next-name');
  const feedbackLayer = document.getElementById('feedback-layer');
  const particleLayer = document.getElementById('particle-layer');

  const btnMute = document.getElementById('btn-mute');
  const muteIcon = document.getElementById('mute-icon');
  const muteLabel = document.getElementById('mute-label');

  const screenStart = document.getElementById('screen-start');
  const screenResult = document.getElementById('screen-result');
  const btnStart = document.getElementById('btn-start');
  const btnRestart = document.getElementById('btn-restart');

  const resultTitle = document.getElementById('result-title');
  const resultDesc = document.getElementById('result-desc');
  const resultScore = document.getElementById('result-score');
  const resultBest = document.getElementById('result-best');
  const resultCombo = document.getElementById('result-combo');
  const resultAccuracy = document.getElementById('result-accuracy');
  const resultCounts = document.getElementById('result-counts');
  const newRecordBadge = document.getElementById('new-record-badge');

  // 搞怪 Web Audio API 音效引擎
  let audioCtx = null;
  let isMuted = false;

  function ensureAudio() {
    if (isMuted) return;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playSweep(startFreq, endFreq, duration, type = 'sine', gainVal = 0.14, delay = 0) {
    if (isMuted || !audioCtx) return;
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  // 答對音效：彈跳泡泡音 + 偶爾收銀機叮噹！
  function playCorrectSound(comboCount, isRush) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const base = scale[Math.min(comboCount - 1, scale.length - 1)] || 523.25;

    // 卡通 Q 彈「啵！」向上滑音
    playSweep(base * 0.72, base * 1.18, 0.085, 'triangle', 0.15, 0);

    // 每逢 3 連擊或 Rush Hour 加上收銀機清脆叮噹
    if (isRush || comboCount % 3 === 0) {
      playSweep(1567.98, 1567.98, 0.09, 'sine', 0.11, 0.045);
      playSweep(2093.0, 2093.0, 0.13, 'sine', 0.1, 0.09);
    }
  }

  // 答錯音效：卡通滑稽敗北號角「Wah-wah-waaaah~」+ 彈簧怪聲
  function playWrongSound() {
    playSweep(330, 240, 0.12, 'sawtooth', 0.13, 0);
    playSweep(235, 115, 0.26, 'sawtooth', 0.14, 0.11);
    playSweep(480, 150, 0.16, 'square', 0.07, 0.02);
  }

  // 進入 RUSH HOUR 號角
  function playRushStartSound() {
    playSweep(523.25, 659.25, 0.07, 'square', 0.08, 0);
    playSweep(659.25, 783.99, 0.07, 'square', 0.08, 0.065);
    playSweep(783.99, 1046.5, 0.14, 'triangle', 0.14, 0.13);
  }

  // 收工結算鐘聲
  function playEndSound(finalScore) {
    if (finalScore >= 1500) {
      // 開心收銀機連響
      playSweep(783.99, 783.99, 0.1, 'triangle', 0.13, 0);
      playSweep(987.77, 987.77, 0.1, 'triangle', 0.13, 0.1);
      playSweep(1318.51, 1318.51, 0.28, 'sine', 0.15, 0.2);
    } else {
      // 幽默收檔音
      playSweep(523.25, 440, 0.12, 'triangle', 0.13, 0);
      playSweep(440, 349.23, 0.25, 'triangle', 0.13, 0.12);
    }
  }

  // 遊戲狀態
  let isPlaying = false;
  let timeLeft = GAME_DURATION;
  let score = 0;
  let bestScore = 0;
  let combo = 0;
  let maxCombo = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let ticketIndex = 1;
  let isRushHour = false;
  let inputLocked = false;

  let currentItem = null;
  let nextItem = null;
  let rafId = null;
  let lastTimestamp = 0;

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragDeltaX = 0;

  function loadBestScore() {
    try {
      const saved = parseInt(localStorage.getItem(BEST_SCORE_KEY) || '0', 10);
      if (!Number.isNaN(saved) && saved > 0) {
        bestScore = saved;
      }
    } catch (err) {
      bestScore = 0;
    }
    hudBest.textContent = bestScore.toLocaleString();
  }

  function saveBestScore() {
    if (score > bestScore) {
      bestScore = score;
      hudBest.textContent = bestScore.toLocaleString();
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(bestScore));
      } catch (err) {}
      return true;
    }
    return false;
  }

  function pickRandomItem(excludeItem = null) {
    let candidate = MENU_ITEMS[Math.floor(Math.random() * MENU_ITEMS.length)];
    if (excludeItem && MENU_ITEMS.length > 1) {
      while (candidate.name === excludeItem.name) {
        candidate = MENU_ITEMS[Math.floor(Math.random() * MENU_ITEMS.length)];
      }
    }
    return candidate;
  }

  function setChefMood(mood, customText = null) {
    chefBar.classList.remove('chef-good', 'chef-bad', 'chef-rush');
    if (mood === 'good') {
      chefBar.classList.add('chef-good');
      chefAvatar.textContent = '👨‍🍳';
      chefQuote.textContent = customText || GOOD_QUOTES[Math.floor(Math.random() * GOOD_QUOTES.length)];
    } else if (mood === 'rush') {
      chefBar.classList.add('chef-rush');
      chefAvatar.textContent = '😎';
      chefQuote.textContent = customText || RUSH_QUOTES[Math.floor(Math.random() * RUSH_QUOTES.length)];
    } else if (mood === 'bad') {
      chefBar.classList.add('chef-bad');
      chefAvatar.textContent = '🤯';
      chefQuote.textContent = customText || BAD_QUOTES[Math.floor(Math.random() * BAD_QUOTES.length)];
    } else {
      chefAvatar.textContent = '👨‍🍳';
      chefQuote.textContent = customText || '準備好未？午市好快爆場㗎！';
    }
  }

  function spawnParticles(isRush) {
    const icons = isRush ? ['🔥', '⚡', '✨', '💰'] : ['✨', '⭐', '👍'];
    const count = isRush ? 10 : 6;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      p.textContent = icons[i % icons.length];
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 55 + Math.random() * 65;
      p.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
      p.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist)}px`);
      p.style.setProperty('--rot', `${Math.round((Math.random() - 0.5) * 180)}deg`);
      particleLayer.appendChild(p);
      setTimeout(() => p.remove(), 600);
    }
  }

  function renderCards(animate = true) {
    ticketNo.textContent = `#${String(ticketIndex).padStart(3, '0')}`;
    ticketTag.textContent = isRushHour ? '🔥 急急急單' : '堂食／外賣';
    cardEmoji.textContent = currentItem.emoji;
    cardName.textContent = currentItem.name;
    cardSub.textContent = currentItem.sub;
    cardStamp.className = 'card-stamp';
    cardStamp.textContent = '';

    nextEmoji.textContent = nextItem.emoji;
    nextName.textContent = nextItem.name;

    activeCard.style.transform = '';
    if (animate) {
      activeCard.classList.remove('pop-in');
      void activeCard.offsetWidth;
      activeCard.classList.add('pop-in');
    }
  }

  function updateHUD() {
    hudTimer.textContent = `${Math.max(0, timeLeft).toFixed(1)}s`;
    const pct = Math.max(0, Math.min(100, (timeLeft / GAME_DURATION) * 100));
    timeFill.style.width = `${pct}%`;
    hudTimeCard.classList.toggle('urgent', timeLeft <= 8);

    hudScore.textContent = score.toLocaleString();
    hudCombo.textContent = combo;

    rushPill.classList.toggle('active', isRushHour);
    rushPill.textContent = isRushHour ? '🔥 雙倍得分中' : `連對 ${RUSH_COMBO_THRESHOLD} 題加速`;
    rushBanner.classList.toggle('active', isRushHour);
    arena.classList.toggle('rush-mode', isRushHour);
  }

  function spawnFeedback(text, kind) {
    const el = document.createElement('div');
    el.className = `float-msg ${kind}`;
    el.textContent = text;
    feedbackLayer.appendChild(el);
    setTimeout(() => el.remove(), 760);
  }

  function advanceToNextCard() {
    ticketIndex += 1;
    currentItem = nextItem;
    nextItem = pickRandomItem(currentItem);
    renderCards(true);
  }

  function handleClassification(chosenCategory) {
    if (!isPlaying || inputLocked || !currentItem) return;

    const isCorrect = currentItem.category === chosenCategory;

    if (isCorrect) {
      correctCount += 1;
      combo += 1;
      if (combo > maxCombo) maxCombo = combo;

      const wasRush = isRushHour;
      isRushHour = combo >= RUSH_COMBO_THRESHOLD;
      if (!wasRush && isRushHour) {
        playRushStartSound();
      }

      const basePoints = 100 + (combo - 1) * 15;
      const earned = isRushHour ? basePoints * 2 : basePoints;
      score += earned;

      playCorrectSound(combo, isRushHour);
      spawnParticles(isRushHour);
      spawnFeedback(isRushHour ? `+${earned} 🔥2x` : `+${earned}`, isRushHour ? 'rush' : 'good');
      setChefMood(isRushHour ? 'rush' : 'good');
      advanceToNextCard();
      updateHUD();
    } else {
      wrongCount += 1;
      combo = 0;
      isRushHour = false;
      timeLeft = Math.max(0, timeLeft - PENALTY_SECONDS);

      playWrongSound();
      spawnFeedback(`-${PENALTY_SECONDS}s 錯單！`, 'bad');
      setChefMood('bad');

      cardStamp.textContent = '❌ 錯單';
      cardStamp.className = 'card-stamp show-bad';

      inputLocked = true;
      activeCard.style.transform = '';
      activeCard.classList.remove('wrong-shake');
      arena.classList.remove('screen-shake');
      void activeCard.offsetWidth;
      activeCard.classList.add('wrong-shake');
      arena.classList.add('screen-shake');

      updateHUD();

      setTimeout(() => {
        activeCard.classList.remove('wrong-shake');
        arena.classList.remove('screen-shake');
        cardStamp.className = 'card-stamp';
        inputLocked = false;
        if (timeLeft <= 0 && isPlaying) {
          finishGame();
        }
      }, 320);
    }
  }

  function getRankInfo(finalScore, accuracy) {
    if (finalScore >= 4000 && accuracy >= 88) {
      return {
        title: '茶記傳奇・出餐之王',
        desc: '午市爆場都零失誤極速出餐，成條街嘅茶餐廳都要向你拜師！'
      };
    }
    if (finalScore >= 2600) {
      return {
        title: '水吧大師傅',
        desc: '撞茶出餐一氣呵成，Rush Hour 依然穩如泰山！'
      };
    }
    if (finalScore >= 1500) {
      return {
        title: '資深伙記',
        desc: '落單快靚正，熟客同老闆都讚你醒目！'
      };
    }
    if (finalScore >= 600) {
      return {
        title: '樓面學徒',
        desc: '手腳已經幾靈活，熟多兩轉餐牌就更加掂！'
      };
    }
    return {
      title: '茶記新丁',
      desc: '仲未認熟餐牌？唔緊要，飲杯凍檸茶再戰過！'
    };
  }

  function finishGame() {
    if (!isPlaying) return;
    isPlaying = false;
    isDragging = false;
    inputLocked = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    playEndSound(score);
    const isNewRecord = saveBestScore();
    const totalAttempts = correctCount + wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    const rank = getRankInfo(score, accuracy);

    resultTitle.textContent = rank.title;
    resultDesc.textContent = rank.desc;
    resultScore.textContent = score.toLocaleString();
    resultBest.textContent = bestScore.toLocaleString();
    resultCombo.textContent = maxCombo;
    resultAccuracy.textContent = `${accuracy}%`;
    resultCounts.textContent = `答對 ${correctCount} 單 / 答錯 ${wrongCount} 單`;
    newRecordBadge.classList.toggle('hidden', !isNewRecord);

    screenResult.classList.remove('hidden');
  }

  function tick(timestamp) {
    if (!isPlaying) return;
    if (!lastTimestamp) lastTimestamp = timestamp;
    const dt = Math.min(0.1, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;

    timeLeft = Math.max(0, timeLeft - dt);
    updateHUD();

    if (timeLeft <= 0) {
      finishGame();
      return;
    }

    rafId = requestAnimationFrame(tick);
  }

  function startGame() {
    ensureAudio();
    screenStart.classList.add('hidden');
    screenResult.classList.add('hidden');

    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    isPlaying = true;
    inputLocked = false;
    timeLeft = GAME_DURATION;
    score = 0;
    combo = 0;
    maxCombo = 0;
    correctCount = 0;
    wrongCount = 0;
    ticketIndex = 1;
    isRushHour = false;
    lastTimestamp = 0;

    setChefMood('idle', '開檔啦！左邊廚房、右邊水吧，千祈唔好送錯！');
    currentItem = pickRandomItem();
    nextItem = pickRandomItem(currentItem);
    renderCards(true);
    updateHUD();

    rafId = requestAnimationFrame(tick);
  }

  function clearZoneHighlights() {
    zoneLeft.classList.remove('drag-hover');
    zoneRight.classList.remove('drag-hover');
  }

  activeCard.addEventListener('pointerdown', (e) => {
    if (!isPlaying || inputLocked) return;
    ensureAudio();
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragDeltaX = 0;
    activeCard.classList.add('dragging');
    activeCard.setPointerCapture(e.pointerId);
  });

  activeCard.addEventListener('pointermove', (e) => {
    if (!isDragging || !isPlaying) return;
    dragDeltaX = e.clientX - dragStartX;
    const dragDeltaY = (e.clientY - dragStartY) * 0.25;
    const rot = Math.max(-16, Math.min(16, dragDeltaX * 0.08));
    activeCard.style.transform = `translate(${dragDeltaX}px, ${dragDeltaY}px) rotate(${rot}deg)`;

    clearZoneHighlights();
    if (dragDeltaX < -42) {
      zoneLeft.classList.add('drag-hover');
    } else if (dragDeltaX > 42) {
      zoneRight.classList.add('drag-hover');
    }
  });

  function finishDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    activeCard.classList.remove('dragging');
    clearZoneHighlights();

    if (!isPlaying || inputLocked) {
      activeCard.style.transform = '';
      return;
    }

    const leftRect = zoneLeft.getBoundingClientRect();
    const rightRect = zoneRight.getBoundingClientRect();
    const inLeftZone =
      e.clientX >= leftRect.left &&
      e.clientX <= leftRect.right &&
      e.clientY >= leftRect.top &&
      e.clientY <= leftRect.bottom;
    const inRightZone =
      e.clientX >= rightRect.left &&
      e.clientX <= rightRect.right &&
      e.clientY >= rightRect.top &&
      e.clientY <= rightRect.bottom;

    if (dragDeltaX <= -65 || inLeftZone) {
      handleClassification('food');
    } else if (dragDeltaX >= 65 || inRightZone) {
      handleClassification('drink');
    } else {
      activeCard.style.transform = '';
    }
  }

  activeCard.addEventListener('pointerup', finishDrag);
  activeCard.addEventListener('pointercancel', () => {
    isDragging = false;
    activeCard.classList.remove('dragging');
    activeCard.style.transform = '';
    clearZoneHighlights();
  });

  zoneLeft.addEventListener('click', () => {
    ensureAudio();
    handleClassification('food');
  });

  zoneRight.addEventListener('click', () => {
    ensureAudio();
    handleClassification('drink');
  });

  window.addEventListener('keydown', (e) => {
    if (!isPlaying || inputLocked) return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      e.preventDefault();
      ensureAudio();
      handleClassification('food');
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      e.preventDefault();
      ensureAudio();
      handleClassification('drink');
    }
  });

  btnMute.addEventListener('click', () => {
    isMuted = !isMuted;
    muteIcon.textContent = isMuted ? '🔇' : '🔊';
    muteLabel.textContent = isMuted ? '靜音' : '開聲';
    if (!isMuted) ensureAudio();
  });

  btnStart.addEventListener('click', startGame);
  btnRestart.addEventListener('click', startGame);

  loadBestScore();
})();
