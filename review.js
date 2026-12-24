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

  var AGE_GROUPS = [
    { id: 'child', label: 'Child' },
    { id: 'adult', label: 'Adult' },
    { id: 'old', label: 'Old / Senior' }
  ];

  var TREATMENTS = [
    { id: 'back', label: 'Back / Neck Pain' },
    { id: 'knee', label: 'Knee / Joint Pain' },
    { id: 'sports', label: 'Sports Injury' },
    { id: 'rehab', label: 'Paralysis / Rehab' },
    { id: 'general', label: 'General Physio' },
    { id: 'other', label: 'Other' }
  ];

  var DATA = {
    hinglish: {
      visits: {
        child: {
          back: [
            'mere bete ko posture aur scoliosis ki dikkat thi yaha dikhaya',
            'meri choti bachi ke neck aur back me stiffness thi yaha treatment liya',
            'bachhe ko girne ke baad kamar me dard ho rha tha partap physio care aaye the',
            'mere bete ke back me muscle spasm ho gya tha yaha physio karwai',
            'bachhe ke khelte time kamar me chot lag gyi thi ab bilkul theek h'
          ],
          knee: [
            'meri choti bachi ko flat foot ki problem thi yaha dikhaya',
            'mere bete ka club foot ka treatment yaha chal rha h',
            'bachhe ke pair me ankle moch aa gyi thi partap physio care gye the',
            'khelte time pair fisal gya tha bachhe ke ghutne aur ankle me dard tha',
            'bachhe ke toe aur foot alignment ke liye yaha sessions liye',
            'meri choti bachi ke gode me dard tha pair mud gya tha yaha dikhaya'
          ],
          sports: [
            'mera beta cricket aur badminton khelta h ball lag gyi thi yaha dikhaya',
            'khelte hue bachhe ki hamstring aur muscle khich gyi thi yaha physio karwai',
            'school sports me kabaddi khelte time chot lag gyi thi yaha treatment liya',
            'mere bete ko speed training aur ankle injury ke liye partap physio care laye the',
            'kisi ne dhakka de diya tha bachhe ke hath aur shoulder me chot lag gyi'
          ],
          rehab: [
            'mere CP child ki physiotherapy yaha regular chal rhi h',
            'meri choti bachi ko chalne aur balance me dikkat thi yaha bahut sudhar hua',
            'bachhe ka hath tootne ke baad post fracture rehab yaha karwaya',
            'bachhe ko scooty ya cycle se girne ke baad rehab ke liye yaha laye the',
            'mere bete ki maspesi weak thi aur balance ki problem thi yaha kafi farak pda'
          ],
          general: [
            'meri choti bachi ki physiotherapy ke liye partap physio care aaye the',
            'bachhe me weakness aur stiffness ki dikkat thi yaha dikhaya',
            'mere bete ko khelte time chot lag gyi thi yaha treatment karwaya',
            'bachhe ke growth aur movement improvement ke liye yaha sessions liye'
          ],
          otherFallback: 'bachhe ki physiotherapy',
          otherTemplates: [
            'meri choti bachi ke {reason} ke liye partap physio care aaye the',
            'mere bete ko {reason} ki dikkat thi yaha dikhaya',
            'bachhe ke {reason} ke treatment ke liye yaha aaye the',
            '{reason} ke liye partap physio care me bachhe ki physio karwai'
          ]
        },
        adult: {
          back: [
            'vajan uthate vaqt achanak kamar me dard uth gya tha yaha dikhaya',
            'PIVD aur disc ki problem se bahut pareshan tha partap physio care aaya',
            'SIJ dysfunction aur piriformis tight hone se kamar me dard rehta tha',
            'cervical ka dard aur hath me sunapan jhanjhanahat rehti thi yaha treatment liya',
            'tail bone me problem aur scoliosis ki wajah se baithna mushkil tha',
            'subah achanak utha toh kamar me tez dard aur muscle spasm ho gya tha',
            'pair fisal gya tha kamar aur neck me kafi dard tha yaha physio karwai',
            'vajan uthate time kamar me jhatka aa gya tha yaha dikha ke ab ok h'
          ],
          knee: [
            'ghutne ke andar dard tha aur ACL rehab ke liye partap physio care aaya',
            'gode me bahut dard rehta tha yaha ke treatment se kafi aaram mila',
            'PCL tut gya tha aur meniscus fat gya tha uska rehab yaha karwaya',
            'tennis elbow aur golfer elbow ki wajah se hath me bahut dard tha',
            'ankle me moch aa gyi thi aur cartilage ghis gya tha yaha sessions liye',
            'shoulder joint me problem aur wrist me dard ke liye yaha dikhaya',
            'accident ho gya tha shoulder nikal gya tha ab yaha physio chal rhi h',
            'toe aur ghutne me stiffness rehti thi yaha proper treatment mila'
          ],
          sports: [
            'bhagte hue hamstring khich gyi thi partap physio care me treatment liya',
            'kabaddi aur boxing practice me ligament tear ho gya tha yaha rehab liya',
            'cricket khelte time ball lag gyi thi aur tendon tear ho gya tha',
            'gym me workout karte hue muscle khich gyi aur spasm aa gya',
            'badminton aur high jump training me ankle moch aa gyi thi',
            'kisi ne dhakka de diya ya chot lag gyi thi shoulder aur hath me dard tha',
            'athlete speed training aur injury recovery ke liye yaha sessions liye'
          ],
          rehab: [
            'bells palsy aur face paralysis ke liye partap physio care aaya tha',
            'bike se gir gya tha fracture tha ab post op fracture rehab yaha chal rha h',
            'scooty se girne ke baad shoulder aur kamar me rehab ke liye yaha aaya',
            'post op rehab aur ligament recovery ke liye yaha regular sessions liye',
            'nerve problem ki wajah se pair me sunapan aur jhanjhanahat thi',
            'chalne me dikkat aur balance ki problem ke liye yaha dikhaya tha'
          ],
          general: [
            'body me stiffness aur maspesi weak hone ki wajah se yaha dikhaya',
            'kisi ne maar diya ya dhakka lagne se chot lag gyi thi yaha ilaj karwaya',
            'wrist aur joint dard ke liye partap physio care me sessions liye',
            'weakness aur muscle pain se rahat ke liye yaha physiotherapy karwai',
            'kafi dino se haath pair me dard aur jakdan thi yaha sahi ilaj mil gya'
          ],
          otherFallback: 'physiotherapy',
          otherTemplates: [
            '{reason} ke liye partap physio care aaya tha',
            '{reason} ki dikkat ke liye yaha treatment liya',
            'mujhe {reason} ki problem thi yaha physio karwai',
            '{reason} se bahut pareshan tha partap physio care me dikhaya'
          ]
        },
        old: {
          back: [
            'mere papa ko kamar dard aur PIVD disc ki problem thi yaha dikhaya',
            'mummy ji ko cervical aur nerve problem ki wajah se hath me sunapan tha',
            'buzurgon me kamar ki stiffness aur tail bone me dard rehta tha yaha ilaj karwaya',
            'papa ke pair me jhanjhanahat aur piriformis tight hone ki dikkat thi',
            'achanak kamar me dard uth gya tha aur chalne me dikkat ho rhi thi'
          ],
          knee: [
            'mummy ji ka TKR post op rehab partap physio care me karwaya',
            'papa ke THR post op rehab ke liye yaha regular sessions liye',
            'gode ke andar dard aur cartilage ghisne ki problem thi yaha bahut aaram mila',
            'pair fisal gya tha ghutne aur ankle me dard ho gya tha yaha dikhaya',
            'shoulder joint stiffness aur wrist dard ke liye mummy ko yaha laye the'
          ],
          sports: [
            'subah walk ke time pair fisal gya tha ankle me moch aa gyi thi',
            'bheed me dhakka lag gya tha ghutne aur kamar me chot lag gyi',
            'muscle spasm aur maspesi weak hone ki wajah se dard rehta tha',
            'halka chot lagne ke baad joint stiffness aa gyi thi yaha physio li'
          ],
          rehab: [
            'paralysis ke baad chalne aur balance ki problem ke liye yaha laye the',
            'papa ko bells palsy ho gya tha partap physio care se bahut sudhar hua',
            'haddi fracture ke baad post op fracture rehab yaha chal rha h',
            'pair aur hath me sunapan jhanjhanahat aur weakness rehti thi',
            'TKR ke baad chalne me dikkat thi ab bina sahare chal pa rhe h'
          ],
          general: [
            'mummy ji ki maspesi weak thi aur body me stiffness rehti thi',
            'papa ke regular physiotherapy sessions partap physio care me chal rhe h',
            'umr ke sath joint pain aur weakness ke liye yaha dikhaya',
            'buzurgon ke dard aur balance ki problem ke liye bahut badiya clinic h'
          ],
          otherFallback: 'physiotherapy',
          otherTemplates: [
            'mere papa ko {reason} ki dikkat thi partap physio care me dikhaya',
            'mummy ji ke {reason} ke liye yaha physiotherapy karwai',
            '{reason} ki problem ke liye ghar ke buzurgon ka ilaj yaha karwaya',
            'buzurgon me {reason} ke liye partap physio care me sessions liye'
          ]
        }
      },
      results: [
        '4-5 din me kafi aram mil gya',
        'kuch hi sessions me bahut farak pad gya',
        'ab dard me bahut rahat h',
        'pehle se bahut better feel ho rha h',
        'ab chalne firne me koi dikkat nhi hoti',
        'stiffness aur dard dono kafi kam ho gye',
        'treatment se umeed se jyada jaldi recovery hui',
        'pehli bar me hi kafi halka mehsoos hua',
        'ab bina kisi pareshani ke normal kaam ho jate h',
        'dard aur sunapan ab lagbhag khatam ho gya h',
        'kafi time se dikkat thi ab bahut sahi lag rha h',
        'regular exercise aur therapy se full recovery ho gyi',
        'kafi aaram mil gya ab koi dikkat nhi h',
        'bahut farak pda h ab bilkul sahi h'
      ],
      behaviours: [
        'dr saab ka nature bahut badiya h',
        'partap physio care me har patient pe pura dhyan dete h',
        'doctor ache se samjhate h aur bilkul jaldi nhi karte',
        'sector 7 gohana me clinic ki location b easy h aur safai b achi h',
        'staff bahut helpful aur polite h',
        'dr saab har session me khud monitor karte h',
        'exercise aur posture sahi tarike se sikhate h',
        'clinic ka mahol bahut calm aur supportive h',
        'faltu ki machine nhi lagate jo jaruri hota h wahi karate h',
        'fees b sahi h aur treatment b genuine h',
        'bachhe ho ya buzurg sabko bahut pyar aur patience se handle karte h',
        'dr saab ka behaviour dekh ke aadha dard waise hi kam ho jata h',
        'gohana me dr saab bahut ache se treat karte h',
        'dr saab bahut pyar aur dhyan se ilaj karte h'
      ],
      endings: [
        'best physio clinic in gohana',
        'thank you dr saab',
        'sector 7 gohana me sabse badiya clinic h',
        'ek bar jarur dikhaye',
        'bahut acha experience rha',
        'thank you partap physio care',
        'gohana me physiotherapy ke liye best clinic h',
        'dil se shukriya puri team ka',
        'definitely recommend karunga',
        'best care aur sahi guidance milti h',
        'gohana me bahut badiya physio clinic h',
        'sahi time pe yaha dikha diya kafi farak pda'
      ]
    },
    hindi: {
      visits: {
        child: {
          back: [
            'मेरी छोटी बच्ची को कमर और गर्दन में अकड़न थी प्रताप फिजियो केयर दिखाया',
            'मेरे बेटे को झुकने और बैठने में पोस्चर की दिक्कत थी यहां फिजियो करवाई',
            'बच्चे को गिरने के बाद कमर में दर्द और मसल स्पैज़म हो गया था'
          ],
          knee: [
            'मेरी छोटी बच्ची को फ्लैट फुट की समस्या थी यहां इलाज करवाया',
            'मेरे बेटे का क्लब फुट का इलाज प्रताप फिजियो केयर में चल रहा है',
            'खेलते समय पैर फिसल गया था बच्चे के एंकल में मोच आ गई थी',
            'बच्चे के घुटने और पैर के दर्द के लिए यहां सेशन लिए'
          ],
          sports: [
            'खेलते समय मेरे बेटे की हैमस्ट्रिंग खिंच गई थी यहां फिजियो करवाई',
            'क्रिकेट और कबड्डी खेलते समय बॉल लगने से चोट आ गई थी',
            'स्कूल स्पोर्ट्स में बच्चे को दौड़ने और स्पीड ट्रेनिंग के लिए यहां लाए थे',
            'धक्का लगने से बच्चे के कंधे और हाथ में दर्द हो गया था'
          ],
          rehab: [
            'मेरे सीपी चाइल्ड की फिजियोथेरेपी प्रताप फिजियो केयर में चल रही है',
            'मेरी छोटी बच्ची को चलने और बैलेंस में दिक्कत थी यहां बहुत सुधार हुआ',
            'बच्चे के फ्रैक्चर के बाद पोस्ट ऑप रिहैब यहां करवाया',
            'बच्चे की मांसपेशियां कमजोर थीं अब काफी ताकत आ गई है'
          ],
          general: [
            'मेरी छोटी बच्ची की फिजियोथेरेपी के लिए प्रताप फिजियो केयर आए थे',
            'बच्चे में कमजोरी और जकड़न के लिए यहां दिखाया था',
            'बच्चे के संपूर्ण मूवमेंट सुधार के लिए यहां अच्छा इलाज मिला'
          ],
          otherFallback: 'बच्चे की फिजियोथेरेपी',
          otherTemplates: [
            'मेरी छोटी बच्ची के {reason} के लिए प्रताप फिजियो केयर आए थे',
            'मेरे बेटे को {reason} की परेशानी थी यहां इलाज करवाया',
            'बच्चे के {reason} के लिए यहां फिजियोथेरेपी करवाई'
          ]
        },
        adult: {
          back: [
            'वजन उठाते वक्त अचानक कमर में तेज दर्द उठ गया था यहां दिखाया',
            'पीआईवीडी और डिस्क की समस्या से बहुत परेशान था प्रताप फिजियो केयर आया',
            'सर्वाइकल दर्द और हाथ में झनझनाहट व सुन्नपन रहता था यहां इलाज लिया',
            'टेल बोन की समस्या और कमर की नस दबने से बैठना मुश्किल था',
            'पैर फिसलने से कमर और गर्दन में बहुत दर्द हो गया था'
          ],
          knee: [
            'घुटने के अंदर दर्द था और एसीएल रिहैब के लिए प्रताप फिजियो केयर आया',
            'पीसीएल और मेनिस्कस की चोट के बाद यहां फिजियोथेरेपी करवाई',
            'टेनिस एल्बो और कलाई के दर्द की वजह से काम करना मुश्किल था',
            'एंकल में मोच और कार्टिलेज घिसने की समस्या के लिए यहां सेशन लिए',
            'एक्सीडेंट में कंधा उतर गया था अब यहां से बहुत आराम है'
          ],
          sports: [
            'भागते हुए हैमस्ट्रिंग और मांसपेशी खिंच गई थी यहां इलाज करवाया',
            'कबड्डी और बॉक्सिंग प्रैक्टिस में लिगामेंट टियर हो गया था यहां रिहैब लिया',
            'जिम में वर्कआउट के दौरान मसल स्पैज़म और कंधे में चोट आ गई थी',
            'क्रिकेट और बैडमिंटन खेलते समय बॉल लगने से दर्द हो गया था',
            'एथलीट स्पीड ट्रेनिंग और इंजरी रिकवरी के लिए प्रताप फिजियो केयर आया'
          ],
          rehab: [
            'बेल्स पाल्सी और चेहरे के लकवे के लिए प्रताप फिजियो केयर आया था',
            'बाइक से गिरने के बाद फ्रैक्चर हुआ था पोस्ट ऑप रिहैब यहीं करवाया',
            'स्कूटी से गिरने के बाद चलने और बैलेंस में दिक्कत थी अब ठीक है',
            'नस की समस्या के कारण हाथ पैर में सुन्नपन और झनझनाहट रहती थी'
          ],
          general: [
            'शरीर में जकड़न और मांसपेशियों की कमजोरी के लिए यहां दिखाया',
            'चोट लगने और धक्का मुक्की के कारण जोड़ों में दर्द था यहां राहत मिली',
            'कलाई और कंधे की समस्या के लिए प्रताप फिजियो केयर में सेशन लिए'
          ],
          otherFallback: 'फिजियोथेरेपी',
          otherTemplates: [
            '{reason} के लिए प्रताप फिजियो केयर आया था',
            '{reason} की परेशानी के लिए यहां इलाज करवाया',
            'प्रताप फिजियो केयर में {reason} का बढ़िया इलाज मिला'
          ]
        },
        old: {
          back: [
            'मेरे पिताजी को कमर दर्द और डिस्क की समस्या थी यहां दिखाया',
            'माताजी को सर्वाइकल और नस दबने से हाथ में सुन्नपन रहता था',
            'बुजुर्गों में कमर की अकड़न और चलने की दिक्कत के लिए यहां इलाज करवाया',
            'अचानक कमर में दर्द उठ गया था अब प्रताप फिजियो केयर से काफी आराम है'
          ],
          knee: [
            'माताजी का टीकेआर घुटने के ऑपरेशन के बाद का रिहैब यहां करवाया',
            'पिताजी के टीएचआर हिप रिप्लेसमेंट के बाद फिजियोथेरेपी यहीं चल रही है',
            'गोडे के अंदर दर्द और कार्टिलेज घिसने की समस्या में बहुत आराम मिला',
            'पैर फिसलने से माताजी के घुटने और एंकल में सूजन व दर्द आ गया था'
          ],
          sports: [
            'सुबह टहलते समय पैर फिसलने से एंकल में मोच आ गई थी यहां दिखाया',
            'हल्की चोट के बाद जोड़ में जकड़न आ गई थी फिजियो से काफी आराम मिला',
            'मांसपेशियों में खिंचाव और कमजोरी के लिए यहां सेशन लिए'
          ],
          rehab: [
            'पैरालिसिस के बाद चलने और बैलेंस सुधारने के लिए यहां लाए थे',
            'पिताजी को बेल्स पाल्सी की दिक्कत थी प्रताप फिजियो केयर में बहुत सुधार हुआ',
            'फ्रैक्चर के बाद पोस्ट ऑप रिहैब और ताकत बढ़ाने के लिए यहां दिखाया',
            'हाथ पैर में झनझनाहट और सुन्नपन अब काफी हद तक ठीक है'
          ],
          general: [
            'माताजी की मांसपेशियां कमजोर थीं और जोड़ों में जकड़न रहती थी',
            'घर के बुजुर्गों की फिजियोथेरेपी के लिए गोहाना में सबसे अच्छा क्लिनिक है',
            'उम्र के साथ कमजोरी और चलने में परेशानी के लिए यहां बहुत अच्छा इलाज मिला'
          ],
          otherFallback: 'फिजियोथेरेपी',
          otherTemplates: [
            'मेरे पिताजी को {reason} की समस्या थी प्रताप फिजियो केयर दिखाया',
            'माताजी के {reason} के लिए यहां फिजियोथेरेपी करवाई',
            'बुजुर्गों में {reason} के इलाज के लिए यहां बहुत बढ़िया देखभाल मिली'
          ]
        }
      },
      results: [
        'कुछ ही दिन में काफी आराम मिल गया',
        'इलाज से दर्द में बहुत राहत मिली है',
        'पहले से काफी बेहतर महसूस हो रहा है',
        'कुछ सेशन में ही बहुत अच्छा फर्क पड़ा',
        'अब चलने फिरने में कोई परेशानी नहीं है',
        'अकड़न और दर्द दोनों काफी कम हो गए हैं',
        'नियमित एक्सरसाइज और थेरेपी से पूरी रिकवरी हो गई',
        'पहली बार में ही काफी हल्का महसूस हुआ',
        'सुन्नपन और झनझनाहट अब लगभग खत्म हो गई है',
        'उम्मीद से जल्दी आराम मिल गया'
      ],
      behaviours: [
        'डॉक्टर साहब का व्यवहार बहुत बढ़िया है',
        'प्रताप फिजियो केयर में हर मरीज पर पूरा ध्यान दिया जाता है',
        'क्लिनिक बहुत साफ है और सेक्टर 7 गोहाना में आसानी से मिल जाता है',
        'डॉक्टर साहब आराम से सब समझाते हैं और पूरा समय देते हैं',
        'स्टाफ बहुत सहयोगी है और माहौल भी शांत है',
        'बच्चों और बुजुर्गों सभी को बहुत धैर्य और प्यार से संभालते हैं',
        'सही एक्सरसाइज और पोस्चर बहुत अच्छे से सिखाते हैं',
        'इलाज बिल्कुल सही और किफायती है'
      ],
      endings: [
        'गोहाना में सबसे अच्छा फिजियो क्लिनिक है',
        'बहुत अच्छा अनुभव रहा',
        'धन्यवाद डॉक्टर साहब',
        'जरूर दिखाएं',
        'पूरी टीम का दिल से धन्यवाद',
        'फिजियोथेरेपी के लिए सबसे भरोसेमंद जगह है'
      ]
    },
    english: {
      visits: {
        child: {
          back: [
            'Brought my child here for posture and scoliosis care',
            'Visited Partap Physio Care for my daughter having neck and back stiffness',
            'My son had back muscle spasm after a fall and got treated here'
          ],
          knee: [
            'Brought my little daughter here for flat foot physiotherapy',
            'My son is taking club foot rehab sessions at Partap Physio Care',
            'My child slipped and had an ankle sprain and knee pain',
            'Visited for child foot alignment and toe pain treatment'
          ],
          sports: [
            'My son got a hamstring pull while running and playing cricket',
            'Visited for school sports injury in badminton and kabaddi',
            'Got speed training and ankle injury recovery for my child here',
            'My kid got hurt in shoulder and wrist during sports practice'
          ],
          rehab: [
            'My CP child has been taking regular physiotherapy here',
            'Brought my little daughter for walking and balance improvement',
            'Took post fracture rehab here for my child after plaster removal',
            'My child had weak muscles and balance issues and improved a lot'
          ],
          general: [
            'Visited Partap Physio Care for my child physiotherapy sessions',
            'Got gentle care here for my child weakness and stiffness',
            'Very happy with how they handle kids at Partap Physio Care'
          ],
          otherFallback: 'child physiotherapy',
          otherTemplates: [
            'Brought my child to Partap Physio Care for {reason}',
            'Visited here for my daughter {reason} treatment',
            'Got physiotherapy here for my son {reason} issue'
          ]
        },
        adult: {
          back: [
            'Got sudden lower back pain while lifting heavy weight',
            'Visited Partap Physio Care for PIVD and disc bulge pain',
            'Took sessions here for SIJ dysfunction and piriformis tightness',
            'Had cervical pain with numbness and tingling in arm and hand',
            'Suffered from tail bone pain and scoliosis stiffness',
            'Slipped on the floor and got severe back spasm and nerve pain'
          ],
          knee: [
            'Visited for inside knee pain and ACL rehab at Partap Physio Care',
            'Took PCL and meniscus tear rehab sessions here',
            'Got treated here for tennis elbow and golfer elbow pain',
            'Came here for ankle sprain and cartilage wear pain',
            'Had a bike accident shoulder dislocation and took rehab here',
            'Visited for wrist, toe and shoulder joint stiffness'
          ],
          sports: [
            'Pulled my hamstring while running and got quick recovery here',
            'Took ligament and tendon tear rehab for kabaddi and boxing injury',
            'Got gym workout muscle pull and spasm treated at Partap Physio Care',
            'Hit by a ball during cricket and badminton practice, got great care here',
            'Came for athlete speed training and high jump injury recovery'
          ],
          rehab: [
            'Visited Partap Physio Care for Bells palsy facial recovery',
            'Fell from bike and scooty and took post op fracture rehab here',
            'Had nerve problem with tingling and numbness in legs and arms',
            'Took post surgery rehab here for walking and balance support'
          ],
          general: [
            'Visited for body stiffness, muscle weakness and joint pain',
            'Got hurt after a push and fall and recovered well here',
            'Had my physiotherapy sessions at Partap Physio Care Sector 7 Gohana'
          ],
          otherFallback: 'physiotherapy',
          otherTemplates: [
            'Visited Partap Physio Care for {reason}',
            'Came here for {reason} treatment and recovery',
            'Got proper physiotherapy here for {reason}'
          ]
        },
        old: {
          back: [
            'Brought my father here for chronic back pain and PIVD disc issue',
            'My mother had cervical pain and numbness in her hand',
            'Visited for elderly back stiffness, tail bone pain and walking trouble',
            'Got nerve pain and tingling relief for my parents here'
          ],
          knee: [
            'My mother completed her TKR post op rehab at Partap Physio Care',
            'Father took THR post op rehab sessions here with great results',
            'Brought my parents for knee joint pain and cartilage wear care',
            'Mother slipped and hurt her ankle and knee, recovered smoothly here'
          ],
          sports: [
            'Father twisted his ankle during morning walk and got treated here',
            'Took gentle care here for joint stiffness and muscle spasm in elders',
            'Got relief for muscle weakness and mild fall injury here'
          ],
          rehab: [
            'Visited Partap Physio Care for paralysis recovery and walking balance',
            'Father had Bells palsy and improved steadily with sessions here',
            'Took post op fracture rehab for my mother after her fall',
            'Leg numbness, tingling and balance issues improved a lot here'
          ],
          general: [
            'Brought my elderly parents here for weakness and joint stiffness',
            'Regular physiotherapy for seniors at Partap Physio Care has been great',
            'Very caring clinic for senior citizens in Sector 7 Gohana'
          ],
          otherFallback: 'senior physiotherapy',
          otherTemplates: [
            'Brought my father to Partap Physio Care for {reason}',
            'My mother took physiotherapy here for {reason}',
            'Visited here for elderly {reason} treatment'
          ]
        }
      },
      results: [
        'got great relief in just a few sessions',
        'feeling much better after the treatment',
        'pain reduced a lot within a few days',
        'recovery has been really smooth and steady',
        'walking and daily movement feel easy again',
        'stiffness and tingling have reduced significantly',
        'noticed visible improvement from the first week itself',
        'strength and balance improved nicely with guided exercises',
        'recovered much faster than expected',
        'pain is almost gone now'
      ],
      behaviours: [
        'doctor is very polite and listens properly',
        'Partap Physio Care team gives full attention to every patient',
        'staff is supportive and the Sector 7 Gohana clinic is very clean',
        'doctor explains every exercise clearly without rushing',
        'very calm and encouraging environment for recovery',
        'they handle kids and senior citizens with great patience',
        'genuine treatment plan with proper hands-on care',
        'reasonable charges and honest guidance'
      ],
      endings: [
        'best physiotherapy clinic in Gohana',
        'really happy with the care',
        'thank you Partap Physio Care',
        'must visit if you need physio',
        'grateful to the whole team',
        'highly dependable clinic in Sector 7 Gohana'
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

  function buildVisitLine(langPack, ageGroup, treatmentId, customReason, recentSet) {
    var agePack = langPack.visits[ageGroup] || langPack.visits.adult;
    if (treatmentId === 'other') {
      var clean = sanitizeReason(customReason) || agePack.otherFallback;
      var tpl = pickDifferent(agePack.otherTemplates, recentSet);
      return tpl.replace('{reason}', clean);
    }
    var list = agePack[treatmentId] || agePack.general;
    return pickDifferent(list, recentSet);
  }

  var CASUAL_TYPOS = {
    bahut: ['bht', 'bhot', 'bhut'],
    badiya: ['bdiya', 'bdia', 'badia'],
    dikkat: ['dikkt', 'dikt'],
    farak: ['frk', 'fark'],
    aram: ['aarm', 'arm'],
    aaram: ['arm', 'aarm'],
    kafi: ['kfi', 'kaafi'],
    nhi: ['ni', 'nh'],
    kamar: ['kmar', 'kmr'],
    ghutne: ['gutne', 'ghutno'],
    me: ['m'],
    ke: ['k'],
    hai: ['h'],
    tha: ['th'],
    physiotherapy: ['physio', 'physiotharapy'],
    treatment: ['treatmnt', 'treament'],
    problem: ['problm', 'prblm'],
    shoulder: ['sholder'],
    behaviour: ['behavour', 'behavior'],
    clinic: ['clinik'],
    exercise: ['exersize', 'exrcise'],
    recovery: ['recovry'],
    balance: ['balnce'],
    stiffness: ['stifness'],
    doctor: ['dr', 'doctr']
  };

  function humanizeText(text, lang, protectedWord) {
    if (lang === 'hindi' || Math.random() > 0.42) return text;
    var safe = protectedWord ? protectedWord.toLowerCase() : '';
    return text.replace(/\b[a-zA-Z]+\b/g, function (word) {
      var low = word.toLowerCase();
      if (safe && safe.indexOf(low) !== -1) return word;
      var variants = CASUAL_TYPOS[low];
      if (!variants || Math.random() > 0.35) return word;
      return variants[Math.floor(Math.random() * variants.length)];
    });
  }

  function pickLanguage(requested) {
    if (requested && DATA[requested]) return requested;
    var r = Math.random();
    if (r < 0.72) return 'hinglish';
    if (r < 0.86) return 'hindi';
    return 'english';
  }

  function mentionsClinicOrDoctor(text) {
    return /partap|dr\s*saab|dr\b|doctr|doctor|clinic|clinik|प्रताप|डॉक्टर|क्लिनिक/i.test(text);
  }

  function assembleSentence(pack, visit, result, behaviour, ending) {
    var mode = Math.floor(Math.random() * 6);
    var parts;
    if (mode === 0) parts = [visit, result, behaviour];
    else if (mode === 1) parts = [visit, behaviour, result];
    else if (mode === 2) parts = [behaviour, visit, result];
    else if (mode === 3) parts = [result, visit, behaviour];
    else if (mode === 4) parts = [visit, result];
    else parts = [visit, behaviour];

    if (ending) parts.push(ending);

    var sep = Math.random() < 0.45 ? ', ' : ' ';
    var text = parts.join(sep).replace(/\s+/g, ' ').trim();
    if (!mentionsClinicOrDoctor(text)) {
      text = text + sep + pack.endings[0];
    }
    return text;
  }

  function buildReview(options) {
    var opts = options || {};
    var lang = pickLanguage(opts.language);
    var ageGroup = DATA[lang].visits[opts.ageGroup] ? opts.ageGroup : 'adult';
    var treatmentId = opts.treatmentId || 'general';
    var recent = opts.recent || {};
    var excludeSet = toExcludeSet(opts.excludeReviews);
    var pack = DATA[lang];
    var cleanCustom = treatmentId === 'other' ? sanitizeReason(opts.customReason) : '';

    var chosen = null;
    for (var attempt = 0; attempt < 40; attempt++) {
      var visit = buildVisitLine(pack, ageGroup, treatmentId, opts.customReason, recent);
      var result = pickDifferent(pack.results, recent);
      var behaviour = pickDifferent(pack.behaviours, recent);
      var ending = Math.random() < 0.5 ? pickDifferent(pack.endings, recent) : '';

      var text = humanizeText(assembleSentence(pack, visit, result, behaviour, ending), lang, cleanCustom);
      chosen = {
        text: text,
        language: lang,
        ageGroup: ageGroup,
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
    AGE_GROUPS: AGE_GROUPS,
    TREATMENTS: TREATMENTS,
    sanitizeReason: sanitizeReason,
    normalizeReview: normalizeReview,
    buildReview: buildReview
  };
}));
