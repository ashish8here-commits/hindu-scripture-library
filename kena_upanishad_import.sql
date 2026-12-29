-- Kena Upanishad import
-- Additive and rerunnable. Creates one scripture, a separate opening invocation,
-- and the four traditional Khandas. Existing Isha Upanishad data is not touched.

DO $kena$
DECLARE
  v_scripture_id scriptures.id%TYPE;
  v_root_id text_sections.id%TYPE;
  v_section_id text_sections.id%TYPE;
  v_verse_id verses.id%TYPE;
  r record;
BEGIN
  SELECT id INTO v_scripture_id
  FROM scriptures
  WHERE lower(coalesce(slug,'')) = 'kena-upanishad'
     OR lower(coalesce(title,'')) = 'kena upanishad'
  LIMIT 1;

  IF v_scripture_id IS NULL THEN
    INSERT INTO scriptures (title, title_hindi, slug, description, published)
    VALUES (
      'Kena Upanishad',
      'केनोपनिषद्',
      'kena-upanishad',
      'A principal Upanishad associated with the Samaveda, arranged in four Khandas.',
      true
    )
    RETURNING id INTO v_scripture_id;
  ELSE
    UPDATE scriptures
    SET title = 'Kena Upanishad',
        title_hindi = 'केनोपनिषद्',
        slug = 'kena-upanishad',
        published = true
    WHERE id = v_scripture_id;
  END IF;

  SELECT id INTO v_root_id
  FROM text_sections
  WHERE scripture_id = v_scripture_id
    AND parent_section_id IS NULL
    AND lower(coalesce(title,'')) = 'kena upanishad'
  LIMIT 1;

  IF v_root_id IS NULL THEN
    INSERT INTO text_sections (scripture_id, parent_section_id, section_type, section_number, title)
    VALUES (v_scripture_id, NULL, 'upanishad', 1, 'Kena Upanishad')
    RETURNING id INTO v_root_id;
  END IF;

  -- Separate opening Shanti invocation (not counted among the 35 numbered mantras).
  SELECT id INTO v_section_id
  FROM text_sections
  WHERE scripture_id = v_scripture_id
    AND parent_section_id = v_root_id
    AND lower(coalesce(title,'')) = lower('Opening Shanti Invocation')
  LIMIT 1;

  IF v_section_id IS NULL THEN
    INSERT INTO text_sections (scripture_id, parent_section_id, section_type, section_number, title)
    VALUES (v_scripture_id, v_root_id, 'invocation', 0, 'Opening Shanti Invocation')
    RETURNING id INTO v_section_id;
  END IF;

  FOR r IN
    SELECT * FROM (VALUES
      ('Opening Shanti Invocation', 1,
       'ॐ आप्यायन्तु ममाङ्गानि वाक्प्राणश्चक्षुः श्रोत्रमथो बलमिन्द्रियाणि च सर्वाणि । सर्वं ब्रह्मौपनिषदं माऽहं ब्रह्म निराकुर्यां मा मा ब्रह्म निराकरोदनिराकरणमस्त्वनिराकरणं मेऽस्तु । तदात्मनि निरते य उपनिषत्सु धर्मास्ते मयि सन्तु ते मयि सन्तु । ॐ शान्तिः शान्तिः शान्तिः ॥',
       'oṃ āpyāyantu mamāṅgāni vākprāṇaścakṣuḥ śrotramatho balamindriyāṇi ca sarvāṇi । sarvaṃ brahmopaniṣadaṃ mā’haṃ brahma nirākuryāṃ mā mā brahma nirākarod anirākaraṇam astv anirākaraṇaṃ me’stu । tadātmani nirate ya upaniṣatsu dharmās te mayi santu te mayi santu । oṃ śāntiḥ śāntiḥ śāntiḥ ॥',
       'ॐ! मेरे सभी अंग—वाणी, प्राण, आँखें, कान, बल और इन्द्रियाँ—पुष्ट हों। यह सब उपनिषदों में प्रतिपादित ब्रह्म ही है। मैं ब्रह्म का निषेध न करूँ और ब्रह्म मेरा निषेध न करे। हमारे बीच कोई निषेध न हो। उपनिषदों में आत्मनिष्ठ साधक के जो धर्म बताए गए हैं, वे मुझमें स्थापित हों। वे मुझमें स्थापित हों। ॐ शान्तिः शान्तिः शान्तिः।',
       'Om. May all my limbs—speech, vital breath, sight, hearing, strength and all the senses—be nourished. All this is the Brahman taught in the Upanishads. May I never reject Brahman, and may Brahman never reject me. May there be no rejection between us. May the virtues taught in the Upanishads, which belong to one devoted to the Self, abide in me. May they abide in me. Om. Peace, peace, peace.')
    ) AS x(section_title, verse_number, sanskrit, transliteration, hindi, english)
  LOOP
    SELECT id INTO v_section_id
    FROM text_sections
    WHERE scripture_id = v_scripture_id
      AND parent_section_id = v_root_id
      AND title = r.section_title
    LIMIT 1;

    SELECT id INTO v_verse_id
    FROM verses
    WHERE section_id = v_section_id
      AND verse_number::text = r.verse_number::text
    LIMIT 1;

    IF v_verse_id IS NULL THEN
      INSERT INTO verses (section_id, verse_number, sanskrit, transliteration, status)
      VALUES (v_section_id, r.verse_number, r.sanskrit, r.transliteration, 'published')
      RETURNING id INTO v_verse_id;
    ELSE
      UPDATE verses
      SET sanskrit = r.sanskrit,
          transliteration = r.transliteration,
          status = 'published'
      WHERE id = v_verse_id;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM translations WHERE verse_id = v_verse_id AND lower(language) = 'hindi') THEN
      INSERT INTO translations (verse_id, language, translation) VALUES (v_verse_id, 'hindi', r.hindi);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM translations WHERE verse_id = v_verse_id AND lower(language) = 'english') THEN
      INSERT INTO translations (verse_id, language, translation) VALUES (v_verse_id, 'english', r.english);
    END IF;
  END LOOP;

  -- Four Khandas and their 35 numbered passages.
  FOR r IN
    SELECT * FROM (VALUES
      ('First Khanda', 1),
      ('Second Khanda', 2),
      ('Third Khanda', 3),
      ('Fourth Khanda', 4)
    ) AS x(section_title, section_number)
  LOOP
    SELECT id INTO v_section_id
    FROM text_sections
    WHERE scripture_id = v_scripture_id
      AND parent_section_id = v_root_id
      AND title = r.section_title
    LIMIT 1;

    IF v_section_id IS NULL THEN
      INSERT INTO text_sections (scripture_id, parent_section_id, section_type, section_number, title)
      VALUES (v_scripture_id, v_root_id, 'khanda', r.section_number, r.section_title)
      RETURNING id INTO v_section_id;
    END IF;
  END LOOP;

  FOR r IN
    SELECT * FROM (VALUES
      (1,1,'केनेषितं पतति प्रेषितं मनः केन प्राणः प्रथमः प्रैति युक्तः । केनेषितां वाचमिमां वदन्ति चक्षुः श्रोत्रं क उ देवो युनक्ति ॥','keneṣitaṃ patati preṣitaṃ manaḥ kena prāṇaḥ prathamaḥ praiti yuktaḥ । keneṣitāṃ vācamimāṃ vadanti cakṣuḥ śrotraṃ ka u devo yunakti ॥','मन किसकी प्रेरणा से अपने विषयों की ओर जाता है? किसके आदेश से प्राण अपनी क्रिया करता है? किसकी प्रेरणा से लोग वाणी बोलते हैं? कौन-सा देव आँख और कान को उनके कार्य में लगाता है?','By whose will does the mind turn toward its objects? At whose command does the vital breath function? At whose prompting do people speak? What power directs the eye and the ear?'),
      (1,2,'श्रोत्रस्य श्रोत्रं मनसो मनो यद् वाचो ह वाचं स उ प्राणस्य प्राणः । चक्षुषश्चक्षुरतिमुच्य धीराः प्रेत्यास्माल्लोकादमृता भवन्ति ॥','śrotrasya śrotraṃ manaso mano yad vāco ha vācaṃ sa u prāṇasya prāṇaḥ । cakṣuṣaścakṣuratimucya dhīrāḥ pretyāsmāllokādamṛtā bhavanti ॥','वह कान का कान, मन का मन, वाणी की वाणी और प्राण का प्राण है; वह आँख की भी आँख है। उसे जानकर विवेकी लोग इन्द्रिय-आसक्ति से मुक्त होते हैं और इस संसार से विदा होकर अमरत्व प्राप्त करते हैं।','It is the ear of the ear, the mind of the mind, the speech of speech, and the life of life; it is also the eye of the eye. Realising it, the wise become free from attachment to the senses and attain immortality after departing from this world.'),
      (1,3,'न तत्र चक्षुर्गच्छति न वाग्गच्छति नो मनः । न विद्मो न विजानीमो यथैतदनुशिष्यात् ॥','na tatra cakṣurgacchati na vāggacchati no manaḥ । na vidmo na vijānīmo yathaitadanuśiṣyāt ॥','वहाँ आँख नहीं पहुँचती, न वाणी और न मन। हम नहीं जानते कि उसे किस प्रकार समझाया जाए।','The eye does not reach it, nor speech, nor the mind. We do not know it in the ordinary way, nor do we know how it could be taught.'),
      (1,4,'अन्यदेव तद्विदितादथो अविदितादधि । इति शुश्रुम पूर्वेषां ये नस्तद्व्याचचक्षिरे ॥','anyadeva tadviditādatho aviditādadhi । iti śuśruma pūrveṣāṃ ye nastadvyācacakṣire ॥','वह ज्ञात से निश्चय ही भिन्न है और अज्ञात से भी परे है। ऐसा हमने उन पूर्वज आचार्यों से सुना है जिन्होंने हमें उसका विवेचन करके बताया।','It is indeed other than the known, and beyond the unknown as well. This is what we have heard from the teachers of old who explained it to us.'),
      (1,5,'यद्वाचाऽनभ्युदितं येन वागभ्युद्यते । तदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥','yadvācā’nabhyuditaṃ yena vāgabhyudyate । tadeva brahma tvaṃ viddhi nedaṃ yadidamupāsate ॥','जिसे वाणी व्यक्त नहीं कर सकती, बल्कि जिसके कारण वाणी समर्थ होती है—उसी को ब्रह्म जानो; उस वस्तु को नहीं जिसकी लोग यहाँ उपासना करते हैं।','Know that alone to be Brahman which speech cannot express, but by which speech itself is made possible—not that which people worship as an object here.'),
      (1,6,'यन्मनसा न मनुते येनाहुर्मनो मतम् । तदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥','yanmanasā na manute yenāhurmano matam । tadeva brahma tvaṃ viddhi nedaṃ yadidamupāsate ॥','जिसका मन विचार नहीं कर सकता, परन्तु जिसके कारण मन विचार करता है—उसी को ब्रह्म जानो; उस वस्तु को नहीं जिसकी लोग यहाँ उपासना करते हैं।','Know that alone to be Brahman which the mind cannot think, but by which the mind is able to think—not that which people worship as an object here.'),
      (1,7,'यच्चक्षुषा न पश्यति येन चक्षूंषि पश्यति । तदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥','yaccakṣuṣā na paśyati yena cakṣūṃṣi paśyati । tadeva brahma tvaṃ viddhi nedaṃ yadidamupāsate ॥','जिसे आँख से देखा नहीं जा सकता, परन्तु जिसके कारण आँख देखती है—उसी को ब्रह्म जानो; उस वस्तु को नहीं जिसकी लोग यहाँ उपासना करते हैं।','Know that alone to be Brahman which the eye cannot see, but by which the eyes see—not that which people worship as an object here.'),
      (1,8,'यच्छ्रोत्रेण न शृणोति येन श्रोत्रमिदं श्रुतम् । तदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥','yacchrotreṇa na śṛṇoti yena śrotramidaṃ śrutam । tadeva brahma tvaṃ viddhi nedaṃ yadidamupāsate ॥','जिसे कान से सुना नहीं जा सकता, परन्तु जिसके कारण कान सुनता है—उसी को ब्रह्म जानो; उस वस्तु को नहीं जिसकी लोग यहाँ उपासना करते हैं।','Know that alone to be Brahman which cannot be heard by the ear, but by which the ear hears—not that which people worship as an object here.'),
      (1,9,'यत्प्राणेन न प्राणिति येन प्राणः प्रणीयते । तदेव ब्रह्म त्वं विद्धि नेदं यदिदमुपासते ॥','yatprāṇena na prāṇiti yena prāṇaḥ praṇīyate । tadeva brahma tvaṃ viddhi nedaṃ yadidamupāsate ॥','जो स्वयं प्राण के द्वारा प्राणित नहीं होता, बल्कि जिसके द्वारा प्राण संचालित होता है—उसी को ब्रह्म जानो; उस वस्तु को नहीं जिसकी लोग यहाँ उपासना करते हैं।','Know that alone to be Brahman which does not live by the vital breath, but by which the vital breath is directed—not that which people worship as an object here.'),
      (2,1,'यदि मन्यसे सुवेदेति दहरमेवापि नूनं त्वं वेत्थ ब्रह्मणो रूपम् । यदस्य त्वं यदस्य देवेषु । अथ नु मीमांस्यमेव ते मन्ये विदितम् ॥','yadi manyase suvedeti daharamevāpi nūnaṃ tvaṃ vettha brahmaṇo rūpam । yadasya tvaṃ yadasya deveṣu । atha nu mīmāṃsyameva te manye viditam ॥','यदि तुम सोचते हो कि ब्रह्म को भली-भाँति जान लिया है, तो तुमने उसके स्वरूप को बहुत थोड़ा ही जाना है—चाहे अपने भीतर, चाहे देवताओं में। इसलिए तुम्हारे द्वारा समझे गए ज्ञान की अभी और जाँच होनी चाहिए।','If you think, “I know Brahman well,” you know only a little of its nature—whether as it appears in you or among the gods. What you think you have known still calls for deeper inquiry.'),
      (2,2,'नाहं मन्ये सुवेदेति नो न वेदेति वेद च । यो नस्तद्वेद तद्वेद नो न वेदेति वेद च ॥','nāhaṃ manye suvedeti no na vedeti veda ca । yo nastadveda tadveda no na vedeti veda ca ॥','मैं यह नहीं मानता कि मैं ब्रह्म को पूरी तरह जानता हूँ; और यह भी नहीं कहता कि मैं उसे बिल्कुल नहीं जानता। हममें से जो इस सत्य को समझता है, वह जानता है कि ब्रह्म को सामान्य अर्थ में न तो पूर्णतः जाना जा सकता है, न सर्वथा अज्ञात कहा जा सकता है।','I do not think that I know it fully; yet I do not think that I do not know it. Whoever among us understands this, understands that Brahman is neither fully known in the ordinary sense nor wholly unknown.'),
      (2,3,'यस्यामतं तस्य मतं मतं यस्य न वेद सः । अविज्ञातं विजानतां विज्ञातमविजानताम् ॥','yasyāmataṃ tasya mataṃ mataṃ yasya na veda saḥ । avijñātaṃ vijānatāṃ vijñātamavijānatām ॥','जिसके लिए ब्रह्म विचार की सीमाओं से परे है, उसी ने उसे जाना है; जो उसे सीमित विचार से जानने का दावा करता है, वह उसे नहीं जानता। जानने वालों के लिए वह अविज्ञेय है; जो स्वयं को जानने वाला मानते हैं, उनके लिए वह मानो ज्ञात है।','It is understood by one for whom it is beyond conceptual thought; one who claims to know it as an object does not know it. To those who truly understand, it remains beyond ordinary knowledge; to those who presume to know, it seems already known.'),
      (2,4,'प्रतिबोधविदितं मतममृतत्वं हि विन्दते । आत्मना विन्दते वीर्यं विद्यया विन्दतेऽमृतम् ॥','pratibodhaviditaṃ matamamṛtatvaṃ hi vindate । ātmanā vindate vīryaṃ vidyayā vindate’mṛtam ॥','हर बोध-अनुभव में जिसके द्वारा ब्रह्म का आभास होता है, वही उसका यथार्थ ज्ञान है; इसी से मनुष्य अमरत्व प्राप्त करता है। आत्मज्ञान से सामर्थ्य मिलता है और विद्या से अमृतत्व।','Brahman is truly known through the awareness present in every act of knowing; through this, one attains immortality. From the Self one gains strength, and through knowledge one attains the deathless.'),
      (2,5,'इह चेदवेदीदथ सत्यमस्ति न चेदिहावेदीन्महती विनष्टिः । भूतेषु भूतेषु विचित्य धीराः प्रेत्यास्माल्लोकादमृता भवन्ति ॥','iha cedavedīdatha satyamasti na cedihāvedīnmahatī vinaṣṭiḥ । bhūteṣu bhūteṣu vicitya dhīrāḥ pretyāsmāllokādamṛtā bhavanti ॥','यदि इसी जीवन में उसे जान लिया, तो जीवन सार्थक है; यदि यहाँ नहीं जाना, तो बड़ी हानि है। ज्ञानी प्रत्येक प्राणी में उस सत्य को पहचानकर इस संसार से विदा होने पर अमरत्व प्राप्त करते हैं।','If one realises it here in this life, the purpose is fulfilled; if one does not realise it here, the loss is great. The wise discern it in every being and become immortal upon departing from this world.'),
      (3,1,'ब्रह्म ह देवेभ्यो विजिग्ये । तस्य ह ब्रह्मणो विजये देवा अमहीयन्त । त ऐक्षन्तास्माकमेवायं विजयोऽस्माकमेवायं महिमेति ॥','brahma ha devebhyo vijigye । tasya ha brahmaṇo vijaye devā amahīyanta । ta aikṣantāsmākamevāyaṃ vijayo’smākamevāyaṃ mahimeti ॥','ब्रह्म ने देवताओं के लिए विजय प्राप्त की। उस ब्रह्म की विजय से देवता गौरवान्वित हुए और सोचने लगे, “यह विजय हमारी ही है और यह महिमा भी हमारी ही है।”','Brahman won the victory for the gods. Through Brahman’s victory the gods became exalted, but they thought, “This victory is ours; this glory is ours.”'),
      (3,2,'तद्धैषां विजज्ञौ । तेभ्यो ह प्रादुर्बभूव । तन्न व्यजानत किमिदं यक्षम् इति ॥','taddhaiṣāṃ vijajñau । tebhyo ha prādurbabhūva । tanna vyajānata kimidaṃ yakṣamiti ॥','ब्रह्म ने उनके इस विचार को जान लिया और उनके सामने प्रकट हुआ। देवता उस रहस्यमय सत्ता को पहचान न सके और पूछने लगे, “यह अद्भुत यक्ष कौन है?”','Brahman understood their thought and appeared before them. The gods did not recognise the mysterious being and wondered, “What is this wondrous presence?”'),
      (3,3,'तेऽग्निमब्रुवन् । जातवेद एतद्विजानीहि किमेतद्यक्षमिति । तथेति ॥','te’gnimabruvan । jātaveda etadvijānīhi kimetadyakṣamiti । tatheti ॥','देवताओं ने अग्नि से कहा, “हे जातवेदस्, पता लगाओ कि यह यक्ष कौन है।” अग्नि ने कहा, “ऐसा ही हो।”','The gods said to Agni, “Jātavedas, discover what this mysterious being is.” Agni replied, “So be it.”'),
      (3,4,'तदभ्यद्रवत् । तमभ्यवदत्कोऽसीति । अग्निर्वा अहमस्मीत्यब्रवीज्जातवेदा वा अहमस्मीति ॥','tadabhyadravat । tamabhyavadatko’sīti । agnirvā ahamasmītyabravījjātavedā vā ahamasmīti ॥','अग्नि उस यक्ष के पास गया। यक्ष ने पूछा, “तुम कौन हो?” अग्नि ने उत्तर दिया, “मैं अग्नि हूँ; मैं जातवेदस् हूँ।”','Agni approached the being. It asked, “Who are you?” Agni answered, “I am Agni; I am Jātavedas.”'),
      (3,5,'तस्मिंस्त्वयि किं वीर्यमिति। अपीदं सर्वं दहेयं यदिदं पृथिव्यामिति ॥','tasmiṃstvayi kiṃ vīryamiti । apīdaṃ sarvaṃ daheyaṃ yadidaṃ pṛthivyāmiti ॥','यक्ष ने पूछा, “तुममें कैसी शक्ति है?” अग्नि ने कहा, “मैं पृथ्वी पर जो कुछ है, सब जला सकता हूँ।”','The being asked, “What power do you possess?” Agni replied, “I can burn everything that exists on this earth.”'),
      (3,6,'तस्मै तृणं निदधौ । एतद्दहेति । तदुपप्रेयाय सर्वजवेन । तन्न शशाक दग्धुम् । स तत एव निववृते । नैतदशकं विज्ञातुं यदेतद्यक्षा मिति ॥','tasmai tṛṇaṃ nidadhau । etaddaheti । tadupapreyāya sarvajavena । tanna śaśāka dagdhum । sa tata eva nivavṛte । naitadaśakaṃ vijñātuṃ yadetadyakṣamiti ॥','यक्ष ने उसके सामने तिनका रखकर कहा, “इसे जला दो।” अग्नि पूरी शक्ति से उस पर झपटा, पर उसे जला न सका। वह लौट आया और बोला, “मैं इस यक्ष को पहचान नहीं सका।”','The being placed a blade of grass before him and said, “Burn this.” Agni rushed at it with all his force but could not burn it. He returned and admitted, “I could not discover what this being is.”'),
      (3,7,'अथ वायुमब्रुवन् । वायवेतद्विजानीहि किमेतद्यक्षमिति । तथेति ॥','atha vāyumabruvan । vāyavetadvijānīhi kimetadyakṣamiti । tatheti ॥','तब देवताओं ने वायु से कहा, “हे वायु, पता लगाओ कि यह यक्ष कौन है।” वायु ने कहा, “ऐसा ही हो।”','Then the gods said to Vāyu, “Vāyu, discover what this mysterious being is.” Vāyu replied, “So be it.”'),
      (3,8,'तदभ्यद्रवत् । तमभ्यवदत्कोऽसीति । वायुर्वा अहमस्मीत्यब्रवीन्मातरिश्वा वा अहमस्मीति ॥','tadabhyadravat । tamabhyavadatko’sīti । vāyurvā ahamasmītyabravīnmātariśvā vā ahamasmīti ॥','वायु उस यक्ष के पास गया। यक्ष ने पूछा, “तुम कौन हो?” वायु ने उत्तर दिया, “मैं वायु हूँ; मैं मातरिश्वा हूँ।”','Vāyu approached the being. It asked, “Who are you?” Vāyu answered, “I am Vāyu; I am Mātariśvan.”'),
      (3,9,'तस्मिंस्त्वयि किं वीर्यमिति । अपीदं सर्वमाददीय यदिदं पृथिव्यामिति ॥','tasmiṃstvayi kiṃ vīryamiti । apīdaṃ sarvamādadīya yadidaṃ pṛthivyāmiti ॥','यक्ष ने पूछा, “तुममें कैसी शक्ति है?” वायु ने कहा, “मैं पृथ्वी पर जो कुछ है, सब उठा ले जा सकता हूँ।”','The being asked, “What power do you possess?” Vāyu replied, “I can carry away everything that exists on this earth.”'),
      (3,10,'तस्मै तृणं निदधौ । एतदादत्स्वेति । तदुपप्रेयाय सर्वजवेन । तन्न शशाकादातुम् । स तत एव निववृते । नैतदशकं विज्ञातुं यदेतद्यक्षा मिति ॥','tasmai tṛṇaṃ nidadhau । etadādatsveti । tadupapreyāya sarvajavena । tanna śaśākādātum । sa tata eva nivavṛte । naitadaśakaṃ vijñātuṃ yadetadyakṣamiti ॥','यक्ष ने उसके सामने तिनका रखकर कहा, “इसे उठा लो।” वायु पूरी शक्ति से उस पर झपटा, पर उसे हिला भी न सका। वह लौट आया और बोला, “मैं इस यक्ष को पहचान नहीं सका।”','The being placed a blade of grass before him and said, “Take this away.” Vāyu rushed at it with all his force but could not move it. He returned and admitted, “I could not discover what this being is.”'),
      (3,11,'अथेन्द्रमब्रुवन् । मघवन्नेतद्विजानीहि किमेतद्यक्षमिति । तथेति । तदभ्यद्रवत् । तस्मात्तिरोदधे ॥','athendramabruvan । maghavannetadvijānīhi kimetadyakṣamiti । tatheti । tadabhyadravat । tasmāttirodadhe ॥','तब देवताओं ने इन्द्र से कहा, “हे मघवन्, पता लगाओ कि यह यक्ष कौन है।” इन्द्र ने कहा, “ऐसा ही हो।” वे उसके पास गए, पर यक्ष उनके सामने से अदृश्य हो गया।','Then the gods said to Indra, “Maghavan, discover what this mysterious being is.” Indra replied, “So be it.” As he approached, the being disappeared from his sight.'),
      (3,12,'स तस्मिन्नेवाकाशे स्त्रियमाजगाम बहुशोभमानामुमां हैमवतीम् । तां होवाच किमेतद्यक्षमिति ॥','sa tasminnevākāśe striyamājagāma bahuśobhamānāmumāṃ haimavatīm । tāṃ hovāca kimetadyakṣamiti ॥','उसी आकाश में इन्द्र ने अत्यन्त तेजस्विनी उमा हैमवती को देखा। इन्द्र ने उनसे पूछा, “वह यक्ष कौन था?”','In that very space Indra encountered the radiant Uma, daughter of Himavat. He asked her, “Who was that mysterious being?”'),
      (4,1,'सा ब्रह्मेति होवाच । ब्रह्मणो वा एतद्विजये महीयध्वमिति । ततो हैव विदांचकार ब्रह्मेति ॥','sā brahmeti hovāca । brahmaṇo vā etadvijaye mahīyadhvamiti । tato haiva vidāṃcakāra brahmeti ॥','उमा ने कहा, “वह ब्रह्म था। उसी ब्रह्म की विजय से तुम गौरवान्वित हुए हो।” तभी इन्द्र जान गया कि वह ब्रह्म था।','She said, “It was Brahman. It was through Brahman’s victory that you attained glory.” Then Indra understood that the being was Brahman.'),
      (4,2,'तस्माद्वा एते देवा अतितरामिवान्यान्देवान् । यदग्निर्वायुरिन्द्रस्ते ह्येनन्नेदिष्ठं पस्पृशुः । ते ह्येनत्प्रथमो विदांचकार ब्रह्मेति ॥','tasmādvā ete devā atitarāmivānyāndevān । yadagnirvāyurindraste hyenannediṣṭhaṃ paspṛśuḥ । te hyenatprathamo vidāṃcakāra brahmeti ॥','इसलिए अग्नि, वायु और इन्द्र अन्य देवताओं से श्रेष्ठ माने जाते हैं; क्योंकि वे उस ब्रह्म के सबसे निकट पहुँचे। उनमें इन्द्र ने सबसे पहले जाना कि वह ब्रह्म है।','Therefore Agni, Vāyu and Indra are, as it were, superior to the other gods, for they came closest to Brahman. Among them, Indra was the first to understand that it was Brahman.'),
      (4,3,'तस्माद्वा इन्द्रोऽतितरामिवान्यान्देवान् । स ह्येनन्नेदिष्ठं पस्पर्श । स ह्येनत्प्रथमो विदांचकार ब्रह्मेति ॥','tasmādvā indro’titarāmivānyāndevān । sa hyenannediṣṭhaṃ pasparśa । sa hyenatprathamo vidāṃcakāra brahmeti ॥','इसलिए इन्द्र अन्य देवताओं से भी श्रेष्ठ है; क्योंकि वह ब्रह्म के सबसे निकट पहुँचा और उसी ने सबसे पहले जाना कि वह ब्रह्म है।','Therefore Indra is, as it were, superior even to the other gods: he came closest to Brahman and was the first to understand that it was Brahman.'),
      (4,4,'तस्यैष आदेशः। यदेतद्विद्युतो व्यद्युतदा ३ इतीन्न्यमीमिषदा३ इत्यधिदैवतम् ॥','tasyaiṣa ādeśaḥ । yadetadvidyuto vyadyutadā 3 itīnnyamīmiṣadā3 ityadhidaivatam ॥','उस ब्रह्म का यह संकेत है: जैसे बिजली कौंधती है और आँख पलक झपकती है—यह देवताओं के संदर्भ में उसका संकेत है।','This is an indication of Brahman: as a flash of lightning appears, and as the eye blinks. This is the illustration with reference to the divine realm.'),
      (4,5,'अथाध्यात्मम् । यदेतद्गच्छतीव च मनः । अनेन चैतदुपस्मरत्यभीक्ष्णं संकल्पः ॥','athādhyātmam । yadetadgacchatīva ca manaḥ । anena caitadupasmaratyabhīkṣṇaṃ saṃkalpaḥ ॥','अब आत्मिक संदर्भ में: मन जिस सत्य की ओर मानो बार-बार जाता है, और जिसके द्वारा उसका निरन्तर स्मरण तथा संकल्प होता है—वह भी ब्रह्म का संकेत है।','Now the indication with reference to the inner self: the reality toward which the mind seems continually to move, and through which it repeatedly remembers and forms intentions.'),
      (4,6,'तद्ध ह तद्वनं नाम । तद्वनमित्युपासितव्यम् । स य एतदेवं वेद । अभि हैनं सर्वाणि भूतानि संवाञ्छन्ति ॥','taddha tadvanaṃ nāma । tadvanamityupāsitavyam । sa ya etadevaṃ veda । abhi hainaṃ sarvāṇi bhūtāni saṃvāñchanti ॥','उसका नाम तद्वन है; इसलिए उसकी उपासना ‘तद्वन’ के रूप में करनी चाहिए। जो इसे इस प्रकार जानता है, उसके प्रति सभी प्राणी अनुराग रखते हैं।','That Brahman is called Tadvanam, the One worthy of love. It should be contemplated as Tadvanam. All beings cherish the person who knows it in this way.'),
      (4,7,'उपनिषदं भो ब्रूहीति । उक्ता त उपनिषत् । ब्राह्मीं वाव त उपनिषदमब्रूमेति ॥','upaniṣadaṃ bho brūhīti । uktā ta upaniṣat । brāhmīṃ vāva ta upaniṣadamabrūmeti ॥','शिष्य ने कहा, “भगवन्, मुझे उपनिषद् का उपदेश दीजिए।” उत्तर मिला, “तुम्हें उपनिषद् बता दी गई है। हमने तुम्हें निश्चय ही ब्रह्मविद्या का उपदेश दिया है।”','The student said, “Revered teacher, explain the Upanishad to me.” The reply was, “The Upanishad has been explained to you. We have indeed taught you the knowledge of Brahman.”'),
      (4,8,'तस्यै तपो दमः कर्मेति प्रतिष्ठा । वेदाः सर्वाङ्गानि सत्यमायतनम् ॥','tasyai tapo damaḥ karmeti pratiṣṭhā । vedāḥ sarvāṅgāni satyamāyatanam ॥','उस ब्रह्मविद्या की प्रतिष्ठा तप, इन्द्रिय-संयम और कर्तव्य-कर्म में है। वेद और उनके सभी अंग उसके सहायक हैं; सत्य उसका आधार है।','Its foundation is austerity, self-restraint and right action. The Vedas and all their limbs are its supports; truth is its abode.'),
      (4,9,'यो वा एतामेवं वेद । अपहत्य पाप्मानमनन्ते स्वर्गे लोके ज्येये प्रतितिष्ठति प्रतितिष्ठति ॥','yo vā etāmevaṃ veda । apahatya pāpmānamanante svarge loke jyeye pratitiṣṭhati pratitiṣṭhati ॥','जो इस उपनिषद् को इस प्रकार जानता है, वह पापों से मुक्त होकर अनन्त, श्रेष्ठ और दिव्य अवस्था में प्रतिष्ठित होता है—निश्चय ही प्रतिष्ठित होता है।','Whoever knows this Upanishad in this way is freed from evil and becomes firmly established in the infinite, exalted and heavenly state—indeed, firmly established.')
    ) AS x(khanda_no, verse_number, sanskrit, transliteration, hindi, english)
  LOOP
    SELECT id INTO v_section_id
    FROM text_sections
    WHERE scripture_id = v_scripture_id
      AND parent_section_id = v_root_id
      AND section_number = r.khanda_no
      AND section_type = 'khanda'
    LIMIT 1;

    SELECT id INTO v_verse_id
    FROM verses
    WHERE section_id = v_section_id
      AND verse_number::text = r.verse_number::text
    LIMIT 1;

    IF v_verse_id IS NULL THEN
      INSERT INTO verses (section_id, verse_number, sanskrit, transliteration, status)
      VALUES (v_section_id, r.verse_number, r.sanskrit, r.transliteration, 'published')
      RETURNING id INTO v_verse_id;
    ELSE
      UPDATE verses
      SET sanskrit = r.sanskrit,
          transliteration = r.transliteration,
          status = 'published'
      WHERE id = v_verse_id;
    END IF;

    IF NOT EXISTS (SELECT 1 FROM translations WHERE verse_id = v_verse_id AND lower(language) = 'hindi') THEN
      INSERT INTO translations (verse_id, language, translation) VALUES (v_verse_id, 'hindi', r.hindi);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM translations WHERE verse_id = v_verse_id AND lower(language) = 'english') THEN
      INSERT INTO translations (verse_id, language, translation) VALUES (v_verse_id, 'english', r.english);
    END IF;
  END LOOP;
END
$kena$;
