(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PartapReview = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CLINIC_NAME = 'Partap Physio Care';
  var GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJ2erNOgDtDTkRNxhAPcpBW-Q';

  var TREATMENTS = [
    { id: 'back', label: 'Back / Neck Pain' },
    { id: 'knee', label: 'Knee / Joint Pain' },
    { id: 'sports', label: 'Sports Injury' },
    { id: 'rehab', label: 'Paralysis / Rehab' },
    { id: 'general', label: 'General Physio' },
    { id: 'other', label: 'Other' }
  ];

  var LANGUAGES = [
    { id: 'hinglish', label: 'Hinglish' },
    { id: 'hindi', label: 'हिन्दी' },
    { id: 'english', label: 'English' }
  ];

  var DATA = {
    hinglish: {
      visits: {
        back: [
          'back pain ke liye partap physio care aaya tha',
          'kamar aur gardan ke dard se bahut pareshan tha yaha dikhaya',
          'neck pain ke liye yaha physiotherapy karwai',
          'kamar dard ke liye partap physio care visit kiya tha'
        ],
        knee: [
          'ghutno ke dard ke liye partap physio care aaya tha',
          'knee pain se chalna mushkil ho rha tha yaha treatment liya',
          'joint pain ke liye yaha physiotherapy karwai',
          'ghutne ke dard ke liye partap physio care gya tha'
        ],
        sports: [
          'sports injury ke liye partap physio care aaya tha',
          'khelte time chot lag gyi thi uski physio yaha karwai',
          'muscle strain ke liye yaha sessions liye',
          'injury recovery ke liye partap physio care visit kiya'
        ],
        rehab: [
          'rehab physiotherapy ke liye partap physio care aaya tha',
          'paralysis recovery ke liye yaha regular sessions chal rhe h',
          'surgery ke baad physio ke liye yaha dikhaya tha',
          'movement recovery ke liye partap physio care aaya tha'
        ],
        general: [
          'physiotherapy ke liye partap physio care aaya tha',
          'dard ke ilaj ke liye partap physio care visit kiya',
          'yaha physiotherapy sessions ke liye aaya tha',
          'partap physio care me apna treatment karwaya'
        ],
        otherFallback: 'physiotherapy',
        otherTemplates: [
          '{reason} ke liye partap physio care aaya tha',
          '{reason} ki dikkat ke liye yaha dikhaya tha',
          '{reason} ke treatment ke liye partap physio care gya tha',
          'partap physio care me {reason} ke liye sessions liye'
        ]
      },
      results: [
        '4-5 din me kafi aram mil gya',
        'kuch hi sessions me bahut farak pad gya',
        'ab dard me bahut rahat h',
        'pehle se bahut better feel ho rha h',
        'treatment se kafi aram mila h',
        'kafi time se dikkat thi ab bahut sahi h'
      ],
      behaviours: [
        'dr saab ka nature bahut badiya h',
        'doctor ache se samjhate h aur pura time dete h',
        'staff b helpful h aur clinic b saaf rehta h',
        'yaha har patient pe pura dhyan dete h',
        'doctor ka behaviour bahut acha lga',
        'location easy h aur clinic ka mahol b acha h'
      ],
      endings: [
        'best physio clinic',
        'thank you dr saab',
        'sector 7 gohana me best physio clinic h',
        'gohana me sabse badiya physio clinic h',
        'area me sabse badiya clinic h',
        'ek bar jarur dikhaye',
        'bahut acha experience rha'
      ]
    },
    hindi: {
      visits: {
        back: [
          'कमर दर्द के लिए प्रताप फिजियो केयर आया था',
          'गर्दन और कमर के दर्द के लिए यहां इलाज करवाया',
          'कमर की तकलीफ के लिए प्रताप फिजियो केयर गया था',
          'पीठ दर्द के लिए यहां फिजियोथेरेपी करवाई'
        ],
        knee: [
          'घुटनों के दर्द के लिए प्रताप फिजियो केयर आया था',
          'जोड़ों के दर्द के लिए यहां फिजियोथेरेपी करवाई',
          'घुटने में काफी दर्द था यहां इलाज करवाया',
          'घुटने के दर्द के लिए प्रताप फिजियो केयर गया था'
        ],
        sports: [
          'चोट लगने के बाद प्रताप फिजियो केयर आया था',
          'स्पोर्ट्स इंजरी के लिए यहां फिजियोथेरेपी ली',
          'मांसपेशियों में खिंचाव के लिए यहां दिखाया था',
          'चोट की रिकवरी के लिए प्रताप फिजियो केयर आया था'
        ],
        rehab: [
          'रिकवरी फिजियोथेरेपी के लिए प्रताप फिजियो केयर आया था',
          'पैरालिसिस के इलाज के लिए यहां नियमित सेशन लिए',
          'सर्जरी के बाद फिजियोथेरेपी के लिए यहां दिखाया था',
          'शरीर की मूवमेंट सुधारने के लिए यहां आया था'
        ],
        general: [
          'फिजियोथेरेपी के लिए प्रताप फिजियो केयर आया था',
          'दर्द के इलाज के लिए प्रताप फिजियो केयर गया था',
          'प्रताप फिजियो केयर में अपना इलाज करवाया',
          'यहां फिजियोथेरेपी सेशन के लिए आया था'
        ],
        otherFallback: 'फिजियोथेरेपी',
        otherTemplates: [
          '{reason} के लिए प्रताप फिजियो केयर आया था',
          '{reason} की परेशानी के लिए यहां इलाज करवाया',
          '{reason} के लिए प्रताप फिजियो केयर गया था',
          'प्रताप फिजियो केयर में {reason} का इलाज करवाया'
        ]
      },
      results: [
        'कुछ ही दिन में काफी आराम मिल गया',
        'इलाज से दर्द में बहुत राहत मिली है',
        'पहले से काफी बेहतर महसूस हो रहा है',
        'कुछ सेशन में ही बहुत अच्छा फर्क पड़ा',
        'काफी समय से परेशानी थी अब बहुत आराम है'
      ],
      behaviours: [
        'डॉक्टर साहब का व्यवहार बहुत बढ़िया है',
        'यहां पूरा समय देकर अच्छे से इलाज करते हैं',
        'क्लिनिक बहुत साफ है और स्टाफ भी अच्छा है',
        'डॉक्टर साहब आराम से सब समझाते हैं',
        'हर मरीज पर पूरा ध्यान दिया जाता है'
      ],
      endings: [
        'बहुत अच्छा अनुभव रहा',
        'गोहाना में सबसे अच्छा क्लिनिक है',
        'आसपास सबसे अच्छा क्लिनिक है',
        'धन्यवाद डॉक्टर साहब',
        'एक बार जरूर दिखाएं'
      ]
    },
    english: {
      visits: {
        back: [
          'Visited Partap Physio Care for back pain',
          'Came here for neck and back pain treatment',
          'Got physiotherapy at Partap Physio Care for my back issue',
          'Took sessions here for continuous neck pain'
        ],
        knee: [
          'Visited Partap Physio Care for knee pain',
          'Came here for joint pain physiotherapy',
          'Took knee pain treatment at Partap Physio Care',
          'Got treated here for severe knee stiffness'
        ],
        sports: [
          'Visited Partap Physio Care for a sports injury',
          'Came here for muscle recovery after an injury',
          'Took rehab sessions at Partap Physio Care for my injury',
          'Got physiotherapy here for shoulder and muscle strain'
        ],
        rehab: [
          'Visited Partap Physio Care for rehab physiotherapy',
          'Came here for post surgery physiotherapy sessions',
          'Took regular recovery sessions at Partap Physio Care',
          'Got paralysis rehab support at Partap Physio Care'
        ],
        general: [
          'Visited Partap Physio Care for physiotherapy',
          'Came to Partap Physio Care for pain relief treatment',
          'Had my physiotherapy sessions at Partap Physio Care',
          'Took treatment here at Partap Physio Care'
        ],
        otherFallback: 'physiotherapy',
        otherTemplates: [
          'Visited Partap Physio Care for {reason}',
          'Came here for {reason} treatment',
          'Got physiotherapy at Partap Physio Care for {reason}',
          'Took sessions at Partap Physio Care for {reason}'
        ]
      },
      results: [
        'got great relief in just a few sessions',
        'feeling much better after the treatment',
        'pain reduced a lot within a few days',
        'recovery has been really smooth',
        'noticed good improvement right from the first week'
      ],
      behaviours: [
        'doctor is very polite and listens properly',
        'staff is supportive and the clinic is very clean',
        'proper attention is given in every session',
        'easy to reach location and very calm environment',
        'doctor explains everything clearly without rushing'
      ],
      endings: [
        'best physiotherapy clinic in gohana',
        'best physiotherapy clinic nearby',
        'really happy with the care',
        'thank you Partap Physio Care',
        'must visit if you need physio'
      ]
    }
  };

  function sanitizeReason(raw) {
    if (typeof raw !== 'string') return '';
    return raw.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60);
  }

  function normalizeReview(text) {
    return String(text || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  function toExcludeSet(input) {
    var set = {};
    if (!input) return set;
    if (Array.isArray(input)) {
      for (var i = 0; i < input.length; i++) {
        var norm = normalizeReview(input[i]);
        if (norm) set[norm] = 1;
      }
      return set;
    }
    for (var k in input) {
      if (Object.prototype.hasOwnProperty.call(input, k) && input[k]) {
        var normKey = normalizeReview(k);
        if (normKey) set[normKey] = 1;
      }
    }
    return set;
  }

  function pickDifferent(list, recentSet) {
    var fresh = [];
    for (var i = 0; i < list.length; i++) {
      if (!recentSet || !recentSet[list[i]]) fresh.push(list[i]);
    }
    var pool = fresh.length ? fresh : list;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function buildVisitLine(langPack, treatmentId, customReason, recentSet) {
    if (treatmentId === 'other') {
      var clean = sanitizeReason(customReason) || langPack.visits.otherFallback;
      var tpl = pickDifferent(langPack.visits.otherTemplates, recentSet);
      return tpl.replace('{reason}', clean);
    }
    var list = langPack.visits[treatmentId] || langPack.visits.general;
    return pickDifferent(list, recentSet);
  }

  function buildReview(options) {
    var opts = options || {};
    var lang = DATA[opts.language] ? opts.language : 'hinglish';
    var treatmentId = opts.treatmentId || 'general';
    var recent = opts.recent || {};
    var excludeSet = toExcludeSet(opts.excludeReviews);
    var pack = DATA[lang];

    var chosen = null;
    for (var attempt = 0; attempt < 30; attempt++) {
      var visit = buildVisitLine(pack, treatmentId, opts.customReason, recent);
      var result = pickDifferent(pack.results, recent);
      var behaviour = pickDifferent(pack.behaviours, recent);
      var includeEnding = Math.random() < 0.55;
      var ending = includeEnding ? pickDifferent(pack.endings, recent) : '';

      var roll = Math.random();
      var parts;
      if (roll < 0.45) {
        parts = [visit, result, behaviour];
      } else if (roll < 0.8) {
        parts = [visit, behaviour, result];
      } else {
        parts = [visit, result];
      }
      if (ending) parts.push(ending);

      var separator = Math.random() < 0.35 ? ', ' : ' ';
      var text = parts.join(separator).replace(/\s+/g, ' ').trim();
      chosen = {
        text: text,
        language: lang,
        treatmentId: treatmentId,
        usedParts: [visit, result, behaviour, ending].filter(Boolean)
      };

      if (!excludeSet[normalizeReview(text)]) {
        return chosen;
      }
    }
    return chosen;
  }

  return {
    CLINIC_NAME: CLINIC_NAME,
    GOOGLE_REVIEW_URL: GOOGLE_REVIEW_URL,
    TREATMENTS: TREATMENTS,
    LANGUAGES: LANGUAGES,
    sanitizeReason: sanitizeReason,
    normalizeReview: normalizeReview,
    buildReview: buildReview
  };
}));
