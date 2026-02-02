/**
 * Valentine site – interactive behavior
 * Customize the name below or via URL: ?name=YourName
 */

// ========== Customization: change this name or use ?name= in URL ==========
const VALENTINE_NAME = 'Beautiful';

// ========== DOM elements ==========
const questionPage = document.getElementById('question-page');
const successPage = document.getElementById('success-page');
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const valentineNameEl = document.getElementById('valentine-name');
const heartsContainer = document.getElementById('hearts-container');
const themeToggle = document.getElementById('theme-toggle');

// ========== State ==========
let noAttempts = 0;
const SCALE_STAGES = [1.2, 1.5, 2, 3];
const TRANSITION_MS = 300;

// ========== Name: constant or from URL ==========
function initName() {
  const params = new URLSearchParams(window.location.search);
  const nameFromUrl = params.get('name');
  const name = nameFromUrl && nameFromUrl.trim() ? nameFromUrl.trim() : VALENTINE_NAME;
  if (valentineNameEl) valentineNameEl.textContent = name;
}

// ========== Theme (dark mode) ==========
function initTheme() {
  const saved = localStorage.getItem('valentine-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('valentine-theme', 'light');
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('valentine-theme', 'dark');
  }
}

// ========== "No" button: grow "Yes" and optional move ==========
function growYesButton() {
  noAttempts += 1;
  const stage = Math.min(noAttempts, SCALE_STAGES.length);
  const scale = SCALE_STAGES[stage - 1];
  yesBtn.setAttribute('data-scale', String(scale));
  yesBtn.style.setProperty('--scale', scale);
}

function moveNoButtonRandomly() {
  const maxX = Math.min(120, window.innerWidth / 4);
  const maxY = Math.min(80, window.innerHeight / 6);
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * maxY;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function onNoClick(e) {
  e.preventDefault();
  growYesButton();
  moveNoButtonRandomly();
}

function onNoMouseEnter() {
  if (noAttempts > 0) {
    moveNoButtonRandomly();
  }
}

// ========== "Yes" button: show success page ==========
function showSuccessPage() {
  questionPage.classList.add('page--hidden');
  questionPage.setAttribute('aria-hidden', 'true');
  successPage.classList.remove('page--hidden');
  successPage.classList.add('page--visible');
  successPage.setAttribute('aria-hidden', 'false');
  triggerHeartsAnimation();
}

function triggerHeartsAnimation() {
  // Floating background hearts (from Stitch success design)
  const count = 20;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart-float material-symbols-rounded';
    heart.textContent = 'favorite';
    heart.setAttribute('aria-hidden', 'true');
    const size = 15 + Math.random() * 15;
    heart.style.fontSize = `${size}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;
    heart.style.opacity = 0.1 + Math.random() * 0.2;
    heart.style.animationDelay = `${Math.random() * 5}s`;
    heart.style.animationDuration = `${4 + Math.random() * 4}s`;
    heartsContainer.appendChild(heart);
  }
}

// ========== Event listeners ==========
function bindEvents() {
  if (noBtn) {
    noBtn.addEventListener('click', onNoClick);
    noBtn.addEventListener('mouseenter', onNoMouseEnter);
  }
  if (yesBtn) {
    yesBtn.addEventListener('click', showSuccessPage);
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
}

// ========== Init ==========
function init() {
  initName();
  initTheme();
  bindEvents();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
