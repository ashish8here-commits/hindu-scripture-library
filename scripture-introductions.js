// Scripture-specific editorial introductions for DharmaJnana.
// Keys are catalogue display names. These records are independent of publication status.
const introductions = {
  "Yajurveda": {
    kind:"Veda",
    overview:"The Yajurveda is the Veda most directly concerned with the liturgical language and procedures of yajña. Its mantras accompany ritual acts, offerings and priestly functions, linking sacred speech with carefully ordered performance.",
    structure:"It survives in two major textual traditions: the Śukla (White) Yajurveda, represented principally by the Vājasaneyi Saṃhitā, and the Kṛṣṇa (Black) Yajurveda, represented by recensions such as the Taittirīya, Maitrāyaṇī, Kāṭhaka and Kapiṣṭhala-Kāṭha Saṃhitās. The arrangement and relation of mantra and explanatory prose differ between these traditions.",
    themes:"Its central concerns include the meaning and ordering of sacrifice, the relation between mantra and action, consecration, offerings, cosmic correspondences and the responsibilities of ritual specialists. Its associated Brāhmaṇa and Āraṇyaka literature also develops symbolic and contemplative readings of ritual.",
    significance:"The Yajurveda is indispensable for understanding Vedic ritual culture and the later development of Mīmāṃsā, ritual exegesis and Vedic liturgical practice. Its two broad recensional families should not be treated as interchangeable editions."
  },
  "Samaveda": {
    kind:"Veda",
    overview:"The Sāmaveda is the Veda of sung chants. It takes many verses also known from the Ṛgveda and arranges them for melodic performance in the Soma sacrifice, transforming inherited verse into a specialised liturgical and musical tradition.",
    structure:"Its best-known organisation includes the Pūrvārcika and Uttarārcika in the Kauthuma tradition, alongside other recensions such as Rāṇāyanīya and Jaiminīya. The Sāmaveda also preserves materials and notation connected with the performance of sāman chants.",
    themes:"The text foregrounds sacred sound, melody, disciplined recitation, ritual sequence and the relationship between poetic words and musical elaboration. Its mantras are not simply a second anthology of hymns; their selection and arrangement serve particular ritual performances.",
    significance:"The Sāmaveda is a foundational source for the history of Indian music and Vedic chant. Its living oral traditions preserve sophisticated methods of melodic transmission and demonstrate how sound itself functions as a ritual medium."
  },
  "Atharvaveda": {
    kind:"Veda",
    overview:"The Atharvaveda presents a wide-ranging collection of hymns, prayers, spells, blessings and reflections concerned with individual and communal life. Alongside royal and domestic rites, it addresses healing, protection, prosperity, social order and questions about the cosmos.",
    structure:"Two principal recensional traditions are known: Śaunaka and Paippalāda. The Śaunaka Saṃhitā is arranged in twenty kāṇḍas, with hymns of differing lengths and genres. The Paippalāda recension preserves a distinct textual form and is important for comparative study.",
    themes:"Its subjects include healing plants, illness, household welfare, love and conflict, kingship, protection, death, creation and the nature of reality. The collection combines practical ritual concerns with speculative hymns, so it cannot be reduced to a book of charms.",
    significance:"The Atharvaveda broadens our understanding of Vedic religious life beyond the large śrauta sacrifice. It is also important for the history of healing traditions, royal ritual, domestic religion and early Indian cosmological thought."
  },
  "Isha Upanishad": {
    kind:"Upanishad",
    overview:"The Īśā or Īśāvāsya Upaniṣad is a brief but philosophically dense text opening with the vision that the whole world is pervaded by the Lord. It explores how renunciation, responsible action, knowledge and insight into the Self may be understood together.",
    structure:"The received text consists of eighteen mantras and is associated with the Śukla Yajurveda. Its compact sequence moves from the all-pervading principle and disciplined enjoyment to action, the nature of the Self, and paired reflections on knowledge and ignorance.",
    themes:"Its central tensions include action and renunciation, the one Self and the changing world, knowledge and ignorance, and the relation between worldly life and liberation. Its verses have received influential but differing interpretations in Vedānta traditions.",
    significance:"The Īśā Upaniṣad is often read as a concise statement of the challenge of living in the world without possessiveness. Its brevity makes close attention to each mantra and to the commentarial tradition especially important."
  },
  "Kena Upanishad": {
    kind:"Upanishad",
    overview:"The Kena Upaniṣad begins by asking what power directs the mind, breath, speech, sight and hearing. Rather than defining ultimate reality as an object of ordinary knowledge, it points toward the principle by which all faculties function.",
    structure:"It has four sections: the first two present the inquiry into Brahman and the limits of conceptual knowing; the latter two narrate the encounter of the gods with a mysterious Yakṣa and the revelation given by Umā Haimavatī.",
    themes:"The text examines Brahman as the ground of cognition, the inadequacy of pride in acquired power, and the difference between knowing about something and realising the basis of knowledge. The story of Agni, Vāyu and Indra dramatises divine dependence on a reality beyond them.",
    significance:"The Kena is central to Upaniṣadic discussions of consciousness and knowledge. Śaṅkara's commentary and other interpretive traditions show how its paradoxical formulations can support different accounts of Brahman and spiritual realisation."
  },
  "Katha Upanishad": {
    kind:"Upanishad",
    overview:"The Kaṭha Upaniṣad frames its teaching through the story of the young Naciketas, who approaches Yama, the lord of death, seeking knowledge that ordinary life cannot provide. Their dialogue turns a narrative of a death-gift into a sustained inquiry into the Self and liberation.",
    structure:"The text is arranged in two adhyāyas, each divided into three vallīs. Its teaching unfolds through Yama's tests and instruction, the distinction between śreyas and preyas, the image of the chariot, and the teaching of the imperishable Ātman.",
    themes:"Major ideas include the choice between the good and the merely pleasant, disciplined control of the senses, the relation of the individual Self to ultimate reality, the nature of death, and the path beyond rebirth. The chariot metaphor explains the roles of body, senses, mind, intellect and Self.",
    significance:"The Kaṭha is among the most influential sources for later Hindu reflections on death, self-mastery and liberation. Its memorable narrative and metaphors have made it central to both philosophical study and popular spiritual teaching."
  },
  "Prashna Upanishad": {
    kind:"Upanishad",
    overview:"The Praśna Upaniṣad organises its teaching around six questions asked by six seekers who approach the sage Pippalāda. The questions concern the origin of beings, the powers sustaining life, prāṇa, waking and dream, the sacred syllable Om, and the person with sixteen parts.",
    structure:"Its six praśnas form six connected instructional units. Each begins with a question and receives a response that introduces a progressively more detailed account of cosmic and human life.",
    themes:"The text explores creation, the primacy and functions of prāṇa, the senses and their governing powers, the states of consciousness, the meditative significance of Om and the relation between the human person and the cosmic order.",
    significance:"The Praśna is valuable for its dialogical method: foundational doctrines are introduced through carefully framed questions. It is an important source for the Upaniṣadic development of prāṇa theory and contemplative practice."
  },
  "Mundaka Upanishad": {
    kind:"Upanishad",
    overview:"The Muṇḍaka Upaniṣad distinguishes higher knowledge, through which the imperishable is known, from lower forms of learning that include the Vedas and their auxiliary disciplines. It asks what knowledge makes all other knowledge intelligible.",
    structure:"It contains three muṇḍakas, each divided into two khaṇḍas. Its teaching moves from the two kinds of knowledge to the limits of ritual reward, the image of two birds on one tree, and the means of realising the imperishable Brahman.",
    themes:"Its central subjects include the distinction between higher and lower knowledge, the imperishable source of the world, the limits of action performed for reward, the relation of individual and supreme Self, and the disciplined pursuit of truth.",
    significance:"The Muṇḍaka is a major text for the knowledge-centred strand of Upaniṣadic thought. Its images, especially the two birds and the teaching of the imperishable, have had a lasting influence on Vedānta."
  },
  "Mandukya Upanishad": {
    kind:"Upanishad",
    overview:"The Māṇḍūkya Upaniṣad is a remarkably concise analysis of Om and the four pādas of the Self. It examines waking, dreaming and deep sleep before pointing to turīya, the non-dual reality that is not limited to any ordinary state of experience.",
    structure:"Its twelve mantras connect the syllable Om—A, U and M, together with its measureless aspect—to the states of consciousness and the Self. Gauḍapāda's Māṇḍūkya Kārikā, traditionally studied with it, develops an extensive non-dual analysis.",
    themes:"The text concerns consciousness, the structure of experience, the symbolic and contemplative meaning of Om, and the distinction between changing states and the underlying reality. Its description of turīya resists treating the ultimate as merely a fourth passing state.",
    significance:"The Māṇḍūkya is foundational for Advaita Vedānta, especially when read with Gauḍapāda's Kārikā and Śaṅkara's commentary. Its compactness should not obscure the depth of its philosophical argument."
  },
  "Taittiriya Upanishad": {
    kind:"Upanishad",
    overview:"The Taittirīya Upaniṣad combines instruction in Vedic recitation and conduct with profound teaching on the human person, bliss and Brahman. It is especially known for the five kośas and the inquiry into the source from which beings arise.",
    structure:"It has three vallīs: Śikṣāvallī, which treats phonetics, recitation and ethical instruction; Brahmānandavallī, which presents the fivefold analysis of the person and the inquiry into Brahman; and Bhṛguvallī, where Bhṛgu investigates Brahman through successive contemplations.",
    themes:"Its teachings include disciplined learning, truthfulness, duty, hospitality, the layers of embodied experience, the nature of bliss and the recognition of Brahman as the origin, sustenance and dissolution of beings.",
    significance:"The text is important both for Vedic educational ideals and for Vedāntic reflection on the person and ultimate reality. Its closing instructions to the departing student remain influential in discussions of ethical life."
  },
  "Aitareya Upanishad": {
    kind:"Upanishad",
    overview:"The Aitareya Upaniṣad presents a cosmological account of manifestation and the emergence of the faculties, then turns to the question of the Self as the deepest principle of human existence. Its famous mahāvākya is Prajñānam Brahma—consciousness is Brahman.",
    structure:"It is commonly arranged in three chapters. The first narrates the emergence of the worlds, guardians and faculties; the later chapters examine birth, the continuity of the Self and the recognition of consciousness as ultimate reality.",
    themes:"Its concerns include creation, the relation between cosmic and human structures, the role of consciousness, the stages of embodied existence and the identity of the deepest Self with Brahman.",
    significance:"The Aitareya is a key text of the Ṛgvedic Upaniṣadic tradition and an important source for the consciousness-centred interpretation of Brahman in Vedānta."
  },
  "Chandogya Upanishad": {
    kind:"Upanishad",
    overview:"The Chāndogya Upaniṣad is an extensive prose Upaniṣad associated with the Sāmaveda. It develops ritual symbolism, meditation, cosmology, ethical instruction and teachings on the Self through a series of dialogues and contemplative explanations.",
    structure:"Its eight prapāṭhakas contain many khaṇḍas. Important episodes include the instruction of Uddālaka Āruṇi to Śvetaketu, the teaching of 'tat tvam asi', the story of Satyakāma Jābāla, and the dialogues concerning meditation, Om and the nature of reality.",
    themes:"The text explores the sacred syllable Om, the inner meaning of ritual, the relation of macrocosm and microcosm, truthfulness, the Self, the subtle essence of existence and the path beyond limited forms of knowledge.",
    significance:"The Chāndogya is one of the principal sources for Vedānta and for the history of early Indian contemplative thought. Its many independent dialogues should be read in their own contexts rather than flattened into one formula."
  },
  "Brihadaranyaka Upanishad": {
    kind:"Upanishad",
    overview:"The Bṛhadāraṇyaka Upaniṣad is one of the oldest and most extensive Upaniṣads. It brings together ritual reinterpretation, philosophical debate and radical inquiry into the Self, Brahman, death, desire and liberation.",
    structure:"It is organised into six adhyāyas, commonly grouped into three kāṇḍas: Madhu, Yājñavalkya and Khila. Its celebrated passages include the dialogues of Yājñavalkya with Maitreyī and Gārgī, the neti neti teaching, and the instruction represented by 'da, da, da'.",
    themes:"Its major concerns are the Self as the ground of experience, the limits of objectifying knowledge, the relation between Ātman and Brahman, the nature of immortality, renunciation, and the transformation of Vedic ritual into philosophical inquiry.",
    significance:"The Bṛhadāraṇyaka is indispensable for understanding early Upaniṣadic metaphysics and the development of Vedānta. Its dialogues preserve some of the most searching philosophical debates in ancient Indian literature."
  },
  "Shvetashvatara Upanishad": {
    kind:"Upanishad",
    overview:"The Śvetāśvatara Upaniṣad explores the source and governance of the universe while giving a prominent place to Rudra, divine lordship, yoga and the relation between individual self and ultimate reality. It combines Upaniṣadic inquiry with theistic and devotional language.",
    structure:"It consists of six adhyāyas. The text moves from questions about causation and the governing principle to teachings on the divine, the imagery of the cosmic wheel, meditation, yoga and the nature of the supreme Lord.",
    themes:"Its subjects include Brahman, māyā and the wielder of māyā, Rudra and divine sovereignty, the relation of prakṛti and puruṣa, disciplined meditation, grace and liberation.",
    significance:"The Śvetāśvatara is important in the history of theistic Vedānta and Śaiva thought. Its verses have been interpreted in multiple ways, and its theological language should be studied alongside its philosophical arguments."
  },
  "Kaushitaki Upanishad": {
    kind:"Upanishad",
    overview:"The Kauṣītaki Upaniṣad, associated with the Ṛgveda, investigates prāṇa, consciousness and the journey of the person after death. Its dialogues use ritual and cosmological motifs to ask what truly sustains life and knowledge.",
    structure:"The text is commonly divided into four adhyāyas. It includes the dialogue of Bālākī Gārgya and Ajātaśatru, teachings on the primacy of prāṇa, and an account of the path taken by the knower after death.",
    themes:"It examines the relation between breath and consciousness, the limitations of identifying the Self with external powers, the knowledge of the person within, and the significance of insight for the destiny of the individual.",
    significance:"The Kauṣītaki provides a distinctive witness to early Upaniṣadic speculation and complements the better-known dialogues of the Bṛhadāraṇyaka and Chāndogya."
  },
  "Maitri Upanishad": {
    kind:"Upanishad",
    overview:"The Maitrī or Maitrāyaṇīya Upaniṣad is a later principal Upaniṣad that brings together teachings on the Self, mind, time, the guṇas, yoga and liberation. Its layered form reflects the interaction of older Upaniṣadic ideas with developing philosophical and yogic currents.",
    structure:"It is arranged in prapāṭhakas, with the received text often presented in seven chapters. Its dialogues include instruction on the nature of the Self, the movements of mind and the disciplines of yoga.",
    themes:"Its major topics include the distinction between the changing and the imperishable, the power of mind and desire, the three guṇas, the symbolism of time, meditation and the means of release from saṃsāra.",
    significance:"The Maitrī is valuable for tracing connections between Upaniṣadic speculation, early yoga and later Sāṃkhya-like categories. Its composite character makes textual history especially relevant to its study."
  },
  "Ramayana": {
    kind:"Itihāsa",
    overview:"The Vālmīki Rāmāyaṇa narrates the life of Rāma, his exile, Sītā's abduction, the alliance with Sugrīva and Hanumān, the war in Laṅkā and the return to Ayodhyā. It is both an epic narrative and a sustained exploration of conduct, duty, loyalty and kingship.",
    structure:"The received Sanskrit epic is organised into seven kāṇḍas: Bāla, Ayodhyā, Araṇya, Kiṣkindhā, Sundara, Yuddha and Uttara. The textual history and status of the Uttarakāṇḍa, as well as variations across recensions, are subjects of scholarly discussion.",
    themes:"The epic examines dharma under conflicting obligations, the responsibilities of rulers, marital and familial bonds, friendship, devotion, the use of power and the consequences of moral choices. Rāma, Sītā, Lakṣmaṇa, Bharata and Hanumān have inspired diverse religious and literary interpretations.",
    significance:"The Rāmāyaṇa has shaped performance, art, language and devotional life across South and Southeast Asia. The Sanskrit text is one part of a much wider Rāmāyaṇa tradition, whose regional retellings should be recognised in their own right."
  },
  "Mahabharata": {
    kind:"Itihāsa",
    overview:"The Mahābhārata tells the story of the Kuru dynasty and the conflict between the Pāṇḍavas and Kauravas, culminating in the war at Kurukṣetra. Its narrative repeatedly tests the meaning of dharma in situations where duties collide and certainty is difficult.",
    structure:"The extensive Sanskrit epic is traditionally divided into eighteen parvas, followed by the Harivaṃśa as a related supplement. Embedded within its narrative are major works and teachings, including the Bhagavad Gītā, the Nārāyaṇīya, the teachings of Bhīṣma and the stories of Nala and Sāvitrī.",
    themes:"Its concerns include kingship, law, kinship, justice, violence, fate, human agency, renunciation, devotion and liberation. The epic's recurring question—what is dharma?—is complicated by competing obligations and the consequences of action.",
    significance:"The Mahābhārata is a vast source for Hindu ethical, political, philosophical and narrative traditions. Its claim to encompass the complexities of human life is reflected in its multiple voices and sometimes unresolved moral dilemmas."
  },
  "Bhagavad Gita": {
    kind:"Philosophical dialogue",
    overview:"The Bhagavad Gītā is a dialogue between Kṛṣṇa and Arjuna on the battlefield of Kurukṣetra. Faced with the moral crisis of fighting his kin and teachers, Arjuna receives instruction on the Self, duty, disciplined action, knowledge, meditation, devotion and divine reality.",
    structure:"The Gītā forms part of the Bhīṣma Parva of the Mahābhārata and contains eighteen chapters. Its teachings are often studied through the interwoven paths of karma-yoga, jñāna-yoga, dhyāna-yoga and bhakti-yoga, though the text does not reduce neatly to a single exclusive method.",
    themes:"The dialogue addresses the imperishable Self, svadharma, action without attachment to its fruits, the discipline of mind, the three guṇas, divine manifestation, the cosmic form, devotion and surrender. Its teaching responds to Arjuna's concrete ethical crisis rather than presenting detached abstractions alone.",
    significance:"The Gītā has become one of the most influential texts in Hindu philosophy and practice. Śaṅkara, Rāmānuja, Madhva and many later thinkers interpret its relationship between knowledge, action and devotion in distinct ways."
  },
  "Manusmriti": {
    kind:"Dharmashastra",
    overview:"The Mānavadharmaśāstra, commonly called Manusmṛti, is an influential Sanskrit Dharmaśāstra that presents a systematic account of dharma, social order, life stages, kingship, legal procedure, penance and ritual duties. It is a prescriptive normative text, not a neutral description of how all communities lived.",
    structure:"The received work is arranged in twelve chapters. It begins with cosmological and social origins, then treats education and household life, social duties, kingship and adjudication, rules of conduct, penances and the consequences of action.",
    themes:"Its subjects include varṇa and āśrama, household obligations, purity, inheritance, royal justice, legal evidence, punishment, expiation and rebirth. Its prescriptions have been debated, applied selectively and interpreted differently across historical periods.",
    significance:"The Manusmṛti is important for the history of Dharmaśāstra and the study of normative social thought. It must be read critically in its textual and historical context, distinguishing its prescriptions from actual social practice and from the full diversity of Hindu traditions."
  },
  "Yajnavalkya Smriti": {
    kind:"Dharmashastra",
    overview:"The Yājñavalkya Smṛti is a major Dharmaśāstra known for its concise and influential treatment of conduct, legal procedure and expiation. Its organisation and legal discussions became especially important in later Hindu jurisprudence.",
    structure:"It is divided into three kāṇḍas: Ācāra, Vyavahāra and Prāyaścitta. These address personal and social conduct, courts and legal disputes, and penances or purification.",
    themes:"The work treats duties and rites, inheritance, property, evidence, witnesses, judicial procedure, punishment, ascetic discipline and expiation. Its legal material is more systematically arranged than that of some earlier Dharmaśāstra texts.",
    significance:"The Yājñavalkya Smṛti became a foundational source for later commentaries, especially Vijñāneśvara's Mitākṣarā. Its influence on legal traditions makes it central to the historical study of Hindu law."
  },
  "Narada Smriti": {
    kind:"Dharmashastra",
    overview:"The Nārada Smṛti is distinctive among Dharmaśāstra works for its strong concentration on vyavahāra, the adjudication of legal disputes. It offers a detailed window into classical Indian ideas about courts, evidence, property and legal procedure.",
    structure:"Unlike broad works that devote extensive space to ritual and life-cycle duties, the Nārada text is organised principally around legal titles and judicial process. Its received recensions and relationship to other Dharmaśāstra materials require attention in textual study.",
    themes:"It discusses debts, deposits, partnerships, boundary disputes, inheritance, contracts, theft, violence, witnesses, documents and the king's role as judge. These are normative legal categories, not a complete record of actual legal practice.",
    significance:"The Nārada Smṛti is a key source for the history of Hindu jurisprudence and comparative legal history. Its specialised focus makes it particularly useful alongside the Manusmṛti and Yājñavalkya Smṛti."
  },
  "Parashara Smriti": {
    kind:"Dharmashastra",
    overview:"The Parāśara Smṛti is a Dharmaśāstra traditionally associated with the sage Parāśara and especially known for teachings on dharma in the Kali age. Its authority and scope have been discussed in later legal and religious traditions.",
    structure:"The text is transmitted in chapters dealing with duties, conduct, ritual observances, life stages, purity and expiation. Its received form and the attribution to Parāśara belong to a broader history of Dharmaśāstra transmission.",
    themes:"It addresses household duties, social and ritual conduct, purification, penances and the adaptation of religious obligations to the conditions of the age. Later traditions have particularly cited it in discussions of Kali-yuga dharma.",
    significance:"The Parāśara Smṛti illustrates how Dharmaśāstra traditions interpreted and re-articulated duty for changing historical conditions. Its prescriptions should be read alongside other smṛtis and their commentarial reception."
  },
  "Yoga Sutras of Patanjali": {
    kind:"Yoga philosophy",
    overview:"Patañjali's Yoga Sūtras present a concise and systematic account of yoga as the discipline of stilling the fluctuations of the mind. The text describes the obstacles to meditative absorption and a path of ethical discipline, concentration and discriminative insight.",
    structure:"The work has four pādas: Samādhi, Sādhana, Vibhūti and Kaivalya. It sets out the definition of yoga, the eight limbs, forms of practice, extraordinary attainments and the final independence of puruṣa.",
    themes:"Its central concepts include citta-vṛtti-nirodha, abhyāsa and vairāgya, kleśas, karma, īśvara-praṇidhāna, the aṣṭāṅga path and viveka-khyāti. The text's metaphysical framework is closely related to classical Sāṃkhya, though the precise relationship is debated.",
    significance:"The Yoga Sūtras became a foundational source for classical Yoga darśana and later yoga commentaries. They should be distinguished from modern postural yoga, which represents a much later and diverse set of developments."
  },
  "Brahma Sutras": {
    kind:"Vedanta",
    overview:"The Brahma Sūtras, traditionally attributed to Bādarāyaṇa, organise and examine the Upaniṣadic teachings concerning Brahman. They address apparent contradictions among scriptural passages and establish arguments about the nature of ultimate reality and liberation.",
    structure:"The work is divided into four adhyāyas, each containing four pādas. Its aphoristic statements are extremely compressed and are understood through commentaries that identify the opponent's view, the scriptural passage and the conclusion.",
    themes:"Its discussions include the source of the world, the unity and interpretation of Upaniṣadic teaching, the status of the individual self, meditation, the means to liberation and the relation between Brahman and the manifested universe.",
    significance:"The Brahma Sūtras are one of the three foundational prasthānas of Vedānta, alongside the Upaniṣads and Bhagavad Gītā. Advaita, Viśiṣṭādvaita, Dvaita and other Vedānta schools develop distinct systems through their commentaries on this text."
  },
  "Nyaya": {
    kind:"Darshana",
    overview:"Nyāya is the Indian philosophical tradition centred on valid knowledge, reasoning and debate. Its foundational concern is how reliable cognition is established and how error can be removed through disciplined inquiry.",
    structure:"The classical system is grounded in the Nyāya Sūtras attributed to Akṣapāda Gautama. Its sixteen categories include means of knowledge, objects of knowledge, doubt, purpose, examples, reasoning, debate, fallacies and the conditions of liberation.",
    themes:"Nyāya examines perception, inference, comparison and testimony; the structure of argument; sources of error; the reality of the self; and the role of reasoning in overcoming suffering. Later Nyāya develops sophisticated theories of language, logic and epistemology.",
    significance:"Nyāya shaped Indian traditions of logic and philosophical debate and interacted extensively with Buddhist, Jain, Mīmāṃsā and Vedānta thinkers. Its methods remain essential for understanding classical Indian argumentation."
  },
  "Vaisheshika": {
    kind:"Darshana",
    overview:"Vaiśeṣika is a realist philosophical system traditionally associated with Kaṇāda. It seeks to explain the world by analysing the basic kinds of entities and relations that make up reality.",
    structure:"Its foundational text is the Vaiśeṣika Sūtra. The system classifies reality through categories such as substance, quality, motion, universal, particularity and inherence; later accounts add absence as a further category.",
    themes:"Vaiśeṣika investigates atoms, substances, qualities, causation, universals, particularity, the self and the conditions of knowledge. Its atomism is a philosophical theory of material constitution, not modern physical science.",
    significance:"Vaiśeṣika developed in close intellectual exchange with Nyāya, eventually forming a combined Nyāya-Vaiśeṣika tradition. It is a major source for classical Indian metaphysics and theories of natural kinds."
  },
  "Samkhya": {
    kind:"Darshana",
    overview:"Sāṃkhya is a philosophical system that explains experience and liberation through the distinction between conscious puruṣa and the evolving material principle prakṛti. It offers one of India's most influential analyses of the constituents and processes of nature.",
    structure:"The classical formulation is preserved especially in Īśvarakṛṣṇa's Sāṃkhyakārikā, while the tradition also has an earlier sūtra literature. Its account enumerates twenty-five tattvas, from prakṛti and its evolutes to the many puruṣas.",
    themes:"The system explains the guṇas, intellect, ego, mind, senses, subtle and gross elements, bondage through misidentification, and liberation through discriminative knowledge. Classical Sāṃkhya is generally non-theistic in its explanatory structure.",
    significance:"Sāṃkhya deeply influenced Yoga, Purāṇic cosmology, Ayurveda and Vedāntic debate. Its distinction between consciousness and material nature remains central to many Hindu philosophical discussions."
  },
  "Yoga": {
    kind:"Darshana",
    overview:"The Yoga darśana is a classical philosophical discipline concerned with the transformation of consciousness and the attainment of kaivalya. In its Pātañjala form it shares much of Sāṃkhya's metaphysical vocabulary while giving special importance to disciplined practice and īśvara.",
    structure:"Its principal source is the Yoga Sūtras, traditionally arranged into four pādas. The system explains mental fluctuations, afflictions, meditative discipline, the eight limbs of yoga and discriminative liberation.",
    themes:"Ethical restraints and observances, posture, breath regulation, withdrawal, concentration, meditation and samādhi form the eight limbs. Practice and dispassion are presented as complementary means for steadying the mind.",
    significance:"Yoga is both a darśana and a broad family of practices that developed in many settings. The classical system should be studied in its own philosophical context rather than equated with any one modern yoga movement."
  },
  "Purva Mimamsa": {
    kind:"Darshana",
    overview:"Pūrva Mīmāṃsā is the philosophical tradition devoted to interpreting the Vedic injunctions and explaining the authority and efficacy of dharma. It asks how duty is known when its results may not be directly observable.",
    structure:"Its foundational text is Jaimini's Mīmāṃsā Sūtra, interpreted through a rich commentarial tradition including Śabara, Kumārila and Prabhākara. The system develops rules for interpreting sentences, injunctions, ritual relations and conflicting passages.",
    themes:"Key issues include the authorlessness and authority of the Veda, the nature of duty, the meaning of ritual language, apūrva, valid cognition and the interpretation of injunctions. Different Mīmāṃsā subtraditions disagree on important epistemological questions.",
    significance:"Mīmāṃsā made major contributions to Sanskrit hermeneutics, philosophy of language, epistemology and theories of obligation. Its interpretive methods influenced many later Indian intellectual disciplines."
  },
  "Vedanta": {
    kind:"Darshana",
    overview:"Vedānta is a family of philosophical traditions grounded in the Upaniṣads, Bhagavad Gītā and Brahma Sūtras. Its schools investigate Brahman, the individual self, the world, knowledge, devotion and liberation, but do not agree on a single interpretation of these relations.",
    structure:"The three foundational textual sources are known as the prasthāna-traya. Major Vedānta traditions include Advaita, Viśiṣṭādvaita, Dvaita, Bhedābheda, Śuddhādvaita and Dvaitādvaita, each developed through distinctive teachers and commentaries.",
    themes:"Debates concern whether Brahman is qualified or without attributes, whether the world is real and in what sense, the relation between jīva and Brahman, the role of grace, devotion, knowledge and action, and the nature of mokṣa.",
    significance:"Vedānta has shaped Hindu theology, metaphysics, devotional practice and modern presentations of Indian philosophy. A responsible introduction must identify the particular school rather than present one school's doctrine as the whole of Vedānta."
  },
  "Shiksha": {
    kind:"Vedanga",
    overview:"Śikṣā is the Vedic discipline of phonetics and recitation. It preserves the precise articulation, accent, quantity and sound-patterns required for transmitting Vedic texts orally.",
    structure:"Śikṣā materials occur in prose and metrical treatises, including prātiśākhyas and independent Śikṣā texts. They analyse sounds, place and manner of articulation, accents, syllables, duration and rules of connected recitation.",
    themes:"Its concerns include varṇa, svara, mātrā, balam, sāma and santāna—the elements traditionally used to describe correct sound and recitation. Different Vedic śākhās preserve their own phonetic conventions.",
    significance:"Śikṣā is fundamental to the extraordinary precision of Vedic oral transmission. It is also a major source for historical phonetics and the study of Sanskrit sound."
  },
  "Vyakarana": {
    kind:"Vedanga",
    overview:"Vyākaraṇa is the discipline of grammar, concerned with the analysis and correct formation of words. In the Sanskrit tradition it is not merely a practical language manual but a rigorous inquiry into linguistic structure and meaning.",
    structure:"Its most influential foundation is Pāṇini's Aṣṭādhyāyī, a compact system of rules supplemented by the Dhātupāṭha and Gaṇapāṭha. Kātyāyana's Vārttikas and Patañjali's Mahābhāṣya form central layers of its interpretive tradition.",
    themes:"The discipline analyses roots, affixes, compounds, sound changes, derivation and grammatical relations. Later grammarians also debate the relation between word, sentence, meaning and cognition.",
    significance:"Sanskrit grammar became one of the most sophisticated linguistic sciences of the premodern world. Its methods shaped education, textual interpretation, philosophy of language and the preservation of Sanskrit literature."
  },
  "Chandas": {
    kind:"Vedanga",
    overview:"Chandas is the study of metre, especially the metres used in Vedic and Sanskrit poetry. It explains how syllable-count, syllabic weight and rhythmic arrangement structure sacred and literary verse.",
    structure:"Vedic metres include Gāyatrī, Uṣṇih, Anuṣṭubh, Bṛhatī, Paṅkti, Triṣṭubh and Jagatī. Later Sanskrit prosody develops extensive systems for classifying syllabic and moraic metres.",
    themes:"Chandas examines the relation of sound, rhythm, poetic form and recitation. Vedic metre is also relevant to textual criticism because metrical patterns can help identify irregularities and variant readings.",
    significance:"The discipline is essential for reading Vedic hymns accurately and understanding Sanskrit kāvya. Piṅgala's prosodic tradition also developed mathematical techniques for enumerating metrical patterns."
  },
  "Nirukta": {
    kind:"Vedanga",
    overview:"Nirukta is the discipline of etymological explanation, especially of difficult and archaic Vedic words. Yāska's Nirukta seeks to clarify vocabulary whose meaning may no longer be transparent to later readers.",
    structure:"The work is closely connected with the Nighaṇṭu, a traditional collection of Vedic words arranged in thematic lists. Yāska's explanations classify words and discuss competing interpretations and derivations.",
    themes:"Its concerns include semantic change, roots, derivation, contextual interpretation, names of deities and the relationship between language and ritual meaning. Yāska also preserves early debates about whether words are primary or derived.",
    significance:"Nirukta is foundational for the history of Indian semantics and Vedic exegesis. Its methods provide an important counterpoint to modern historical linguistics and should be assessed within their own intellectual framework."
  },
  "Jyotisha": {
    kind:"Vedanga",
    overview:"Vedāṅga Jyotiṣa is the calendrical and astronomical discipline developed to determine appropriate times for Vedic rites. Its earliest layer is concerned primarily with tracking lunar and solar cycles and coordinating ritual calendars.",
    structure:"The tradition is associated with short recensional texts attributed to Lagadha, commonly known as Ṛgveda Jyotiṣa and Yajurveda Jyotiṣa. Later Indian jyotiṣa expanded into mathematical astronomy, calendrics and astrology, which should be distinguished from this early Vedāṅga function.",
    themes:"Its early concerns include tithi, nakṣatra, seasons, solstices, intercalation and the calculation of ritual time. The system reflects observational and computational methods suited to coordinating a luni-solar calendar.",
    significance:"Vedāṅga Jyotiṣa is an important early witness to Indian calendrical science. It should not be conflated with the much later and broader traditions of horoscopy and mathematical astronomy."
  },
  "Kalpa": {
    kind:"Vedanga",
    overview:"Kalpa is the Vedāṅga concerned with the practical procedures of Vedic ritual and prescribed conduct. Its sūtra literature translates ritual knowledge into concise instructions for priests, householders and students.",
    structure:"Kalpa literature includes Śrauta Sūtras for large public sacrifices, Gṛhya Sūtras for domestic rites, Dharma Sūtras for norms of conduct and Śulba Sūtras for the geometry of altar construction.",
    themes:"Its subjects range from the sequence and materials of sacrifice to rites of passage, household observances, social duties and geometric rules for constructing ritual spaces. Texts are associated with particular Vedic schools.",
    significance:"Kalpa is a major source for reconstructing Vedic ritual, domestic religion and early normative traditions. Its Śulba literature is also important for the history of geometry in India."
  },
  "Ayurveda": {
    kind:"Upaveda",
    overview:"Āyurveda is the Indian knowledge tradition concerned with life, health, illness and therapeutic care. Its classical literature presents health as a balance involving bodily processes, diet, conduct, environment and mental well-being.",
    structure:"Major classical compendia include the Caraka Saṃhitā, Suśruta Saṃhitā and Aṣṭāṅgahṛdaya, alongside many later works and regional traditions. Their emphases differ, including internal medicine, surgery, diagnosis, pharmacology and preventive regimens.",
    themes:"Āyurvedic texts discuss doṣas, dhātus, malas, agni, digestion, constitution, causes of disease, clinical examination, medicines, surgery, diet and seasonal conduct. Their historical theories should be distinguished from contemporary biomedical evidence.",
    significance:"Āyurveda has had a long and diverse history in South Asian medicine. Its texts are important historical and cultural sources, while present-day medical decisions require evidence-based clinical assessment."
  },
  "Dhanurveda": {
    kind:"Upaveda",
    overview:"Dhanurveda is the traditional knowledge domain associated with warfare, archery, weapons, military discipline and the training of combatants. Its scope in later literature extends beyond the bow to broader martial and strategic knowledge.",
    structure:"Materials attributed to Dhanurveda occur in different textual settings, including treatises and sections of wider works. The tradition does not survive as one universally fixed canonical text with a single stable arrangement.",
    themes:"Its subjects include weapon classification, martial training, battlefield formations, warrior conduct, command, protection and the duties of rulers and soldiers. Accounts vary across periods and textual traditions.",
    significance:"Dhanurveda is useful for studying the intellectual and cultural history of warfare in India. Claims about particular techniques or antiquity should be tied to specific texts rather than assumed for the whole tradition."
  },
  "Gandharvaveda": {
    kind:"Upaveda",
    overview:"Gāndharvaveda is the traditional knowledge domain associated with music, singing, instrumental performance and dramatic or performative arts. It connects sound and performance with ritual, aesthetic experience and cultural learning.",
    structure:"Its knowledge is preserved across a range of works rather than one universally accepted surviving manual. Important related sources include the Nāṭyaśāstra and later treatises on music, performance, rāga and tāla.",
    themes:"The tradition explores melody, rhythm, voice, instruments, performance, aesthetic response and the relation between music and sacred or courtly settings.",
    significance:"Gāndharvaveda provides a traditional framework for understanding Indian music and performance as learned disciplines. Its historical development must be traced through specific treatises and regional performance lineages."
  },
  "Sthapatyaveda": {
    kind:"Upaveda",
    overview:"Sthāpatyaveda is the traditional knowledge domain associated with architecture, construction, spatial planning, sculpture and the design of built environments. It is often connected with vāstu and śilpa traditions.",
    structure:"Its materials are dispersed across vāstuśāstra, śilpaśāstra and architectural manuals, including works on temples, images, measurements and settlement planning. No single text exhausts the full range of the tradition.",
    themes:"Its subjects include site selection, orientation, proportion, measurement, materials, structural design, iconometry, temple plans and the relationship between built space and ritual use.",
    significance:"The tradition is essential for studying India's architectural and sculptural heritage. Specific prescriptions differ by region, period, building type and textual lineage."
  },
  "Shrauta Sutras": {
    kind:"Sutra literature",
    overview:"Śrauta Sūtras are procedural manuals for the large Vedic sacrifices performed with specialised priests and elaborate ritual arrangements. They preserve the ritual systems of particular Vedic schools in concise instructional form.",
    structure:"Each Śrauta Sūtra is affiliated with a śākhā and sets out the sequence, roles, recitations, implements and rules for rites such as the Agniṣṭoma and other Soma or fire sacrifices. The details differ between schools.",
    themes:"They address ritual precision, priestly coordination, offerings, altar construction, timing, mantras and the symbolic relations embedded in sacrifice.",
    significance:"Śrauta Sūtras are indispensable for reconstructing Vedic ritual practice and the relationship between Saṃhitā, Brāhmaṇa and later ritual traditions."
  },
  "Grihya Sutras": {
    kind:"Sutra literature",
    overview:"Gṛhya Sūtras describe domestic rites and household observances associated with particular Vedic schools. They document the ritual life of the householder beyond the large public sacrifices treated in Śrauta literature.",
    structure:"Their instructions cover saṃskāras and household ceremonies, including marriage, birth-related rites, initiation, daily offerings, seasonal observances and funerary practices. The sequence and details vary by school.",
    themes:"The texts connect family life, social continuity, ritual purity, ancestry and domestic responsibility with Vedic recitation and offering.",
    significance:"Gṛhya Sūtras are major sources for the history of household religion and life-cycle rituals in South Asia. Their prescriptions should be read as school-specific norms, not as a uniform account of every community."
  },
  "Dharma Sutras": {
    kind:"Sutra literature",
    overview:"Dharma Sūtras are early prose manuals that discuss dharma through rules concerning conduct, social obligations, life stages, legal matters and expiation. They are among the foundational sources for the later Dharmaśāstra tradition.",
    structure:"Important works include the Āpastamba, Gautama, Baudhāyana and Vasiṣṭha Dharma Sūtras. Their organisation and scope differ, and they are embedded in distinct Vedic school traditions.",
    themes:"They discuss student discipline, household duties, inheritance, social norms, kingship, judicial procedure, purity and penance. Their rules represent normative arguments that changed through commentary and historical practice.",
    significance:"Dharma Sūtras provide early evidence for the development of Indian legal and ethical thought. They must be compared with later smṛtis, commentaries, inscriptions and social histories."
  },
  "Shulba Sutras": {
    kind:"Sutra literature",
    overview:"Śulba Sūtras are technical appendices to Vedic ritual traditions that give rules for measuring and constructing sacrificial altars. Their practical geometry is expressed through procedures for transforming and laying out shapes.",
    structure:"Important Śulba texts are associated with Baudhāyana, Āpastamba, Kātyāyana and Mānava traditions. They contain construction rules, geometric relations and altar plans tied to particular ritual requirements.",
    themes:"Their subjects include measurement, diagonals, geometric transformations, area equivalence and the construction of complex altar forms. They preserve practical mathematical knowledge in a ritual setting.",
    significance:"Śulba Sūtras are central sources for the history of mathematics in India, including early geometric reasoning. Their achievements should be described from the actual procedures and texts rather than through anachronistic claims."
  },
  "Shaiva Agamas": {
    kind:"Agama",
    overview:"Śaiva Āgamas are authoritative scriptural corpora for diverse Śaiva traditions, especially temple worship, initiation, mantra, yoga and theological understanding of Śiva. They are not a single book but a family of texts with distinct lineages.",
    structure:"Different Śaiva schools preserve their own Āgamic collections and classifications. Many texts organise material around knowledge, yoga, ritual and conduct, while temple manuals elaborate installation, consecration and daily worship.",
    themes:"Their teachings include Śiva's nature, the status of the soul, bonds and liberation, initiation, mantra, image worship, temple architecture, ritual sequence and forms of yoga. Doctrines vary among Śaiva Siddhānta, non-dual Śaiva and other traditions.",
    significance:"The Āgamas are essential for understanding living Śaiva temple practice and theological traditions. They should be studied with attention to their specific school, recension and ritual lineage."
  },
  "Vaishnava Pancharatra Agamas": {
    kind:"Agama",
    overview:"The Pāñcarātra Āgamas are a major Vaiṣṇava scriptural tradition centred on Nārāyaṇa or Viṣṇu and the forms through which the divine is worshipped and approached. They provide theology as well as detailed systems of temple worship and initiation.",
    structure:"The corpus includes works such as the Sāttvata, Jayākhya and Pauṣkara Saṃhitās, alongside many other Saṃhitās. Texts vary in their treatment of cosmology, emanation, mantra, ritual and temple procedure.",
    themes:"Important concepts include the four vyūhas, divine manifestations, mantra, initiation, image consecration, daily worship, yoga and liberation. The relation between Pāñcarātra and other Vaiṣṇava traditions has been debated and developed over centuries.",
    significance:"Pāñcarātra literature has deeply influenced Vaiṣṇava theology and temple practice, particularly in Śrīvaiṣṇava and other traditions. Its texts remain important for understanding ritual worship as a complete theological discipline."
  },
  "Vaikhanasa Agamas": {
    kind:"Agama",
    overview:"The Vaikhānasa tradition is a Vaiṣṇava ritual and theological system especially associated with temple worship of Viṣṇu. It preserves a distinctive liturgical heritage and a strong connection between Vedic ritual identity and temple service.",
    structure:"Its literature includes the Vaikhānasa Kalpasūtra and later Saṃhitās and ritual manuals. These texts treat domestic and temple rites, icon installation, worship procedures and the qualifications and duties of officiants.",
    themes:"The tradition emphasises Viṣṇu worship, image-based ritual, purity, daily temple service, consecration and the disciplined duties of the archaka. Its ritual sequence differs in important respects from Pāñcarātra practice.",
    significance:"Vaikhānasa texts are important for the history and continuing practice of South Indian Vaiṣṇava temples. They should be distinguished from the Pāñcarātra Āgamas rather than grouped into one undifferentiated system."
  },
  "Shakta Tantras": {
    kind:"Tantra",
    overview:"Śākta Tantras are scriptural works of traditions that worship Śakti or the Goddess as supreme reality or the dynamic power of the divine. They encompass a wide range of ritual, mantra, yoga and theological systems.",
    structure:"The corpus includes diverse traditions and textual families, such as Śrīvidyā, Kālīkula and other regional and lineage-based systems. Texts may be organised as dialogues between the Goddess and Śiva and include ritual chapters, mantras and contemplative instructions.",
    themes:"Their subjects include the Goddess and her manifestations, mantra and yantra, initiation, pūjā, subtle-body practices, cosmology, liberation and the relation between consciousness and power. Practices and doctrines differ substantially among lineages.",
    significance:"Śākta Tantras are central to the history of Goddess traditions and tantric Hindu practice. Their interpretation requires attention to lineage, ritual context and the distinction between public textual descriptions and initiated practice."
  },
  "Yoga Upanishads": {
    kind:"Upanishadic collection",
    overview:"The Yoga Upaniṣads are a group of later Upaniṣadic texts concerned with yogic disciplines, subtle-body concepts, meditation, breath control and liberation. They connect older Upaniṣadic language with developed traditions of yoga.",
    structure:"The group is not a single uniform text or fixed canon. Individual works differ in date, doctrine and practice, and commonly discuss prāṇāyāma, nāḍīs, kuṇḍalinī, meditation, mantra and samādhi.",
    themes:"Their teachings include the relation of breath and mind, the subtle body, the inner sound, the syllable Om, yogic concentration and the realisation of the Self.",
    significance:"These texts are important for tracing the interaction between Upaniṣadic speculation and medieval yoga traditions. Each Upaniṣad should be studied individually because the collection is doctrinally diverse."
  },
  "Sannyasa Upanishads": {
    kind:"Upanishadic collection",
    overview:"The Sannyāsa Upaniṣads examine renunciation as a religious and philosophical way of life. They describe the meaning, disciplines, symbols and stages of saṃnyāsa and relate renunciation to knowledge of the Self.",
    structure:"This is a collection of individual Upaniṣads rather than one continuous treatise. Texts differ in their accounts of eligibility, initiation, external marks, mendicant conduct and the forms of renunciation.",
    themes:"Their concerns include detachment, the relinquishment of social and ritual identity, mendicant discipline, the knowledge of Brahman and freedom from attachment and rebirth.",
    significance:"The Sannyāsa Upaniṣads are important sources for the history of Hindu ascetic institutions and renunciant ideals. Their prescriptions reflect particular historical and sectarian settings."
  },
  "Shaiva Upanishads": {
    kind:"Upanishadic collection",
    overview:"The Śaiva Upaniṣads are a group of later Upaniṣadic works that interpret ultimate reality through Śiva and Śaiva forms of worship and contemplation. They connect Upaniṣadic language with devotional, mantra and theological traditions.",
    structure:"The category contains multiple independent texts, not a single unified composition. Individual works vary in their treatment of Śiva's identity, sacred ash, rudrākṣa, mantra, yoga and liberation.",
    themes:"They explore Śiva as Brahman, the significance of sacred symbols, mantra recitation, renunciation, inner worship and the relation between the individual self and the divine.",
    significance:"These works show how Upaniṣadic authority was received and reinterpreted within Śaiva traditions. Each text needs its own treatment rather than assuming one uniform Śaiva doctrine."
  },
  "Vaishnava Upanishads": {
    kind:"Upaniṣadic collection",
    overview:"The Vaiṣṇava Upaniṣads are later Upaniṣadic works that express the supreme reality through Viṣṇu, Nārāyaṇa, Rāma, Kṛṣṇa and related divine forms. They bring Upaniṣadic vocabulary into devotional and theological settings.",
    structure:"The collection consists of separate works with different textual histories and emphases. Some focus on divine names and mantras, others on forms of Viṣṇu, devotional practice or the relation between Brahman and the personal Lord.",
    themes:"Their subjects include the supremacy of Nārāyaṇa or other Vaiṣṇava forms, mantra, devotion, meditation, divine manifestations and liberation through knowledge or grace.",
    significance:"The Vaiṣṇava Upaniṣads are important witnesses to the development of devotional Vedānta and the expansion of Upaniṣadic textual authority. Their teachings should be attributed to the particular work and sampradāya."
  },
  "Shakta Upanishads": {
    kind:"Upaniṣadic collection",
    overview:"The Śākta Upaniṣads articulate Goddess-centred theology through the language and authority of the Upaniṣadic tradition. They present Devī or Śakti as the ground of the cosmos, consciousness and liberation.",
    structure:"This is a collection of distinct texts, including works associated with Devī, Tripurā and other forms of the Goddess. Their arrangements and textual histories vary.",
    themes:"They discuss the Goddess as supreme Brahman, the relation of Śakti and Śiva, mantra, yantra, meditation, the subtle body and the path to liberation.",
    significance:"These works are valuable for understanding the philosophical articulation of Śākta traditions and their interaction with Vedānta and Tantra. Their individual theological settings must be preserved."
  },
  "Other Upanishads": {
    kind:"Upanishadic collection",
    overview:"The wider Upaniṣadic corpus extends beyond the principal early texts and includes works associated with yoga, renunciation, Śaiva, Vaiṣṇava, Śākta and other traditions. These later compositions show how Upaniṣadic authority continued to be interpreted across Hindu intellectual and devotional life.",
    structure:"There is no single universally accepted list or arrangement of all minor Upaniṣads. Different manuscript, printed and traditional lists include different works, and their dates and affiliations vary.",
    themes:"Their subjects range from meditation and renunciation to sectarian theology, sacred symbols, mantra and ritual. Their teachings should be presented text by text rather than treated as one doctrine.",
    significance:"The wider corpus is important for studying the reception and continuing development of Upaniṣadic thought. DharmaJñāna will identify individual works and their traditions as each text is added."
  },
  "Mahapuranas": {
    kind:"Purana collection",
    overview:"The eighteen Mahāpurāṇas form a major body of Sanskrit narrative, theological, cosmological and cultural literature. They preserve accounts of creation and dissolution, divine manifestations, dynasties, sacred geography, pilgrimage, ritual and dharma.",
    structure:"Traditional lists name eighteen Mahāpurāṇas, though lists, recensions and the contents of surviving texts vary. Individual Purāṇas are often divided into sections, books or saṃhitās and may contain layers composed and revised over long periods.",
    themes:"The corpus includes Vaiṣṇava, Śaiva, Śākta and more inclusive theological perspectives. It also preserves genealogies, tīrtha-māhātmyas, vrata observances, stories of sages and kings, and teachings on devotion and liberation.",
    significance:"The Purāṇas have shaped Hindu worship, festivals, sacred geography, regional identities and popular narrative traditions. Each Purāṇa has a distinctive profile and should receive a separate introduction."
  },
  "Brahma Purana": {
    kind:"Mahapurana",
    overview:"The Brahma Purāṇa is a Sanskrit Mahāpurāṇa containing cosmological, genealogical, religious and pilgrimage material. Despite its title, its received form includes extensive Vaiṣṇava themes and important accounts of sacred places.",
    structure:"Its chapters combine creation narratives, accounts of dynasties and sages, descriptions of the earth and sacred geography, and sections devoted to pilgrimage. The received text has a complex compositional history.",
    themes:"Its material includes cosmology, dharma, tīrthas, worship and narratives associated with Viṣṇu and other deities. Its accounts of sacred regions are particularly important for the history of pilgrimage traditions.",
    significance:"The Brahma Purāṇa illustrates the varied and composite character of Purāṇic literature. Its title alone should not be taken as a complete guide to its theological orientation."
  },
  "Padma Purana": {
    kind:"Mahapurana",
    overview:"The Padma Purāṇa is an extensive and textually diverse Mahāpurāṇa with prominent Vaiṣṇava devotional material alongside cosmology, pilgrimage, ritual and narrative traditions.",
    structure:"Its received form is divided into major khaṇḍas, commonly including Sṛṣṭi, Bhūmi, Svarga, Pātāla, Uttara and other divisions depending on recension. Its size and contents vary considerably between regional versions.",
    themes:"It discusses creation, sacred geography, tīrtha visits, vrata observances, dharma, devotion to Viṣṇu and narratives concerning Śiva, Devī and other deities. It also contains influential classifications of Purāṇic and devotional practice.",
    significance:"The Padma Purāṇa has influenced pilgrimage, Vaiṣṇava practice and later Purāṇic classification. Its multiple recensions make textual comparison essential."
  },
  "Vishnu Purana": {
    kind:"Mahapurana",
    overview:"The Viṣṇu Purāṇa is a major Vaiṣṇava Purāṇa that presents Viṣṇu as the supreme principle and sustainer of the cosmos. It combines theology with a systematic account of creation, genealogies, cosmology and the history of dynasties.",
    structure:"The text is organised into six aṃśas. It covers creation and cosmic cycles, the earth and its regions, genealogies of gods and sages, the solar and lunar dynasties, the life of Kṛṣṇa and teachings on liberation.",
    themes:"Its central themes include Viṣṇu's sovereignty, avatāras, cyclical time, dharma, bhakti, the guṇas, the nature of the world and the path to mokṣa.",
    significance:"The Viṣṇu Purāṇa is one of the important sources for classical Vaiṣṇava theology and Purāṇic cosmology. Its concise structure has made it influential in later commentarial and devotional traditions."
  },
  "Shiva Purana": {
    kind:"Mahapurana",
    overview:"The Śiva Purāṇa is a major Śaiva Purāṇa centred on Śiva's nature, manifestations, worship and relationship with the cosmos. It combines theological exposition with narratives of deities, sages, devotees and sacred observances.",
    structure:"Its received recensions contain several saṃhitās, including sections commonly known as Vidyeśvara, Rudra, Śatarudra, Koṭirudra, Umā and Kailāsa, though arrangements vary across editions.",
    themes:"The text explores Śiva's supremacy, the liṅga, the relationship of Śiva and Śakti, creation, devotion, vrata, pilgrimage, mantra and liberation. Stories of Pārvatī, Gaṇeśa, Kārttikeya and devotees give narrative form to its theology.",
    significance:"The Śiva Purāṇa has shaped Śaiva devotional life, ritual and sacred narratives. Its textual variants and recensions should be acknowledged when discussing its structure."
  },
  "Bhagavata Purana": {
    kind:"Mahapurana",
    overview:"The Bhāgavata Purāṇa is a major devotional Purāṇa centred on bhakti to Bhagavān, especially Kṛṣṇa. It presents devotion not merely as ritual observance but as loving orientation of the whole person toward the divine.",
    structure:"The text contains twelve skandhas. Its narrative ranges from cosmology and royal genealogies to the lives of devotees, the teachings of Kapila and Ṛṣabha, and the extensive account of Kṛṣṇa's life in the Tenth Skandha.",
    themes:"Its central teachings include bhakti, divine līlā, avatāra, the nature of the devotee, detachment, cosmology and liberation. The Uddhava Gītā and other embedded teachings broaden its philosophical scope.",
    significance:"The Bhāgavata has been foundational for many Vaiṣṇava sampradāyas and devotional movements, especially those centred on Kṛṣṇa. Its poetic narratives have profoundly influenced music, dance, painting and regional literature."
  },
  "Narada Purana": {
    kind:"Mahapurana",
    overview:"The Nārada or Nāradiya Purāṇa is a broad Purāṇic compilation with strong Vaiṣṇava interests, while also preserving material on pilgrimage, ritual, cosmology and religious learning.",
    structure:"Its textual transmission includes distinct recensions and related forms often distinguished as Nārada and Bṛhannāradiya. The received material is arranged in sections and chapters whose extent varies by edition.",
    themes:"The text treats devotion, worship, sacred places, festivals, vows, cosmology and accounts of religious practices. It also preserves discussions of other Purāṇas and forms of learning.",
    significance:"The Nārada Purāṇa is valuable for studying the encyclopaedic and devotional functions of Purāṇic literature. Its recensional complexity should be kept in view."
  },
  "Markandeya Purana": {
    kind:"Mahapurana",
    overview:"The Mārkaṇḍeya Purāṇa is a distinctive Mahāpurāṇa known for its narratives and its inclusion of the Devī Māhātmya, one of the most influential Sanskrit texts of Goddess worship.",
    structure:"The Purāṇa contains dialogues and stories concerning dharma, cosmology and human conduct. Its central Devī Māhātmya section, also known as Durgā Saptashatī or Caṇḍī, narrates the Goddess's victories over forces threatening cosmic order.",
    themes:"Its subjects include the cycles of time, moral instruction, kingship, human destiny and the supreme power of Devī. The Devī Māhātmya presents the Goddess as the power who protects the cosmos and defeats demonic disorder.",
    significance:"The Mārkaṇḍeya Purāṇa is indispensable for the history of Śākta theology and the Navarātri tradition. The Devī Māhātmya has a distinct liturgical and interpretive life of its own."
  },
  "Agni Purana": {
    kind:"Mahapurana",
    overview:"The Agni Purāṇa is an encyclopaedic Sanskrit Purāṇa presented as instruction from Agni to the sage Vasiṣṭha. It ranges across religious, literary, political, military, medical and practical knowledge.",
    structure:"Its many chapters cover Purāṇic cosmology and narratives alongside sections on ritual, iconography, architecture, grammar, poetics, metrics, statecraft, warfare and other disciplines. Its composite nature reflects long processes of compilation.",
    themes:"The text is notable for the breadth of subjects it gathers rather than one single theological argument. It connects religious knowledge with arts, governance, technical learning and social practice.",
    significance:"The Agni Purāṇa is a major source for the encyclopaedic character of Purāṇic literature and for the history of several śāstric disciplines. Individual sections should be studied with their own textual contexts."
  },
  "Bhavishya Purana": {
    kind:"Mahapurana",
    overview:"The Bhaviṣya Purāṇa is a Purāṇic work whose title evokes the future, and whose received text contains material on ritual, vows, genealogies, religious observances and accounts framed as predictions.",
    structure:"Its traditional divisions include Brahma, Madhyama, Pratisarga and Uttara sections, though manuscripts and printed editions differ. The text contains layers and passages from different periods.",
    themes:"It includes creation narratives, vrata practices, festival observances, dynastic accounts and descriptions of religious communities and customs. Passages presented as future history require careful historical and textual scrutiny.",
    significance:"The Bhaviṣya Purāṇa is particularly important for studying the changing and accretive nature of Purāṇic texts. Its chronological claims should not be accepted without examining the date and transmission of the relevant passage."
  },
  "Brahmavaivarta Purana": {
    kind:"Mahapurana",
    overview:"The Brahmavaivarta Purāṇa is a Vaiṣṇava Purāṇa with a strong focus on Kṛṣṇa and Rādhā, presenting their divine relationship and the manifestation of the cosmos through a devotional theology.",
    structure:"Its received form is divided into four khaṇḍas: Brahma, Prakṛti, Gaṇeśa and Śrī Kṛṣṇa Janma. The final section gives an extensive account of Kṛṣṇa's identity and līlā.",
    themes:"The text explores Kṛṣṇa as supreme reality, Rādhā's divine status, prakṛti and its forms, creation, devotional worship and sacred narratives. Its theology is especially significant in later Kṛṣṇa-centred traditions.",
    significance:"The Brahmavaivarta Purāṇa has influenced Rādhā-Kṛṣṇa devotional imagination and theology. Its distinctive theological claims should be located within the traditions that received and interpreted it."
  },
  "Linga Purana": {
    kind:"Mahapurana",
    overview:"The Liṅga Purāṇa is a Śaiva Purāṇa that interprets the liṅga as a symbol and manifestation of the supreme reality associated with Śiva. It combines cosmology, mythology, ritual and theological explanation.",
    structure:"The text is commonly divided into two parts and includes accounts of creation, the origin and meaning of the liṅga, manifestations of Śiva, ritual worship and sacred observances.",
    themes:"Its teachings concern the unmanifest and manifest, Śiva's cosmic nature, the liṅga, cycles of creation, yoga, vrata and liberation. Narratives explain the theological significance of the liṅga and its worship.",
    significance:"The Liṅga Purāṇa is a central source for Śaiva symbolic theology and ritual. Its treatment of the liṅga should be read in its own theological context rather than reduced to a merely physical interpretation."
  },
  "Varaha Purana": {
    kind:"Mahapurana",
    overview:"The Varāha Purāṇa is a Vaiṣṇava Purāṇa framed around the Varāha incarnation of Viṣṇu. It combines theological teaching with accounts of sacred places, ritual, cosmology and devotional practice.",
    structure:"Its received form includes dialogues, narratives and extensive tīrtha material. The structure and contents of surviving recensions vary, and the text contains material accumulated over time.",
    themes:"Its subjects include Varāha's role in restoring the earth, Viṣṇu worship, sacred geography, pilgrimage, vrata and the relation between devotion and liberation.",
    significance:"The Varāha Purāṇa is useful for understanding the development of Varāha theology and Purāṇic pilgrimage traditions. Its regional and recensional layers deserve attention."
  },
  "Skanda Purana": {
    kind:"Mahapurana",
    overview:"The Skanda Purāṇa is the largest of the Mahāpurāṇas in many received editions and is especially rich in sacred geography and pilgrimage narratives. Although named for Skanda, much of its material concerns Śiva, Devī and the sanctity of particular regions.",
    structure:"Its manuscripts and printed recensions differ substantially. The text includes large khaṇḍas and māhātmyas, many of which developed as distinct regional accounts of sacred places.",
    themes:"Its material includes Śaiva theology, pilgrimage, tīrtha-māhātmya, vrata, festivals, myths of Skanda and narratives explaining the sanctity of temples, rivers and regions.",
    significance:"The Skanda Purāṇa is a major source for the history of pilgrimage and regional sacred landscapes in India. Its enormous and fluid textual tradition makes edition-specific description essential."
  },
  "Vamana Purana": {
    kind:"Mahapurana",
    overview:"The Vāmana Purāṇa is a Purāṇic work associated with Viṣṇu's Vāmana incarnation, while also containing substantial Śaiva, pilgrimage and cosmological material.",
    structure:"Its received text is organised into chapters with narratives, genealogies, sacred geography and accounts of divine manifestations. The actual contents do not correspond exclusively to the Vāmana story suggested by its title.",
    themes:"It includes the Vāmana and Bali narrative, accounts of Śiva and Devī, tīrtha descriptions, cosmology and religious observances. Its theological range reflects the plural character of Purāṇic compilation.",
    significance:"The Vāmana Purāṇa demonstrates why Purāṇic titles cannot be treated as summaries of their entire contents. It is important for the interaction of Vaiṣṇava and Śaiva materials."
  },
  "Kurma Purana": {
    kind:"Mahapurana",
    overview:"The Kūrma Purāṇa is presented through the Kūrma incarnation of Viṣṇu and brings together cosmology, theology, yoga, pilgrimage and accounts of dharma. It is notable for material that crosses sectarian boundaries.",
    structure:"The received text is divided into Pūrvabhāga and Uttarabhāga. It includes teachings associated with Īśvara Gītā and Vyāsa Gītā, alongside narratives and ritual material.",
    themes:"Its subjects include the nature of Brahman, yoga, devotion, the relation of Śiva and Viṣṇu, cosmology, pilgrimage and liberation. Its theological synthesis has been read in different ways by later traditions.",
    significance:"The Kūrma Purāṇa is valuable for studying Purāṇic theology and the dialogue between Śaiva and Vaiṣṇava perspectives. Its embedded philosophical teachings merit separate attention."
  },
  "Matsya Purana": {
    kind:"Mahapurana",
    overview:"The Matsya Purāṇa is framed through Viṣṇu's fish incarnation, who saves Manu and preserves life through a cosmic deluge. The work also contains extensive material on cosmology, kingship, temple building and religious observance.",
    structure:"Its chapters combine the flood narrative with genealogies, accounts of creation, dynastic lists, vrata, pilgrimage, iconography and architectural instruction.",
    themes:"The text explores preservation through cosmic dissolution, the continuity of sacred knowledge, royal duties, temple construction, image-making and religious merit.",
    significance:"The Matsya Purāṇa is a key source for Purāṇic flood narratives and for the history of Indian architecture and iconography. Its technical sections should be studied alongside specialised śilpa literature."
  },
  "Garuda Purana": {
    kind:"Mahapurana",
    overview:"The Garuḍa Purāṇa is a Vaiṣṇava Purāṇa presented as instruction from Viṣṇu to Garuḍa. It is widely known for its accounts of death and post-mortem journey, but also contains substantial material on ritual, cosmology, medicine and religious practice.",
    structure:"Its received versions include sections on cosmology, conduct, rites, pilgrimage, gems, medicine and the treatment of death and funerary observances. The Pretakalpa is especially prominent in popular reception.",
    themes:"Its teachings address the soul's journey, karma, rebirth, funeral rites, liberation, devotion to Viṣṇu and practical knowledge. Its descriptions of the afterlife are theological and ritual narratives, not empirical reports.",
    significance:"The Garuḍa Purāṇa has strongly influenced Hindu funerary practice and popular understandings of death. Its wider contents extend well beyond the material commonly recited at funeral occasions."
  },
  "Brahmanda Purana": {
    kind:"Mahapurana",
    overview:"The Brahmāṇḍa Purāṇa takes the cosmic egg as a framework for discussing creation, cycles of time, genealogies and sacred knowledge. It is especially notable for preserving the Lalitopākhyāna and Lalitā Sahasranāma.",
    structure:"Its received text contains sections on cosmology, genealogies, ritual and sacred narratives. The Lalitopākhyāna, which recounts the Goddess Lalitā's manifestation and victory, is among its most influential portions.",
    themes:"The Purāṇa addresses cosmic creation and dissolution, dynastic history, the Goddess, sacred geography and devotional worship. Its Śākta materials are particularly important for Śrīvidyā traditions.",
    significance:"The Brahmāṇḍa Purāṇa is a major source for Purāṇic cosmology and Goddess theology. Its Lalitā materials have an independent liturgical and devotional significance."
  },
  "Brahma Sutras": {
    kind:"Vedanta",
    overview:"The Brahma Sūtras, traditionally attributed to Bādarāyaṇa, organise and examine the Upaniṣadic teachings concerning Brahman. They address apparent contradictions among scriptural passages and establish arguments about the nature of ultimate reality and liberation.",
    structure:"The work is divided into four adhyāyas, each containing four pādas. Its aphoristic statements are extremely compressed and are understood through commentaries that identify the opponent's view, the scriptural passage and the conclusion.",
    themes:"Its discussions include the source of the world, the unity and interpretation of Upaniṣadic teaching, the status of the individual self, meditation, the means to liberation and the relation between Brahman and the manifested universe.",
    significance:"The Brahma Sūtras are one of the three foundational prasthānas of Vedānta, alongside the Upaniṣads and Bhagavad Gītā. Advaita, Viśiṣṭādvaita, Dvaita and other Vedānta schools develop distinct systems through their commentaries on this text."
  },
  "Vedic Suktas": {
    kind:"Vedic hymn collection",
    overview:"Vedic Sūktas are hymns preserved in the Vedic Saṃhitās and associated with particular deities, ritual settings, seer lineages and metres. They are not one independent scripture but a category of hymns drawn from different Vedic collections.",
    structure:"Individual sūktas consist of ṛks arranged according to their textual and ritual context. Their placement, recensional form and performance function depend on the Veda and śākhā from which they are drawn.",
    themes:"Their subjects range from praise and invocation to cosmology, kingship, healing, social well-being and philosophical speculation. The Nāsadīya, Puruṣa and Hiraṇyagarbha hymns illustrate the diversity of Vedic reflection.",
    significance:"The Vedic hymns are primary sources for the study of Vedic language, ritual, poetry and thought. Each hymn should be introduced with its own textual location and interpretive history."
  },
  "Stotras": {
    kind:"Devotional literature",
    overview:"Stotras are hymns of praise addressed to a deity, divine form, guru or sacred principle. They express devotion through praise, supplication, contemplation and the remembrance of divine attributes.",
    structure:"Stotras vary greatly in length and form, from brief verses to elaborate compositions. They may be Vedic, Purāṇic, tantric or later poetic works, and are associated with diverse authors and traditions.",
    themes:"Their themes include divine qualities, surrender, grace, protection, gratitude, praise, philosophical contemplation and the cultivation of devotion.",
    significance:"Stotra literature is central to everyday worship, temple liturgy and regional devotional cultures. Authorship and textual attribution should be checked individually because many hymns circulate in multiple versions."
  },
  "Sahasranamas": {
    kind:"Devotional literature",
    overview:"Sahasranāmas are liturgical lists of a deity's thousand names, each name expressing an attribute, manifestation, action or theological understanding of the divine. They are used in recitation, worship and meditation.",
    structure:"Well-known examples include the Viṣṇu Sahasranāma in the Mahābhārata and the Lalitā Sahasranāma associated with the Brahmāṇḍa Purāṇa. Other deities and traditions preserve their own name-litanies.",
    themes:"The names can express divine qualities, cosmological functions, forms, relationships, philosophical principles and devotional intimacy. Commentaries often explain layered meanings and interpretive traditions.",
    significance:"Sahasranāma recitation has a major place in Hindu devotional practice. Each litany should be studied with its source text, recension and commentarial tradition identified."
  },
  "Bhajans and Other Devotional Texts": {
    kind:"Devotional literature",
    overview:"Bhajans and related devotional compositions express personal and communal devotion through song, poetry and remembrance of the divine. They are preserved in Sanskrit and many regional languages, often within specific saint, temple and sampradāya traditions.",
    structure:"This is a broad category rather than a single canon. It includes songs, padas, kīrtans, abhaṅgas, vachanas and other forms with distinct musical and literary conventions.",
    themes:"Their subjects include divine love, surrender, the presence of God in daily life, social and ethical criticism, longing, grace and the relationship between devotee and deity.",
    significance:"Devotional literature has shaped vernacular languages, music, performance and religious communities across India. Individual compositions should be attributed to their poet, language, period and devotional lineage where known."
  },
  "Tamil Traditions": {
    kind:"Regional literary tradition",
    overview:"Tamil Hindu literary traditions include some of the oldest and most influential vernacular devotional and philosophical corpora in India. They encompass Śaiva and Vaiṣṇava bhakti, temple hymnody, epic poetry, ethical literature and later theological works.",
    structure:"Important bodies include the Śaiva Tēvāram and Tiruvācakam, the twelve Āḻvārs' Nālāyira Divya Prabandham, and major Tamil epics and devotional compositions. These works belong to distinct periods and communities.",
    themes:"Their concerns include intense personal devotion, temple and sacred landscape, divine grace, ethical life, the relation of Tamil and Sanskrit learning, and the expression of theology through poetry.",
    significance:"Tamil traditions have profoundly shaped South Indian temple culture and the history of bhakti. Their works must be presented in their original linguistic and historical settings, not merely as translations of Sanskrit texts."
  },
  "Telugu Traditions": {
    kind:"Regional literary tradition",
    overview:"Telugu Hindu literary traditions include translations and retellings of Sanskrit epics and Purāṇas, original devotional poetry, philosophical works and temple-centred compositions. They developed through courtly, scholarly and bhakti settings.",
    structure:"Major works include Nannaya, Tikkana and Errana's Mahābhārata; Pōtana's Bhāgavata; and compositions associated with Śrīnātha, Annamācārya and other poets. The corpus spans multiple genres and periods.",
    themes:"Its literature explores dharma, royal ideals, devotion to Viṣṇu and Śiva, poetic aesthetics, ethical conduct and the vernacular articulation of Sanskritic narratives.",
    significance:"Telugu literature is central to the religious and cultural history of the Deccan and Andhra regions. Individual works should be treated according to their authorship, genre and historical context."
  },
  "Kannada Traditions": {
    kind:"Regional literary tradition",
    overview:"Kannada Hindu literary traditions include Vīraśaiva vachanas, Haridāsa devotional poetry, Jain and Sanskrit-influenced works, and major retellings of epic and Purāṇic narratives.",
    structure:"Important traditions include the vachana corpus associated with Basava and other śaraṇas, the works of the Haridāsas such as Purandara Dāsa and Kanaka Dāsa, and classical kāvya and campū literature.",
    themes:"The literature addresses devotion, social and ethical reform, the relation between personal experience and ritual, bhakti to Viṣṇu or Śiva, and the vernacular expression of philosophical ideas.",
    significance:"Kannada traditions are important for understanding the diversity of bhakti and intellectual life in Karnataka. Their distinct communities and literary forms should not be collapsed into one homogeneous movement."
  },
  "Malayalam Traditions": {
    kind:"Regional literary tradition",
    overview:"Malayalam Hindu literary traditions include devotional poetry, Sanskrit-derived narrative works, temple performance literature and philosophical compositions. They developed through close interaction with Kerala's temple, scholarly and performance cultures.",
    structure:"Important works and forms include Eḻuttacchan's Adhyātma Rāmāyaṇam Kilippāṭṭu, Nārāyaṇīyam by Melpathur Nārāyaṇa Bhaṭṭatiri, and the diverse genres of pāṭṭu, maṇipravāḷam and temple arts.",
    themes:"The texts explore Rāma and Kṛṣṇa devotion, Sanskritic narrative in Malayalam, ethical instruction, ritual, pilgrimage and the integration of poetry with music and performance.",
    significance:"Malayalam traditions are essential for understanding Kerala's distinctive devotional and literary history. Each work should be read in relation to its language, genre and performance context."
  },
  "Bengali Traditions": {
    kind:"Regional literary tradition",
    overview:"Bengali Hindu literary traditions include Vaiṣṇava bhakti, Śākta devotional poetry, epic retellings, maṅgalkāvya and philosophical and ritual literature. They have been central to the religious culture of Bengal.",
    structure:"Important works include Kṛttivāsa's Rāmāyaṇa, the Maṅgalkāvya traditions, Śākta padāvalī and the literature associated with Caitanya and Gauḍīya Vaiṣṇavism.",
    themes:"The corpus explores Rādhā-Kṛṣṇa devotion, the Goddess, local deities, social life, sacred geography, divine love and the vernacular transformation of Sanskrit narratives.",
    significance:"Bengali traditions have had a major influence on bhakti, Śākta worship, music and regional identity. Their historical and theological diversity deserves individual treatment."
  },
  "Marathi Traditions": {
    kind:"Regional literary tradition",
    overview:"Marathi Hindu literature is especially renowned for the Vārkarī bhakti movement, abhaṅga poetry and devotional expositions of the Bhagavad Gītā and Bhāgavata Purāṇa.",
    structure:"Key works include the Jñāneśvarī of Jñāneśvar, the abhaṅgas of Nāmdev, Eknāthī Bhāgavata, and the compositions of Tukārām and other saints.",
    themes:"Its central concerns include devotion to Viṭṭhala, the accessibility of spiritual knowledge, humility, ethical conduct, social participation and the relationship between household life and liberation.",
    significance:"Marathi bhakti literature has shaped Maharashtra's religious life, music and public culture. Its poetry should be read in its Vārkarī and other specific devotional contexts."
  },
  "Odia Traditions": {
    kind:"Regional literary tradition",
    overview:"Odia Hindu literary traditions are closely connected with the Jagannātha cult, regional retellings of Sanskrit epics, devotional poetry and the religious culture of Odisha.",
    structure:"Important works include the Pañcasakhā literature, Sarala Dāsa's Mahābhārata, Balarāma Dāsa's Jagamohana Rāmāyaṇa and later devotional compositions.",
    themes:"The literature explores Jagannātha devotion, bhakti, ethical instruction, epic narrative, regional sacred geography and the integration of local and pan-Indian traditions.",
    significance:"Odia works are indispensable for understanding the religious and cultural history of Odisha and the Jagannātha tradition. Their language and regional setting are integral to their meaning."
  },
  "Other Regional Traditions": {
    kind:"Regional literary tradition",
    overview:"Hindu literary traditions in languages beyond Sanskrit form a vast and varied archive of epics, devotional songs, philosophical works, ritual manuals and local sacred narratives.",
    structure:"This category may include Assamese, Gujarati, Kashmiri, Punjabi, Rajasthani, Hindi and other language traditions, each with its own authors, genres, manuscript histories and communities.",
    themes:"These works address regional forms of the divine, bhakti, ethics, sacred geography, social change, philosophical reflection and the translation or transformation of Sanskrit narratives.",
    significance:"Regional traditions are not secondary copies of Sanskrit literature. They are creative intellectual and devotional worlds in their own right and require introductions grounded in each language and work."
  }
};

export default introductions;
