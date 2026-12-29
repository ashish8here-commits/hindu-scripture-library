-- Isha Upanishad: 18 mantras
-- Additive import using the existing Rigveda-style text_sections / verses / translations structure.
-- Hindi and English translations below are original working translations, not attributed to a published translator.

DO $isha$
DECLARE
  v_scripture_id scriptures.id%TYPE;
  v_section_id text_sections.id%TYPE;
  r record;
  v_verse_id verses.id%TYPE;
BEGIN
  SELECT id INTO v_scripture_id
  FROM scriptures
  WHERE lower(coalesce(slug,'')) = 'isha-upanishad'
     OR lower(coalesce(title,'')) = 'isha upanishad'
  LIMIT 1;

  IF v_scripture_id IS NULL THEN
    INSERT INTO scriptures (title, title_hindi, slug, description, published)
    VALUES (
      'Isha Upanishad',
      'ईशोपनिषद्',
      'isha-upanishad',
      'One of the principal Upanishads, belonging to the Shukla Yajurveda.',
      true
    )
    RETURNING id INTO v_scripture_id;
  END IF;

  SELECT id INTO v_section_id
  FROM text_sections
  WHERE scripture_id = v_scripture_id
    AND parent_section_id IS NULL
    AND lower(coalesce(section_type,'')) = 'upanishad'
    AND lower(trim(title)) = 'isha upanishad'
  LIMIT 1;

  IF v_section_id IS NULL THEN
    INSERT INTO text_sections (scripture_id, parent_section_id, section_type, section_number, title)
    VALUES (v_scripture_id, NULL, 'upanishad', '1', 'Isha Upanishad')
    RETURNING id INTO v_section_id;
  END IF;

  FOR r IN
    SELECT * FROM (VALUES
      (1,
       $sa$ॐ ईशा वास्यमिदँ सर्वं यत्किञ्च जगत्यां जगत् ।
तेन त्यक्तेन भुञ्जीथा मा गृधः कस्यस्विद्धनम् ॥$sa$,
       $iast$oṃ īśā vāsyamidam̐ sarvaṃ yatkiñca jagatyāṃ jagat |
tena tyaktena bhuñjīthā mā gṛdhaḥ kasyasviddhanam ||$iast$,
       $hi$इस जगत में जो कुछ भी गतिशील है, वह सब ईश्वर से आच्छादित है। त्याग-भाव से उसका उपभोग करो; किसी दूसरे के धन का लोभ मत करो।$hi$,
       $en$All this, whatever moves in this moving world, is pervaded by the Lord. Enjoy it through renunciation; do not covet anyone's wealth.$en$),
      (2,
       $sa$कुर्वन्नेवेह कर्माणि जिजीविषेच्छतँ समाः ।
एवं त्वयि नान्यथेतोऽस्ति न कर्म लिप्यते नरे ॥$sa$,
       $iast$kurvanneveha karmāṇi jijīviṣecchatam̐ samāḥ |
evaṃ tvayi nānyatheto'sti na karma lipyate nare ||$iast$,
       $hi$यहाँ कर्म करते हुए ही मनुष्य को सौ वर्ष तक जीने की इच्छा करनी चाहिए। इस प्रकार कर्म करते हुए उसके कर्म उसे बाँधते नहीं; इसके अतिरिक्त कोई दूसरा मार्ग नहीं है।$hi$,
       $en$One should wish to live a hundred years here while continually performing one's duties. In this way, action does not bind a person; there is no other way for you.$en$),
      (3,
       $sa$असुर्या नाम ते लोका अन्धेन तमसाऽऽवृताः ।
ताँस्ते प्रेत्याभिगच्छन्ति ये के चात्महनो जनाः ॥$sa$,
       $iast$asuryā nāma te lokā andhena tamasā''vṛtāḥ |
tām̐ste pretyābhigacchanti ye ke cātmahano janāḥ ||$iast$,
       $hi$वे लोक असुर्य नाम से जाने जाते हैं और घने अज्ञान-अंधकार से ढके हुए हैं। जो आत्मा का हनन करने वाले हैं, वे मृत्यु के बाद उन्हीं लोकों को प्राप्त होते हैं।$hi$,
       $en$Those worlds are called sunless and are enveloped in blind darkness. After death, those who destroy the Self go to those worlds.$en$),
      (4,
       $sa$अनेजदेकं मनसो जवीयो नैनद्देवा आप्नुवन्पूर्वमर्षत् ।
तद्धावतोऽन्यानत्येति तिष्ठत्तस्मिन्नपो मातरिश्वा दधाति ॥$sa$,
       $iast$anejadekaṃ manaso javīyo nainaddevā āpnuvanpūrvamarṣat |
taddhāvato'nyānatyeti tiṣṭhattasminnapo mātariśvā dadhāti ||$iast$,
       $hi$वह एक और अचल है, फिर भी मन से अधिक तीव्र है। इन्द्रियाँ उसे प्राप्त नहीं कर सकतीं, क्योंकि वह उनसे पहले पहुँच चुका है। स्थिर रहते हुए भी वह दौड़ने वालों से आगे निकल जाता है; उसी में मातरिश्वा समस्त क्रियाओं को स्थापित करता है।$hi$,
       $en$The One is unmoving, yet swifter than the mind. The senses cannot reach it, for it is already ahead of them. Though still, it surpasses those who run; in it Mātariśvan sustains the activities of life.$en$),
      (5,
       $sa$तदेजति तन्नैजति तद्दूरे तद्वन्तिके ।
तदन्तरस्य सर्वस्य तदु सर्वस्यास्य बाह्यतः ॥$sa$,
       $iast$tadejati tannaijati taddūre tadvantike |
tadantarasya sarvasya tadu sarvasyāsya bāhyataḥ ||$iast$,
       $hi$वह चलता है और नहीं भी चलता; वह दूर है और निकट भी। वह सबके भीतर है और इस समस्त जगत के बाहर भी है।$hi$,
       $en$It moves, and it does not move. It is far away, and it is near. It is within everything, and it is also outside all this.$en$),
      (6,
       $sa$यस्तु सर्वाणि भूतान्यात्मन्येवानुपश्यति ।
सर्वभूतेषु चात्मानं ततो न विजुगुप्सते ॥$sa$,
       $iast$yastu sarvāṇi bhūtānyātmanyevānupaśyati |
sarvabhūteṣu cātmānaṃ tato na vijugupsate ||$iast$,
       $hi$जो सभी प्राणियों को अपने आत्मस्वरूप में और अपने आत्मा को सभी प्राणियों में देखता है, वह फिर किसी से घृणा नहीं करता।$hi$,
       $en$One who sees all beings in the Self and the Self in all beings thereafter feels no hatred or aversion toward anyone.$en$),
      (7,
       $sa$यस्मिन्सर्वाणि भूतान्यात्मैवाभूद्विजानतः ।
तत्र को मोहः कः शोक एकत्वमनुपश्यतः ॥$sa$,
       $iast$yasminsarvāṇi bhūtānyātmaivābhūdvijānataḥ |
tatra ko mohaḥ kaḥ śoka ekatvamanupaśyataḥ ||$iast$,
       $hi$जिस ज्ञानी के लिए सभी प्राणी आत्मा ही बन गए हैं, उस एकत्व को देखने वाले के लिए फिर कौन-सा मोह और कैसा शोक रह जाता है?$hi$,
       $en$For one who knows and sees all beings as the Self, what delusion or sorrow can remain when oneness is seen?$en$),
      (8,
       $sa$स पर्यगाच्छुक्रमकायमव्रण-मस्नाविरँ शुद्धमपापविद्धम् ।
कविर्मनीषी परिभूः स्वयम्भू-र्याथातथ्यतोऽर्थान् व्यदधाच्छाश्वतीभ्यः समाभ्यः ॥$sa$,
       $iast$sa paryagācchukramakāyamavraṇa-masnāviram̐ śuddhamapāpaviddham |
kavirmanīṣī paribhūḥ svayambhū-ryāthātathyato'rthān vyadadhācchāśvatībhyaḥ samābhyaḥ ||$iast$,
       $hi$वह सर्वव्यापी, तेजस्वी, देह-रहित, दोषरहित, स्नायु-रहित, शुद्ध और पाप से अछूता है। वह सर्वद्रष्टा, मनीषी, सब पर अधिष्ठित और स्वयंभू है; उसने शाश्वत काल के लिए वस्तुओं को उनके यथार्थ स्वरूप के अनुसार व्यवस्थित किया है।$hi$,
       $en$He is all-pervading, radiant, bodiless, without wound or sinews, pure and untouched by evil. He is the seer, the thinker, the transcendent and self-existent; he has ordered all things rightly for all eternity.$en$),
      (9,
       $sa$अन्धं तमः प्रविशन्ति येऽविद्यामुपासते ।
ततो भूय इव ते तमो य उ विद्यायाँ रताः ॥$sa$,
       $iast$andhaṃ tamaḥ praviśanti ye'vidyāmupāsate |
tato bhūya iva te tamo ya u vidyāyām̐ ratāḥ ||$iast$,
       $hi$जो अविद्या की उपासना करते हैं, वे अंधकार में प्रवेश करते हैं; और जो केवल विद्या में आसक्त हैं, वे मानो उससे भी गहरे अंधकार में प्रवेश करते हैं।$hi$,
       $en$Those who devote themselves to avidyā enter into darkness; those who delight only in vidyā enter, as it were, into an even greater darkness.$en$),
      (10,
       $sa$अन्यदेवाहुर्विद्ययाऽन्यदाहुरविद्यया ।
इति शुश्रुम धीराणां ये नस्तद्विचचक्षिरे ॥$sa$,
       $iast$anyadevāhurvidyayā'nyadāhuravidyayā |
iti śuśruma dhīrāṇāṃ ye nastadvicacakṣire ||$iast$,
       $hi$विद्या से प्राप्त होने वाला फल अलग बताया गया है और अविद्या से प्राप्त होने वाला फल अलग। ऐसा हमने उन धीर पुरुषों से सुना है जिन्होंने हमें इसका विवेचन करके बताया।$hi$,
       $en$The result of vidyā is said to be different, and the result of avidyā different. Thus have we heard from the wise who explained this to us.$en$),
      (11,
       $sa$विद्यां चाविद्यां च यस्तद्वेदोभयँ सह ।
अविद्यया मृत्युं तीर्त्वा विद्ययाऽमृतमश्नुते ॥$sa$,
       $iast$vidyāṃ cāvidyāṃ ca yastadvedobhayam̐ saha |
avidyayā mṛtyuṃ tīrtvā vidyayā'mṛtamaśnute ||$iast$,
       $hi$जो विद्या और अविद्या—दोनों को साथ-साथ जानता है, वह अविद्या के माध्यम से मृत्यु को पार करता है और विद्या के माध्यम से अमृतत्व प्राप्त करता है।$hi$,
       $en$One who knows both vidyā and avidyā together crosses beyond death through avidyā and attains immortality through vidyā.$en$),
      (12,
       $sa$अन्धं तमः प्रविशन्ति येऽसम्भूतिमुपासते ।
ततो भूय इव ते तमो य उ सम्भूत्याँ रताः ॥$sa$,
       $iast$andhaṃ tamaḥ praviśanti ye'sambhūtimupāsate |
tato bhūya iva te tamo ya u sambhūtyām̐ ratāḥ ||$iast$,
       $hi$जो असम्भूति की उपासना करते हैं, वे अंधकार में प्रवेश करते हैं; और जो केवल सम्भूति में आसक्त हैं, वे मानो उससे भी गहरे अंधकार में प्रवेश करते हैं।$hi$,
       $en$Those who worship the unmanifested (asambhūti) enter into darkness; those who are devoted only to the manifested (sambhūti) enter, as it were, into an even greater darkness.$en$),
      (13,
       $sa$अन्यदेवाहुः सम्भवादन्यदाहुरसम्भवात् ।
इति शुश्रुम धीराणां ये नस्तद्विचचक्षिरे ॥$sa$,
       $iast$anyadevāhuḥ sambhavādanyadāhurasambhavāt |
iti śuśruma dhīrāṇāṃ ye nastadvicacakṣire ||$iast$,
       $hi$सम्भूति से प्राप्त होने वाला फल अलग बताया गया है और असम्भूति से प्राप्त होने वाला फल अलग। ऐसा हमने उन धीर पुरुषों से सुना है जिन्होंने हमें इसका विवेचन करके बताया।$hi$,
       $en$The result of the manifested is said to be different from the result of the unmanifested. Thus have we heard from the wise who explained this to us.$en$),
      (14,
       $sa$सम्भूतिं च विनाशं च यस्तद्वेदोभयँ सह ।
विनाशेन मृत्युं तीर्त्वा सम्भूत्याऽमृतमश्नुते ॥$sa$,
       $iast$sambhūtiṃ ca vināśaṃ ca yastadvedobhayam̐ saha |
vināśena mṛtyuṃ tīrtvā sambhūtyā'mṛtamaśnute ||$iast$,
       $hi$जो सम्भूति और विनाश—दोनों को साथ-साथ जानता है, वह विनाशशीलता के माध्यम से मृत्यु को पार करता है और सम्भूति के माध्यम से अमृतत्व प्राप्त करता है।$hi$,
       $en$One who knows both manifestation and dissolution together crosses beyond death through dissolution and attains immortality through manifestation.$en$),
      (15,
       $sa$हिरण्मयेन पात्रेण सत्यस्यापिहितं मुखम् ।
तत्त्वं पूषन्नपावृणु सत्यधर्माय दृष्टये ॥$sa$,
       $iast$hiraṇmayena pātreṇa satyasyāpihitaṃ mukham |
tattvaṃ pūṣannapāvṛṇu satyadharmāya dṛṣṭaye ||$iast$,
       $hi$सत्य का मुख स्वर्णमय पात्र से ढका हुआ है। हे पूषन्! सत्यधर्म का पालन करने वाले मुझे दर्शन देने के लिए उस आवरण को हटा दो।$hi$,
       $en$The face of Truth is covered by a golden vessel. O Pūṣan, remove that covering so that I, devoted to truth, may behold it.$en$),
      (16,
       $sa$पूषन्नेकर्षे यम सूर्य प्राजापत्य व्यूह रश्मीन् समूह तेजः ।
यत्ते रूपं कल्याणतमं तत्ते पश्यामि योऽसावसौ पुरुषः सोऽहमस्मि ॥$sa$,
       $iast$pūṣannekarṣe yama sūrya prājāpatya vyūha raśmīn samūha tejaḥ |
yatte rūpaṃ kalyāṇatamaṃ tatte paśyāmi yo'sāvasau puruṣaḥ so'hamasmi ||$iast$,
       $hi$हे पूषन्, हे एकर्षि, हे यम, हे सूर्य, हे प्रजापति के पुत्र! अपनी किरणों को समेटो और अपने तेज को शांत करो, ताकि मैं तुम्हारा परम कल्याणमय रूप देख सकूँ। वह जो उस सूर्य-मण्डल में स्थित पुरुष है, वही मैं हूँ।$hi$,
       $en$O Pūṣan, sole seer, controller, Sun, offspring of Prajāpati, gather your rays and restrain your brilliance, so that I may behold your most auspicious form. The Person who is there—that am I.$en$),
      (17,
       $sa$वायुरनिलममृतमथेदं भस्मांतँ शरीरम् ।
ॐ क्रतो स्मर कृतँ स्मर क्रतो स्मर कृतँ स्मर ॥$sa$,
       $iast$vāyuranilamamṛtamathedaṃ bhasmāṃtam̐ śarīram |
oṃ krato smara kṛtam̐ smara krato smara kṛtam̐ smara ||$iast$,
       $hi$अब यह प्राण अमर वायु में विलीन हो जाए और यह शरीर भस्म हो जाए। हे मन, अपने किए हुए कर्मों का स्मरण कर; हे मन, अपने किए हुए कर्मों का स्मरण कर।$hi$,
       $en$May this life-breath merge into the immortal air, and may this body be reduced to ashes. O mind, remember what has been done; remember what has been done.$en$),
      (18,
       $sa$अग्ने नय सुपथा राये अस्मान् विश्वानि देव वयुनानि विद्वान् ।
युयोध्यस्मज्जुहुराणमेनो भूयिष्ठां ते नमउक्तिं विधेम ॥$sa$,
       $iast$agne naya supathā rāye asmān viśvāni deva vayunāni vidvān |
yuyodhyasmajjuhurāṇameno bhūyiṣṭhāṃ te namauktiṃ vidhema ||$iast$,
       $hi$हे अग्ने, समस्त मार्गों और कर्मों को जानने वाले देव! हमें कल्याणकारी मार्ग से समृद्धि की ओर ले चलो। हमारे कुटिल पाप को दूर करो। हम तुम्हें बार-बार नमस्कार करते हैं।$hi$,
       $en$O Agni, divine knower of all ways, lead us by the auspicious path toward our good. Remove from us the crooked sin. We offer you our fullest words of reverence.$en$)
    ) AS t(n, sa, iast, hi, en)
  LOOP
    SELECT id INTO v_verse_id
    FROM verses
    WHERE section_id = v_section_id
      AND verse_number::text = r.n::text
    LIMIT 1;

    IF v_verse_id IS NULL THEN
      INSERT INTO verses (section_id, verse_number, sanskrit, transliteration, status)
      VALUES (v_section_id, r.n, r.sa, r.iast, 'published')
      RETURNING id INTO v_verse_id;
    ELSE
      UPDATE verses
      SET sanskrit = r.sa,
          transliteration = r.iast,
          status = 'published'
      WHERE id = v_verse_id;
    END IF;

    IF NOT EXISTS (
      SELECT 1 FROM translations
      WHERE verse_id = v_verse_id AND lower(language) IN ('hi','hindi')
    ) THEN
      INSERT INTO translations (verse_id, language, translation)
      VALUES (v_verse_id, 'hi', r.hi);
    END IF;

    IF NOT EXISTS (
      SELECT 1 FROM translations
      WHERE verse_id = v_verse_id AND lower(language) IN ('en','english')
    ) THEN
      INSERT INTO translations (verse_id, language, translation)
      VALUES (v_verse_id, 'en', r.en);
    END IF;
  END LOOP;
END
$isha$;
