const PROJECTS_DATABASE = [
  {
    id: "adapt-undp",
    category: "climate",
    year: "2022–2025",
    en: {
      title:
        "Improving Adaptive Capacity and Risk Management of Rural Communities in Mongolia (ADAPT)",
      partner: "UNDP, GCF",
      desc: "Advisory services and assessment of climate resilience and adaptation measures for rural herders against natural disasters such as droughts and dzuds (c_PROF/2022/013).",
      m1l: "Coverage",
      m1v: "4 Rural Regions",
      m2l: "Deliverable",
      m2v: "Adaptation Action Plans",
    },
    mn: {
      title:
        "Монгол Улсын хөдөөгийн иргэдийн уур амьсгалын өөрчлөлтөд дасан зохицох чадавх ба эрсдэлийн удирдлага (ADAPT)",
      partner: "НҮБХХ, Уур амьсгалын ногоон сан",
      desc: "Ган, зуд зэрэг байгалийн эрсдэлт үзэгдлээс малчдыг хамгаалах дасан зохицох арга хэмжээ, чадавхын үнэлгээ, зөвлөх үйлчилгээ (c_PROF/2022/013).",
      m1l: "Хамрах хүрээ",
      m1v: "4 бүс нутаг",
      m2l: "Үр дүн",
      m2v: "Дасан зохицох төлөвлөгөө",
    },
  },
  {
    id: "nap006-undp",
    category: "climate",
    year: "2021–2024",
    en: {
      title:
        "Building Capacity to Advance National Adaptation Plan Process in Mongolia (NAP006)",
      partner: "UNDP, GCF",
      desc: "Consultancy services to streamline the National Adaptation Plan process and assess the capacities of sector scientists and policymakers.",
      m1l: "Project Code",
      m1v: "NAP006 National Project",
      m2l: "Output",
      m2v: "National Capacity Report",
    },
    mn: {
      title:
        "Монгол Улсын Үндэсний дасан зохицох төлөвлөгөөний үйл явцыг ахиулах чадавх бэхжүүлэх төсөл (NAP006)",
      partner: "НҮБХХ, Уур амьсгалын ногоон сан",
      desc: "Үндэсний дасан зохицох төлөвлөгөөний хэрэгжилтийг уялдуулах, салбарын эрдэмтэд, бодлого тодорхойлогчдын чадавхыг үнэлэх зөвлөх үйлчилгээ.",
      m1l: "Төслийн код",
      m1v: "NAP006 Үндэсний төсөл",
      m2l: "Тайлан",
      m2v: "Чадавхын үнэлгээний тайлан",
    },
  },
  {
    id: "unep-clean-air",
    category: "air",
    year: "2020–2023",
    en: {
      title:
        "Air Quality Assessment for Health and Development Policies in Asia and the Pacific",
      partner: "UN Environment Programme (UNEP)",
      desc: "International study under the Asia-Pacific Clean Air Partnership evaluating air pollution levels and public health risks in Mongolia.",
      m1l: "Partner",
      m1v: "UNEP Clean Air Partnership",
      m2l: "Analysis",
      m2v: "PM2.5 & Health Modeling",
    },
    mn: {
      title:
        "Ази, Номхон далайн бүсийн эрүүл мэнд, хөгжлийн бодлогод зориулсан агаарын чанарын үнэлгээ",
      partner: "НҮБ-ын Байгаль орчны хөтөлбөр (UNEP)",
      desc: "Ази-Номхон далайн цэвэр агаарын түншлэлийн хүрээнд Монгол Улс дахь агаарын бохирдол, нийгмийн эрүүл мэндийн эрсдэлийг үнэлсэн олон улсын судалгаа.",
      m1l: "Түнш",
      m1v: "UNEP Цэвэр агаарын түншлэл",
      m2l: "Шинжилгээ",
      m2v: "PM2.5 ба эрүүл мэндийн загвар",
    },
  },
  {
    id: "jica-air-quality",
    category: "air",
    year: "2018–2022",
    en: {
      title:
        "Capacity Development Project for Air Pollution Control in Ulaanbaatar City (Phase III)",
      partner: "JICA (Japan)",
      desc: "Improving measurement accuracy at capital city monitoring stations, conducting emission source inventories, and training national specialists.",
      m1l: "Phase",
      m1v: "Phase III (JICA)",
      m2l: "Key Result",
      m2v: "Automated Monitoring Network",
    },
    mn: {
      title:
        "Улаанбаатар хотын агаарын бохирдлыг бууруулах чадавх бэхжүүлэх төсөл (III үе шат)",
      partner: "JICA (Япон)",
      desc: "Нийслэлийн хяналт шинжилгээний станцуудын хэмжилтийн нарийвчлалыг сайжруулах, бохирдуулагч эх үүсвэрийн тооллого хийх, мэргэжилтэн бэлтгэх.",
      m1l: "Үе шат",
      m1v: "III үе шат (JICA)",
      m2l: "Гол үр дүн",
      m2v: "Автомат хяналтын сүлжээ",
    },
  },
  {
    id: "german-air-mgmt",
    category: "air",
    year: "2017–2019",
    en: {
      title:
        "Air Quality Assessment and Management Advisory Project in Mongolia",
      partner: "Government of Germany",
      desc: "Comprehensive evaluation performed by the Society's scientists and consultants to strengthen air pollution source management and regulatory frameworks.",
      m1l: "Type",
      m1v: "Technical Advisory",
      m2l: "Implementer",
      m2v: "German-Mongolian Advisory Team",
    },
    mn: {
      title:
        "Монгол Улсын агаарын чанарын үнэлгээ ба менежментийн зөвлөх төсөл",
      partner: "ХБНГУ-ын Засгийн газар",
      desc: "Агаарын бохирдлын эх үүсвэрийн удирдлага, зохицуулалтын орчныг бэхжүүлэхэд чиглэсэн Нийгэмлэгийн эрдэмтэн, зөвлөхүүдийн цогц үнэлгээ.",
      m1l: "Төрөл",
      m1v: "Техникийн зөвлөх үйлчилгээ",
      m2l: "Хэрэгжүүлэгч",
      m2v: "Герман-Монголын зөвлөх баг",
    },
  },
  {
    id: "railway-spring-flood",
    category: "water",
    year: "2004",
    en: {
      title:
        "Spring Snowmelt Flood Forecasting for 22 Hydraulic Structures Along the Northern Railway",
      partner: "UBTZ Track Service",
      desc: "Developed snow depth, snowmelt, and hydrological models along the Ulaanbaatar–Darkhan and Salkhit–Erdenet railway lines to provide spring flood forecasts.",
      m1l: "Structures Covered",
      m1v: "22 Culvert Points",
      m2l: "Impact",
      m2v: "0% Incident Rate",
    },
    mn: {
      title:
        "Умардын төмөр замын дагуух 22 ус зүйн байгууламжийн хаврын шар усны үерийн урьдчилсан мэдээ",
      partner: "УБТЗ Замын аж ахуй",
      desc: "Улаанбаатар–Дархан, Салхит–Эрдэнэт чиглэлийн төмөр замын дагуу цасны зузаан, хайлалт, ус зүйн тооцооны загвар боловсруулж, үерийн урьдчилсан мэдээ гаргасан.",
      m1l: "Хамрах цэг",
      m1v: "22 хоолой, байгууламж",
      m2l: "Нөлөө",
      m2v: "0% ослын эрсдэл",
    },
  },
  {
    id: "erdene-shugui-gef",
    category: "desert",
    year: "2003–2005",
    en: {
      title:
        "“Erdene Shugui” Desertification Control & Willow Plantation Project (Erdenedalai, Dundgovi)",
      partner: "UN GEF Small Grants Programme (GEF/SGP)",
      desc: "Model desertification control project featuring a 2-hectare protective fence, over 2,900 Khalkhgol, Tuul, and Orkhon willow saplings, and a 200m deep well in the steppe zone.",
      m1l: "Area Size",
      m1v: "2.0 ha Protected Zone",
      m2l: "Trees Planted",
      m2v: "2,900+ Saplings",
    },
    mn: {
      title:
        "“Эрдэнэ шүгүйн” цөлжилттэй тэмцэх, бургас тарих төсөл (Дундговь, Эрдэнэдалай)",
      partner: "НҮБ-ын ГЭФ Жижиг төслийн хөтөлбөр",
      desc: "Хээрийн бүсэд 2 га хамгаалалтын хашаа, Халх гол, Туул, Орхоны 2,900 гаруй бургасны суулгац, 200 м гүний худаг бүхий цөлжилттэй тэмцэх загвар төсөл.",
      m1l: "Талбайн хэмжээ",
      m1v: "2.0 га хамгаалалттай талбай",
      m2l: "Тарьсан мод",
      m2v: "2,900+ суулгац",
    },
  },
  {
    id: "pasture-herders-jemr",
    category: "desert",
    year: "2000–2003",
    en: {
      title:
        "Impact of Climate Change on Herder Household Livelihoods & Drought/Dzud Research",
      partner: "Ministry of Finance, JEMR LLC",
      desc: "Investigated drought, dzud, and ecosystem vulnerability across Zavkhan, Tuv, Dundgovi, Khentii, and Bulgan aimags, conducting economic loss assessments.",
      m1l: "Scope",
      m1v: "5 Aimags, 30+ Soums",
      m2l: "Study Type",
      m2v: "Household Livelihood Assessment",
    },
    mn: {
      title:
        "Уур амьсгалын өөрчлөлтийн малчин өрхийн амьжиргаанд үзүүлэх нөлөө ба ган, зудын судалгаа",
      partner: "Сангийн яам, ЖЭМР ХХК",
      desc: "Завхан, Төв, Дундговь, Хэнтий, Булган аймгийн нутагт ган, зуд болон экосистемийн эмзэг байдлыг судалж, эдийн засгийн хохирлын үнэлгээ хийсэн.",
      m1l: "Хамрах хүрээ",
      m1v: "5 аймаг, 30+ сум",
      m2l: "Судалгааны төрөл",
      m2v: "Өрхийн амьжиргааны үнэлгээ",
    },
  },
  {
    id: "protected-areas-tech",
    category: "climate",
    year: "2024–2025",
    en: {
      title:
        "Remote-Controlled Monitoring Cameras & Solar Power Solutions for Protected Areas",
      partner: "Ministry of Environment and Tourism (Project/2024090402)",
      desc: "Technical advisory services for automated systems continuously monitoring ecosystem conditions, wildlife migration, and microclimates in Strictly Protected Areas.",
      m1l: "Client",
      m1v: "MET Advisory Service",
      m2l: "Technology",
      m2v: "Solar Power & Remote Cameras",
    },
    mn: {
      title:
        "Тусгай хамгаалалттай газар нутгийн алсын зайн хяналтын камер ба нарны эрчим хүчний шийдэл",
      partner: "БОАЖЯ (Project/2024090402)",
      desc: "Дархан цаазат газрын экосистем, зэрлэг амьтдын шилжилт, бичил уур амьсгалыг тасралтгүй хянах автомат системийн техникийн зөвлөх үйлчилгээ.",
      m1l: "Захиалагч",
      m1v: "БОАЖЯ-ны зөвлөх үйлчилгээ",
      m2l: "Технологи",
      m2v: "Нарны эрчим хүч ба алсын камер",
    },
  },
];

const SYMBOL_DATA = {
  air: {
    icon: "cloud-sun",
    color: "#0096c7",
    en: {
      title: "Atmosphere and Meteorological Science (Top Eye)",
      desc: "The upward-reaching flame/eye at the apex of the three-eyed Chandmani jewel represents aerospace and atmospheric research—examining the atmosphere enveloping our Earth, weather patterns, winds, storms, precipitation, and climate variability as a whole.",
      note: 'Designer\'s Note: "When the Buddha attained enlightenment, the third eye was bestowed from the heavens... These three eyes express the concepts of air, water, and earth."',
    },
    mn: {
      title: "Агаар мандал ба цаг уурын шинжлэх ухаан (Дээд нүд)",
      desc: "Гурван нүдэт Чандмань эрдэнийн оройн дээш тэмүүлсэн дөл/нүд нь агаар мандал, сансрын судлалыг илэрхийлж, дэлхийг бүрхсэн агаар мандал, цаг агаарын төлөв, салхи, шуурга, хур тунадас, уур амьсгалын хэлбэлзлийг цогцоор нь судална.",
      note: 'Зохиогчийн тайлбар: "Бурхан багш гэгээрэхэд тэнгэрээс гурав дахь нүд заяасан... Эдгээр гурван нүд нь агаар, ус, газрын ойлголтыг илэрхийлнэ."',
    },
  },
  water: {
    icon: "droplets",
    color: "#03045e",
    en: {
      title: "Hydrosphere and Hydrological Science (Left Eye)",
      desc: "The deep blue eye on the left symbolizes hydrological science—studying the life-sustaining rivers, lakes, springs, glaciers, groundwater reserves, and the laws governing the global water cycle.",
      note: 'Designer\'s Note: "Water is not only the source of life, but also the primary driver behind spring snowmelt floods, droughts, and aridification."',
    },
    mn: {
      title: "Ус мандал ба ус зүйн шинжлэх ухаан (Зүүн нүд)",
      desc: "Зүүн талын гүн хөх нүд нь ус зүйн шинжлэх ухааныг бэлгэдэж, амьдралыг тэтгэгч гол мөрөн, нуур, булаг шанд, мөстөл, газрын доорх усны нөөц болон усны эргэлтийн зүй тогтлыг илэрхийлнэ.",
      note: 'Зохиогчийн тайлбар: "Ус нь амьдралын эх булаг төдийгүй хаврын шар усны үер, ган, хуурайшилтын гол хөдөлгөгч хүч юм."',
    },
  },
  land: {
    icon: "sprout",
    color: "#0077b6",
    en: {
      title: "Biosphere, Soil, and Ecology (Right Eye)",
      desc: "The azure-green eye on the right represents soil, vegetation cover, pastures, forest ecosystems, and maintaining ecological balance against desertification and land degradation. Viewed alternatively, the three eyes also resemble three leaves symbolizing nature's greenery.",
      note: 'Designer\'s Note: "Viewed from another perspective, the three eyes take the shape of three leaves (representing ecology and the natural environment)."',
    },
    mn: {
      title: "Шим мандал, хөрс ба экологи (Баруун нүд)",
      desc: "Баруун талын ногоон туяат нүд нь хөрс, ургамлын бүрхэвч, бэлчээр, ойн экосистем, цөлжилт ба газрын доройтлын эсрэг экологийн тэнцвэрийг хадгалахыг бэлгэднэ. Өөр өнцгөөс харвал гурван нүд нь байгалийн ногоон навчис мэт харагдана.",
      note: 'Зохиогчийн тайлбар: "Өөр талаас нь харвал гурван нүд нь байгаль, экологийн ногоон гурван навчийн дүрсийг агуулдаг."',
    },
  },
  wisdom: {
    icon: "eye",
    color: "#14213d",
    en: {
      title: "Human Intellect and the 3 Dimensions of Time (Central Core)",
      desc: "The central pivot signifies the scientist's vision and intellectual capacity to perceive the PAST, PRESENT, and FUTURE with clarity. It embodies the philosophy that even in the modern era of computers and electronics, nature's state cannot be accurately determined without human insight.",
      note: "Designer's Note: \"Even in today's electronic age, meteorological conditions cannot be accurately determined without the involvement of human vision and intellect.\"",
    },
    mn: {
      title: "Хүний оюун ухаан ба цаг хугацааны 3 хэмжээс (Төв цөм)",
      desc: "Төвийн цөм нь судлаачийн ӨНГӨРСӨН, ОДОО, ИРЭЭДҮЙ-г тодорхой харах хараа, оюун ухааныг илтгэнэ. Компьютер, электроникийн эрин үед ч хүний оролцоо, шинжилгээгүйгээр байгалийн төлвийг бүрэн тодорхойлох боломжгүй гэсэн үзэл баримтлалыг шингээжээ.",
      note: 'Зохиогчийн тайлбар: "Өнөөгийн электроник эрин зуунд ч хүний хараа, оюун ухааны оролцоогүйгээр цаг агаарын нөхцөлийг нарийн тодорхойлох аргагүй."',
    },
  },
  base: {
    icon: "shield",
    color: "#785008",
    en: {
      title: "The True Pure Path (White Background)",
      desc: "The pure white background upon which the three eyes rest symbolizes the Mongolian Hydrometeorological Society's commitment to conducting all its endeavors along a path of scientific ethics, integrity, and pure truth.",
      note: 'Designer\'s Note: "This symbolizes the idea that the Society will carry out its activities along an honest, pure, and righteous path."',
    },
    mn: {
      title: "Үнэн зөв, ариун тэгш зам (Цагаан суурь)",
      desc: "Гурван нүд орших тунгалаг цагаан суурь нь Монголын Ус Цаг Уурын Нийгэмлэг бүх үйл ажиллагаагаа шинжлэх ухааны ёс зүй, шударга зарчим, үнэн бодит байдлын замд явуулахыг бэлгэднэ.",
      note: 'Зохиогчийн тайлбар: "Нийгэмлэг үйл ажиллагаагаа шударга, ариун, зөв замаар явуулах санааг илэрхийлнэ."',
    },
  },
  compass: {
    icon: "compass",
    color: "#b08d57",
    en: {
      title: "Observation Network Across 4 Directions & 8 Points (Rays)",
      desc: "The eight golden rays around the outer perimeter represent the 24-hour continuous hydrometeorological measurements, observation posts, and monitoring technologies operating across all corners of Mongolia and the world.",
      note: 'Designer\'s Note: "Expresses meteorological observation and analysis across the four cardinal directions and eight intercardinal points, symbolizing measurement and observation technology."',
    },
    mn: {
      title: "4 зүг, 8 завсрын чиглэлийн ажиглалтын сүлжээ (Цацраг)",
      desc: "Гадна хүрээг тойрсон алтан шаргал цацрагууд нь Монгол орны болон дэлхийн өнцөг булан бүрд 24 цагаар тасралтгүй явагддаг ус цаг уурын хэмжилт, ажиглалтын харуул, станцын технологийг илэрхийлнэ.",
      note: 'Зохиогчийн тайлбар: "Дөрвөн зүг, найман завсрын чиглэлийн цаг уурын ажиглалт, шинжилгээ болон хэмжилтийн технологийг бэлгэднэ."',
    },
  },
  ring: {
    icon: "globe",
    color: "#14213d",
    en: {
      title: "The Earth and Atmospheric Halo (Blue Outer Ring)",
      desc: "The deep navy circular ring bearing the Society's name in Mongolian and English represents our home planet Earth and the protective atmospheric envelope surrounding it.",
      note: 'Designer\'s Note: "The circular blue ring simultaneously represents the atmosphere enveloping our Earth."',
    },
    mn: {
      title: "Эх дэлхий ба агаар мандлын бүрхүүл (Хөх дугуй хүрээ)",
      desc: "Нийгэмлэгийн нэрийг монгол, англи хэлээр агуулсан гүн хөх дугуй хүрээ нь бидний амьдран буй дэлхий болон түүнийг хамгаалах агаар мандлын бүрхүүлийг давхар илэрхийлнэ.",
      note: 'Зохиогчийн тайлбар: "Дугуй хөх хүрээ нь нэгэн зэрэг манай дэлхийг бүрхэн орших агаар мандлыг төлөөлнө."',
    },
  },
};

const FIELD_LABELS = {
  field_met: {
    en: "Meteorology & Numerical Modeling",
    mn: "Цаг уур ба тоон загварчлал",
  },
  field_hydro: { en: "Hydrology & Spring Floods", mn: "Ус зүй ба хаврын үер" },
  field_climate: {
    en: "Climate Change & Adaptation",
    mn: "Уур амьсгалын өөрчлөлт ба дасан зохицол",
  },
  field_air: {
    en: "Air Quality Monitoring",
    mn: "Агаарын чанар, хяналт шинжилгээ",
  },
  field_agro: {
    en: "Agrometeorology & Drought/Dzud",
    mn: "Хөдөө аж ахуйн цаг уур, ган/зуд",
  },
  field_rs: {
    en: "Satellite Remote Sensing & GIS",
    mn: "Зайнаас тандан судлал / GIS",
  },
};

let currentLang = localStorage.getItem("monmetsoc_lang") || "en";
let activeSymbolKey = "air";
let appState = {
  activeCategory: "all",
  searchQuery: "",
  floodInputs: {
    snowDepth: 18,
    tempRate: 4.5,
    soilFrost: 1.0,
    culvertCap: 12.0,
  },
  savedApplication: null,
};

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? "";
}
function refreshIcons() {
  if (window.lucide?.createIcons) window.lucide.createIcons();
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  document.title = t("page_title");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n"));
    if (typeof val === "string" && val) el.innerHTML = val;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = t(el.getAttribute("data-i18n-placeholder"));
    if (typeof val === "string") el.placeholder = val;
  });
  document
    .getElementById("btn-lang-en")
    ?.classList.toggle("active", currentLang === "en");
  document
    .getElementById("btn-lang-mn")
    ?.classList.toggle("active", currentLang === "mn");
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  currentLang = lang;
  localStorage.setItem("monmetsoc_lang", lang);
  applyStaticTranslations();
  selectSymbolPart(activeSymbolKey);
  renderProjects();
  updateFloodModel();
  updateLiveCard();
  if (appState.savedApplication) showSavedBanner(appState.savedApplication);
  refreshIcons();
}

window.addEventListener("DOMContentLoaded", async () => {
  applyStaticTranslations();
  selectSymbolPart(activeSymbolKey);
  renderProjects();
  updateFloodModel();
  updateLiveCard();
  refreshIcons();
  if (window.notebookAppApi?.getAppState) {
    try {
      const loaded = await window.notebookAppApi.getAppState();
      if (loaded?.savedApplication) {
        appState.savedApplication = loaded.savedApplication;
        restoreFormFromState(loaded.savedApplication);
      }
      if (loaded?.floodInputs) {
        appState.floodInputs = loaded.floodInputs;
        restoreFloodModelInputs(loaded.floodInputs);
      }
    } catch (e) {
      console.warn(e);
    }
  }
  window.notebookAppApi?.notifyAppReady?.();
});

function selectSymbolPart(partKey) {
  activeSymbolKey = partKey;
  const item = SYMBOL_DATA[partKey];
  if (!item) return;
  const loc = item[currentLang] || item.en;
  const titleEl = document.getElementById("symbol-card-title");
  if (titleEl)
    titleEl.innerHTML = `<i data-lucide="${item.icon}" style="width:20px;height:20px;stroke:${item.color};"></i><span>${loc.title}</span>`;
  document.getElementById("symbol-card-desc").textContent = loc.desc;
  document.getElementById("symbol-card-footnote").textContent = loc.note;
  document
    .querySelectorAll(".symbol-btn")
    .forEach((b) => b.classList.remove("active"));
  document.getElementById(`btn-sym-${partKey}`)?.classList.add("active");
  refreshIcons();
}

function filterProjects(category) {
  appState.activeCategory = category;
  document
    .querySelectorAll(".filter-chip")
    .forEach((c) =>
      c.classList.toggle("active", c.getAttribute("data-filter") === category),
    );
  renderProjects();
}

function searchProjects(query) {
  appState.searchQuery = query.toLowerCase().trim();
  renderProjects();
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;
  const filtered = PROJECTS_DATABASE.filter((item) => {
    const d = item[currentLang] || item.en;
    return (
      (appState.activeCategory === "all" ||
        item.category === appState.activeCategory) &&
      (!appState.searchQuery ||
        d.title.toLowerCase().includes(appState.searchQuery) ||
        d.desc.toLowerCase().includes(appState.searchQuery) ||
        d.partner.toLowerCase().includes(appState.searchQuery))
    );
  });
  if (!filtered.length) {
    container.innerHTML = `<div style="grid-column:1/-1;padding:var(--space-xl);text-align:center;background:var(--surface-container-low);border:1px dashed var(--outline-variant);border-radius:var(--rounded);"><h4 style="font-size:1.1rem;color:var(--primary);">${t("no_proj_title")}</h4><p style="font-size:0.85rem;color:var(--on-surface-variant);margin-top:4px;">${t("no_proj_desc")}</p></div>`;
    return;
  }
  container.innerHTML = filtered
    .map((item) => {
      const d = item[currentLang] || item.en;
      return `<article class="project-card" id="card-${item.id}"><div><div class="project-tag-row"><span class="project-partner-badge">${d.partner}</span><span class="project-year-badge">${item.year}</span></div><h3 class="project-title">${d.title}</h3><p class="project-desc">${d.desc}</p></div><div class="project-metrics-strip"><div><div class="project-metric-label">${d.m1l}</div><div class="project-metric-val">${d.m1v}</div></div><div><div class="project-metric-label">${d.m2l}</div><div class="project-metric-val">${d.m2v}</div></div></div></article>`;
    })
    .join("");
  refreshIcons();
}

function updateFloodModel() {
  const snowEl = document.getElementById("calc-snow-depth");
  const tempEl = document.getElementById("calc-temp-rate");
  const frostEl = document.getElementById("calc-soil-frost");
  const capEl = document.getElementById("calc-culvert-cap");
  if (!snowEl || !tempEl || !frostEl || !capEl) return;

  const snow = parseFloat(snowEl.value),
    temp = parseFloat(tempEl.value),
    frost = parseFloat(frostEl.value),
    cap = parseFloat(capEl.value);
  const isMn = currentLang === "mn";
  document.getElementById("disp-snow-depth").textContent =
    `${snow} ${isMn ? "см" : "cm"}`;
  document.getElementById("disp-temp-rate").textContent =
    `+${temp.toFixed(1)} ${isMn ? "°C / хоног" : "°C / day"}`;
  document.getElementById("disp-culvert-cap").textContent =
    `${cap.toFixed(1)} ${isMn ? "м³/сек" : "m³/sec"}`;
  document.getElementById("disp-soil-frost").textContent =
    frost === 1.3
      ? t("frost_disp_high")
      : frost === 1.0
        ? t("frost_disp_med")
        : t("frost_disp_low");

  const peakFlow = (snow * 2.2 * ((temp * 1.8) / 24) * frost * 0.055).toFixed(
    1,
  );
  const pct = ((parseFloat(peakFlow) / cap) * 100).toFixed(1);
  document.getElementById("calc-peak-flow").textContent =
    `${peakFlow} ${isMn ? "м³/с" : "m³/s"}`;
  document.getElementById("calc-fill-pct").textContent = `${pct}%`;

  const badge = document.getElementById("calc-risk-badge");
  const rec = document.getElementById("calc-recommendation");
  badge.className = "risk-badge";
  const pctNum = parseFloat(pct);
  if (pctNum < 65) {
    badge.classList.add("risk-low");
    badge.textContent = t("risk_low");
    rec.textContent = t("rec_low")(pct);
  } else if (pctNum <= 95) {
    badge.classList.add("risk-medium");
    badge.textContent = t("risk_med");
    rec.textContent = t("rec_med")(pct);
  } else {
    badge.classList.add("risk-high");
    badge.textContent = t("risk_high");
    rec.textContent = t("rec_high")(peakFlow, pct);
  }

  appState.floodInputs = {
    snowDepth: snow,
    tempRate: temp,
    soilFrost: frost,
    culvertCap: cap,
  };
}

function restoreFloodModelInputs(d) {
  if (!d) return;
  if (d.snowDepth)
    document.getElementById("calc-snow-depth").value = d.snowDepth;
  if (d.tempRate) document.getElementById("calc-temp-rate").value = d.tempRate;
  if (d.soilFrost)
    document.getElementById("calc-soil-frost").value = d.soilFrost;
  if (d.culvertCap)
    document.getElementById("calc-culvert-cap").value = d.culvertCap;
  updateFloodModel();
}

function toggleBylaw(btn) {
  btn.closest(".bylaw-item")?.classList.toggle("open");
}

function selectTier(tierKey) {
  document.getElementById("form-tier-key").value = tierKey;
  document
    .querySelectorAll(".tier-card")
    .forEach((c) => c.classList.remove("selected"));
  document.getElementById(`tier-${tierKey}`)?.classList.add("selected");
  updateLiveCard();
}

function updateLiveCard() {
  const lname = document.getElementById("m-lastname")?.value.trim() || "";
  const fname = document.getElementById("m-firstname")?.value.trim() || "";
  const workplace = document.getElementById("m-workplace")?.value.trim() || "";
  const fieldKey = document.getElementById("m-field")?.value || "field_met";
  const tierKey = document.getElementById("form-tier-key")?.value || "regular";
  document.getElementById("card-name-disp").textContent =
    lname || fname ? `${lname} ${fname}`.trim() : t("card_default_name");
  document.getElementById("card-role-disp").textContent =
    `${TRANSLATIONS[currentLang].tier_names[tierKey]} | ${FIELD_LABELS[fieldKey][currentLang]}`;
  document.getElementById("card-org-disp").textContent = workplace
    ? `${t("card_org_prefix")} ${workplace}`
    : t("card_default_org");
}

function collectAppData(status) {
  return {
    lastname: document.getElementById("m-lastname")?.value || "",
    firstname: document.getElementById("m-firstname")?.value || "",
    reg: document.getElementById("m-reg")?.value || "",
    phone: document.getElementById("m-phone")?.value || "",
    email: document.getElementById("m-email")?.value || "",
    workplace: document.getElementById("m-workplace")?.value || "",
    field: document.getElementById("m-field")?.value || "field_met",
    bio: document.getElementById("m-bio")?.value || "",
    tierKey: document.getElementById("form-tier-key")?.value || "regular",
    submittedAt: new Date().toISOString(),
    status,
  };
}

async function persistAppData(data, cls, html) {
  appState.savedApplication = data;
  try {
    await window.notebookAppApi?.setAppState?.({
      savedApplication: data,
      floodInputs: appState.floodInputs,
    });
  } catch (e) {
    console.warn(e);
  }
  const fb = document.getElementById("form-feedback");
  if (fb) {
    fb.className = `status-msg-box ${cls}`;
    fb.innerHTML = html;
    fb.style.display = "inline-flex";
  }
  showSavedBanner(data);
}

function handleMembershipSubmit(event) {
  event.preventDefault();
  const data = collectAppData("Confirmed");
  persistAppData(
    data,
    "success",
    t("msg_submitted")(TRANSLATIONS[currentLang].tier_names[data.tierKey]),
  );
}

function saveApplicationDraft() {
  persistAppData(collectAppData("Draft"), "draft", t("msg_draft"));
}

function showSavedBanner(data) {
  const banner = document.getElementById("saved-state-banner");
  const text = document.getElementById("saved-summary-text");
  if (!banner || !text) return;
  const dateStr = data.submittedAt
    ? new Date(data.submittedAt).toLocaleDateString(
        currentLang === "mn" ? "mn-MN" : "en-US",
      )
    : "";
  text.textContent = `${data.firstname} (${TRANSLATIONS[currentLang].tier_names[data.tierKey] || ""}) - ${data.status === "Confirmed" ? t("status_confirmed") : t("status_draft")} [${dateStr}]`;
  banner.style.display = "block";
}

function restoreFormFromState(data) {
  if (!data) return;
  [
    "lastname",
    "firstname",
    "reg",
    "phone",
    "email",
    "workplace",
    "bio",
  ].forEach((k) => {
    const el = document.getElementById(`m-${k}`);
    if (el) el.value = data[k] || "";
  });
  if (data.field) document.getElementById("m-field").value = data.field;
  if (data.tierKey) selectTier(data.tierKey);
  updateLiveCard();
  showSavedBanner(data);
}

async function clearSavedDraft() {
  appState.savedApplication = null;
  try {
    await window.notebookAppApi?.setAppState?.({
      savedApplication: null,
      floodInputs: appState.floodInputs,
    });
  } catch (e) {
    console.warn(e);
  }
  document.getElementById("saved-state-banner").style.display = "none";
  document.getElementById("form-feedback").style.display = "none";
}

function handleInquirySubmit(event) {
  event.preventDefault();
  const fb = document.getElementById("inquiry-feedback");
  if (fb) {
    fb.className = "status-msg-box success";
    fb.textContent = t("inq_sent");
    fb.style.display = "inline-flex";
  }
  document.getElementById("inquiry-form")?.reset();
}
