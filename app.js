// Safe sessionStorage helpers (cleared when the tab is closed)
function safeGetStorage(key) {
    try { return window.sessionStorage.getItem(key); } catch (e) { return null; }
}
function safeSetStorage(key, value) {
    try { window.sessionStorage.setItem(key, value); } catch (e) { /* ignore */ }
}
function safeRemoveStorage(key) {
    try { window.sessionStorage.removeItem(key); } catch (e) { /* ignore */ }
}

const SESSION_KEY = 'myousl_books_session_v3';
const USERS = [
    { username: 'S24013123', password: '124682005', name: 'Sadharuwan', initial: 'S' },
    { username: 'S24013246', password: '724682892', name: 'Kalana Indusara', initial: 'K' },
    { username: 'ADMIN', password: 'admin123', name: 'Administrator', initial: 'A', role: 'admin' }
];

// 42 Modules: Level 3 (15), Level 4 (12), Level 5 (15)
const booksData = [
    // Level 3 (15 - all Received)
    { id: 'ADE3430', title: 'Foundational Mathematics', level: 'Level 3', category: 'Math & Foundational', group: 'MATH', status: 'Received' },
    { id: 'ADU3330', title: 'Discrete Mathematics I', level: 'Level 3', category: 'Math & Foundational', group: 'MATH', status: 'Received' },
    { id: 'COE3200', title: 'Communication Skills for Computing', level: 'Level 3', category: 'English & Comm', group: 'ENG', status: 'Received' },
    { id: 'COU3202', title: 'System Analysis and Design', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3300', title: 'Computer Organization and Communication', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3301', title: 'Database Management Systems', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3303', title: 'Software Engineering', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3304', title: 'Fundamentals of Programming', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3305', title: 'Computer Security Concepts', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU3306', title: 'Data Structures and Algorithms', level: 'Level 3', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'FDE3030', title: 'Empowering for Independent Learning (EfiL)', level: 'Level 3', category: 'Math & Foundational', group: 'MATH', status: 'Received' },
    { id: 'ISU3201', title: 'IT Organization', level: 'Level 3', category: 'IT & Info Systems', group: 'IT', status: 'Received' },
    { id: 'ISU3300', title: 'Fundamentals of Information Systems', level: 'Level 3', category: 'IT & Info Systems', group: 'IT', status: 'Received' },
    { id: 'ITU3201', title: 'Web Development', level: 'Level 3', category: 'IT & Info Systems', group: 'IT', status: 'Received' },
    { id: 'LTE34FE', title: 'English for Academic Purposes (EAP)-Elementary', level: 'Level 3', category: 'English & Comm', group: 'ENG', status: 'Received' },

    // Level 4 (12 - COU4303 & COU4306 Pending)
    { id: 'ADU4230', title: 'Discrete Mathematics II', level: 'Level 4', category: 'Math & Foundational', group: 'MATH', status: 'Received' },
    { id: 'ADU4231', title: 'Probability and Statistics', level: 'Level 4', category: 'Math & Foundational', group: 'MATH', status: 'Received' },
    { id: 'COU4201', title: 'Knowledge Representation and Logic Programming', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU4300', title: 'Object Oriented Programming', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU4302', title: 'Operating Systems', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU4303', title: 'Artificial Intelligence', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Pending' },
    { id: 'COU4304', title: 'Computer Architecture', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU4305', title: 'Computer Networks', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Received' },
    { id: 'COU4306', title: 'Cryptography', level: 'Level 4', category: 'Computing', group: 'COU', status: 'Pending' },
    { id: 'ISU4200', title: 'Professional Practices and Ethics', level: 'Level 4', category: 'IT & Info Systems', group: 'IT', status: 'Received' },
    { id: 'ITU4200', title: 'Software Validation and Assurance', level: 'Level 4', category: 'IT & Info Systems', group: 'IT', status: 'Received' },
    { id: 'ITU4202', title: 'User Experience Design', level: 'Level 4', category: 'IT & Info Systems', group: 'IT', status: 'Received' },

    // Level 5 (15 - 3 credits each; Semester 1: 5 active, Semester 2: locked by default)
    { id: 'ADU5330', title: 'Inferential Techniques and Statistical Modeling', level: 'Level 5', semester: 'Semester 1', credits: 3, courseType: 'Compulsory', category: 'Math & Foundational', group: 'MATH', status: 'In Stock' },
    { id: 'ITU5300', title: 'Human-Computer Interaction', level: 'Level 5', semester: 'Semester 1', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'ITU5301', title: 'Software Quality Assurance', level: 'Level 5', semester: 'Semester 1', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'COU5300', title: 'Artificial Neural Networks', level: 'Level 5', semester: 'Semester 1', credits: 3, courseType: 'Optional', category: 'Computing', group: 'COU', status: 'Low Stock' },
    { id: 'ITU5307', title: 'Cybersecurity', level: 'Level 5', semester: 'Semester 1', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'Low Stock' },
    { id: 'ITU5302', title: 'Data Scalability and Analytics', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'Low Stock' },
    { id: 'ITU5303', title: 'Multimedia Design & Technology', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'ITU5305', title: 'Enterprise Application Development', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'Low Stock' },
    { id: 'ISU5300', title: 'Management Information Systems', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'ITU5304', title: 'Wireless and Cellular Networks', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'Out of Stock' },
    { id: 'ITU5308', title: 'Web Technologies', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'ISU5301', title: 'Industry Sustainability and Law', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' },
    { id: 'COU5301', title: 'Cloud Computing', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'Computing', group: 'COU', status: 'Out of Stock' },
    { id: 'ITU5306', title: 'Internet of Things', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'Low Stock' },
    { id: 'ITU5309', title: 'Virtual Systems and Services', level: 'Level 5', semester: 'Semester 2', credits: 3, courseType: 'Optional', category: 'IT & Info Systems', group: 'IT', status: 'In Stock' }
];

// Admin changes are saved in this browser
const DATA_KEY = 'myousl_books_data_v1';
const defaultBooks = JSON.stringify(booksData);
let currentRole = 'student';
const isAdmin = () => currentRole === 'admin';

let activeFilter = 'All';
let viewMode = 'list';
let searchQuery = '';
let selectedBookId = null;
let sem2DemoUnlocked = false;

try {
    const saved = JSON.parse(window.localStorage.getItem(DATA_KEY));
    if (saved && Array.isArray(saved.books)) {
        booksData.splice(0, booksData.length, ...saved.books);
        sem2DemoUnlocked = !!saved.sem2;
    }
} catch (e) { /* use default data */ }

function saveData() {
    try { window.localStorage.setItem(DATA_KEY, JSON.stringify({ books: booksData, sem2: sem2DemoUnlocked })); } catch (e) { /* ignore */ }
}

function isBookLocked(b) {
    return !isAdmin() && b.level === 'Level 5' && b.semester === 'Semester 2' && !sem2DemoUnlocked;
}

function getStatusClasses(status) {
    if (status === 'Received' || status === 'In Stock') return 'bg-[#E8F6EE] text-[#1F7A4C] dark:bg-emerald-900/40 dark:text-emerald-300';
    if (status === 'Out of Stock') return 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300';
    return 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300';
}

function toggleBookStatus(id) {
    if (!isAdmin()) return;
    const b = booksData.find(x => x.id === id);
    if (!b) return;
    b.status = b.status === 'Received' ? 'Pending' : 'Received';
    saveData();
    refreshAll();
    showToast(`${b.id} marked as ${b.status}.`);
}

function cycleStatus(id) {
    if (!isAdmin()) return;
    const b = booksData.find(x => x.id === id);
    if (!b) return;
    const order = ['In Stock', 'Low Stock', 'Out of Stock'];
    b.status = order[(order.indexOf(b.status) + 1) % order.length];
    saveData();
    refreshAll();
    showToast(`${b.id} stock updated to ${b.status}.`);
}

function setSemesterFocus(mode) {
    activeFilter = mode === 'sem1' ? 'L5 Sem 1' : 'L5 Sem 2';
    renderFilterChips();
    renderBooks();
    updateSemesterUI();
}

function updateSemesterUI() {
    document.getElementById('sem-progress-bar').style.width = sem2DemoUnlocked ? '100%' : '50%';
    const pill = document.getElementById('sem2-lock-pill');
    const tabIcon = document.getElementById('sem2-tab-icon');
    const sem1Btn = document.getElementById('sem-filter-sem1');
    const sem2Btn = document.getElementById('sem-filter-sem2');

    if (sem2DemoUnlocked) {
        pill.textContent = 'Sem 2 Unlocked (Demo)';
        if (tabIcon) tabIcon.textContent = '🔓';
        sem2Btn.innerHTML = '<span>🔓</span><span>Sem 2 (10 Open)</span>';
    } else {
        pill.textContent = 'Sem 2 Locked';
        if (tabIcon) tabIcon.textContent = '🔒';
        sem2Btn.innerHTML = '<span>🔒</span><span>Sem 2 (Locked)</span>';
    }

    sem1Btn.className = activeFilter === 'L5 Sem 1'
        ? 'py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-ousl-gold text-[#1A1815] transition'
        : 'py-1.5 px-2 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-white/15 text-slate-200 transition';
    sem2Btn.className = activeFilter === 'L5 Sem 2'
        ? 'py-1.5 px-2 rounded-lg text-[11px] font-semibold bg-ousl-gold text-[#1A1815] transition flex items-center justify-center gap-1'
        : 'py-1.5 px-2 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-white/15 text-slate-200 transition flex items-center justify-center gap-1';
}

function updateStatsAndBadges() {
    const received = booksData.filter(b => b.status === 'Received').length;
    const pending = booksData.filter(b => b.status === 'Pending').length;
    const lowStock = booksData.filter(b => b.status === 'Low Stock').length;
    const outOfStock = booksData.filter(b => b.status === 'Out of Stock').length;
    const alerts = pending + lowStock + outOfStock;

    document.getElementById('stat-received').textContent = received;
    document.getElementById('stat-total').textContent = booksData.length;
    document.getElementById('stat-pending').textContent = pending;
    document.getElementById('hero-pill-text').textContent = `L3–L5 · ${lowStock} LOW · ${outOfStock} OUT`;
    document.getElementById('hero-pill-dot').className = outOfStock > 0
        ? 'w-1.5 h-1.5 rounded-full bg-rose-400'
        : 'w-1.5 h-1.5 rounded-full bg-emerald-400';

    const badge = document.getElementById('notif-badge');
    badge.textContent = alerts;
    badge.classList.toggle('hidden', alerts === 0);
    document.getElementById('drawer-pending-badge').textContent = alerts;
    document.getElementById('pending-tab-badge').textContent = `${alerts} alerts`;
    document.getElementById('nav-pending-dot').classList.toggle('hidden', alerts === 0);
    document.getElementById('my-books-summary').textContent = `${received} received`;
    document.getElementById('profile-pending-count').textContent = `${pending} (${lowStock} low, ${outOfStock} out)`;
}

function renderFilterChips() {
    const chips = [
        { key: 'All', label: `All (${booksData.length})` },
        { key: 'Level 3', label: `Level 3 (${booksData.filter(b => b.level === 'Level 3').length})` },
        { key: 'Level 4', label: `Level 4 (${booksData.filter(b => b.level === 'Level 4').length})` },
        { key: 'Level 5', label: `Level 5 (${booksData.filter(b => b.level === 'Level 5').length})` },
        { key: 'L5 Sem 1', label: 'L5 Sem 1 (5)' },
        { key: 'L5 Sem 2', label: sem2DemoUnlocked ? '🔓 L5 Sem 2 (10)' : '🔒 L5 Sem 2 (10)' },
        { key: 'Received', label: 'Received' },
        { key: 'Pending', label: 'Pending' },
        { key: 'In Stock', label: 'In Stock' },
        { key: 'Low Stock', label: 'Low Stock' },
        { key: 'Out of Stock', label: 'Out of Stock' },
        { key: 'COU', label: 'Computing' },
        { key: 'IT', label: 'IT & IS' },
        { key: 'MATH', label: 'Math' },
        { key: 'ENG', label: 'English' }
    ];
    document.getElementById('filter-chips-bar').innerHTML = chips.map(c => `
        <button onclick="applyFilter('${c.key}')" class="shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium border transition ${
            activeFilter === c.key
                ? 'bg-ousl-navyDeep text-white border-ousl-navyDeep'
                : 'bg-white dark:bg-slate-800 text-[#4A433E] dark:text-slate-300 border-ousl-border dark:border-slate-700'
        }">${c.label}</button>
    `).join('');
}

function applyFilter(key) {
    activeFilter = key;
    renderFilterChips();
    renderBooks();
    updateSemesterUI();
}

function renderBooks() {
    const q = searchQuery.toLowerCase();
    const list = booksData.filter(b => {
        if (q && !b.id.toLowerCase().includes(q) && !b.title.toLowerCase().includes(q)) return false;
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Level 3' || activeFilter === 'Level 4' || activeFilter === 'Level 5') return b.level === activeFilter;
        if (activeFilter === 'L5 Sem 1') return b.level === 'Level 5' && b.semester === 'Semester 1';
        if (activeFilter === 'L5 Sem 2') return b.level === 'Level 5' && b.semester === 'Semester 2';
        if (['Received', 'Pending', 'In Stock', 'Low Stock', 'Out of Stock'].includes(activeFilter)) return b.status === activeFilter;
        return b.group === activeFilter;
    });

    document.getElementById('filtered-count-badge').textContent = `${list.length} modules`;
    const container = document.getElementById('books-container');
    container.className = viewMode === 'carousel'
        ? 'flex gap-3 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory'
        : 'space-y-3';

    if (!list.length) {
        container.innerHTML = '<div class="text-center py-8 text-sm text-[#5E656E]">No matching modules.</div>';
        return;
    }

    container.innerHTML = list.map(b => {
        const locked = isBookLocked(b);
        const w = viewMode === 'carousel' ? 'min-w-[260px] snap-start shrink-0' : 'w-full';
        const meta = locked
            ? 'Unlocks after completing Semester 1 (5 subjects)'
            : b.credits
                ? `${b.level} · ${b.semester} · ${b.credits} cr · ${b.courseType}`
                : `${b.level} · ${b.category}`;

        return `
            <article onclick="${locked ? `openLockModal('${b.id}')` : ''}" class="${w} relative overflow-hidden rounded-2xl bg-[#FAF9F6] dark:bg-slate-900/70 border border-ousl-border dark:border-slate-700 p-3.5 space-y-2.5 ${locked ? 'cursor-pointer' : ''}">
                <div class="${locked ? 'opacity-65' : ''}">
                    <div class="flex items-center justify-between gap-2 mb-1.5">
                        <div class="flex items-center gap-1.5 flex-wrap">
                            <span class="px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-ousl-border dark:border-slate-700 text-[11px] font-bold">${b.id}</span>
                            ${b.semester ? `<span class="px-1.5 py-0.5 rounded text-[10px] font-semibold ${b.semester === 'Semester 1' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}">${b.semester === 'Semester 1' ? 'Sem 1' : 'Sem 2'}</span>` : ''}
                        </div>
                        ${locked
                            ? '<span class="px-2 py-0.5 rounded-full bg-slate-800 text-amber-300 text-[10.5px] font-semibold">🔒 Locked</span>'
                            : `<span class="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold ${getStatusClasses(b.status)}">${b.status}</span>`
                        }
                    </div>
                    <h3 class="font-semibold text-[14px] dark:text-white leading-snug">${b.title}</h3>
                    <p class="text-[11.5px] ${locked ? 'text-amber-800 dark:text-amber-300 font-medium' : 'text-[#5E656E] dark:text-slate-400'} mt-1">${meta}</p>
                </div>
                <div class="grid ${isAdmin() || locked ? 'grid-cols-2' : 'grid-cols-1'} gap-2 relative z-10">
                    ${locked
                        ? `<button type="button" disabled class="h-9 rounded-lg bg-slate-300 text-slate-600 text-[12px] font-semibold cursor-not-allowed">🔒 Locked</button>
                           <button type="button" onclick="event.stopPropagation(); openLockModal('${b.id}')" class="h-9 rounded-lg border border-amber-400 bg-amber-50 text-amber-900 text-[12px] font-semibold">Details</button>`
                        : `<button onclick="openBookModal('${b.id}')" class="h-9 rounded-lg bg-ousl-navyDeep text-white text-[12px] font-semibold">${b.level === 'Level 5' ? (b.status === 'Out of Stock' ? 'Waitlist' : 'Reserve') : (b.status === 'Pending' ? 'Request' : 'Details')}</button>
                           ${isAdmin() ? adminControls(b) : ''}`
                    }
                </div>
                ${locked ? '<div class="sem2-locked-overlay pointer-events-none absolute inset-0 rounded-2xl"></div>' : ''}
            </article>
        `;
    }).join('');
}

function renderMyBooks() {
    document.getElementById('my-books-container').innerHTML = booksData.map(b => `
        <div class="rounded-xl bg-[#FAF9F6] dark:bg-slate-900/70 border border-ousl-border dark:border-slate-700 p-3 flex items-center justify-between gap-2">
            <div class="min-w-0">
                <div class="flex items-center gap-1.5 mb-0.5">
                    <span class="text-[11px] font-bold text-ousl-goldDark dark:text-ousl-goldLight">${b.id}</span>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold ${getStatusClasses(b.status)}">${b.status}</span>
                </div>
                <p class="text-[12.5px] font-semibold dark:text-white truncate">${b.title}</p>
            </div>
            <button ${isAdmin() ? '' : 'hidden'} onclick="${b.level === 'Level 5' ? `cycleStatus('${b.id}')` : `toggleBookStatus('${b.id}')`}" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border bg-white dark:bg-slate-800 border-ousl-border dark:border-slate-600">
                ${b.level === 'Level 5' ? 'Cycle' : 'Toggle'}
            </button>
        </div>
    `).join('');
}

function renderPending() {
    const alerts = booksData.filter(b => b.status === 'Pending' || b.status === 'Low Stock' || b.status === 'Out of Stock');
    const container = document.getElementById('pending-container');
    if (!alerts.length) {
        container.innerHTML = '<div class="text-center py-8 text-sm text-emerald-700 font-medium">No pending books or alerts!</div>';
        return;
    }
    container.innerHTML = alerts.map(b => `
        <div class="rounded-2xl bg-amber-50/70 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-3.5 space-y-2">
            <div class="flex items-center justify-between gap-2">
                <span class="text-[12px] font-bold">${b.id} · ${b.level}</span>
                <span class="px-2 py-0.5 rounded-full text-[10.5px] font-semibold ${getStatusClasses(b.status)}">${b.status}</span>
            </div>
            <h3 class="font-serif text-base font-semibold dark:text-white">${b.title}</h3>
            <button onclick="openBookModal('${b.id}')" class="w-full h-9 rounded-lg bg-ousl-navyDeep text-white text-xs font-semibold">Manage Request</button>
        </div>
    `).join('');
}

function refreshAll() {
    renderAdminPanel();
    updateSemesterUI();
    updateStatsAndBadges();
    renderFilterChips();
    renderBooks();
    renderMyBooks();
    renderPending();
}

// Admin
function adminControls(b) {
    const list = b.level === 'Level 5' ? ['In Stock', 'Low Stock', 'Out of Stock'] : ['Received', 'Pending'];
    return `<select onchange="setStatus('${b.id}', this.value)" aria-label="Status" class="h-9 rounded-lg border border-ousl-border bg-white dark:bg-slate-800 dark:text-white text-[12px] font-semibold px-2">
                ${list.map(x => `<option ${x === b.status ? 'selected' : ''}>${x}</option>`).join('')}
            </select>
            <button onclick="deleteBook('${b.id}')" class="col-span-2 h-8 rounded-lg text-rose-700 border border-rose-200 text-[12px] font-semibold">Delete module</button>`;
}

function setStatus(id, status) {
    const b = booksData.find(x => x.id === id);
    if (!isAdmin() || !b) return;
    b.status = status;
    saveData();
    refreshAll();
    showToast(`${id} updated to ${status}.`);
}

let pendingDelete = null;
function deleteBook(id) {
    if (!isAdmin()) return;
    if (pendingDelete !== id) {
        pendingDelete = id;
        showToast(`Tap Delete again to remove ${id}.`);
        return;
    }
    booksData.splice(booksData.findIndex(x => x.id === id), 1);
    pendingDelete = null;
    saveData();
    refreshAll();
    showToast(`${id} deleted.`);
}

function addBook(e) {
    e.preventDefault();
    if (!isAdmin()) return;
    const clean = v => v.replace(/[<>&"'`\\]/g, '').trim();
    const f = e.target.elements;
    const id = clean(f.code.value).toUpperCase();
    const title = clean(f.title.value);
    if (!id || !title) return showToast('Enter code and title.');
    if (booksData.some(b => b.id === id)) return showToast(`${id} already exists.`);
    const [level, semester] = f.level.value.split('|');
    const book = { id, title, level, category: 'Computing', group: 'COU', status: semester ? 'In Stock' : 'Pending' };
    if (semester) Object.assign(book, { semester, credits: 3, courseType: 'Optional' });
    booksData.push(book);
    e.target.reset();
    saveData();
    refreshAll();
    showToast(`${id} added.`);
}

function resetData() {
    if (!isAdmin()) return;
    booksData.splice(0, booksData.length, ...JSON.parse(defaultBooks));
    sem2DemoUnlocked = false;
    try { window.localStorage.removeItem(DATA_KEY); } catch (e) { /* ignore */ }
    refreshAll();
    showToast('Data reset.');
}

function renderAdminPanel() {
    let panel = document.getElementById('admin-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.id = 'admin-panel';
        panel.className = 'w-full my-4 p-4 rounded-2xl border border-ousl-gold bg-white dark:bg-slate-800 dark:text-white space-y-3';
        const field = 'w-full h-10 px-3 rounded-lg border border-ousl-border bg-white dark:bg-slate-900 text-[13px]';
        panel.innerHTML = `<div class="flex items-center justify-between gap-2">
                <h2 class="font-semibold text-[15px]">Admin panel</h2>
                <span class="text-[11px] px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300 font-semibold">Inventory</span>
            </div>
            <form id="admin-add-form" class="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
                <input name="code" placeholder="Module code" class="${field} md:col-span-2">
                <input name="title" placeholder="Module title" class="${field} md:col-span-5">
                <select name="level" class="${field} md:col-span-3">
                    <option value="Level 3">Level 3</option>
                    <option value="Level 4">Level 4</option>
                    <option value="Level 5|Semester 1">Level 5 - Semester 1</option>
                    <option value="Level 5|Semester 2">Level 5 - Semester 2</option>
                </select>
                <button class="md:col-span-2 h-10 rounded-lg bg-ousl-navyDeep text-white text-[13px] font-semibold">Add module</button>
            </form>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button type="button" onclick="toggleSem2DemoUnlock()" class="h-10 rounded-lg border border-ousl-border text-[12px] font-semibold">Lock / Unlock Sem 2</button>
                <button type="button" onclick="resetData()" class="h-10 rounded-lg border border-ousl-border text-[12px] font-semibold">Reset data</button>
            </div>`;
        panel.querySelector('form').addEventListener('submit', addBook);
    }

    const tabHome = document.getElementById('tab-home');
    const searchInput = document.getElementById('search-input');

    // #search-input එකේ immediate wrapper එක (හරි #search-input itself) අල්ලන්න
    const searchRow = searchInput
        ? (searchInput.closest('[data-search-row], .search-row, .search-wrap') || searchInput.parentElement || searchInput)
        : null;

    if (tabHome && searchRow && tabHome.contains(searchRow)) {
        // searchRow එක tabHome එකේ direct child නොවේ නම්, tabHome ඇතුළේ ඒකේ top-level ancestor එකට පස්සේ දාන්න
        let anchor = searchRow;
        while (anchor.parentElement && anchor.parentElement !== tabHome) {
            anchor = anchor.parentElement;
        }
        anchor.insertAdjacentElement('afterend', panel);
    } else if (tabHome) {
        tabHome.append(panel);
    }

    panel.style.display = isAdmin() ? '' : 'none';
}

// Modals
function openBookModal(id) {
    const b = booksData.find(x => x.id === id);
    if (!b) return;
    if (isBookLocked(b)) { openLockModal(id); return; }
    selectedBookId = id;
    document.getElementById('modal-code').textContent = b.id;
    document.getElementById('modal-level-pill').textContent = b.level;
    const st = document.getElementById('modal-status');
    st.textContent = b.status;
    st.className = `px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold ${getStatusClasses(b.status)}`;
    document.getElementById('modal-title').textContent = b.title;
    document.getElementById('modal-category').textContent = b.category;
    document.getElementById('modal-meta').textContent = b.credits ? `${b.credits} Credits · ${b.courseType}` : 'Standard Module';
    document.getElementById('modal-action-btn').textContent = b.level === 'Level 5'
        ? (b.status === 'Out of Stock' ? 'Join Waitlist' : 'Confirm Reservation')
        : (b.status === 'Pending' ? 'Confirm Request & Mark Received' : 'Mark as Pending');
    document.getElementById('modal-action-btn').style.display = '';
    if (!isAdmin()) {
        document.getElementById('modal-action-btn').textContent = b.level === 'Level 5'
            ? (b.status === 'Out of Stock' ? 'Join Waitlist' : 'Confirm Reservation')
            : 'Request Book';
        if (b.level !== 'Level 5' && b.status !== 'Pending') document.getElementById('modal-action-btn').style.display = 'none';
    }
    document.getElementById('book-modal').classList.remove('hidden');
}
function closeBookModal() { document.getElementById('book-modal').classList.add('hidden'); selectedBookId = null; }
document.getElementById('modal-action-btn').addEventListener('click', () => {
    if (!selectedBookId) return;
    const b = booksData.find(x => x.id === selectedBookId);
    const centre = document.getElementById('pickup-centre').value;
    if (!isAdmin()) {
        showToast(`Request sent for ${b.id} (${centre}).`);
        closeBookModal();
        return;
    }
    if (b.level === 'Level 5') {
        b.status = b.status === 'Out of Stock' ? 'Low Stock' : 'In Stock';
        showToast(`Updated ${b.id} (${centre}).`);
    } else {
        b.status = b.status === 'Pending' ? 'Received' : 'Pending';
        showToast(`${b.id} marked ${b.status}.`);
    }
    saveData();
    closeBookModal();
    refreshAll();
});
document.getElementById('book-modal').addEventListener('click', e => { if (e.target.id === 'book-modal') closeBookModal(); });

function openLockModal(id) {
    const b = booksData.find(x => x.id === id);
    if (!b) return;
    document.getElementById('lock-modal-code').textContent = `${b.id} · ${b.level} ${b.semester || ''}`;
    document.getElementById('lock-modal-title').textContent = b.title;
    document.getElementById('demo-unlock-btn').style.display = isAdmin() ? '' : 'none';
    document.getElementById('demo-unlock-btn').textContent = sem2DemoUnlocked ? 'Lock Semester 2 Again' : 'Preview Unlock (Interview Demo)';
    document.getElementById('lock-modal').classList.remove('hidden');
}
function closeLockModal() { document.getElementById('lock-modal').classList.add('hidden'); }
function toggleSem2DemoUnlock() {
    if (!isAdmin()) return;
    sem2DemoUnlocked = !sem2DemoUnlocked;
    saveData();
    closeLockModal();
    refreshAll();
    showToast(sem2DemoUnlocked ? 'Sem 2 unlocked (demo).' : 'Sem 2 locked.');
}
document.getElementById('lock-modal').addEventListener('click', e => { if (e.target.id === 'lock-modal') closeLockModal(); });

// Navigation & Drawer
function switchTab(tab) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.className = btn.dataset.nav === tab
            ? 'nav-btn relative flex flex-col items-center justify-center gap-1 text-ousl-goldDark dark:text-ousl-goldLight font-semibold'
            : 'nav-btn relative flex flex-col items-center justify-center gap-1 text-[#6E6560] dark:text-slate-400';
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
const drawer = document.getElementById('nav-drawer');
function closeDrawer() { drawer.classList.add('hidden'); }
function drawerNav(tab) { switchTab(tab); closeDrawer(); }
document.getElementById('menu-btn').addEventListener('click', () => drawer.classList.remove('hidden'));
document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
drawer.addEventListener('click', e => { if (e.target === drawer) closeDrawer(); });

// Carousel / List
const cBtn = document.getElementById('view-carousel-btn');
const lBtn = document.getElementById('view-list-btn');
cBtn.addEventListener('click', () => {
    viewMode = 'carousel';
    cBtn.className = 'flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-semibold bg-ousl-gold text-[#1A1815] shadow-sm transition';
    lBtn.className = 'flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-medium text-[#5E656E] dark:text-slate-400 transition';
    renderBooks();
});
lBtn.addEventListener('click', () => {
    viewMode = 'list';
    lBtn.className = 'flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-semibold bg-ousl-gold text-[#1A1815] shadow-sm transition';
    cBtn.className = 'flex items-center justify-center gap-1.5 py-2 rounded-lg text-[13px] font-medium text-[#5E656E] dark:text-slate-400 transition';
    renderBooks();
});

document.getElementById('search-input').addEventListener('input', e => { searchQuery = e.target.value; renderBooks(); });
document.getElementById('dark-mode-toggle').addEventListener('click', () => document.documentElement.classList.toggle('dark'));

// Auth Gate
const loginCard = document.getElementById('login-card');
const loginError = document.getElementById('login-error');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const chatModal = document.getElementById('chat-modal');

// Switch screens from JS, so login works even if styles.css does not load
function setAuthView(loggedIn) {
    document.getElementById('login-view').style.display = loggedIn ? 'none' : '';
    document.getElementById('portal-shell').style.display = loggedIn ? 'flex' : 'none';
    document.getElementById('chat-fab').style.display = loggedIn ? '' : 'none';
}

function grantAccess(user, welcome = false) {
    currentRole = user.role || 'student';
    document.getElementById('header-avatar').textContent = user.initial;
    document.getElementById('hero-user-name').textContent = user.name;
    document.getElementById('profile-avatar').textContent = user.initial;
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-id').textContent = user.username;
    document.body.classList.remove('auth-logged-out');
    document.body.classList.add('auth-authenticated');
    setAuthView(true);
    loginError.classList.add('hidden');
    switchTab('home');
    refreshAll();
    if (welcome) showToast(`Welcome back, ${user.name}!`);
}

function revokeAccess() {
    safeRemoveStorage(SESSION_KEY);
    currentRole = 'student';
    chatModal.classList.add('hidden');
    closeBookModal();
    closeLockModal();
    closeDrawer();
    document.body.classList.remove('auth-authenticated');
    document.body.classList.add('auth-logged-out');
    setAuthView(false);
    usernameInput.value = '';
    passwordInput.value = '';
    showToast('Signed out.');
}

try { window.localStorage.removeItem(SESSION_KEY); } catch (e) { /* remove old saved login */ }
const savedSession = safeGetStorage(SESSION_KEY);
const initialUser = savedSession ? USERS.find(u => u.username.toLowerCase() === savedSession.toLowerCase()) : null;
if (initialUser) {
    grantAccess(initialUser, false);
} else {
    document.body.classList.remove('auth-authenticated');
    document.body.classList.add('auth-logged-out');
    setAuthView(false);
}

document.getElementById('sign-out-btn').addEventListener('click', revokeAccess);
document.getElementById('toggle-password').addEventListener('click', () => {
    passwordInput.type = passwordInput.type === 'password' ? 'text' : 'password';
    const hidden = passwordInput.type === 'password';
    document.getElementById('eye-closed').classList.toggle('hidden', !hidden);
    document.getElementById('eye-open').classList.toggle('hidden', hidden);
});

document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const u = usernameInput.value.trim().toLowerCase();
    const p = passwordInput.value.trim();
    const match = USERS.find(x => x.username.toLowerCase() === u && x.password === p);
    if (match) {
        safeSetStorage(SESSION_KEY, match.username);
        grantAccess(match, true);
    } else {
        loginError.classList.remove('hidden');
        loginCard.classList.remove('animate-shake');
        void loginCard.offsetWidth;
        loginCard.classList.add('animate-shake');
    }
});

// i18n
const i18n = {
    en: { h: 'Sign in', ul: 'Username', pl: 'Password', f: 'Forgot password?', s: 'Sign in', err: 'Invalid Student ID or password. Please try again.' },
    si: { h: 'ඇතුල් වන්න', ul: 'ශිෂ්‍ය අංකය', pl: 'මුරපදය', f: 'මුරපදය අමතකද?', s: 'ඇතුල් වන්න', err: 'වලංගු නොවන ශිෂ්‍ය අංකයක් හෝ මුරපදයකි.' },
    ta: { h: 'உள்நுழைய', ul: 'மாணவர் எண்', pl: 'கடவுச்சொல்', f: 'கடவுச்சொல் மறந்துவிட்டதா?', s: 'உள்நுழைய', err: 'தவறான மாணவர் எண் அல்லது கடவுச்சொல்.' }
};
function selectLang(btn) {
    const t = i18n[btn.dataset.lang || 'en'];
    document.querySelectorAll('.lang-btn').forEach(b => b.className = 'lang-btn px-3 py-1 rounded-md hover:bg-[#EFECE6] dark:hover:bg-slate-800 transition');
    btn.className = 'lang-btn px-3 py-1 rounded-md bg-[#EFECE6] dark:bg-slate-800 text-[#1E242B] dark:text-white font-medium';
    document.getElementById('login-heading').textContent = t.h;
    document.getElementById('label-username').textContent = t.ul;
    document.getElementById('label-password').textContent = t.pl;
    document.getElementById('forgot-pw-btn').textContent = t.f;
    document.getElementById('login-submit-btn').textContent = t.s;
    document.getElementById('login-error-text').textContent = t.err;
}

// Chat
document.getElementById('chat-fab').addEventListener('click', () => chatModal.classList.toggle('hidden'));
document.getElementById('close-chat-btn').addEventListener('click', () => chatModal.classList.add('hidden'));
document.getElementById('chat-form').addEventListener('submit', e => {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    const msgs = document.getElementById('chat-messages');
    msgs.innerHTML += `<div class="bg-ousl-navyDeep text-white rounded-xl rounded-tr-none px-3 py-2 max-w-[85%] ml-auto">${text}</div>`;
    input.value = '';
    const lower = text.toLowerCase();
    let reply = 'Filter by Level 5, Low Stock, or Out of Stock to check live availability.';
    if (lower.includes('ai') || lower.includes('crypto')) {
        reply = 'COU4303 (Artificial Intelligence) and COU4306 (Cryptography) are Pending.';
    } else if (lower.includes('stock') || lower.includes('l5')) {
        reply = 'L5 Out of Stock: ITU5304, COU5301. Low Stock: COU5300, ITU5307, ITU5302, ITU5305, ITU5306.';
    }
    setTimeout(() => {
        msgs.innerHTML += `<div class="bg-slate-100 dark:bg-slate-700 rounded-xl rounded-tl-none px-3 py-2 max-w-[88%]">${reply}</div>`;
        msgs.scrollTop = msgs.scrollHeight;
    }, 350);
});

let toastTimer;
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2600);
}

refreshAll();
