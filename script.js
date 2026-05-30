const dimensions = [
  {
    id: "material",
    label: "Material",
    colorClass: "material",
    keywords: ["mycelium", "wood", "timber", "bamboo", "concrete", "brick", "steel", "glass", "shell", "stone", "fabric", "textile", "bioplastic", "clay", "paper", "recycled"],
    advice: "add a material system, such as mycelium, bamboo, timber, shell-based concrete, recycled plastic, or textile membranes",
  },
  {
    id: "form",
    label: "Form",
    colorClass: "form",
    keywords: ["pavilion", "tower", "courtyard", "arch", "dome", "folded", "modular", "spiral", "minimal surface", "organic", "cellular", "porous", "facade", "canopy", "installation"],
    advice: "describe the spatial form or geometry more explicitly",
  },
  {
    id: "function",
    label: "Function",
    colorClass: "function",
    keywords: ["gallery", "classroom", "housing", "shelter", "seating", "exhibition", "learning", "workshop", "market", "library", "studio", "public", "community", "performance"],
    advice: "define the social or functional purpose of the design",
  },
  {
    id: "sustainability",
    label: "Sustainability",
    colorClass: "sustainability",
    keywords: ["sustainable", "biodegradable", "low-carbon", "carbon", "circular", "climate", "ventilation", "shade", "passive", "renewable", "reuse", "grown", "natural", "ecological"],
    advice: "specify an environmental goal, such as low-carbon fabrication, passive cooling, biodegradability, or reuse",
  },
  {
    id: "fabrication",
    label: "Fabrication",
    colorClass: "fabrication",
    keywords: ["fabrication", "3d printing", "4d printing", "robotic", "assembly", "mold", "mould", "cast", "grown", "laser cut", "cnc", "parametric", "modular"],
    advice: "include how the design could be made, assembled, grown, cast, printed, or fabricated",
  },
  {
    id: "atmosphere",
    label: "Atmosphere",
    colorClass: "atmosphere",
    keywords: ["calm", "playful", "ritual", "immersive", "quiet", "warm", "transparent", "soft", "monumental", "intimate", "futuristic", "organic", "meditative"],
    advice: "add an experiential atmosphere or emotional quality",
  },
  {
    id: "site",
    label: "Site",
    colorClass: "site",
    keywords: ["coastal", "urban", "rural", "campus", "park", "museum", "river", "desert", "forest", "village", "city", "heritage", "public space", "courtyard"],
    advice: "locate the proposal in a site or cultural context",
  },
  {
    id: "reference",
    label: "Reference",
    colorClass: "reference",
    keywords: ["inspired by", "based on", "like", "resembling", "coral", "reef", "vernacular", "traditional", "gothic", "brutalist", "biomimetic", "heritage", "craft"],
    advice: "add a visual, cultural, biological, or architectural reference",
  },
];

const samples = {
  mycelium:
    "Design a lightweight pavilion made of mycelium panels, inspired by coral reefs, with natural ventilation and modular assembly for a coastal public park.",
  heritage:
    "Create an AI-assisted exhibition gallery for built cultural heritage, using translucent timber screens, archival projections, and quiet circulation for visitors in an old urban courtyard.",
  climate:
    "Design a climate classroom for university students, built with bamboo frames and recycled textile membranes, optimized for shade, cross ventilation, and collaborative workshops.",
  ritual:
    "Imagine an immersive ritual installation made from shell-based concrete and soft fabric canopies, combining sound, light, and circular movement in a museum atrium.",
};

const promptInput = document.querySelector("#promptInput");
const analyzeButton = document.querySelector("#analyzeButton");
const improveButton = document.querySelector("#improveButton");
const clearButton = document.querySelector("#clearButton");
const copyButton = document.querySelector("#copyButton");
const scoreValue = document.querySelector("#scoreValue");
const scoreMeter = document.querySelector("#scoreMeter");
const wordCount = document.querySelector("#wordCount");
const dimensionCount = document.querySelector("#dimensionCount");
const missingCount = document.querySelector("#missingCount");
const dimensionList = document.querySelector("#dimensionList");
const promptMap = document.querySelector("#promptMap");
const suggestionList = document.querySelector("#suggestionList");
const reportOutput = document.querySelector("#reportOutput");

function normalize(text) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function findMatches(text, keywords) {
  const normalized = normalize(text);
  return keywords.filter((keyword) => normalized.includes(keyword.toLowerCase()));
}

function countWords(text) {
  return normalize(text).split(/\s+/).filter(Boolean).length;
}

function analyzePrompt() {
  const text = promptInput.value.trim();
  const words = countWords(text);
  const results = dimensions.map((dimension) => ({
    ...dimension,
    matches: findMatches(text, dimension.keywords),
  }));
  const present = results.filter((item) => item.matches.length > 0);
  const missing = results.filter((item) => item.matches.length === 0);
  const lengthScore = Math.min(24, Math.round(words * 0.8));
  const dimensionScore = present.length * 8;
  const specificityBonus = Math.min(12, present.reduce((sum, item) => sum + Math.min(2, item.matches.length), 0));
  const score = Math.min(100, lengthScore + dimensionScore + specificityBonus);

  renderResults({ text, words, results, present, missing, score });
}

function renderResults(analysis) {
  scoreValue.textContent = analysis.score;
  scoreMeter.style.width = `${analysis.score}%`;
  wordCount.textContent = analysis.words;
  dimensionCount.textContent = analysis.present.length;
  missingCount.textContent = analysis.missing.length;

  dimensionList.innerHTML = "";
  analysis.results.forEach((item) => {
    const card = document.createElement("div");
    card.className = `dimension ${item.matches.length ? "" : "missing"}`;
    const content = item.matches.length ? item.matches.join(", ") : "Not detected";
    card.innerHTML = `<strong>${item.label}</strong><span>${content}</span>`;
    dimensionList.appendChild(card);
  });

  promptMap.innerHTML = "";
  analysis.present.forEach((item) => {
    item.matches.slice(0, 4).forEach((match) => {
      const token = document.createElement("span");
      token.className = `map-token ${item.colorClass}`;
      token.textContent = `${item.label}: ${match}`;
      promptMap.appendChild(token);
    });
  });

  suggestionList.innerHTML = "";
  const suggestions = buildSuggestions(analysis);
  suggestions.forEach((suggestion) => {
    const li = document.createElement("li");
    li.textContent = suggestion;
    suggestionList.appendChild(li);
  });

  reportOutput.textContent = buildReport(analysis, suggestions);
}

function buildSuggestions(analysis) {
  const suggestions = [];
  analysis.missing.slice(0, 5).forEach((item) => {
    suggestions.push(`Consider adding ${item.advice}.`);
  });

  if (analysis.words < 22) {
    suggestions.push("The prompt is quite short. Add site, scale, users, material constraints, and intended atmosphere.");
  }

  if (!/\b(student|visitor|resident|child|community|public|designer|user|audience|people)\b/i.test(analysis.text)) {
    suggestions.push("Clarify who the design is for, such as students, visitors, residents, or a local community.");
  }

  if (!/\bsmall|large|temporary|permanent|modular|one-room|multi-story|urban-scale|pavilion-scale\b/i.test(analysis.text)) {
    suggestions.push("Define the scale or duration of the design, such as temporary pavilion, modular installation, or permanent public structure.");
  }

  return suggestions.slice(0, 7);
}

function buildImprovedPrompt() {
  const text = promptInput.value.trim();
  const analysis = getCurrentAnalysis();
  const additions = [];
  const missingIds = analysis.missing.map((item) => item.id);

  if (missingIds.includes("site")) additions.push("situated in a specific urban or ecological context");
  if (missingIds.includes("function")) additions.push("serving a clearly defined public or educational function");
  if (missingIds.includes("sustainability")) additions.push("with a measurable sustainability goal such as passive cooling or biodegradable materials");
  if (missingIds.includes("fabrication")) additions.push("using an explicit fabrication or assembly method");
  if (missingIds.includes("atmosphere")) additions.push("creating a distinct experiential atmosphere");
  if (!/\b(student|visitor|resident|community|public|audience|people)\b/i.test(text)) additions.push("for a named user group");

  const suffix = additions.length ? `, ${additions.join(", ")}` : ", with clearer constraints for scale, users, site, and material logic";
  promptInput.value = `${text.replace(/[.。]\s*$/, "")}${suffix}.`;
  analyzePrompt();
}

function getCurrentAnalysis() {
  const text = promptInput.value.trim();
  const words = countWords(text);
  const results = dimensions.map((dimension) => ({
    ...dimension,
    matches: findMatches(text, dimension.keywords),
  }));
  const present = results.filter((item) => item.matches.length > 0);
  const missing = results.filter((item) => item.matches.length === 0);
  const lengthScore = Math.min(24, Math.round(words * 0.8));
  const dimensionScore = present.length * 8;
  const specificityBonus = Math.min(12, present.reduce((sum, item) => sum + Math.min(2, item.matches.length), 0));
  const score = Math.min(100, lengthScore + dimensionScore + specificityBonus);
  return { text, words, results, present, missing, score };
}

function buildReport(analysis, suggestions) {
  const present = analysis.present.map((item) => `${item.label}: ${item.matches.join(", ")}`).join("\n");
  const missing = analysis.missing.map((item) => item.label).join(", ");
  return [
    "PromptAtlas Analysis Report",
    "",
    `Prompt: ${analysis.text}`,
    "",
    `Specificity score: ${analysis.score}/100`,
    `Word count: ${analysis.words}`,
    `Detected dimensions: ${analysis.present.length}/${dimensions.length}`,
    "",
    "Detected cues:",
    present || "None detected",
    "",
    `Missing dimensions: ${missing || "None"}`,
    "",
    "Revision suggestions:",
    ...suggestions.map((item, index) => `${index + 1}. ${item}`),
  ].join("\n");
}

function copyReport() {
  const report = reportOutput.textContent;
  if (!report) return;
  if (!navigator.clipboard) {
    const range = document.createRange();
    range.selectNodeContents(reportOutput);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = "Selected";
    window.setTimeout(() => {
      copyButton.textContent = "Copy Report";
    }, 1200);
    return;
  }
  navigator.clipboard.writeText(report).then(() => {
    copyButton.textContent = "Copied";
    window.setTimeout(() => {
      copyButton.textContent = "Copy Report";
    }, 1200);
  });
}

document.querySelectorAll("[data-sample]").forEach((button) => {
  button.addEventListener("click", () => {
    promptInput.value = samples[button.dataset.sample];
    analyzePrompt();
  });
});

analyzeButton.addEventListener("click", analyzePrompt);
improveButton.addEventListener("click", buildImprovedPrompt);
clearButton.addEventListener("click", () => {
  promptInput.value = "";
  analyzePrompt();
  promptInput.focus();
});
copyButton.addEventListener("click", copyReport);
promptInput.addEventListener("input", analyzePrompt);

analyzePrompt();
