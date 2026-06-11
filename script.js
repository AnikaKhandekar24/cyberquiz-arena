const levels = {
  beginner: {
    name: "Beginner", color: "#53d7aa", icon: "🛡", description: "Build strong everyday cyber habits.", unlock: null,
    questions: [
      { topic: "Phishing", q: "An email says your account will close in 10 minutes unless you click a link. What should you do?", options: ["Click quickly before time runs out", "Reply with your password", "Open the official app or website separately", "Forward it to everyone"], answer: 2, why: "Urgency is a common phishing trick. Visit the service through its official app or a saved address instead of the message link.", tip: "Pressure and fear are clues. Legitimate services give you time to verify." },
      { topic: "Passwords", q: "Which password is the strongest choice?", options: ["anika123", "Password2026!", "Purple-River-Coffee-Planet-82", "mybirthday"], answer: 2, why: "A long, unique passphrase is much harder to guess or crack than a short predictable password.", tip: "Length and uniqueness matter more than swapping one letter for a symbol." },
      { topic: "Privacy", q: "A new game asks for your precise location, contacts, and microphone. What is safest?", options: ["Allow everything", "Review permissions and allow only what the game needs", "Post the request online", "Turn off your screen lock"], answer: 1, why: "Apps should receive only the permissions needed for their main purpose. Extra access increases privacy risk.", tip: "Permissions are not all-or-nothing. You can deny access the app does not need." },
      { topic: "Passwords", q: "What is the safest way to handle passwords for many accounts?", options: ["Reuse one strong password", "Write them in a public note", "Use a trusted password manager", "Share them with a friend"], answer: 2, why: "A password manager can create and store a unique password for every account.", tip: "One leaked password should never unlock your other accounts." },
      { topic: "Phishing", q: "Which detail is the biggest warning sign in a login link?", options: ["It uses your first name", "The domain is slightly misspelled", "The logo looks correct", "The message has a footer"], answer: 1, why: "Attackers often register look-alike domains. The actual domain matters more than logos or page design.", tip: "Read domains from right to left and check the exact site name before signing in." }
    ]
  },
  intermediate: {
    name: "Intermediate", color: "#ffd666", icon: "⚡", description: "Investigate trickier digital situations.", unlock: "beginner",
    questions: [
      { topic: "Phishing", q: "A coworker sends an unexpected cloud document asking you to sign in. The display name is correct. What next?", options: ["Sign in because the name matches", "Verify through another channel before opening", "Download and rename it", "Disable antivirus first"], answer: 1, why: "Display names can be spoofed or compromised. Confirm unexpected requests using a trusted channel.", tip: "Trust the person, but verify the unusual request." },
      { topic: "Passwords", q: "A website reports a breach involving your reused password. What is the best first response?", options: ["Change only that website", "Wait to see what happens", "Change it everywhere it was reused and enable MFA", "Delete your browser history"], answer: 2, why: "Attackers test leaked credentials on other sites. Replace every reused copy and add MFA.", tip: "Credential stuffing turns one breached password into many compromised accounts." },
      { topic: "Privacy", q: "Which social media post creates the clearest security risk?", options: ["A photo of lunch", "A public photo showing a boarding pass barcode", "A book recommendation", "A landscape photo"], answer: 1, why: "Boarding passes can expose booking details and identifiers that may help someone access travel information.", tip: "Look beyond the subject of a photo. Backgrounds, documents, and barcodes can expose data." },
      { topic: "Web safety", q: "A public Wi-Fi network has the same name as the café. What should you remember?", options: ["Matching names guarantee safety", "HTTPS and a trusted VPN reduce risk", "Turn off your device password", "Banking is always safe on public Wi-Fi"], answer: 1, why: "Network names can be copied. Prefer encrypted connections and avoid sensitive activity on untrusted networks.", tip: "An official-looking network name is not proof that you control who operates it." },
      { topic: "Phishing", q: "A QR code poster promises a free prize. What is the safest action?", options: ["Scan and install anything requested", "Inspect the destination before entering information", "Share it before opening", "Disable browser warnings"], answer: 1, why: "QR codes hide their destination. Preview the URL and avoid entering credentials on unknown sites.", tip: "Treat QR codes like links you cannot see until after scanning." }
    ]
  },
  advanced: {
    name: "Advanced", color: "#ff7b74", icon: "◆", description: "Defend against convincing modern attacks.", unlock: "intermediate",
    questions: [
      { topic: "Phishing", q: "A vendor's real email account sends new bank details for an invoice. What control best reduces fraud?", options: ["Trust it because SPF passes", "Confirm the change using a known phone number", "Reply asking if it is real", "Pay a smaller amount first"], answer: 1, why: "A compromised real account can pass email checks. Verify financial changes out-of-band using trusted contact details.", tip: "Technical authenticity does not prove the sender's account is still under their control." },
      { topic: "Passwords", q: "Which MFA method is generally most resistant to phishing?", options: ["SMS code", "Email code", "Security key using FIDO2/WebAuthn", "Security question"], answer: 2, why: "FIDO2 security keys bind authentication to the legitimate site and resist fake login pages.", tip: "Not all MFA is equal. Phishing-resistant authentication verifies the website too." },
      { topic: "Privacy", q: "Why can browser fingerprinting track someone even after cookies are cleared?", options: ["It guesses passwords", "It combines device and browser characteristics", "It reads paper documents", "It disables encryption"], answer: 1, why: "Screen size, fonts, settings, and other signals can combine into a distinctive browser profile.", tip: "Privacy risks can come from many small signals, not only names and email addresses." },
      { topic: "Social engineering", q: "A caller uses an AI-cloned executive voice to demand an urgent transfer. What is the strongest defense?", options: ["Voice recognition alone", "A verified approval process with a second channel", "Calling the number they provide", "Keeping the request secret"], answer: 1, why: "Clear approval procedures and independent verification work even when audio or video is convincingly faked.", tip: "Good process beats perfect imitation." },
      { topic: "Web safety", q: "A password manager warns that a familiar login page is on a different domain. What should you infer?", options: ["The manager is broken", "It may be a phishing page", "Type the password manually", "Disable autofill permanently"], answer: 1, why: "Password managers match credentials to exact domains. Refusing to autofill can reveal a look-alike phishing site.", tip: "A password manager can act as a domain-checking safety signal." }
    ]
  }
};

const badgeCatalog = [
  { id: "first", icon: "✦", name: "First Defense", text: "Finish one quiz", color: "#b9a7ff" },
  { id: "phish", icon: "♢", name: "Phish Finder", text: "Answer 3 phishing questions", color: "#53d7aa" },
  { id: "streak", icon: "⚡", name: "Hot Streak", text: "Reach a 3-answer streak", color: "#ffd666" },
  { id: "perfect", icon: "★", name: "Perfect Shield", text: "Score 100% on a level", color: "#ff9f99" },
  { id: "advanced", icon: "◆", name: "Cyber Sage", text: "Complete advanced", color: "#93bbff" },
  { id: "master", icon: "♛", name: "Arena Master", text: "Complete every level", color: "#e7b6ff" }
];

const storageKey = "cyberQuizArenaProgress";
const defaultProgress = { completed: {}, scores: [], badges: [], phishingCorrect: 0, best: 0 };
let progress = loadProgress();
let state = { level: "beginner", index: 0, score: 0, correct: 0, streak: 0, maxStreak: 0, answered: false };
let soundOn = true;

const $ = selector => document.querySelector(selector);
const levelGrid = $("#levelGrid");
const game = $("#game");
const results = $("#results");

function loadProgress() {
  try { return { ...defaultProgress, ...JSON.parse(localStorage.getItem(storageKey) || "{}") }; }
  catch { return { ...defaultProgress }; }
}

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify(progress));
  renderDashboard();
}

function renderLevels() {
  levelGrid.innerHTML = Object.entries(levels).map(([key, level], index) => {
    const locked = level.unlock && !progress.completed[level.unlock];
    const completed = progress.completed[key];
    return `<article class="level-card ${locked ? "locked" : ""}" style="--level-color:${level.color}">
      <span class="level-number">LEVEL 0${index + 1}</span>
      <div class="level-icon" aria-hidden="true">${locked ? "🔒" : level.icon}</div>
      <h3>${level.name}</h3>
      <p>${level.description}</p>
      <div class="level-meta"><span>5 QUESTIONS</span><span>~3 MIN</span></div>
      ${completed ? `<span class="complete-mark">✓ COMPLETE · BEST ${completed.score} XP</span>` : ""}
      <button type="button" data-level="${key}" ${locked ? "disabled" : ""}>${locked ? `Complete ${levels[level.unlock].name} to unlock` : completed ? "Play again" : "Enter arena"}</button>
    </article>`;
  }).join("");
  levelGrid.querySelectorAll("button:not(:disabled)").forEach(button => button.addEventListener("click", () => startLevel(button.dataset.level)));
}

function renderDashboard() {
  $("#heroBest").textContent = progress.best || 0;
  const rows = [...progress.scores].sort((a, b) => b.score - a.score).slice(0, 5);
  $("#scoreTable").innerHTML = rows.length ? rows.map((run, index) => `<div class="score-row">
    <span class="score-rank">#0${index + 1}</span>
    <div><strong>${run.level} Arena</strong><small>${run.accuracy}% accuracy · ${run.date}</small></div>
    <div class="score-xp">${run.score}<small>XP</small></div>
  </div>`).join("") : `<div class="empty-score">Complete a level to claim the top spot.</div>`;
  $("#badgeGrid").innerHTML = badgeCatalog.map(badge => {
    const earned = progress.badges.includes(badge.id);
    return `<div class="badge ${earned ? "" : "locked"}" style="--badge:${badge.color}">
      <div class="badge-icon">${badge.icon}</div><strong>${badge.name}</strong><small>${badge.text}</small>
    </div>`;
  }).join("");
  $("#badgeCount").textContent = `${progress.badges.length} / ${badgeCatalog.length}`;
  renderLevels();
}

function startLevel(levelKey) {
  state = { level: levelKey, index: 0, score: 0, correct: 0, streak: 0, maxStreak: 0, answered: false };
  results.classList.add("hidden");
  game.classList.remove("hidden");
  $("#gameLevelLabel").textContent = `${levels[levelKey].name.toUpperCase()} ARENA`;
  renderQuestion();
  game.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderQuestion() {
  const question = levels[state.level].questions[state.index];
  state.answered = false;
  $("#gameTopic").textContent = question.topic;
  $("#topicPill").textContent = question.topic;
  $("#questionText").textContent = question.q;
  $("#questionNumber").textContent = `QUESTION ${state.index + 1} OF ${levels[state.level].questions.length}`;
  $("#questionPoints").textContent = `${100 + Math.min(state.streak, 3) * 20} XP`;
  $("#liveScore").textContent = state.score;
  $("#liveStreak").textContent = state.streak;
  $("#progressBar").style.width = `${((state.index + 1) / levels[state.level].questions.length) * 100}%`;
  $("#streakBar").style.width = `${Math.min(state.streak / 3, 1) * 100}%`;
  $("#coachTip").textContent = question.tip;
  $("#feedback").classList.add("hidden");
  $("#feedback").classList.remove("wrong");
  $("#nextButton").classList.add("hidden");
  $("#answers").innerHTML = question.options.map((option, index) =>
    `<button class="answer" type="button" data-index="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>`
  ).join("");
  $("#answers").querySelectorAll(".answer").forEach(button => button.addEventListener("click", () => chooseAnswer(Number(button.dataset.index))));
}

function chooseAnswer(choice) {
  if (state.answered) return;
  state.answered = true;
  const question = levels[state.level].questions[state.index];
  const isCorrect = choice === question.answer;
  const buttons = [...$("#answers").children];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === choice) button.classList.add("incorrect");
    else button.classList.add("dimmed");
  });
  if (isCorrect) {
    const points = 100 + Math.min(state.streak, 3) * 20;
    state.score += points;
    state.correct++;
    state.streak++;
    state.maxStreak = Math.max(state.maxStreak, state.streak);
    if (question.topic === "Phishing") progress.phishingCorrect++;
    $("#feedbackTitle").textContent = `Correct! +${points} XP`;
    $("#feedbackIcon").textContent = "✓";
    playTone(620);
  } else {
    state.streak = 0;
    $("#feedbackTitle").textContent = "Not quite — here is the safer move";
    $("#feedbackIcon").textContent = "×";
    $("#feedback").classList.add("wrong");
    playTone(240);
  }
  $("#feedbackText").textContent = question.why;
  $("#feedback").classList.remove("hidden");
  $("#liveScore").textContent = state.score;
  $("#liveStreak").textContent = state.streak;
  $("#streakBar").style.width = `${Math.min(state.streak / 3, 1) * 100}%`;
  $("#nextButton").textContent = state.index === levels[state.level].questions.length - 1 ? "See results →" : "Next challenge →";
  $("#nextButton").classList.remove("hidden");
}

function nextQuestion() {
  if (state.index < levels[state.level].questions.length - 1) {
    state.index++;
    renderQuestion();
  } else finishLevel();
}

function finishLevel() {
  game.classList.add("hidden");
  results.classList.remove("hidden");
  const total = levels[state.level].questions.length;
  const accuracy = Math.round((state.correct / total) * 100);
  const passed = accuracy >= 60;
  if (passed) {
    const previous = progress.completed[state.level];
    if (!previous || state.score > previous.score) progress.completed[state.level] = { score: state.score, accuracy };
  }
  progress.best = Math.max(progress.best || 0, state.score);
  progress.scores.push({ level: levels[state.level].name, score: state.score, accuracy, date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) });
  progress.scores = progress.scores.slice(-20);
  unlockBadges(accuracy);
  saveProgress();
  $("#resultScore").textContent = state.score;
  $("#accuracyText").textContent = `${accuracy}% accuracy · ${state.correct} of ${total} correct`;
  $("#accuracyBar").style.width = `${accuracy}%`;
  $("#resultTitle").textContent = accuracy === 100 ? "Perfect defense!" : passed ? "Arena cleared!" : "Keep training!";
  $("#resultMessage").textContent = accuracy === 100 ? "Every challenge handled safely. Your cyber instincts are on point." : passed ? "You unlocked your next challenge and strengthened your digital defenses." : "Review the explanations and try again. Strong cyber habits grow with practice.";
  $("#resultBadge").textContent = accuracy === 100 ? "★" : passed ? "✓" : "↻";
  const keys = Object.keys(levels);
  const nextKey = keys[keys.indexOf(state.level) + 1];
  $("#nextLevelButton").textContent = passed && nextKey ? `Unlock ${levels[nextKey].name} →` : "Back to levels →";
  $("#nextLevelButton").dataset.next = passed && nextKey ? nextKey : "";
  results.scrollIntoView({ behavior: "smooth", block: "center" });
}

function unlockBadges(accuracy) {
  const add = id => { if (!progress.badges.includes(id)) progress.badges.push(id); };
  add("first");
  if (progress.phishingCorrect >= 3) add("phish");
  if (state.maxStreak >= 3) add("streak");
  if (accuracy === 100) add("perfect");
  if (state.level === "advanced" && accuracy >= 60) add("advanced");
  if (Object.keys(levels).every(key => progress.completed[key])) add("master");
}

function showCertificate() {
  $("#certificateLevel").textContent = levels[state.level].name.toUpperCase();
  $("#certificateScore").textContent = `${state.score} XP`;
  $("#certificateDate").textContent = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  $("#certificateDialog").showModal();
}

function playTone(frequency) {
  if (!soundOn) return;
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gain.gain.setValueAtTime(.06, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, context.currentTime + .16);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + .16);
  } catch {}
}

$("#startButton").addEventListener("click", () => startLevel("beginner"));
$("#nextButton").addEventListener("click", nextQuestion);
$("#quitButton").addEventListener("click", () => { game.classList.add("hidden"); $("#levels").scrollIntoView({ behavior: "smooth" }); });
$("#replayButton").addEventListener("click", () => startLevel(state.level));
$("#nextLevelButton").addEventListener("click", event => {
  const next = event.currentTarget.dataset.next;
  if (next) startLevel(next);
  else $("#levels").scrollIntoView({ behavior: "smooth" });
});
$("#certificateButton").addEventListener("click", showCertificate);
$("#printCertificate").addEventListener("click", () => window.print());
$("#soundButton").addEventListener("click", () => {
  soundOn = !soundOn;
  $("#soundButton b").textContent = soundOn ? "Sound on" : "Sound off";
  $("#soundButton span").textContent = soundOn ? "♪" : "×";
});
$("#resetScores").addEventListener("click", () => {
  if (confirm("Reset all scores, unlocked levels, and badges?")) {
    progress = { ...defaultProgress, completed: {}, scores: [], badges: [] };
    saveProgress();
  }
});

renderDashboard();
