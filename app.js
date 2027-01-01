
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import introductions from "./scripture-introductions.js";

const SUPABASE_URL = "https://kkwhudsghnyfwotyyjiy.supabase.co";
const SUPABASE_KEY = "sb_publishable_l_D_xbYG3qgO9oYWs7GhMA_MVwyrH42";
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const accountNavLink = document.getElementById("accountNavLink");
async function refreshAccountNav() {
  if (!accountNavLink) return;
  const { data: { session } } = await supabase.auth.getSession();
  accountNavLink.textContent = session ? "My Account" : "My Account";
}
void refreshAccountNav();
supabase.auth.onAuthStateChange(() => { void refreshAccountNav(); });

const catalogue = [
  {
    name: "Vedas",
    description: "The four Vedas and their textual traditions.",
    children: [
      {
        name: "Rigveda",
        description: "The Rigveda Samhita",
        type: "rigveda-intro",
        children: Array.from({ length: 10 }, (_, i) => ({
          name: "Mandala " + (i + 1),
          description: "Rigveda Mandala " + (i + 1),
          type: "mandala",
          number: String(i + 1),
          children: []
        }))
      },
      {
        name: "Yajurveda",
        description: "Shukla and Krishna Yajurveda",
        children: [
          { name: "Shukla Yajurveda", children: [
            { name: "Vajasaneyi Madhyandina Samhita" },
            { name: "Vajasaneyi Kanva Samhita" }
          ]},
          { name: "Krishna Yajurveda", children: [
            { name: "Taittiriya Samhita" },
            { name: "Maitrayani Samhita" },
            { name: "Kathaka Samhita" },
            { name: "Kapisthala-Katha Samhita" }
          ]}
        ]
      },
      {
        name: "Samaveda",
        description: "The Samaveda Samhita",
        children: [
          { name: "Kauthuma Shakha", children: [{ name: "Purvarchika" }, { name: "Uttararchika" }] },
          { name: "Ranayaniya Shakha" },
          { name: "Jaiminiya Shakha" }
        ]
      },
      {
        name: "Atharvaveda",
        description: "The Atharvaveda Samhita",
        children: [
          { name: "Shaunaka Shakha", children: Array.from({ length: 20 }, (_, i) => ({ name: "Kanda " + (i + 1) })) },
          { name: "Paippalada Shakha" }
        ]
      }
    ]
  },
  {
    name: "Upanishads",
    description: "Principal and other Upanishads.",
    children: [
      { name: "Principal Upanishads", children: [
        "Isha Upanishad", "Kena Upanishad", "Katha Upanishad", "Prashna Upanishad",
        "Mundaka Upanishad", "Mandukya Upanishad", "Taittiriya Upanishad", "Aitareya Upanishad",
        "Chandogya Upanishad", "Brihadaranyaka Upanishad", "Shvetashvatara Upanishad"
      ].map(name => ({ name })) },
      { name: "Other Upanishads", children: [
        "Kaushitaki Upanishad", "Maitri Upanishad",
        "Yoga Upanishads", "Sannyasa Upanishads", "Shaiva Upanishads",
        "Vaishnava Upanishads", "Shakta Upanishads", "Other Upanishads"
      ].map(name => ({ name })) }
    ]
  },
  {
    name: "Epics (Itihasa)",
    description: "The two great Sanskrit epics.",
    children: [
      { name: "Ramayana", children: [
        "Bala Kanda", "Ayodhya Kanda", "Aranya Kanda", "Kishkindha Kanda",
        "Sundara Kanda", "Yuddha Kanda", "Uttara Kanda"
      ].map(name => ({ name })) },
      { name: "Mahabharata", children: [
        "Adi Parva", "Sabha Parva", "Vana Parva", "Virata Parva", "Udyoga Parva",
        "Bhishma Parva", "Drona Parva", "Karna Parva", "Shalya Parva", "Sauptika Parva",
        "Stri Parva", "Shanti Parva", "Anushasana Parva", "Ashvamedhika Parva",
        "Ashramavasika Parva", "Mausala Parva", "Mahaprasthanika Parva", "Svargarohana Parva"
      ].map(name => ({ name })) }
    ]
  },
  {
    name: "Bhagavad Gita",
    description: "The eighteen chapters of the Bhagavad Gita.",
    children: [
      "Chapter 1 – Arjuna Vishada Yoga", "Chapter 2 – Sankhya Yoga", "Chapter 3 – Karma Yoga",
      "Chapter 4 – Jnana Karma Sannyasa Yoga", "Chapter 5 – Karma Sannyasa Yoga",
      "Chapter 6 – Dhyana Yoga", "Chapter 7 – Jnana Vijnana Yoga", "Chapter 8 – Akshara Brahma Yoga",
      "Chapter 9 – Raja Vidya Raja Guhya Yoga", "Chapter 10 – Vibhuti Yoga",
      "Chapter 11 – Vishvarupa Darshana Yoga", "Chapter 12 – Bhakti Yoga",
      "Chapter 13 – Kshetra Kshetrajna Vibhaga Yoga", "Chapter 14 – Gunatraya Vibhaga Yoga",
      "Chapter 15 – Purushottama Yoga", "Chapter 16 – Daivasura Sampad Vibhaga Yoga",
      "Chapter 17 – Shraddhatraya Vibhaga Yoga", "Chapter 18 – Moksha Sannyasa Yoga"
    ].map(name => ({ name }))
  },
  {
    name: "Puranas",
    description: "The eighteen Mahapuranas and Upapuranas.",
    children: [
      { name: "Mahapuranas", children: [
        "Brahma Purana", "Padma Purana", "Vishnu Purana", "Shiva Purana", "Bhagavata Purana",
        "Narada Purana", "Markandeya Purana", "Agni Purana", "Bhavishya Purana",
        "Brahmavaivarta Purana", "Linga Purana", "Varaha Purana", "Skanda Purana",
        "Vamana Purana", "Kurma Purana", "Matsya Purana", "Garuda Purana", "Brahmanda Purana"
      ].map(name => ({ name })) },
      { name: "Upapuranas", children: [{ name: "Major Upapuranas" }, { name: "Other Upapuranas" }] }
    ]
  },
  { name: "Vedangas", description: "The six auxiliary disciplines of Vedic study.", children: ["Shiksha", "Vyakarana", "Chandas", "Nirukta", "Jyotisha", "Kalpa"].map(name => ({ name })) },
  { name: "Upavedas", description: "Traditional auxiliary knowledge systems.", children: ["Ayurveda", "Dhanurveda", "Gandharvaveda", "Sthapatyaveda"].map(name => ({ name })) },
  { name: "Shrauta and Grihya Sutras", description: "Vedic ritual and domestic traditions.", children: ["Shrauta Sutras", "Grihya Sutras", "Dharma Sutras", "Shulba Sutras"].map(name => ({ name })) },
  { name: "Dharmashastras and Smritis", description: "Texts on dharma, law and social duties.", children: ["Manusmriti", "Yajnavalkya Smriti", "Narada Smriti", "Parashara Smriti", "Other Smritis"].map(name => ({ name })) },
  { name: "Agamas and Tantras", description: "Shaiva, Vaishnava and Shakta traditions.", children: ["Shaiva Agamas", "Vaishnava Pancharatra Agamas", "Vaikhanasa Agamas", "Shakta Tantras"].map(name => ({ name })) },
  { name: "Darshanas", description: "The classical Indian philosophical systems.", children: ["Nyaya", "Vaisheshika", "Samkhya", "Yoga", "Purva Mimamsa", "Vedanta"].map(name => ({ name })) },
  { name: "Yoga and Vedanta Texts", description: "Major works of yoga and Vedantic philosophy.", children: ["Yoga Sutras of Patanjali", "Brahma Sutras", "Vedanta Prakarana Texts", "Hatha Yoga Texts", "Other Yoga Texts"].map(name => ({ name })) },
  { name: "Stotras and Devotional Literature", description: "Hymns, prayers and devotional compositions.", children: ["Vedic Suktas", "Stotras", "Sahasranamas", "Bhajans and Other Devotional Texts"].map(name => ({ name })) },
  { name: "Regional Hindu Literary Traditions", description: "Hindu literary works in regional languages.", children: ["Tamil Traditions", "Telugu Traditions", "Kannada Traditions", "Malayalam Traditions", "Bengali Traditions", "Marathi Traditions", "Odia Traditions", "Other Regional Traditions"].map(name => ({ name })) },
  { name: "Other Indian Traditions", description: "Separate collections of other Indian knowledge traditions.", children: ["Buddhist Texts", "Jain Texts", "Sikh Texts"].map(name => ({ name })) }
];

let currentPath = [];
  // DharmaJnana browser navigation history
history.replaceState(
  { dharmaJnana: true, path: [] },
  "",
  location.href
);

window.addEventListener("popstate", (event) => {
  if (event.state && event.state.dharmaJnana) {
    currentPath = event.state.path || [];

    if (currentPath.length === 0) {
      hero.style.display = "block";
      renderHome();
    } else {
      renderCurrent();
    }
  }
});
let db = { scriptures: [], sections: [], verses: [], translations: [] };
// DharmaJnana global background music
const tanpura = new Audio(
  "./ethnicsoundscapes-indian-tanpura-313494.mp3"
);

tanpura.loop = true;
tanpura.preload = "auto";

let tanpuraPlaying = false;
const main = document.getElementById("mainContent");
const hero = document.getElementById("hero");
const nav = document.getElementById("navigation");
const dbStatus = document.getElementById("dbStatus");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function setDbStatus(msg, isError = false) {
  dbStatus.textContent = msg;
  dbStatus.className = isError ? "status error" : "status";
}

function closeMenu() { nav.classList.remove("open"); }

async function fetchAllRows(table, filter = q => q) {
  let allRows = [];
  let offset = 0;
  const pageSize = 500;

  while (true) {
    const { data, error } = await filter(
      supabase.from(table).select("*")
    ).range(offset, offset + pageSize - 1);

    if (error) throw error;

    allRows = allRows.concat(data || []);

    if (!data || data.length < pageSize) break;

    offset += pageSize;
  }

  return allRows;
}





        
async function loadDatabase() {
  dbStatus.textContent = "Connecting to scripture library...";

  try {
    async function fetchAllRows(table, columns, filters = []) {
      const pageSize = 1000;
      let allRows = [];
      let from = 0;

      while (true) {
        let query = supabase
          .from(table)
          .select(columns)
          .order("id", { ascending: true })
          .range(from, from + pageSize - 1);

        for (const filter of filters) {
          query = query.eq(filter.column, filter.value);
        }

        const { data, error } = await query;

        if (error) {
          throw new Error(`${table}: ${error.message}`);
        }

        if (!data || data.length === 0) break;

        allRows.push(...data);

        if (data.length < pageSize) break;

        from += pageSize;
      }

      return allRows;
    }

    // Load navigation data only.
    const [scriptures, sections] = await Promise.all([
      fetchAllRows("scriptures", "id,title,title_hindi,slug,description"),
      fetchAllRows("text_sections", "id,scripture_id,parent_section_id,title,section_type,section_number")
    ]);

    db.scriptures = scriptures || [];
    db.sections = sections || [];

    // Content will be fetched when a section is opened.
    db.verses = [];
    db.translations = [];

    dbStatus.textContent =
      `Connected · ${db.scriptures.length} scriptures · ` +
      `${db.sections.length} sections`;

    console.log("Database connected successfully.");
    console.log("Scriptures:", db.scriptures.length);
    console.log("Sections:", db.sections.length);

  } catch (error) {
    console.error("Database connection failed:", error);

    dbStatus.textContent =
      "Connection failed: " + error.message;
  }
}

      

function goHome() {
  closeMenu();
  currentPath = [];

  hero.style.display = "block";
  renderHome();

  history.replaceState(
    { dharmaJnana: true, path: [] },
    "",
    location.href
  );
}


function renderHome() {
  document.getElementById("musicControl")?.remove();
  main.innerHTML = `
    <div style="text-align:center; margin:25px 0 35px;">
      <button
        id="templeMusicButton"
        style="
          background:linear-gradient(135deg,#6b2638,#421522);
          color:#f5dfaa;
          border:1px solid #c5a45b;
          border-radius:40px;
          padding:15px 28px;
          font-family:inherit;
          font-size:15px;
          letter-spacing:0.5px;
          cursor:pointer;
          box-shadow:0 4px 14px rgba(80,30,35,0.2);
        "
      >
        ✧ Enter the Sacred Atmosphere ✧
      </button>
    </div>

    <div class="section-heading">
      <h2>Explore the Scriptures</h2>
      <p>Explore the great textual traditions of India.</p>
    </div>

    <div class="category-grid">
      ${catalogue.map((item, i) => `
        <button class="category-card${availabilityClass(item)}" data-cat="${i}">
          <div class="symbol">✧</div>
          <h3>${escapeHTML(item.name)}${availabilityDot(item)}</h3>
          <p>${escapeHTML(item.description)}</p>
        </button>
      `).join("")}
    </div>

    <div style="height:50px"></div>

    <div class="section-heading">
      <h2>Explore Knowledge Traditions</h2>
      <p>Discover texts, philosophy and ancient wisdom.</p>
    </div>

    <div class="about-content">
      DharmaJnana is a growing digital library dedicated to the
      preservation, study and exploration of India's textual heritage.
    </div>
  `;

  const musicButton = document.getElementById("templeMusicButton");

  if (tanpuraPlaying) {
    musicButton.textContent = "✧ Sacred Atmosphere Awakened ✧";
  }

  musicButton.addEventListener("click", async () => {
  try {
    if (tanpura.paused) {
      await tanpura.play();
      musicButton.textContent = "✧ Sacred Atmosphere Awakened ✧";
      musicButton.style.background =
        "linear-gradient(135deg,#8a3548,#57202e)";
    } else {
      tanpura.pause();
      musicButton.textContent = "✧ Enter the Sacred Atmosphere ✧";
      musicButton.style.background =
        "linear-gradient(135deg,#6b2638,#421522)";
    }

    tanpuraPlaying = !tanpura.paused;

  } catch (error) {
    console.error("Tanpura playback failed:", error);
  }
});

  main.querySelectorAll("[data-cat]").forEach(btn => {
    btn.addEventListener("click", () => {
      openItem(catalogue[Number(btn.dataset.cat)]);
    });
  });
}


function showCategories() {
  closeMenu();
  currentPath = [];
  hero.style.display = "none";
  renderHome();
}
function normalizeAvailabilityName(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const availabilityAliases = {
  "ramayana": ["valmikiramayana", "ramayanam"],
  "valmikiramayana": ["ramayana", "ramayanam"],
  "bhagavatapurana": ["srimadbhagavatam", "bhagavatam"],
  "srimadbhagavatam": ["bhagavatapurana", "bhagavatam"],
  "shivapurana": ["sivapurana"],
  "vishnupurana": ["visnupurana"],
  "brahmandapurana": ["brahmandapurana"]
};

function findAvailabilityScripture(itemName) {
  const name = normalizeAvailabilityName(itemName);
  if (!name) return null;

  const candidates = [name, ...(availabilityAliases[name] || [])];
  const exact = db.scriptures.find(record => {
    const title = normalizeAvailabilityName(record.title);
    const slug = normalizeAvailabilityName(record.slug);
    return candidates.includes(title) || candidates.includes(slug);
  });
  if (exact) return exact;

  // Match a catalogue's shorter conventional name to a fuller database title,
  // but only when the shorter name is sufficiently distinctive.
  if (name.length >= 7) {
    return db.scriptures.find(record => {
      const title = normalizeAvailabilityName(record.title);
      const slug = normalizeAvailabilityName(record.slug);
      return title.includes(name) || slug.includes(name) ||
        candidates.some(candidate =>
          candidate.length >= 7 && (title.includes(candidate) || slug.includes(candidate))
        );
    }) || null;
  }
  return null;
}

function hasPublishedContent(item, visited = new Set()) {
  if (!item || visited.has(item)) return false;
  visited.add(item);

  const scripture = findAvailabilityScripture(item.name);

  // A scripture is marked available when its database record has at least
  // one non-language textual section. Parent catalogue entries inherit the
  // indicator from any descendant with published content.
  if (scripture && db.sections.some(section =>
    section.scripture_id === scripture.id &&
    String(section.section_type || "").toLowerCase() !== "language"
  )) return true;

  return (item.children || []).some(child =>
    hasPublishedContent(child, visited)
  );
}

function availabilityClass(item) {
  return hasPublishedContent(item) ? " has-published-content" : "";
}

function availabilityDot(item) {
  return hasPublishedContent(item)
    ? '<span class="published-indicator" title="Published content available" aria-label="Published content available"></span>'
    : "";
}

function openItem(item) {
  const selectedItem = { ...item };
  const exactScripture = db.scriptures.find(scripture => {
    const normalize = value => String(value || "")
      .normalize("NFD")
      .replace(/[\\u0300-\\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    const selectedName = normalize(selectedItem.name);
    return selectedName &&
      (normalize(scripture.title) === selectedName ||
       normalize(scripture.slug) === selectedName);
  });

  if (
    !selectedItem.type &&
    (exactScripture || introductions[selectedItem.name])
  ) {
    selectedItem.type = "scripture-intro";
    if (exactScripture) selectedItem.scriptureId = exactScripture.id;
  }

  currentPath.push(selectedItem);

  history.pushState(
    {
      dharmaJnana: true,
      path: [...currentPath]
    },
    "",
    location.href
  );

  renderCurrent();
}

function renderBreadcrumb() {
  return `
    <div class="breadcrumb">
      <button data-crumb="home">Home</button>
      <span>›</span>
      <button data-crumb="categories">Scriptures</button>
      ${currentPath.map((item, i) => `
        <span>›</span>
        <button data-crumb="${i}">${escapeHTML(item.name)}</button>
      `).join("")}
    </div>
  `;
}

function findScripture(name) {
  const normalize = value =>
    (value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

  const target = normalize(name);
  if (!target) return null;

  return db.scriptures.find(s =>
    normalize(s.title) === target ||
    normalize(s.slug) === target
  ) || db.scriptures.find(s =>
    normalize(s.title).includes(target) ||
    target.includes(normalize(s.title)) ||
    normalize(s.slug).includes(target) ||
    target.includes(normalize(s.slug))
  );
}

function getScriptureForCurrentPath() {
  for (let i = currentPath.length - 1; i >= 0; i--) {
    const match = findScripture(currentPath[i].name);
    if (match) return match;
  }
  return null;
}


    
function renderRigvedaIntro() {
  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <p>VEDIC LITERATURE · INTRODUCTION</p>
      <h1>Ṛgveda</h1>
      <p>The oldest and foundational collection of Vedic hymns, preserving poetry, ritual invocations and reflections on the natural, cosmic and human worlds.</p>
    </div>
    <article class="about-content" style="line-height:1.8">
      <h2>1. Overview</h2>
      <p>The Ṛgveda Saṃhitā is a collection of hymns (sūktas) composed in Vedic Sanskrit and addressed to deities and cosmic powers such as Agni, Indra, Soma, Varuṇa, Uṣas and the Aśvins. Its verses were transmitted through highly disciplined oral traditions and remain central to the study of Vedic religion, language, poetry and early Indian thought.</p>

      <h2>2. Historical and textual background</h2>
      <p>In Hindu tradition, the Veda is regarded as <em>śruti</em>—knowledge heard or revealed by ancient seers (ṛṣis)—and is not understood as the work of a single human author. The hymns are associated with particular seer families and were preserved through precise recitation.</p>
      <p>Modern historical and linguistic scholarship studies the Ṛgveda as a layered composition. Its hymns are generally placed in the second millennium BCE, though the dating and chronology of individual layers remain subjects of scholarly discussion. Traditional accounts and modern historical reconstructions answer different kinds of questions and should be distinguished rather than conflated.</p>

      <h2>3. Structure and organisation</h2>
      <p>The Ṛgveda Saṃhitā is organised into ten Maṇḍalas (books), containing hymns known as Sūktas, which are composed of individual Ṛks (verses). The family Maṇḍalas—2 through 7—are particularly associated with specific priestly lineages. Maṇḍalas 1 and 10 contain substantial material from different compositional layers, while Maṇḍalas 8 and 9 have their own distinctive arrangements and themes. The received text contains just over one thousand hymns and approximately ten thousand verses; counts can vary slightly according to textual conventions.</p>
      <p>The Ṛgveda belongs to the broader Vedic corpus. Its associated Brāhmaṇa, Āraṇyaka and Upaniṣadic traditions develop ritual, contemplative and philosophical interpretations of Vedic knowledge.</p>

      <h2>4. Major themes and teachings</h2>
      <ul>
        <li><strong>Ṛta:</strong> cosmic order, regularity and the normative order that sustains the world.</li>
        <li><strong>Yajña:</strong> sacrifice and reciprocal participation between human communities and the divine powers.</li>
        <li><strong>Prayer and praise:</strong> hymns seeking protection, prosperity, insight, strength and well-being.</li>
        <li><strong>Cosmological reflection:</strong> questions concerning creation, existence and the origins of the universe.</li>
        <li><strong>Social and ethical life:</strong> themes of generosity, truth, cooperation, hospitality and communal well-being.</li>
      </ul>

      <h2>5. Philosophical significance</h2>
      <p>The Ṛgveda is not a systematic philosophical treatise. Its philosophical importance lies in the questions and images that later Indian traditions developed in different ways. Hymns such as the Nāsadīya Sūkta (10.129) reflect on the origins of existence and the limits of knowledge; the Hiraṇyagarbha Sūkta (10.121) explores a source or principle associated with cosmic emergence; and the Puruṣa Sūkta (10.90) presents a cosmic vision that became influential in later theological and social interpretations.</p>
      <p>Later schools do not interpret every hymn in the same way. Mīmāṃsā emphasises the authority and ritual function of the Veda; Vedānta reads Vedic revelation in relation to ultimate reality and liberation; and other traditions draw on Vedic passages through their own philosophical frameworks. Interpretations should therefore be attributed to the relevant school or commentator.</p>

      <h2>6. Influence and legacy</h2>
      <p>The Ṛgveda has shaped later Vedic ritual, Sanskrit learning, Hindu theology, philosophical reflection, music and cultural memory. Its oral preservation is also an important part of India's intellectual history. The text continues to be studied through traditional recitation, grammatical and ritual exegesis, comparative philology and contemporary Indological research.</p>

      <h2>7. Further reading</h2>
      <ul>
        <li>Stephanie W. Jamison and Joel P. Brereton, <em>The Rigveda: The Earliest Religious Poetry of India</em> (2014).</li>
        <li>Ralph T. H. Griffith, <em>The Hymns of the Rigveda</em> (translation; consult alongside more recent scholarship).</li>
        <li>Traditional Vedic commentarial literature, especially Sāyaṇa's commentary, read with attention to its historical and interpretive context.</li>
      </ul>
      <p><em>Editorial note:</em> This introduction distinguishes traditional understandings from modern historical scholarship and does not present contested interpretations as settled facts.</p>
    </article>
    <div style="text-align:center;margin:30px 0 50px">
      <button class="primary-btn" id="exploreRigvedaBtn" style="padding:14px 28px;font-size:16px">Explore Ṛgveda →</button>
    </div>
  `;

  bindBreadcrumbs();
  document.getElementById("exploreRigvedaBtn").addEventListener("click", () => {
    const rigveda = catalogue[0].children.find(child => child.name === "Rigveda");
    currentPath[currentPath.length - 1] = {
      name: rigveda.name,
      description: rigveda.description,
      children: rigveda.children
    };
    history.pushState(
      { dharmaJnana: true, path: [...currentPath] },
      "",
      location.href
    );
    renderCurrent();
  });
}

function renderScriptureIntro(item) {
  const scripture = db.scriptures.find(s => s.id === item.scriptureId) ||
    db.scriptures.find(s => {
      const normalize = value => String(value || "").normalize("NFD")
        .replace(/[\\u0300-\\u036f]/g, "").toLowerCase()
        .replace(/[^a-z0-9]/g, "");
      const name = normalize(item.name);
      return name && (normalize(s.title) === name || normalize(s.slug) === name);
    });

  const content = introductions[item.name] || introductions[scripture?.title] || null;
  const title = scripture?.title || item.name;
  const description = content?.overview || scripture?.description ||
    item.description || "This catalogue entry is being prepared for a dedicated, text-based introduction.";
  const sections = scripture
    ? db.sections.filter(section =>
        section.scripture_id === scripture.id && !section.parent_section_id
      )
    : [];
  const sectionList = sections.length
    ? `<ul>${sections.map(section =>
        `<li><strong>${escapeHTML(section.title || section.section_type || "Section")}</strong>${section.section_number ? " — " + escapeHTML(section.section_number) : ""}</li>`
      ).join("")}</ul>`
    : "<p>The detailed divisions will appear here as the text is added to the library.</p>";

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <p>DHARMAJNANA · ${escapeHTML(content?.kind || "SCRIPTURE")} INTRODUCTION</p>
      <h1>${escapeHTML(title)}</h1>
      <p>${escapeHTML(description)}</p>
    </div>
    <article class="about-content" style="line-height:1.8">
      <h2>Overview and textual identity</h2>
      <p>${escapeHTML(description)}</p>

      <h2>Textual structure</h2>
      <p>${escapeHTML(content?.structure || "The organisation of this work will be described from its textual divisions and recognised recensions.")}</p>
      ${sectionList}

      <h2>Principal themes and teachings</h2>
      <p>${escapeHTML(content?.themes || "Its principal themes will be established from the work itself and its recognised interpretive traditions.")}</p>

      <h2>Historical and intellectual significance</h2>
      <p>${escapeHTML(content?.significance || "Its historical significance will be discussed with reference to its textual history, reception and place within the relevant tradition.")}</p>

      <h2>Interpretive approach</h2>
      <p>DharmaJñāna distinguishes the claims made within a religious tradition, the evidence available from the text and its transmission, and interpretations developed by modern scholarship. Where schools, recensions or commentarial lineages disagree, those differences should be identified rather than presented as a single consensus.</p>
    </article>
    <div style="text-align:center;margin:30px 0 50px">
      <button class="primary-btn" id="exploreScriptureBtn" style="padding:14px 28px;font-size:16px">Explore ${escapeHTML(title)} →</button>
    </div>
  `;

  bindBreadcrumbs();
  document.getElementById("exploreScriptureBtn").addEventListener("click", () => {
    const contentItem = { ...currentPath[currentPath.length - 1] };
    delete contentItem.type;
    delete contentItem.scriptureId;
    currentPath[currentPath.length - 1] = contentItem;
    history.pushState(
      { dharmaJnana: true, path: [...currentPath] },
      "",
      location.href
    );
    renderCurrent();
  });
}

function renderCurrent() {
  hero.style.display = "none";
const item = currentPath[currentPath.length - 1];

if (!item) return renderHome();

renderMusicControl();

  if (item.type === "rigveda-intro") return renderRigvedaIntro();
  if (item.type === "scripture-intro") return renderScriptureIntro(item);
  if (item.type === "mandala") return renderMandala(item);
  if (item.type === "section") return renderSection(item);
  if (item.type === "purana-language") return renderPuranaLanguage(item);

  const children = item.children || [];
  const scripture = getScriptureForCurrentPath();

  // Isha Upanishad: open its mantra section directly, using the Rigveda-style
  // combined Sanskrit, transliteration, Hindi and English verse cards.
  if (
    scripture &&
    scripture.slug === "isha-upanishad" &&
    item.name === "Isha Upanishad" &&
    !children.length
  ) {
    const ishaSection = db.sections.find(section =>
      section.scripture_id === scripture.id &&
      !section.parent_section_id &&
      (section.section_type || "").toLowerCase() === "upanishad" &&
      (section.title || "").toLowerCase() === "isha upanishad"
    );

    if (ishaSection) {
      return renderSection({
        name: "Isha Upanishad",
        type: "section",
        sectionId: ishaSection.id,
        scriptureId: scripture.id,
        allowUntrackedSection: true
      });
    }
  }

  if (scripture && isPuranaScripture(scripture) && !children.length) {
    return renderPuranaLanguages(item, scripture);
  }

  // Generic language navigation for scriptures with language-root sections
  // (for example, Chāndogya Upaniṣad's Sanskrit and English branches).
  if (scripture && !children.length) {
    const languageRoots = db.sections
      .filter(section =>
        section.scripture_id === scripture.id &&
        !section.parent_section_id &&
        (section.section_type || "").toLowerCase() === "language"
      )
      .sort((a, b) => {
        const order = { sanskrit: 0, hindi: 1, english: 2 };
        const aName = (a.title || "").toLowerCase();
        const bName = (b.title || "").toLowerCase();
        const aKey = Object.keys(order).find(key => aName.includes(key));
        const bKey = Object.keys(order).find(key => bName.includes(key));
        return (order[aKey] ?? 99) - (order[bKey] ?? 99);
      });

    if (languageRoots.length) {
      return renderScriptureLanguages(item, scripture, languageRoots);
    }
  }

  let dbSections = [];
// Valmiki Ramayana: load Sargas inside each Kanda.
const ramayanaKandas = {
  "Bala Kanda": "1",
  "Ayodhya Kanda": "2",
  "Aranya Kanda": "3",
  "Kishkindha Kanda": "4",
  "Sundara Kanda": "5",
  "Yuddha Kanda": "6",
  "Uttara Kanda": "7"
};

const ramayanaKandaNumber = ramayanaKandas[item.name];

if (
  scripture &&
  scripture.slug === "valmiki-ramayana" &&
  ramayanaKandaNumber
) {
  const kandaSection = db.sections.find(s =>
    s.scripture_id === scripture.id &&
    s.section_type === "kanda" &&
    s.section_number === ramayanaKandaNumber
  );

  if (kandaSection) {
    dbSections = db.sections
      .filter(s =>
        s.parent_section_id === kandaSection.id &&
        s.section_type === "sarga"
      )
      .sort((a, b) =>
        Number(a.section_number) - Number(b.section_number)
      );
  }
    }
  // Special handling for Atharvaveda Kandas.
  const kandaMatch = item.name.match(/^Kanda\s+(\d+)$/i);

  if (
    kandaMatch &&
    scripture &&
    (scripture.slug === "atharvaveda" ||
     scripture.title.toLowerCase() === "atharvaveda")
  ) {
    const kandaNumber = Number(kandaMatch[1]);

    const kandaSection = db.sections.find(s =>
      s.scripture_id === scripture.id &&
      (s.section_type || "").toLowerCase() === "kanda" &&
      Number(s.section_number) === kandaNumber
    );

    if (kandaSection) {
      dbSections = db.sections
        .filter(s =>
          s.parent_section_id === kandaSection.id &&
          (s.section_type || "").toLowerCase() === "sukta"
        )
        .sort((a, b) =>
          Number(a.section_number) - Number(b.section_number)
        );
    }
  }

  // Existing section lookup for other collections.
    if (!children.length && !dbSections.length && scripture) {
    const normalize = value =>
      (value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    if (
  scripture.slug === "mahabharata" ||
  item.name.toLowerCase().includes("parva")
) {
      const parvaAliases = {
  "vanaparva": "vanaaranyakaparva",
  "bhishmaparva": "bhismaparva",
  "shalyaparva": "salyaparva",
  "anushasanaparva": "anusasanaparva",
  "ashramavasikaparva": "asramavasikaparva",
  "ashvamedhikaparva": "asvamedhikaparva"
};

const itemName = normalize(item.name);
const targetName = parvaAliases[itemName] || itemName;

const selectedParva = db.sections.find(s =>
  s.scripture_id === scripture.id &&
  (s.section_type || "").toLowerCase() === "parva" &&
  (
    normalize(s.title) === targetName ||
    normalize(s.title).replace("parva", "") === itemName.replace("parva", "")
  )
);

      if (selectedParva) {
        dbSections = db.sections
          .filter(s =>
            s.parent_section_id === selectedParva.id &&
            (s.section_type || "").toLowerCase() === "adhyaya"
          )
          .sort((a, b) =>
            Number(a.section_number) - Number(b.section_number)
          );
      }
    } else {
      dbSections = db.sections.filter(s =>
        s.scripture_id === scripture.id &&
        (
          (s.title || "").toLowerCase().includes(item.name.toLowerCase()) ||
          item.name.toLowerCase().includes((s.title || "").toLowerCase())
        )
      );
    }
    }

  let listHtml = "";

  if (children.length) {
    listHtml = `
      <div class="item-list">
        ${children.map((child, i) => `
          <button class="item-card${availabilityClass(child)}" data-child="${i}">
            <span>
              <strong>${escapeHTML(child.name)}${availabilityDot(child)}</strong>
              <small>${escapeHTML(child.description || "Explore this collection")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    `;
  } else if (dbSections.length) {
    listHtml = `
      <div class="item-list">
        ${dbSections.map((sec, i) => `
          <button class="item-card" data-dbsec="${i}">
            <span>
              <strong>${escapeHTML(
                sec.title || "Sukta " + sec.section_number
              )}</strong>
              <small>${escapeHTML(sec.section_type || "Section")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    `;
  } else {
    listHtml = `
      <div class="empty-state">
        <h3>${escapeHTML(item.name)}</h3>
        <p>This collection is listed in the library. Its text content will appear here as it is added to the database.</p>
      </div>
    `;
  }

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>${escapeHTML(item.description || "Explore this collection.")}</p>
    </div>
    ${listHtml}
  `;

  bindBreadcrumbs();

  main.querySelectorAll("[data-child]").forEach(btn => {
    btn.addEventListener("click", () =>
      openItem(children[Number(btn.dataset.child)])
    );
  });

  main.querySelectorAll("[data-dbsec]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sec = dbSections[Number(btn.dataset.dbsec)];

      openItem({
        name: sec.title || "Sukta " + sec.section_number,
        type: "section",
        sectionId: sec.id
      });
    });
  });
}



function renderMusicControl() {
  let button = document.getElementById("musicControl");

  if (button) return;

  button = document.createElement("button");
  button.id = "musicControl";

  button.style.cssText = `
    position:fixed;
    bottom:20px;
    right:18px;
    z-index:99999;
    background:linear-gradient(135deg,#6b2638,#421522);
    color:#f5dfaa;
    border:1px solid #c5a45b;
    border-radius:30px;
    padding:11px 18px;
    font-family:inherit;
    font-size:13px;
    cursor:pointer;
    box-shadow:0 4px 14px rgba(80,30,35,0.25);
  `;

  function updateButton() {
  tanpuraPlaying = !tanpura.paused;

  button.textContent = tanpuraPlaying
    ? "Ⅱ Pause Music"
    : "▶ Play Music";
  }

  button.addEventListener("click", async () => {
    try {
      if (tanpura.paused) {
        await tanpura.play();
      } else {
        tanpura.pause();
      }

      updateButton();
    } catch (error) {
      console.error("Music control error:", error);
    }
  });

  tanpura.addEventListener("play", updateButton);
  tanpura.addEventListener("pause", updateButton);

  document.body.appendChild(button);

  updateButton();
}



function renderMandala(item) {
  const scripture = findScripture("Rigveda");
  const sections = scripture ? db.sections.filter(s => s.scripture_id === scripture.id) : [];
  const mandalaNumber = Number(item.number);

  const matching = sections.filter(section => {
    const type = (section.section_type || "").toLowerCase();

    if (section.parent_section_id) {
      const parent = sections.find(s => s.id === section.parent_section_id);
      return parent && Number(parent.section_number) === mandalaNumber;
    }

    return mandalaNumber === 10 && type === "sukta" &&
      Number(section.section_number) === 129;
  });

  // Sort Suktas numerically: 1, 2, 3 ... 10, 11 ...
  matching.sort((a, b) =>
    Number(a.section_number) - Number(b.section_number)
  );

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>Rigveda · Explore the Suktas of this Mandala.</p>
    </div>
    ${matching.length ? `
      <div class="item-list">
        ${matching.map((sec, i) => `
          <button class="item-card" data-mandalasec="${i}">
            <span>
              <strong>${escapeHTML(sec.title || "Sukta " + sec.section_number)}</strong>
              <small>${escapeHTML(sec.section_type || "Section")} ${escapeHTML(sec.section_number || "")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    ` : `
      <div class="empty-state">
        <h3>No Suktas added yet</h3>
        <p>This Mandala is part of the complete catalogue. Its Suktas will appear here when added to Supabase.</p>
      </div>
    `}
  `;

  bindBreadcrumbs();
  main.querySelectorAll("[data-mandalasec]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sec = matching[Number(btn.dataset.mandalasec)];
      openItem({
        name: sec.title || "Section " + sec.section_number,
        type: "section",
        sectionId: sec.id
      });
    });
  });
}




function isPuranaScripture(scripture) {
  const identity = `${scripture?.title || ""} ${scripture?.slug || ""}`.toLowerCase();
  return identity.includes("purana") ||
    currentPath.some(item => (item.name || "").toLowerCase() === "puranas");
}

const puranaLanguages = [
  { name: "Sanskrit Text", code: "sa" },
  { name: "Hindi Translation", code: "hi" },
  { name: "English Translation", code: "en" }
];

function renderPuranaLanguages(item, scripture) {
  const availableLanguages = scripture.slug === "bhagavata-purana"
    ? puranaLanguages.filter(language => language.code !== "hi")
    : puranaLanguages;

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>Select the language section.</p>
    </div>
    <div class="item-list">
      ${availableLanguages.map((language, index) => `
        <button class="item-card" data-purana-language="${index}">
          <span>
            <strong>${escapeHTML(language.name)}</strong>
            <small>Browse the original divisions and chapters</small>
          </span>
          <span class="item-arrow">›</span>
        </button>
      `).join("")}
    </div>
  `;

  bindBreadcrumbs();
  main.querySelectorAll("[data-purana-language]").forEach(button => {
    button.addEventListener("click", () => {
      const language = availableLanguages[Number(button.dataset.puranaLanguage)];
      openItem({
        name: language.name,
        type: "purana-language",
        language: language.code,
        scriptureId: scripture.id
      });
    });
  });
}

function renderScriptureLanguages(item, scripture, languageRoots) {
  const languageCodeFor = title => {
    const value = (title || "").toLowerCase();
    if (value.includes("sanskrit")) return "sa";
    if (value.includes("hindi")) return "hi";
    if (value.includes("english")) return "en";
    return value;
  };

  const displayNameFor = title => {
    const code = languageCodeFor(title);
    if (code === "sa") return "Sanskrit Text";
    if (code === "hi") return "Hindi Translation";
    if (code === "en") return "English Translation";
    return title;
  };

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>Select the language section.</p>
    </div>
    <div class="item-list">
      ${languageRoots.map((root, index) => `
        <button class="item-card" data-scripture-language="${index}">
          <span>
            <strong>${escapeHTML(displayNameFor(root.title))}</strong>
            <small>Browse the original divisions and chapters</small>
          </span>
          <span class="item-arrow">›</span>
        </button>
      `).join("")}
    </div>
  `;

  bindBreadcrumbs();
  main.querySelectorAll("[data-scripture-language]").forEach(button => {
    button.addEventListener("click", () => {
      const root = languageRoots[Number(button.dataset.scriptureLanguage)];
      openItem({
        name: root.title,
        type: "section",
        sectionId: root.id,
        language: languageCodeFor(root.title),
        scriptureId: scripture.id
      });
    });
  });
}

function getPuranaLanguageRoot(scriptureId, languageCode) {
  const labels = {
    sa: ["sanskrit text", "sanskrit"],
    hi: ["hindi translation", "hindi"],
    en: ["english translation", "english"]
  };
  const accepted = labels[languageCode] || [];

  return db.sections.find(section =>
    section.scripture_id === scriptureId &&
    !section.parent_section_id &&
    (
      (section.section_type || "").toLowerCase() === "language" &&
      accepted.some(label => (section.title || "").toLowerCase().trim() === label)
    )
  ) || db.sections.find(section =>
    section.scripture_id === scriptureId &&
    accepted.some(label => (section.title || "").toLowerCase().trim() === label)
  );
}

function renderPuranaLanguage(item) {
  let root = getPuranaLanguageRoot(item.scriptureId, item.language);

  // Hindi/English translations may share the Sanskrit division hierarchy
  // without having a separate language-root record.
  if (!root && item.language !== "sa") {
    root = getPuranaLanguageRoot(item.scriptureId, "sa");
  }

  if (!root) {
    main.innerHTML = `
      ${renderBreadcrumb()}
      <div class="browse-title">
        <h1>${escapeHTML(item.name)}</h1>
      </div>
      <div class="empty-state">
        <h3>Content coming soon</h3>
        <p>This language section is ready for its original divisions and chapters to be added.</p>
      </div>
    `;
    bindBreadcrumbs();
    return;
  }

  let divisions = db.sections
    .filter(section => section.parent_section_id === root.id)
    .sort((a, b) => Number(a.section_number) - Number(b.section_number));

  // Do not show empty Mahatmya placeholder sections as duplicate divisions.
  divisions = divisions.filter(section => {
    const label = `${section.title || ""} ${section.section_type || ""}`.toLowerCase();
    if (!label.includes("mahatmya")) return true;
    return db.sections.some(child => child.parent_section_id === section.id);
  });


  // Hindi translations are attached to the Sanskrit verse records.
  // If the Hindi language root has no separate division tree, reuse the
  // existing Sanskrit Skandha/chapter hierarchy without duplicating data.
  const hasOnlyMahatmyaPlaceholders = divisions.length > 0 &&
    divisions.every(section =>
      `${section.title || ""} ${section.section_type || ""}`.toLowerCase().includes("mahatmya")
    );

  if ((!divisions.length || hasOnlyMahatmyaPlaceholders) && item.language !== "sa") {
    const sanskritRoot = getPuranaLanguageRoot(item.scriptureId, "sa");
    if (sanskritRoot) {
      const sanskritDivisions = db.sections
        .filter(section => section.parent_section_id === sanskritRoot.id)
        .sort((a, b) => Number(a.section_number) - Number(b.section_number));
      if (sanskritDivisions.length) {
        divisions = sanskritDivisions;
        root = sanskritRoot;
      }
    }
  }

  const scripture = db.scriptures.find(candidate => candidate.id === item.scriptureId);
  if (scripture?.slug === "bhagavata-purana") {
    divisions = divisions.filter(section => {
      const label = `${section.title || ""} ${section.section_type || ""}`.toLowerCase();
      return !label.includes("mahatmya");
    });
  }

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>${escapeHTML(root.title || item.name)} · Browse the original divisions.</p>
    </div>
    ${divisions.length ? `
      <div class="item-list">
        ${divisions.map((section, index) => `
          <button class="item-card" data-purana-division="${index}">
            <span>
              <strong>${escapeHTML(section.title || "Section " + section.section_number)}</strong>
              <small>${escapeHTML(section.section_type || "Division")} ${escapeHTML(section.section_number || "")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    ` : `
      <div class="empty-state">
        <h3>No divisions added yet</h3>
        <p>The language section exists. Its divisions and chapters will appear here when added to the database.</p>
      </div>
    `}
  `;

  bindBreadcrumbs();
  main.querySelectorAll("[data-purana-division]").forEach(button => {
    const section = divisions[Number(button.dataset.puranaDivision)];
    button.addEventListener("click", () => openItem({
      name: section.title || "Section " + section.section_number,
      type: "section",
      sectionId: section.id,
      language: item.language,
      scriptureId: item.scriptureId
    }));
  });
}

function getUniqueLanguageTranslations(rows, languageNames) {
  const seen = new Set();

  return (rows || []).filter(row => {
    const language = String(row.language || "").trim().toLowerCase();
    const translation = String(row.translation || "").trim();

    if (!languageNames.includes(language) || !translation) return false;

    const key = translation
      .normalize("NFKC")
      .replace(/\\s+/g, " ")
      .trim()
      .toLowerCase();

    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getPuranaLanguageForSection(section) {
  const labels = {
    sa: ["sanskrit text", "sanskrit"],
    hi: ["hindi translation", "hindi"],
    en: ["english translation", "english"]
  };
  let current = section;
  let safety = 0;

  while (current && safety++ < 25) {
    const title = (current.title || "").toLowerCase().trim();
    const type = (current.section_type || "").toLowerCase();

    for (const [code, names] of Object.entries(labels)) {
      if ((type === "language" && names.includes(title)) ||
          names.includes(title)) return code;
    }

    current = current.parent_section_id
      ? db.sections.find(candidate => candidate.id === current.parent_section_id)
      : null;
  }

  return null;
}

async function fetchSectionQueryWithTimeout(query, label) {
  let timeoutId;

  try {
    return await Promise.race([
      query,
      new Promise((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error(label + " request timed out after 15 seconds.")),
          15000
        );
      })
    ]);
  } finally {
    clearTimeout(timeoutId);
  }
}

async function recordReadingHistory(section, item, scripture, language) {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user?.id || !scripture?.id || !section?.id) return;

    const { error } = await supabase.from("reading_history").upsert({
      user_id: session.user.id,
      scripture_id: scripture.id,
      section_id: section.id,
      scripture_title: scripture.title || "Scripture",
      section_title: section.title || item.name || "Section",
      language: language || "all",
      last_read_at: new Date().toISOString()
    }, { onConflict: "user_id,section_id,language" });

    if (error) console.error("Reading history could not be saved:", error.message);
  } catch (error) {
    console.error("Reading history could not be saved:", error);
  }
}

async function renderSection(item) {
  const section = db.sections.find(s => s.id === item.sectionId);

  if (!section) return showEmpty(item.name);

  const childSections = db.sections
    .filter(child => child.parent_section_id === section.id)
    .sort((a, b) => {
      // Chāndogya Upaniṣad: order each parent's immediate children
      // by their stored sequence_number. Other scriptures retain their
      // existing section_number ordering.
      if (section.scripture_id === "18c3fea2-94cf-49c8-9289-9b8156bb2317") {
        return Number(a.sequence_number) - Number(b.sequence_number);
      }

      return Number(a.section_number) - Number(b.section_number);
    });

  // Skandhas and other parent sections contain chapter sections, not verses.
  if (childSections.length) {
    main.innerHTML = `
      ${renderBreadcrumb()}
      <div class="browse-title">
        <h1>${escapeHTML(item.name)}</h1>
        <p>${escapeHTML(section.section_type || "Scripture section")} · Browse chapters.</p>
      </div>
      <div class="item-list">
        ${childSections.map((child, index) => `
          <button class="item-card" data-child-section="${index}">
            <span>
              <strong>${escapeHTML(child.title || "Section " + child.section_number)}</strong>
              <small>${escapeHTML(child.section_type || "Chapter")} ${escapeHTML(child.section_number || "")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    `;
    bindBreadcrumbs();
    main.querySelectorAll("[data-child-section]").forEach(button => {
      const child = childSections[Number(button.dataset.childSection)];
      button.addEventListener("click", () => openItem({
        name: child.title || "Section " + child.section_number,
        type: "section",
        sectionId: child.id,
        language: item.language,
        scriptureId: item.scriptureId
      }));
    });
    return;
  }

  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title">
      <h1>${escapeHTML(item.name)}</h1>
      <p>${escapeHTML(section.section_type || "Scripture section")}</p>
    </div>
    <div class="status">Loading verses...</div>
  `;

  bindBreadcrumbs();
  const sectionStatus = main.querySelector(".status");

  try {
    // Fetch large sections in pages to avoid Supabase response timeouts.
    const verses = [];
    const pageSize = 500;
    let verseOffset = 0;

    while (true) {
      if (sectionStatus && sectionStatus.isConnected) {
        sectionStatus.textContent = "Fetching Sanskrit mantras...";
      }

      const { data: versePage, error: verseError } =
        await fetchSectionQueryWithTimeout(
          supabase
            .from("verses")
            .select("*")
            .eq("section_id", section.id)
            .eq("status", "published")
            .order("verse_number", { ascending: true })
            .range(verseOffset, verseOffset + pageSize - 1),
          "Sanskrit mantras"
        );

      if (verseError) throw verseError;
      if (!versePage || versePage.length === 0) break;

      verses.push(...versePage);
      if (versePage.length < pageSize) break;
      verseOffset += pageSize;
    }

    if (!verses || !verses.length) {
      if (currentPath[currentPath.length - 1]?.sectionId === section.id) {
        showEmpty(item.name);
      }
      return;
    }

    verses.sort((a, b) =>
      String(a.verse_number).localeCompare(
        String(b.verse_number),
        undefined,
        { numeric: true }
      )
    );

    const verseIds = verses.map(v => v.id);
    const translations = [];

    // Keep each IN filter small; very large URL parameters can fail or time out.
    const idBatchSize = 200;
    for (let i = 0; i < verseIds.length; i += idBatchSize) {
      const idBatch = verseIds.slice(i, i + idBatchSize);
      if (sectionStatus && sectionStatus.isConnected) {
        sectionStatus.textContent = "Fetching Hindi and English translations...";
      }

      const { data: translationRows, error: translationError } =
        await fetchSectionQueryWithTimeout(
          supabase
            .from("translations")
            .select("*")
            .in("verse_id", idBatch),
          "Hindi and English translations"
        );

      if (translationError) throw translationError;
      translations.push(...(translationRows || []));
    }

    // Do not display results if the user has navigated elsewhere.
    const activeItem = currentPath[currentPath.length - 1];
    const isActiveIshaRoute =
      item.allowUntrackedSection === true &&
      activeItem?.name === item.name &&
      activeItem?.type !== "section" &&
      item.scriptureId === section.scripture_id;

    if (activeItem?.sectionId !== section.id && !isActiveIshaRoute) {
      return;
    }

    const translationsByVerse = new Map();

    (translations || []).forEach(t => {
      if (!translationsByVerse.has(t.verse_id)) {
        translationsByVerse.set(t.verse_id, []);
      }

      translationsByVerse.get(t.verse_id).push(t);
    });

    const currentScripture = db.scriptures.find(
      scripture => scripture.id === section.scripture_id
    );
    const puranaLanguage = item.language ||
      (currentScripture && isPuranaScripture(currentScripture)
        ? getPuranaLanguageForSection(section)
        : null);

    const cards = verses.map(verse => {
      const verseTranslations =
        translationsByVerse.get(verse.id) || [];

      const hindi = getUniqueLanguageTranslations(
        verseTranslations, ["hi", "hindi"]
      );

      const english = getUniqueLanguageTranslations(
        verseTranslations, ["en", "english"]
      );

      if (puranaLanguage === "sa") {
        return `
          <article class="verse-card">
            <div class="verse-number">VERSE ${escapeHTML(verse.verse_number)}</div>
            <div class="sanskrit">${escapeHTML(verse.sanskrit)}</div>
          </article>
        `;
      }

      if (puranaLanguage === "hi" || puranaLanguage === "en") {
        const selectedTranslations = puranaLanguage === "hi" ? hindi : english;
        const directVerseTranslation = puranaLanguage === "en"
          ? String(verse.english || "").trim()
          : "";

        return `
          <article class="verse-card">
            <div class="verse-number">VERSE ${escapeHTML(verse.verse_number)}</div>
            ${selectedTranslations.length
              ? selectedTranslations.map(translation => `
                  <div class="verse-detail" style="border:0;padding:0;margin:0">
                    <p>${escapeHTML(String(translation.translation).trim())}</p>
                  </div>
                `).join("")
              : directVerseTranslation
                ? `
                    <div class="verse-detail" style="border:0;padding:0;margin:0">
                      <p>${escapeHTML(directVerseTranslation)}</p>
                    </div>
                  `
                : `<p class="status">Translation not available for this verse.</p>`}
          </article>
        `;
      }

      return `
        <article class="verse-card">
          <div class="verse-number">
            VERSE ${escapeHTML(verse.verse_number)}
          </div>

          <div class="verse-detail" style="border:0;padding:0;margin:0">
            <h4>Sanskrit Original</h4>
            <div class="sanskrit">${escapeHTML(verse.sanskrit)}</div>
          </div>

          ${verse.transliteration ? `
            <div class="verse-detail">
              <h4>English Transliteration</h4>
              <p class="transliteration">
                ${escapeHTML(verse.transliteration)}
              </p>
            </div>
          ` : ""}

          ${hindi.map(t => `
            <div class="verse-detail">
              <h4>Hindi Translation</h4>
              <p>${escapeHTML(t.translation)}</p>
            </div>
          `).join("")}

          ${english.map(t => `
            <div class="verse-detail">
              <h4>English Translation</h4>
              <p>${escapeHTML(t.translation)}</p>
            </div>
          `).join("")}

          ${verse.word_meanings ? `
            <div class="verse-detail">
              <h4>Word-by-word Meaning (Padartha)</h4>
              <p>${formatWordMeanings(verse.word_meanings)}</p>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    main.innerHTML = `
      ${renderBreadcrumb()}
      <div class="browse-title">
        <h1>${escapeHTML(item.name)}</h1>
        <p>${escapeHTML(section.section_type || "Scripture section")}</p>
      </div>
      ${cards}
    `;

    bindBreadcrumbs();
    void recordReadingHistory(section, item, currentScripture, puranaLanguage);

  } catch (err) {
    console.error("Section loading error:", err);

    // Update the original loading element directly so a navigation-state
    // mismatch cannot hide the actual request error.
    if (sectionStatus && sectionStatus.isConnected) {
      sectionStatus.textContent = "Unable to load this section: " + err.message;
    }
  }
}


function formatWordMeanings(data) {
  if (Array.isArray(data)) {
    return data.map(item => typeof item === "object" && item !== null
      ? Object.entries(item).map(([k, v]) => `${escapeHTML(k)}: ${escapeHTML(v)}`).join(" — ")
      : escapeHTML(item)).join("\n");
  }
  if (typeof data === "object" && data !== null) {
    return Object.entries(data).map(([k, v]) => `${escapeHTML(k)}: ${escapeHTML(v)}`).join("\n");
  }
  return escapeHTML(data);
}

function showEmpty(name) {
  main.innerHTML = `
    ${renderBreadcrumb()}
    <div class="browse-title"><h1>${escapeHTML(name)}</h1></div>
    <div class="empty-state">
      <h3>Content coming soon</h3>
      <p>This section is already part of the DharmaJnana catalogue. Its verses and translations will appear here when added to the database.</p>
    </div>
  `;
  bindBreadcrumbs();
}

function bindBreadcrumbs() {
  main.querySelectorAll("[data-crumb]").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.crumb;

      if (val === "home") {
        return goHome();
      }

      if (val === "categories") {
        return showCategories();
      }

      const targetDepth = Number(val) + 1;
      const stepsBack = currentPath.length - targetDepth;

      if (stepsBack > 0) {
        history.go(-stepsBack);
      }
    });
  });
}


function searchLibrary() {
  const query = document.getElementById("searchInput").value.trim();
  if (!query) return;

  closeMenu();
  hero.style.display = "block";

  // Normalize text while preserving Hindi and other scripts.
  const normalize = value =>
    String(value ?? "")
      .normalize("NFKD")
      .toLowerCase()
      .replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();

  const terms = normalize(query).split(/\s+/).filter(Boolean);

  if (!terms.length) return;

  const matches = value => {
    const text = normalize(value);
    return terms.every(term => text.includes(term));
  };

  // Build lookup indexes once instead of repeatedly scanning arrays.
  const sectionById = new Map(
    db.sections.map(s => [s.id, s])
  );

  const scriptureById = new Map(
    db.scriptures.map(s => [s.id, s])
  );

  const translationsByVerse = new Map();

  db.translations.forEach(t => {
    if (!translationsByVerse.has(t.verse_id)) {
      translationsByVerse.set(t.verse_id, []);
    }

    translationsByVerse.get(t.verse_id).push(t);
  });

  // Cache section context to avoid repeatedly traversing parents.
  const contextCache = new Map();

  function getSectionContext(section) {
    if (!section) return "";

    if (contextCache.has(section.id)) {
      return contextCache.get(section.id);
    }

    const parts = [];
    let current = section;
    let safety = 0;

    while (current && safety++ < 25) {
      parts.push(
        current.title,
        current.section_type,
        current.section_number
      );

      current = current.parent_section_id
        ? sectionById.get(current.parent_section_id)
        : null;
    }

    const scripture = scriptureById.get(section.scripture_id);

    if (scripture) {
      parts.push(
        scripture.title,
        scripture.title_hindi,
        scripture.slug,
        scripture.description
      );
    }

    const context = parts.join(" ");
    contextCache.set(section.id, context);

    return context;
  }

  // Search the website catalogue.
  const catalogueMatches = [];

  function searchCatalogue(items, path = []) {
    items.forEach(item => {
      const currentPath = [...path, item.name];

      const searchable = [
        ...currentPath,
        item.description,
        item.type,
        item.number
      ].join(" ");

      if (matches(searchable)) {
        catalogueMatches.push({ item, path: currentPath });
      }

      if (item.children?.length) {
        searchCatalogue(item.children, currentPath);
      }
    });
  }

  searchCatalogue(catalogue);

  // Search scriptures.
  const scriptureMatches = db.scriptures.filter(s =>
    matches([
      s.title,
      s.title_hindi,
      s.slug,
      s.description
    ].join(" "))
  );

  // Search sections.
  const sectionMatches = db.sections.filter(section =>
    matches(getSectionContext(section))
  );

  // Search verses using indexed section and translation lookups.
  const verseMatches = [];

  for (const verse of db.verses) {
    const section = sectionById.get(verse.section_id);
    if (!section) continue;

    const translations = translationsByVerse.get(verse.id) || [];

    const searchable = [
      verse.sanskrit,
      verse.transliteration,
      verse.verse_number,
      JSON.stringify(verse.word_meanings || ""),
      translations.map(t => t.translation).join(" "),
      getSectionContext(section)
    ].join(" ");

    if (matches(searchable)) {
      verseMatches.push(verse);
    }
  }

  // Limit displayed results to keep the page responsive.
  const catalogueResults = catalogueMatches.slice(0, 50);
  const scriptureResults = scriptureMatches.slice(0, 50);
  const sectionResults = sectionMatches.slice(0, 50);
  const verseResults = verseMatches.slice(0, 50);

  let results = "";

  if (catalogueResults.length) {
    results += `
      <div class="section-heading">
        <h2>Scripture Catalogue</h2>
      </div>
      <div class="item-list">
        ${catalogueResults.map((match, index) => `
          <button class="item-card" data-catalogue-result="${index}">
            <span>
              <strong>${escapeHTML(match.item.name)}</strong>
              <small>${escapeHTML(match.path.slice(0, -1).join(" › ") || "Main Category")}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  if (scriptureResults.length) {
    results += `
      <div class="section-heading">
        <h2>Scriptures in Database</h2>
      </div>
      <div class="item-list">
        ${scriptureResults.map(s => `
          <div class="item-card">
            <span>
              <strong>${escapeHTML(s.title)}</strong>
              <small>Database Scripture</small>
            </span>
          </div>
        `).join("")}
      </div>
    `;
  }

  if (sectionResults.length) {
    results += `
      <div class="section-heading">
        <h2>Scripture Sections</h2>
      </div>
      <div class="item-list">
        ${sectionResults.map((s, index) => `
          <button class="item-card" data-section-result="${index}">
            <span>
              <strong>${escapeHTML(s.title || "Section " + s.section_number)}</strong>
              <small>${escapeHTML(getSectionContext(s))}</small>
            </span>
            <span class="item-arrow">›</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  if (verseResults.length) {
    results += `
      <div class="section-heading">
        <h2>Verses and Translations</h2>
      </div>
      ${verseResults.map((v, index) => {
        const section = sectionById.get(v.section_id);
        const scripture = section
          ? scriptureById.get(section.scripture_id)
          : null;

        return `
          <button class="verse-card"
            data-verse-result="${index}"
            style="width:100%;text-align:left;cursor:pointer">
            <strong>${escapeHTML(scripture?.title || "Scripture")}</strong>
            <div class="verse-number">
              ${escapeHTML(section?.title || "")}
              · Verse ${escapeHTML(v.verse_number)}
            </div>
            <div class="sanskrit">${escapeHTML(v.sanskrit)}</div>
            <p class="transliteration">
              ${escapeHTML(v.transliteration || "")}
            </p>
          </button>
        `;
      }).join("")}
    `;
  }

  main.innerHTML = `
    <div class="section-heading">
      <h2>Search Results</h2>
      <p>Results for "${escapeHTML(query)}"</p>
      <p>${catalogueMatches.length + scriptureMatches.length +
        sectionMatches.length + verseMatches.length} matches found</p>
    </div>

    ${results || `
      <div class="empty-state">
        <h3>No matching content found</h3>
        <p>Try another search.</p>
      </div>
    `}
  `;

  // Open catalogue results.
  main.querySelectorAll("[data-catalogue-result]").forEach(btn => {
    btn.addEventListener("click", () => {
      const match = catalogueResults[
        Number(btn.dataset.catalogueResult)
      ];

      currentPath = [];
      let items = catalogue;

      for (const name of match.path) {
        const found = items.find(item => item.name === name);
        if (!found) return;

        currentPath.push(found);
        items = found.children || [];
      }

      renderCurrent();
    });
  });

  // Open database sections.
  main.querySelectorAll("[data-section-result]").forEach(btn => {
    btn.addEventListener("click", () => {
      const section = sectionResults[
        Number(btn.dataset.sectionResult)
      ];

      currentPath = [{
        name: section.title || "Section",
        type: "section",
        sectionId: section.id
      }];

      renderCurrent();
    });
  });

  // Open the section containing a verse.
  main.querySelectorAll("[data-verse-result]").forEach(btn => {
    btn.addEventListener("click", () => {
      const verse = verseResults[
        Number(btn.dataset.verseResult)
      ];

      const section = sectionById.get(verse.section_id);
      if (!section) return;

      currentPath = [{
        name: section.title || "Section",
        type: "section",
        sectionId: section.id
      }];

      renderCurrent();
    });
  });

  console.log("Search completed:", {
    query,
    catalogue: catalogueMatches.length,
    scriptures: scriptureMatches.length,
    sections: sectionMatches.length,
    verses: verseMatches.length
  });
}



  
    


function showAbout() {
  closeMenu();
  hero.style.display = "none";
  main.innerHTML = `
    <div class="section-heading">
      <h2>About DharmaJnana</h2>
      <p>A digital space for the study, preservation and exploration of Hindu scriptures and Indian knowledge traditions.</p>
    </div>
    <div class="about-content" style="line-height:1.85">
      <section>
        <h3>About the Initiative</h3>
        <p>DharmaJnana is an independent digital knowledge initiative created to make the textual heritage of Hindu traditions easier to access, read and explore. It brings together scriptural texts and learning resources in one place, with an emphasis on thoughtful presentation, clarity and respect for the depth and diversity of Indian philosophical traditions.</p>
        <p>The name DharmaJnana brings together two ideas: <em>dharma</em>, which concerns right conduct, responsibility and the principles that sustain life and society; and <em>jnana</em>, meaning knowledge or understanding. The initiative aims to encourage the study of texts and ideas that have shaped India's intellectual, spiritual and cultural life.</p>
      </section>

      <section>
        <h3>Our Purpose</h3>
        <p>Many important works of the Indian tradition are distributed across different editions, languages and sources. Finding, reading and comparing them can be difficult for students and general readers. DharmaJnana seeks to reduce that difficulty by organising texts and supporting material in an accessible digital format.</p>
        <p>Its purpose is not simply to make texts available, but to encourage readers to engage with them, examine their ideas and develop an informed understanding through study.</p>
      </section>

      <section>
        <h3>The Scripture Library</h3>
        <p>The library is being developed as a structured collection of Hindu scriptures and related works. Depending on the text and the material available, readers may find Sanskrit originals, IAST transliteration, Hindi and English translations, word meanings, introductions and explanatory resources.</p>
        <p>Texts are organised to help readers navigate their original divisions and sequence. The aim is to make sustained reading and reference easier while retaining the structure of the source works.</p>
      </section>

      <section>
        <h3>Our Vision</h3>
        <p>We envision a digital space where traditional knowledge can be approached with both respect and critical inquiry. Indian philosophical and scriptural traditions contain diverse schools of thought, interpretations and methods of reasoning. Their study benefits from careful reading, comparison and open-minded discussion.</p>
        <p>DharmaJnana hopes to support students, researchers, practitioners and curious readers in exploring these traditions at their own pace.</p>
      </section>

      <section>
        <h3>DharmaJnana Opinion</h3>
        <p>DharmaJnana Opinion is a space for longer reflections and considered perspectives on subjects connected with society, culture, philosophy, education and public life. It provides room to present arguments, examine questions and engage with ideas beyond the presentation of scriptural texts.</p>
      </section>

      <section>
        <h3>Reader Opinions</h3>
        <p>Knowledge grows through exchange. The Reader Opinions section gives visitors an opportunity to submit their own views and reflections. It is intended to make space for a range of perspectives and encourage constructive, thoughtful engagement among readers.</p>
      </section>

      <section>
        <h3>Daily Mantra Sadhna</h3>
        <p>Daily Mantra Sadhna offers a simple space for personal mantra practice. It is designed to help readers maintain a regular practice and, for registered users, keep track of recent practice history and cumulative repetition counts.</p>
      </section>

      <section>
        <h3>Our Approach</h3>
        <p>DharmaJnana aims to follow a careful and balanced approach to presenting traditional knowledge:</p>
        <ul>
          <li><strong>Respect for source texts:</strong> preserve the structure and wording of original works as accurately as possible.</li>
          <li><strong>Clarity and accessibility:</strong> organise material so that readers can navigate and understand it more easily.</li>
          <li><strong>Intellectual openness:</strong> recognise that texts may have different interpretations and that complex questions deserve careful examination.</li>
          <li><strong>Research-oriented presentation:</strong> distinguish source material, translation and interpretation wherever possible.</li>
          <li><strong>Continuous development:</strong> improve and expand the library as texts and resources are prepared.</li>
        </ul>
        <p>DharmaJnana is an evolving independent initiative. It does not claim to represent every Hindu tradition or to provide the final interpretation of any scripture. Readers are encouraged to consult source texts, compare translations and form considered conclusions through their own study.</p>
      </section>
    </div>
  `;
}

function showContact() {
  closeMenu();
  hero.style.display = "none";
  main.innerHTML = `
    <div class="section-heading">
      <h2>Contact Us</h2>
      <p>For enquiries, suggestions, corrections and contributions to DharmaJnana.</p>
    </div>
    <div class="about-content" style="line-height:1.85">
      <p>For any questions or to get in touch with us, you can email:</p>
      <p style="margin:22px 0;font-size:1.1rem">
        <strong>Email:</strong>
        <a href="mailto:dharmajnana.in@gmail.com">dharmajnana.in@gmail.com</a>
      </p>
      <p>We welcome thoughtful feedback, scripture-related queries and suggestions that can help improve the library.</p>

      <section style="margin-top:28px">
        <h3>Complaints and Grievances</h3>
        <p>If you wish to report content or raise a concern relating to DharmaJnana, please email us at the address above. You may contact us about:</p>
        <ul>
          <li>Copyright or intellectual property concerns.</li>
          <li>Content that may be unlawful or inappropriate.</li>
          <li>Privacy or personal information concerns.</li>
          <li>Reader submissions, comments or account-related issues.</li>
        </ul>
        <p>Please include the relevant page or content link and a clear description of your concern so that it can be reviewed.</p>
        <p>We will review complaints and respond as appropriate.</p>
      </section>
    </div>
  `;
}

document.getElementById("brandHome").addEventListener("click", goHome);
document.getElementById("menuBtn").addEventListener("click", () => nav.classList.toggle("open"));
document.getElementById("searchBtn").addEventListener("click", searchLibrary);
document.getElementById("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") searchLibrary();
});
nav.querySelectorAll("[data-nav]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.nav;
    if (target === "home") goHome();
    if (target === "scriptures") showCategories();
    if (target === "about") showAbout();
    if (target === "contact") showContact();
  });
});

await loadDatabase();

const requestedSectionId = new URLSearchParams(location.search).get("section");
if (requestedSectionId) {
  const requestedSection = db.sections.find(section => section.id === requestedSectionId);
  if (requestedSection) {
    const requestedScripture = db.scriptures.find(scripture => scripture.id === requestedSection.scripture_id);
    currentPath = [{
      name: requestedSection.title || "Section",
      type: "section",
      sectionId: requestedSection.id,
      scriptureId: requestedSection.scripture_id
    }];
    hero.style.display = "none";
    renderCurrent();
  } else {
    renderHome();
  }
} else {
  renderHome();
}

/* Toggle the Opinion navigation dropdown. */
(()=>{
 const dropdown=document.getElementById("opinionDropdown");
 const toggle=dropdown?.querySelector(".nav-dropdown-toggle");
 if(!dropdown||!toggle)return;
 toggle.addEventListener("click",event=>{
  event.stopPropagation();
  const open=dropdown.classList.toggle("open");
  toggle.setAttribute("aria-expanded",String(open));
 });
 document.addEventListener("click",event=>{
  if(!dropdown.contains(event.target)){
   dropdown.classList.remove("open");
   toggle.setAttribute("aria-expanded","false");
  }
 });
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){
   dropdown.classList.remove("open");
   toggle.setAttribute("aria-expanded","false");
   toggle.focus();
  }
 });
})();

