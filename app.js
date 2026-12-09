/* Naughty and Nice
   A family tool: parent and teen rate a decision in private on one phone,
   see both views side by side, get one tip each, and agree on what's next.
   Everything is saved on this device only (localStorage). */
(function () {
  'use strict';

  var STORE_KEY = 'naughtyNice.v1';
  var QUESTIONS = ['fair', 'clear', 'listen', 'reaction'];
  var SITUATIONS = ['curfew', 'screen', 'homework', 'chores', 'money', 'other'];
  var SIT_ICON = { curfew: '🌙', screen: '📱', homework: '📚', chores: '🧹', money: '💰', other: '✏️' };
  var FACES = ['😈', '😕', '😐', '🙂', '😇'];
  var BIG_GAP = 2; // a difference of 2 or more steps counts as "seeing it differently"

  // ------------------------------------------------------------------
  // Words (English and Thai)
  // ------------------------------------------------------------------
  var TEXT = {
    en: {
      appName: 'Naughty and Nice',
      langBtn: 'ไทย',
      langLabel: 'Switch to Thai',
      soundOn: 'Sound is on. Tap to turn off.',
      soundOff: 'Sound is off. Tap to turn on.',
      homeLabel: 'Go to the home screen',
      tagline: "Look at a family decision together. Talk it out. Agree on what's next.",
      start: 'Start a new talk',
      history: 'Our history',
      howTitle: 'How it works',
      how: [
        'Pick a situation and the decision that was made.',
        'Parent and teen each rate it in private, on the same phone.',
        'See both views side by side and get one tip each.',
        'Agree on one "Next time we will…" and save it.'
      ],
      rule: 'We rate the decision and the reaction, never the person.',
      privacy: 'Everything stays on this phone. Nothing is sent anywhere.',
      step: 'Step {a} of {b}',
      sitTitle: 'What happened?',
      sitPick: 'Pick the situation',
      sit: { curfew: 'Curfew', screen: 'Screen time', homework: 'Homework', chores: 'Chores', money: 'Money', other: 'Something else' },
      customLabel: 'Your situation',
      customPh: 'Type your own situation',
      decLabel: 'What was the decision?',
      decHint: 'Keep it short. Describe the decision, not the person.',
      decPh: {
        curfew: 'e.g. Home by 9 pm on weekends',
        screen: 'e.g. No phone after 9 pm on school nights',
        homework: 'e.g. Homework before games',
        chores: 'e.g. Wash the dishes every evening',
        money: 'e.g. Pocket money is paused this week',
        other: 'Write the decision here'
      },
      sitGate: 'Pick a situation and write the decision to continue.',
      next: 'Next',
      back: 'Back',
      parent: 'Parent',
      teen: 'Teen',
      turnParent: "Parent's turn",
      turnTeen: "Teen's turn",
      passParent: 'Teen, please look away for a moment.',
      passTeen: 'Pass the phone to your teen. Parent, please look away for a moment.',
      honest: 'Answer honestly. Your answers stay hidden until both of you finish.',
      ready: "I'm ready",
      rateParent: 'Parent: how do you see it?',
      rateTeen: 'Teen: how do you see it?',
      theDecision: 'The decision',
      q: {
        fair: 'Was the decision fair?',
        clear: 'Was the reason explained clearly?',
        listen: 'Did we listen to each other?',
        reaction: 'How was the reaction to the decision?'
      },
      qShort: { fair: 'Fair', clear: 'Clear reason', listen: 'Listening', reaction: 'Reaction' },
      reactHintParent: 'Think about how your teen responded.',
      reactHintTeen: 'Think about how you responded.',
      endLow: '😈 Naughty',
      endHigh: 'Nice 😇',
      levels: ['Naughty', 'Rough', 'So-so', 'Good', 'Nice'],
      rateGate: 'Answer all 4 questions to continue.',
      doneParent: 'Done. Hide my answers',
      doneTeen: 'Done. Show both views',
      revealTitle: 'Both views',
      overall: ['A tough one', 'A bumpy one', 'Getting there', 'A nice one!'],
      overallSub: 'This rates the decision and the reaction, not either of you.',
      outOf5: '{n} out of 5',
      sideBySide: 'Side by side',
      badgeGap: 'Big gap',
      badgeSame: 'Same view',
      badgeLow: 'Lowest',
      whatNext: 'What to work on',
      lowIs: 'Lowest score: {q}',
      gapIs: 'Biggest gap: {q}',
      parentHigher: 'Parent rated this higher than Teen.',
      teenHigher: 'Teen rated this higher than Parent.',
      noGap: 'No big gaps. You both see this in a similar way.',
      allHigh: 'High scores all round. This one went well!',
      tipParent: 'Tip for the parent',
      tipTeen: 'Tip for the teen',
      talk: 'Talk about it',
      tips: {
        fair: {
          p: 'Before deciding next time, ask your teen what they think is fair. Then explain where you landed and why.',
          t: 'Say calmly which part felt unfair, and suggest one thing that would make it fairer.',
          talk: 'What would have made this feel fair to both of us?'
        },
        clear: {
          p: 'Give the reason, not just the rule: "I decided this because…"',
          t: 'If the reason is not clear, ask "Can you help me understand why?" before you react.',
          talk: 'Can each of us say the reason for this decision in our own words?'
        },
        listen: {
          p: 'Let your teen finish. Then repeat back what you heard before you answer.',
          t: 'Listen to the whole reason first. Then share your side without interrupting.',
          talk: 'What is one thing the other person said that I may have missed?'
        },
        reaction: {
          p: 'A strong reaction often hides a feeling. When things are calm, ask "Which part upset you most?"',
          t: 'Take a breath or a short break before you answer. Then say how you feel, starting with "I feel…"',
          talk: 'What would a better reaction look like next time, from both of us?'
        },
        high: {
          p: 'This worked. Tell your teen one thing they did well here.',
          t: 'This worked. Tell your parent one thing that helped you accept the decision.',
          talk: 'What made this one go well, so we can do it again?'
        }
      },
      toAgree: "Agree on what's next",
      agreeTitle: 'Next time we will…',
      agreeHint: 'Write one sentence you both agree on.',
      agreePh: 'e.g. talk about the rule before it starts',
      ideas: 'Need an idea? Tap one to start, then change it to fit.',
      starters: {
        fair: 'agree on the rule together before it starts',
        clear: 'share the reason first, and ask if it is not clear',
        listen: 'take turns to talk, with no interrupting',
        reaction: 'take a 10-minute break if anyone gets upset, then talk'
      },
      bothAgree: 'Do you both agree?',
      okParent: 'Parent agrees',
      okTeen: 'Teen agrees',
      agreeGate: 'Write your sentence, then both tap agree.',
      save: 'Save our agreement',
      doneTitle: 'Agreed!',
      doneSub: 'Saved to your history. Well done for talking it through.',
      nextTime: 'Next time we will',
      home: 'Home',
      histTitle: 'Our history',
      empty: 'No talks yet. Start your first one!',
      growth: 'Our growth',
      growthSub: 'Average score for each talk, oldest to newest.',
      growthOne: 'Finish one more talk to see how you grow over time.',
      trendUp: 'Your scores are going up. Keep talking!',
      trendKeep: 'Every talk is practice. Keep going.',
      stats: '{n} talks · agreements kept: {k}',
      stats1: '1 talk · agreements kept: {k}',
      kept: '✓ We kept it',
      notKept: 'Did we keep it?',
      scores: 'See the scores',
      del: 'Delete',
      delConfirm: 'Delete this talk?',
      clearAll: 'Delete all history',
      clearConfirm: 'Delete ALL saved talks? This cannot be undone.',
      quitConfirm: 'Leave this talk? Your answers will not be saved.'
    },

    th: {
      appName: 'Naughty and Nice',
      langBtn: 'EN',
      langLabel: 'เปลี่ยนเป็นภาษาอังกฤษ',
      soundOn: 'เปิดเสียงอยู่ แตะเพื่อปิด',
      soundOff: 'ปิดเสียงอยู่ แตะเพื่อเปิด',
      homeLabel: 'ไปหน้าแรก',
      tagline: 'มองการตัดสินใจของครอบครัวไปด้วยกัน คุยกันให้เข้าใจ แล้วตกลงกันว่าครั้งหน้าจะทำอย่างไร',
      start: 'เริ่มคุยเรื่องใหม่',
      history: 'ประวัติของเรา',
      howTitle: 'ใช้งานอย่างไร',
      how: [
        'เลือกสถานการณ์ และบอกว่าตัดสินใจอะไรไป',
        'พ่อแม่และลูกผลัดกันให้คะแนนแบบส่วนตัว บนมือถือเครื่องเดียวกัน',
        'ดูมุมมองของทั้งสองฝ่ายเทียบกัน พร้อมคำแนะนำคนละหนึ่งข้อ',
        'ตกลงกันหนึ่งข้อว่า "ครั้งหน้าเราจะ…" แล้วบันทึกไว้'
      ],
      rule: 'เราให้คะแนนการตัดสินใจและปฏิกิริยา ไม่ใช่ตัวบุคคล',
      privacy: 'ข้อมูลทั้งหมดเก็บอยู่ในเครื่องนี้เท่านั้น ไม่มีการส่งไปที่ใด',
      step: 'ขั้นที่ {a} จาก {b}',
      sitTitle: 'เกิดอะไรขึ้น?',
      sitPick: 'เลือกสถานการณ์',
      sit: { curfew: 'เวลากลับบ้าน', screen: 'เวลาใช้หน้าจอ', homework: 'การบ้าน', chores: 'งานบ้าน', money: 'เงิน', other: 'เรื่องอื่น' },
      customLabel: 'สถานการณ์ของคุณ',
      customPh: 'พิมพ์สถานการณ์ของคุณ',
      decLabel: 'ตัดสินใจว่าอย่างไร?',
      decHint: 'เขียนสั้น ๆ เล่าถึงการตัดสินใจ ไม่ใช่ตัวบุคคล',
      decPh: {
        curfew: 'เช่น กลับบ้านก่อน 3 ทุ่มในวันหยุด',
        screen: 'เช่น งดใช้มือถือหลัง 3 ทุ่มในคืนก่อนวันเรียน',
        homework: 'เช่น ทำการบ้านให้เสร็จก่อนเล่นเกม',
        chores: 'เช่น ล้างจานทุกเย็น',
        money: 'เช่น งดค่าขนมสัปดาห์นี้',
        other: 'เขียนการตัดสินใจที่นี่'
      },
      sitGate: 'เลือกสถานการณ์และเขียนการตัดสินใจเพื่อไปต่อ',
      next: 'ถัดไป',
      back: 'ย้อนกลับ',
      parent: 'พ่อแม่',
      teen: 'ลูก',
      turnParent: 'ตาของพ่อแม่',
      turnTeen: 'ตาของลูก',
      passParent: 'ลูกช่วยมองไปทางอื่นสักครู่นะ',
      passTeen: 'ส่งมือถือให้ลูก พ่อแม่ช่วยมองไปทางอื่นสักครู่นะ',
      honest: 'ตอบตามความรู้สึกจริง คำตอบจะถูกซ่อนไว้จนกว่าทั้งสองคนจะตอบเสร็จ',
      ready: 'พร้อมแล้ว',
      rateParent: 'พ่อแม่: คุณมองเรื่องนี้อย่างไร?',
      rateTeen: 'ลูก: คุณมองเรื่องนี้อย่างไร?',
      theDecision: 'การตัดสินใจ',
      q: {
        fair: 'การตัดสินใจนี้ยุติธรรมไหม?',
        clear: 'อธิบายเหตุผลชัดเจนไหม?',
        listen: 'เราฟังกันและกันไหม?',
        reaction: 'ปฏิกิริยาต่อการตัดสินใจเป็นอย่างไร?'
      },
      qShort: { fair: 'ความยุติธรรม', clear: 'เหตุผลชัดเจน', listen: 'การรับฟัง', reaction: 'ปฏิกิริยา' },
      reactHintParent: 'นึกถึงว่าลูกตอบสนองอย่างไร',
      reactHintTeen: 'นึกถึงว่าตัวเองตอบสนองอย่างไร',
      endLow: '😈 ยังไม่ดี',
      endHigh: 'ดีมาก 😇',
      levels: ['ยังไม่ดี', 'ไม่ค่อยดี', 'พอใช้', 'ดี', 'ดีมาก'],
      rateGate: 'ตอบให้ครบทั้ง 4 ข้อเพื่อไปต่อ',
      doneParent: 'เสร็จแล้ว ซ่อนคำตอบของฉัน',
      doneTeen: 'เสร็จแล้ว ดูมุมมองของทั้งคู่',
      revealTitle: 'มุมมองของทั้งสองฝ่าย',
      overall: ['ครั้งนี้ยากหน่อย', 'ยังสะดุดอยู่บ้าง', 'กำลังไปได้ดี', 'ครั้งนี้ดีเลย!'],
      overallSub: 'คะแนนนี้เป็นของการตัดสินใจและปฏิกิริยา ไม่ใช่ของใครคนใดคนหนึ่ง',
      outOf5: '{n} จาก 5',
      sideBySide: 'เทียบกันทีละข้อ',
      badgeGap: 'มองต่างกันมาก',
      badgeSame: 'มองตรงกัน',
      badgeLow: 'ต่ำสุด',
      whatNext: 'สิ่งที่ควรพัฒนา',
      lowIs: 'คะแนนต่ำสุด: {q}',
      gapIs: 'มองต่างกันมากที่สุด: {q}',
      parentHigher: 'พ่อแม่ให้คะแนนข้อนี้สูงกว่าลูก',
      teenHigher: 'ลูกให้คะแนนข้อนี้สูงกว่าพ่อแม่',
      noGap: 'ไม่มีข้อไหนที่มองต่างกันมาก ทั้งคู่มองคล้ายกัน',
      allHigh: 'คะแนนสูงทุกข้อ ครั้งนี้ไปได้ดีมาก!',
      tipParent: 'คำแนะนำสำหรับพ่อแม่',
      tipTeen: 'คำแนะนำสำหรับลูก',
      talk: 'ชวนคุยกัน',
      tips: {
        fair: {
          p: 'ครั้งหน้าก่อนตัดสินใจ ลองถามลูกว่าแบบไหนที่ลูกคิดว่ายุติธรรม แล้วอธิบายว่าตัดสินใจอย่างไรและเพราะอะไร',
          t: 'บอกอย่างใจเย็นว่าส่วนไหนที่รู้สึกว่าไม่ยุติธรรม และเสนอหนึ่งอย่างที่จะทำให้ยุติธรรมขึ้น',
          talk: 'อะไรจะทำให้เรื่องนี้ยุติธรรมสำหรับเราทั้งคู่?'
        },
        clear: {
          p: 'บอกเหตุผลด้วย ไม่ใช่บอกแค่กฎ เช่น "ที่ตัดสินใจแบบนี้เพราะ…"',
          t: 'ถ้ายังไม่เข้าใจเหตุผล ลองถามว่า "ช่วยอธิบายให้ฟังหน่อยได้ไหมว่าทำไม" ก่อนจะโต้ตอบ',
          talk: 'เราแต่ละคนลองเล่าเหตุผลของการตัดสินใจนี้ด้วยคำพูดของตัวเองได้ไหม?'
        },
        listen: {
          p: 'ให้ลูกพูดจนจบ แล้วทวนสิ่งที่ได้ยินก่อนจะตอบ',
          t: 'ฟังเหตุผลให้จบก่อน แล้วค่อยเล่ามุมของตัวเองโดยไม่พูดแทรก',
          talk: 'มีอะไรที่อีกฝ่ายพูด แล้วเราอาจฟังไม่ครบบ้างไหม?'
        },
        reaction: {
          p: 'ปฏิกิริยาแรง ๆ มักมีความรู้สึกซ่อนอยู่ เมื่อใจเย็นลงแล้วลองถามว่า "ส่วนไหนที่ทำให้ไม่พอใจที่สุด"',
          t: 'หายใจลึก ๆ หรือพักสักครู่ก่อนตอบ แล้วบอกความรู้สึกโดยเริ่มว่า "ฉันรู้สึกว่า…"',
          talk: 'ครั้งหน้า ปฏิกิริยาที่ดีขึ้นของเราทั้งคู่จะเป็นแบบไหน?'
        },
        high: {
          p: 'ครั้งนี้ไปได้ดี บอกลูกสักหนึ่งอย่างที่ลูกทำได้ดี',
          t: 'ครั้งนี้ไปได้ดี บอกพ่อแม่สักหนึ่งอย่างที่ช่วยให้ยอมรับการตัดสินใจนี้ได้',
          talk: 'อะไรทำให้ครั้งนี้ไปได้ดี เราจะได้ทำแบบนี้อีก?'
        }
      },
      toAgree: 'ตกลงกันว่าครั้งหน้าจะทำอย่างไร',
      agreeTitle: 'ครั้งหน้าเราจะ…',
      agreeHint: 'เขียนหนึ่งประโยคที่ทั้งสองคนเห็นด้วย',
      agreePh: 'เช่น คุยเรื่องกฎกันก่อนเริ่มใช้',
      ideas: 'อยากได้ไอเดียไหม? แตะเพื่อเริ่ม แล้วปรับให้เข้ากับครอบครัวเรา',
      starters: {
        fair: 'ตกลงกฎร่วมกันก่อนเริ่มใช้',
        clear: 'บอกเหตุผลก่อน และถามเมื่อยังไม่เข้าใจ',
        listen: 'ผลัดกันพูด โดยไม่พูดแทรก',
        reaction: 'พัก 10 นาทีถ้ามีใครไม่พอใจ แล้วค่อยคุยกัน'
      },
      bothAgree: 'ทั้งสองคนเห็นด้วยไหม?',
      okParent: 'พ่อแม่เห็นด้วย',
      okTeen: 'ลูกเห็นด้วย',
      agreeGate: 'เขียนประโยค แล้วให้ทั้งสองคนแตะเห็นด้วย',
      save: 'บันทึกข้อตกลงของเรา',
      doneTitle: 'ตกลงกันแล้ว!',
      doneSub: 'บันทึกไว้ในประวัติแล้ว เยี่ยมมากที่คุยกันจนจบ',
      nextTime: 'ครั้งหน้าเราจะ',
      home: 'หน้าแรก',
      histTitle: 'ประวัติของเรา',
      empty: 'ยังไม่มีการคุย เริ่มครั้งแรกกันเลย!',
      growth: 'การเติบโตของเรา',
      growthSub: 'คะแนนเฉลี่ยของแต่ละครั้ง จากเก่าไปใหม่',
      growthOne: 'คุยให้จบอีกหนึ่งครั้ง เพื่อดูว่าเราเติบโตขึ้นอย่างไร',
      trendUp: 'คะแนนกำลังดีขึ้น คุยกันต่อไปนะ!',
      trendKeep: 'ทุกครั้งที่คุยคือการฝึก สู้ต่อไป',
      stats: 'คุยแล้ว {n} ครั้ง · ทำตามข้อตกลงได้ {k} ข้อ',
      stats1: 'คุยแล้ว 1 ครั้ง · ทำตามข้อตกลงได้ {k} ข้อ',
      kept: '✓ เราทำได้ตามที่ตกลง',
      notKept: 'เราทำได้ตามที่ตกลงไหม?',
      scores: 'ดูคะแนน',
      del: 'ลบ',
      delConfirm: 'ลบการคุยครั้งนี้ไหม?',
      clearAll: 'ลบประวัติทั้งหมด',
      clearConfirm: 'ลบการคุยที่บันทึกไว้ทั้งหมดไหม? ไม่สามารถกู้คืนได้',
      quitConfirm: 'ออกจากการคุยนี้ไหม? คำตอบจะไม่ถูกบันทึก'
    }
  };

  // ------------------------------------------------------------------
  // Saved data
  // ------------------------------------------------------------------
  var data = { lang: 'en', sound: true, sessions: [] };
  var ui = { screen: 'home', draft: null };
  var app = document.getElementById('app');

  function validScores(a) {
    if (!Array.isArray(a) || a.length !== QUESTIONS.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (typeof a[i] !== 'number' || a[i] < 1 || a[i] > 5) return false;
    }
    return true;
  }

  function load() {
    var saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem(STORE_KEY));
    } catch (e) { saved = null; }

    if (saved && typeof saved === 'object') {
      if (saved.lang === 'en' || saved.lang === 'th') data.lang = saved.lang;
      if (typeof saved.sound === 'boolean') data.sound = saved.sound;
      if (Array.isArray(saved.sessions)) {
        data.sessions = saved.sessions.filter(function (s) {
          return s && validScores(s.parent) && validScores(s.teen);
        });
      }
    } else {
      var nav = '';
      try { nav = (navigator.language || '').toLowerCase(); } catch (e) { nav = ''; }
      if (nav.indexOf('th') === 0) data.lang = 'th';
    }
  }

  function save() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch (e) { /* storage may be full or blocked; the app still works for this visit */ }
  }

  // ------------------------------------------------------------------
  // Small helpers
  // ------------------------------------------------------------------
  function t(key) { return TEXT[data.lang][key]; }

  function fill(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function mean(arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) sum += arr[i];
    return arr.length ? sum / arr.length : 0;
  }

  function one(n) { return (Math.round(n * 10) / 10).toFixed(1); }

  function sitName(s) {
    if (s.sit === 'other') return s.custom || t('sit').other;
    return t('sit')[s.sit] || s.custom || '';
  }

  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleDateString(data.lang === 'th' ? 'th-TH' : 'en-GB',
        { day: 'numeric', month: 'short', year: 'numeric' });
    } catch (e) {
      return new Date(ts).toDateString();
    }
  }

  function newDraft() {
    return { sit: null, custom: '', decision: '', parent: [0, 0, 0, 0], teen: [0, 0, 0, 0], agreement: '', okParent: false, okTeen: false };
  }

  // Works out where the family should focus: the lowest score and the biggest gap.
  function analyse(p, tn) {
    var avgs = [], gaps = [], i;
    for (i = 0; i < QUESTIONS.length; i++) {
      avgs.push((p[i] + tn[i]) / 2);
      gaps.push(Math.abs(p[i] - tn[i]));
    }
    var low = 0, gap = 0;
    for (i = 1; i < QUESTIONS.length; i++) {
      if (avgs[i] < avgs[low]) low = i;
      if (gaps[i] > gaps[gap] || (gaps[i] === gaps[gap] && avgs[i] < avgs[gap])) gap = i;
    }
    return {
      low: low,
      gap: gap,
      maxGap: gaps[gap],
      gaps: gaps,
      pAvg: mean(p),
      tAvg: mean(tn),
      overall: mean(p.concat(tn)),
      allHigh: Math.min.apply(null, p.concat(tn)) >= 4
    };
  }

  function overallLevel(avg) {
    if (avg < 2) return 0;
    if (avg < 3) return 1;
    if (avg < 4) return 2;
    return 3;
  }

  // ------------------------------------------------------------------
  // Sound (Web Audio, no audio files)
  // ------------------------------------------------------------------
  var audio = null;

  function beep(freq, at, len, vol) {
    var osc = audio.createOscillator();
    var gain = audio.createGain();
    var start = audio.currentTime + at;
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + len);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + len + 0.05);
  }

  function sfx(name) {
    if (!data.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audio) audio = new Ctx();
      if (audio.state === 'suspended') audio.resume();
      if (name === 'tap') {
        beep(620, 0, 0.09, 0.08);
      } else if (name === 'pick') {
        beep(520, 0, 0.08, 0.08);
        beep(780, 0.06, 0.1, 0.08);
      } else if (name === 'reveal') {
        beep(523, 0, 0.18, 0.1);
        beep(659, 0.12, 0.18, 0.1);
        beep(784, 0.24, 0.3, 0.1);
      } else if (name === 'win') {
        beep(523, 0, 0.16, 0.12);
        beep(659, 0.13, 0.16, 0.12);
        beep(784, 0.26, 0.16, 0.12);
        beep(1047, 0.39, 0.45, 0.12);
      }
    } catch (e) { /* no sound is fine */ }
  }

  // ------------------------------------------------------------------
  // Screens
  // ------------------------------------------------------------------
  function header() {
    return '<header class="top">' +
      '<button class="brand" data-act="home" aria-label="' + esc(t('homeLabel')) + '">' +
        '<span aria-hidden="true">😈😇</span><span>' + esc(t('appName')) + '</span></button>' +
      '<button class="icon-btn" data-act="lang" aria-label="' + esc(t('langLabel')) + '">' + esc(t('langBtn')) + '</button>' +
      '<button class="icon-btn" data-act="sound" aria-label="' + esc(data.sound ? t('soundOn') : t('soundOff')) + '">' +
        (data.sound ? '🔊' : '🔇') + '</button>' +
      '</header>';
  }

  function dots(n) {
    var out = '<div class="dots" role="img" aria-label="' + esc(fill(t('step'), { a: n, b: 5 })) + '">';
    for (var i = 1; i <= 5; i++) out += '<i' + (i <= n ? ' class="on"' : '') + '></i>';
    return out + '</div>';
  }

  function recap() {
    var d = ui.draft;
    return '<div class="recap"><b>' + esc(sitName(d)) + ' · ' + esc(t('theDecision')) + '</b>' + esc(d.decision) + '</div>';
  }

  var screens = {};

  screens.home = function () {
    var how = t('how').map(function (s) { return '<li><span>' + esc(s) + '</span></li>'; }).join('');
    var n = data.sessions.length;
    return '<section class="hero">' +
        '<div class="hero-faces" aria-hidden="true">😈😇</div>' +
        '<h1 tabindex="-1">' + esc(t('appName')) + '</h1>' +
        '<p>' + esc(t('tagline')) + '</p>' +
      '</section>' +
      '<div class="stack">' +
        '<button class="btn" data-act="start">' + esc(t('start')) + '</button>' +
        '<button class="btn secondary" data-act="history">' + esc(t('history')) + (n ? ' (' + n + ')' : '') + '</button>' +
      '</div>' +
      '<div class="card" style="margin-top:18px"><h3>' + esc(t('howTitle')) + '</h3><ol class="steps">' + how + '</ol></div>' +
      '<div class="rule"><span aria-hidden="true">🤝</span><span>' + esc(t('rule')) + '</span></div>' +
      '<p class="foot">🔒 ' + esc(t('privacy')) + '</p>';
  };

  screens.situation = function () {
    var d = ui.draft;
    var chips = SITUATIONS.map(function (k) {
      return '<button class="chip" data-act="sit" data-v="' + k + '" aria-pressed="' + (d.sit === k) + '">' +
        '<span class="ico" aria-hidden="true">' + SIT_ICON[k] + '</span><span>' + esc(t('sit')[k]) + '</span></button>';
    }).join('');
    var custom = d.sit === 'other'
      ? '<label class="field" for="custom">' + esc(t('customLabel')) + '</label>' +
        '<input type="text" id="custom" data-bind="custom" maxlength="40" autocomplete="off" placeholder="' + esc(t('customPh')) + '" value="' + esc(d.custom) + '">'
      : '';
    var ph = t('decPh')[d.sit || 'other'];
    return dots(1) +
      '<h2 tabindex="-1">' + esc(t('sitTitle')) + '</h2>' +
      '<div class="card">' +
        '<h3>' + esc(t('sitPick')) + '</h3>' +
        '<div class="chips">' + chips + '</div>' + custom +
        '<label class="field" for="decision">' + esc(t('decLabel')) + '</label>' +
        '<input type="text" id="decision" data-bind="decision" maxlength="100" autocomplete="off" placeholder="' + esc(ph) + '" value="' + esc(d.decision) + '">' +
        '<p class="muted small" style="margin:8px 0 0">' + esc(t('decHint')) + '</p>' +
      '</div>' +
      '<button class="btn" data-act="sit-next" data-gate>' + esc(t('next')) + '</button>' +
      '<p class="hint" data-gate-hint>' + esc(t('sitGate')) + '</p>' +
      '<button class="btn ghost" data-act="home">' + esc(t('back')) + '</button>';
  };

  function handover(who, step) {
    var isParent = who === 'parent';
    return dots(step) +
      '<div class="card handover ' + who + '">' +
        '<div class="big" aria-hidden="true">' + (isParent ? '🧑‍🦱' : '🧒') + '</div>' +
        '<h2 tabindex="-1" class="who-' + who + '">' + esc(isParent ? t('turnParent') : t('turnTeen')) + '</h2>' +
        '<p><strong>' + esc(isParent ? t('passParent') : t('passTeen')) + '</strong></p>' +
        '<p class="muted">' + esc(t('honest')) + '</p>' +
      '</div>' +
      '<button class="btn" data-act="ready-' + who + '">' + esc(t('ready')) + '</button>';
  }

  screens.passParent = function () { return handover('parent', 2); };
  screens.passTeen = function () { return handover('teen', 3); };

  function rateScreen(who, step) {
    var d = ui.draft;
    var scores = d[who];
    var isParent = who === 'parent';
    var cards = QUESTIONS.map(function (q, i) {
      var btns = '';
      for (var v = 1; v <= 5; v++) {
        btns += '<button type="button" data-act="rate" data-q="' + i + '" data-v="' + v + '" aria-pressed="' + (scores[i] === v) + '" ' +
          'aria-label="' + v + ' - ' + esc(t('levels')[v - 1]) + '">' + FACES[v - 1] + '</button>';
      }
      var hint = q === 'reaction'
        ? '<p class="qhint">' + esc(isParent ? t('reactHintParent') : t('reactHintTeen')) + '</p>' : '';
      return '<div class="card q">' +
        '<h3 id="q' + i + '">' + (i + 1) + '. ' + esc(t('q')[q]) + '</h3>' + hint +
        '<div class="scale" role="group" aria-labelledby="q' + i + '">' + btns + '</div>' +
        '<div class="scale-ends"><span>' + esc(t('endLow')) + '</span><span>' + esc(t('endHigh')) + '</span></div>' +
        '<div class="picked" data-picked="' + i + '" aria-live="polite">' + (scores[i] ? esc(t('levels')[scores[i] - 1]) : '') + '</div>' +
      '</div>';
    }).join('');
    return dots(step) +
      '<h2 tabindex="-1" class="who-' + who + '">' + esc(isParent ? t('rateParent') : t('rateTeen')) + '</h2>' +
      recap() + cards +
      '<button class="btn" data-act="done-' + who + '" data-gate>' + esc(isParent ? t('doneParent') : t('doneTeen')) + '</button>' +
      '<p class="hint" data-gate-hint>' + esc(t('rateGate')) + '</p>';
  }

  screens.rateParent = function () { return rateScreen('parent', 2); };
  screens.rateTeen = function () { return rateScreen('teen', 3); };

  function barRow(cls, label, score) {
    return '<div class="bar-row"><span class="who">' + esc(label) + '</span>' +
      '<span class="bar ' + cls + '"><i style="width:' + (score * 20) + '%"></i></span>' +
      '<span class="num">' + FACES[score - 1] + ' ' + score + '</span></div>';
  }

  screens.reveal = function () {
    var d = ui.draft;
    var a = analyse(d.parent, d.teen);
    var lvl = overallLevel(a.overall);
    var face = ['😈', '😕', '🙂', '😇'][lvl];
    var pin = ((a.overall - 1) / 4) * 100;

    var rows = QUESTIONS.map(function (q, i) {
      var badge = '';
      if (a.gaps[i] >= BIG_GAP) badge = '<span class="badge gap">' + esc(t('badgeGap')) + '</span>';
      else if (!a.allHigh && i === a.low) badge = '<span class="badge low">' + esc(t('badgeLow')) + '</span>';
      else if (a.gaps[i] === 0) badge = '<span class="badge same">' + esc(t('badgeSame')) + '</span>';
      return '<div class="cmp"><div class="cmp-head"><span>' + esc(t('qShort')[q]) + '</span>' + badge + '</div>' +
        barRow('p', t('parent'), d.parent[i]) + barRow('t', t('teen'), d.teen[i]) + '</div>';
    }).join('');

    var tipKey = a.allHigh ? 'high' : QUESTIONS[a.low];
    var hasGap = a.maxGap >= BIG_GAP;
    var talkKey = hasGap ? QUESTIONS[a.gap] : tipKey;
    var tips = t('tips');

    var lowLine = a.allHigh
      ? '<p><strong>' + esc(t('allHigh')) + '</strong></p>'
      : '<p><strong>' + esc(fill(t('lowIs'), { q: t('qShort')[QUESTIONS[a.low]] })) + '</strong></p>';

    var gapLine;
    if (hasGap) {
      var higher = d.parent[a.gap] > d.teen[a.gap] ? t('parentHigher') : t('teenHigher');
      gapLine = '<p><strong>' + esc(fill(t('gapIs'), { q: t('qShort')[QUESTIONS[a.gap]] })) + '</strong><br>' + esc(higher) + '</p>';
    } else {
      gapLine = '<p class="muted">' + esc(t('noGap')) + '</p>';
    }

    return dots(4) +
      '<h2 tabindex="-1">' + esc(t('revealTitle')) + '</h2>' +
      recap() +
      '<div class="card meter">' +
        '<div class="face" aria-hidden="true">' + face + '</div>' +
        '<div class="label">' + esc(t('overall')[lvl]) + '</div>' +
        '<div class="muted">' + esc(fill(t('outOf5'), { n: one(a.overall) })) + '</div>' +
        '<div class="track" aria-hidden="true"><span class="pin" style="left:' + pin.toFixed(1) + '%"></span></div>' +
        '<div class="scale-ends"><span>' + esc(t('endLow')) + '</span><span>' + esc(t('endHigh')) + '</span></div>' +
        '<p class="muted small" style="margin:10px 0 0">' + esc(t('overallSub')) + '</p>' +
      '</div>' +
      '<div class="card"><h3>' + esc(t('sideBySide')) + '</h3>' +
        '<div class="legend"><span class="lp">' + esc(t('parent')) + ' ' + one(a.pAvg) + '</span><span class="lt">' + esc(t('teen')) + ' ' + one(a.tAvg) + '</span></div>' +
        rows + '</div>' +
      '<div class="card"><h3>' + esc(t('whatNext')) + '</h3>' + lowLine +
        '<div class="tip p"><b>' + esc(t('tipParent')) + '</b>' + esc(tips[tipKey].p) + '</div>' +
        '<div class="tip t"><b>' + esc(t('tipTeen')) + '</b>' + esc(tips[tipKey].t) + '</div>' +
        '<div style="margin-top:14px">' + gapLine + '</div>' +
        '<div class="tip talk"><b>💬 ' + esc(t('talk')) + '</b>' + esc(tips[talkKey].talk) + '</div>' +
      '</div>' +
      '<button class="btn" data-act="to-agree">' + esc(t('toAgree')) + '</button>';
  };

  screens.agree = function () {
    var d = ui.draft;
    var a = analyse(d.parent, d.teen);
    // Put the most useful idea first: the biggest gap if there is one, otherwise the lowest score.
    var first = a.maxGap >= BIG_GAP ? a.gap : a.low;
    var order = [first];
    for (var i = 0; i < QUESTIONS.length; i++) if (i !== first) order.push(i);
    var starters = order.map(function (i) {
      return '<button type="button" class="starter" data-act="starter" data-q="' + i + '">💡 ' + esc(t('starters')[QUESTIONS[i]]) + '</button>';
    }).join('');

    return dots(5) +
      '<h2 tabindex="-1"><label for="agreement">' + esc(t('agreeTitle')) + '</label></h2>' +
      '<p class="muted">' + esc(t('agreeHint')) + '</p>' +
      '<div class="card">' +
        '<textarea id="agreement" data-bind="agreement" maxlength="160" placeholder="' + esc(t('agreePh')) + '">' + esc(d.agreement) + '</textarea>' +
        '<p class="muted small" style="margin:12px 0 8px">' + esc(t('ideas')) + '</p>' +
        '<div class="starters">' + starters + '</div>' +
      '</div>' +
      '<div class="card"><h3>' + esc(t('bothAgree')) + '</h3>' +
        '<div class="agree-row">' +
          '<button type="button" class="agree p" data-act="ok" data-who="okParent" aria-pressed="' + d.okParent + '">🤝 ' + esc(t('okParent')) + '</button>' +
          '<button type="button" class="agree t" data-act="ok" data-who="okTeen" aria-pressed="' + d.okTeen + '">🤝 ' + esc(t('okTeen')) + '</button>' +
        '</div></div>' +
      '<button class="btn" data-act="save" data-gate>' + esc(t('save')) + '</button>' +
      '<p class="hint" data-gate-hint>' + esc(t('agreeGate')) + '</p>' +
      '<button class="btn ghost" data-act="back-reveal">' + esc(t('back')) + '</button>';
  };

  screens.done = function () {
    var s = data.sessions[data.sessions.length - 1];
    return '<section class="done">' +
        '<div class="party" aria-hidden="true">🎉</div>' +
        '<h2 tabindex="-1">' + esc(t('doneTitle')) + '</h2>' +
        '<p class="muted">' + esc(t('doneSub')) + '</p>' +
        '<div class="quote"><small>' + esc(t('nextTime')) + '</small>' + esc(s ? s.agreement : '') + '</div>' +
      '</section>' +
      '<div class="stack">' +
        '<button class="btn" data-act="history">' + esc(t('history')) + '</button>' +
        '<button class="btn secondary" data-act="home">' + esc(t('home')) + '</button>' +
      '</div>';
  };

  screens.history = function () {
    var list = data.sessions.slice().sort(function (a, b) { return b.ts - a.ts; });
    var head = '<h2 tabindex="-1">' + esc(t('histTitle')) + '</h2>';

    if (!list.length) {
      return head +
        '<div class="card center"><div style="font-size:3rem" aria-hidden="true">🌱</div><p>' + esc(t('empty')) + '</p></div>' +
        '<button class="btn" data-act="start">' + esc(t('start')) + '</button>' +
        '<button class="btn ghost" data-act="home">' + esc(t('home')) + '</button>';
    }

    var keptCount = list.filter(function (s) { return s.kept; }).length;
    var stats = fill(list.length === 1 ? t('stats1') : t('stats'), { n: list.length, k: keptCount });

    // Growth chart: last 8 talks, oldest to newest.
    var recent = list.slice(0, 8).reverse();
    var growth;
    if (recent.length < 2) {
      growth = '<p class="muted" style="margin:0">' + esc(t('growthOne')) + '</p>';
    } else {
      var cols = '', xs = '';
      recent.forEach(function (s, i) {
        var p = mean(s.parent), tn = mean(s.teen);
        cols += '<div class="col" title="' + esc(fmtDate(s.ts)) + '">' +
          '<i class="p" style="height:' + (p * 20) + '%"></i><i class="t" style="height:' + (tn * 20) + '%"></i></div>';
        xs += '<span>' + (i + 1) + '</span>';
      });
      var firstAvg = mean(recent[0].parent.concat(recent[0].teen));
      var lastAvg = mean(recent[recent.length - 1].parent.concat(recent[recent.length - 1].teen));
      growth = '<p class="muted small">' + esc(t('growthSub')) + '</p>' +
        '<div class="legend"><span class="lp">' + esc(t('parent')) + '</span><span class="lt">' + esc(t('teen')) + '</span></div>' +
        '<div class="chart" role="img" aria-label="' + esc(t('growthSub')) + '">' + cols + '</div>' +
        '<div class="chart-x" aria-hidden="true">' + xs + '</div>' +
        '<p style="margin:10px 0 0"><strong>' + esc(lastAvg > firstAvg ? '📈 ' + t('trendUp') : '💪 ' + t('trendKeep')) + '</strong></p>';
    }

    var items = list.map(function (s) {
      var mini = '<span></span><b class="hp">' + esc(t('parent')) + '</b><b class="ht">' + esc(t('teen')) + '</b>';
      QUESTIONS.forEach(function (q, i) {
        mini += '<span>' + esc(t('qShort')[q]) + '</span><b>' + s.parent[i] + '</b><b>' + s.teen[i] + '</b>';
      });
      return '<div class="card item">' +
        '<div class="item-head"><h3>' + esc(SIT_ICON[s.sit] || '✏️') + ' ' + esc(sitName(s)) + '</h3><span class="date">' + esc(fmtDate(s.ts)) + '</span></div>' +
        '<p class="decision">' + esc(s.decision) + '</p>' +
        '<div class="pills"><span class="pill p">' + esc(t('parent')) + ' ' + one(mean(s.parent)) + '</span>' +
          '<span class="pill t">' + esc(t('teen')) + ' ' + one(mean(s.teen)) + '</span></div>' +
        '<div class="promise"><small>' + esc(t('nextTime')) + '</small>' + esc(s.agreement) + '</div>' +
        '<details><summary>' + esc(t('scores')) + '</summary><div class="mini">' + mini + '</div></details>' +
        '<div class="item-actions">' +
          '<button class="kept" data-act="kept" data-id="' + esc(s.id) + '" aria-pressed="' + !!s.kept + '">' + esc(s.kept ? t('kept') : t('notKept')) + '</button>' +
          '<button class="del" data-act="del" data-id="' + esc(s.id) + '">' + esc(t('del')) + '</button>' +
        '</div></div>';
    }).join('');

    return head +
      '<p class="muted">' + esc(stats) + '</p>' +
      '<div class="card"><h3>' + esc(t('growth')) + '</h3>' + growth + '</div>' +
      items +
      '<div class="stack">' +
        '<button class="btn" data-act="start">' + esc(t('start')) + '</button>' +
        '<button class="btn secondary" data-act="home">' + esc(t('home')) + '</button>' +
        '<button class="btn danger" data-act="clear">' + esc(t('clearAll')) + '</button>' +
      '</div>';
  };

  // ------------------------------------------------------------------
  // Drawing and "can I continue?" checks
  // ------------------------------------------------------------------
  function gateOpen() {
    var d = ui.draft;
    if (!d) return true;
    if (ui.screen === 'situation') {
      if (!d.sit) return false;
      if (d.sit === 'other' && !d.custom.trim()) return false;
      return !!d.decision.trim();
    }
    if (ui.screen === 'rateParent') return d.parent.indexOf(0) === -1;
    if (ui.screen === 'rateTeen') return d.teen.indexOf(0) === -1;
    if (ui.screen === 'agree') return d.agreement.trim().length >= 3 && d.okParent && d.okTeen;
    return true;
  }

  function updateGate() {
    var btn = app.querySelector('[data-gate]');
    if (!btn) return;
    var open = gateOpen();
    btn.disabled = !open;
    var hint = app.querySelector('[data-gate-hint]');
    if (hint) hint.style.visibility = open ? 'hidden' : 'visible';
  }

  function render(keepScroll) {
    document.documentElement.lang = data.lang;
    document.title = t('appName');
    app.innerHTML = header() + '<main>' + screens[ui.screen]() + '</main>';
    updateGate();
    if (!keepScroll) {
      window.scrollTo(0, 0);
      var h = app.querySelector('main [tabindex="-1"]');
      if (h) { try { h.focus({ preventScroll: true }); } catch (e) { /* older browsers */ } }
    }
  }

  function go(screen) {
    ui.screen = screen;
    render();
  }

  function inSession() {
    return ['situation', 'passParent', 'rateParent', 'passTeen', 'rateTeen', 'reveal', 'agree'].indexOf(ui.screen) !== -1;
  }

  function hasProgress() {
    var d = ui.draft;
    return !!d && inSession() && (d.sit || d.decision.trim());
  }

  // ------------------------------------------------------------------
  // Taps and typing
  // ------------------------------------------------------------------
  var actions = {
    home: function () {
      if (hasProgress() && !window.confirm(t('quitConfirm'))) return;
      ui.draft = null;
      go('home');
    },
    start: function () {
      ui.draft = newDraft();
      go('situation');
    },
    history: function () {
      ui.draft = null;
      go('history');
    },
    lang: function () {
      data.lang = data.lang === 'en' ? 'th' : 'en';
      save();
      render(true);
    },
    sound: function () {
      data.sound = !data.sound;
      save();
      render(true);
      sfx('pick');
    },
    sit: function (el) {
      ui.draft.sit = el.getAttribute('data-v');
      sfx('tap');
      render(true);
      if (ui.draft.sit === 'other') {
        var c = document.getElementById('custom');
        if (c) c.focus();
      }
    },
    'sit-next': function () {
      if (!gateOpen()) return;
      ui.draft.custom = ui.draft.custom.trim();
      ui.draft.decision = ui.draft.decision.trim();
      go('passParent');
    },
    'ready-parent': function () { go('rateParent'); },
    'ready-teen': function () { go('rateTeen'); },
    rate: function (el) {
      var who = ui.screen === 'rateParent' ? 'parent' : 'teen';
      var q = +el.getAttribute('data-q');
      var v = +el.getAttribute('data-v');
      ui.draft[who][q] = v;
      var group = el.parentNode.querySelectorAll('button');
      for (var i = 0; i < group.length; i++) {
        group[i].setAttribute('aria-pressed', String(group[i] === el));
      }
      var picked = app.querySelector('[data-picked="' + q + '"]');
      if (picked) picked.textContent = t('levels')[v - 1];
      updateGate();
      sfx('pick');
    },
    'done-parent': function () {
      if (!gateOpen()) return;
      go('passTeen');
    },
    'done-teen': function () {
      if (!gateOpen()) return;
      go('reveal');
      sfx('reveal');
    },
    'to-agree': function () { go('agree'); },
    'back-reveal': function () { go('reveal'); },
    starter: function (el) {
      var q = QUESTIONS[+el.getAttribute('data-q')];
      ui.draft.agreement = t('starters')[q];
      var box = document.getElementById('agreement');
      if (box) box.value = ui.draft.agreement;
      updateGate();
      sfx('tap');
    },
    ok: function (el) {
      var who = el.getAttribute('data-who');
      ui.draft[who] = !ui.draft[who];
      el.setAttribute('aria-pressed', String(ui.draft[who]));
      updateGate();
      sfx('pick');
    },
    save: function () {
      if (!gateOpen()) return;
      var d = ui.draft;
      data.sessions.push({
        id: 's' + Date.now() + Math.floor(Math.random() * 1000),
        ts: Date.now(),
        sit: d.sit,
        custom: d.custom,
        decision: d.decision,
        parent: d.parent.slice(),
        teen: d.teen.slice(),
        agreement: d.agreement.trim(),
        kept: false
      });
      save();
      ui.draft = null;
      go('done');
      sfx('win');
    },
    kept: function (el) {
      var id = el.getAttribute('data-id');
      data.sessions.forEach(function (s) {
        if (s.id === id) s.kept = !s.kept;
      });
      save();
      render(true);
      sfx('pick');
    },
    del: function (el) {
      if (!window.confirm(t('delConfirm'))) return;
      var id = el.getAttribute('data-id');
      data.sessions = data.sessions.filter(function (s) { return s.id !== id; });
      save();
      render(true);
    },
    clear: function () {
      if (!window.confirm(t('clearConfirm'))) return;
      data.sessions = [];
      save();
      render();
    }
  };

  app.addEventListener('click', function (e) {
    var el = e.target;
    while (el && el !== app && !(el.getAttribute && el.getAttribute('data-act'))) el = el.parentNode;
    if (!el || el === app || el.disabled) return;
    var fn = actions[el.getAttribute('data-act')];
    if (fn) fn(el);
  });

  app.addEventListener('input', function (e) {
    var key = e.target && e.target.getAttribute && e.target.getAttribute('data-bind');
    if (!key || !ui.draft) return;
    ui.draft[key] = e.target.value;
    updateGate();
  });

  // Enter in a one-line box moves on instead of doing nothing.
  app.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !e.target || e.target.tagName !== 'INPUT') return;
    e.preventDefault();
    if (ui.screen === 'situation' && gateOpen()) actions['sit-next']();
  });

  // Warn before closing the tab in the middle of a talk.
  window.addEventListener('beforeunload', function (e) {
    if (hasProgress()) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  load();
  render();
})();
