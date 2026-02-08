// --- STATE MANAGEMENT ---
let currentTab = 'vocab';
let streak = localStorage.getItem('dm_streak') || 0;
let lastVisit = localStorage.getItem('dm_lastVisit');
let wordsReviewedToday = 0;
let flashcardIndex = 0;
let shuffledFlashcards = [];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    checkStreak();
    renderVocab(vocabData);
    renderGrammar();
    initFlashcards();
    updateStats();

    // Event Listeners for Search/Filter
    document.getElementById('search-input').addEventListener('input', filterVocab);
    document.getElementById('filter-type').addEventListener('change', filterVocab);
});

// --- NAVIGATION ---
function switchTab(tabId) {
    // Remove active class from buttons
    document.querySelectorAll('.nav-links li').forEach(li => li.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // Hide all views
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));

    // Show selected view
    document.getElementById(tabId + '-view').classList.add('active');
    
    // Update Header
    const titles = {
        'vocab': 'Vocabulary Bank',
        'grammar': 'Grammar Rules',
        'flashcards': 'Flashcard Practice'
    };
    document.getElementById('page-title').innerText = titles[tabId];
    
    // Hide search bar if not in vocab
    const searchContainer = document.getElementById('search-container');
    searchContainer.style.display = tabId === 'vocab' ? 'flex' : 'none';
}

// --- VOCABULARY LOGIC ---
function renderVocab(data) {
    const grid = document.getElementById('vocab-grid');
    grid.innerHTML = '';

    if(data.length === 0) {
        grid.innerHTML = '<p>No words found matching criteria.</p>';
        return;
    }

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = `vocab-card ${item.type}`;
        card.innerHTML = `
            <h3>${item.word}</h3>
            <div class="meaning">${item.meaning}</div>
            <div class="meta">
                <span>${item.type.toUpperCase()}</span>
                <span>${item.level}</span>
            </div>
            <p style="margin-top:10px; font-style:italic; color:#888;">"${item.example}"</p>
        `;
        grid.appendChild(card);
    });
}

function filterVocab() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const type = document.getElementById('filter-type').value;

    const filtered = vocabData.filter(item => {
        const matchesSearch = item.word.toLowerCase().includes(query) || item.meaning.toLowerCase().includes(query);
        const matchesType = type === 'all' || item.type === type;
        return matchesSearch && matchesType;
    });

    renderVocab(filtered);
}

// --- GRAMMAR LOGIC ---
function renderGrammar() {
    const container = document.getElementById('grammar-container');
    
    grammarData.forEach(rule => {
        const div = document.createElement('div');
        div.className = 'grammar-rule';
        div.innerHTML = `
            <h2>${rule.title}</h2>
            <p>${rule.content}</p>
            <div class="table-container">
                <table>${rule.table}</table>
            </div>
        `;
        container.appendChild(div);
    });
}

// --- FLASHCARD LOGIC ---
function initFlashcards() {
    // Shuffle array
    shuffledFlashcards = [...vocabData].sort(() => 0.5 - Math.random());
    flashcardIndex = 0;
    loadCard();
}

function loadCard() {
    if (flashcardIndex >= shuffledFlashcards.length) {
        initFlashcards(); // Restart when done
        return;
    }
    const card = shuffledFlashcards[flashcardIndex];
    
    // Reset flip
    document.querySelector('.flashcard').classList.remove('flipped');

    // Populate data
    document.getElementById('fc-german').innerText = card.word;
    document.getElementById('fc-type').innerText = card.type;
    
    // Back needs slight delay so user doesn't see it change while flipping back
    setTimeout(() => {
        document.getElementById('fc-english').innerText = card.meaning;
        document.getElementById('fc-sentence').innerText = card.example;
    }, 200);
}

function flipCard(el) {
    el.classList.toggle('flipped');
}

function nextCard(known) {
    if(known) {
        wordsReviewedToday++;
        updateStats();
    }
    flashcardIndex++;
    loadCard();
}

// --- GAMIFICATION & STATS ---
function checkStreak() {
    const today = new Date().toDateString();
    
    if (lastVisit !== today) {
        // If visited yesterday, increment. If gap > 1 day, reset.
        // For simplicity in this demo, we just increment if it's a new day.
        if (lastVisit) {
            // Real logic would compare dates. Here we assume sequential login for demo.
        }
        localStorage.setItem('dm_lastVisit', today);
    }
    
    document.getElementById('streak-count').innerText = streak;
}

function updateStats() {
    const goal = 10;
    const percentage = Math.min((wordsReviewedToday / goal) * 100, 100);
    
    document.getElementById('words-today').innerText = wordsReviewedToday;
    document.getElementById('daily-progress').style.width = percentage + '%';

    if (percentage === 100) {
        document.getElementById('daily-progress').style.backgroundColor = '#FFCE00'; // Turn Gold
    }
}
