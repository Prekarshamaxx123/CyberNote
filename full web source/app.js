// ==========================================================================
// CyberNote 🛡️ - Secure Hierarchical Knowledge & Cloud Notes System
// Google Account Sign-In, Google Drive Auto-Restore & Encrypted Cloud Backup
// Direct In-Place WYSIWYG Document Editor (No Split Screen, No Preview Tab)
// Windows Paint Studio, Handwritten Signatures, Tables, CodeBoxes & E2EE
// ==========================================================================

const API_BASE = '';
const DEFAULT_GOOGLE_CLIENT_ID = '872135362876-ig6gd1lqt8alrb9cu43f1om05ssodsjn.apps.googleusercontent.com';

const ICON_MAP = {
    'folder': '📁',
    'terminal': '💻',
    'code': '⚡',
    'key': '🔑',
    'book': '📖',
    'shield': '🛡️',
    'lock': '🔒',
    'bug': '🐛',
    'database': '🗄️',
    'server': '🖥️',
    'file-text': '📝',
    'check-square': '✅',
    'star': '⭐',
    'rocket': '🚀',
    'fire': '🔥',
    'bulb': '💡'
};

// Toast Notifications System (Clean, No Emojis, Auto-dismissing)
let toastTimeout = null;
function showToast(message, type = 'info') {
    const toast = document.getElementById('cybernote-toast');
    if (!toast) {
        console.log(`[Toast] ${message}`);
        return;
    }
    const isError = type === true || type === 'error' || type === 'danger';
    toast.textContent = message;
    toast.className = 'cybernote-toast show' + (isError ? ' toast-error' : '');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.className = 'cybernote-toast';
    }, 3200);
}

// Vector SVG Icon Definitions & Color Palette for Modern Clean UI
const SVG_ICON_COLORS = {
    'file-text': '#89b4fa',
    'folder': '#f9e2af',
    'terminal': '#a6e3a1',
    'code': '#cba6f7',
    'key': '#fab387',
    'book': '#89dceb',
    'shield': '#74c7ec',
    'lock': '#f38ba8',
    'bug': '#f38ba8',
    'database': '#89b4fa',
    'server': '#b4befe',
    'check-square': '#a6e3a1',
    'star': '#f9e2af',
    'rocket': '#f38ba8',
    'fire': '#fab387',
    'bulb': '#f9e2af'
};

function getNodeIconSvg(iconKey, customColor = null, isFolder = false, isExpanded = false, size = 16) {
    // If an explicit iconKey is selected (other than 'folder'), always use that specific icon, even for folders!
    // If iconKey is 'folder', or if no iconKey is set and it's a folder, display the folder icon.
    const key = (iconKey && iconKey !== 'folder') ? iconKey : (iconKey === 'folder' || isFolder ? 'folder' : 'file-text');
    const color = customColor || SVG_ICON_COLORS[key] || '#89b4fa';
    
    if (key === 'folder') {
        if (isExpanded) {
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><polygon points="2 10 22 10 20 21 4 21 2 10" fill="${color}" fill-opacity="0.18"/></svg>`;
        }
        return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" fill="${color}" fill-opacity="0.15"/></svg>`;
    }
    
    switch (key) {
        case 'terminal':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;
        case 'code':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
        case 'key':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>`;
        case 'book':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
        case 'shield':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
        case 'lock':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
        case 'bug':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2"/><path d="m14 4-1 2"/></svg>`;
        case 'database':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`;
        case 'server':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`;
        case 'check-square':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
        case 'star':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
        case 'rocket':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`;
        case 'fire':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z"/></svg>`;
        case 'bulb':
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>`;
        case 'file-text':
        default:
            return `<svg class="node-svg-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`;
    }
}

// Global State
const _initialTokenExpiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
const _initialTokenValid = Boolean(localStorage.getItem('cybernote_google_token') && _initialTokenExpiry > Date.now());
const _isLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';

const state = {
    nodes: new Map(),
    activeNodeId: null,
    searchQuery: '',
    theme: localStorage.getItem('cybernote_theme') || localStorage.getItem('treekeep_theme') || 'dark',
    expandedNodes: new Set(JSON.parse(localStorage.getItem('cybernote_expanded') || localStorage.getItem('treekeep_expanded') || '[]')),
    saveTimer: null,
    isSyncing: false,
    isReadOnly: false,
    isServerMode: false,
    activeTableElement: null,
    activeTableCell: null,
    activeImageElement: null,
    savedSelectionRange: null,
    // Google & Cloud Sync State
    tokenClient: null,
    googleUser: !_isLoggedOut ? JSON.parse(localStorage.getItem('cybernote_user') || 'null') : null,
    googleAccessToken: (!_isLoggedOut && _initialTokenValid) ? localStorage.getItem('cybernote_google_token') : null,
    driveFileId: localStorage.getItem('cybernote_drive_file_id') || null,
    driveFolderId: localStorage.getItem('cybernote_drive_folder_id') || null,
    driveFolderVerified: false,
    driveSaveTimer: null,
    e2eeEnabled: localStorage.getItem('cybernote_e2ee_enabled') === 'true',
    e2eePassword: '',
    deletedNodeIds: new Set(JSON.parse(localStorage.getItem('cybernote_deleted_nodes') || '[]')),
    pendingUploadNodeIds: new Set(JSON.parse(localStorage.getItem('cybernote_pending_uploads') || '[]')),
    lastDriveSyncTime: parseInt(localStorage.getItem('cybernote_last_drive_sync') || '0', 10),
    lastDriveSyncAttempt: 0,
    unlockedNotes: new Set(),
    // Paint Studio State
    paintTool: 'signature',
    paintColor: '#00ffff',
    paintWidth: 3,
    isPainting: false,
    paintPoints: [],
    paintTransparentBg: true,
    // Geometric Shape Studio State
    shapeState: {
        shape: 'rect',
        mode: 'outline',
        color: '#00ffff',
        strokeWidth: 3,
        size: 220
    }
};

// Global delta & cache collections
const nodeSaveTimers = new Map();
const nodePendingPatches = new Map();
const driveFileIdCache = new Map();
let driveManifestFileId = null;
let manifestUploadTimer = null;
let tokenRefreshTimer = null;
let tokenPreExpirySyncTimer = null;
let lastSessionExpiryNoticeTime = 0;

// --- DOM References ---
const treeContainer = document.getElementById('tree-container');
const noteView = document.getElementById('note-view');
const noNoteSelected = document.getElementById('no-note-selected');
const noteTitleInput = document.getElementById('note-title');
const noteTagsInput = document.getElementById('note-tags');
const noteEditor = document.getElementById('note-editor');
const breadcrumbs = document.getElementById('breadcrumbs');
const iconPickerBtn = document.getElementById('btn-icon-picker');
const titleColorDot = document.getElementById('title-color-dot');
const syncStatusBadge = document.getElementById('sync-status');
const footerSyncDetail = document.getElementById('footer-sync-detail');
const footerTime = document.getElementById('footer-time');
const footerStats = document.getElementById('footer-stats');
const footerPath = document.getElementById('footer-path');

// Google UI Elements
const userProfileBadge = document.getElementById('user-profile-badge');
const userAvatar = document.getElementById('user-avatar');
const userName = document.getElementById('user-name');

// Floating Toolbars
const tableToolbar = document.getElementById('table-toolbar');
const imageToolbar = document.getElementById('image-toolbar');
const findReplaceBar = document.getElementById('find-replace-bar');
const findInput = document.getElementById('find-input');
const replaceInput = document.getElementById('replace-input');
const findCount = document.getElementById('find-count');

// --- Ultra-Fast High-Efficiency GZIP Compression Engine ---
// Compresses 4MB scripts/notes down to ~15KB - 100KB (< 0.05 bytes per character)
async function compressStringToBase64(str) {
    if (!str) return '';
    try {
        if (typeof CompressionStream !== 'undefined') {
            const stream = new Blob([new TextEncoder().encode(str)]).stream();
            const compressedStream = stream.pipeThrough(new CompressionStream('gzip'));
            const response = new Response(compressedStream);
            const buffer = await response.arrayBuffer();
            const bytes = new Uint8Array(buffer);
            let binary = '';
            const len = bytes.byteLength;
            for (let i = 0; i < len; i += 8192) {
                binary += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + 8192, len)));
            }
            return 'gz:' + btoa(binary);
        }
    } catch (e) {
        console.warn('CompressionStream error, fallback to raw string:', e);
    }
    return str;
}

async function decompressStringFromBase64(str) {
    if (!str) return '';
    if (!str.startsWith('gz:')) {
        return str; // Backward-compatible plain text
    }
    try {
        if (typeof DecompressionStream !== 'undefined') {
            const base64 = str.slice(3);
            const binary = atob(base64);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            const stream = new Blob([bytes]).stream();
            const decompressedStream = stream.pipeThrough(new DecompressionStream('gzip'));
            const response = new Response(decompressedStream);
            return await response.text();
        }
    } catch (e) {
        console.error('DecompressionStream error:', e);
    }
    return str;
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    applyTheme(state.theme);
    setupEventListeners();
    setupPaintStudio();
    setupShapeStudio();
    setupThemeCustomizerEventListeners();
    initGoogleAuth();
    initApp();
});

async function initApp() {
    setupTagInteractions();
    checkFirstVisitWelcome();
    await initTrashStore();
    purgeExpiredTrashItems();
    updateTrashCountBadge();

    if (!navigator.onLine) {
        state.isServerMode = false;
        setSyncStatus('offline', 'Offline (Saved locally)');
        await loadLocalNodes();
        return;
    }

    const isLocalHost = (
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1' ||
        window.location.hostname.startsWith('192.168.') ||
        window.location.hostname.startsWith('10.')
    );

    if (isLocalHost) {
        try {
            const testRes = await fetch(`${API_BASE}/api/nodes?full=1`, { method: 'GET' });
            const contentType = testRes.headers.get('content-type') || '';
            if (testRes.ok && contentType.includes('application/json')) {
                state.isServerMode = true;
                setupSSE();
                await loadTree();
                if (isUserSignedIn()) {
                    ensureGoogleTokenValid().then(async (valid) => {
                        if (valid) {
                            await restoreThemePreferencesFromDrive().catch(console.warn);
                            await uploadPendingNotesToDrive().catch(console.warn);
                            await downloadAllNotesFromDrive(true).catch(console.warn);
                        } else {
                            handleExpiredGoogleSession({ silent: true });
                        }
                    }).catch(console.warn);
                }
                return;
            }
        } catch (e) {
            console.log('Local Node server not found, operating in Static / Cloud mode.');
        }
    }

    state.isServerMode = false;
    if (isUserSignedIn()) {
        setSyncStatus('live', 'CyberNote Cloud Mode');
    } else if (localStorage.getItem('cybernote_logged_out') === '1') {
        setSyncStatus('offline', 'Signed out — Sign In to sync');
    } else {
        setSyncStatus('live', 'CyberNote Cloud Mode');
    }
    await loadLocalNodes();
    checkShowStarBanner();

    if (isUserSignedIn()) {
        ensureGoogleTokenValid().then(async (valid) => {
            if (valid) {
                await restoreThemePreferencesFromDrive().catch(console.warn);
                await uploadPendingNotesToDrive().catch(console.warn);
                await downloadAllNotesFromDrive(true).catch(console.warn);
            } else {
                handleExpiredGoogleSession({ silent: true });
            }
        }).catch(console.warn);
    }

    // Background GitHub auto-sync / auto-restore on startup if configured
    setTimeout(() => {
        const gh = getStoredGitHubConfig();
        if (navigator.onLine && gh && gh.username && gh.repo && gh.token && !state.githubTokenExpired) {
            connectAndSyncGitHub({ silent: true }).catch(() => {});
        }
    }, 2500);
}

// --- Theme Management (8 Curated Themes + User Custom Theme Builder & Cloud Sync) ---
const VALID_THEMES = ['dark', 'cyberpunk', 'ocean', 'emerald', 'dracula', 'sunset', 'sepia', 'light', 'custom'];
const THEME_META_COLORS = {
    dark: '#1e1f22',
    cyberpunk: '#0d0722',
    ocean: '#091929',
    emerald: '#0a1c15',
    dracula: '#191229',
    sunset: '#1f1116',
    sepia: '#f3ead8',
    light: '#f1f5f9'
};

const DEFAULT_CUSTOM_THEME = {
    frame: '#1e1f22',
    editor: '#131416',
    toolbar: '#26282d',
    accent: '#8ab4f8',
    text: '#f1f3f4',
    border: '#2b2d31'
};

const CUSTOM_THEME_PRESETS = {
    gcloud: { frame: '#1e1f22', editor: '#131416', toolbar: '#26282d', accent: '#8ab4f8', text: '#f1f3f4', border: '#2b2d31' },
    obsidian: { frame: '#161618', editor: '#0f0f10', toolbar: '#1e1e22', accent: '#a78bfa', text: '#f3f4f6', border: '#27272a' },
    forest: { frame: '#0f1f17', editor: '#0a1410', toolbar: '#162b20', accent: '#34d399', text: '#e6f4ea', border: '#1c3d2e' },
    dracula: { frame: '#191528', editor: '#120d20', toolbar: '#241e3a', accent: '#c084fc', text: '#f5f3ff', border: '#31274f' },
    amber: { frame: '#201810', editor: '#140f0a', toolbar: '#2c2217', accent: '#fbbf24', text: '#fef3c7', border: '#3d2e1d' }
};

function isHexColorLight(hex) {
    if (!hex || typeof hex !== 'string') return false;
    let c = hex.replace('#', '').trim();
    if (c.length === 3) c = c.split('').map(x => x + x).join('');
    if (c.length !== 6) return false;
    const r = parseInt(c.substring(0, 2), 16);
    const g = parseInt(c.substring(2, 4), 16);
    const b = parseInt(c.substring(4, 6), 16);
    if (isNaN(r) || isNaN(g) || isNaN(b)) return false;
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return yiq >= 150;
}

function getStoredCustomTheme() {
    try {
        const raw = localStorage.getItem('cybernote_custom_theme');
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
                return { ...DEFAULT_CUSTOM_THEME, ...parsed };
            }
        }
    } catch (_) {}
    return { ...DEFAULT_CUSTOM_THEME };
}

function applyCustomThemeVariables(cfg) {
    const theme = { ...DEFAULT_CUSTOM_THEME, ...(cfg || {}) };
    const root = document.documentElement;
    root.style.setProperty('--custom-bg-frame', theme.frame);
    root.style.setProperty('--custom-bg-editor', theme.editor);
    root.style.setProperty('--custom-bg-toolbar', theme.toolbar);
    root.style.setProperty('--custom-accent', theme.accent);
    root.style.setProperty('--custom-text', theme.text);
    root.style.setProperty('--custom-border', theme.border);

    // Update custom card mini swatches in popover
    const swSidebar = document.getElementById('custom-swatch-sidebar');
    const swEditor = document.getElementById('custom-swatch-editor');
    const swAccent = document.getElementById('custom-swatch-accent');
    if (swSidebar) swSidebar.style.background = theme.frame;
    if (swEditor) swEditor.style.background = theme.editor;
    if (swAccent) swAccent.style.background = theme.accent;

    // Mobile / PWA meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
        metaThemeColor.setAttribute('content', theme.frame);
    }

    return theme;
}

function applyTheme(theme, customColors = null, syncToDrive = true) {
    const validTheme = VALID_THEMES.includes(theme) ? theme : 'dark';
    state.theme = validTheme;

    // Remove existing theme-* classes while preserving other body classes (e.g. zen-mode-active, mobile-kb-open)
    VALID_THEMES.forEach(t => document.body.classList.remove(`theme-${t}`));
    document.body.classList.remove('light-theme');
    document.body.classList.add(`theme-${validTheme}`);

    if (validTheme === 'custom') {
        const customConfig = customColors || getStoredCustomTheme();
        applyCustomThemeVariables(customConfig);
        if (isHexColorLight(customConfig.editor)) {
            document.body.classList.add('light-theme');
        }
    } else {
        if (validTheme === 'light' || validTheme === 'sepia') {
            document.body.classList.add('light-theme');
        }
        // Sync mobile browser / PWA status bar color
        const metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor && THEME_META_COLORS[validTheme]) {
            metaThemeColor.setAttribute('content', THEME_META_COLORS[validTheme]);
        }
    }

    // Highlight active theme in Theme Picker Popover & Mobile Drawer Pills
    document.querySelectorAll('.theme-option-card').forEach(card => {
        card.classList.toggle('active', card.dataset.theme === validTheme);
    });
    document.querySelectorAll('.theme-choice-pill').forEach(pill => {
        pill.classList.toggle('active', pill.dataset.theme === validTheme);
    });

    try {
        localStorage.setItem('cybernote_theme', validTheme);
    } catch (_) {}

    // Cloud Auto-Sync: automatically backup user preferences to Google Drive
    if (syncToDrive && isUserSignedIn()) {
        debounceSyncThemePreferencesToDrive();
    }
}

function toggleThemePickerPopover(e) {
    if (e) e.stopPropagation();
    const popover = document.getElementById('theme-picker-popover');
    if (!popover) return;
    const isVisible = popover.style.display !== 'none';
    popover.style.display = isVisible ? 'none' : 'block';
}

function closeThemePickerPopover() {
    const popover = document.getElementById('theme-picker-popover');
    if (popover) popover.style.display = 'none';
}

function toggleTheme(e) {
    toggleThemePickerPopover(e);
}
window.applyTheme = applyTheme;
window.toggleThemePickerPopover = toggleThemePickerPopover;
window.closeThemePickerPopover = closeThemePickerPopover;

// --- Theme Preferences Google Drive Cloud Synchronization ---
let drivePreferencesFileId = null;
let _drivePrefSyncDebounce = null;

function debounceSyncThemePreferencesToDrive() {
    if (_drivePrefSyncDebounce) clearTimeout(_drivePrefSyncDebounce);
    _drivePrefSyncDebounce = setTimeout(() => {
        syncThemePreferencesToDrive(true).catch(err => {
            console.warn('[CyberNote] Auto-sync theme preferences to Drive warning:', err);
        });
    }, 1200);
}

function getStoredGitHubConfig() {
    let conf = {};
    try {
        conf = JSON.parse(localStorage.getItem('cybernote_gh_config') || localStorage.getItem('treekeep_gh_config') || '{}') || {};
    } catch (_) {
        conf = {};
    }
    const token = conf.token || state.githubToken || localStorage.getItem('cybernote_gh_token') || '';
    let username = conf.username || '';
    let repo = conf.repo || '';
    const fullRepo = localStorage.getItem('cybernote_gh_repo') || state.githubRepo || '';
    if ((!username || !repo) && fullRepo.includes('/')) {
        const parts = fullRepo.split('/').map(s => s.trim()).filter(Boolean);
        username = username || parts[0] || '';
        repo = repo || parts[1] || '';
    } else if (!repo && fullRepo) {
        repo = fullRepo;
    }
    const branch = conf.branch || state.githubBranch || localStorage.getItem('cybernote_gh_branch') || 'main';
    if (!username && !repo && !token) return null;
    return { username, repo, token, branch };
}

function saveLocalGitHubConfig({ username = '', repo = '', token = '', branch = 'main' } = {}) {
    const cleanBranch = branch || 'main';
    const fullRepo = (username && repo) ? `${username}/${repo}` : (repo || '');
    if (token) state.githubToken = token;
    if (fullRepo) state.githubRepo = fullRepo;
    state.githubBranch = cleanBranch;

    safeLocalStorageSet('cybernote_gh_config', JSON.stringify({ username, repo, token, branch: cleanBranch }));
    if (token) safeLocalStorageSet('cybernote_gh_token', token);
    if (fullRepo) safeLocalStorageSet('cybernote_gh_repo', fullRepo);
    safeLocalStorageSet('cybernote_gh_branch', cleanBranch);
}

function syncGitHubSettingsInputs() {
    const conf = getStoredGitHubConfig();
    if (!conf) return;

    const settingsToken = document.getElementById('gh-token-settings');
    const settingsRepo = document.getElementById('gh-repo-settings');
    const settingsBranch = document.getElementById('gh-branch-settings');
    if (settingsToken && conf.token) settingsToken.value = conf.token;
    if (settingsRepo) {
        const fullRepo = (conf.username && conf.repo) ? `${conf.username}/${conf.repo}` : (conf.repo || '');
        if (fullRepo) settingsRepo.value = fullRepo;
    }
    if (settingsBranch && conf.branch) settingsBranch.value = conf.branch;

    const modalUser = document.getElementById('gh-username');
    const modalRepo = document.getElementById('gh-repo');
    const modalToken = document.getElementById('gh-token');
    if (modalUser && conf.username) modalUser.value = conf.username;
    if (modalRepo && conf.repo) modalRepo.value = conf.repo;
    if (modalToken && conf.token) modalToken.value = conf.token;
}

async function syncThemePreferencesToDrive(silent = true) {
    if (!await ensureGoogleTokenValid()) return null;
    try {
        const folderId = await ensureDriveCyberNoteFolder();
        const activeTheme = state.theme || localStorage.getItem('cybernote_theme') || 'dark';
        const customTheme = getStoredCustomTheme();
        const githubConfig = getStoredGitHubConfig();

        const preferencesPayload = JSON.stringify({
            version: 1,
            type: 'cybernote_preferences',
            updated_at: Date.now(),
            active_theme: activeTheme,
            custom_theme: customTheme,
            github_config: githubConfig
        }, null, 2);

        const fileName = 'cn_preferences.json';

        if (!drivePreferencesFileId) {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=10`);
            if (searchRes.ok) {
                const sData = await searchRes.json();
                if (sData.files && sData.files.length > 0) {
                    drivePreferencesFileId = sData.files[0].id;
                    for (let i = 1; i < sData.files.length; i++) {
                        deleteNodeFromDrive(sData.files[i].id);
                    }
                }
            }
        }

        if (drivePreferencesFileId) {
            const patchRes = await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${drivePreferencesFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: preferencesPayload
            });
            if (patchRes.ok) {
                if (!silent) showToast('Theme preferences synced to Google Drive');
                return drivePreferencesFileId;
            }
            if (patchRes.status === 404 || patchRes.status === 403) {
                drivePreferencesFileId = null;
            }
        }

        const metaRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: fileName,
                parents: [folderId],
                mimeType: 'application/json'
            })
        });
        if (metaRes.ok) {
            const meta = await metaRes.json();
            drivePreferencesFileId = meta.id;
            await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${drivePreferencesFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: preferencesPayload
            });
            if (!silent) showToast('Theme preferences saved to Google Drive');
        }
        return drivePreferencesFileId;
    } catch (e) {
        console.warn('[CyberNote] Error syncing theme preferences to Drive:', e);
        return null;
    }
}

async function restoreThemePreferencesFromDrive(targetFolderId = null) {
    if (!await ensureGoogleTokenValid()) return null;
    try {
        const folderId = targetFolderId || await ensureDriveCyberNoteFolder();
        const fileName = 'cn_preferences.json';

        if (!drivePreferencesFileId) {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`);
            if (searchRes.ok) {
                const sData = await searchRes.json();
                if (sData.files && sData.files.length > 0) {
                    drivePreferencesFileId = sData.files[0].id;
                }
            }
        }

        if (!drivePreferencesFileId) return null;

        const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${drivePreferencesFileId}?alt=media`);
        if (!dlRes.ok) {
            if (dlRes.status === 404 || dlRes.status === 403) drivePreferencesFileId = null;
            return null;
        }

        const prefs = await dlRes.json();
        if (prefs && prefs.type === 'cybernote_preferences') {
            console.log('[CyberNote] Successfully restored user theme preferences from Google Drive:', prefs);
            if (prefs.custom_theme && typeof prefs.custom_theme === 'object') {
                try {
                    localStorage.setItem('cybernote_custom_theme', JSON.stringify(prefs.custom_theme));
                } catch (_) {}
                applyCustomThemeVariables(prefs.custom_theme);
                syncCustomizerInputs(prefs.custom_theme);
            }
            if (prefs.active_theme && VALID_THEMES.includes(prefs.active_theme)) {
                applyTheme(prefs.active_theme, prefs.custom_theme || null, false);
            }
            if (prefs.github_config && typeof prefs.github_config === 'object' && (prefs.github_config.token || prefs.github_config.repo)) {
                saveLocalGitHubConfig(prefs.github_config);
                syncGitHubSettingsInputs();
            }
            return prefs;
        }
        return null;
    } catch (e) {
        console.warn('[CyberNote] Failed to restore theme preferences from Drive:', e);
        return null;
    }
}

// --- Theme Color Customizer Modal Controls ---
function openThemeCustomizerModal() {
    const modal = document.getElementById('theme-customizer-modal');
    if (!modal) return;
    const currentCustom = getStoredCustomTheme();
    syncCustomizerInputs(currentCustom);
    modal.style.display = 'flex';
}

function closeThemeCustomizerModal() {
    const modal = document.getElementById('theme-customizer-modal');
    if (modal) modal.style.display = 'none';
    if (state.theme !== 'custom') {
        // Leave active theme as is
    } else {
        applyCustomThemeVariables(getStoredCustomTheme());
    }
}

function getInputsCustomTheme() {
    const normalizeHex = (hex, fallback) => {
        if (!hex || typeof hex !== 'string') return fallback;
        let val = hex.trim();
        if (!val.startsWith('#')) val = '#' + val;
        if (/^#[0-9a-fA-F]{6}$/.test(val)) return val.toLowerCase();
        return fallback;
    };
    const def = DEFAULT_CUSTOM_THEME;
    return {
        frame: normalizeHex(document.getElementById('picker-frame-bg')?.value || document.getElementById('hex-frame-bg')?.value, def.frame),
        editor: normalizeHex(document.getElementById('picker-editor-bg')?.value || document.getElementById('hex-editor-bg')?.value, def.editor),
        toolbar: normalizeHex(document.getElementById('picker-toolbar-bg')?.value || document.getElementById('hex-toolbar-bg')?.value, def.toolbar),
        accent: normalizeHex(document.getElementById('picker-accent')?.value || document.getElementById('hex-accent')?.value, def.accent),
        text: normalizeHex(document.getElementById('picker-text')?.value || document.getElementById('hex-text')?.value, def.text),
        border: normalizeHex(document.getElementById('picker-border')?.value || document.getElementById('hex-border')?.value, def.border)
    };
}

function syncCustomizerInputs(cfg) {
    const theme = { ...DEFAULT_CUSTOM_THEME, ...(cfg || {}) };
    const pairs = [
        ['picker-frame-bg', 'hex-frame-bg', theme.frame],
        ['picker-editor-bg', 'hex-editor-bg', theme.editor],
        ['picker-toolbar-bg', 'hex-toolbar-bg', theme.toolbar],
        ['picker-accent', 'hex-accent', theme.accent],
        ['picker-text', 'hex-text', theme.text],
        ['picker-border', 'hex-border', theme.border]
    ];
    pairs.forEach(([pId, hId, val]) => {
        const pEl = document.getElementById(pId);
        const hEl = document.getElementById(hId);
        if (pEl) pEl.value = val;
        if (hEl) hEl.value = val.toUpperCase();
    });
    updateCustomizerLivePreview(theme);
}

function updateCustomizerLivePreview(theme) {
    const t = { ...DEFAULT_CUSTOM_THEME, ...(theme || {}) };
    const prevHeader = document.getElementById('prev-header');
    const prevLogo = document.getElementById('prev-logo');
    const prevBtn = document.getElementById('prev-accent-btn');
    const prevSidebar = document.getElementById('prev-sidebar');
    const prevActive = document.getElementById('prev-active-item');
    const prevToolbar = document.getElementById('prev-toolbar');
    const prevEditor = document.getElementById('prev-editor');
    const prevText = document.getElementById('prev-text');
    const prevContainer = document.getElementById('theme-mini-preview');

    if (prevHeader) {
        prevHeader.style.background = t.frame;
        prevHeader.style.borderBottomColor = t.border;
    }
    if (prevLogo) prevLogo.style.color = t.accent;
    if (prevBtn) {
        prevBtn.style.background = t.accent;
        prevBtn.style.color = isHexColorLight(t.accent) ? '#000000' : '#ffffff';
    }
    if (prevSidebar) {
        prevSidebar.style.background = t.frame;
        prevSidebar.style.borderRightColor = t.border;
    }
    if (prevActive) {
        prevActive.style.background = t.accent + '33';
    }
    if (prevToolbar) {
        prevToolbar.style.background = t.toolbar;
        prevToolbar.style.borderBottomColor = t.border;
    }
    if (prevEditor) {
        prevEditor.style.background = t.editor;
    }
    if (prevText) {
        prevText.style.color = t.text;
    }
    if (prevContainer) {
        prevContainer.style.borderColor = t.border;
    }
}

function setCustomPalettePreset(presetKey) {
    const preset = CUSTOM_THEME_PRESETS[presetKey];
    if (!preset) return;
    syncCustomizerInputs(preset);
    applyCustomThemeVariables(preset);
    if (state.theme === 'custom') {
        if (isHexColorLight(preset.editor)) {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
    }
}

function resetCustomPaletteToDefault() {
    syncCustomizerInputs(DEFAULT_CUSTOM_THEME);
    applyCustomThemeVariables(DEFAULT_CUSTOM_THEME);
    if (state.theme === 'custom') {
        document.body.classList.remove('light-theme');
    }
}

function saveAndApplyCustomTheme() {
    const cfg = getInputsCustomTheme();
    try {
        localStorage.setItem('cybernote_custom_theme', JSON.stringify(cfg));
    } catch (_) {}

    applyTheme('custom', cfg, true);
    closeThemeCustomizerModal();
    showToast('Custom theme saved and synced to Google Drive');
}

function setupThemeCustomizerEventListeners() {
    const fields = [
        { pickerId: 'picker-frame-bg', hexId: 'hex-frame-bg', key: 'frame' },
        { pickerId: 'picker-editor-bg', hexId: 'hex-editor-bg', key: 'editor' },
        { pickerId: 'picker-toolbar-bg', hexId: 'hex-toolbar-bg', key: 'toolbar' },
        { pickerId: 'picker-accent', hexId: 'hex-accent', key: 'accent' },
        { pickerId: 'picker-text', hexId: 'hex-text', key: 'text' },
        { pickerId: 'picker-border', hexId: 'hex-border', key: 'border' }
    ];

    fields.forEach(({ pickerId, hexId, key }) => {
        const picker = document.getElementById(pickerId);
        const hex = document.getElementById(hexId);
        if (!picker || !hex) return;

        picker.addEventListener('input', () => {
            hex.value = picker.value.toUpperCase();
            const current = getInputsCustomTheme();
            updateCustomizerLivePreview(current);
            if (state.theme === 'custom') {
                applyCustomThemeVariables(current);
            }
        });

        hex.addEventListener('input', () => {
            let val = hex.value.trim();
            if (!val.startsWith('#') && val.length > 0) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                picker.value = val.toLowerCase();
                const current = getInputsCustomTheme();
                updateCustomizerLivePreview(current);
                if (state.theme === 'custom') {
                    applyCustomThemeVariables(current);
                }
            }
        });

        hex.addEventListener('blur', () => {
            let val = hex.value.trim();
            if (!val.startsWith('#') && val.length > 0) val = '#' + val;
            if (/^#[0-9a-fA-F]{6}$/.test(val)) {
                hex.value = val.toUpperCase();
                picker.value = val.toLowerCase();
            } else {
                hex.value = picker.value.toUpperCase();
            }
        });
    });

    const modal = document.getElementById('theme-customizer-modal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeThemeCustomizerModal();
            }
        });
    }
}

window.openThemeCustomizerModal = openThemeCustomizerModal;
window.closeThemeCustomizerModal = closeThemeCustomizerModal;
window.setCustomPalettePreset = setCustomPalettePreset;
window.resetCustomPaletteToDefault = resetCustomPaletteToDefault;
window.saveAndApplyCustomTheme = saveAndApplyCustomTheme;
window.syncThemePreferencesToDrive = syncThemePreferencesToDrive;
window.restoreThemePreferencesFromDrive = restoreThemePreferencesFromDrive;

// --- Google Authentication & Google Drive Integration ---
function getEffectiveGoogleClientId() {
    const saved = localStorage.getItem('cybernote_client_id');
    if (saved && saved.includes('levmtlpqku4dimbfe2hdpa5m40a7bleq')) {
        localStorage.removeItem('cybernote_client_id');
    } else if (saved && saved.trim()) {
        return saved.trim();
    }
    return DEFAULT_GOOGLE_CLIENT_ID;
}

window.copyCurrentOrigin = function() {
    const origin = window.location.origin;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(origin).then(() => {
            showToast(`Copied origin: ${origin}`);
        }).catch(() => {
            prompt('Copy this Origin URL for Google Cloud Console:', origin);
        });
    } else {
        prompt('Copy this Origin URL for Google Cloud Console:', origin);
    }
};

// --- Google OAuth 2.0 Identity & Session Management ---
// Strictly user-gesture based authorization: Google Identity Services (GIS)
// requires user-initiated popup clicks. Automatic background calls cause intrusive popups.

function isUserSignedIn() {
    const isLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';
    if (isLoggedOut) return false;
    return Boolean(state.googleUser || localStorage.getItem('cybernote_user') || localStorage.getItem('cybernote_user_email'));
}

function isGoogleSessionValid() {
    if (localStorage.getItem('cybernote_logged_out') === '1') return false;
    const expiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
    const token = state.googleAccessToken || localStorage.getItem('cybernote_google_token');
    return Boolean(token && expiry > Date.now());
}

function preserveOfflineNotesBeforeLogout() {
    try {
        const pendingIds = state.pendingUploadNodeIds ? Array.from(state.pendingUploadNodeIds) : [];
        const toPreserve = [];
        if (state.nodes && state.nodes.size > 0) {
            for (const node of state.nodes.values()) {
                if (!node || !node.id || node.id === 'welcome-root') continue;
                if (pendingIds.includes(node.id) || node._offlineEdited) {
                    toPreserve.push(node);
                }
            }
        }
        if (toPreserve.length > 0) {
            localStorage.setItem('cybernote_offline_sync_pending', JSON.stringify(toPreserve));
            console.log(`[CyberNote] Safely preserved ${toPreserve.length} offline notes before session logout.`);
        }
    } catch (e) {
        console.warn('Failed to preserve offline notes:', e);
    }
}

function restorePreservedOfflineNotes() {
    try {
        const raw = localStorage.getItem('cybernote_offline_sync_pending');
        if (raw) {
            const list = JSON.parse(raw);
            if (Array.isArray(list) && list.length > 0) {
                if (!state.pendingUploadNodeIds) state.pendingUploadNodeIds = new Set();
                for (const node of list) {
                    if (node && node.id) {
                        state.nodes.set(node.id, node);
                        state.pendingUploadNodeIds.add(node.id);
                        if (typeof idbPutNote === 'function') idbPutNote(node);
                        try {
                            localStorage.setItem(`cybernote_node_${node.id}`, JSON.stringify(node));
                        } catch (e2) {}
                    }
                }
                localStorage.removeItem('cybernote_offline_sync_pending');
                localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
                saveLocalNodesBackup();
                console.log(`[CyberNote] Successfully restored ${list.length} offline notes on sign-in.`);
            }
        }
    } catch (e) {
        console.warn('Failed to restore preserved offline notes:', e);
    }
}

function safeJsonParse(raw, fallback = null) {
    if (!raw || typeof raw !== 'string') return fallback;
    try {
        return JSON.parse(raw);
    } catch (e) {
        return fallback;
    }
}

function safeLocalStorageSet(key, value) {
    try {
        localStorage.setItem(key, value);
        return true;
    } catch (e) {
        console.warn('[CyberNote] localStorage write failed for', key, e);
        return false;
    }
}

function handleExpiredGoogleSession({ silent = false } = {}) {
    if (!navigator.onLine) {
        setSyncStatus('offline', 'Offline (Saved locally)');
        return;
    }

    if (tokenRefreshTimer) {
        clearTimeout(tokenRefreshTimer);
        tokenRefreshTimer = null;
    }
    if (tokenPreExpirySyncTimer) {
        clearTimeout(tokenPreExpirySyncTimer);
        tokenPreExpirySyncTimer = null;
    }
    if (state.driveSaveTimer) {
        clearTimeout(state.driveSaveTimer);
        state.driveSaveTimer = null;
    }

    // Clear the expired access token from BOTH memory and localStorage to prevent infinite 401 loops
    state.googleAccessToken = null;
    state.driveFolderVerified = false;
    localStorage.removeItem('cybernote_google_token');
    localStorage.removeItem('cybernote_google_token_expiry');

    updateGoogleUserUI();
    if (typeof closeDriveModal === 'function') closeDriveModal();
    if (typeof closeSyncConflictModal === 'function') closeSyncConflictModal();
    if (typeof hideSyncOverlay === 'function') hideSyncOverlay();

    setSyncStatus('offline', 'Session expired (Click Sync to reconnect)');
    if (!silent) {
        showToast('Google session expired. Click Sync or Sign In to reconnect.', 'warning');
    }
}

let tokenRelaySupported = null;
async function checkTokenRelayAvailable() {
    if (tokenRelaySupported !== null) return tokenRelaySupported;
    if (window.location.protocol === 'file:') {
        tokenRelaySupported = false;
        return false;
    }
    try {
        const res = await fetch('api/token.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({})
        });
        const text = await res.text();
        // PHP relay returns JSON 400; static servers return 404/405/raw <?php
        tokenRelaySupported = (res.status === 400 && text.trim().startsWith('{') && !text.includes('<?php'));
    } catch (e) {
        tokenRelaySupported = false;
    }
    return tokenRelaySupported;
}

async function exchangeAuthCodeForTokens(code) {
    try {
        const clientId = getEffectiveGoogleClientId();
        const res = await fetch('api/token.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                client_id: clientId,
                grant_type: 'authorization_code',
                code: code,
                redirect_uri: 'postmessage'
            })
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.access_token) {
            if (data.refresh_token) {
                safeLocalStorageSet('cybernote_google_refresh_token', data.refresh_token);
            }
            await handleGoogleTokenResponse(data, { isSilentRefresh: false });
            return true;
        }
        console.warn('[CyberNote] Code exchange failed, falling back to GIS token flow:', data);
        return false;
    } catch (e) {
        console.warn('[CyberNote] Code exchange error:', e);
        return false;
    }
}

async function refreshTokenViaRelay() {
    const refreshToken = localStorage.getItem('cybernote_google_refresh_token');
    if (!refreshToken || !navigator.onLine) return false;
    if (localStorage.getItem('cybernote_logged_out') === '1') return false;

    try {
        const clientId = getEffectiveGoogleClientId();
        const res = await fetch('api/token.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                client_id: clientId,
                grant_type: 'refresh_token',
                refresh_token: refreshToken
            })
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.access_token) {
            if (data.refresh_token) {
                safeLocalStorageSet('cybernote_google_refresh_token', data.refresh_token);
            }
            await handleGoogleTokenResponse(data, { isSilentRefresh: true });
            return true;
        }
        if (data && data.error === 'invalid_grant') {
            localStorage.removeItem('cybernote_google_refresh_token');
        }
        return false;
    } catch (e) {
        console.warn('[CyberNote] Refresh token relay error:', e);
        return false;
    }
}

function handleGoogleAuthError(err) {
    const errType = err?.type || err?.error || 'auth_error';
    const wasSilent = isSilentRefreshing;
    isSilentRefreshing = false;

    if (tokenRequestResolvers.length > 0) {
        const resolvers = tokenRequestResolvers;
        tokenRequestResolvers = [];
        resolvers.forEach(r => r(false));
    }

    if (!wasSilent && errType !== 'popup_closed' && errType !== 'user_closed_popup') {
        showToast(`Google Sign-In notice: ${errType}`, 'warning');
    }
}

async function waitForGIS(timeoutMs = 4000) {
    if (state.tokenClient) return true;
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        if (state.tokenClient) return true;
        if (window.google?.accounts?.oauth2) {
            try {
                const clientId = getEffectiveGoogleClientId();
                state.tokenClient = google.accounts.oauth2.initTokenClient({
                    client_id: clientId,
                    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
                    callback: handleGoogleTokenResponse,
                    error_callback: handleGoogleAuthError
                });
                return true;
            } catch (e) {
                console.warn('waitForGIS init error:', e);
            }
        }
        await new Promise(r => setTimeout(r, 100));
    }
    return Boolean(state.tokenClient);
}

let isSilentRefreshing = false;
let silentRefreshPromise = null;
let tokenRequestResolvers = [];
let tokenRefreshPromise = null;

async function requestGoogleLoginInteractive() {
    if (tokenRefreshPromise) return tokenRefreshPromise;
    tokenRefreshPromise = new Promise((resolve) => {
        const resolver = (success) => {
            clearTimeout(timer);
            tokenRefreshPromise = null;
            resolve(success);
        };
        const timer = setTimeout(() => {
            tokenRequestResolvers = tokenRequestResolvers.filter(r => r !== resolver);
            tokenRefreshPromise = null;
            resolve(false);
        }, 60000);

        tokenRequestResolvers.push(resolver);
        requestGoogleLogin(true);
    });
    return tokenRefreshPromise;
}

// Silently refreshes Google Drive access token in the background.
// Prefers true OAuth refresh_token via api/token.php when available, then falls back to GIS prompt: ''.
async function requestSilentTokenRefresh() {
    if (!isUserSignedIn()) return false;
    if (localStorage.getItem('cybernote_logged_out') === '1') return false;

    if (silentRefreshPromise) return silentRefreshPromise;

    silentRefreshPromise = (async () => {
        // Background refresh must NEVER call GIS requestAccessToken() because GIS opens a popup.
        // Only use the silent OAuth refresh_token relay when available.
        if (localStorage.getItem('cybernote_google_refresh_token')) {
            const relayOk = await refreshTokenViaRelay();
            if (relayOk && state.googleAccessToken) {
                return true;
            }
        }
        return false;
    })();

    try {
        return await silentRefreshPromise;
    } finally {
        silentRefreshPromise = null;
    }
}

// Ensures Google access token is valid (checks memory and localStorage, silently refreshes if needed)
async function ensureGoogleTokenValid(options = {}) {
    const allowInteractive = Boolean(options && (options.explicitLoginPrompt || options.interactive));
    if (!isUserSignedIn() && !allowInteractive) return false;

    const expiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
    const token = state.googleAccessToken || localStorage.getItem('cybernote_google_token');

    // 1. If we currently have a token valid for at least another 60 seconds, use it immediately
    if (token && expiry > (Date.now() + 60000)) {
        if (!state.googleAccessToken) state.googleAccessToken = token;
        return true;
    }

    // 2. Token is near expiry or expired: Attempt silent background refresh first without popups!
    if (navigator.onLine && localStorage.getItem('cybernote_logged_out') !== '1' && isUserSignedIn()) {
        const refreshed = await requestSilentTokenRefresh();
        if (refreshed && state.googleAccessToken) {
            return true;
        }
    }

    // 3. Fallback: if token hasn't reached its exact expiry timestamp yet
    if (token && expiry > Date.now()) {
        if (!state.googleAccessToken) state.googleAccessToken = token;
        return true;
    }

    // 4. ONLY trigger login popup if interactive login is explicitly permitted
    if (allowInteractive) {
        const refreshed = await requestGoogleLoginInteractive();
        return Boolean(refreshed && state.googleAccessToken);
    }

    // 5. Offline or silent refresh unavailable: safe local fallback without popups
    return false;
}

function scheduleSessionExpiryWatch() {
    if (tokenRefreshTimer) {
        clearTimeout(tokenRefreshTimer);
        tokenRefreshTimer = null;
    }
    if (tokenPreExpirySyncTimer) {
        clearTimeout(tokenPreExpirySyncTimer);
        tokenPreExpirySyncTimer = null;
    }

    const expiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
    if (!expiry || localStorage.getItem('cybernote_logged_out') === '1') return;

    const remainingMs = expiry - Date.now();
    if (remainingMs <= 0) {
        // Token has already expired: attempt silent refresh now
        requestSilentTokenRefresh().then(success => {
            if (!success) {
                handleExpiredGoogleSession({ silent: true });
            }
        }).catch(() => {
            handleExpiredGoogleSession({ silent: true });
        });
        return;
    }

    // Proactively refresh 5 minutes before the 1-hour expiry (remainingMs - 300,000ms)
    const proactiveRefreshDelay = Math.max(10000, remainingMs - 300000);

    tokenPreExpirySyncTimer = setTimeout(async () => {
        if (localStorage.getItem('cybernote_logged_out') === '1') return;
        const refreshed = await requestSilentTokenRefresh();
        if (refreshed) {
            console.log('[CyberNote] Google Drive session proactively renewed in background.');
        } else {
            console.warn('[CyberNote] Proactive silent refresh was unable to renew, waiting for expiry.');
        }
    }, proactiveRefreshDelay);

    // Hard fallback if proactive refresh didn't succeed by the time the token actually expires
    tokenRefreshTimer = setTimeout(async () => {
        if (localStorage.getItem('cybernote_logged_out') === '1') return;
        const refreshed = await requestSilentTokenRefresh();
        if (!refreshed) {
            handleExpiredGoogleSession({ silent: true });
        }
    }, remainingMs);
}


let sessionListenersAttached = false;
function setupSessionExpiryListeners() {
    if (sessionListenersAttached) return;
    sessionListenersAttached = true;

    const checkExpiryOnWake = async () => {
        if (!navigator.onLine) return;
        if (localStorage.getItem('cybernote_logged_out') === '1') return;
        const expiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
        // If within 3 minutes of expiry or already expired, silently refresh immediately on wake/focus
        if (isUserSignedIn() && (!state.googleAccessToken || (expiry - Date.now()) < 180000)) {
            const refreshed = await requestSilentTokenRefresh();
            if (!refreshed && (!state.googleAccessToken || Date.now() >= expiry)) {
                handleExpiredGoogleSession({ silent: true });
            }
        }
    };

    window.addEventListener('focus', checkExpiryOnWake);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            checkExpiryOnWake();
        }
    });

    window.addEventListener('online', async () => {
        setSyncStatus('syncing', 'Internet restored...');
        const valid = await ensureGoogleTokenValid();
        if (!valid) {
            setSyncStatus('offline', 'Sync paused (Click Sync to reconnect)');
            return;
        }
        setSyncStatus('live', 'Online — Syncing...');
        await uploadPendingNotesToDrive().catch(() => {});
        await downloadAllNotesFromDrive(true).catch(() => {});
    });

    window.addEventListener('offline', () => {
        setSyncStatus('offline', 'Offline (Saved locally)');
    });
}

function initGoogleAuth() {
    setupSessionExpiryListeners();
    checkTokenRelayAvailable().catch(() => false);

    // 1. Check token expiry & restore active token / user state without popups
    const expiry = parseInt(localStorage.getItem('cybernote_google_token_expiry') || '0', 10);
    const savedToken = localStorage.getItem('cybernote_google_token');
    const savedUser = localStorage.getItem('cybernote_user');
    const savedEmail = localStorage.getItem('cybernote_user_email');
    const isLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';

    if (!isLoggedOut && savedUser) {
        state.googleUser = safeJsonParse(savedUser, null);
    }
    if (!isLoggedOut && savedToken && Date.now() < (expiry - 60000)) {
        state.googleAccessToken = savedToken;
        scheduleSessionExpiryWatch();
    } else {
        state.googleAccessToken = null;
    }

    // 3. Update UI (Header, Settings, Drive Modal)
    updateGoogleUserUI();

    // 4. Initialize Google Identity Services (GIS) Client
    function tryInitGIS() {
        if (window.google?.accounts?.oauth2) {
            const clientId = getEffectiveGoogleClientId();
            try {
                state.tokenClient = google.accounts.oauth2.initTokenClient({
                    client_id: clientId,
                    scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
                    callback: handleGoogleTokenResponse,
                    error_callback: handleGoogleAuthError
                });

                // If user is logged in and token is currently active, run cloud sync
                if (!isLoggedOut && state.googleAccessToken) {
                    if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                        uploadPendingNotesToDrive().catch(() => {});
                    }
                    downloadAllNotesFromDrive(true).catch(() => {});
                } else if (!isLoggedOut && (state.googleUser || savedEmail)) {
                    // Token expired while browser was closed: attempt silent background refresh immediately!
                    setSyncStatus('syncing', 'Connecting Drive...');
                    requestSilentTokenRefresh().then(refreshed => {
                        if (refreshed && state.googleAccessToken) {
                            if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                                uploadPendingNotesToDrive().catch(() => {});
                            }
                            downloadAllNotesFromDrive(true).catch(() => {});
                        } else {
                            setSyncStatus('offline', 'Session expired (Click Sync to reconnect)');
                        }
                    }).catch(() => {
                        setSyncStatus('offline', 'Session expired (Click Sync to reconnect)');
                    });
                }
            } catch (err) {
                console.warn('GIS Token client init:', err);
            }
        } else {
            setTimeout(tryInitGIS, 600);
        }
    }
    tryInitGIS();
    startSmartAutoSyncPoller();
}


const EYE_OPEN_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
const EYE_OFF_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';

function applyUsernameVisibility() {
    const isHidden = localStorage.getItem('cybernote_hide_username') === '1';
    if (userProfileBadge) {
        userProfileBadge.classList.toggle('username-hidden', isHidden);
    }
    const toggleBtn = document.getElementById('btn-toggle-username');
    if (toggleBtn) {
        toggleBtn.innerHTML = isHidden ? EYE_OFF_SVG : EYE_OPEN_SVG;
        toggleBtn.title = isHidden ? 'Show name' : 'Hide name';
        toggleBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
    }
}

function toggleUsernameVisibility(e) {
    if (e) e.stopPropagation();
    const currentlyHidden = localStorage.getItem('cybernote_hide_username') === '1';
    safeLocalStorageSet('cybernote_hide_username', currentlyHidden ? '0' : '1');
    applyUsernameVisibility();
}

function updateGoogleUserUI() {
    const btnHeaderLogin = document.getElementById('btn-header-login');
    const btnHeaderSignout = document.getElementById('btn-header-signout');
    const btnSignout = document.getElementById('btn-drive-signout');
    const isExplicitlyLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';
    const hasValidSession = Boolean(state.googleUser && !isExplicitlyLoggedOut && isGoogleSessionValid());

    if (hasValidSession) {
        // User is actively connected with a valid Google OAuth token
        if (btnHeaderLogin) btnHeaderLogin.style.display = 'none';
        if (btnHeaderSignout) btnHeaderSignout.style.display = 'inline-flex';
        if (userProfileBadge) {
            userProfileBadge.style.display = 'inline-flex';
            if (userAvatar) userAvatar.src = state.googleUser.picture || '';
            if (userName) userName.textContent = state.googleUser.name || state.googleUser.email || 'User';
            applyUsernameVisibility();
        }
        if (btnSignout) btnSignout.style.display = 'inline-block';
        updateDriveModalStatus(true);
    } else {
        // Logged Out OR OAuth Session Expired -> clearly show Sign In / Reconnect state
        const isExpiredSession = Boolean(state.googleUser && !isExplicitlyLoggedOut && !isGoogleSessionValid());
        if (btnHeaderLogin) {
            btnHeaderLogin.style.display = 'inline-flex';
            const span = btnHeaderLogin.querySelector('span');
            if (span) span.textContent = isExpiredSession ? 'Reconnect' : 'Sign In';
            btnHeaderLogin.title = isExpiredSession ? 'Session expired — Click to sign in again' : 'Sign in with Google Drive';
        }
        if (btnHeaderSignout) btnHeaderSignout.style.display = 'none';
        if (userProfileBadge) userProfileBadge.style.display = 'none';
        if (userName) userName.textContent = 'Guest';
        if (userAvatar) userAvatar.src = '';
        if (btnSignout) btnSignout.style.display = 'none';
        updateDriveModalStatus(false);
    }

    if (typeof updateSettingsUI === 'function') updateSettingsUI();
    if (typeof checkMandatoryLogin === 'function') checkMandatoryLogin();
}

function updateDriveModalStatus(isSignedIn) {
    const nameEl = document.getElementById('drive-status-name');
    const detailEl = document.getElementById('drive-status-detail');
    const isExplicitlyLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';

    if (state.googleUser && !isExplicitlyLoggedOut && isGoogleSessionValid()) {
        if (nameEl) {
            nameEl.innerHTML = `<span style="color:var(--success);">● Connected:</span> ${escapeHtml(state.googleUser.name || '')} (${escapeHtml(state.googleUser.email || '')})`;
        }
        if (detailEl) {
            detailEl.textContent = 'Automatic Google Drive backup active. Changes are synced seamlessly.';
        }
    } else if (state.googleUser && !isExplicitlyLoggedOut) {
        if (nameEl) {
            nameEl.innerHTML = `<span style="color:var(--warning);">● Session Expired (Logged Out):</span> ${escapeHtml(state.googleUser.email || state.googleUser.name || '')}`;
        }
        if (detailEl) {
            detailEl.textContent = 'Your Google Drive access token expired. Click Sign In / Reconnect to resume syncing.';
        }
    } else {
        if (nameEl) nameEl.textContent = 'Not Signed In';
        if (detailEl) detailEl.textContent = 'Sign in with Google to enable automatic cloud backup & restore.';
    }
}

function requestGoogleLogin(forceSelectAccount = false) {
    if (window.google?.accounts?.oauth2) {
        const clientId = getEffectiveGoogleClientId();
        const scopeStr = 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email';

        // Prefer Authorization Code Flow (gives persistent refresh_token) when api/token.php is available
        if (tokenRelaySupported === true && typeof google.accounts.oauth2.initCodeClient === 'function') {
            try {
                const codeClient = google.accounts.oauth2.initCodeClient({
                    client_id: clientId,
                    scope: scopeStr,
                    ux_mode: 'popup',
                    callback: async (codeResp) => {
                        if (!codeResp || codeResp.error || !codeResp.code) {
                            // Fall back to token client if user or server couldn't use code flow
                            if (codeResp?.error && codeResp.error !== 'popup_closed') {
                                requestGoogleTokenPopup(forceSelectAccount);
                            } else {
                                handleGoogleAuthError(codeResp);
                            }
                            return;
                        }
                        const ok = await exchangeAuthCodeForTokens(codeResp.code);
                        if (!ok) {
                            requestGoogleTokenPopup(forceSelectAccount);
                        }
                    },
                    error_callback: handleGoogleAuthError
                });
                codeClient.requestCode();
                return;
            } catch (err) {
                console.warn('GIS Code client fallback to Token client:', err);
            }
        }

        requestGoogleTokenPopup(forceSelectAccount);
    } else {
        showToast('Google authentication service is loading... please click again in a moment.', 'info');
        initGoogleAuth();
    }
}

function requestGoogleTokenPopup(forceSelectAccount = false) {
    if (!window.google?.accounts?.oauth2) return;
    const clientId = getEffectiveGoogleClientId();
    try {
        state.tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: clientId,
            scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
            callback: handleGoogleTokenResponse,
            error_callback: handleGoogleAuthError
        });
    } catch (err) {
        console.warn('GIS Token client re-init:', err);
    }

    if (state.tokenClient) {
        const tokenConfig = {};
        const savedEmail = state.googleUser?.email ||
                           safeJsonParse(localStorage.getItem('cybernote_user'), {})?.email ||
                           localStorage.getItem('cybernote_user_email');
        if (savedEmail && !forceSelectAccount) {
            tokenConfig.hint = savedEmail;
            tokenConfig.prompt = '';
        } else {
            tokenConfig.prompt = 'select_account';
        }
        state.tokenClient.requestAccessToken(tokenConfig);
    }
}

async function handleGoogleTokenResponse(tokenResponse, { isSilentRefresh = false } = {}) {
    const wasSilent = Boolean(isSilentRefresh || isSilentRefreshing);
    isSilentRefreshing = false;

    if (!tokenResponse) {
        if (tokenRequestResolvers.length > 0) {
            const resolvers = tokenRequestResolvers;
            tokenRequestResolvers = [];
            resolvers.forEach(r => r(false));
        }
        return;
    }

    if (tokenResponse.error) {
        console.error('Google Auth Error:', tokenResponse);
        if (tokenRequestResolvers.length > 0) {
            const resolvers = tokenRequestResolvers;
            tokenRequestResolvers = [];
            resolvers.forEach(r => r(false));
        }
        if (!wasSilent && tokenResponse.error !== 'user_closed_popup' && tokenResponse.error !== 'popup_closed') {
            showToast(`Sign-In error: ${tokenResponse.error}`, true);
        }
        return;
    }

    const hasToken = Boolean(tokenResponse.access_token);
    if (tokenRequestResolvers.length > 0) {
        const resolvers = tokenRequestResolvers;
        tokenRequestResolvers = [];
        resolvers.forEach(r => r(hasToken));
    }

    if (!hasToken) return;

    const prevEmail = state.googleUser?.email || localStorage.getItem('cybernote_user_email') || '';

    state.googleAccessToken = tokenResponse.access_token;
    state.driveFolderVerified = false;
    safeLocalStorageSet('cybernote_google_token', tokenResponse.access_token);
    const expiresIn = tokenResponse.expires_in || 3600;
    safeLocalStorageSet('cybernote_google_token_expiry', (Date.now() + (expiresIn * 1000)).toString());
    localStorage.removeItem('cybernote_logged_out');

    // Fetch profile first when switching/logging in to verify account identity isolation
    const profile = await fetchGoogleUserProfile();
    const newEmail = profile?.email || state.googleUser?.email || '';
    if (prevEmail && newEmail && prevEmail.toLowerCase() !== newEmail.toLowerCase()) {
        console.warn('[CyberNote] Account switched from', prevEmail, 'to', newEmail, '- isolating local notes.');
        clearAllLocalNotesData();
        state.googleAccessToken = tokenResponse.access_token;
        state.googleUser = profile;
        safeLocalStorageSet('cybernote_google_token', tokenResponse.access_token);
        safeLocalStorageSet('cybernote_google_token_expiry', (Date.now() + (expiresIn * 1000)).toString());
        safeLocalStorageSet('cybernote_user', JSON.stringify(profile));
        safeLocalStorageSet('cybernote_user_email', newEmail);
    }

    // Restore any offline notes preserved when session expired
    restorePreservedOfflineNotes();

    scheduleSessionExpiryWatch();

    const isExistingUser = Boolean(prevEmail && (!newEmail || prevEmail.toLowerCase() === newEmail.toLowerCase()));

    if (wasSilent || isExistingUser) {
        updateGoogleUserUI();
        if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
            uploadPendingNotesToDrive().catch(() => {});
        }
        return;
    }

    // First initial sign-in (or newly switched account)
    await autoRestoreFromDriveOnSignIn();
}

async function fetchGoogleUserProfile() {
    try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
            headers: { Authorization: `Bearer ${state.googleAccessToken}` }
        });
        if (res.ok) {
            const data = await res.json();
            state.googleUser = {
                name: data.name,
                email: data.email,
                picture: data.picture,
                id: data.sub
            };
            safeLocalStorageSet('cybernote_user', JSON.stringify(state.googleUser));
            if (data.email) {
                safeLocalStorageSet('cybernote_user_email', data.email);
            }
            updateGoogleUserUI();
            if (typeof updateSettingsUI === 'function') updateSettingsUI();
            return state.googleUser;
        }
    } catch (err) {
        console.error('Failed to fetch user profile:', err);
    }
    return null;
}

function clearAllLocalNotesData(options = {}) {
    const { clearTrash = true } = options;
    // 1. Clear active debounce timers
    if (state.driveSaveTimer) {
        clearTimeout(state.driveSaveTimer);
        state.driveSaveTimer = null;
    }
    if (state.saveTimer) {
        clearTimeout(state.saveTimer);
        state.saveTimer = null;
    }
    if (typeof localBackupSaveTimer !== 'undefined' && localBackupSaveTimer) {
        clearTimeout(localBackupSaveTimer);
        localBackupSaveTimer = null;
    }
    if (typeof nodeSaveTimers !== 'undefined' && nodeSaveTimers) {
        for (const timer of nodeSaveTimers.values()) {
            clearTimeout(timer);
        }
        nodeSaveTimers.clear();
    }
    if (typeof nodePendingPatches !== 'undefined' && nodePendingPatches) {
        nodePendingPatches.clear();
    }
    if (typeof editorHistory !== 'undefined' && editorHistory) {
        if (editorHistory.debounceTimer) clearTimeout(editorHistory.debounceTimer);
        editorHistory.stack = [];
        editorHistory.index = -1;
        editorHistory.currentNoteId = null;
        if (typeof updateUndoRedoUI === 'function') updateUndoRedoUI();
    }

    // 2. Clear in-memory node state collections
    state.nodes.clear();
    state.activeNodeId = null;
    state.unlockedNotes.clear();
    state.expandedNodes.clear();
    if (state.deletedNodeIds) state.deletedNodeIds.clear();
    if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.clear();
    if (typeof driveFileIdCache !== 'undefined' && driveFileIdCache) {
        driveFileIdCache.clear();
    }
    driveManifestFileId = null;
    if (manifestUploadTimer) {
        clearTimeout(manifestUploadTimer);
        manifestUploadTimer = null;
    }
    state.driveFolderId = null;
    state.driveFolderVerified = false;
    state.isSyncing = false;
    if (typeof idbClearAll === 'function') idbClearAll({ includeMetadata: clearTrash });

    // 3. Clear all related localStorage entries
    localStorage.removeItem('cybernote_active');
    localStorage.removeItem('cybernote_local_raw_nodes');
    localStorage.removeItem('cybernote_local_db');
    localStorage.removeItem('cybernote_drive_folder_id');
    localStorage.removeItem('cybernote_pending_uploads');
    localStorage.removeItem('cybernote_last_drive_sync');
    localStorage.removeItem('cybernote_deleted_nodes');
    localStorage.removeItem('cybernote_expanded');
    localStorage.removeItem('treekeep_active');
    localStorage.removeItem('treekeep_local_db');
    localStorage.removeItem('treekeep_expanded');

    try {
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && (key.startsWith('cybernote_node_') || key.startsWith('treekeep_node_'))) {
                toRemove.push(key);
            }
        }
        for (const k of toRemove) {
            localStorage.removeItem(k);
        }
    } catch (e) {
        console.warn('Error clearing localStorage note keys:', e);
    }

    // 4. Reset Editor & UI elements
    if (noteTitleInput) noteTitleInput.value = '';
    if (noteEditor) noteEditor.innerHTML = '';
    if (noteTagsInput) noteTagsInput.value = '';
    renderTagChips('');

    selectNode(null);
    renderTree();

    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
}

async function signoutGoogle() {
    if (tokenRefreshTimer) {
        clearTimeout(tokenRefreshTimer);
        tokenRefreshTimer = null;
    }
    if (tokenPreExpirySyncTimer) {
        clearTimeout(tokenPreExpirySyncTimer);
        tokenPreExpirySyncTimer = null;
    }
    if (state.driveSaveTimer) {
        clearTimeout(state.driveSaveTimer);
        state.driveSaveTimer = null;
    }

    const token = state.googleAccessToken;
    if (token && isGoogleSessionValid()) {
        try {
            if (state.activeNodeId) {
                flushEditorToState();
                await uploadSingleNodeToDrive(state.activeNodeId, true).catch(() => {});
            }
            if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                await uploadPendingNotesToDrive().catch(() => {});
            }
        } catch (e) {}

        if (window.google?.accounts?.oauth2?.revoke) {
            try {
                google.accounts.oauth2.revoke(token, () => {
                    console.log('Google OAuth token revoked on signout');
                });
            } catch (e) {
                console.warn('Revoke token error:', e);
            }
        }
    }

    if (window.google?.accounts?.id?.disableAutoSelect) {
        try {
            window.google.accounts.id.disableAutoSelect();
        } catch (e) {}
    }

    if (tokenRefreshTimer) {
        clearTimeout(tokenRefreshTimer);
        tokenRefreshTimer = null;
    }
    if (tokenPreExpirySyncTimer) {
        clearTimeout(tokenPreExpirySyncTimer);
        tokenPreExpirySyncTimer = null;
    }
    if (manifestUploadTimer) {
        clearTimeout(manifestUploadTimer);
        manifestUploadTimer = null;
    }

    state.googleAccessToken = null;
    state.googleUser = null;
    state.driveFolderVerified = false;
    localStorage.removeItem('cybernote_google_token');
    localStorage.removeItem('cybernote_google_token_expiry');
    localStorage.removeItem('cybernote_google_refresh_token');
    localStorage.removeItem('cybernote_user');
    localStorage.removeItem('cybernote_user_email');
    localStorage.setItem('cybernote_logged_out', '1');

    const cleanAllLocal = confirm(
        'Sign Out: Do you want to clear Local Trash and all offline browser data as well?\n\n• OK (Yes): Clean everything (recommended for shared PCs)\n• Cancel (No): Sign out without deleting Local Trash'
    );

    // Completely wipe all active session notes so another account cannot see or sync them
    clearAllLocalNotesData({ clearTrash: cleanAllLocal });
    if (cleanAllLocal) {
        trashItemsCache = [];
        localStorage.removeItem(TRASH_STORAGE_KEY);
        if (typeof idbDeleteMetadata === 'function') idbDeleteMetadata(TRASH_STORAGE_KEY);
        localStorage.removeItem('cybernote_offline_sync_pending');
        updateTrashCountBadge(0);
        if (typeof isTrashViewActive === 'function' && isTrashViewActive()) {
            renderTrashView();
        }
    } else if (typeof idbPutMetadata === 'function') {
        idbPutMetadata(TRASH_STORAGE_KEY, getTrashItems());
    }

    updateGoogleUserUI();
    closeDriveModal();
    setSyncStatus('offline', 'Signed out from Google Drive');
    showToast(cleanAllLocal ? 'Signed out. All local notes & Trash cleared.' : 'Signed out. Local Trash kept on this browser.', 'info');
}

function confirmClearAllLocalData() {
    if (!confirm('Clear all locally cached notes, IndexedDB records, and session tokens from this browser? Cloud notes on Google Drive will NOT be deleted.')) {
        return;
    }
    localStorage.removeItem('cybernote_google_token');
    localStorage.removeItem('cybernote_google_token_expiry');
    localStorage.removeItem('cybernote_google_refresh_token');
    localStorage.removeItem('cybernote_offline_sync_pending');
    trashItemsCache = [];
    localStorage.removeItem('cybernote_trash_items');
    localStorage.removeItem('cybernote_gh_last_sha');
    localStorage.removeItem('cybernote_gh_manifest_sha');
    localStorage.removeItem('cybernote_gh_note_hashes');
    localStorage.removeItem('cybernote_gh_deleted_map');
    localStorage.removeItem('cybernote_gh_deleted_hash');
    clearAllLocalNotesData({ clearTrash: true });
    updateTrashCountBadge(0);
    if (typeof closeSettingsModal === 'function') closeSettingsModal();
    showToast('All local browser data cleared.', 'info');
}
window.confirmClearAllLocalData = confirmClearAllLocalData;

// --- Cloud Sync Animation Overlay Controller ---
function showSyncOverlay(title = 'Syncing with Google Drive...', desc = 'Connecting and synchronizing notes...') {
    const overlay = document.getElementById('sync-overlay');
    if (!overlay) return;
    const titleEl = document.getElementById('sync-overlay-title');
    const descEl = document.getElementById('sync-overlay-desc');
    const fillEl = document.getElementById('sync-progress-fill');
    const stepEl = document.getElementById('sync-overlay-step');

    if (titleEl) titleEl.textContent = title;
    if (descEl) descEl.textContent = desc;
    if (fillEl) fillEl.style.width = '20%';
    if (stepEl) stepEl.textContent = 'Step 1 of 3: Establishing connection...';

    overlay.style.display = 'flex';
}

function updateSyncProgress(percent, stepText, descText) {
    const fillEl = document.getElementById('sync-progress-fill');
    const stepEl = document.getElementById('sync-overlay-step');
    const descEl = document.getElementById('sync-overlay-desc');

    if (fillEl) fillEl.style.width = `${percent}%`;
    if (stepEl && stepText) stepEl.textContent = stepText;
    if (descEl && descText) descEl.textContent = descText;
}

function hideSyncOverlay() {
    const overlay = document.getElementById('sync-overlay');
    if (!overlay) return;
    updateSyncProgress(100, '✓ Complete!', 'All notes synchronized and ready.');
    setTimeout(() => {
        overlay.style.opacity = '0';
        overlay.style.transition = 'opacity 0.35s ease';
        setTimeout(() => {
            overlay.style.display = 'none';
            overlay.style.opacity = '1';
            overlay.style.transition = '';
        }, 350);
    }, 600);
}

// --- Clean Up Duplicate Notes (Prevents repeating notes) ---
function deduplicateNodes() {
    const seen = new Map();
    const toDelete = [];
    for (const [id, node] of state.nodes.entries()) {
        if (!node) continue;
        if (node.is_folder || node.icon === 'folder') continue;
        const normTitle = (node.title || '').trim().toLowerCase();
        const normContent = (node.content || '').trim();
        if (!normTitle || !normContent) continue;
        const key = `${node.parent_id || '__root__'}|${normTitle}|${normContent}`;
        if (seen.has(key)) {
            const existingId = seen.get(key);
            const existingNode = state.nodes.get(existingId);
            if ((node.updated_at || 0) > (existingNode.updated_at || 0)) {
                toDelete.push(existingId);
                seen.set(key, id);
            } else {
                toDelete.push(id);
            }
        } else {
            seen.set(key, id);
        }
    }
    for (const id of toDelete) {
        state.nodes.delete(id);
        try { localStorage.removeItem(`cybernote_node_${id}`); } catch (e) {}
    }
    if (toDelete.length > 0) {
        console.log(`[CyberNote] Deduplicated ${toDelete.length} duplicate node(s).`);
        saveLocalNodesBackup();
    }
}

const GH_DELETED_MAP_KEY = 'cybernote_gh_deleted_map';
const GH_DELETED_RETENTION_MS = 90 * 24 * 60 * 60 * 1000;

function getGitHubDeletedMap() {
    let map = {};
    try {
        const raw = localStorage.getItem(GH_DELETED_MAP_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) map = parsed;
        }
    } catch (e) {
        map = {};
    }
    const cutoff = Date.now() - GH_DELETED_RETENTION_MS;
    const entries = Object.entries(map)
        .filter(([id, ts]) => id && typeof ts === 'number' && ts >= cutoff)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 1000);
    return Object.fromEntries(entries);
}

function saveGitHubDeletedMap(map) {
    safeLocalStorageSet(GH_DELETED_MAP_KEY, JSON.stringify(map || {}));
}

function markNodeDeleted(nodeId, deletedAt = Date.now()) {
    if (!state.deletedNodeIds) state.deletedNodeIds = new Set();
    state.deletedNodeIds.add(nodeId);
    try {
        localStorage.removeItem(`cybernote_node_${nodeId}`);
        localStorage.setItem('cybernote_deleted_nodes', JSON.stringify(Array.from(state.deletedNodeIds).slice(-500)));
        const ghMap = getGitHubDeletedMap();
        ghMap[nodeId] = Math.max(ghMap[nodeId] || 0, deletedAt);
        saveGitHubDeletedMap(ghMap);
    } catch (e) {}
    if (typeof idbDeleteNote === 'function') idbDeleteNote(nodeId);
    if (typeof idbEnqueueSync === 'function') idbEnqueueSync(nodeId, 'delete');
}

function unmarkNodeDeleted(nodeId) {
    if (state.deletedNodeIds && state.deletedNodeIds.has(nodeId)) {
        state.deletedNodeIds.delete(nodeId);
        try {
            localStorage.setItem('cybernote_deleted_nodes', JSON.stringify(Array.from(state.deletedNodeIds).slice(-500)));
        } catch (e) {}
    }
    try {
        const ghMap = getGitHubDeletedMap();
        if (ghMap[nodeId]) {
            delete ghMap[nodeId];
            saveGitHubDeletedMap(ghMap);
        }
    } catch (e) {}
}

// --- True Two-Way Cloud Sync with Google Drive (Multi-Device Auto-Sync) ---
// ============================================================
// GOOGLE DRIVE — ON-DEMAND PER-FILE ARCHITECTURE
// Folder: 'CyberNote' on Google Drive
// Files:  'cn_{nodeId}.json' for each note
// ============================================================

// Memory cache of Drive file IDs: nodeId -> fileId (initialized above)

// Flush and persist current active note content synchronously to state, localStorage & IndexedDB
function flushAndPersistActiveNode() {
    if (!state.activeNodeId || state.isReadOnly) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    const titleVal = noteTitleInput ? noteTitleInput.value : node.title;
    let contentVal = noteEditor ? noteEditor.innerHTML : node.content;
    const tagsVal = noteTagsInput ? noteTagsInput.value : (node.tags || '');

    if (contentVal && hasEscapedHtmlTags(contentVal)) {
        contentVal = repairEscapedHtml(contentVal);
    }

    const hasChanged = (node.title !== titleVal || node.content !== contentVal || (node.tags || '') !== tagsVal);
    node.title = titleVal;
    node.content = contentVal;
    node.tags = tagsVal;
    node._contentLoaded = true;

    if (hasChanged) {
        node._userEditedThisSession = true;
        node.updated_at = Date.now();
        persistActiveNodeImmediately(state.activeNodeId, {
            title: titleVal,
            content: contentVal,
            tags: tagsVal
        });
    }

    if (nodePendingPatches.has(state.activeNodeId)) {
        Object.assign(nodePendingPatches.get(state.activeNodeId), {
            title: titleVal,
            content: contentVal,
            tags: tagsVal
        });
    }
}

// Flush current editor content into state.nodes immediately before any Drive op
function flushEditorToState() {
    flushAndPersistActiveNode();
}

// Drive API fetch wrapper (seamless silent token auto-renewal; zero disruptive popups)
async function driveApiFetch(url, options = {}) {
    // Ensure we have a valid token (silently renewing in background if needed)
    const hasValidToken = await ensureGoogleTokenValid();
    if (!hasValidToken || !state.googleAccessToken) {
        handleExpiredGoogleSession({ silent: true });
        const expErr = new Error('Google Drive session expired. Click Sync to reconnect.');
        expErr.isSessionExpired = true;
        throw expErr;
    }

    const reqInit = {
        ...options,
        cache: 'no-store',
        headers: {
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            Authorization: `Bearer ${state.googleAccessToken}`,
            ...(options.headers || {})
        }
    };

    let res;
    try {
        res = await fetch(url, reqInit);
    } catch (netErr) {
        // Retry once after brief delay on transient network error
        await new Promise(r => setTimeout(r, 600));
        res = await fetch(url, reqInit);
    }

    // Retry once on rate limit (429) or transient server error (5xx)
    if (res.status === 429 || res.status === 500 || res.status === 502 || res.status === 503 || res.status === 504) {
        await new Promise(r => setTimeout(r, 700));
        res = await fetch(url, reqInit);
    }

    // If 401 Unauthorized, token was revoked or expired on server: cleanly mark session expired
    if (res.status === 401) {
        console.warn('Google Drive API 401: Token invalid or expired.');
        handleExpiredGoogleSession({ silent: true });
        const expErr = new Error('Google Drive session expired. Click Sync to reconnect.');
        expErr.isSessionExpired = true;
        throw expErr;
    }

    return res;
}

// Concurrency lock to prevent race conditions during folder discovery/creation
let folderEnsuringPromise = null;
let driveBackupFileId = null;

// Ensure CyberNote/ folder exists on Google Drive, return its folder ID (STRICT SINGLE-FOLDER GUARANTEE)
async function ensureDriveCyberNoteFolder(forceVerify = false) {
    if (!forceVerify && state.driveFolderVerified && state.driveFolderId) {
        return state.driveFolderId;
    }
    if (folderEnsuringPromise) {
        return folderEnsuringPromise;
    }
    folderEnsuringPromise = _ensureDriveCyberNoteFolderInternal().finally(() => {
        folderEnsuringPromise = null;
    });
    return folderEnsuringPromise;
}

async function _ensureDriveCyberNoteFolderInternal() {
    let cachedFolderId = localStorage.getItem('cybernote_drive_folder_id') || state.driveFolderId;

    // 1. Search for existing CyberNote folder(s) on Google Drive (sorted by newest modifiedTime)
    const q = "name = 'CyberNote' and mimeType = 'application/vnd.google-apps.folder' and trashed = false";
    const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)&pageSize=30`);

    if (!searchRes.ok) {
        // If search failed (e.g. temporary network error or rate limit), NEVER CREATE A NEW FOLDER!
        if (cachedFolderId) {
            state.driveFolderId = cachedFolderId;
            state.driveFolderVerified = true;
            return cachedFolderId;
        }
        throw new Error(`Google Drive folder search error (${searchRes.status})`);
    }

    const sd = await searchRes.json();
    const candidates = sd.files || [];

    // CASE A: Candidate folder(s) already exist on Drive!
    if (candidates.length > 0) {
        let bestFolderId = null;
        let bestFolderIndex = -1;
        let maxFilesCount = -1;
        const candidateDetails = [];

        if (candidates.length === 1) {
            bestFolderId = candidates[0].id;
            bestFolderIndex = 0;
        } else {
            // Inspect candidate folders: choose the one with the most notes as primary
            for (let i = 0; i < candidates.length; i++) {
                const candidate = candidates[i];
                try {
                    const testQ = `'${candidate.id}' in parents and trashed = false`;
                    const testRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(testQ)}&pageSize=100&fields=files(id,name)`);
                    if (testRes.ok) {
                        const data = await testRes.json();
                        const files = data.files || [];
                        candidateDetails.push({ folder: candidate, files });
                        const noteFiles = files.filter(f => f.name.startsWith('cn_') || f.name === 'CyberNote_Backup.json');
                        if (noteFiles.length > maxFilesCount) {
                            maxFilesCount = noteFiles.length;
                            bestFolderId = candidate.id;
                            bestFolderIndex = i;
                        }
                    } else {
                        candidateDetails.push({ folder: candidate, files: [] });
                    }
                } catch (e) {
                    candidateDetails.push({ folder: candidate, files: [] });
                }
            }
        }

        if (!bestFolderId) {
            bestFolderId = candidates[0].id;
            bestFolderIndex = 0;
        }

        // AUTO-DEDUPLICATION & CONSOLIDATION:
        // If more than 1 'CyberNote' folder exists on Google Drive, merge files and DELETE duplicates!
        if (candidates.length > 1) {
            console.log(`[CyberNote] Found ${candidates.length} folders named "CyberNote". Consolidating into primary folder: ${bestFolderId}`);
            for (let i = 0; i < candidates.length; i++) {
                if (i === bestFolderIndex || candidates[i].id === bestFolderId) continue;
                const dupFolder = candidates[i];
                const dupFiles = candidateDetails[i]?.files || [];

                // Move any files in duplicate folder into the primary folder
                for (const file of dupFiles) {
                    try {
                        await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${file.id}?addParents=${encodeURIComponent(bestFolderId)}&removeParents=${encodeURIComponent(dupFolder.id)}`, {
                            method: 'PATCH'
                        });
                    } catch (moveErr) {
                        console.warn(`[CyberNote] Move file ${file.name} warning:`, moveErr);
                    }
                }

                // Delete the duplicate empty folder from Google Drive
                try {
                    await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${dupFolder.id}`, { method: 'DELETE' });
                } catch (delErr) {
                    try {
                        await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${dupFolder.id}`, {
                            method: 'PATCH',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ trashed: true })
                        });
                    } catch (tErr) {}
                }
            }
        }

        localStorage.setItem('cybernote_drive_folder_id', bestFolderId);
        state.driveFolderId = bestFolderId;
        state.driveFolderVerified = true;
        return bestFolderId;
    }

    // CASE B: Zero CyberNote folders exist on Google Drive!
    // Check if cachedFolderId is still accessible
    if (cachedFolderId) {
        try {
            const chkQ = `'${cachedFolderId}' in parents and trashed = false`;
            const chk = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(chkQ)}&pageSize=1&fields=files(id)`);
            if (chk.ok) {
                state.driveFolderId = cachedFolderId;
                state.driveFolderVerified = true;
                return cachedFolderId;
            }
        } catch (e) {}
    }

    // Create new CyberNote folder ONLY when exactly zero candidate folders exist
    console.log('[CyberNote] Zero CyberNote folders found. Creating exactly ONE CyberNote folder...');
    const createRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: 'CyberNote',
            mimeType: 'application/vnd.google-apps.folder'
        })
    });
    if (!createRes.ok) {
        throw new Error(`Failed to create CyberNote folder (${createRes.status})`);
    }
    const folder = await createRes.json();
    const folderId = folder.id;
    localStorage.setItem('cybernote_drive_folder_id', folderId);
    state.driveFolderId = folderId;
    state.driveFolderVerified = true;
    return folderId;
}

// --- HTML Tag Unescape & Auto-Repair Engine ---
function hasEscapedHtmlTags(str) {
    if (!str || typeof str !== 'string') return false;
    return /&(?:amp;)*(?:lt|#60|#x3c);\s*\/?(?:div|span|p|b|i|u|s|h[1-6]|table|thead|tbody|tr|td|th|ul|ol|li|code|pre|blockquote|hr|br|img|mark|kbd|input|button|a|svg|path|rect|circle|details|summary|section|header|footer)\b/i.test(str);
}

function repairEscapedHtml(content) {
    if (!content || typeof content !== 'string') return content;
    if (!hasEscapedHtmlTags(content)) return content;

    const codePlaceholders = [];
    let cur = content.replace(/<(pre|code)\b[^>]*>[\s\S]*?<\/\1>/gi, (match) => {
        const idx = codePlaceholders.length;
        codePlaceholders.push(match);
        return `__CYBERNOTE_CODE_BLOCK_${idx}__`;
    });

    if (!hasEscapedHtmlTags(cur)) return content;

    for (let iter = 0; iter < 10; iter++) {
        const prev = cur;
        cur = cur
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#039;/g, "'")
            .replace(/&#39;/g, "'")
            .replace(/&#60;/g, '<')
            .replace(/&#62;/g, '>');

        if (cur === prev) break;
        if (!hasEscapedHtmlTags(cur)) break;
    }

    cur = cur.replace(/__CYBERNOTE_CODE_BLOCK_(\d+)__/g, (_, i) => codePlaceholders[Number(i)] || '');
    return cur;
}

// Clean and import loose CyberNote_Backup.json at Google Drive root into the primary folder
async function cleanAndImportRootBackup(folderId) {
    if (!state.googleAccessToken || !folderId) return;
    try {
        const q = "(name = 'CyberNote_Backup.json' or name = 'cybernote-backup.json') and trashed = false";
        const res = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,parents,modifiedTime)&pageSize=10`);
        if (!res.ok) return;
        const data = await res.json();
        const files = data.files || [];

        for (const file of files) {
            const isInsidePrimaryFolder = file.parents && file.parents.includes(folderId);
            if (!isInsidePrimaryFolder) {
                // 1. Read notes from loose root backup and merge missing notes
                try {
                    const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${file.id}?alt=media`);
                    if (dlRes.ok) {
                        const raw = await dlRes.text();
                        let parsed = null;
                        try { parsed = JSON.parse(raw); } catch (e) {}
                        if (parsed) {
                            const importedList = Array.isArray(parsed) ? parsed : (parsed.nodes || []);
                            if (importedList.length > 0) {
                                let importedCount = 0;
                                for (const n of importedList) {
                                    if (!n || !n.id) continue;
                                    if (n.content && hasEscapedHtmlTags(n.content)) {
                                        n.content = repairEscapedHtml(n.content);
                                    }
                                    n._contentLoaded = true;
                                    const existing = state.nodes.get(n.id);
                                    if (!existing || (n.updated_at || 0) >= (existing.updated_at || 0)) {
                                        state.nodes.set(n.id, n);
                                        importedCount++;
                                    }
                                }
                                if (importedCount > 0) {
                                    deduplicateNodes();
                                    saveLocalNodesBackup();
                                    renderTree();
                                }
                            }
                        }
                    }
                } catch (readErr) {
                    console.warn('[CyberNote] Loose backup import warning:', readErr);
                }

                // 2. Move loose root backup into CyberNote folder or delete root file
                try {
                    const moveRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${file.id}?addParents=${encodeURIComponent(folderId)}&removeParents=root`, {
                        method: 'PATCH'
                    });
                    if (!moveRes.ok) {
                        await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${file.id}`, { method: 'DELETE' }).catch(() => {});
                    }
                } catch (moveErr) {
                    await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${file.id}`, { method: 'DELETE' }).catch(() => {});
                }
            }
        }
    } catch (e) {
        console.warn('cleanAndImportRootBackup warning:', e);
    }
}

// Maintain a single consolidated CyberNote_Backup.json inside the CyberNote folder
async function saveConsolidatedBackupToDriveFolder(folderId) {
    if (!state.googleAccessToken || !folderId) return null;
    try {
        const deletedIds = state.deletedNodeIds || new Set();
        const allNodes = Array.from(state.nodes.values()).filter(n => !deletedIds.has(n.id) && n._contentLoaded !== false);
        if (allNodes.length === 0) return null;
        let payload = JSON.stringify({
            app: 'CyberNote',
            version: 2,
            exported_at: Date.now(),
            count: allNodes.length,
            nodes: allNodes
        });

        const e2eePass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass');
        if (state.e2eeEnabled && e2eePass && window.crypto?.subtle) {
            payload = await encryptData(payload, e2eePass);
        }

        const fileName = 'CyberNote_Backup.json';
        if (!driveBackupFileId) {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=10`);
            if (searchRes.ok) {
                const sData = await searchRes.json();
                if (sData.files && sData.files.length > 0) {
                    driveBackupFileId = sData.files[0].id;
                    for (let i = 1; i < sData.files.length; i++) {
                        deleteNodeFromDrive(sData.files[i].id);
                    }
                }
            }
        }

        if (driveBackupFileId) {
            const patchRes = await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${driveBackupFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: payload
            });
            if (patchRes.ok) return driveBackupFileId;
            if (patchRes.status === 404 || patchRes.status === 403) driveBackupFileId = null;
        }

        // Create single CyberNote_Backup.json inside folder
        const metaRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: fileName,
                parents: [folderId],
                mimeType: 'application/json'
            })
        });
        if (metaRes.ok) {
            const meta = await metaRes.json();
            driveBackupFileId = meta.id;
            await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${driveBackupFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: payload
            });
        }
        return driveBackupFileId;
    } catch (e) {
        console.warn('saveConsolidatedBackupToDriveFolder warning:', e);
        return null;
    }
}

// Warm up in-memory cache of note file IDs in 1 single API call (prevents 403/429 rate limits)
async function warmDriveFileCache(folderId) {
    if (!state.googleAccessToken || !folderId) return [];
    try {
        return await listDriveCyberNoteFiles(folderId);
    } catch (e) {
        console.warn('warmDriveFileCache notice:', e);
        return [];
    }
}

// Search for legacy single-file backup on Google Drive
async function findLegacyDriveBackupFile(folderId) {
    if (!state.googleAccessToken) return null;
    try {
        // 1. Search inside folder first
        if (folderId) {
            const qFolder = `'${folderId}' in parents and (name = 'CyberNote_Backup.json' or name = 'cybernote-backup.json') and trashed = false`;
            const resF = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(qFolder)}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)`);
            if (resF.ok) {
                const data = await resF.json();
                if (data.files && data.files.length > 0) return data.files[0];
            }
        }
        // 2. Search root Drive
        const qRoot = "(name = 'CyberNote_Backup.json' or name = 'cybernote-backup.json') and trashed = false";
        const resR = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(qRoot)}&orderBy=modifiedTime desc&fields=files(id,name,modifiedTime)`);
        if (resR.ok) {
            const data = await resR.json();
            if (data.files && data.files.length > 0) return data.files[0];
        }
    } catch (e) {
        console.warn('findLegacyDriveBackupFile error:', e);
    }
    return null;
}

// Check and restore notes from legacy single-file CyberNote_Backup.json if present
async function checkAndRestoreLegacyDriveBackup(folderId) {
    const backupFile = await findLegacyDriveBackupFile(folderId);
    if (!backupFile) return null;

    try {
        const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${backupFile.id}?alt=media`);
        if (!dlRes.ok) return null;

        const rawData = await dlRes.text();
        let parsed = null;
        try {
            parsed = JSON.parse(rawData);
        } catch (e) {
            return null;
        }

        if (parsed && parsed.e2ee) {
            const pass = state.e2eePassword || prompt('Enter password to decrypt your Google Drive backup:');
            if (pass) {
                try {
                    const decrypted = await decryptData(parsed, pass);
                    parsed = JSON.parse(decrypted);
                } catch (decErr) {
                    showToast('Failed to decrypt backup: incorrect password', true);
                    return null;
                }
            } else {
                return null;
            }
        }

        let importedNodes = [];
        if (Array.isArray(parsed)) {
            importedNodes = parsed;
        } else if (parsed && Array.isArray(parsed.nodes)) {
            importedNodes = parsed.nodes;
        }

        if (importedNodes.length === 0) return null;

        const localOnlyHasWelcome = state.nodes.size === 1 && state.nodes.has('welcome-root');
        if (localOnlyHasWelcome) {
            state.nodes.delete('welcome-root');
        }

        for (const n of importedNodes) {
            if (!n || !n.id) continue;
            if (n.content && hasEscapedHtmlTags(n.content)) {
                n.content = repairEscapedHtml(n.content);
            }
            n._contentLoaded = true;
            const existing = state.nodes.get(n.id);
            if (!existing || (n.updated_at || 0) >= (existing.updated_at || 0)) {
                state.nodes.set(n.id, n);
            }
        }

        deduplicateNodes();
        saveLocalNodesBackup();
        renderTree();

        if (state.nodes.size > 0) {
            selectNode(state.nodes.keys().next().value);
        }

        // Migrate to folder and manifest format
        scheduleManifestUploadToDrive();
        saveAllNotesToDrive(true).catch(() => {});

        showToast(`✓ Restored ${importedNodes.length} notes from Google Drive backup!`, 'success');
        return importedNodes;
    } catch (err) {
        console.error('checkAndRestoreLegacyDriveBackup error:', err);
        return null;
    }
}

// List all cn_*.json files in the CyberNote folder (properly URL-encoded query)
async function listDriveCyberNoteFiles(folderId) {
    let activeFolderId = folderId;
    let pageToken = null;
    const allFiles = [];

    do {
        const q = `'${activeFolderId}' in parents and trashed = false`;
        const pageParam = pageToken ? `&pageToken=${encodeURIComponent(pageToken)}` : '';
        let res = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000${pageParam}`);
        if (!res.ok) {
            // Only re-ensure folder if 404 (not found); do NOT delete folderId on 403 rate limit
            if (res.status === 404 && !pageToken) {
                localStorage.removeItem('cybernote_drive_folder_id');
                state.driveFolderId = null;
                state.driveFolderVerified = false;
                activeFolderId = await ensureDriveCyberNoteFolder(true);
                const retryQ = `'${activeFolderId}' in parents and trashed = false`;
                res = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(retryQ)}&fields=nextPageToken,files(id,name,modifiedTime)&pageSize=1000`);
            }
            if (!res.ok) {
                throw new Error(`Failed to list Drive files (${res.status})`);
            }
        }
        const data = await res.json();
        if (Array.isArray(data.files)) {
            allFiles.push(...data.files);
        }
        pageToken = data.nextPageToken || null;
    } while (pageToken);

    const manifestFile = allFiles.find(f => f.name === 'cn_manifest.json');
    if (manifestFile) {
        driveManifestFileId = manifestFile.id;
    }
    const backupFile = allFiles.find(f => f.name === 'CyberNote_Backup.json');
    if (backupFile) {
        driveBackupFileId = backupFile.id;
    }
    const files = allFiles.filter(f => f.name.startsWith('cn_') && f.name.endsWith('.json') && f.name !== 'cn_manifest.json');
    for (const f of files) {
        const nId = f.name.replace(/^cn_/, '').replace(/\.json$/, '');
        driveFileIdCache.set(nId, f.id);
    }
    return files;
}

// ==========================================================================
// CONCURRENT EDIT DIFF ENGINE & NOTIFICATION DOT (Replace / No / New Line)
// ==========================================================================
const pendingDiffConflicts = new Map(); // nodeId -> { localNode, cloudNode, fileInfo, source }
let activeDiffConflictId = null;

function setDownloadNewEditIndicator(hasNewEdits, count = 0) {
    const btn = document.getElementById('btn-drive-download');
    const dot = document.getElementById('drive-download-dot');
    if (dot) dot.style.display = hasNewEdits ? 'inline-block' : 'none';
    if (btn) {
        btn.classList.toggle('has-new-edits', hasNewEdits);
        btn.title = hasNewEdits
            ? `New edit available (${count}) on Google Drive — Click Download to review`
            : 'Download from Google Drive - Pull latest notes from cloud';
    }
}

function htmlToReadableLines(html) {
    if (!html) return [];
    let normalized = String(html)
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|li|h[1-6]|tr|blockquote|pre)>/gi, '\n')
        .replace(/<hr\s*\/?>/gi, '\n---\n');
    const tmp = document.createElement('div');
    tmp.innerHTML = normalized;
    const text = (tmp.textContent || tmp.innerText || '').replace(/\r\n/g, '\n');
    const lines = text.split('\n');
    while (lines.length > 0 && lines[lines.length - 1] === '') {
        lines.pop();
    }
    return lines;
}

function computeLineDiff(localLines, cloudLines) {
    const a = localLines || [];
    const b = cloudLines || [];
    const m = a.length;
    const n = b.length;

    // Fast fallback for very large notes
    if (m * n > 160000) {
        const ops = [];
        const maxLen = Math.max(m, n);
        for (let i = 0; i < maxLen; i++) {
            if (i < m && i < n && a[i] === b[i]) {
                ops.push({ type: 'context', text: a[i] });
            } else {
                if (i < m) ops.push({ type: 'removed', text: a[i] });
                if (i < n) ops.push({ type: 'added', text: b[i] });
            }
        }
        return ops;
    }

    const dp = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
    for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
            dp[i][j] = a[i] === b[j]
                ? 1 + dp[i + 1][j + 1]
                : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
    }

    const ops = [];
    let i = 0, j = 0;
    while (i < m && j < n) {
        if (a[i] === b[j]) {
            ops.push({ type: 'context', text: a[i] });
            i++;
            j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
            ops.push({ type: 'removed', text: a[i] });
            i++;
        } else {
            ops.push({ type: 'added', text: b[j] });
            j++;
        }
    }
    while (i < m) ops.push({ type: 'removed', text: a[i++] });
    while (j < n) ops.push({ type: 'added', text: b[j++] });
    return ops;
}

function buildNewLineMergedHtml(diffOps, existingLocalHtml = '') {
    const hasRichElements = /<(img|table|pre|svg|span|strong|em|u|s|code|blockquote|ul|ol|div\s+class=)/i.test(existingLocalHtml || '');
    if (hasRichElements && existingLocalHtml) {
        const addedParagraphs = diffOps
            .filter(op => op.type === 'added' && (op.text || '').trim() !== '')
            .map(op => `<p>${escapeHtml(op.text)}</p>`)
            .join('');
        return addedParagraphs ? `${existingLocalHtml}${addedParagraphs}` : existingLocalHtml;
    }

    const paragraphs = [];
    for (const op of diffOps) {
        // Keep context & local lines, and insert incoming cloud lines right below on new lines
        const lineText = op.text || '';
        paragraphs.push(lineText ? `<p>${escapeHtml(lineText)}</p>` : '<p><br></p>');
    }
    return paragraphs.length > 0 ? paragraphs.join('') : '<p><br></p>';
}

function closeNoteDiffConflictModal() {
    const modal = document.getElementById('note-diff-conflict-modal');
    if (modal) modal.style.display = 'none';
    activeDiffConflictId = null;
}

function openNextDiffConflictModal() {
    if (pendingDiffConflicts.size === 0) {
        setDownloadNewEditIndicator(false, 0);
        closeNoteDiffConflictModal();
        return;
    }

    const [nodeId, conflict] = pendingDiffConflicts.entries().next().value;
    activeDiffConflictId = nodeId;

    const modal = document.getElementById('note-diff-conflict-modal');
    const titleEl = document.getElementById('diff-modal-title');
    const subEl = document.getElementById('diff-modal-subtitle');
    const queueBadge = document.getElementById('diff-modal-queue-badge');
    const linesContainer = document.getElementById('diff-lines-container');
    if (!modal || !linesContainer) return;

    const { localNode, cloudNode, fileInfo } = conflict;
    if (titleEl) titleEl.textContent = `Edit Conflict: ${localNode.title || 'Untitled Note'}`;
    if (subEl) {
        const localDt = new Date(localNode.updated_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const cloudDt = new Date(cloudNode.updated_at || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        subEl.textContent = `Local (${localDt}) vs Cloud (${cloudDt}) — Choose Replace, No, or New Line:`;
    }
    if (queueBadge) {
        queueBadge.style.display = pendingDiffConflicts.size > 1 ? 'inline-block' : 'none';
        queueBadge.textContent = `${pendingDiffConflicts.size} conflict(s) remaining`;
    }

    const localLines = htmlToReadableLines(localNode.content || '');
    const cloudLines = htmlToReadableLines(cloudNode.content || '');
    const diffOps = computeLineDiff(localLines, cloudLines);

    linesContainer.innerHTML = '';
    if ((localNode.title || '') !== (cloudNode.title || '')) {
        const tRem = document.createElement('div');
        tRem.className = 'diff-line-row diff-line-removed';
        tRem.innerHTML = `<span class="diff-line-prefix">-</span><span class="diff-line-text">Title: ${escapeHtml(localNode.title || '')}</span>`;
        const tAdd = document.createElement('div');
        tAdd.className = 'diff-line-row diff-line-added';
        tAdd.innerHTML = `<span class="diff-line-prefix">+</span><span class="diff-line-text">Title: ${escapeHtml(cloudNode.title || '')}</span>`;
        linesContainer.appendChild(tRem);
        linesContainer.appendChild(tAdd);
    }

    for (const op of diffOps) {
        const row = document.createElement('div');
        const cls = op.type === 'removed' ? 'diff-line-removed' : (op.type === 'added' ? 'diff-line-added' : 'diff-line-context');
        const prefix = op.type === 'removed' ? '-' : (op.type === 'added' ? '+' : ' ');
        row.className = `diff-line-row ${cls}`;
        row.innerHTML = `<span class="diff-line-prefix">${prefix}</span><span class="diff-line-text">${escapeHtml(op.text || ' ')}</span>`;
        linesContainer.appendChild(row);
    }

    const finalizeAndContinue = () => {
        pendingDiffConflicts.delete(nodeId);
        setDownloadNewEditIndicator(pendingDiffConflicts.size > 0, pendingDiffConflicts.size);
        closeNoteDiffConflictModal();
        saveLocalNodesBackup();
        renderTree();
        if (pendingDiffConflicts.size > 0) {
            setTimeout(openNextDiffConflictModal, 80);
        }
    };

    const btnReplace = document.getElementById('btn-diff-replace');
    const btnNo = document.getElementById('btn-diff-no');
    const btnNewLine = document.getElementById('btn-diff-new-line');

    if (btnReplace) {
        btnReplace.onclick = () => {
            Object.assign(localNode, cloudNode);
            localNode._contentLoaded = true;
            localNode._userEditedThisSession = false;
            localNode._offlineEdited = false;
            if (fileInfo?.modifiedTime) localNode._lastCloudModifiedTime = fileInfo.modifiedTime;
            localNode._lastSyncedSig = `${localNode.title || ''}|${localNode.tags || ''}|${localNode.content || ''}`;
            if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.delete(nodeId);
            idbPutNote(localNode);
            try { localStorage.setItem(`cybernote_node_${nodeId}`, JSON.stringify(localNode)); } catch (e) {}
            if (state.activeNodeId === nodeId) {
                noteTitleInput.value = localNode.title || '';
                setEditorContent(localNode.content || '');
                updateWordStats();
            }
            finalizeAndContinue();
            showToast('✓ Replaced with Cloud version.', 'success');
        };
    }

    if (btnNo) {
        btnNo.onclick = () => {
            if (fileInfo?.modifiedTime) localNode._lastCloudModifiedTime = fileInfo.modifiedTime;
            finalizeAndContinue();
            if (conflict.source === 'upload') {
                uploadSingleNodeToDrive(nodeId, true, { skipConflictCheck: true }).catch(() => {});
            }
            showToast('Kept local note version.', 'info');
        };
    }

    if (btnNewLine) {
        btnNewLine.onclick = () => {
            const mergedHtml = buildNewLineMergedHtml(diffOps, localNode.content || '');
            localNode.content = mergedHtml;
            localNode.updated_at = Date.now();
            localNode._contentLoaded = true;
            localNode._userEditedThisSession = false;
            localNode._offlineEdited = false;
            if (fileInfo?.modifiedTime) localNode._lastCloudModifiedTime = fileInfo.modifiedTime;
            idbPutNote(localNode);
            try { localStorage.setItem(`cybernote_node_${nodeId}`, JSON.stringify(localNode)); } catch (e) {}
            if (state.activeNodeId === nodeId) {
                setEditorContent(mergedHtml);
                updateWordStats();
            }
            finalizeAndContinue();
            uploadSingleNodeToDrive(nodeId, true, { skipConflictCheck: true }).catch(() => {});
            showToast('✓ Merged Cloud edit on a new line below!', 'success');
        };
    }

    modal.style.display = 'flex';
}
window.openNextDiffConflictModal = openNextDiffConflictModal;
window.closeNoteDiffConflictModal = closeNoteDiffConflictModal;

// Upload a single note to Drive using reliable 2-step REST (POST metadata + PATCH payload)
async function uploadNodeToDrive(folderId, node, options = {}) {
    if (!node || !node.id) return null;
    // Always flush active DOM editor content into node if currently editing this note
    if (state.activeNodeId === node.id && !state.isReadOnly) {
        if (noteTitleInput && noteTitleInput.value !== undefined) node.title = noteTitleInput.value;
        if (noteEditor && noteEditor.innerHTML !== undefined) node.content = noteEditor.innerHTML;
        if (noteTagsInput && noteTagsInput.value !== undefined) node.tags = noteTagsInput.value;
    }
    // Never overwrite a cloud note with empty content if its body hasn't been downloaded yet
    if (node._contentLoaded === false && !node.is_folder && node.icon !== 'folder') {
        return driveFileIdCache.get(node.id) || null;
    }
    if (node.content && hasEscapedHtmlTags(node.content)) {
        node.content = repairEscapedHtml(node.content);
    }
    const fileName = `cn_${node.id}.json`;
    let payload = JSON.stringify(node);
    const e2eePass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass');
    if (state.e2eeEnabled && e2eePass && window.crypto?.subtle) {
        payload = await encryptData(payload, e2eePass);
    }

    let activeFolderId = folderId || state.driveFolderId || await ensureDriveCyberNoteFolder();
    let fileId = driveFileIdCache.get(node.id);

    // If fileId not in cache, search on Drive
    if (!fileId) {
        const q = `name = '${fileName}' and trashed = false`;
        const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,parents)&pageSize=10`);
        if (searchRes.ok) {
            const data = await searchRes.json();
            if (data.files && data.files.length > 0) {
                fileId = data.files[0].id;
                driveFileIdCache.set(node.id, fileId);
                for (let i = 1; i < data.files.length; i++) {
                    deleteNodeFromDrive(data.files[i].id);
                }
            }
        }
    }

    if (fileId) {
        // Check if another device updated this file on Drive since our last sync
        if (!options.skipConflictCheck && node._lastCloudModifiedTime) {
            try {
                const metaCheck = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?fields=id,modifiedTime`);
                if (metaCheck && metaCheck.ok) {
                    const metaInfo = await metaCheck.json();
                    if (metaInfo?.modifiedTime && metaInfo.modifiedTime !== node._lastCloudModifiedTime) {
                        const remoteRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`);
                        if (remoteRes && remoteRes.ok) {
                            let cloudNode = await remoteRes.json().catch(() => null);
                            if (cloudNode && cloudNode.e2ee === true) {
                                const pass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass');
                                if (pass && window.crypto?.subtle) {
                                    cloudNode = JSON.parse(await decryptData(cloudNode, pass));
                                } else {
                                    cloudNode = null;
                                }
                            }
                            if (cloudNode && cloudNode.id && (cloudNode.content !== node.content || (cloudNode.title || '') !== (node.title || ''))) {
                                pendingDiffConflicts.set(node.id, {
                                    localNode: node,
                                    cloudNode,
                                    fileInfo: { id: fileId, modifiedTime: metaInfo.modifiedTime },
                                    source: 'upload'
                                });
                                setDownloadNewEditIndicator(true, pendingDiffConflicts.size);
                                showToast(`New edit available on Drive for "${node.title || 'Untitled'}"`, 'warning');
                                openNextDiffConflictModal();
                                const conflictErr = new Error('DIFF_CONFLICT');
                                conflictErr.isDiffConflict = true;
                                throw conflictErr;
                            }
                        }
                    }
                }
            } catch (checkErr) {
                if (checkErr && checkErr.isDiffConflict) throw checkErr;
            }
        }

        // Update existing file content via PATCH media
        const patchRes = await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media&fields=id,modifiedTime`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json; charset=utf-8' },
            body: payload
        });
        if (patchRes.ok) {
            const patchData = await patchRes.json().catch(() => null);
            if (patchData && patchData.modifiedTime) {
                node._lastCloudModifiedTime = patchData.modifiedTime;
            }
            node._lastSyncedSig = `${node.title || ''}|${node.tags || ''}|${node.content || ''}`;
            idbPutNote(node);
            try { localStorage.setItem(`cybernote_node_${node.id}`, JSON.stringify(node)); } catch (e) {}
            return fileId;
        }
        if (patchRes.status === 404 || patchRes.status === 403) {
            // File was deleted or created by another client/session; recreate cleanly below
            driveFileIdCache.delete(node.id);
            fileId = null;
        } else {
            throw new Error(`Upload failed (${patchRes.status})`);
        }
    }

    // Create new file metadata in CyberNote folder
    let metaRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: fileName,
            parents: [activeFolderId],
            mimeType: 'application/json'
        })
    });

    if (metaRes.status === 404 || metaRes.status === 403) {
        // Parent folder was deleted or inaccessible; re-ensure folder and retry once
        localStorage.removeItem('cybernote_drive_folder_id');
        state.driveFolderId = null;
        state.driveFolderVerified = false;
        activeFolderId = await ensureDriveCyberNoteFolder(true);
        metaRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: fileName,
                parents: [activeFolderId],
                mimeType: 'application/json'
            })
        });
    }

    if (!metaRes.ok) {
        throw new Error(`Create file failed (${metaRes.status})`);
    }
    const metaData = await metaRes.json();
    fileId = metaData.id;
    driveFileIdCache.set(node.id, fileId);

    // Upload content payload into the created file
    const uploadRes = await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media&fields=id,modifiedTime`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: payload
    });
    if (!uploadRes.ok) {
        throw new Error(`Content upload failed (${uploadRes.status})`);
    }
    const uploadData = await uploadRes.json().catch(() => null);
    if (uploadData && uploadData.modifiedTime) {
        node._lastCloudModifiedTime = uploadData.modifiedTime;
    }
    node._lastSyncedSig = `${node.title || ''}|${node.tags || ''}|${node.content || ''}`;
    idbPutNote(node);
    try { localStorage.setItem(`cybernote_node_${node.id}`, JSON.stringify(node)); } catch (e) {}
    return fileId;
}

// Delete (trash) a note file from Drive so cross-device deletion detection works reliably
async function deleteNodeFromDrive(fileId) {
    if (!fileId) return;
    await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trashed: true })
    }).catch(() => {});
}

// Debounced manifest upload so Drive always has the current notebook hierarchy
function scheduleManifestUploadToDrive() {
    if (!state.googleAccessToken) return;
    if (manifestUploadTimer) clearTimeout(manifestUploadTimer);
    manifestUploadTimer = setTimeout(() => {
        uploadTreeManifestToDrive().catch(e => console.warn('Manifest upload warning:', e));
    }, 800);
}

// Upload lightweight notebook hierarchy manifest (cn_manifest.json) to Drive
async function uploadTreeManifestToDrive() {
    if (!state.googleAccessToken) return null;
    try {
        const folderId = await ensureDriveCyberNoteFolder();
        const manifestNodes = [];
        const deletedIds = state.deletedNodeIds || new Set();

        for (const node of state.nodes.values()) {
            if (deletedIds.has(node.id)) continue;
            manifestNodes.push({
                id: node.id,
                parent_id: node.parent_id || null,
                title: node.title || '',
                icon: node.icon || (node.is_folder ? 'folder' : 'file-text'),
                color: node.color || '',
                is_folder: !!(node.is_folder || node.icon === 'folder'),
                is_readonly: !!node.is_readonly,
                password_hash: node.password_hash || null,
                password_hint: node.password_hint || null,
                is_pinned: !!node.is_pinned,
                created_at: node.created_at || Date.now(),
                updated_at: node.updated_at || Date.now(),
                position: typeof node.position === 'number' ? node.position : 0
            });
        }

        const manifestPayload = JSON.stringify({
            version: 1,
            updated_at: Date.now(),
            count: manifestNodes.length,
            nodes: manifestNodes
        });

        const fileName = 'cn_manifest.json';
        if (!driveManifestFileId) {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=10`);
            if (searchRes.ok) {
                const sData = await searchRes.json();
                if (sData.files && sData.files.length > 0) {
                    driveManifestFileId = sData.files[0].id;
                    for (let i = 1; i < sData.files.length; i++) {
                        deleteNodeFromDrive(sData.files[i].id);
                    }
                }
            }
        }

        if (driveManifestFileId) {
            const patchRes = await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${driveManifestFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: manifestPayload
            });
            if (patchRes.ok) return driveManifestFileId;
            if (patchRes.status === 404 || patchRes.status === 403) {
                driveManifestFileId = null;
            }
        }

        // Create new cn_manifest.json
        const metaRes = await driveApiFetch('https://www.googleapis.com/drive/v3/files', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: fileName,
                parents: [folderId],
                mimeType: 'application/json'
            })
        });
        if (metaRes.ok) {
            const meta = await metaRes.json();
            driveManifestFileId = meta.id;
            await driveApiFetch(`https://www.googleapis.com/upload/drive/v3/files/${driveManifestFileId}?uploadType=media`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: manifestPayload
            });
        }
        return driveManifestFileId;
    } catch (e) {
        console.warn('Failed to upload notebook manifest to Drive:', e);
        return null;
    }
}

// Download lightweight notebook hierarchy manifest (cn_manifest.json) from Drive
async function downloadTreeManifestFromDrive() {
    if (!state.googleAccessToken) return null;
    try {
        const folderId = await ensureDriveCyberNoteFolder();
        const fileName = 'cn_manifest.json';

        if (!driveManifestFileId) {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`);
            if (searchRes.ok) {
                const sData = await searchRes.json();
                if (sData.files && sData.files.length > 0) {
                    driveManifestFileId = sData.files[0].id;
                }
            }
        }

        if (!driveManifestFileId) return null;

        const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${driveManifestFileId}?alt=media`);
        if (!dlRes.ok) {
            if (dlRes.status === 404 || dlRes.status === 403) driveManifestFileId = null;
            return null;
        }

        const manifest = await dlRes.json();
        if (manifest && Array.isArray(manifest.nodes)) {
            return manifest;
        }
        return null;
    } catch (e) {
        console.warn('downloadTreeManifestFromDrive error:', e);
        return null;
    }
}

// Upload a single note to Google Drive (on-demand per-note save)
async function uploadSingleNodeToDrive(nodeId, silent = true, options = {}) {
    if (!nodeId) return;
    const valid = await ensureGoogleTokenValid({ interactive: !silent });
    if (!valid) return;
    const node = state.nodes.get(nodeId);
    if (!node) return;
    if (state.activeNodeId === nodeId) node._contentLoaded = true;
    // Never upload a stub note whose content hasn't been downloaded yet
    if (!node.is_folder && node.icon !== 'folder' && node._contentLoaded === false) return;

    try {
        const folderId = await ensureDriveCyberNoteFolder();
        await uploadNodeToDrive(folderId, node, options);
        node._lastSyncedSig = `${node.title || ''}|${node.tags || ''}|${node.content || ''}`;
        node._userEditedThisSession = false;
        node._offlineEdited = false;

        if (state.pendingUploadNodeIds) {
            state.pendingUploadNodeIds.delete(nodeId);
            try {
                localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
            } catch (e) {}
        }
        if (typeof idbDequeueSync === 'function') idbDequeueSync(nodeId);

        scheduleManifestUploadToDrive();

        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncStatus('live', `Drive Synced (${nowStr})`);
        if (!silent) showToast(`✓ Note "${node.title || 'Untitled'}" saved to Drive!`);
    } catch (err) {
        if (err && (err.isSessionExpired || err.isDiffConflict)) return;
        console.error(`Failed to save note ${nodeId} to Drive:`, err);
        if (state.pendingUploadNodeIds) {
            state.pendingUploadNodeIds.add(nodeId);
            try {
                localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
            } catch (e) {}
        }
        if (silent) {
            setSyncStatus('pending', 'Pending Drive Sync');
        } else {
            setSyncStatus('error', 'Drive Save Error');
            showToast(`Drive Save Error: ${err.message}`, true);
        }
    }
}

// Download a single note from Google Drive (on-demand per-note download)
async function downloadSingleNoteFromDrive(nodeId, { silent = false } = {}) {
    if (!nodeId) return;
    const valid = await ensureGoogleTokenValid();
    if (!valid) {
        if (!silent) requestGoogleLogin();
        return;
    }

    if (!silent) {
        setSyncStatus('syncing', 'Downloading note from Drive...');
        showSyncOverlay('Downloading Note...', 'Fetching note from Google Drive...');
    }

    try {
        const folderId = await ensureDriveCyberNoteFolder();
        const fileName = `cn_${nodeId}.json`;
        let fileId = driveFileIdCache.get(nodeId);

        const lookupFileId = async () => {
            const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`);
            if (searchRes.ok) {
                const data = await searchRes.json();
                if (data.files && data.files.length > 0) {
                    driveFileIdCache.set(nodeId, data.files[0].id);
                    return data.files[0].id;
                }
            }
            return null;
        };

        if (!fileId) {
            fileId = await lookupFileId();
        }

        if (!fileId) {
            const localNode = state.nodes.get(nodeId);
            if (localNode) {
                localNode._contentLoaded = true;
                if (state.activeNodeId === nodeId) {
                    setEditorContent(localNode.content || '');
                }
            }
            if (!silent) {
                hideSyncOverlay();
                showToast(`Note "${state.nodes.get(nodeId)?.title || 'Untitled'}" not yet uploaded to Drive.`);
            }
            return;
        }

        let dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`);
        if (dlRes.status === 404 || dlRes.status === 403) {
            driveFileIdCache.delete(nodeId);
            fileId = await lookupFileId();
            if (fileId) {
                dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`);
            }
        }
        if (!dlRes.ok) throw new Error(`Download failed (${dlRes.status})`);

        const cloudNode = await dlRes.json();
        if (!cloudNode || !cloudNode.id) throw new Error('Invalid note data received from Drive');

        if (cloudNode.content && hasEscapedHtmlTags(cloudNode.content)) {
            cloudNode.content = repairEscapedHtml(cloudNode.content);
        }

        const localNode = state.nodes.get(nodeId);
        if (localNode && localNode.content && hasEscapedHtmlTags(localNode.content)) {
            localNode.content = repairEscapedHtml(localNode.content);
        }
        const cloudTime = cloudNode.updated_at || cloudNode.created_at || 0;
        const localTime = localNode ? (localNode.updated_at || localNode.created_at || 0) : 0;

        cloudNode._contentLoaded = true;

        // If cloud is newer or local is missing or manual pull requested or local content wasn't loaded
        if (!localNode || cloudTime >= localTime || !silent || localNode._contentLoaded === false) {
            if (localNode) {
                Object.assign(localNode, cloudNode);
                localNode._contentLoaded = true;
            } else {
                cloudNode._contentLoaded = true;
                state.nodes.set(nodeId, cloudNode);
            }

            try {
                localStorage.setItem(`cybernote_node_${nodeId}`, JSON.stringify(state.nodes.get(nodeId)));
                const list = Array.from(state.nodes.values());
                localStorage.setItem('cybernote_local_raw_nodes', JSON.stringify(list));
            } catch (e) {}
            idbPutNote(state.nodes.get(nodeId));
            saveLocalNodesBackup();
            renderTree();

            // If user is currently looking at this note, update editor fields
            if (state.activeNodeId === nodeId) {
                const isUserTyping = (document.activeElement === noteEditor || document.activeElement === noteTitleInput);
                if (!isUserTyping || !silent || (localNode && localNode._contentLoaded === false)) {
                    noteTitleInput.value = cloudNode.title || '';
                    if (noteTagsInput) noteTagsInput.value = cloudNode.tags || '';
                    renderTagChips(cloudNode.tags || '');
                    applyReadOnlyState(!!cloudNode.is_readonly);
                    updatePinButtonUI(!!cloudNode.is_pinned);
                    setEditorContent(cloudNode.content || '');
                    updateWordStats();
                }
            }
        } else {
            if (localNode) localNode._contentLoaded = true;
        }

        const savedNode = state.nodes.get(nodeId);
        if (savedNode) {
            savedNode._lastSyncedSig = `${savedNode.title || ''}|${savedNode.tags || ''}|${savedNode.content || ''}`;
        }

        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncStatus('live', `Drive Synced (${nowStr})`);
        if (!silent) {
            hideSyncOverlay();
            showToast(`✓ Downloaded note "${cloudNode.title || 'Untitled'}" from Drive!`);
        }
    } catch (err) {
        if (err && err.isSessionExpired) {
            if (!silent) hideSyncOverlay();
            return;
        }
        console.error(`Download note ${nodeId} error:`, err);
        const localNode = state.nodes.get(nodeId);
        if (localNode) {
            localNode._contentLoaded = true;
            if (state.activeNodeId === nodeId) {
                setEditorContent(localNode.content || '');
            }
        }
        if (!silent) {
            setSyncStatus('error', 'Drive Download Error');
            hideSyncOverlay();
            showToast(`Drive Download Error: ${err.message}`, true);
        }
    }
}

// Upload all pending offline notes to Google Drive when internet comes back
async function uploadPendingNotesToDrive() {
    const valid = await ensureGoogleTokenValid();
    if (!valid) return;
    const pending = Array.from(state.pendingUploadNodeIds || []);
    if (pending.length === 0) return;

    try {
        const folderId = await ensureDriveCyberNoteFolder();
        let count = 0;
        for (const nodeId of pending) {
            const node = state.nodes.get(nodeId);
            if (node && (node.is_folder || node.icon === 'folder' || node._contentLoaded !== false)) {
                await uploadNodeToDrive(folderId, node);
                state.pendingUploadNodeIds.delete(nodeId);
                if (typeof idbDequeueSync === 'function') idbDequeueSync(nodeId);
                count++;
            }
        }
        localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
        if (count > 0) {
            scheduleManifestUploadToDrive();
            saveConsolidatedBackupToDriveFolder(folderId).catch(() => {});
            const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setSyncStatus('live', `Drive Synced (${nowStr})`);
            showToast(`✓ Online: Synced ${count} offline notes to Drive!`);
        }
    } catch (e) {
        if (e && e.isSessionExpired) return;
        console.warn('Failed to upload pending notes on reconnect:', e);
    }
}

// Save all notes to Drive (used by Drive Modal or when no note selected)
async function saveAllNotesToDrive(silent = false, { forceAll = false, manageOverlay = true } = {}) {
    if (state.isSyncing) return;
    const valid = await ensureGoogleTokenValid({ interactive: !silent });
    if (!valid) {
        return;
    }

    flushEditorToState();
    state.isSyncing = true;
    state.lastDriveSyncAttempt = Date.now();

    const logDiv = document.getElementById('drive-sync-log') || document.getElementById('settings-drive-log');
    if (!silent) {
        setSyncStatus('syncing', 'Saving to Google Drive...');
        if (manageOverlay) {
            showSyncOverlay('Saving notes to Drive...', 'Uploading notes to Google Drive folder...');
        }
    }

    try {
        if (!silent) updateSyncProgress(20, 'Step 1/3: Preparing...', 'Ensuring CyberNote folder on Google Drive...');
        const folderId = await ensureDriveCyberNoteFolder();
        await cleanAndImportRootBackup(folderId);

        if (!silent) updateSyncProgress(40, 'Step 2/3: Checking Drive...', 'Listing files in Drive folder...');
        const driveFiles = await listDriveCyberNoteFiles(folderId);

        const existingFileMap = new Map();
        for (const f of driveFiles) existingFileMap.set(f.name, f);

        const deletedIds = state.deletedNodeIds || new Set();
        const pendingSet = state.pendingUploadNodeIds || new Set();
        const lastSyncCutoff = (state.lastDriveSyncTime || 0) - 5000;

        const allNodes = Array.from(state.nodes.values()).filter(node => {
            if (!node || !node.id || deletedIds.has(node.id)) return false;
            // Never upload a lazy stub whose content hasn't been fetched from Drive yet
            if (!node.is_folder && node.icon !== 'folder' && node._contentLoaded === false) return false;
            if (forceAll || driveFiles.length === 0 || !state.lastDriveSyncTime) return true;
            const fileName = `cn_${node.id}.json`;
            if (!existingFileMap.has(fileName)) return true;
            if (pendingSet.has(node.id)) return true;
            if ((node.updated_at || 0) >= lastSyncCutoff) return true;
            return false;
        });

        const total = allNodes.length;
        if (!silent) updateSyncProgress(50, 'Step 3/3: Uploading...', total > 0 ? `Uploading ${total} notes to Google Drive...` : 'Updating Drive manifest...');

        let uploaded = 0;
        for (const node of allNodes) {
            await uploadNodeToDrive(folderId, node);
            if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.delete(node.id);
            if (typeof idbDequeueSync === 'function') idbDequeueSync(node.id);
            uploaded++;
            if (!silent && total > 0) updateSyncProgress(50 + Math.floor((uploaded / total) * 45), 'Uploading...', `${uploaded}/${total} notes saved...`);
        }

        try {
            localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds || [])));
        } catch (e) {}

        // Delete Drive files only for explicitly deleted notes (prevent accidental deletion during partial/lazy sync)
        for (const [fileName, fileInfo] of existingFileMap.entries()) {
            const nodeId = fileName.replace(/^cn_/, '').replace(/\.json$/, '');
            if (deletedIds.has(nodeId)) {
                await deleteNodeFromDrive(fileInfo.id);
                driveFileIdCache.delete(nodeId);
            }
        }

        // Upload manifest to keep hierarchy synced
        await uploadTreeManifestToDrive();
        // Also maintain consolidated single backup file inside CyberNote folder
        await saveConsolidatedBackupToDriveFolder(folderId);

        state.lastDriveSyncTime = Date.now();
        localStorage.setItem('cybernote_last_drive_sync', state.lastDriveSyncTime.toString());
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncStatus('live', `Saved to Drive (${nowStr})`);
        if (!silent) {
            const totalCount = state.nodes.size;
            if (logDiv) logDiv.innerHTML = `<span style="color:var(--success); font-weight:600;">✓ ${totalCount} notes synced to Google Drive at ${nowStr}!</span>`;
            if (manageOverlay) hideSyncOverlay();
            showToast(`✓ ${totalCount} notes saved to Drive!`);
        }
    } catch (err) {
        if (err && err.isSessionExpired) {
            if (!silent && manageOverlay) hideSyncOverlay();
            return;
        }
        console.error('Save to Drive error:', err);
        setSyncStatus('error', 'Drive Save Error');
        if (!silent) {
            if (logDiv) logDiv.innerHTML = `<span style="color:var(--danger);">Save failed: ${err.message}</span>`;
            if (manageOverlay) hideSyncOverlay();
            showToast(`Drive Save Error: ${err.message}`, true);
        }
    } finally {
        state.isSyncing = false;
    }
}

let isPrefetchingNotes = false;

// Background prefetch engine: downloads note bodies in the background and saves to IndexedDB
// Ensures 100% full content availability when the device goes offline or into airplane mode
async function prefetchAllNoteContentsInBackground() {
    if (isPrefetchingNotes || !isUserSignedIn()) return;
    const valid = await ensureGoogleTokenValid();
    if (!valid) return;
    isPrefetchingNotes = true;
    try {
        const unloadedNodes = Array.from(state.nodes.values()).filter(n =>
            !n.is_folder && n.icon !== 'folder' && n._contentLoaded === false
        );
        if (unloadedNodes.length === 0) return;

        // Fetch in batches of 3 to avoid overwhelming mobile network connections
        const batchSize = 3;
        for (let i = 0; i < unloadedNodes.length; i += batchSize) {
            const batch = unloadedNodes.slice(i, i + batchSize);
            await Promise.allSettled(batch.map(node => downloadSingleNoteFromDrive(node.id, { silent: true })));
            await new Promise(r => setTimeout(r, 180));
        }
        saveLocalNodesBackup();
    } catch (e) {
        console.warn('Background note prefetch notice:', e);
    } finally {
        isPrefetchingNotes = false;
    }
}

// Download all notes from Drive (100% Real, Complete Content Download)
async function downloadAllNotesFromDrive(silent = false, { manageOverlay = true, forceDownload = false } = {}) {
    if (state.isSyncing) return;
    const valid = await ensureGoogleTokenValid({ interactive: !silent });
    if (!valid) {
        return;
    }

    flushEditorToState();
    state.isSyncing = true;
    state.lastDriveSyncAttempt = Date.now();

    const logDiv = document.getElementById('drive-sync-log') || document.getElementById('settings-drive-log');
    if (!silent) {
        setSyncStatus('syncing', 'Connecting to Drive...');
        if (manageOverlay) {
            showSyncOverlay('Syncing with Google Drive...', 'Connecting to your Google Drive notebook...');
        }
    }

    try {
        if (!silent) updateSyncProgress(15, 'Step 1/3: Connecting...', 'Finding CyberNote folder on Google Drive...');
        const folderId = await ensureDriveCyberNoteFolder();
        await cleanAndImportRootBackup(folderId);
        await warmDriveFileCache(folderId);
        await restoreThemePreferencesFromDrive(folderId).catch(console.warn);

        // Fetch manifest and drive files in parallel
        if (!silent) updateSyncProgress(30, 'Step 2/3: Scanning notes on Drive...', 'Checking all note files on Google Drive...');
        const [manifest, driveFiles] = await Promise.all([
            downloadTreeManifestFromDrive().catch(() => null),
            listDriveCyberNoteFiles(folderId).catch(() => [])
        ]);

        const deletedIds = state.deletedNodeIds || new Set();

        // 1. Map of files found in Drive folder
        const driveFileMap = new Map();
        for (const file of driveFiles) {
            if (file && file.name && file.name.startsWith('cn_') && file.name.endsWith('.json')) {
                const nodeId = file.name.replace(/^cn_/, '').replace(/\.json$/, '');
                if (!deletedIds.has(nodeId)) {
                    driveFileMap.set(nodeId, file);
                    driveFileIdCache.set(nodeId, file.id);
                }
            }
        }

        // 2. Gather manifest hierarchy metadata
        const manifestMap = new Map();
        if (manifest && Array.isArray(manifest.nodes)) {
            for (const mNode of manifest.nodes) {
                if (mNode && mNode.id && !deletedIds.has(mNode.id)) {
                    manifestMap.set(mNode.id, mNode);
                }
            }
        }

        // 3. Union of all cloud note IDs (manifest + individual files on Drive)
        const allCloudNodeIds = new Set([...manifestMap.keys(), ...driveFileMap.keys()]);

        // If no notes exist on Drive, check legacy backup
        if (allCloudNodeIds.size === 0) {
            if (!silent) updateSyncProgress(45, 'Checking backups...', 'Checking for legacy CyberNote backup on Google Drive...');
            const legacyRestored = await checkAndRestoreLegacyDriveBackup(folderId);
            if (legacyRestored && legacyRestored.length > 0) {
                const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                setSyncStatus('live', `Drive Synced (${nowStr})`);
                if (!silent) {
                    if (manageOverlay) hideSyncOverlay();
                    showToast(`✓ Restored ${legacyRestored.length} notes from Google Drive!`, 'success');
                }
                return;
            }

            setSyncStatus('live', 'Drive connected (0 notes)');
            if (!silent) {
                if (logDiv) logDiv.innerHTML = `<span style="color:var(--text-muted);">No notes found in Google Drive CyberNote folder yet.</span>`;
                if (manageOverlay) hideSyncOverlay();
                showToast('Google Drive connected! Notebook ready.');
            }
            if (state.nodes.size === 0) {
                seedDefaultLocalNotes();
                renderTree();
                selectNode('welcome-root');
            }
            return;
        }

        // 4. Download ALL note contents directly so zero notes are empty!
        const totalNotes = allCloudNodeIds.size;
        let downloadedCount = 0;
        let newCount = 0;
        let updatedCount = 0;

        if (!silent) {
            updateSyncProgress(40, 'Step 3/3: Downloading notes...', `Downloading ${totalNotes} notes with full content...`);
        }

        const downloadSingleTask = async (nodeId) => {
            const fileInfo = driveFileMap.get(nodeId);
            const mNode = manifestMap.get(nodeId);

            // Folder nodes do not hold text content files
            if ((mNode?.is_folder || mNode?.icon === 'folder') && !fileInfo) {
                const existing = state.nodes.get(nodeId);
                if (!existing) {
                    state.nodes.set(nodeId, { ...mNode, content: '', _contentLoaded: true });
                    newCount++;
                } else {
                    Object.assign(existing, mNode);
                    existing._contentLoaded = true;
                    updatedCount++;
                }
                downloadedCount++;
                return;
            }

            let fileId = fileInfo ? fileInfo.id : driveFileIdCache.get(nodeId);
            if (!fileId) {
                const fileName = `cn_${nodeId}.json`;
                const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
                const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)`).catch(() => null);
                if (searchRes && searchRes.ok) {
                    const data = await searchRes.json();
                    if (data.files && data.files.length > 0) {
                        fileId = data.files[0].id;
                        driveFileIdCache.set(nodeId, fileId);
                    }
                }
            }

            if (!fileId) {
                if (mNode) {
                    const existing = state.nodes.get(nodeId);
                    if (!existing) {
                        state.nodes.set(nodeId, { ...mNode, content: '', _contentLoaded: true });
                        newCount++;
                    }
                }
                downloadedCount++;
                return;
            }

            // Smart Delta Sync: Check if note is already cached locally and matches cloud modifiedTime
            const localNode = state.nodes.get(nodeId);
            const isLocalPending = state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(nodeId);
            
            // Only skip downloading if:
            // 1. NOT a forced or manual download (!forceDownload && silent)
            // 2. Note body is already loaded as a string
            // 3. No local changes are pending upload
            // 4. Exact cloud modifiedTime matches the cached _lastCloudModifiedTime
            const canSkipDelta = !forceDownload && silent && !isLocalPending && localNode &&
                !localNode._userEditedThisSession &&
                !localNode._offlineEdited &&
                localNode._contentLoaded !== false &&
                typeof localNode.content === 'string' &&
                localNode._lastCloudModifiedTime &&
                fileInfo?.modifiedTime &&
                localNode._lastCloudModifiedTime === fileInfo.modifiedTime;

            if (canSkipDelta) {
                if (mNode) {
                    Object.assign(localNode, {
                        title: mNode.title || localNode.title,
                        icon: mNode.icon || localNode.icon,
                        color: mNode.color || localNode.color,
                        parent_id: mNode.parent_id !== undefined ? mNode.parent_id : localNode.parent_id
                    });
                }
                downloadedCount++;
                return;
            }

            try {
                const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`);
                if (dlRes && dlRes.ok) {
                    let cloudNode = await dlRes.json();
                    if (cloudNode && cloudNode.e2ee === true) {
                        const e2eePass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass');
                        if (e2eePass && window.crypto?.subtle) {
                            try {
                                const decryptedStr = await decryptData(cloudNode, e2eePass);
                                cloudNode = JSON.parse(decryptedStr);
                            } catch (decErr) {
                                console.warn(`Failed to decrypt E2EE node ${nodeId}:`, decErr);
                                cloudNode = null;
                            }
                        } else {
                            cloudNode = null;
                        }
                    }
                    if (cloudNode && cloudNode.id) {
                        if (cloudNode.content && hasEscapedHtmlTags(cloudNode.content)) {
                            cloudNode.content = repairEscapedHtml(cloudNode.content);
                        }
                        cloudNode._contentLoaded = true;
                        if (fileInfo?.modifiedTime) {
                            cloudNode._lastCloudModifiedTime = fileInfo.modifiedTime;
                        }

                        const localNode = state.nodes.get(cloudNode.id);
                        if (!localNode) {
                            state.nodes.set(cloudNode.id, cloudNode);
                            newCount++;
                        } else {
                            const cloudTime = cloudNode.updated_at || cloudNode.created_at || 0;
                            const localTime = localNode.updated_at || localNode.created_at || 0;
                            const isLocalPending = state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(cloudNode.id);
                            const localSig = `${localNode.title || ''}|${localNode.tags || ''}|${localNode.content || ''}`;
                            const hasLocalUnsyncedEdit = Boolean(
                                isLocalPending ||
                                localNode._userEditedThisSession ||
                                localNode._offlineEdited ||
                                (localNode._lastSyncedSig && localSig !== localNode._lastSyncedSig)
                            );
                            const remoteChanged = Boolean(
                                cloudNode.content !== localNode.content ||
                                (cloudNode.title || '') !== (localNode.title || '')
                            );
                            const isNewCloudRev = Boolean(
                                !localNode._lastCloudModifiedTime ||
                                (fileInfo?.modifiedTime && fileInfo.modifiedTime !== localNode._lastCloudModifiedTime)
                            );

                            if (hasLocalUnsyncedEdit && remoteChanged && isNewCloudRev) {
                                // Concurrent edit on both devices -> queue line-by-line diff conflict
                                pendingDiffConflicts.set(cloudNode.id, {
                                    localNode,
                                    cloudNode,
                                    fileInfo,
                                    source: 'download'
                                });
                                setDownloadNewEditIndicator(true, pendingDiffConflicts.size);
                                localNode._contentLoaded = true;
                                downloadedCount++;
                                return;
                            } else if (forceDownload || !isLocalPending || cloudTime > localTime) {
                                Object.assign(localNode, cloudNode);
                                if (isLocalPending && (forceDownload || cloudTime > localTime)) {
                                    state.pendingUploadNodeIds.delete(cloudNode.id);
                                }
                                updatedCount++;
                                if (silent && remoteChanged && isNewCloudRev) {
                                    showToast(`New edit synced from Drive: "${cloudNode.title || 'Untitled'}"`, 'info');
                                }
                            }
                            localNode._contentLoaded = true;
                        }

                        const targetNode = state.nodes.get(cloudNode.id) || cloudNode;
                        targetNode._lastSyncedSig = `${targetNode.title || ''}|${targetNode.tags || ''}|${targetNode.content || ''}`;
                        if (fileInfo?.modifiedTime) {
                            targetNode._lastCloudModifiedTime = fileInfo.modifiedTime;
                        }
                        idbPutNote(targetNode);
                        try {
                            localStorage.setItem(`cybernote_node_${cloudNode.id}`, JSON.stringify(targetNode));
                        } catch (e2) {}
                    }
                }
            } catch (err) {
                if (err && err.isSessionExpired) throw err;
                console.warn(`Failed to download node ${nodeId}:`, err);
            }

            downloadedCount++;
            if (!silent && totalNotes > 0) {
                const percent = 40 + Math.floor((downloadedCount / totalNotes) * 55);
                updateSyncProgress(percent, 'Downloading notes...', `Downloaded ${downloadedCount}/${totalNotes} notes...`);
            }
        };

        // Download in parallel batches of 6 requests
        const nodeIdsList = Array.from(allCloudNodeIds);
        const BATCH_SIZE = 6;
        for (let i = 0; i < nodeIdsList.length; i += BATCH_SIZE) {
            const batch = nodeIdsList.slice(i, i + BATCH_SIZE);
            await Promise.allSettled(batch.map(downloadSingleTask));
        }

        // Clean up notes that were deleted on another device (absent from cloud and not pending local upload)
        for (const [localId, localNode] of state.nodes.entries()) {
            if (localId === 'welcome-root') continue;
            const isPending = state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(localId);
            if (!allCloudNodeIds.has(localId) && !isPending) {
                state.nodes.delete(localId);
                if (typeof idbDeleteNote === 'function') idbDeleteNote(localId);
                try { localStorage.removeItem(`cybernote_node_${localId}`); } catch (e) {}
            }
        }

        // If default welcome root was there and cloud has real notes, remove default welcome
        if (state.nodes.has('welcome-root') && state.nodes.size > 1) {
            state.nodes.delete('welcome-root');
            try { localStorage.removeItem('cybernote_node_welcome-root'); } catch (e) {}
        }

        deduplicateNodes();
        saveLocalNodesBackup();
        renderTree();

        // Refresh currently active note editor directly with freshly synced cloud content!
        const targetActiveId = state.activeNodeId || localStorage.getItem('cybernote_active');
        if (targetActiveId && state.nodes.has(targetActiveId)) {
            const activeNode = state.nodes.get(targetActiveId);
            state.activeNodeId = targetActiveId;
            if (activeNode) {
                noteTitleInput.value = activeNode.title || '';
                if (noteTagsInput) noteTagsInput.value = activeNode.tags || '';
                renderTagChips(activeNode.tags || '');
                applyReadOnlyState(!!activeNode.is_readonly);
                updatePinButtonUI(!!activeNode.is_pinned);
                setEditorContent(activeNode.content || '');
                updateWordStats();
            }
        } else if (state.nodes.size > 0) {
            const firstId = state.nodes.keys().next().value;
            selectNode(firstId);
        }

        state.lastDriveSyncTime = Date.now();
        localStorage.setItem('cybernote_last_drive_sync', state.lastDriveSyncTime.toString());
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncStatus('live', `Drive Synced (${nowStr})`);

        const summary = `✓ ${totalNotes} notes downloaded from Drive!`;
        if (pendingDiffConflicts.size > 0) {
            setDownloadNewEditIndicator(true, pendingDiffConflicts.size);
            if (!silent) {
                if (manageOverlay) hideSyncOverlay();
                openNextDiffConflictModal();
            } else {
                showToast(`New edit available on Drive (${pendingDiffConflicts.size}) — Click Download to review diff.`, 'warning');
            }
        } else if (!silent) {
            setDownloadNewEditIndicator(false, 0);
            if (logDiv) logDiv.innerHTML = `<span style="color:var(--success); font-weight:600;">${summary}</span>`;
            if (manageOverlay) hideSyncOverlay();
            showToast(summary);
        }
    } catch (err) {
        if (err && err.isSessionExpired) {
            if (!silent && manageOverlay) hideSyncOverlay();
            return;
        }
        console.error('Download from Drive error:', err);
        setSyncStatus('error', 'Drive Download Error');
        if (!silent) {
            if (logDiv) logDiv.innerHTML = `<span style="color:var(--danger);">Download failed: ${err.message}</span>`;
            if (manageOverlay) hideSyncOverlay();
            showToast(`Drive Download Error: ${err.message}`, true);
        }
    } finally {
        state.isSyncing = false;
    }
}

// Backwards compatibility wrappers
async function backupToGoogleDrive(silent = false) {
    if (state.activeNodeId) return uploadSingleNodeToDrive(state.activeNodeId, silent);
    return saveAllNotesToDrive(silent);
}

async function syncWithGoogleDrive({ silent = false, forcePull = false, forcePush = false } = {}) {
    if (forcePull && forcePush) {
        await downloadAllNotesFromDrive(silent);
        await saveAllNotesToDrive(true);
        return;
    }
    if (forcePull) {
        if (state.activeNodeId) return downloadSingleNoteFromDrive(state.activeNodeId, { silent });
        return downloadAllNotesFromDrive(silent);
    }
    if (forcePush) {
        if (state.activeNodeId) return uploadSingleNodeToDrive(state.activeNodeId, silent);
        return saveAllNotesToDrive(silent);
    }
    // Background sync: save active note
    if (state.activeNodeId) return uploadSingleNodeToDrive(state.activeNodeId, true);
}

function openSyncConflictModal(localCount, cloudCount) {
    const modal = document.getElementById('drive-sync-conflict-modal');
    if (!modal) return;
    const localCountEl = document.getElementById('sync-conflict-local-count');
    const cloudCountEl = document.getElementById('sync-conflict-cloud-count');
    const emailEl = document.getElementById('sync-conflict-email');

    if (localCountEl) localCountEl.textContent = localCount.toString();
    if (cloudCountEl) cloudCountEl.textContent = cloudCount.toString();
    if (emailEl) emailEl.textContent = state.googleUser?.email || 'Google Drive';

    modal.style.display = 'flex';
}

function closeSyncConflictModal() {
    const modal = document.getElementById('drive-sync-conflict-modal');
    if (modal) modal.style.display = 'none';
}

async function autoRestoreFromDriveOnSignIn() {
    const hasPendingUploads = Boolean(state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0);
    const localNotes = Array.from(state.nodes.values()).filter(n => n.id !== 'welcome-root');
    const hasMeaningfulLocalNotes = localNotes.length > 0;

    setSyncStatus('syncing', 'Connecting to Google Drive...');
    showSyncOverlay('Syncing with Google Drive...', 'Connecting to your Google Drive notebook...');

    try {
        const folderId = await ensureDriveCyberNoteFolder();
        await cleanAndImportRootBackup(folderId);
        await restoreThemePreferencesFromDrive(folderId).catch(console.warn);

        // Check what exists on Drive
        const manifest = await downloadTreeManifestFromDrive().catch(() => null);
        const driveFiles = await listDriveCyberNoteFiles(folderId).catch(() => []);
        let cloudCount = (manifest && Array.isArray(manifest.nodes) && manifest.nodes.length > 0)
            ? manifest.nodes.length
            : driveFiles.length;

        if (cloudCount === 0) {
            const legacyBackup = await findLegacyDriveBackupFile(folderId);
            if (legacyBackup) cloudCount = 1;
        }

        if (cloudCount === 0) {
            // Fresh / Empty Drive notebook
            if (hasMeaningfulLocalNotes) {
                // Upload local offline notes to Drive
                updateSyncProgress(40, 'Uploading to Drive...', `Uploading your ${localNotes.length} local notes to Google Drive...`);
                await saveAllNotesToDrive(false, { forceAll: true, manageOverlay: false });
                hideSyncOverlay();
                showToast(`✓ Google Drive connected! Uploaded ${localNotes.length} notes to Drive.`, 'success');
            } else {
                hideSyncOverlay();
                showToast('Google Drive connected! Notebook ready.', 'success');
                setSyncStatus('live', 'Drive Connected');
            }
            return;
        }

        // Cloud HAS notes!
        // Case A: Device has NO local notes or only welcome note:
        // ACTUALLY download all notes with full contents directly!
        if (!hasMeaningfulLocalNotes || !hasPendingUploads) {
            if (state.nodes.has('welcome-root')) {
                state.nodes.delete('welcome-root');
            }
            updateSyncProgress(30, 'Downloading notes...', 'Downloading all notes from Google Drive...');
            await downloadAllNotesFromDrive(false, { manageOverlay: false });
            hideSyncOverlay();
            return;
        }

        // Case B: User typed notes offline, then came online and signed in:
        // Automatically merge: download cloud notes (local newer edits preserved) and upload offline notes!
        updateSyncProgress(30, 'Merging notes...', 'Downloading cloud notes and syncing offline edits...');
        await downloadAllNotesFromDrive(false, { manageOverlay: false });
        if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
            updateSyncProgress(85, 'Uploading offline edits...', 'Syncing offline notes to Google Drive...');
            await uploadPendingNotesToDrive();
        }
        hideSyncOverlay();
        showToast('✓ Successfully synced notes with Google Drive!', 'success');
    } catch (err) {
        if (err && err.isSessionExpired) {
            hideSyncOverlay();
            return;
        }
        console.error('Error during auto-restore check:', err);
        hideSyncOverlay();
        downloadAllNotesFromDrive(false);
    }
}

// Two-way sync: merges cloud updates and uploads local notes
async function triggerTwoWaySync(silent = false) {
    const valid = await ensureGoogleTokenValid({ interactive: !silent });
    if (!valid) {
        if (!silent) {
            showToast('Sign in with Google to sync notes with Google Drive', 'info');
        }
        return;
    }
    if (state.isSyncing) return;

    const syncBtns = [
        document.getElementById('btn-sidebar-sync'),
        document.getElementById('btn-settings-sync-now')
    ].filter(Boolean);

    syncBtns.forEach(b => {
        b.classList.add('syncing');
        const svg = b.querySelector('svg');
        if (svg) svg.classList.add('spinning');
    });

    try {
        flushEditorToState();
        setSyncStatus('syncing', 'Syncing with Drive...');
        if (!silent) showSyncOverlay('Syncing with Google Drive...', 'Synchronizing notes two-way...');
        await downloadAllNotesFromDrive(silent, { manageOverlay: false });
        await saveAllNotesToDrive(silent, { forceAll: false, manageOverlay: false });
        if (!silent) hideSyncOverlay();
        const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setSyncStatus('live', `Synced (${nowStr})`);
        if (!silent) showToast('✓ Notes synced with Google Drive!', 'success');
    } catch (err) {
        if (err && err.isSessionExpired) {
            if (!silent) hideSyncOverlay();
            return;
        }
        console.error('Two-way sync error:', err);
        setSyncStatus('error', 'Sync Error');
        if (!silent) {
            hideSyncOverlay();
            showToast(`Sync Error: ${err.message}`, 'error');
        }
    } finally {
        syncBtns.forEach(b => {
            b.classList.remove('syncing');
            const svg = b.querySelector('svg');
            if (svg) svg.classList.remove('spinning');
        });
    }
}

// Smart debounced auto-save to Drive (fires 60s / 1 min after typing pause, or immediately on blur)
function scheduleDriveAutoBackup() {
    if (!state.activeNodeId) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    node._contentLoaded = true;
    node._userEditedThisSession = true;

    if (!isUserSignedIn()) {
        setSyncStatus('offline', 'Saved locally (Sign in to sync)');
        return;
    }

    // Check if the current editor / node content actually differs from what was last synced
    const curTitle = noteTitleInput ? noteTitleInput.value : (node.title || '');
    const curContent = noteEditor ? noteEditor.innerHTML : (node.content || '');
    const curTags = noteTagsInput ? noteTagsInput.value : (node.tags || '');
    const currentSig = `${curTitle}|${curTags}|${curContent}`;

    // If node content has not changed since last successful sync, and it's not marked pending, ignore
    if (node._lastSyncedSig && node._lastSyncedSig === currentSig && (!state.pendingUploadNodeIds || !state.pendingUploadNodeIds.has(state.activeNodeId))) {
        return;
    }

    setSyncStatus('pending', 'Pending Drive Sync');
    clearTimeout(state.driveSaveTimer);
    state.driveSaveTimer = setTimeout(async () => {
        if (!state.activeNodeId) return;
        setSyncStatus('syncing', 'Saving to Drive...');
        const valid = await ensureGoogleTokenValid();
        if (!valid) {
            setSyncStatus('offline', 'Saved locally (Sign In to sync Drive)');
            return;
        }
        flushEditorToState();
        try {
            await uploadSingleNodeToDrive(state.activeNodeId, true);
        } catch (e) {
            console.warn('Auto backup to Drive failed:', e);
            setSyncStatus('pending', 'Pending Drive Sync');
        }
    }, 60000); // 60s (1 minute) interval: battery-friendly, clean Drive history, zero rate limits
}

// Immediately flush and sync active note when user finishes editing / taps outside or switches apps
function handleEditorFieldBlur() {
    if (isSyncButtonPressed || isDirectSyncRunning) return;
    if (!state.activeNodeId || state.isReadOnly) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node || !node._userActuallyTyped) return;
    if (node.is_folder || node.icon === 'folder') return;
    if (node.password_hash && !state.unlockedNotes.has(node.id)) return;
    if (node._contentLoaded === false) return;

    const curTitle = noteTitleInput ? noteTitleInput.value : (node.title || '');
    let curContent = noteEditor ? noteEditor.innerHTML : (node.content || '');
    if (curContent && hasEscapedHtmlTags(curContent)) {
        curContent = repairEscapedHtml(curContent);
    }
    const curTags = noteTagsInput ? noteTagsInput.value : (node.tags || '');
    const currentSig = `${curTitle}|${curTags}|${curContent}`;
    const isPending = Boolean(state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(node.id));
    const hasChanged = (node._lastSyncedSig !== currentSig || isPending || node.content !== curContent || node.title !== curTitle || (node.tags || '') !== curTags);

    if (hasChanged) {
        flushAndPersistActiveNode();
        if (isUserSignedIn()) {
            clearTimeout(state.driveSaveTimer);
            uploadSingleNodeToDrive(state.activeNodeId, true);
        }
    }
}

// ---- Header "Save" Button Handler ----
async function triggerDriveSave() {
    const btn = document.getElementById('btn-drive-save');
    const svg = document.getElementById('drive-save-svg');
    const txt = document.getElementById('drive-save-text');
    if (btn) btn.classList.add('syncing');
    if (svg) svg.classList.add('spinning');
    if (txt) txt.textContent = 'Saving...';

    // 1. Immediately persist active editor content to in-memory state, LocalStorage, and IndexedDB
    flushAndPersistActiveNode();

    // If server mode, flush delta to server immediately
    if (state.activeNodeId && state.isServerMode) {
        flushNodeDelta(state.activeNodeId);
    }

    // 2. If Google Drive is not connected, save locally and inform user
    if (!isUserSignedIn()) {
        setTimeout(() => {
            if (btn) btn.classList.remove('syncing');
            if (svg) svg.classList.remove('spinning');
            if (txt) txt.textContent = 'Save';
            showToast('✓ Note saved locally! (Sign in with Google to enable cloud sync)', 'info');
        }, 350);
        return;
    }

    // 3. Google Drive is connected -> upload to Google Drive
    try {
        if (state.activeNodeId) {
            await uploadSingleNodeToDrive(state.activeNodeId, false);
            if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                uploadPendingNotesToDrive();
            }
        } else {
            await saveAllNotesToDrive(false);
        }
    } catch (err) {
        console.warn('Drive save error:', err);
        showToast('⚠️ Note saved locally, but Drive upload failed. Will retry automatically.', 'warning');
    } finally {
        setTimeout(() => {
            if (btn) btn.classList.remove('syncing');
            if (svg) svg.classList.remove('spinning');
            if (txt) txt.textContent = 'Save';
        }, 500);
    }
}
window.triggerDriveSave = triggerDriveSave;

// ---- Header "Download" Button Handler ----
async function triggerDriveDownload() {
    const valid = await ensureGoogleTokenValid({ interactive: true });
    if (!valid) {
        showToast('Sign in with Google to download notes from Google Drive', 'info');
        return;
    }

    const btn = document.getElementById('btn-drive-download');
    const svg = document.getElementById('drive-download-svg');
    const txt = document.getElementById('drive-download-text');
    if (btn) btn.classList.add('syncing');
    if (svg) svg.classList.add('spinning');
    if (txt) txt.textContent = 'Downloading...';

    try {
        if (pendingDiffConflicts.size > 0) {
            openNextDiffConflictModal();
            return;
        }
        await downloadAllNotesFromDrive(false, { forceDownload: false, manageOverlay: true });
    } finally {
        setTimeout(() => {
            if (btn) btn.classList.remove('syncing');
            if (svg) svg.classList.remove('spinning');
            if (txt) txt.textContent = 'Download';
        }, 600);
    }
}

let isSyncButtonPressed = false;
let isDirectSyncRunning = false;

// ---- Dedicated Active Note Direct Sync (Single-Note Two-Way Cloud Sync) ----
async function syncActiveNoteDirectly(options = {}) {
    const silent = !!(options && options.silent);
    if (isDirectSyncRunning) return;
    isDirectSyncRunning = true;
    isSyncButtonPressed = true;

    const syncButtons = [
        document.getElementById('btn-sync-active-note-meta'),
        document.getElementById('m-btn-sync-note')
    ].filter(Boolean);

    if (!silent) {
        syncButtons.forEach(b => {
            b.classList.add('syncing');
            const svg = b.querySelector('svg');
            if (svg) svg.classList.add('spinning');
            const txt = b.querySelector('.sync-active-note-text, #sync-active-note-text');
            if (txt) txt.textContent = 'Syncing...';
        });
    }

    const nodeId = state.activeNodeId;

    try {
        const valid = await ensureGoogleTokenValid();
        if (!valid) {
            flushAndPersistActiveNode();
            setSyncStatus('live', 'Saved locally (Drive Reconnect)');
            if (!silent) {
                showToast('✓ Note saved locally. Google Drive session expired (click Sign In to reconnect Drive).', 'info');
            }
            return;
        }

        if (!nodeId) {
            if (!silent) showToast('Select a note first to sync.', 'info');
            return;
        }

        const localNode = state.nodes.get(nodeId);
        if (!localNode) {
            if (!silent) showToast('Active note not found.', 'warning');
            return;
        }

        // 1. Inspect current editor content
        const curTitle = noteTitleInput ? noteTitleInput.value : (localNode.title || '');
        let curContent = noteEditor ? noteEditor.innerHTML : (localNode.content || '');
        if (curContent && hasEscapedHtmlTags(curContent)) {
            curContent = repairEscapedHtml(curContent);
        }
        const curTags = noteTagsInput ? noteTagsInput.value : (localNode.tags || '');
        const curText = (noteEditor ? (noteEditor.innerText || '') : '').trim();
        const hasRichMedia = /<(img|svg|canvas|table|pre|iframe|video|audio)\b/i.test(curContent) ||
                             /class=["'][^"']*(shape-wrap|code-box|callout-box|checklist-item|editor-img-wrap)/i.test(curContent);
        const isLocalEmpty = (curText === '' && !hasRichMedia && curTitle.trim() === '' && curTags.trim() === '');

        // Has the user actually typed or edited locally on this device?
        const hasLocalEdits = Boolean(
            localNode._userActuallyTyped ||
            localNode._offlineEdited
        );

        const folderId = await ensureDriveCyberNoteFolder();
        const fileName = `cn_${nodeId}.json`;
        let fileId = driveFileIdCache.get(nodeId);
        let cloudFileInfo = null;

        // 2. Search for the note across Google Drive (unrestricted to catch any CyberNote folder)
        if (!fileId) {
            const q = `name = '${fileName}' and trashed = false`;
            const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,modifiedTime,parents,trashed)&pageSize=5`);
            if (searchRes.ok) {
                const data = await searchRes.json();
                if (data.files && data.files.length > 0) {
                    fileId = data.files[0].id;
                    cloudFileInfo = data.files[0];
                    driveFileIdCache.set(nodeId, fileId);
                    if (cloudFileInfo.parents && cloudFileInfo.parents.length > 0) {
                        state.driveFolderId = cloudFileInfo.parents[0];
                        try { localStorage.setItem('cybernote_drive_folder_id', state.driveFolderId); } catch (e) {}
                    }
                }
            }
        }

        // 3. CASE A: File exists on Google Drive -> Compare and sync!
        if (fileId) {
            const dlRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`);
            if (!dlRes.ok) {
                if (dlRes.status === 404) {
                    handleRemoteNoteDeleted(nodeId);
                    return;
                }
                throw new Error(`Download failed (${dlRes.status})`);
            }

            const cloudNode = await dlRes.json();
            if (!cloudNode || !cloudNode.id) throw new Error('Invalid cloud note received');

            if (cloudNode.content && hasEscapedHtmlTags(cloudNode.content)) {
                cloudNode.content = repairEscapedHtml(cloudNode.content);
            }

            const cloudText = (cloudNode.content || '').replace(/<[^>]*>/g, '').trim();
            const isCloudEmpty = (cloudText === '' && (!cloudNode.title || cloudNode.title.trim() === ''));

            const isContentDifferent = (
                cloudNode.content !== curContent ||
                (cloudNode.title || '') !== curTitle ||
                (cloudNode.tags || '') !== curTags
            );

            const cloudTime = cloudNode.updated_at || (cloudFileInfo?.modifiedTime ? new Date(cloudFileInfo.modifiedTime).getTime() : 0);
            const localTime = localNode.updated_at || localNode.created_at || 0;

            // Decision:
            // 1. If Local is empty and Cloud has content -> ALWAYS DOWNLOAD!
            // 2. If Local was NOT edited by user and Cloud has different content -> ALWAYS DOWNLOAD!
            // 3. If Local WAS edited, but Cloud has newer timestamp -> DOWNLOAD!
            // 4. If Local WAS edited, and Local timestamp >= Cloud timestamp -> UPLOAD!
            // 5. If identical -> Up to date!
            let shouldDownload = false;
            if (isLocalEmpty && !isCloudEmpty) {
                shouldDownload = true;
            } else if (!hasLocalEdits && isContentDifferent) {
                shouldDownload = true;
            } else if (hasLocalEdits && cloudTime > localTime && isContentDifferent) {
                shouldDownload = true;
            }

            if (shouldDownload) {
                // If silent and user is currently typing inside the editor, do NOT overwrite active typing
                const isUserCurrentlyTyping = (
                    document.activeElement === noteEditor ||
                    document.activeElement === noteTitleInput ||
                    (noteTagsInput && document.activeElement === noteTagsInput)
                );
                if (silent && isUserCurrentlyTyping) {
                    return;
                }

                Object.assign(localNode, cloudNode);
                localNode._contentLoaded = true;
                localNode._userEditedThisSession = false;
                localNode._userActuallyTyped = false;
                localNode._offlineEdited = false;
                localNode._lastCloudSyncTime = Date.now();
                localNode._lastSyncedSig = `${localNode.title || ''}|${localNode.tags || ''}|${localNode.content || ''}`;
                if (cloudFileInfo?.modifiedTime) {
                    localNode._lastCloudModifiedTime = cloudFileInfo.modifiedTime;
                }
                if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.delete(nodeId);

                if (state.activeNodeId === nodeId) {
                    noteTitleInput.value = localNode.title || '';
                    if (noteTagsInput) noteTagsInput.value = localNode.tags || '';
                    renderTagChips(localNode.tags || '');
                    applyReadOnlyState(!!localNode.is_readonly);
                    updatePinButtonUI(!!localNode.is_pinned);
                    setEditorContent(localNode.content || '');
                    updateWordStats();
                    updateDocumentStats();
                }

                idbPutNote(localNode);
                try { localStorage.setItem(`cybernote_node_${nodeId}`, JSON.stringify(localNode)); } catch (e) {}
                renderTree();
                if (!silent) {
                    showToast(`✓ Downloaded latest updates for "${localNode.title || 'Note'}" from Google Drive!`, 'success');
                }
            } else if (hasLocalEdits && isContentDifferent) {
                localNode.title = curTitle;
                localNode.content = curContent;
                localNode.tags = curTags;
                localNode.updated_at = Date.now();
                localNode._contentLoaded = true;
                await uploadNodeToDrive(folderId, localNode);
                localNode._userEditedThisSession = false;
                localNode._userActuallyTyped = false;
                localNode._offlineEdited = false;
                localNode._lastCloudSyncTime = Date.now();
                localNode._lastSyncedSig = `${curTitle}|${curTags}|${curContent}`;
                if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.delete(nodeId);
                scheduleManifestUploadToDrive();
                if (!silent) showToast(`✓ Saved "${localNode.title || 'Note'}" to Google Drive!`, 'success');
            } else {
                localNode._lastCloudSyncTime = Date.now();
                localNode._lastSyncedSig = `${curTitle}|${curTags}|${curContent}`;
                if (!silent) showToast(`✓ Note is already up to date with Google Drive!`, 'info');
            }

            const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setSyncStatus('live', `Drive Synced (${nowStr})`);
            return;
        }

        // 4. CASE B: File does NOT exist on Google Drive
        // Check if note was deleted on Drive
        let wasDeletedOnCloud = false;
        const trashedQ = `name = '${fileName}' and trashed = true`;
        const trashedRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(trashedQ)}&fields=files(id,name)&pageSize=5`).catch(() => null);
        if (trashedRes && trashedRes.ok) {
            const td = await trashedRes.json();
            if (td.files && td.files.length > 0) wasDeletedOnCloud = true;
        }

        if (wasDeletedOnCloud) {
            handleRemoteNoteDeleted(nodeId);
            return;
        }

        // Only upload to Drive if Local has actual user content
        if (!isLocalEmpty || hasLocalEdits) {
            localNode.title = curTitle;
            localNode.content = curContent;
            localNode.tags = curTags;
            localNode._contentLoaded = true;
            localNode.updated_at = localNode.updated_at || Date.now();
            await uploadNodeToDrive(folderId, localNode);
            localNode._wasSyncedToDrive = true;
            localNode._userEditedThisSession = false;
            localNode._userActuallyTyped = false;
            localNode._lastCloudSyncTime = Date.now();
            localNode._lastSyncedSig = `${curTitle}|${curTags}|${curContent}`;
            if (state.pendingUploadNodeIds) state.pendingUploadNodeIds.delete(nodeId);
            localNode._offlineEdited = false;
            scheduleManifestUploadToDrive();

            const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            setSyncStatus('live', `Drive Synced (${nowStr})`);
            if (!silent) showToast(`✓ Uploaded "${localNode.title || 'Note'}" to Google Drive!`, 'success');
        } else {
            if (!silent) showToast(`Note not found on Google Drive. If you typed on another PC, check that PC is connected to Drive and clicked Save.`, 'info');
        }
    } catch (err) {
        if (err && err.isSessionExpired) return;
        console.error(`Sync active note ${nodeId} error:`, err);
        if (!silent) showToast(`Sync error: ${err.message}`, 'error');
    } finally {
        isDirectSyncRunning = false;
        setTimeout(() => {
            isSyncButtonPressed = false;
            if (!silent) {
                syncButtons.forEach(b => {
                    b.classList.remove('syncing');
                    const svg = b.querySelector('svg');
                    if (svg) svg.classList.remove('spinning');
                    const txt = b.querySelector('.sync-active-note-text, #sync-active-note-text');
                    if (txt) txt.textContent = 'Sync';
                });
            }
        }, 400);
    }
}

// ---- Smart Auto-Sync Background Poller (Periodic 20s Check) ----
let smartAutoSyncTimer = null;

function startSmartAutoSyncPoller() {
    if (smartAutoSyncTimer) return;
    smartAutoSyncTimer = setInterval(async () => {
        try {
            // 1. Only poll if browser tab is visible to the user
            if (document.visibilityState !== 'visible') return;

            // 2. Only poll if user is signed in to Google
            if (!isUserSignedIn()) return;

            // 3. Do not run if manual sync or save is currently in progress
            if (isDirectSyncRunning || state.isSyncing) return;

            // 4. Do not poll if user is actively typing in the editor right now
            const isUserFocusedOnEditor = (
                document.activeElement === noteEditor ||
                document.activeElement === noteTitleInput ||
                (noteTagsInput && document.activeElement === noteTagsInput)
            );
            if (isUserFocusedOnEditor) return;

            // 5. Must have an active note selected
            if (!state.activeNodeId) return;

            // 6. Silently check and pull remote updates for the active note
            await syncActiveNoteDirectly({ silent: true });
        } catch (e) {
            console.warn('Smart auto-sync background check encountered:', e);
        }
    }, 20000); // 20-second interval: 3 requests/min vs 600 requests/min quota (100% safe)
}

// Handle when note was deleted on Google Drive by another device
function handleRemoteNoteDeleted(nodeId) {
    const node = state.nodes.get(nodeId);
    const title = node?.title || 'This Note';
    state.nodes.delete(nodeId);
    if (!state.deletedNodeIds) state.deletedNodeIds = new Set();
    state.deletedNodeIds.add(nodeId);
    try {
        localStorage.removeItem(`cybernote_node_${nodeId}`);
        localStorage.setItem('cybernote_deleted_nodes', JSON.stringify(Array.from(state.deletedNodeIds).slice(-500)));
    } catch (e) {}
    if (typeof idbDeleteNote === 'function') idbDeleteNote(nodeId);
    renderTree();
    selectNode(null);
    showToast(`Note deleted: "${title}" was deleted on Google Drive.`, 'warning');
}

// Legacy alias
async function triggerManualSyncNow() {
    await triggerDriveSave();
}

// --- End-to-End Cryptography (AES-256-GCM + PBKDF2) ---
async function deriveKey(password, salt) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey(
        'raw',
        enc.encode(password),
        { name: 'PBKDF2' },
        false,
        ['deriveKey']
    );
    return crypto.subtle.deriveKey(
        {
            name: 'PBKDF2',
            salt: salt,
            iterations: 100000,
            hash: 'SHA-256'
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    );
}

async function encryptData(plaintext, password) {
    const enc = new TextEncoder();
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await deriveKey(password, salt);
    const encrypted = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        enc.encode(plaintext)
    );
    return JSON.stringify({
        e2ee: true,
        salt: Array.from(salt),
        iv: Array.from(iv),
        data: Array.from(new Uint8Array(encrypted))
    });
}

async function decryptData(cipherObj, password) {
    const salt = new Uint8Array(cipherObj.salt);
    const iv = new Uint8Array(cipherObj.iv);
    const data = new Uint8Array(cipherObj.data);
    const key = await deriveKey(password, salt);
    const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: iv },
        key,
        data
    );
    return new TextDecoder().decode(decrypted);
}

// --- Real-time Delta Sync (SSE) ---
function setupSSE() {
    if (!state.isServerMode) return;
    try {
        const evtSource = new EventSource(`${API_BASE}/api/events`);

        evtSource.addEventListener('connected', () => {
            setSyncStatus('live', 'Live Delta-Sync Ready');
        });

        evtSource.addEventListener('node_patch', (e) => {
            const updated = JSON.parse(e.data);
            if (state.nodes.has(updated.id)) {
                const existing = state.nodes.get(updated.id);
                Object.assign(existing, updated);
                state.nodes.set(updated.id, existing);

                if (state.activeNodeId === updated.id && !state.isSyncing) {
                    const isLocked = !!(updated.password_hash && !state.unlockedNotes.has(updated.id));
                    noteTitleInput.value = updated.title || '';
                    noteTagsInput.value = updated.tags || '';
                    if (typeof renderTagChips === 'function') renderTagChips(updated.tags || '');
                    if (!isLocked && document.activeElement !== noteEditor) {
                        setEditorContent(updated.content || '');
                    }
                    updateBreadcrumbs(updated.id);
                    updateNodeColorDot(updated.color);
                    applyReadOnlyState(!!updated.is_readonly);
                }
                renderTree();
            }
        });

        evtSource.addEventListener('node_create', (e) => {
            const created = JSON.parse(e.data);
            state.nodes.set(created.id, created);
            renderTree();
        });

        evtSource.addEventListener('node_delete', (e) => {
            const { id } = JSON.parse(e.data);
            state.nodes.delete(id);
            if (state.activeNodeId === id) selectNode(null);
            renderTree();
        });

        evtSource.addEventListener('tree_reload', () => {
            loadTree();
        });

        evtSource.onerror = () => {
            setSyncStatus('offline', 'Offline (changes stored locally)');
        };
    } catch (err) {
        console.warn('SSE could not be initialized:', err);
    }
}

function setSyncStatus(status, text) {
    if (!syncStatusBadge) return;
    const iconContainer = document.getElementById('sync-status-icon');
    const label = document.getElementById('sync-status-text') || syncStatusBadge.querySelector('.sync-text');

    if (status === 'syncing') {
        if (iconContainer) {
            iconContainer.innerHTML = `<svg class="sync-spinner" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`;
        }
    } else if (status === 'live' || status === 'synced') {
        if (iconContainer) {
            if (state.googleAccessToken) {
                iconContainer.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="color:var(--success);"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/><polyline points="9 11 12 14 17 9"/></svg>`;
            } else {
                iconContainer.innerHTML = `<span class="sync-dot live"></span>`;
            }
        }
    } else if (status === 'pending') {
        if (iconContainer) {
            iconContainer.innerHTML = `<span class="sync-dot syncing"></span>`;
        }
    } else {
        if (iconContainer) {
            iconContainer.innerHTML = `<span class="sync-dot ${status}"></span>`;
        }
    }

    if (label) label.textContent = text;
}

// --- IndexedDB Local Storage & Offline Database Engine ---
const IDB_NAME = 'CyberNoteDB';
const IDB_VERSION = 1;
let idbInstance = null;

function openCyberNoteIDB() {
    if (idbInstance) return Promise.resolve(idbInstance);
    return new Promise((resolve) => {
        if (!window.indexedDB) return resolve(null);
        try {
            const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains('notes')) {
                    db.createObjectStore('notes', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('sync_queue')) {
                    db.createObjectStore('sync_queue', { keyPath: 'id' });
                }
                if (!db.objectStoreNames.contains('metadata')) {
                    db.createObjectStore('metadata', { keyPath: 'key' });
                }
            };
            request.onsuccess = (e) => {
                idbInstance = e.target.result;
                resolve(idbInstance);
            };
            request.onerror = (e) => {
                console.warn('IndexedDB open notice:', e);
                resolve(null);
            };
        } catch (err) {
            console.warn('IndexedDB initialization notice:', err);
            resolve(null);
        }
    });
}

async function idbPutNote(node) {
    if (!node || !node.id) return;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        return new Promise((resolve) => {
            const tx = db.transaction('notes', 'readwrite');
            tx.objectStore('notes').put(node);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbPutNote notice:', e);
    }
}

async function idbPutAllNotes(nodesArray) {
    if (!Array.isArray(nodesArray) || nodesArray.length === 0) return;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        return new Promise((resolve) => {
            const tx = db.transaction('notes', 'readwrite');
            const store = tx.objectStore('notes');
            for (const n of nodesArray) {
                if (n && n.id) store.put(n);
            }
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbPutAllNotes notice:', e);
    }
}

async function idbDeleteNote(nodeId) {
    if (!nodeId) return;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        return new Promise((resolve) => {
            const tx = db.transaction('notes', 'readwrite');
            tx.objectStore('notes').delete(nodeId);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbDeleteNote notice:', e);
    }
}

async function idbGetAllNotes() {
    try {
        const db = await openCyberNoteIDB();
        if (!db) return null;
        return new Promise((resolve) => {
            const tx = db.transaction('notes', 'readonly');
            const req = tx.objectStore('notes').getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => resolve(null);
        });
    } catch (e) {
        console.warn('idbGetAllNotes notice:', e);
        return null;
    }
}

async function idbClearAll(options = {}) {
    const { includeMetadata = true } = options;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        const stores = includeMetadata ? ['notes', 'sync_queue', 'metadata'] : ['notes', 'sync_queue'];
        return new Promise((resolve) => {
            const tx = db.transaction(stores, 'readwrite');
            tx.objectStore('notes').clear();
            tx.objectStore('sync_queue').clear();
            if (includeMetadata) tx.objectStore('metadata').clear();
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbClearAll notice:', e);
    }
}

async function idbPutMetadata(key, value) {
    if (!key) return false;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return false;
        return new Promise((resolve) => {
            const tx = db.transaction('metadata', 'readwrite');
            tx.objectStore('metadata').put({ key, value, updatedAt: Date.now() });
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbPutMetadata notice:', e);
        return false;
    }
}

async function idbGetMetadata(key) {
    if (!key) return null;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return null;
        return new Promise((resolve) => {
            const tx = db.transaction('metadata', 'readonly');
            const req = tx.objectStore('metadata').get(key);
            req.onsuccess = () => resolve(req.result ? req.result.value : null);
            req.onerror = () => resolve(null);
        });
    } catch (e) {
        console.warn('idbGetMetadata notice:', e);
        return null;
    }
}

async function idbDeleteMetadata(key) {
    if (!key) return false;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return false;
        return new Promise((resolve) => {
            const tx = db.transaction('metadata', 'readwrite');
            tx.objectStore('metadata').delete(key);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbDeleteMetadata notice:', e);
        return false;
    }
}

async function idbEnqueueSync(nodeId, action = 'update') {
    if (!nodeId) return;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        return new Promise((resolve) => {
            const tx = db.transaction('sync_queue', 'readwrite');
            tx.objectStore('sync_queue').put({ id: nodeId, action, timestamp: Date.now() });
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbEnqueueSync notice:', e);
    }
}

async function idbDequeueSync(nodeId) {
    if (!nodeId) return;
    try {
        const db = await openCyberNoteIDB();
        if (!db) return;
        return new Promise((resolve) => {
            const tx = db.transaction('sync_queue', 'readwrite');
            tx.objectStore('sync_queue').delete(nodeId);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
        });
    } catch (e) {
        console.warn('idbDequeueSync notice:', e);
    }
}

// --- Data Fetching & Local Persistence ---
function persistActiveNodeImmediately(nodeId, fields = {}) {
    if (!nodeId) return;
    const node = state.nodes.get(nodeId);
    if (!node) return;

    Object.assign(node, fields);
    node.updated_at = Date.now();

    try {
        localStorage.setItem(`cybernote_node_${nodeId}`, JSON.stringify(node));
        localStorage.setItem('cybernote_active', nodeId);
        // Synchronously store raw snapshot of all nodes for zero-latency instant recovery on refresh
        const list = Array.from(state.nodes.values());
        localStorage.setItem('cybernote_local_raw_nodes', JSON.stringify(list));
    } catch (e) {
        console.warn('Immediate local persistence write error:', e);
    }

    // Persist to IndexedDB
    idbPutNote(node);

    if (state.pendingUploadNodeIds) {
        state.pendingUploadNodeIds.add(nodeId);
        idbEnqueueSync(nodeId, 'update');
        try {
            localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
        } catch (e) {}
    }

    saveLocalNodesBackup();
}

let localBackupSaveTimer = null;
function saveLocalNodesBackup() {
    clearTimeout(localBackupSaveTimer);
    localBackupSaveTimer = setTimeout(async () => {
        try {
            const list = Array.from(state.nodes.values());
            const raw = JSON.stringify(list);
            try {
                localStorage.setItem('cybernote_local_raw_nodes', raw);
            } catch (e) {}

            // Persist entire notebook into IndexedDB asynchronously
            idbPutAllNotes(list);

            // Ultra-compact GZIP compression for local storage
            if (raw.length > 250) {
                const compressed = await compressStringToBase64(raw);
                localStorage.setItem('cybernote_local_db', compressed);
            } else {
                localStorage.setItem('cybernote_local_db', raw);
            }
        } catch (e) {
            console.warn('LocalStorage backup error:', e);
        }
    }, 120);
}

async function loadLocalNodes() {
    // If explicitly logged out by user clicking "Sign Out", do not load or display cached notes
    if (localStorage.getItem('cybernote_logged_out') === '1') {
        state.nodes.clear();
        state.activeNodeId = null;
        renderTree();
        selectNode(null);
        return;
    }

    // 1. Try uncompressed raw local snapshot first for instant synchronous recovery
    const rawNodes = localStorage.getItem('cybernote_local_raw_nodes');
    if (rawNodes) {
        try {
            const list = JSON.parse(rawNodes);
            for (const n of list) {
                if (n && n.id) state.nodes.set(n.id, n);
            }
        } catch (e) {
            console.warn('Failed to parse cybernote_local_raw_nodes:', e);
        }
    }

    // 2. Supplement or load from compressed database
    if (state.nodes.size === 0) {
        const raw = localStorage.getItem('cybernote_local_db') || localStorage.getItem('treekeep_local_db');
        if (raw) {
            try {
                let decompressed = raw;
                if (raw.startsWith('gz:')) {
                    decompressed = await decompressStringFromBase64(raw);
                }
                const list = JSON.parse(decompressed);
                for (const n of list) {
                    if (n && n.id) state.nodes.set(n.id, n);
                }
            } catch (e) {
                console.error('Failed to parse local nodes:', e);
            }
        }
    }

    // 3. Check any direct active cache keys (cybernote_node_<id>) which hold the freshest keystrokes
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('cybernote_node_')) {
                const nodeStr = localStorage.getItem(key);
                if (nodeStr) {
                    const nodeData = JSON.parse(nodeStr);
                    if (nodeData && nodeData.id) {
                        const existing = state.nodes.get(nodeData.id);
                        if (!existing || (nodeData.updated_at && nodeData.updated_at > (existing.updated_at || 0))) {
                            state.nodes.set(nodeData.id, nodeData);
                        }
                    }
                }
            }
        }
    } catch (e) {}

    // 4. Asynchronously supplement/hydrate from IndexedDB for robust large note offline recovery
    idbGetAllNotes().then((idbNotes) => {
        if (localStorage.getItem('cybernote_logged_out') === '1') return;
        if (Array.isArray(idbNotes) && idbNotes.length > 0) {
            let changed = false;
            for (const n of idbNotes) {
                if (n && n.id && (!state.deletedNodeIds || !state.deletedNodeIds.has(n.id))) {
                    if (n.content && hasEscapedHtmlTags(n.content)) {
                        n.content = repairEscapedHtml(n.content);
                        idbPutNote(n);
                    }
                    const existing = state.nodes.get(n.id);
                    if (!existing || (n.updated_at && n.updated_at > (existing.updated_at || 0))) {
                        state.nodes.set(n.id, n);
                        changed = true;
                    }
                }
            }
            if (changed) {
                deduplicateNodes();
                renderTree();
            }
        }
    }).catch(e => console.warn('IDB startup hydration notice:', e));

    // Prune any deleted nodes that might linger in localStorage
    if (state.deletedNodeIds && state.deletedNodeIds.size > 0) {
        for (const dId of state.deletedNodeIds) {
            if (state.nodes.has(dId)) {
                state.nodes.delete(dId);
                try { localStorage.removeItem(`cybernote_node_${dId}`); } catch (e) {}
            }
        }
    }

    deduplicateNodes();

    // Auto-repair any local notes that suffered from HTML entity corruption
    let anyRepaired = false;
    for (const n of state.nodes.values()) {
        if (n && n.content && hasEscapedHtmlTags(n.content)) {
            n.content = repairEscapedHtml(n.content);
            idbPutNote(n);
            try { localStorage.setItem(`cybernote_node_${n.id}`, JSON.stringify(n)); } catch (e) {}
            anyRepaired = true;
        }
    }
    if (anyRepaired) {
        saveLocalNodesBackup();
        if (typeof scheduleDriveAutoBackup === 'function') {
            scheduleDriveAutoBackup();
        }
    }

    if (state.nodes.size === 0 && !localStorage.getItem('cybernote_logged_out')) {
        seedDefaultLocalNotes();
    }

    renderTree();
    restoreLastActiveView();
}

function restoreLastActiveView(fallbackId = null) {
    const lastActive = localStorage.getItem('cybernote_active');
    if (window.location.hash === '#all-notes' || lastActive === '__all_notes__') {
        showAllNotesView();
    } else if (window.location.hash === '#trash' || lastActive === '__trash__') {
        showTrashView();
    } else if (lastActive && state.nodes.has(lastActive)) {
        selectNode(lastActive);
    } else if (fallbackId && state.nodes.has(fallbackId)) {
        selectNode(fallbackId);
    } else if (state.nodes.size > 0) {
        selectNode(state.nodes.keys().next().value);
    } else {
        selectNode(null);
    }
}

async function loadTree() {
    // 1. Immediately load local nodes so UI is instant and zero content is lost on quick refresh
    await loadLocalNodes();

    if (!state.isServerMode) return;

    try {
        const res = await fetch(`${API_BASE}/api/nodes?full=1`);
        const data = await res.json();
        const serverNodes = data.nodes || [];
        const serverIds = new Set(serverNodes.map(n => n.id));

        // 2. Reconcile with server: if local node was edited more recently than server, LOCAL WINS!
        for (const sn of serverNodes) {
            if (state.nodes.has(sn.id)) {
                const ln = state.nodes.get(sn.id);
                if (ln.updated_at && sn.updated_at && ln.updated_at > sn.updated_at) {
                    console.log(`[Sync] Local node "${ln.title}" (${ln.id}) is newer (${ln.updated_at} > ${sn.updated_at}). Preserving local and syncing to server.`);
                    sendDeltaPatch(ln.id, {
                        title: ln.title,
                        content: ln.content,
                        tags: ln.tags,
                        icon: ln.icon,
                        color: ln.color,
                        is_pinned: ln.is_pinned,
                        is_readonly: ln.is_readonly
                    });
                } else {
                    state.nodes.set(sn.id, sn);
                }
            } else {
                state.nodes.set(sn.id, sn);
            }
        }

        // 3. Push any local nodes created offline that server doesn't have
        for (const [id, ln] of state.nodes.entries()) {
            if (!serverIds.has(id)) {
                try {
                    fetch(`${API_BASE}/api/nodes`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(ln)
                    });
                } catch (e) {}
            }
        }

        saveLocalNodesBackup();
        renderTree();

        restoreLastActiveView(serverNodes.length > 0 ? serverNodes[0].id : null);
    } catch (err) {
        console.error('Failed to load nodes from server:', err);
    }
}

function seedDefaultLocalNotes() {
    const now = Date.now();
    const welcome = {
        id: 'welcome-root',
        parent_id: null,
        title: 'Welcome to CyberNote',
        content: `<h1>Welcome to CyberNote</h1>
<p><b>CyberNote</b> is your secure, all-in-one hierarchical cloud notebook featuring <b>direct in-place WYSIWYG editing</b>, Google Account Sign-In, and automatic Google Drive backup!</p>
<div class="callout-box callout-tip">
    <span class="callout-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg></span>
    <div class="callout-content" contenteditable="true"><b>Google Account Sign-In:</b> Click "Sign in with Google" at the top right to automatically restore your backup from Google Drive!</div>
</div>
<h3>Key Capabilities:</h3>
<div class="todo-item" contenteditable="false"><input type="checkbox" checked onchange="this.nextElementSibling.classList.toggle('todo-done')"><span contenteditable="true" class="todo-text todo-done">Direct In-Place WYSIWYG editing (No split preview tab!)</span></div>
<div class="todo-item" contenteditable="false"><input type="checkbox" checked onchange="this.nextElementSibling.classList.toggle('todo-done')"><span contenteditable="true" class="todo-text todo-done">Google Drive auto-backup & instant restore on login</span></div>
<div class="todo-item" contenteditable="false"><input type="checkbox" checked onchange="this.nextElementSibling.classList.toggle('todo-done')"><span contenteditable="true" class="todo-text todo-done">Full security with optional AES-256-GCM End-to-End Encryption</span></div>
<div class="todo-item" contenteditable="false"><input type="checkbox" onchange="this.nextElementSibling.classList.toggle('todo-done')"><span contenteditable="true" class="todo-text">Windows Paint Studio & smooth handwritten signatures</span></div>
<div class="todo-item" contenteditable="false"><input type="checkbox" onchange="this.nextElementSibling.classList.toggle('todo-done')"><span contenteditable="true" class="todo-text">Paste screenshots directly with Ctrl+V</span></div>
<div class="code-box" contenteditable="false">
    <div class="code-box-header"><span>BASH</span><button class="btn-copy-code" onclick="copySnippet(this)"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copy Code</button></div>
    <pre contenteditable="true"><code>echo "Your knowledge, secure in the cloud with CyberNote!"</code></pre>
</div>`,
        icon: 'shield',
        tags: 'intro,welcome,security',
        color: '#89b4fa',
        position: 0,
        is_expanded: 1,
        created_at: now,
        updated_at: now
    };
    state.nodes.set(welcome.id, welcome);
    saveLocalNodesBackup();
}

// --- Global Deep Search Engine Across All Notes, Nodes & Content ---
let selectedSearchIndex = -1;

function stripHtml(html) {
    if (!html) return '';
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
}

function normalizeQuery(str) {
    return (str || '').normalize('NFC').toLowerCase().trim();
}

function nodeMatchesQuery(node, query) {
    if (!node || !query) return false;
    const q = normalizeQuery(query);
    if (!q) return false;
    const titleMatch = normalizeQuery(node.title).includes(q);
    const tagsMatch = node.tags && normalizeQuery(node.tags).includes(q);
    const isLocked = !!(node.password_hash && !state.unlockedNotes.has(node.id));
    const plainContent = isLocked ? '' : stripHtml(node.content);
    const contentMatch = !isLocked && normalizeQuery(plainContent).includes(q);
    return titleMatch || tagsMatch || contentMatch;
}

function getNodePathString(nodeId) {
    const crumbs = [];
    let cur = state.nodes.get(nodeId);
    while (cur && cur.parent_id) {
        cur = state.nodes.get(cur.parent_id);
        if (cur) crumbs.unshift(cur.title || 'Untitled');
    }
    return crumbs.length ? crumbs.join(' › ') : 'Root';
}

function highlightMatchInText(text, query) {
    if (!text || !query) return escapeHtml(text || '');
    const normText = text.normalize('NFC').toLowerCase();
    const normQ = query.normalize('NFC').toLowerCase();
    const idx = normText.indexOf(normQ);
    if (idx === -1) return escapeHtml(text);
    const before = escapeHtml(text.substring(0, idx));
    const match = escapeHtml(text.substring(idx, idx + query.length));
    const after = escapeHtml(text.substring(idx + query.length));
    return `${before}<mark class="search-match">${match}</mark>${after}`;
}

function extractSearchSnippet(plainText, query) {
    if (!plainText || !query) return '';
    const normText = plainText.normalize('NFC').toLowerCase();
    const normQ = query.normalize('NFC').toLowerCase();
    const idx = normText.indexOf(normQ);
    if (idx === -1) {
        const preview = plainText.trim().substring(0, 80);
        return preview ? escapeHtml(preview) + (plainText.length > 80 ? '...' : '') : '';
    }

    const start = Math.max(0, idx - 25);
    const end = Math.min(plainText.length, idx + query.length + 50);
    const prefix = start > 0 ? '...' : '';
    const suffix = end < plainText.length ? '...' : '';

    const before = escapeHtml(plainText.substring(start, idx));
    const match = escapeHtml(plainText.substring(idx, idx + query.length));
    const after = escapeHtml(plainText.substring(idx + query.length, end));

    return `${prefix}${before}<mark class="search-match">${match}</mark>${after}${suffix}`;
}

function flushActiveNoteToMemory() {
    if (state.activeNodeId) {
        const node = state.nodes.get(state.activeNodeId);
        if (node) {
            if (noteTitleInput) node.title = noteTitleInput.value;
            if (noteEditor) node.content = noteEditor.innerHTML;
            if (noteTagsInput) node.tags = noteTagsInput.value;
        }
    }
}

function performGlobalSearch(query) {
    flushActiveNoteToMemory();
    state.searchQuery = query;
    renderTree();

    const dropdown = document.getElementById('search-results-dropdown');
    const list = document.getElementById('search-results-list');
    const countEl = document.getElementById('search-results-count');
    if (!dropdown || !list) return;

    const trimmed = (query || '').trim();
    if (!trimmed) {
        dropdown.style.display = 'none';
        list.innerHTML = '';
        selectedSearchIndex = -1;
        return;
    }

    const q = normalizeQuery(trimmed);
    const matches = [];

    for (const node of state.nodes.values()) {
        const isLocked = !!(node.password_hash && !state.unlockedNotes.has(node.id));
        const titleMatch = normalizeQuery(node.title).includes(q);
        const tagsMatch = node.tags && normalizeQuery(node.tags).includes(q);
        const plainContent = isLocked ? '' : stripHtml(node.content);
        const contentMatch = !isLocked && normalizeQuery(plainContent).includes(q);

        if (titleMatch || tagsMatch || contentMatch) {
            let score = 0;
            if (titleMatch) score += 100;
            if (tagsMatch) score += 50;
            if (contentMatch) score += 25;
            matches.push({
                node,
                plainContent,
                titleMatch,
                tagsMatch,
                contentMatch,
                score
            });
        }
    }

    matches.sort((a, b) => b.score - a.score);

    dropdown.style.display = 'flex';
    selectedSearchIndex = matches.length > 0 ? 0 : -1;

    if (matches.length === 0) {
        countEl.textContent = 'No Matches';
        list.innerHTML = `<div class="search-no-results">No notes or nodes found matching "<strong>${escapeHtml(trimmed)}</strong>"</div>`;
        return;
    }

    countEl.textContent = `Found in ${matches.length} note${matches.length === 1 ? '' : 's'}`;
    list.innerHTML = '';

    matches.forEach((item, index) => {
        const row = document.createElement('div');
        row.className = `search-result-item ${index === 0 ? 'selected' : ''}`;
        row.dataset.nodeId = item.node.id;
        row.dataset.index = index;

        const pathStr = getNodePathString(item.node.id);
        const highlightedTitle = highlightMatchInText(item.node.title || 'Untitled Note', trimmed);
        const snippetHtml = extractSearchSnippet(item.plainContent, trimmed);

        row.innerHTML = `
            <div class="search-result-top">
                <span class="search-result-icon">${getNodeIconSvg(item.node.icon, item.node.color, item.node.is_folder || item.node.icon === 'folder', false, 14)}</span>
                <span class="search-result-title">${highlightedTitle}</span>
                <span class="search-result-path">${escapeHtml(pathStr)}</span>
            </div>
            ${snippetHtml ? `<div class="search-result-snippet">${snippetHtml}</div>` : ''}
        `;

        row.onmousedown = (e) => {
            e.preventDefault();
            selectNode(item.node.id);
            closeGlobalSearchDropdown();
            highlightSearchMatchInEditor(trimmed);
        };

        list.appendChild(row);
    });
}

function updateSelectedSearchItem(items) {
    items.forEach((it, idx) => {
        if (idx === selectedSearchIndex) {
            it.classList.add('selected');
            it.scrollIntoView({ block: 'nearest' });
        } else {
            it.classList.remove('selected');
        }
    });
}

function closeGlobalSearchDropdown() {
    const dropdown = document.getElementById('search-results-dropdown');
    if (dropdown) dropdown.style.display = 'none';
    selectedSearchIndex = -1;
}

function highlightSearchMatchInEditor(query) {
    if (!query) return;
    if (window.find) {
        setTimeout(() => {
            try {
                window.find(query, false, false, true, false, false, false);
            } catch (e) {}
        }, 120);
    }
}

// --- Tree Hierarchy Rendering ---
let draggedTreeNodeId = null;
let isTreeDragActive = false;
let pendingTreeRender = false;
let pointerDragState = null;
let suppressNextTreeClick = false;

function clearTreeDragIndicators() {
    document.querySelectorAll('.tree-node.dragging, .tree-node.drag-over-top, .tree-node.drag-over-bottom, .tree-node.drag-over-inside').forEach(el => {
        el.classList.remove('dragging', 'drag-over-top', 'drag-over-bottom', 'drag-over-inside');
    });
    if (treeContainer) treeContainer.classList.remove('drag-over-root');
}

function finishTreeDragSession() {
    draggedTreeNodeId = null;
    isTreeDragActive = false;
    clearTreeDragIndicators();
    if (pointerDragState) {
        if (pointerDragState.timer) clearTimeout(pointerDragState.timer);
        if (pointerDragState.ghostEl) pointerDragState.ghostEl.remove();
        if (pointerDragState.onMove) document.removeEventListener('mousemove', pointerDragState.onMove);
        if (pointerDragState.onUp) document.removeEventListener('mouseup', pointerDragState.onUp);
        pointerDragState = null;
    }
    if (pendingTreeRender) {
        pendingTreeRender = false;
        renderTree();
    }
}

function beginTreeDragVisual(item, node, clientX, clientY) {
    draggedTreeNodeId = node.id;
    isTreeDragActive = true;
    item.classList.add('dragging');
    const ghost = document.createElement('div');
    ghost.className = 'tree-drag-ghost';
    ghost.textContent = node.title || 'Untitled Note';
    ghost.style.left = `${clientX + 12}px`;
    ghost.style.top = `${clientY - 16}px`;
    document.body.appendChild(ghost);
    return ghost;
}

function updateTreeDragTargetAt(clientX, clientY) {
    if (!pointerDragState) return;
    if (pointerDragState.ghostEl) {
        pointerDragState.ghostEl.style.left = `${clientX + 12}px`;
        pointerDragState.ghostEl.style.top = `${clientY - 16}px`;
    }
    const sourceId = pointerDragState.sourceId;
    const hit = document.elementFromPoint(clientX, clientY);
    const targetEl = hit ? hit.closest('.tree-node') : null;
    if (targetEl && targetEl.dataset.id && targetEl.dataset.id !== sourceId) {
        const targetId = targetEl.dataset.id;
        if (!isDescendantNode(targetId, sourceId)) {
            const targetNode = state.nodes.get(targetId);
            const dz = computeTreeDropZone(targetEl, clientY, targetNode);
            pointerDragState.targetId = targetId;
            pointerDragState.dropZone = dz;
            applyTreeDropHighlight(targetEl, dz);
            return;
        }
    }
    if (hit && treeContainer && treeContainer.contains(hit) && !targetEl) {
        pointerDragState.targetId = null;
        pointerDragState.dropZone = 'root';
        clearTreeDragIndicators();
        treeContainer.classList.add('drag-over-root');
    } else {
        pointerDragState.targetId = null;
        pointerDragState.dropZone = null;
        clearTreeDragIndicators();
    }
}

function computeTreeDropZone(itemEl, clientY, targetNode) {
    const rect = itemEl.getBoundingClientRect();
    const relY = clientY - rect.top;
    const ratio = rect.height > 0 ? relY / rect.height : 0.5;
    const isFolder = !!(targetNode && (targetNode.is_folder || targetNode.icon === 'folder'));
    const topThreshold = isFolder ? 0.25 : 0.35;
    const bottomThreshold = isFolder ? 0.75 : 0.65;
    if (ratio < topThreshold) return 'before';
    if (ratio > bottomThreshold) return 'after';
    return 'inside';
}

function applyTreeDropHighlight(itemEl, dropZone) {
    clearTreeDragIndicators();
    if (!itemEl) return;
    if (dropZone === 'before') itemEl.classList.add('drag-over-top');
    else if (dropZone === 'after') itemEl.classList.add('drag-over-bottom');
    else itemEl.classList.add('drag-over-inside');
}

function isDescendantNode(possibleDescendantId, ancestorId) {
    let cur = state.nodes.get(possibleDescendantId);
    while (cur && cur.parent_id) {
        if (cur.parent_id === ancestorId) return true;
        cur = state.nodes.get(cur.parent_id);
    }
    return false;
}

function moveTreeNodeByDrop(sourceId, targetId, dropZone) {
    if (!sourceId || !state.nodes.has(sourceId)) return;
    if (sourceId === targetId) return;
    if (targetId && isDescendantNode(targetId, sourceId)) {
        showToast('Cannot move a folder into its own sub-item.', 'warning');
        return;
    }

    const sourceNode = state.nodes.get(sourceId);
    const oldParentId = sourceNode.parent_id || null;
    let newParentId = null;

    if (dropZone === 'root') {
        newParentId = null;
    } else if (dropZone === 'inside') {
        if (!targetId || !state.nodes.has(targetId)) return;
        newParentId = targetId;
    } else {
        const targetNode = targetId ? state.nodes.get(targetId) : null;
        if (!targetNode) return;
        newParentId = targetNode.parent_id || null;
        if (!!sourceNode.is_pinned !== !!targetNode.is_pinned && oldParentId === newParentId) {
            showToast('Pinned notes stay at the top. Pin/unpin a note to move between groups.', 'info');
            return;
        }
    }

    sourceNode.parent_id = newParentId;
    sourceNode.updated_at = Date.now();

    const sortSiblings = (a, b) => {
        const aPinned = a.is_pinned ? 1 : 0;
        const bPinned = b.is_pinned ? 1 : 0;
        if (aPinned !== bPinned) return bPinned - aPinned;
        return (Number(a.position) || 0) - (Number(b.position) || 0);
    };

    const newSiblings = Array.from(state.nodes.values())
        .filter(n => (n.parent_id || null) === newParentId && n.id !== sourceId)
        .sort(sortSiblings);

    if (dropZone === 'before' || dropZone === 'after') {
        const targetIdx = newSiblings.findIndex(n => n.id === targetId);
        if (targetIdx !== -1) {
            const insertIdx = dropZone === 'before' ? targetIdx : targetIdx + 1;
            newSiblings.splice(insertIdx, 0, sourceNode);
        } else {
            newSiblings.push(sourceNode);
        }
    } else {
        newSiblings.push(sourceNode);
    }

    newSiblings.forEach((n, idx) => {
        if (n.id === sourceId || n.position !== idx) {
            n.position = idx;
            sendDeltaPatch(n.id, { parent_id: n.parent_id || null, position: n.position });
        }
    });

    if (oldParentId !== newParentId) {
        const oldSiblings = Array.from(state.nodes.values())
            .filter(n => (n.parent_id || null) === oldParentId)
            .sort(sortSiblings);
        oldSiblings.forEach((n, idx) => {
            if (n.position !== idx) {
                n.position = idx;
                sendDeltaPatch(n.id, { position: n.position });
            }
        });
    }

    if (dropZone === 'inside' && targetId) {
        state.expandedNodes.add(targetId);
        localStorage.setItem('cybernote_expanded', JSON.stringify(Array.from(state.expandedNodes)));
    }

    saveLocalNodesBackup();
    renderTree();
    scheduleDriveAutoBackup();
    scheduleManifestUploadToDrive();
    scheduleGitHubAutoSync();
}

function renderTree() {
    if (isTreeDragActive) {
        pendingTreeRender = true;
        return;
    }
    treeContainer.innerHTML = '';

    const childrenMap = new Map();
    for (const node of state.nodes.values()) {
        const pId = node.parent_id || '__root__';
        if (!childrenMap.has(pId)) childrenMap.set(pId, []);
        childrenMap.get(pId).push(node);
    }

    for (const list of childrenMap.values()) {
        list.sort((a, b) => {
            const aPinned = a.is_pinned ? 1 : 0;
            const bPinned = b.is_pinned ? 1 : 0;
            if (aPinned !== bPinned) return bPinned - aPinned;
            return (Number(a.position) || 0) - (Number(b.position) || 0);
        });
    }

    function buildBranch(parentId, container) {
        const children = childrenMap.get(parentId || '__root__') || [];
        for (const node of children) {
            if (state.searchQuery) {
                const match = nodeMatchesQuery(node, state.searchQuery);
                if (!match && !hasMatchingDescendant(node.id)) continue;
            }

            const hasKids = (childrenMap.get(node.id) || []).length > 0;
            const isExpanded = state.expandedNodes.has(node.id) || (!!state.searchQuery && hasMatchingDescendant(node.id));

            const wrapper = document.createElement('div');
            wrapper.className = 'tree-node-wrapper';

            const item = document.createElement('div');
            item.className = `tree-node ${state.activeNodeId === node.id ? 'active' : ''} ${node.is_pinned ? 'pinned' : ''}`;
            item.dataset.id = node.id;

            // Expand arrow (Modern Chevron SVG)
            const arrow = document.createElement('span');
            arrow.className = `tree-arrow ${hasKids ? (isExpanded ? 'expanded' : '') : 'empty'}`;
            if (hasKids) {
                arrow.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`;
            } else {
                arrow.innerHTML = '';
            }
            arrow.onclick = (e) => {
                e.stopPropagation();
                if (hasKids) toggleNodeExpand(node.id);
            };

            // Vector SVG Icon
            const icon = document.createElement('span');
            icon.className = 'tree-icon';
            const isFolderNode = node.is_folder || node.icon === 'folder';
            icon.innerHTML = getNodeIconSvg(node.icon, node.color, isFolderNode, isExpanded, 15);

            // Title Label with matching highlight
            const label = document.createElement('span');
            label.className = 'tree-label';
            if (state.searchQuery) {
                const q = normalizeQuery(state.searchQuery);
                const titleMatched = normalizeQuery(node.title).includes(q);
                if (titleMatched) {
                    label.innerHTML = highlightMatchInText(node.title || 'Untitled Note', state.searchQuery);
                } else {
                    label.textContent = node.title || 'Untitled Note';
                    if (nodeMatchesQuery(node, state.searchQuery)) {
                        const contentBadge = document.createElement('span');
                        contentBadge.className = 'tree-content-match-badge';
                        contentBadge.textContent = 'text';
                        contentBadge.title = 'Matched in note content';
                        label.appendChild(contentBadge);
                    }
                }
            } else {
                label.textContent = node.title || 'Untitled Note';
            }
            if (node.color) label.style.color = node.color;

            // Read-Only badge if read-only
            let lockBadge = null;
            if (node.is_readonly) {
                lockBadge = document.createElement('span');
                lockBadge.className = 'tree-lock-badge';
                lockBadge.title = 'Read-Only (Click to make editable)';
                lockBadge.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
                lockBadge.onclick = (e) => {
                    e.stopPropagation();
                    toggleReadOnlyMode(node.id);
                };
            }

            // Password lock badge if password protected (Hidden Preview)
            let passwordBadge = null;
            if (node.password_hash) {
                const isUnlocked = state.unlockedNotes.has(node.id);
                passwordBadge = document.createElement('span');
                passwordBadge.className = 'tree-password-badge';
                passwordBadge.title = isUnlocked ? 'Content Unlocked (Click to Lock)' : 'Hidden / Password Protected (Click to Unlock)';
                passwordBadge.innerHTML = isUnlocked
                    ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a6e3a1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
                    : `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f9e2af" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
                passwordBadge.onclick = (e) => {
                    e.stopPropagation();
                    openPasswordLockModal(node.id);
                };
            }

            // Pin badge if pinned
            let pinBadge = null;
            if (node.is_pinned) {
                pinBadge = document.createElement('span');
                pinBadge.className = 'tree-pin-badge';
                pinBadge.title = 'Pinned Note';
                pinBadge.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.89A2 2 0 0 1 15 10.76V6h1a1 1 0 0 0 0-2H8a1 1 0 0 0 0 2h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.89A2 2 0 0 0 5 15.24Z"/></svg>`;
            }

            // Quick Actions
            const actions = document.createElement('div');
            actions.className = 'tree-actions';
            actions.innerHTML = `
                <button class="tree-btn" title="Add Sub-Note" onclick="event.stopPropagation(); createSubNode('${node.id}', 'note')">+</button>
                <button class="tree-btn" title="More Options" onclick="event.stopPropagation(); openTreeContextMenu(event, '${node.id}')">⋮</button>
                <button class="tree-btn" title="Delete" onclick="event.stopPropagation(); deleteNode('${node.id}')">✕</button>
            `;

            item.appendChild(arrow);
            item.appendChild(icon);
            item.appendChild(label);
            if (lockBadge) item.appendChild(lockBadge);
            if (passwordBadge) item.appendChild(passwordBadge);
            if (pinBadge) item.appendChild(pinBadge);
            item.appendChild(actions);

            item.dataset.id = node.id;
            item.draggable = false;

            // Unified Mouse Drag & Drop (starts after 6px drag, never interferes with normal click)
            item.addEventListener('mousedown', (e) => {
                if (e.button !== 0) return;
                const evtTarget = e.target && e.target.nodeType === 1 ? e.target : e.target?.parentElement;
                if (evtTarget && evtTarget.closest('.tree-btn, .tree-arrow, .tree-lock-badge, .tree-password-badge')) return;
                finishTreeDragSession();
                const startX = e.clientX;
                const startY = e.clientY;
                const stateObj = {
                    sourceId: node.id,
                    startX,
                    startY,
                    active: false,
                    targetId: null,
                    dropZone: null,
                    ghostEl: null,
                    timer: null,
                    onMove: null,
                    onUp: null
                };
                stateObj.onMove = (ev) => {
                    if (pointerDragState !== stateObj) return;
                    if (!stateObj.active) {
                        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return;
                        stateObj.active = true;
                        suppressNextTreeClick = true;
                        stateObj.ghostEl = beginTreeDragVisual(item, node, ev.clientX, ev.clientY);
                    }
                    ev.preventDefault();
                    updateTreeDragTargetAt(ev.clientX, ev.clientY);
                };
                stateObj.onUp = () => {
                    if (pointerDragState !== stateObj) return;
                    const { active, sourceId, targetId, dropZone } = stateObj;
                    finishTreeDragSession();
                    if (active) {
                        setTimeout(() => { suppressNextTreeClick = false; }, 60);
                        if (dropZone) moveTreeNodeByDrop(sourceId, targetId, dropZone);
                    }
                };
                pointerDragState = stateObj;
                document.addEventListener('mousemove', stateObj.onMove);
                document.addEventListener('mouseup', stateObj.onUp);
            });

            // Unified Touch Long-Press Drag & Drop
            item.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) return;
                const evtTarget = e.target && e.target.nodeType === 1 ? e.target : e.target?.parentElement;
                if (evtTarget && evtTarget.closest('.tree-btn, .tree-arrow, .tree-lock-badge, .tree-password-badge')) return;
                finishTreeDragSession();
                const t = e.touches[0];
                const startX = t.clientX;
                const startY = t.clientY;
                const stateObj = {
                    sourceId: node.id,
                    startX,
                    startY,
                    active: false,
                    targetId: null,
                    dropZone: null,
                    ghostEl: null,
                    timer: null
                };
                stateObj.timer = setTimeout(() => {
                    if (pointerDragState !== stateObj) return;
                    stateObj.active = true;
                    suppressNextTreeClick = true;
                    stateObj.ghostEl = beginTreeDragVisual(item, node, startX, startY);
                    if (navigator.vibrate) try { navigator.vibrate(25); } catch (err) {}
                }, 260);
                pointerDragState = stateObj;
            }, { passive: true });
            item.addEventListener('touchmove', (e) => {
                if (!pointerDragState || pointerDragState.sourceId !== node.id || e.touches.length !== 1) return;
                const t = e.touches[0];
                if (!pointerDragState.active) {
                    if (Math.hypot(t.clientX - pointerDragState.startX, t.clientY - pointerDragState.startY) > 8) {
                        finishTreeDragSession();
                    }
                    return;
                }
                e.preventDefault();
                updateTreeDragTargetAt(t.clientX, t.clientY);
            }, { passive: false });
            item.addEventListener('touchend', () => {
                if (!pointerDragState || pointerDragState.sourceId !== node.id) return;
                const { active, sourceId, targetId, dropZone } = pointerDragState;
                finishTreeDragSession();
                if (active) {
                    setTimeout(() => { suppressNextTreeClick = false; }, 60);
                    if (dropZone) moveTreeNodeByDrop(sourceId, targetId, dropZone);
                }
            });
            item.addEventListener('touchcancel', () => {
                if (pointerDragState && pointerDragState.sourceId === node.id) {
                    finishTreeDragSession();
                }
            });
            item.onclick = () => {
                if (suppressNextTreeClick) {
                    suppressNextTreeClick = false;
                    return;
                }
                selectNode(node.id);
            };
            item.oncontextmenu = (e) => {
                e.preventDefault();
                e.stopPropagation();
                openTreeContextMenu(e, node.id);
            };

            wrapper.appendChild(item);

            if (hasKids) {
                const childrenContainer = document.createElement('div');
                childrenContainer.className = `tree-children ${isExpanded ? '' : 'collapsed'}`;
                buildBranch(node.id, childrenContainer);
                wrapper.appendChild(childrenContainer);
            }

            container.appendChild(wrapper);
        }
    }

    function hasMatchingDescendant(id) {
        const kids = childrenMap.get(id) || [];
        for (const k of kids) {
            if (nodeMatchesQuery(k, state.searchQuery)) return true;
            if (hasMatchingDescendant(k.id)) return true;
        }
        return false;
    }

    buildBranch(null, treeContainer);

    if (state.nodes.size === 0) {
        const emptyDiv = document.createElement('div');
        emptyDiv.className = 'tree-empty-state';
        emptyDiv.style.cssText = 'padding: 30px 16px; text-align: center; color: var(--text-muted); font-size: 0.82rem; line-height: 1.5;';
        if (!state.googleAccessToken) {
            emptyDiv.innerHTML = `
                <div style="margin-bottom: 10px; opacity: 0.5;">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </div>
                <div style="font-weight: 600; color: var(--text-secondary); margin-bottom: 4px;">No Notes Loaded</div>
                <div>Sign in with Google to load your cloud notes, or click <b>+ Note</b> to start writing.</div>
            `;
        } else {
            emptyDiv.innerHTML = `
                <div style="margin-bottom: 10px; opacity: 0.5;">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                </div>
                <div style="font-weight: 600; color: var(--text-secondary); margin-bottom: 4px;">Notebook Empty</div>
                <div>Click <b>+ Note</b> to create your first note in Google Drive.</div>
            `;
        }
        treeContainer.appendChild(emptyDiv);
    }

    // Update All Notes count badge in sidebar
    const allNotesCountEl = document.getElementById('sidebar-all-notes-count');
    if (allNotesCountEl) {
        allNotesCountEl.textContent = state.nodes.size;
    }

    // Refresh Folder Explorer view if active node is a folder
    if (state.activeNodeId) {
        const activeNode = state.nodes.get(state.activeNodeId);
        if (activeNode && (activeNode.is_folder || activeNode.icon === 'folder')) {
            renderFolderExplorerView(state.activeNodeId);
        }
    }

    const sidebarEl = document.getElementById('sidebar');
    if (sidebarEl) {
        sidebarEl.oncontextmenu = (e) => {
            if (e.target.closest('button.icon-btn-small')) return;
            e.preventDefault();
            const nodeEl = e.target.closest('.tree-node');
            if (nodeEl && nodeEl.dataset.id) {
                openTreeContextMenu(e, nodeEl.dataset.id);
            } else {
                openTreeContextMenu(e, null);
            }
        };
    }
}

function toggleNodeExpand(id) {
    if (state.expandedNodes.has(id)) {
        state.expandedNodes.delete(id);
    } else {
        state.expandedNodes.add(id);
    }
    localStorage.setItem('cybernote_expanded', JSON.stringify(Array.from(state.expandedNodes)));
    renderTree();
}

function expandAll() {
    for (const id of state.nodes.keys()) state.expandedNodes.add(id);
    localStorage.setItem('cybernote_expanded', JSON.stringify(Array.from(state.expandedNodes)));
    renderTree();
}

function collapseAll() {
    state.expandedNodes.clear();
    localStorage.setItem('cybernote_expanded', JSON.stringify([]));
    renderTree();
}

// --- Node Pinning & Renaming ---
function togglePinActiveNode() {
    if (!state.activeNodeId || !state.nodes.has(state.activeNodeId)) return;
    togglePinNode(state.activeNodeId);
}

function togglePinNode(nodeId) {
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);
    const newPinned = node.is_pinned ? 0 : 1;
    node.is_pinned = newPinned;
    if (state.activeNodeId === nodeId) {
        updatePinButtonUI(newPinned);
    }
    sendDeltaPatch(nodeId, { is_pinned: newPinned });
    renderTree();
    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
}

function updatePinButtonUI() {}

function renameActiveNode() {
    if (state.isReadOnly) return;
    if (noteTitleInput) {
        noteTitleInput.focus();
        noteTitleInput.select();
        noteTitleInput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// --- Tree Right-Click Context Menu ---
let activeContextMenuNodeId = null;

function openTreeContextMenu(e, nodeId) {
    closeTreeContextMenu();
    const menu = document.getElementById('tree-context-menu');
    if (!menu) return;

    if (nodeId && state.nodes.has(nodeId)) {
        selectNode(nodeId);
    }

    const targetId = nodeId || null;
    activeContextMenuNodeId = targetId;

    const ctxNewRoot = document.getElementById('ctx-new-root');
    const ctxNewFolder = document.getElementById('ctx-new-folder');
    const ctxSubnode = document.getElementById('ctx-subnode');
    const ctxSubfolder = document.getElementById('ctx-subfolder');
    const ctxDivider1 = document.getElementById('ctx-divider-1');
    const ctxPin = document.getElementById('ctx-pin');
    const ctxRename = document.getElementById('ctx-rename');
    const ctxColor = document.getElementById('ctx-color');
    const ctxIcon = document.getElementById('ctx-icon');
    const ctxDuplicate = document.getElementById('ctx-duplicate');
    const ctxReadonly = document.getElementById('ctx-readonly');
    const ctxExpandAll = document.getElementById('ctx-expand-all');
    const ctxCollapseAll = document.getElementById('ctx-collapse-all');
    const ctxDivider2 = document.getElementById('ctx-divider-2');
    const ctxDelete = document.getElementById('ctx-delete');

    if (targetId && state.nodes.has(targetId)) {
        const node = state.nodes.get(targetId);
        const isPinned = !!node.is_pinned;
        const isReadOnly = !!node.is_readonly;

        if (ctxPin) {
            const pinText = document.getElementById('ctx-pin-text');
            if (pinText) pinText.textContent = isPinned ? 'Unpin Note' : 'Pin to Top';
            ctxPin.style.display = 'flex';
        }

        if (ctxReadonly) {
            const readonlyText = document.getElementById('ctx-readonly-text');
            if (readonlyText) readonlyText.textContent = isReadOnly ? 'Disable Read-Only' : 'Read Only';
            const readonlySvg = document.getElementById('ctx-readonly-svg');
            if (readonlySvg) {
                readonlySvg.innerHTML = isReadOnly 
                    ? `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>`
                    : `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
            }
            ctxReadonly.style.display = 'flex';
        }

        const ctxPasswordLock = document.getElementById('ctx-password-lock');
        if (ctxPasswordLock) {
            const pwdText = document.getElementById('ctx-password-lock-text');
            if (pwdText) {
                if (node.password_hash) {
                    const isUnlocked = state.unlockedNotes.has(node.id);
                    pwdText.textContent = isUnlocked ? 'Note Lock (Lock / Edit)' : 'Note Lock (Unlock / Edit)';
                } else {
                    pwdText.textContent = 'Note Lock (Password)';
                }
            }
            ctxPasswordLock.style.display = 'flex';
        }

        if (ctxNewRoot) ctxNewRoot.style.display = 'flex';
        if (ctxNewFolder) ctxNewFolder.style.display = 'flex';
        if (ctxSubnode) ctxSubnode.style.display = 'flex';
        if (ctxSubfolder) ctxSubfolder.style.display = 'flex';
        if (ctxDivider1) ctxDivider1.style.display = 'block';
        if (ctxRename) ctxRename.style.display = 'flex';
        if (ctxColor) ctxColor.style.display = 'flex';
        if (ctxIcon) ctxIcon.style.display = 'flex';
        if (ctxDuplicate) ctxDuplicate.style.display = 'flex';
        if (ctxExpandAll) ctxExpandAll.style.display = 'none';
        if (ctxCollapseAll) ctxCollapseAll.style.display = 'none';
        if (ctxDivider2) ctxDivider2.style.display = 'block';
        if (ctxDelete) ctxDelete.style.display = 'flex';
    } else {
        // No node targeted (empty tree or no active note)
        if (ctxNewRoot) ctxNewRoot.style.display = 'flex';
        if (ctxNewFolder) ctxNewFolder.style.display = 'flex';
        if (ctxSubnode) ctxSubnode.style.display = 'none';
        if (ctxSubfolder) ctxSubfolder.style.display = 'none';
        if (ctxDivider1) ctxDivider1.style.display = 'block';
        if (ctxPin) ctxPin.style.display = 'none';
        if (ctxRename) ctxRename.style.display = 'none';
        if (ctxColor) ctxColor.style.display = 'none';
        if (ctxIcon) ctxIcon.style.display = 'none';
        if (ctxDuplicate) ctxDuplicate.style.display = 'none';
        if (ctxReadonly) ctxReadonly.style.display = 'none';
        const ctxPasswordLock = document.getElementById('ctx-password-lock');
        if (ctxPasswordLock) ctxPasswordLock.style.display = 'none';
        if (ctxExpandAll) ctxExpandAll.style.display = 'flex';
        if (ctxCollapseAll) ctxCollapseAll.style.display = 'flex';
        if (ctxDivider2) ctxDivider2.style.display = 'none';
        if (ctxDelete) ctxDelete.style.display = 'none';
    }

    // Position menu with window boundary checks
    menu.style.display = 'flex';
    const menuWidth = 200;
    const menuHeight = 380;
    let x = e.clientX;
    let y = e.clientY;

    if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth - 12;
    if (y + menuHeight > window.innerHeight) y = window.innerHeight - menuHeight - 12;

    menu.style.left = `${Math.max(10, x)}px`;
    menu.style.top = `${Math.max(10, y)}px`;
}

function closeTreeContextMenu() {
    const menu = document.getElementById('tree-context-menu');
    if (menu) menu.style.display = 'none';
    activeContextMenuNodeId = null;
}

// --- All Notes View (Google Keep Style Dashboard) ---
function hexToRgba(hex, alpha = 0.15) {
    if (!hex) return '';
    let c = hex.replace('#', '');
    if (c.length === 3) {
        c = c.split('').map(x => x + x).join('');
    }
    if (c.length === 6) {
        const num = parseInt(c, 16);
        const r = (num >> 16) & 255;
        const g = (num >> 8) & 255;
        const b = num & 255;
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return hex;
}

function isAllNotesViewActive() {
    const allNotesView = document.getElementById('all-notes-view');
    return allNotesView && allNotesView.style.display !== 'none';
}

function showAllNotesView() {
    hideFloatingToolbars();
    const allNotesView = document.getElementById('all-notes-view');
    const trashView = document.getElementById('trash-view');
    const noteView = document.getElementById('note-view');
    const noNoteSelected = document.getElementById('no-note-selected');
    const navAllNotes = document.getElementById('nav-all-notes');
    const navTrash = document.getElementById('nav-trash');

    if (!allNotesView) return;

    allNotesView.style.display = 'flex';
    if (trashView) trashView.style.display = 'none';
    if (noteView) noteView.style.display = 'none';
    if (noNoteSelected) noNoteSelected.style.display = 'none';

    if (navAllNotes) navAllNotes.classList.add('active');
    if (navTrash) navTrash.classList.remove('active');

    // Deselect active tree node styling in sidebar
    document.querySelectorAll('.tree-node.active').forEach(el => el.classList.remove('active'));

    state.activeNodeId = null;
    localStorage.setItem('cybernote_active', '__all_notes__');

    if (footerPath) footerPath.textContent = 'View: All Notes (Favorites & Nodes)';
    if (footerStats) footerStats.textContent = `${state.nodes.size} notes total`;

    if (window.innerWidth <= 768) {
        document.getElementById('sidebar')?.classList.remove('open');
        document.getElementById('mobile-sidebar-backdrop')?.classList.remove('open');
    }

    renderAllNotesView();
}

function renderAllNotesView() {
    const pinnedSection = document.getElementById('keep-section-pinned');
    const pinnedGrid = document.getElementById('keep-grid-pinned');
    const pinnedBadge = document.getElementById('pinned-notes-count');

    const othersSection = document.getElementById('keep-section-others');
    const othersGrid = document.getElementById('keep-grid-others');
    const othersBadge = document.getElementById('others-notes-count');

    const statsSubtitle = document.getElementById('all-notes-stats-subtitle');
    const sidebarCount = document.getElementById('sidebar-all-notes-count');

    if (!pinnedGrid || !othersGrid) return;

    pinnedGrid.innerHTML = '';
    othersGrid.innerHTML = '';

    const allNodes = Array.from(state.nodes.values());
    if (sidebarCount) sidebarCount.textContent = allNodes.length;

    const pinnedNodes = allNodes.filter(n => !!n.is_pinned);
    const otherNodes = allNodes.filter(n => !n.is_pinned);

    // Sort by updated_at descending (latest first)
    pinnedNodes.sort((a, b) => new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0));
    otherNodes.sort((a, b) => new Date(b.updated_at || b.created_at || 0) - new Date(a.updated_at || a.created_at || 0));

    if (pinnedBadge) pinnedBadge.textContent = pinnedNodes.length;
    if (othersBadge) othersBadge.textContent = otherNodes.length;

    if (statsSubtitle) {
        statsSubtitle.textContent = `${allNodes.length} notes total • ${pinnedNodes.length} favorites / pinned • ${otherNodes.length} other notes`;
    }

    // Toggle pinned section visibility based on whether pinned nodes exist
    if (pinnedSection) {
        pinnedSection.style.display = pinnedNodes.length > 0 ? 'block' : 'none';
    }

    if (pinnedNodes.length > 0) {
        pinnedNodes.forEach(node => {
            pinnedGrid.appendChild(createKeepCard(node));
        });
    }

    if (otherNodes.length > 0) {
        otherNodes.forEach(node => {
            othersGrid.appendChild(createKeepCard(node));
        });
    } else if (pinnedNodes.length === 0) {
        const isSignedOut = localStorage.getItem('cybernote_logged_out') === '1' && !isUserSignedIn();
        // Empty state when user has zero notes
        othersGrid.innerHTML = isSignedOut ? `
            <div class="keep-empty-state">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted);opacity:0.6;">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <div style="font-weight:600;font-size:1rem;color:var(--text-primary);">Signed Out</div>
                <div style="font-size:0.82rem;color:var(--text-muted);">Your Google Drive session has ended. Sign in with Google to view and sync your notes.</div>
                <button class="btn btn-primary btn-sm" onclick="requestGoogleLogin()">Sign in with Google</button>
            </div>
        ` : `
            <div class="keep-empty-state">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="color:var(--text-muted);opacity:0.6;">
                    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
                </svg>
                <div style="font-weight:600;font-size:1rem;color:var(--text-primary);">No notes yet</div>
                <div style="font-size:0.82rem;color:var(--text-muted);">Create your first note to see it here in Google Keep style.</div>
                <button class="btn btn-primary btn-sm" onclick="createNewRootNode()">+ Create Note</button>
            </div>
        `;
    }
}

function createKeepCard(node) {
    const card = document.createElement('div');
    card.className = `keep-card ${node.is_pinned ? 'is-pinned' : ''}`;
    card.dataset.id = node.id;

    if (node.color) {
        card.style.backgroundColor = hexToRgba(node.color, 0.12);
        card.style.borderColor = hexToRgba(node.color, 0.38);
    }

    // Header: Icon + Title + Pin Button
    const header = document.createElement('div');
    header.className = 'keep-card-header';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'keep-card-title-group';

    const iconSpan = document.createElement('span');
    iconSpan.className = 'keep-card-icon';
    const isFolder = node.is_folder || node.icon === 'folder';
    iconSpan.innerHTML = getNodeIconSvg(node.icon, node.color, isFolder, false, 16);

    const titleSpan = document.createElement('div');
    titleSpan.className = 'keep-card-title';
    titleSpan.textContent = node.title || 'Untitled Note';
    if (node.color) titleSpan.style.color = node.color;

    titleGroup.appendChild(iconSpan);
    titleGroup.appendChild(titleSpan);

    if (node.is_readonly) {
        const lockBadge = document.createElement('span');
        lockBadge.className = 'tree-lock-badge keep-card-lock-badge';
        lockBadge.title = 'Read-Only (Click to make editable)';
        lockBadge.style.display = 'inline-flex';
        lockBadge.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>Read Only</span>`;
        lockBadge.onclick = (e) => {
            e.stopPropagation();
            toggleReadOnlyMode(node.id);
        };
        titleGroup.appendChild(lockBadge);
    }

    if (node.password_hash) {
        const isUnlocked = state.unlockedNotes.has(node.id);
        const pwdBadge = document.createElement('span');
        pwdBadge.className = 'tree-password-badge keep-card-lock-badge';
        pwdBadge.title = isUnlocked ? 'Password Protected (Unlocked)' : 'Password Locked';
        pwdBadge.style.display = 'inline-flex';
        pwdBadge.innerHTML = isUnlocked
            ? `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#a6e3a1" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>Unlocked</span>`
            : `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#f9e2af" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg><span>Hidden</span>`;
        titleGroup.appendChild(pwdBadge);
    }

    const pinBtn = document.createElement('button');
    pinBtn.className = `keep-card-pin-btn ${node.is_pinned ? 'pinned' : ''}`;
    pinBtn.title = node.is_pinned ? 'Unpin note' : 'Pin to favorites';
    pinBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="${node.is_pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.89A2 2 0 0 1 15 10.76V6h1a1 1 0 0 0 0-2H8a1 1 0 0 0 0 2h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.89A2 2 0 0 0 5 15.24Z"/></svg>`;
    pinBtn.onclick = (e) => {
        e.stopPropagation();
        togglePinNode(node.id);
        renderAllNotesView();
    };

    header.appendChild(titleGroup);
    header.appendChild(pinBtn);
    card.appendChild(header);

    // Parent path if any
    const pathStr = getNodePathString(node.id);
    if (pathStr) {
        const pathEl = document.createElement('div');
        pathEl.className = 'keep-card-path';
        pathEl.textContent = `📁 ${pathStr}`;
        card.appendChild(pathEl);
    }

    // Snippet content
    const isLockedNote = !!(node.password_hash && !state.unlockedNotes.has(node.id));
    if (isLockedNote) {
        const contentEl = document.createElement('div');
        contentEl.className = 'keep-card-content';
        contentEl.style.fontStyle = 'italic';
        contentEl.style.opacity = '0.7';
        contentEl.textContent = '🔒 Password protected note (click to unlock)';
        card.appendChild(contentEl);
    } else {
        const plainText = stripHtml(node.content || '').trim();
        if (plainText) {
            const contentEl = document.createElement('div');
            contentEl.className = 'keep-card-content';
            contentEl.textContent = plainText;
            card.appendChild(contentEl);
        }
    }

    // Tags
    if (node.tags) {
        const tagList = node.tags.split(',').map(t => t.trim()).filter(Boolean);
        if (tagList.length > 0) {
            const tagsEl = document.createElement('div');
            tagsEl.className = 'keep-card-tags';
            tagList.forEach(t => {
                const tagChip = document.createElement('span');
                tagChip.className = 'keep-card-tag';
                tagChip.textContent = `#${t}`;
                tagsEl.appendChild(tagChip);
            });
            card.appendChild(tagsEl);
        }
    }

    // Footer with date and actions
    const footer = document.createElement('div');
    footer.className = 'keep-card-footer';

    const dateSpan = document.createElement('span');
    const dt = new Date(node.updated_at || node.created_at || Date.now());
    dateSpan.textContent = dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

    const actions = document.createElement('div');
    actions.className = 'keep-card-actions';

    const addSubBtn = document.createElement('button');
    addSubBtn.className = 'keep-card-btn-action';
    addSubBtn.title = 'Add Sub-Node';
    addSubBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
    addSubBtn.onclick = (e) => {
        e.stopPropagation();
        createSubNode(node.id);
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'keep-card-btn-action';
    delBtn.title = 'Delete Note';
    delBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    delBtn.onclick = async (e) => {
        e.stopPropagation();
        await deleteNode(node.id);
        renderAllNotesView();
    };

    actions.appendChild(addSubBtn);
    actions.appendChild(delBtn);

    footer.appendChild(dateSpan);
    footer.appendChild(actions);
    card.appendChild(footer);

    // Clicking card opens node in editor
    card.onclick = () => {
        selectNode(node.id);
    };

    return card;
}

// --- Folder Explorer View (Subfolders & Notes Grid) ---
function createFolderCard(folderNode) {
    const card = document.createElement('div');
    card.className = 'folder-card';
    card.setAttribute('data-id', folderNode.id);

    // Count direct children inside this subfolder
    let count = 0;
    for (const n of state.nodes.values()) {
        if (n.parent_id === folderNode.id) count++;
    }

    const main = document.createElement('div');
    main.className = 'folder-card-main';

    const iconSpan = document.createElement('span');
    iconSpan.className = 'folder-card-icon';
    iconSpan.innerHTML = getNodeIconSvg(folderNode.icon, folderNode.color, true, false, 20);

    const info = document.createElement('div');
    info.className = 'folder-card-info';

    const title = document.createElement('span');
    title.className = 'folder-card-title';
    title.textContent = folderNode.title || 'Untitled Folder';
    if (folderNode.color) title.style.color = folderNode.color;

    const sub = document.createElement('span');
    sub.className = 'folder-card-count';
    sub.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;

    info.appendChild(title);
    info.appendChild(sub);

    main.appendChild(iconSpan);
    main.appendChild(info);

    card.appendChild(main);

    // Card Action Buttons (Hover)
    const actions = document.createElement('div');
    actions.className = 'folder-card-actions';

    const addBtn = document.createElement('button');
    addBtn.className = 'icon-btn-small';
    addBtn.title = 'Add note inside';
    addBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
    addBtn.onclick = (e) => {
        e.stopPropagation();
        createSubNode(folderNode.id, 'note');
    };

    const delBtn = document.createElement('button');
    delBtn.className = 'icon-btn-small';
    delBtn.title = 'Delete folder';
    delBtn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`;
    delBtn.onclick = (e) => {
        e.stopPropagation();
        deleteNode(folderNode.id);
    };

    actions.appendChild(addBtn);
    actions.appendChild(delBtn);
    card.appendChild(actions);

    card.onclick = () => {
        selectNode(folderNode.id);
    };

    return card;
}

function renderFolderExplorerView(folderId) {
    const folderView = document.getElementById('folder-explorer-view');
    if (!folderView) return;
    const node = state.nodes.get(folderId);
    if (!node) return;

    const subfoldersGrid = document.getElementById('folder-subfolders-grid');
    const notesGrid = document.getElementById('folder-notes-grid');
    const emptyState = document.getElementById('folder-empty-state');
    const subfoldersSection = document.getElementById('folder-subfolders-section');
    const notesSection = document.getElementById('folder-notes-section');
    const itemsCountBadge = document.getElementById('folder-items-count');
    const subfoldersCountEl = document.getElementById('folder-subfolders-count');
    const notesCountEl = document.getElementById('folder-notes-count');

    if (!subfoldersGrid || !notesGrid) return;

    subfoldersGrid.innerHTML = '';
    notesGrid.innerHTML = '';

    // Collect children
    const children = [];
    for (const n of state.nodes.values()) {
        if (n.parent_id === folderId) {
            children.push(n);
        }
    }
    children.sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || (b.updated_at ?? 0) - (a.updated_at ?? 0));

    const subfolders = children.filter(c => c.is_folder || c.icon === 'folder');
    const notes = children.filter(c => !c.is_folder && c.icon !== 'folder');

    const totalItems = children.length;
    if (itemsCountBadge) {
        itemsCountBadge.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'items'} (${subfolders.length} ${subfolders.length === 1 ? 'folder' : 'folders'}, ${notes.length} ${notes.length === 1 ? 'note' : 'notes'})`;
    }

    if (totalItems === 0) {
        if (emptyState) emptyState.style.display = 'flex';
        if (subfoldersSection) subfoldersSection.style.display = 'none';
        if (notesSection) notesSection.style.display = 'none';
        return;
    }

    if (emptyState) emptyState.style.display = 'none';

    // Render Subfolders
    if (subfolders.length > 0) {
        if (subfoldersSection) subfoldersSection.style.display = 'block';
        if (subfoldersCountEl) subfoldersCountEl.textContent = subfolders.length;
        subfolders.forEach(sf => {
            const card = createFolderCard(sf);
            subfoldersGrid.appendChild(card);
        });
    } else {
        if (subfoldersSection) subfoldersSection.style.display = 'none';
    }

    // Render Notes
    if (notes.length > 0) {
        if (notesSection) notesSection.style.display = 'block';
        if (notesCountEl) notesCountEl.textContent = notes.length;
        notes.forEach(nt => {
            const card = createKeepCard(nt);
            notesGrid.appendChild(card);
        });
    } else {
        if (notesSection) notesSection.style.display = 'none';
    }
}

// --- Node Selection & In-Place Loading ---
function selectNode(id) {
    hideFloatingToolbars();

    const allNotesView = document.getElementById('all-notes-view');
    if (allNotesView) allNotesView.style.display = 'none';
    const trashView = document.getElementById('trash-view');
    if (trashView) trashView.style.display = 'none';
    const navAllNotes = document.getElementById('nav-all-notes');
    if (navAllNotes) navAllNotes.classList.remove('active');
    const navTrash = document.getElementById('nav-trash');
    if (navTrash) navTrash.classList.remove('active');

    // Flush previous active node immediately before switching
    if (state.activeNodeId && state.activeNodeId !== id && !state.isReadOnly) {
        const prevId = state.activeNodeId;
        const prevNode = state.nodes.get(prevId);
        let prevNodeChanged = false;
        if (prevNode) {
            const curContent = noteEditor.innerHTML;
            const curTitle = noteTitleInput.value;
            const curTags = noteTagsInput ? noteTagsInput.value : '';
            if (prevNode.content !== curContent || prevNode.title !== curTitle || prevNode.tags !== curTags) {
                prevNode.content = curContent;
                prevNode.title = curTitle;
                prevNode.tags = curTags;
                prevNode.updated_at = Date.now();
                persistActiveNodeImmediately(prevId, { content: curContent, title: curTitle, tags: curTags });
                prevNodeChanged = true;
            }
        }
        if (nodeSaveTimers.has(prevId)) {
            clearTimeout(nodeSaveTimers.get(prevId));
            nodeSaveTimers.delete(prevId);
            flushNodeDelta(prevId);
            prevNodeChanged = true;
        }
        // Only upload previous note to Google Drive when moving away if it was modified or pending
        if ((prevNodeChanged || (state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(prevId))) && isUserSignedIn()) {
            uploadSingleNodeToDrive(prevId, true);
        }
    }

    if (!id || !state.nodes.has(id)) {
        state.activeNodeId = null;
        noNoteSelected.style.display = 'flex';
        noteView.style.display = 'none';
        document.getElementById('mobile-bottom-toolbar-wrap')?.classList.add('mobile-toolbar-hidden');
        if (typeof closeMobileToolbarDrawer === 'function') closeMobileToolbarDrawer();
        const noNoteTitle = document.getElementById('no-note-title');
        const noNoteDesc = document.getElementById('no-note-desc');
        const btnNoNoteSignin = document.getElementById('btn-no-note-signin');
        if (localStorage.getItem('cybernote_logged_out') === '1' && !isUserSignedIn()) {
            if (noNoteTitle) noNoteTitle.textContent = 'Signed Out';
            if (noNoteDesc) noNoteDesc.textContent = 'Your Google Drive session has ended. Sign in with Google to view and sync your notes.';
            if (btnNoNoteSignin) btnNoNoteSignin.style.display = 'inline-flex';
        } else {
            if (noNoteTitle) noNoteTitle.textContent = 'No Note Selected';
            if (noNoteDesc) noNoteDesc.textContent = 'Select a note from the tree or create a new one';
            if (btnNoNoteSignin) btnNoNoteSignin.style.display = 'none';
        }
        footerPath.textContent = 'Node: None';
        return;
    }

    state.activeNodeId = id;
    localStorage.setItem('cybernote_active', id);
    noNoteSelected.style.display = 'none';
    noteView.style.display = 'flex';

    const node = state.nodes.get(id);
    node._userActuallyTyped = false;
    if (!node._lastSyncedSig && (!state.pendingUploadNodeIds || !state.pendingUploadNodeIds.has(id))) {
        node._lastSyncedSig = `${node.title || ''}|${node.tags || ''}|${node.content || ''}`;
    }
    if (isUserSignedIn()) {
        if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(id)) {
            setSyncStatus('pending', 'Pending Drive Sync');
        } else {
            setSyncStatus('live', 'Saved');
        }
    }
    noteTitleInput.value = node.title || '';
    if (noteTagsInput) noteTagsInput.value = node.tags || '';
    renderTagChips(node.tags || '');
    const isFolder = !!(node.is_folder || node.icon === 'folder');
    iconPickerBtn.innerHTML = getNodeIconSvg(node.icon, node.color, isFolder, false, 18);
    updateNodeColorDot(node.color);

    applyReadOnlyState(!!node.is_readonly);
    updatePinButtonUI(!!node.is_pinned);

    const ribbonEl = document.getElementById('editor-ribbon');
    const tagsEl = document.getElementById('tags-container');
    const scrollArea = document.getElementById('editor-scroll-area');
    const folderViewEl = document.getElementById('folder-explorer-view');
    const btnToggleRo = document.getElementById('btn-toggle-readonly');
    const btnTogglePwd = document.getElementById('btn-toggle-password-lock');
    const pwdLockedView = document.getElementById('note-password-locked-view');
    const titleContainer = document.querySelector('.title-container');

    const isPasswordLocked = !!(node.password_hash && !state.unlockedNotes.has(id));

    if (isPasswordLocked) {
        if (pwdLockedView) {
            pwdLockedView.style.display = 'flex';
            const titleEl = document.getElementById('note-locked-title');
            if (titleEl) {
                titleEl.textContent = node.title ? `"${node.title}" is Locked` : 'This Note is Password Locked';
            }
            const hintEl = document.getElementById('note-unlock-hint');
            if (hintEl) {
                if (node.password_hint) {
                    hintEl.style.display = 'block';
                    hintEl.textContent = `Hint: ${node.password_hint}`;
                } else {
                    hintEl.style.display = 'none';
                }
            }
            const pwdInput = document.getElementById('note-unlock-password-input');
            if (pwdInput) {
                pwdInput.value = '';
                setTimeout(() => pwdInput.focus(), 60);
            }
            const errEl = document.getElementById('note-unlock-error');
            if (errEl) errEl.style.display = 'none';
        }
        if (titleContainer) titleContainer.style.display = 'none';
        if (ribbonEl) ribbonEl.style.display = 'none';
        document.getElementById('mobile-bottom-toolbar-wrap')?.classList.add('mobile-toolbar-hidden');
        if (typeof closeMobileToolbarDrawer === 'function') closeMobileToolbarDrawer();
        if (tagsEl) tagsEl.style.display = 'none';
        if (scrollArea) scrollArea.style.display = 'none';
        if (noteEditor) noteEditor.innerHTML = '';
        if (folderViewEl) folderViewEl.style.display = 'none';
        if (btnToggleRo) btnToggleRo.style.display = 'none';
        if (btnTogglePwd) {
            btnTogglePwd.style.display = 'inline-flex';
            btnTogglePwd.className = 'btn btn-sm btn-warning note-lock-btn active';
            const labelEl = document.getElementById('password-lock-btn-label');
            if (labelEl) labelEl.textContent = 'Unlock Note';
            btnTogglePwd.title = 'This note is locked with a password.';
        }
    } else {
        if (pwdLockedView) pwdLockedView.style.display = 'none';
        if (titleContainer) titleContainer.style.display = 'flex';

        if (btnTogglePwd) {
            btnTogglePwd.style.display = isFolder ? 'none' : 'inline-flex';
            const labelEl = document.getElementById('password-lock-btn-label');
            if (node.password_hash) {
                btnTogglePwd.className = 'btn btn-sm btn-warning note-lock-btn active';
                if (labelEl) labelEl.textContent = 'Lock Note';
                btnTogglePwd.title = 'Password Protected (Unlocked). Click to lock note.';
            } else {
                btnTogglePwd.className = 'btn btn-sm btn-secondary note-lock-btn';
                if (labelEl) labelEl.textContent = 'Note Lock';
                btnTogglePwd.title = 'Lock Note with Password';
            }
        }

        if (isFolder) {
            if (ribbonEl) ribbonEl.style.display = 'none';
            document.getElementById('mobile-bottom-toolbar-wrap')?.classList.add('mobile-toolbar-hidden');
            if (typeof closeMobileToolbarDrawer === 'function') closeMobileToolbarDrawer();
            if (tagsEl) tagsEl.style.display = 'none';
            if (scrollArea) scrollArea.style.display = 'none';
            if (noteEditor) noteEditor.innerHTML = '';
            if (folderViewEl) folderViewEl.style.display = 'flex';
            if (btnToggleRo) btnToggleRo.style.display = 'none';
            noteTitleInput.placeholder = 'Folder Name...';
            renderFolderExplorerView(id);
        } else {
            if (folderViewEl) folderViewEl.style.display = 'none';
            if (tagsEl) tagsEl.style.display = 'flex';
            if (scrollArea) scrollArea.style.display = 'flex';
            if (ribbonEl) ribbonEl.style.display = node.is_readonly ? 'none' : '';
            document.getElementById('mobile-bottom-toolbar-wrap')?.classList.toggle('mobile-toolbar-hidden', !!node.is_readonly);
            if (node.is_readonly && typeof closeMobileToolbarDrawer === 'function') closeMobileToolbarDrawer();
            if (btnToggleRo) btnToggleRo.style.display = 'inline-flex';
            noteTitleInput.placeholder = 'Note Title...';

            // On-demand lazy load: If note content has not been loaded from Drive yet
            if (node._contentLoaded === false && state.googleAccessToken) {
                noteEditor.innerHTML = `
                    <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:240px;color:var(--text-muted);gap:14px;user-select:none;">
                        <svg class="spin" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                            <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                        </svg>
                        <span style="font-size:13px;letter-spacing:0.3px;color:var(--text-secondary);font-weight:500;">Loading note from Google Drive...</span>
                    </div>`;
                downloadSingleNoteFromDrive(id, { silent: true });
            } else {
                setEditorContent(node.content || '');
                applyReadOnlyState(!!node.is_readonly);
            }
        }
    }

    updateBreadcrumbs(id);
    updateWordStats();
    renderTree();

    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.remove('open');
        document.getElementById('mobile-sidebar-backdrop')?.classList.remove('open');
        document.getElementById('header-center-search')?.classList.remove('mobile-search-open');
    }

    footerPath.textContent = `Node: ${node.title}`;
    footerTime.textContent = `Last edited ${new Date(node.updated_at || Date.now()).toLocaleTimeString()}`;
}

function setEditorContent(content) {
    if (!content) {
        noteEditor.innerHTML = '';
        initEditorHistory(state.activeNodeId, '');
        return;
    }

    let processed = content;
    let wasRepaired = false;

    // 1. Auto-repair any escaped HTML tags (e.g. from prior double-escaping or markdown pass)
    if (hasEscapedHtmlTags(processed)) {
        processed = repairEscapedHtml(processed);
        wasRepaired = true;
    }

    // 2. Replace any legacy emoji in copy buttons with crisp SVG
    if (processed.includes('📋')) {
        processed = processed.replace(/📋\s*Copy Code/g, '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copy Code');
        processed = processed.replace(/📋/g, '');
    }

    // 3. Convert raw markdown ONLY if the content is pure markdown and not already rich HTML
    const isAlreadyHtml = /<\s*\/?(?:div|span|p|b|i|u|s|h[1-6]|table|thead|tbody|tr|td|th|ul|ol|li|code|pre|blockquote|hr|br|img|mark|kbd|input|button|a|svg)\b/i.test(processed);
    if (!isAlreadyHtml && (processed.includes('```') || processed.includes('# ') || processed.includes('- [ ]') || processed.includes('| --- |'))) {
        noteEditor.innerHTML = convertMarkdownToHtml(processed);
    } else {
        noteEditor.innerHTML = processed;
    }

    initEditorHistory(state.activeNodeId, noteEditor.innerHTML);

    // 4. If the note had corrupted escaped tags, immediately persist the clean repaired version
    if (wasRepaired && state.activeNodeId) {
        const activeNode = state.nodes.get(state.activeNodeId);
        if (activeNode) {
            activeNode.content = noteEditor.innerHTML;
            activeNode.updated_at = Date.now();
            if (typeof idbPutNote === 'function') idbPutNote(activeNode);
            try {
                localStorage.setItem(`cybernote_node_${state.activeNodeId}`, JSON.stringify(activeNode));
                const list = Array.from(state.nodes.values());
                localStorage.setItem('cybernote_local_raw_nodes', JSON.stringify(list));
            } catch (e) {}
            if (typeof scheduleDriveAutoBackup === 'function') {
                scheduleDriveAutoBackup();
            }
        }
    }
}

function updateNodeColorDot(color) {
    if (color) {
        titleColorDot.style.display = 'inline-block';
        titleColorDot.style.backgroundColor = color;
    } else {
        titleColorDot.style.display = 'none';
    }
}

function updateBreadcrumbs(id) {
    const crumbs = [];
    let cur = state.nodes.get(id);
    while (cur) {
        crumbs.unshift(cur);
        cur = cur.parent_id ? state.nodes.get(cur.parent_id) : null;
    }

    breadcrumbs.innerHTML = '';
    const ancestors = crumbs.slice(0, -1);
    if (ancestors.length > 0) {
        breadcrumbs.style.display = 'inline-flex';
        ancestors.forEach((c) => {
            const span = document.createElement('span');
            span.textContent = c.title;
            span.style.cursor = 'pointer';
            span.className = 'crumb-parent';
            span.title = `Jump to ${c.title}`;
            span.onclick = () => selectNode(c.id);
            breadcrumbs.appendChild(span);

            const sep = document.createElement('span');
            sep.textContent = ' / ';
            sep.className = 'crumb-sep';
            breadcrumbs.appendChild(sep);
        });
    } else {
        breadcrumbs.style.display = 'none';
    }
}

// --- Delta Sync Logic with Transparent On-The-Fly GZIP Compression ---
// (nodeSaveTimers & nodePendingPatches initialized at top)

async function sendDeltaPatch(nodeId, partialUpdate) {
    if (!nodeId) return;

    state.isLocalSaving = true;
    setSyncStatus('syncing', 'Saving...');

    if (state.nodes.has(nodeId)) {
        const existing = state.nodes.get(nodeId);
        Object.assign(existing, partialUpdate, { updated_at: Date.now() });
        state.nodes.set(nodeId, existing);
    }
    persistActiveNodeImmediately(nodeId, partialUpdate);

    if (state.isServerMode) {
        const payloadStr = JSON.stringify(partialUpdate);
        const originalBytes = new Blob([payloadStr]).size;
        let requestBody = payloadStr;
        const headers = { 'Content-Type': 'application/json' };
        let isGzipped = false;
        let compressedBytes = originalBytes;

        // If payload is large (> 1.2 KB, e.g. large scripts or paste), compress on the fly before sending
        if (originalBytes > 1200 && typeof CompressionStream !== 'undefined') {
            try {
                const stream = new Blob([new TextEncoder().encode(payloadStr)]).stream();
                const compressedStream = stream.pipeThrough(new CompressionStream('gzip'));
                const resp = new Response(compressedStream);
                const arrayBuf = await resp.arrayBuffer();
                requestBody = new Uint8Array(arrayBuf);
                headers['Content-Encoding'] = 'gzip';
                isGzipped = true;
                compressedBytes = arrayBuf.byteLength;
            } catch (e) {
                requestBody = payloadStr;
                delete headers['Content-Encoding'];
            }
        }

        try {
            const res = await fetch(`${API_BASE}/api/nodes/${nodeId}`, {
                method: 'PATCH',
                headers,
                body: requestBody
            });
            const updated = await res.json();
            if (state.nodes.has(nodeId)) {
                Object.assign(state.nodes.get(nodeId), updated);
            }
            state.isLocalSaving = false;
            setSyncStatus('live', 'Live Synced');
            if (isGzipped) {
                const ratio = ((compressedBytes / originalBytes) * 100).toFixed(1);
                footerSyncDetail.textContent = `Delta: ~${compressedBytes} B (from ${(originalBytes/1024).toFixed(1)} KB, ${ratio}% • < 0.05 B/char)`;
            } else {
                footerSyncDetail.textContent = `Delta: ~${originalBytes} B`;
            }
            footerTime.textContent = `Saved at ${new Date().toLocaleTimeString()}`;
        } catch (err) {
            state.isLocalSaving = false;
            setSyncStatus('offline', 'Saved locally');
        }
    } else {
        state.isLocalSaving = false;
        if (!isUserSignedIn()) {
            setSyncStatus('live', 'Saved locally');
        }
        footerSyncDetail.textContent = `Local Storage (GZIP compressed, < 0.05 B/char)`;
        footerTime.textContent = `Saved at ${new Date().toLocaleTimeString()}`;
    }
}

function flushNodeDelta(nodeId) {
    if (!nodeId || !nodePendingPatches.has(nodeId)) return;
    const patch = nodePendingPatches.get(nodeId);
    nodePendingPatches.delete(nodeId);
    if (!patch || Object.keys(patch).length === 0) return;
    sendDeltaPatch(nodeId, patch);
}

function scheduleSave(field, value, targetNodeId = null) {
    const nodeId = targetNodeId || state.activeNodeId;
    if (!nodeId) return;

    if (state.isReadOnly && nodeId === state.activeNodeId && field !== 'is_readonly') {
        return;
    }

    const node = state.nodes.get(nodeId);
    if (node) {
        if (node[field] === value) return;
        node[field] = value;
        node.updated_at = Date.now();
    }

    // 1. Synchronously persist to localStorage on every single keystroke
    persistActiveNodeImmediately(nodeId, { [field]: value });

    // 2. Queue delta patch for server
    if (!nodePendingPatches.has(nodeId)) {
        nodePendingPatches.set(nodeId, {});
    }
    nodePendingPatches.get(nodeId)[field] = value;

    // 3. Clear existing debounce timer for this specific node
    if (nodeSaveTimers.has(nodeId)) {
        clearTimeout(nodeSaveTimers.get(nodeId));
    }

    // 4. Send delta to server after 250ms debounce
    const timer = setTimeout(() => {
        nodeSaveTimers.delete(nodeId);
        flushNodeDelta(nodeId);
    }, 250);
    nodeSaveTimers.set(nodeId, timer);

    // 5. Automatically schedule cloud sync to Google Drive
    scheduleDriveAutoBackup();
}

// Flush active note changes immediately when closing/reloading page
function flushActiveNodeBeforeUnload() {
    if (!state.activeNodeId || state.isReadOnly) return;
    const activeId = state.activeNodeId;
    const cur = state.nodes.get(activeId);
    if (!cur || cur.type === 'folder') return;
    if (cur.is_locked && !state.unlockedNodes.has(activeId)) return;

    let curContent = noteEditor ? noteEditor.innerHTML : cur.content;
    if (curContent && hasEscapedHtmlTags(curContent)) {
        curContent = repairEscapedHtml(curContent);
    }
    const curTitle = noteTitleInput ? noteTitleInput.value : (cur.title || '');
    const curTags = noteTagsInput ? noteTagsInput.value : (cur.tags || '');
    const currentSig = `${curTitle}|${curTags}|${curContent}`;
    const isPending = Boolean(state.pendingUploadNodeIds && state.pendingUploadNodeIds.has(activeId));

    const inMemoryChanged = (cur.content !== curContent || cur.title !== curTitle || (cur.tags || '') !== (curTags || ''));
    const syncNeeded = inMemoryChanged || isPending || (cur._lastSyncedSig !== currentSig);
    if (!syncNeeded) return;

    const now = Date.now();
    if (inMemoryChanged) {
        cur.content = curContent;
        cur.title = curTitle;
        cur.tags = curTags;
        cur.updated_at = now;
    }

    // 1. Instant synchronous write to localStorage & IndexedDB
    try {
        idbPutNote(cur);
        safeLocalStorageSet(`cybernote_node_${activeId}`, JSON.stringify(cur));
        safeLocalStorageSet('cybernote_active', activeId);
        const list = Array.from(state.nodes.values());
        safeLocalStorageSet('cybernote_local_raw_nodes', JSON.stringify(list));
    } catch (e) {}

    // 2. Clear pending timers
    if (nodeSaveTimers.has(activeId)) {
        clearTimeout(nodeSaveTimers.get(activeId));
        nodeSaveTimers.delete(activeId);
    }

    // 3. Keepalive PATCH to server
    if (state.isServerMode) {
        const payload = JSON.stringify({
            content: curContent,
            title: curTitle,
            tags: curTags,
            updated_at: now
        });
        try {
            fetch(`${API_BASE}/api/nodes/${activeId}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: payload,
                keepalive: true
            });
        } catch (e) {
            try {
                navigator.sendBeacon(`${API_BASE}/api/nodes/${activeId}`, new Blob([payload], { type: 'application/json' }));
            } catch (e2) {}
        }
    }

    // 4. Immediate Google Drive cloud push when leaving/hiding active note
    if (isUserSignedIn() && navigator.onLine) {
        uploadSingleNodeToDrive(activeId, true).catch(() => {});
    } else {
        cur._offlineEdited = true;
        if (!state.pendingUploadNodeIds) state.pendingUploadNodeIds = new Set();
        state.pendingUploadNodeIds.add(activeId);
        try {
            localStorage.setItem('cybernote_pending_uploads', JSON.stringify(Array.from(state.pendingUploadNodeIds)));
        } catch (e3) {}
    }
}

window.addEventListener('beforeunload', flushActiveNodeBeforeUnload);
window.addEventListener('pagehide', flushActiveNodeBeforeUnload);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        flushActiveNodeBeforeUnload();
    }
});

// --- CRUD Node Operations ---
async function createNewRootNode(type = 'note') {
    localStorage.removeItem('cybernote_logged_out');
    const isFolder = type === 'folder';
    const now = Date.now();
    const newId = 'node-' + Math.random().toString(36).substring(2, 10) + '-' + now;
    const newNode = {
        id: newId,
        parent_id: null,
        title: isFolder ? 'New Folder' : 'New Note',
        content: '',
        icon: isFolder ? 'folder' : 'file-text',
        tags: '',
        color: isFolder ? '#f9e2af' : '',
        position: state.nodes.size,
        is_expanded: 1,
        is_folder: isFolder ? 1 : 0,
        is_readonly: 0,
        created_at: now,
        updated_at: now,
        _contentLoaded: true,
        _wasSyncedToDrive: false
    };

    if (state.isServerMode) {
        try {
            const res = await fetch(`${API_BASE}/api/nodes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newNode)
            });
            const created = await res.json();
            created._contentLoaded = true;
            state.nodes.set(created.id, created);
            renderTree();
            selectNode(created.id);
        } catch (err) {
            console.error('Failed to create root node:', err);
        }
    } else {
        state.nodes.set(newId, newNode);
        saveLocalNodesBackup();
        renderTree();
        selectNode(newId);
    }

    scheduleDriveAutoBackup();
    scheduleManifestUploadToDrive();
    scheduleGitHubAutoSync();
    noteTitleInput.focus();
    noteTitleInput.select();
}

async function createSubNode(parentId, type = 'note') {
    localStorage.removeItem('cybernote_logged_out');
    const parentNode = state.nodes.get(parentId);
    if (parentNode && parentNode.is_readonly) {
        showToast('🔒 Cannot add sub-nodes to a locked note. Unlock it first.', 'warning');
        return;
    }

    const isFolder = type === 'folder';
    const now = Date.now();
    const newId = 'node-' + Math.random().toString(36).substring(2, 10) + '-' + now;
    const subNode = {
        id: newId,
        parent_id: parentId,
        title: isFolder ? 'New Sub-Folder' : 'New Sub-Note',
        content: '',
        icon: isFolder ? 'folder' : 'file-text',
        tags: '',
        color: isFolder ? '#f9e2af' : '',
        position: 0,
        is_expanded: 1,
        is_folder: isFolder ? 1 : 0,
        is_readonly: 0,
        created_at: now,
        updated_at: now,
        _contentLoaded: true,
        _wasSyncedToDrive: false
    };

    if (state.isServerMode) {
        try {
            const res = await fetch(`${API_BASE}/api/nodes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(subNode)
            });
            const created = await res.json();
            state.nodes.set(created.id, created);
            state.expandedNodes.add(parentId);
            renderTree();
            selectNode(created.id);
        } catch (err) {
            console.error('Failed to create subnode:', err);
        }
    } else {
        state.nodes.set(newId, subNode);
        state.expandedNodes.add(parentId);
        saveLocalNodesBackup();
        renderTree();
        selectNode(newId);
    }

    scheduleDriveAutoBackup();
    scheduleManifestUploadToDrive();
    scheduleGitHubAutoSync();
    noteTitleInput.focus();
    noteTitleInput.select();
}

async function duplicateCurrentNode() {
    if (!state.activeNodeId || !state.nodes.has(state.activeNodeId)) return;
    const orig = state.nodes.get(state.activeNodeId);
    if (orig.password_hash && !state.unlockedNotes.has(orig.id)) {
        showToast('Note is password locked. Unlock it first before duplicating.', 'warning');
        return;
    }
    const now = Date.now();
    const dupId = 'node-' + Math.random().toString(36).substring(2, 10) + '-' + now;

    const dupNode = {
        id: dupId,
        parent_id: orig.parent_id,
        title: orig.title + ' (Copy)',
        content: orig.content,
        icon: orig.icon,
        tags: orig.tags,
        color: orig.color || '',
        position: orig.position + 1,
        is_expanded: 1,
        created_at: now,
        updated_at: now
    };

    if (state.isServerMode) {
        try {
            const res = await fetch(`${API_BASE}/api/nodes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dupNode)
            });
            const created = await res.json();
            state.nodes.set(created.id, created);
            renderTree();
            selectNode(created.id);
        } catch (err) {
            console.error('Failed to duplicate node:', err);
        }
    } else {
        state.nodes.set(dupId, dupNode);
        saveLocalNodesBackup();
        renderTree();
        selectNode(dupId);
    }
    scheduleDriveAutoBackup();
    scheduleManifestUploadToDrive();
}

// ==========================================================================
// LOCAL BROWSER TRASH ENGINE (30-Day Retention, Restore, Permanent Delete)
// ==========================================================================
const TRASH_STORAGE_KEY = 'cybernote_trash_items';
const TRASH_RETENTION_DAYS = 30;
const TRASH_RETENTION_MS = TRASH_RETENTION_DAYS * 24 * 60 * 60 * 1000;
const TRASH_MAX_BYTES = 5 * 1024 * 1024; // 5MB local Trash limit
let trashItemsCache = null;

function getUtf8ByteSize(str) {
    try {
        return new Blob([str]).size;
    } catch (e) {
        return (str || '').length * 2;
    }
}

function readTrashFromLocalStorage() {
    try {
        const raw = localStorage.getItem(TRASH_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) return parsed;
        }
    } catch (e) {}
    return [];
}

function filterValidTrashItems(items) {
    const now = Date.now();
    return (Array.isArray(items) ? items : [])
        .filter(item => item && item.node && item.node.id && (now - (item.deletedAt || 0)) < TRASH_RETENTION_MS)
        .sort((a, b) => (b.deletedAt || 0) - (a.deletedAt || 0));
}

async function initTrashStore() {
    const lsItems = readTrashFromLocalStorage();
    let idbItems = [];
    if (typeof idbGetMetadata === 'function') {
        const stored = await idbGetMetadata(TRASH_STORAGE_KEY);
        if (Array.isArray(stored)) idbItems = stored;
    }
    const mergedMap = new Map();
    for (const item of [...idbItems, ...lsItems]) {
        if (!item || !item.node || !item.node.id) continue;
        const prev = mergedMap.get(item.id || item.node.id);
        if (!prev || (item.deletedAt || 0) > (prev.deletedAt || 0)) {
            mergedMap.set(item.id || item.node.id, item);
        }
    }
    const valid = filterValidTrashItems(Array.from(mergedMap.values()));
    trashItemsCache = valid;
    if (typeof idbPutMetadata === 'function') {
        idbPutMetadata(TRASH_STORAGE_KEY, valid);
    }
    updateTrashCountBadge(valid.length);
    return valid;
}

function getTrashItems() {
    if (trashItemsCache === null) {
        trashItemsCache = filterValidTrashItems(readTrashFromLocalStorage());
    } else {
        const valid = filterValidTrashItems(trashItemsCache);
        if (valid.length !== trashItemsCache.length) {
            trashItemsCache = valid;
            if (typeof idbPutMetadata === 'function') idbPutMetadata(TRASH_STORAGE_KEY, valid);
            safeLocalStorageSet(TRASH_STORAGE_KEY, JSON.stringify(valid));
        }
    }
    return trashItemsCache;
}

function saveTrashItems(items) {
    const trimmed = filterValidTrashItems(items);
    let evictedCount = 0;

    // Enforce 5MB cap by evicting oldest items first
    while (trimmed.length > 0 && getUtf8ByteSize(JSON.stringify(trimmed)) > TRASH_MAX_BYTES) {
        trimmed.pop();
        evictedCount++;
    }

    trashItemsCache = trimmed;
    if (typeof idbPutMetadata === 'function') {
        idbPutMetadata(TRASH_STORAGE_KEY, trimmed);
    }

    // Best-effort mirror to localStorage without ever dropping items from IndexedDB/cache
    const serialized = JSON.stringify(trimmed);
    if (!safeLocalStorageSet(TRASH_STORAGE_KEY, serialized)) {
        try {
            // Drop redundant uncompressed local_raw_nodes (notes live in IndexedDB + gzip local_db)
            localStorage.removeItem('cybernote_local_raw_nodes');
            safeLocalStorageSet(TRASH_STORAGE_KEY, serialized);
        } catch (e) {}
    }

    updateTrashCountBadge(trimmed.length);
    return evictedCount;
}

function purgeExpiredTrashItems() {
    const items = getTrashItems();
    updateTrashCountBadge(items.length);
    return items;
}

function updateTrashCountBadge(count = null) {
    const badge = document.getElementById('sidebar-trash-count');
    if (!badge) return;
    const total = count !== null ? count : getTrashItems().length;
    badge.textContent = total;
}

function getNodePathLabelForTrash(node) {
    const parts = [];
    let cur = node?.parent_id ? state.nodes.get(node.parent_id) : null;
    const seen = new Set();
    while (cur && !seen.has(cur.id)) {
        seen.add(cur.id);
        parts.unshift(cur.title || 'Untitled');
        cur = cur.parent_id ? state.nodes.get(cur.parent_id) : null;
    }
    return parts.length > 0 ? parts.join(' > ') : 'Root';
}

function buildTrashEntries(nodesList) {
    const now = Date.now();
    return nodesList.map(n => ({
        id: n.id,
        node: JSON.parse(JSON.stringify(n)),
        deletedAt: now,
        parentPath: getNodePathLabelForTrash(n)
    }));
}

function moveNodesToTrash(nodesList, prebuiltEntries = null) {
    if (!Array.isArray(nodesList) || nodesList.length === 0) return 0;
    const incomingIds = new Set(nodesList.map(n => n.id));
    const existing = getTrashItems().filter(item => !incomingIds.has(item.id));
    const newEntries = prebuiltEntries || buildTrashEntries(nodesList);
    return saveTrashItems([...newEntries, ...existing]);
}

function isTrashViewActive() {
    const tv = document.getElementById('trash-view');
    return tv && tv.style.display !== 'none';
}

function showTrashView() {
    hideFloatingToolbars();
    const trashView = document.getElementById('trash-view');
    const allNotesView = document.getElementById('all-notes-view');
    const noteView = document.getElementById('note-view');
    const noNoteSelected = document.getElementById('no-note-selected');
    const navAllNotes = document.getElementById('nav-all-notes');
    const navTrash = document.getElementById('nav-trash');

    if (!trashView) return;

    trashView.style.display = 'flex';
    if (allNotesView) allNotesView.style.display = 'none';
    if (noteView) noteView.style.display = 'none';
    if (noNoteSelected) noNoteSelected.style.display = 'none';

    if (navAllNotes) navAllNotes.classList.remove('active');
    if (navTrash) navTrash.classList.add('active');
    document.querySelectorAll('.tree-node.active').forEach(el => el.classList.remove('active'));

    state.activeNodeId = null;
    localStorage.setItem('cybernote_active', '__trash__');

    if (footerPath) footerPath.textContent = 'View: Local Trash (30-Day Retention)';
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar')?.classList.remove('open');
        document.getElementById('mobile-sidebar-backdrop')?.classList.remove('open');
    }

    renderTrashView();
}
window.showTrashView = showTrashView;

function renderTrashView() {
    const listEl = document.getElementById('trash-items-list');
    const emptyEl = document.getElementById('trash-empty-state');
    const subtitleEl = document.getElementById('trash-stats-subtitle');
    const restoreAllBtn = document.getElementById('btn-trash-restore-all');
    const clearAllBtn = document.getElementById('btn-trash-clear-all');
    const searchInput = document.getElementById('trash-search-input');

    if (!listEl || !emptyEl) return;

    const allItems = getTrashItems();
    const query = (searchInput?.value || '').trim().toLowerCase();
    const items = query
        ? allItems.filter(it =>
            (it.node?.title || '').toLowerCase().includes(query) ||
            (it.parentPath || '').toLowerCase().includes(query))
        : allItems;

    if (subtitleEl) {
        subtitleEl.textContent = `${allItems.length} item(s) in local Trash • Auto-deletes after 30 days • Deleted from Google Drive`;
    }
    if (footerStats && isTrashViewActive()) {
        footerStats.textContent = `${allItems.length} trash item(s)`;
    }
    if (restoreAllBtn) restoreAllBtn.disabled = allItems.length === 0;
    if (clearAllBtn) clearAllBtn.disabled = allItems.length === 0;

    listEl.innerHTML = '';
    if (items.length === 0) {
        listEl.style.display = 'none';
        emptyEl.style.display = 'flex';
        return;
    }

    listEl.style.display = 'grid';
    emptyEl.style.display = 'none';
    const now = Date.now();

    for (const item of items) {
        const node = item.node;
        const card = document.createElement('div');
        card.className = 'keep-card trash-card';

        const header = document.createElement('div');
        header.className = 'keep-card-header';

        const titleGroup = document.createElement('div');
        titleGroup.className = 'keep-card-title-group';

        const iconSpan = document.createElement('span');
        iconSpan.className = 'keep-card-icon';
        const isFolderNode = node.is_folder || node.icon === 'folder';
        iconSpan.innerHTML = getNodeIconSvg(node.icon, node.color, isFolderNode, false, 16);

        const titleSpan = document.createElement('span');
        titleSpan.className = 'keep-card-title';
        titleSpan.textContent = node.title || 'Untitled Note';
        if (node.color) titleSpan.style.color = node.color;

        titleGroup.appendChild(iconSpan);
        titleGroup.appendChild(titleSpan);

        const elapsedMs = Math.max(0, now - (item.deletedAt || now));
        const daysLeft = Math.max(0, Math.ceil((TRASH_RETENTION_MS - elapsedMs) / (24 * 60 * 60 * 1000)));
        const daysBadge = document.createElement('span');
        daysBadge.className = `trash-days-badge ${daysLeft <= 3 ? 'expiring-soon' : ''}`;
        daysBadge.textContent = daysLeft === 0 ? 'Expires today' : `${daysLeft}d left`;
        daysBadge.title = `Auto-deletes ${daysLeft} day(s) from now`;

        header.appendChild(titleGroup);
        header.appendChild(daysBadge);
        card.appendChild(header);

        const pathEl = document.createElement('div');
        pathEl.className = 'keep-card-path';
        pathEl.textContent = `From: ${item.parentPath || 'Root'}${isFolderNode ? ' • Folder' : ''}`;
        card.appendChild(pathEl);

        const previewEl = document.createElement('div');
        previewEl.className = 'keep-card-content';
        if (node.password_hash) {
            previewEl.textContent = '🔒 Password-protected note content hidden.';
        } else {
            const tmp = document.createElement('div');
            tmp.innerHTML = node.content || '';
            const plain = (tmp.textContent || tmp.innerText || '').trim();
            previewEl.textContent = plain || '(Empty note)';
        }
        card.appendChild(previewEl);

        const footer = document.createElement('div');
        footer.className = 'keep-card-footer';

        const delDate = document.createElement('span');
        delDate.textContent = `Deleted ${new Date(item.deletedAt || now).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;

        const actions = document.createElement('div');
        actions.className = 'trash-card-actions';

        const restoreBtn = document.createElement('button');
        restoreBtn.type = 'button';
        restoreBtn.className = 'btn btn-primary trash-btn-sm';
        restoreBtn.textContent = 'Restore';
        restoreBtn.onclick = () => restoreFromTrash(item.id);

        const permDelBtn = document.createElement('button');
        permDelBtn.type = 'button';
        permDelBtn.className = 'btn btn-danger trash-btn-sm';
        permDelBtn.textContent = 'Delete';
        permDelBtn.title = 'Permanently delete';
        permDelBtn.onclick = () => permanentlyDeleteFromTrash(item.id);

        actions.appendChild(restoreBtn);
        actions.appendChild(permDelBtn);

        footer.appendChild(delDate);
        footer.appendChild(actions);
        card.appendChild(footer);

        listEl.appendChild(card);
    }
}

async function restoreTrashItemsBatch(itemsToRestore) {
    if (!itemsToRestore || itemsToRestore.length === 0) return 0;
    const restoringIds = new Set(itemsToRestore.map(it => it.id));
    const remaining = getTrashItems().filter(it => !restoringIds.has(it.id));
    saveTrashItems(remaining);

    // Sort parents before children so parent_id checks work cleanly
    const ordered = [...itemsToRestore].sort((a, b) => (a.deletedAt || 0) - (b.deletedAt || 0));
    let restoredCount = 0;

    for (const item of ordered) {
        const node = JSON.parse(JSON.stringify(item.node));
        if (!node || !node.id) continue;

        unmarkNodeDeleted(node.id);
        if (node.parent_id && !state.nodes.has(node.parent_id) && !restoringIds.has(node.parent_id)) {
            node.parent_id = null;
        }
        node.updated_at = Date.now();
        node._contentLoaded = true;
        state.nodes.set(node.id, node);
        restoredCount++;

        if (state.isServerMode) {
            try {
                await fetch(`${API_BASE}/api/nodes`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(node)
                });
            } catch (err) {
                console.warn('Server restore warning:', err);
            }
        }

        if (isUserSignedIn()) {
            uploadSingleNodeToDrive(node.id, true).catch(() => {});
        }
    }

    if (state.nodes.size > 1 && state.nodes.has('welcome-root') && !restoringIds.has('welcome-root')) {
        // Keep user's notes cleanly
    }

    saveLocalNodesBackup();
    renderTree();
    if (isTrashViewActive()) renderTrashView();
    if (isAllNotesViewActive()) renderAllNotesView();
    scheduleManifestUploadToDrive();
    return restoredCount;
}

async function restoreFromTrash(itemId) {
    const allItems = getTrashItems();
    const target = allItems.find(it => it.id === itemId);
    if (!target) return;

    // Also include any trashed descendants if restoring a folder/parent
    const batchIds = new Set([itemId]);
    let added = true;
    while (added) {
        added = false;
        for (const it of allItems) {
            if (!batchIds.has(it.id) && it.node?.parent_id && batchIds.has(it.node.parent_id)) {
                batchIds.add(it.id);
                added = true;
            }
        }
    }

    const batch = allItems.filter(it => batchIds.has(it.id));
    const count = await restoreTrashItemsBatch(batch);
    if (count > 0) {
        showToast(`✓ Restored ${count} item(s) from Trash`, 'success');
    }
}
window.restoreFromTrash = restoreFromTrash;

async function restoreAllFromTrash() {
    const allItems = getTrashItems();
    if (allItems.length === 0) return;
    if (!confirm(`Restore all ${allItems.length} item(s) from Trash?`)) return;
    const count = await restoreTrashItemsBatch(allItems);
    if (count > 0) {
        showToast(`✓ Restored all ${count} item(s) from Trash`, 'success');
    }
}
window.restoreAllFromTrash = restoreAllFromTrash;

function permanentlyDeleteFromTrash(itemId) {
    const allItems = getTrashItems();
    const target = allItems.find(it => it.id === itemId);
    if (!target) return;
    const title = target.node?.title || 'Untitled Note';
    if (!confirm(`Permanently delete "${title}" from Trash? This cannot be undone.`)) return;

    const remaining = allItems.filter(it => it.id !== itemId);
    saveTrashItems(remaining);
    renderTrashView();
    showToast('Permanently deleted from Trash.', 'info');
}
window.permanentlyDeleteFromTrash = permanentlyDeleteFromTrash;

function clearAllTrash() {
    const allItems = getTrashItems();
    if (allItems.length === 0) return;
    if (!confirm(`Permanently delete all ${allItems.length} item(s) in Trash? This cannot be undone.`)) return;

    saveTrashItems([]);
    renderTrashView();
    showToast('Trash cleared.', 'info');
}
window.clearAllTrash = clearAllTrash;

async function deleteNode(id) {
    const targetNode = state.nodes.get(id);
    if (targetNode && targetNode.is_readonly) {
        showToast('🔒 Note is locked. Unlock it first before deleting.', 'warning');
        return;
    }
    if (targetNode && targetNode.password_hash && !state.unlockedNotes.has(id)) {
        showToast('🔒 Note is password locked. Unlock it first before deleting.', 'warning');
        return;
    }

    // Collect branch to calculate size and prepare Trash entries
    const deletedBranchNodes = [];
    function collectBranchForTrash(nodeId) {
        const n = state.nodes.get(nodeId);
        if (!n) return;
        deletedBranchNodes.push(n);
        for (const [k, child] of state.nodes.entries()) {
            if (child.parent_id === nodeId) collectBranchForTrash(k);
        }
    }
    collectBranchForTrash(id);

    // Ensure full note content is loaded before archiving to Trash in lazy server mode
    if (state.isServerMode) {
        for (const bn of deletedBranchNodes) {
            if (!bn._contentLoaded && !bn.content) {
                try {
                    const nRes = await fetch(`${API_BASE}/api/nodes/${encodeURIComponent(bn.id)}`);
                    if (nRes.ok) {
                        const fullNode = await nRes.json();
                        if (fullNode && fullNode.content !== undefined) bn.content = fullNode.content;
                    }
                } catch (e) {}
            }
        }
    }

    const trashEntries = buildTrashEntries(deletedBranchNodes);
    const incomingBytes = getUtf8ByteSize(JSON.stringify(trashEntries));
    const exceedsTrashLimit = incomingBytes > TRASH_MAX_BYTES;
    let evictedCount = 0;

    if (exceedsTrashLimit) {
        if (!confirm('This note (or folder) is larger than 5MB and cannot fit in local Trash.\n\nDo you want to PERMANENTLY delete it instead? (Also deletes from Google Drive)')) {
            return;
        }
    } else {
        if (!confirm('Move this note (and any sub-nodes) to local Trash?\n\n• Cloud copy on Google Drive will be deleted.\n• Local Trash items auto-delete after 30 days (5MB max).')) {
            return;
        }
        if (deletedBranchNodes.length > 0) {
            evictedCount = moveNodesToTrash(deletedBranchNodes, trashEntries);
        }
    }

    const branchIds = [];
    if (state.isServerMode) {
        try {
            await fetch(`${API_BASE}/api/nodes/${id}`, { method: 'DELETE' });
            for (const bn of deletedBranchNodes) {
                markNodeDeleted(bn.id);
                branchIds.push(bn.id);
                state.nodes.delete(bn.id);
            }
            if (branchIds.includes(state.activeNodeId)) selectNode(null);
            renderTree();
        } catch (err) {
            console.error('Failed to delete node:', err);
        }
    } else {
        function removeBranch(nodeId) {
            branchIds.push(nodeId);
            markNodeDeleted(nodeId);
            state.nodes.delete(nodeId);
            for (const [k, n] of state.nodes.entries()) {
                if (n.parent_id === nodeId) removeBranch(k);
            }
        }
        removeBranch(id);
        saveLocalNodesBackup();
        if (branchIds.includes(state.activeNodeId)) selectNode(null);
        renderTree();
    }
    if (isAllNotesViewActive()) renderAllNotesView();
    if (isTrashViewActive()) renderTrashView();
    scheduleManifestUploadToDrive();
    scheduleGitHubAutoSync();
    if (exceedsTrashLimit) {
        showToast('Permanently deleted (exceeded 5MB local Trash limit).', 'info');
    } else if (evictedCount > 0) {
        showToast(`Moved to local Trash (${evictedCount} oldest trash item(s) removed to stay within 5MB).`, 'info');
    } else {
        showToast('Moved to local Trash (auto-deletes in 30 days)', 'info');
    }

    // Directly delete note files from Google Drive
    if (state.googleAccessToken && branchIds.length > 0) {
        (async () => {
            try {
                const folderId = await ensureDriveCyberNoteFolder();
                for (const bId of branchIds) {
                    let fileId = driveFileIdCache.get(bId);
                    if (!fileId) {
                        const fileName = `cn_${bId}.json`;
                        const q = `'${folderId}' in parents and name = '${fileName}' and trashed = false`;
                        const searchRes = await driveApiFetch(`https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id)&pageSize=5`);
                        if (searchRes.ok) {
                            const d = await searchRes.json();
                            if (d.files && d.files.length > 0) fileId = d.files[0].id;
                        }
                    }
                    if (fileId) {
                        await deleteNodeFromDrive(fileId);
                        driveFileIdCache.delete(bId);
                    }
                }
                await uploadTreeManifestToDrive();
                await saveConsolidatedBackupToDriveFolder(folderId);
            } catch (delErr) {
                console.warn('Drive note deletion sync warning:', delErr);
            }
        })();
    }
}
window.deleteNode = deleteNode;

// --- Node Position Reordering ---
function moveActiveNode(direction) {
    if (!state.activeNodeId || !state.nodes.has(state.activeNodeId)) return;
    const current = state.nodes.get(state.activeNodeId);
    const curPinned = !!current.is_pinned;

    const siblings = Array.from(state.nodes.values())
        .filter(n => (n.parent_id || null) === (current.parent_id || null) && !!n.is_pinned === curPinned)
        .sort((a, b) => (a.position || 0) - (b.position || 0));

    // Normalize positions so subnodes all starting at 0 can be reordered cleanly
    siblings.forEach((n, i) => { n.position = i; });

    const idx = siblings.findIndex(n => n.id === current.id);
    if (idx === -1) return;

    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= siblings.length) return;

    const target = siblings[targetIdx];
    const tempPos = current.position;
    current.position = target.position;
    target.position = tempPos;

    sendDeltaPatch(current.id, { position: current.position });
    sendDeltaPatch(target.id, { position: target.position });
    saveLocalNodesBackup();
    renderTree();
    scheduleManifestUploadToDrive();
    scheduleGitHubAutoSync();
}

// Helper functions to safely hide overlays & floating toolbars without ReferenceError
function hideImageResizeOverlay() {
    const overlay = document.getElementById('image-resize-overlay');
    if (overlay) overlay.style.display = 'none';
}

function hideTableToolbar() {
    hideTableResizeOverlay();
}

// --- Read-Only Mode ---
function toggleReadOnlyMode(targetNodeId = null) {
    const nodeId = (typeof targetNodeId === 'string' && targetNodeId) ? targetNodeId : state.activeNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);
    const newStatus = !node.is_readonly;
    node.is_readonly = newStatus ? 1 : 0;
    node.updated_at = Date.now();

    // If target node is not currently active, select it so the user sees the updated note
    if (nodeId !== state.activeNodeId) {
        selectNode(nodeId);
    } else {
        applyReadOnlyState(newStatus);
    }

    persistActiveNodeImmediately(nodeId, { is_readonly: node.is_readonly });
    sendDeltaPatch(nodeId, { is_readonly: node.is_readonly });
    renderTree();
    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
    showToast(newStatus ? '👁️ Note set to Read-Only mode' : '✏️ Note set to Editable mode', newStatus ? 'warning' : 'success');
}

function applyReadOnlyState(isReadOnly) {
    state.isReadOnly = isReadOnly;

    // 1. Hide/Show Ribbon Toolbar & Mobile Bottom Toolbar
    const ribbon = document.getElementById('editor-ribbon');
    const mobileBarWrap = document.getElementById('mobile-bottom-toolbar-wrap');
    const activeNode = state.activeNodeId ? state.nodes.get(state.activeNodeId) : null;
    const isFolder = activeNode && (activeNode.is_folder || activeNode.icon === 'folder');
    if (ribbon) {
        if (isFolder) {
            ribbon.style.display = 'none';
        } else {
            ribbon.style.display = isReadOnly ? 'none' : '';
        }
    }
    if (mobileBarWrap) {
        mobileBarWrap.classList.toggle('mobile-toolbar-hidden', !!(isFolder || isReadOnly));
        if (isFolder || isReadOnly) {
            try { if (typeof closeMobileToolbarDrawer === 'function') closeMobileToolbarDrawer(); } catch (e) {}
        }
    }

    // 2. Safely hide all floating toolbars, overlays, and popovers
    if (isReadOnly) {
        try { closeAllRibbonPopovers(); } catch (e) {}
        try { hideImageToolbar(); } catch (e) {}
        try { hideImageResizeOverlay(); } catch (e) {}
        try { hideTableToolbar(); } catch (e) {}
        try { hideTableResizeOverlay(); } catch (e) {}
        const selectionBubble = document.getElementById('selection-bubble');
        if (selectionBubble) selectionBubble.style.display = 'none';
        const slashMenu = document.getElementById('slash-menu');
        if (slashMenu) slashMenu.style.display = 'none';
    }

    // 4. Editor Canvas and Nested Editable Elements
    if (noteEditor) {
        noteEditor.setAttribute('contenteditable', isReadOnly ? 'false' : 'true');
        noteEditor.contentEditable = !isReadOnly;
        noteEditor.classList.toggle('readonly-mode', isReadOnly);

        // Update all nested elements with contenteditable (tables, callouts, codeboxes, etc.)
        noteEditor.querySelectorAll('[contenteditable]').forEach(el => {
            if (isReadOnly) {
                if (!el.hasAttribute('data-orig-contenteditable')) {
                    el.setAttribute('data-orig-contenteditable', el.getAttribute('contenteditable') || 'true');
                }
                el.setAttribute('contenteditable', 'false');
                el.contentEditable = false;
            } else {
                const orig = el.getAttribute('data-orig-contenteditable') || 'true';
                el.setAttribute('contenteditable', orig);
                el.contentEditable = (orig === 'true');
                el.removeAttribute('data-orig-contenteditable');
            }
        });

        // Checkboxes in To-Do lists
        noteEditor.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.disabled = isReadOnly;
        });
    }

    // 5. Note Title & Tags
    if (noteTitleInput) {
        noteTitleInput.readOnly = isReadOnly;
        noteTitleInput.classList.toggle('readonly-input', isReadOnly);
    }
    if (noteTagsInput) {
        noteTagsInput.readOnly = isReadOnly;
        noteTagsInput.style.display = isReadOnly ? 'none' : '';
    }
    const visibleTagsInput = document.getElementById('note-tags-input');
    if (visibleTagsInput) {
        visibleTagsInput.readOnly = isReadOnly;
        visibleTagsInput.disabled = isReadOnly;
        visibleTagsInput.style.display = isReadOnly ? 'none' : '';
    }
    const tagsWrapper = document.getElementById('tags-container');
    if (tagsWrapper) {
        tagsWrapper.classList.toggle('readonly-tags', isReadOnly);
    }
    const iconPickerBtn = document.getElementById('btn-icon-picker');
    if (iconPickerBtn) {
        iconPickerBtn.style.pointerEvents = isReadOnly ? 'none' : '';
        iconPickerBtn.style.opacity = isReadOnly ? '0.75' : '';
    }
    const titleColorDot = document.getElementById('title-color-dot');
    if (titleColorDot) {
        titleColorDot.style.pointerEvents = isReadOnly ? 'none' : '';
    }

    // 6. Header Read-Only Button State
    const btn = document.getElementById('btn-toggle-readonly');
    if (btn) {
        const eyeSvg = `<svg class="btn-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
        const editSvg = `<svg class="btn-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>`;
        btn.innerHTML = `${isReadOnly ? editSvg : eyeSvg}<span id="readonly-btn-label">${isReadOnly ? 'Make Editable' : 'Read Only'}</span>`;
        btn.className = `btn btn-sm note-lock-btn ${isReadOnly ? 'btn-danger' : 'btn-secondary'}`;
        btn.title = isReadOnly ? 'Read-Only Mode active. Click to make editable.' : 'Set note to Read-Only mode.';
    }

    // 7. Ribbon Read-Only Button State (in Tools tab)
    const ribbonLockBtn = document.getElementById('btn-ribbon-lock');
    if (ribbonLockBtn) {
        const badgeLabel = ribbonLockBtn.querySelector('.badge-label');
        if (badgeLabel) badgeLabel.textContent = isReadOnly ? 'Make Editable' : 'Read Only';
        ribbonLockBtn.title = isReadOnly ? 'Enable editing for note' : 'Set note to Read-Only mode';
    }
}

// --- Password Lock Feature ---
async function hashNotePassword(password) {
    const salt = 'cybernote_pwd_salt_v1';
    if (window.crypto && window.crypto.subtle && window.crypto.subtle.digest) {
        try {
            const enc = new TextEncoder();
            const data = enc.encode(password + salt);
            const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        } catch (e) {
            console.warn('crypto.subtle digest error, fallback to polyfill:', e);
        }
    }
    // Fallback zero-dependency hash
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    const str = password + salt;
    for (let i = 0; i < str.length; i++) {
        const ch = str.charCodeAt(i);
        h1 = Math.imul(h1 ^ ch, 2654435761);
        h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

function openPasswordLockModal(targetNodeId = null) {
    const nodeId = (typeof targetNodeId === 'string' && targetNodeId) ? targetNodeId : state.activeNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);

    state.modalLockNodeId = nodeId;
    const modal = document.getElementById('password-lock-modal');
    if (!modal) return;

    const modalTitle = document.getElementById('pwd-modal-title');
    const modalDesc = document.getElementById('pwd-modal-desc');
    const setFields = document.getElementById('pwd-modal-set-fields');
    const removeFields = document.getElementById('pwd-modal-remove-fields');
    const errorEl = document.getElementById('modal-pwd-error');
    const btnSave = document.getElementById('btn-save-password-modal');
    const btnRemove = document.getElementById('btn-remove-password-modal');
    const btnLockNow = document.getElementById('btn-lock-now-password-modal');

    // Reset inputs
    document.getElementById('modal-new-password').value = '';
    document.getElementById('modal-confirm-password').value = '';
    document.getElementById('modal-password-hint').value = node.password_hint || '';
    if (document.getElementById('modal-current-password')) {
        document.getElementById('modal-current-password').value = '';
    }
    errorEl.style.display = 'none';
    errorEl.textContent = '';

    const hasPassword = !!node.password_hash;
    const isUnlocked = state.unlockedNotes.has(nodeId);

    if (!hasPassword) {
        modalTitle.textContent = 'Password Lock Note';
        modalDesc.textContent = `Set a secret password to lock "${node.title || 'this note'}":`;
        setFields.style.display = 'block';
        if (removeFields) removeFields.style.display = 'none';
        btnSave.style.display = 'inline-flex';
        btnSave.textContent = 'Set Password';
        btnRemove.style.display = 'none';
        if (btnLockNow) btnLockNow.style.display = 'none';
    } else {
        modalTitle.textContent = 'Manage Note Password Lock';
        if (isUnlocked) {
            modalDesc.textContent = `"${node.title || 'This note'}" is currently unlocked. You can lock it now, change the password, or remove protection:`;
            setFields.style.display = 'block';
            if (removeFields) removeFields.style.display = 'none';
            btnSave.style.display = 'inline-flex';
            btnSave.textContent = 'Change Password';
            btnRemove.style.display = 'inline-flex';
            btnRemove.textContent = 'Remove Lock';
            if (btnLockNow) btnLockNow.style.display = 'inline-flex';
        } else {
            modalDesc.textContent = `Enter current password to manage or remove lock for "${node.title || 'this note'}":`;
            setFields.style.display = 'block';
            if (removeFields) removeFields.style.display = 'block';
            btnSave.style.display = 'inline-flex';
            btnSave.textContent = 'Change Password';
            btnRemove.style.display = 'inline-flex';
            btnRemove.textContent = 'Remove Lock';
            if (btnLockNow) btnLockNow.style.display = 'none';
        }
    }

    modal.style.display = 'flex';
    setTimeout(() => {
        if (!hasPassword || isUnlocked) {
            const newPwdInput = document.getElementById('modal-new-password');
            if (newPwdInput) newPwdInput.focus();
        } else if (removeFields) {
            const curPwdInput = document.getElementById('modal-current-password');
            if (curPwdInput) curPwdInput.focus();
        }
    }, 60);
}

function closePasswordLockModal() {
    const modal = document.getElementById('password-lock-modal');
    if (modal) modal.style.display = 'none';
    state.modalLockNodeId = null;
}

async function savePasswordModal() {
    const nodeId = state.modalLockNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);

    const errorEl = document.getElementById('modal-pwd-error');
    const newPwd = document.getElementById('modal-new-password').value;
    const confirmPwd = document.getElementById('modal-confirm-password').value;
    const hint = document.getElementById('modal-password-hint').value.trim();

    // If node already has password and is not unlocked in session, verify current password first
    if (node.password_hash && !state.unlockedNotes.has(nodeId)) {
        const curPwd = document.getElementById('modal-current-password').value;
        if (!curPwd) {
            errorEl.textContent = 'Please enter your current password.';
            errorEl.style.display = 'block';
            return;
        }
        const curHash = await hashNotePassword(curPwd);
        if (curHash !== node.password_hash) {
            errorEl.textContent = 'Current password does not match.';
            errorEl.style.display = 'block';
            return;
        }
    }

    if (!newPwd) {
        errorEl.textContent = 'Password cannot be empty.';
        errorEl.style.display = 'block';
        return;
    }

    if (newPwd !== confirmPwd) {
        errorEl.textContent = 'Passwords do not match. Please verify.';
        errorEl.style.display = 'block';
        return;
    }

    const newHash = await hashNotePassword(newPwd);
    node.password_hash = newHash;
    node.password_hint = hint || '';
    node.updated_at = Date.now();

    // Lock note by default upon setting password
    state.unlockedNotes.delete(nodeId);

    persistActiveNodeImmediately(nodeId, {
        password_hash: node.password_hash,
        password_hint: node.password_hint
    });
    uploadSingleNodeToDrive(nodeId, true);

    closePasswordLockModal();
    if (state.activeNodeId === nodeId) {
        selectNode(nodeId);
    }
    renderTree();
    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
    showToast('🔐 Note password set and locked!', 'success');
}

async function removePasswordModal() {
    const nodeId = state.modalLockNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);

    const errorEl = document.getElementById('modal-pwd-error');

    // If not unlocked in this session, require current password
    if (node.password_hash && !state.unlockedNotes.has(nodeId)) {
        const curPwd = document.getElementById('modal-current-password').value;
        if (!curPwd) {
            errorEl.textContent = 'Please enter current password to remove lock.';
            errorEl.style.display = 'block';
            return;
        }
        const curHash = await hashNotePassword(curPwd);
        if (curHash !== node.password_hash) {
            errorEl.textContent = 'Current password does not match.';
            errorEl.style.display = 'block';
            return;
        }
    }

    delete node.password_hash;
    delete node.password_hint;
    node.updated_at = Date.now();
    state.unlockedNotes.delete(nodeId);

    persistActiveNodeImmediately(nodeId, {
        password_hash: null,
        password_hint: null
    });
    uploadSingleNodeToDrive(nodeId, true);

    closePasswordLockModal();
    if (state.activeNodeId === nodeId) {
        selectNode(nodeId);
    }
    renderTree();
    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
    showToast('🔓 Password lock removed from note.', 'info');
}

function lockNowModal() {
    const nodeId = state.modalLockNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    state.unlockedNotes.delete(nodeId);
    closePasswordLockModal();
    if (state.activeNodeId === nodeId) {
        selectNode(nodeId);
    }
    renderTree();
    if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
        renderAllNotesView();
    }
    showToast('🔒 Note locked.', 'info');
}

async function submitUnlockPassword() {
    const nodeId = state.activeNodeId;
    if (!nodeId || !state.nodes.has(nodeId)) return;
    const node = state.nodes.get(nodeId);
    if (!node || !node.password_hash) return;

    const input = document.getElementById('note-unlock-password-input');
    const errorEl = document.getElementById('note-unlock-error');
    if (!input) return;

    const entered = input.value;
    if (!entered) {
        if (errorEl) {
            errorEl.textContent = 'Please enter your password.';
            errorEl.style.display = 'block';
        }
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 400);
        return;
    }

    const hashed = await hashNotePassword(entered);
    if (hashed === node.password_hash) {
        state.unlockedNotes.add(nodeId);
        input.value = '';
        if (errorEl) errorEl.style.display = 'none';
        showToast('🔓 Note unlocked successfully!', 'success');
        selectNode(nodeId);
        renderTree();
        if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
            renderAllNotesView();
        }
    } else {
        if (errorEl) {
            errorEl.textContent = 'Incorrect password. Please try again.';
            errorEl.style.display = 'block';
        }
        input.classList.add('shake');
        setTimeout(() => input.classList.remove('shake'), 400);
        input.select();
    }
}

function handleTogglePasswordLockClick() {
    if (!state.activeNodeId || !state.nodes.has(state.activeNodeId)) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    if (!node.password_hash) {
        openPasswordLockModal(state.activeNodeId);
    } else if (state.unlockedNotes.has(state.activeNodeId)) {
        state.unlockedNotes.delete(state.activeNodeId);
        selectNode(state.activeNodeId);
        renderTree();
        if (typeof isAllNotesViewActive === 'function' && isAllNotesViewActive()) {
            renderAllNotesView();
        }
        showToast('🔒 Note locked with password.', 'info');
    } else {
        const input = document.getElementById('note-unlock-password-input');
        if (input) input.focus();
    }
}

// --- Selection Management & Safe Cursor Insertion ---
function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (noteEditor && noteEditor.contains(range.commonAncestorContainer)) {
            state.savedSelectionRange = range.cloneRange();
        }
    }
}

function restoreSelection() {
    if (state.savedSelectionRange) {
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(state.savedSelectionRange);
        return true;
    }
    return false;
}

// --- Cursor-Safe HTML Insertion (Prevents Element Conflicts) ---
function insertHtmlAtCursor(html) {
    if (state.isReadOnly) return;
    noteEditor.focus();
    restoreSelection();
    const sel = window.getSelection();
    let range = null;

    if (sel && sel.rangeCount > 0) {
        range = sel.getRangeAt(0);
        if (!noteEditor.contains(range.commonAncestorContainer)) {
            range = null;
        }
    }

    if (!range) {
        range = document.createRange();
        range.selectNodeContents(noteEditor);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
    }

    // If cursor is inside an image or specialized container, safely step outside to prevent entrapment
    let container = range.commonAncestorContainer;
    if (container.nodeType === 3) container = container.parentNode;
    const specialParent = container.closest?.('.editor-img-wrap, .neon-banner-card, .flow-steps-container, .metric-card-grid, .code-box, .pill-badge, .arrow-divider, .note-toggle-block, .math-formula-box');
    if (specialParent && specialParent.parentNode) {
        range = document.createRange();
        range.setStartAfter(specialParent);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    }

    range.deleteContents();

    const el = document.createElement('div');
    el.innerHTML = html;
    const frag = document.createDocumentFragment();
    let node, lastNode;
    while ((node = el.firstChild)) {
        lastNode = frag.appendChild(node);
    }
    range.insertNode(frag);

    if (lastNode) {
        range = document.createRange();
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
    }

    saveSelection();
    handleEditorInput();
    updateDocumentStats();
}

function toggleRibbonPopover(menuId, buttonEl, e) {
    if (e) {
        e.preventDefault();
        e.stopPropagation();
    }
    saveSelection();
    const targetMenu = document.getElementById(menuId);
    if (!targetMenu) return;
    const isShowing = targetMenu.style.display !== 'none' && targetMenu.style.display !== '';
    closeAllRibbonPopovers();
    if (!isShowing) {
        // Mount to document.body so parent overflow-x / clipping NEVER cuts off the popover
        if (targetMenu.parentNode !== document.body) {
            document.body.appendChild(targetMenu);
        }

        targetMenu.style.display = targetMenu.classList.contains('emoji-grid-popover') ? 'grid' : 'flex';

        // Precise positioning based on the triggering button
        const btn = buttonEl || (e ? (e.currentTarget || (e.target && e.target.closest('button'))) : null);
        if (btn) {
            const btnRect = btn.getBoundingClientRect();
            targetMenu.style.position = 'fixed';
            targetMenu.style.zIndex = '999999';

            // Reset temp coordinates to measure rendered dimensions
            targetMenu.style.left = '0px';
            targetMenu.style.top = '0px';
            targetMenu.style.right = 'auto';

            const menuWidth = targetMenu.offsetWidth || 210;
            const menuHeight = targetMenu.offsetHeight || 220;

            // Vertical placement: below button, or flip above if near bottom
            if (btnRect.bottom + menuHeight + 12 > window.innerHeight && btnRect.top - menuHeight > 12) {
                targetMenu.style.top = `${Math.max(8, btnRect.top - menuHeight - 4)}px`;
            } else {
                targetMenu.style.top = `${btnRect.bottom + 4}px`;
            }

            // Horizontal placement: align left with button; flip to right if overflows window
            if (btnRect.left + menuWidth > window.innerWidth - 12) {
                targetMenu.style.left = 'auto';
                targetMenu.style.right = `${Math.max(10, window.innerWidth - btnRect.right)}px`;
            } else {
                targetMenu.style.left = `${Math.max(10, btnRect.left)}px`;
                targetMenu.style.right = 'auto';
            }
        }
    }
}

function closeAllRibbonPopovers() {
    document.querySelectorAll('.ribbon-popover-menu').forEach(m => {
        m.style.display = 'none';
    });
}

function setupRibbonTabs() {
    const tabsList = document.querySelector('.ribbon-tabs-list');
    const tabButtons = document.querySelectorAll('.ribbon-tab-nav-btn');
    const tabPanes = document.querySelectorAll('.ribbon-tab-pane');
    if (!tabButtons.length) return;

    function switchRibbonTab(tabId) {
        let matched = false;
        tabButtons.forEach(btn => {
            const isActive = btn.dataset.tab === tabId;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            if (isActive) matched = true;
        });

        // Fallback to home if tabId was not found
        if (!matched && tabButtons[0]) {
            tabId = tabButtons[0].dataset.tab;
            tabButtons[0].classList.add('active');
            tabButtons[0].setAttribute('aria-selected', 'true');
        }

        tabPanes.forEach(pane => {
            pane.classList.toggle('active', pane.id === tabId);
        });

        closeAllRibbonPopovers();
        try {
            localStorage.setItem('cybernote_active_ribbon_tab', tabId);
        } catch (_) {}
    }

    if (tabsList) {
        tabsList.addEventListener('click', (e) => {
            const btn = e.target.closest('.ribbon-tab-nav-btn');
            if (!btn) return;
            e.preventDefault();
            const targetTab = btn.dataset.tab;
            if (targetTab) switchRibbonTab(targetTab);
        });
    } else {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = btn.dataset.tab;
                if (targetTab) switchRibbonTab(targetTab);
            });
        });
    }

    // Restore saved tab or default to first tab (tab-pane-home)
    let savedTab = 'tab-pane-home';
    try {
        savedTab = localStorage.getItem('cybernote_active_ribbon_tab') || 'tab-pane-home';
    } catch (_) {}
    switchRibbonTab(savedTab);
}

// Helper to locate existing styled text span for combining or modifying effects
function getActiveStyledSpan(range) {
    if (!range) return null;
    let node = range.commonAncestorContainer;
    if (node.nodeType === Node.TEXT_NODE) node = node.parentNode;
    if (node && noteEditor.contains(node)) {
        const found = node.closest('.neon-text, [class*="anim-"]');
        if (found && noteEditor.contains(found)) return found;
    }
    if (range.startContainer) {
        let sNode = range.startContainer.nodeType === Node.TEXT_NODE ? range.startContainer.parentNode : range.startContainer;
        let sFound = sNode?.closest?.('.neon-text, [class*="anim-"]');
        if (sFound && noteEditor.contains(sFound)) return sFound;
    }
    if (range.endContainer) {
        let eNode = range.endContainer.nodeType === Node.TEXT_NODE ? range.endContainer.parentNode : range.endContainer;
        let eFound = eNode?.closest?.('.neon-text, [class*="anim-"]');
        if (eFound && noteEditor.contains(eFound)) return eFound;
    }
    return null;
}

function applyNeonEffect(color) {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    restoreSelection();
    let sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !noteEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        noteEditor.focus();
        sel = window.getSelection();
    }
    if (!sel || sel.rangeCount === 0) return;

    let range = sel.getRangeAt(0);
    let targetSpan = getActiveStyledSpan(range);

    // If no existing span and range is collapsed, auto-expand to word
    if (!targetSpan && range.collapsed) {
        const node = range.startContainer;
        if (node && node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent;
            let start = range.startOffset;
            let end = range.endOffset;
            while (start > 0 && /\S/.test(text[start - 1])) start--;
            while (end < text.length && /\S/.test(text[end])) end++;
            if (start < end) {
                range = document.createRange();
                range.setStart(node, start);
                range.setEnd(node, end);
                sel.removeAllRanges();
                sel.addRange(range);
                targetSpan = getActiveStyledSpan(range);
            }
        }
    }

    const neonColors = ['neon-cyan', 'neon-pink', 'neon-green', 'neon-purple', 'neon-gold'];

    if (targetSpan) {
        if (color === 'none') {
            targetSpan.classList.remove('neon-text', ...neonColors);
            if (!Array.from(targetSpan.classList).some(c => c.startsWith('anim-'))) {
                const parent = targetSpan.parentNode;
                while (targetSpan.firstChild) {
                    parent.insertBefore(targetSpan.firstChild, targetSpan);
                }
                targetSpan.remove();
            }
        } else {
            targetSpan.classList.remove(...neonColors);
            targetSpan.classList.add('neon-text', `neon-${color}`);
        }
        const newRange = document.createRange();
        newRange.selectNodeContents(targetSpan);
        sel.removeAllRanges();
        sel.addRange(newRange);
        saveSelection();
        handleEditorInput();
        return;
    }

    if (color === 'none') return;

    if (range.collapsed) {
        insertHtmlAtCursor(`<span class="neon-text neon-${color}">Glowing Neon Text</span>&nbsp;`);
        return;
    }

    // Wrap selection
    const span = document.createElement('span');
    span.className = `neon-text neon-${color}`;
    const frag = range.extractContents();
    span.appendChild(frag);
    range.insertNode(span);

    const newRange = document.createRange();
    newRange.selectNodeContents(span);
    sel.removeAllRanges();
    sel.addRange(newRange);

    saveSelection();
    handleEditorInput();
}

function applyAnimatedText(type) {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    restoreSelection();
    let sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !noteEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        noteEditor.focus();
        sel = window.getSelection();
    }
    if (!sel || sel.rangeCount === 0) return;

    let range = sel.getRangeAt(0);
    let targetSpan = getActiveStyledSpan(range);

    // If no existing span and range is collapsed, auto-expand to word
    if (!targetSpan && range.collapsed) {
        const node = range.startContainer;
        if (node && node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent;
            let start = range.startOffset;
            let end = range.endOffset;
            while (start > 0 && /\S/.test(text[start - 1])) start--;
            while (end < text.length && /\S/.test(text[end])) end++;
            if (start < end) {
                range = document.createRange();
                range.setStart(node, start);
                range.setEnd(node, end);
                sel.removeAllRanges();
                sel.addRange(range);
                targetSpan = getActiveStyledSpan(range);
            }
        }
    }

    const animClasses = [
        'anim-rainbow-text',
        'anim-pulse-text',
        'anim-float-text',
        'anim-glitch-text',
        'anim-shimmer-text',
        'anim-bounce-text',
        'anim-flicker-text',
        'anim-hue-text',
        'anim-flame-text',
        'anim-blink-text',
        'anim-pop-text'
    ];

    if (targetSpan) {
        targetSpan.classList.remove(...animClasses);
        if (type !== 'none') {
            targetSpan.classList.add(`anim-${type}-text`);
        } else {
            if (!targetSpan.classList.contains('neon-text')) {
                const parent = targetSpan.parentNode;
                while (targetSpan.firstChild) {
                    parent.insertBefore(targetSpan.firstChild, targetSpan);
                }
                targetSpan.remove();
            }
        }
        const newRange = document.createRange();
        newRange.selectNodeContents(targetSpan);
        sel.removeAllRanges();
        sel.addRange(newRange);
        saveSelection();
        handleEditorInput();
        pushHistorySnapshot(true);
        return;
    }

    if (type === 'none') return;

    if (range.collapsed) {
        const sampleMap = {
            rainbow: 'Rainbow Flowing Title',
            pulse: 'Pulsing Ambient Text',
            float: 'Floating Waves Text',
            glitch: 'Cyber Glitch Effect',
            shimmer: 'Metallic Shimmering Text',
            bounce: 'Bouncing Energetic Text',
            flicker: 'Flickering Neon Lamp',
            hue: 'Hue Cycling Spectrum',
            flame: 'Blazing Flame Text',
            blink: 'Terminal Blinking Text',
            pop: 'Heartbeat Zoom Pop'
        };
        const defaultText = sampleMap[type] || 'Animated Styled Text';
        insertHtmlAtCursor(`<span class="anim-${type}-text">${defaultText}</span>&nbsp;`);
        pushHistorySnapshot(true);
        return;
    }

    // Wrap selection
    const span = document.createElement('span');
    span.className = `anim-${type}-text`;
    const frag = range.extractContents();
    span.appendChild(frag);
    range.insertNode(span);

    const newRange = document.createRange();
    newRange.selectNodeContents(span);
    sel.removeAllRanges();
    sel.addRange(newRange);

    saveSelection();
    handleEditorInput();
    pushHistorySnapshot(true);
}

function insertSymbol(sym) {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    insertHtmlAtCursor(`&nbsp;${sym}&nbsp;`);
}

function insertEmoji(emoji) {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    insertHtmlAtCursor(`&nbsp;${emoji}&nbsp;`);
}

function insertFlowSteps() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="flow-steps-container" contenteditable="false">
            <span class="flow-step-badge" contenteditable="true">Step 1: Input</span>
            <span class="flow-arrow-icon">➔</span>
            <span class="flow-step-badge" contenteditable="true">Step 2: Process</span>
            <span class="flow-arrow-icon">➔</span>
            <span class="flow-step-badge" contenteditable="true">Step 3: Complete</span>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertArrowDivider() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="arrow-divider" contenteditable="false">
            <span class="arrow-divider-line"></span>
            <span class="arrow-divider-badge">NEXT SECTION ➔</span>
            <span class="arrow-divider-line"></span>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertNeonBanner() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="neon-banner-card">
            <div class="neon-banner-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                <span>Important Highlight</span>
            </div>
            <div>Enter your key takeaways, instructions or summary here...</div>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertPillBadge(type) {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    let badgeHtml = '';
    if (type === 'success') {
        badgeHtml = `&nbsp;<span class="pill-badge pill-success" contenteditable="false">✓ DONE</span>&nbsp;`;
    } else if (type === 'priority') {
        badgeHtml = `&nbsp;<span class="pill-badge pill-priority" contenteditable="false">🔥 HIGH</span>&nbsp;`;
    } else if (type === 'cyber') {
        badgeHtml = `&nbsp;<span class="pill-badge pill-cyber" contenteditable="false">🛡️ SECURE</span>&nbsp;`;
    } else {
        badgeHtml = `&nbsp;<span class="pill-badge pill-pending" contenteditable="false">⏳ PENDING</span>&nbsp;`;
    }
    insertHtmlAtCursor(badgeHtml);
}

function insertMetricTile() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="metric-card-grid">
            <div class="metric-card-tile">
                <div class="metric-card-val" contenteditable="true">99.9%</div>
                <div class="metric-card-lbl" contenteditable="true">Uptime / Success</div>
            </div>
            <div class="metric-card-tile">
                <div class="metric-card-val" contenteditable="true">256-bit</div>
                <div class="metric-card-lbl" contenteditable="true">E2EE Security</div>
            </div>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertToggleBlock() {
    if (state.isReadOnly) return;
    const html = `
        <details class="note-toggle-block" open>
            <summary contenteditable="true">▶ Click to expand or collapse</summary>
            <div class="toggle-content" contenteditable="true">
                <p>Hidden notes or details here...</p>
            </div>
        </details>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertMathBox() {
    if (state.isReadOnly) return;
    const html = `
        <div class="math-formula-box" contenteditable="true">
            f(x) = \\int_{0}^{\\infty} e^{-x^2} dx = \\frac{\\sqrt{\\pi}}{2}
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertKbdBadge() {
    if (state.isReadOnly) return;
    restoreSelection();
    const sel = window.getSelection();
    let text = 'Ctrl + S';
    if (sel && sel.rangeCount > 0 && !sel.isCollapsed && noteEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        text = sel.getRangeAt(0).toString() || text;
    }
    const html = `<kbd class="editor-kbd">${escapeHtml(text)}</kbd>&nbsp;`;
    insertHtmlAtCursor(html);
}

function handleTextCaseChange(caseType) {
    if (state.isReadOnly || !caseType) return;
    restoreSelection();
    let sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !noteEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        noteEditor.focus();
        sel = window.getSelection();
    }
    if (!sel || sel.rangeCount === 0) return;

    let range = sel.getRangeAt(0);

    // If selection is collapsed, automatically expand to the word at the cursor
    if (range.collapsed) {
        const node = range.startContainer;
        if (node && node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent;
            let start = range.startOffset;
            let end = range.endOffset;
            while (start > 0 && /\S/.test(text[start - 1])) start--;
            while (end < text.length && /\S/.test(text[end])) end++;
            if (start < end) {
                range = document.createRange();
                range.setStart(node, start);
                range.setEnd(node, end);
                sel.removeAllRanges();
                sel.addRange(range);
            }
        }
    }

    if (range.collapsed) return;

    const frag = range.cloneContents();
    const walker = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT, null, false);
    let textNode;
    let hasText = false;
    while ((textNode = walker.nextNode())) {
        const val = textNode.nodeValue;
        if (!val || val.length === 0) continue;
        hasText = true;
        if (caseType === 'upper') {
            textNode.nodeValue = val.toUpperCase();
        } else if (caseType === 'lower') {
            textNode.nodeValue = val.toLowerCase();
        } else if (caseType === 'title') {
            textNode.nodeValue = val.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase());
        } else if (caseType === 'sentence') {
            textNode.nodeValue = val.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
        }
    }

    if (!hasText) return;

    range.deleteContents();

    const firstChild = frag.firstChild;
    const lastChild = frag.lastChild;
    range.insertNode(frag);

    if (firstChild && lastChild) {
        const newRange = document.createRange();
        newRange.setStartBefore(firstChild);
        newRange.setEndAfter(lastChild);
        sel.removeAllRanges();
        sel.addRange(newRange);
    }

    saveSelection();
    handleEditorInput();
    updateDocumentStats();
}

function insertTimeline() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="note-timeline-card" contenteditable="false">
            <div class="timeline-step">
                <div class="step-num">1</div>
                <div class="step-content" contenteditable="true">
                    <b>Phase 1: Planning & Setup</b>
                    <div>Define requirements and configure environment.</div>
                </div>
            </div>
            <div class="timeline-step">
                <div class="step-num">2</div>
                <div class="step-content" contenteditable="true">
                    <b>Phase 2: Execution & Testing</b>
                    <div>Implement features and run automated tests.</div>
                </div>
            </div>
            <div class="timeline-step">
                <div class="step-num">3</div>
                <div class="step-content" contenteditable="true">
                    <b>Phase 3: Launch & Sync</b>
                    <div>Deploy to production and sync cloud backups.</div>
                </div>
            </div>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertQuoteCard() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `
        <div class="note-quote-card" contenteditable="true">
            <div class="quote-text">“Simplicity is prerequisite for reliability.”</div>
            <div class="quote-author">— Edsger W. Dijkstra</div>
        </div>
        <p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertFancyDivider() {
    closeAllRibbonPopovers();
    if (state.isReadOnly) return;
    const html = `<div class="fancy-divider-gradient" contenteditable="false"></div><p><br></p>`;
    insertHtmlAtCursor(html);
}

function toggleZenMode() {
    const isZen = document.body.classList.toggle('zen-mode-active');
    const btn = document.getElementById('btn-zen-mode');
    if (btn) btn.classList.toggle('active', isZen);
    showToast(isZen ? 'Zen Focus Mode activated' : 'Zen Focus Mode exited');
}

function htmlToMarkdown(html, title) {
    const temp = document.createElement('div');
    temp.innerHTML = html;

    temp.querySelectorAll('h1').forEach(el => el.replaceWith(`\n# ${el.textContent}\n`));
    temp.querySelectorAll('h2').forEach(el => el.replaceWith(`\n## ${el.textContent}\n`));
    temp.querySelectorAll('h3').forEach(el => el.replaceWith(`\n### ${el.textContent}\n`));
    temp.querySelectorAll('h4').forEach(el => el.replaceWith(`\n#### ${el.textContent}\n`));
    temp.querySelectorAll('p').forEach(el => el.replaceWith(`\n${el.textContent}\n`));
    temp.querySelectorAll('b, strong').forEach(el => el.replaceWith(`**${el.textContent}**`));
    temp.querySelectorAll('i, em').forEach(el => el.replaceWith(`*${el.textContent}*`));
    temp.querySelectorAll('code').forEach(el => el.replaceWith(`\`${el.textContent}\``));
    temp.querySelectorAll('blockquote').forEach(el => el.replaceWith(`\n> ${el.textContent}\n`));
    temp.querySelectorAll('li').forEach(el => el.replaceWith(`\n- ${el.textContent}`));
    temp.querySelectorAll('hr').forEach(el => el.replaceWith(`\n---\n`));

    return `# ${title}\n\n${temp.textContent.trim()}\n`;
}

function exportNoteAs(format) {
    closeAllRibbonPopovers();
    if (!state.activeNodeId) {
        showToast('Please select a note to export');
        return;
    }
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;
    if (node.is_folder || node.icon === 'folder' || node.type === 'folder') {
        showToast('Folders cannot be exported as single notes');
        return;
    }
    if (node.password_hash && !state.unlockedNotes.has(node.id)) {
        showToast('Note is password locked. Unlock it first before exporting.', 'warning');
        return;
    }
    const title = node.title || 'Untitled Note';
    const content = noteEditor.innerHTML || node.content || '';
    let data = '';
    let mime = 'text/plain';

    if (format === 'md') {
        data = htmlToMarkdown(content, title);
        mime = 'text/markdown';
    } else if (format === 'html') {
        data = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${escapeHtml(title)}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #222; }
        h1 { border-bottom: 2px solid #eee; padding-bottom: 8px; }
        table { border-collapse: collapse; width: 100%; margin: 16px 0; }
        th, td { border: 1px solid #ccc; padding: 8px 12px; }
        th { background: #f5f5f5; }
        code { background: #f0f0f0; padding: 2px 6px; border-radius: 4px; font-family: monospace; }
        blockquote { border-left: 4px solid #89b4fa; margin: 16px 0; padding-left: 12px; color: #555; }
    </style>
</head>
<body>
    <h1>${escapeHtml(title)}</h1>
    ${content}
</body>
</html>`;
        mime = 'text/html';
    } else if (format === 'txt') {
        data = `${title}\n${'='.repeat(title.length)}\n\n${noteEditor.innerText || ''}`;
        mime = 'text/plain';
    } else if (format === 'json') {
        data = JSON.stringify(node, null, 2);
        mime = 'application/json';
    }

    const blob = new Blob([data], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^\w\s-]/g, '').trim() || 'note'}.${format}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`✓ Exported note as .${format}`);
}

function handlePrintNote() {
    window.print();
}

function updateDocumentStats() {
    const badge = document.getElementById('ribbon-word-count');
    const quickBadge = document.getElementById('ribbon-quick-word-count');
    if (!noteEditor) return;
    const text = noteEditor.innerText || '';
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text.length > 0 ? text.split(/\r\n|\r|\n/).length : 0;
    const readTime = Math.max(1, Math.ceil(words / 200));
    if (badge) {
        badge.textContent = `${lines} lines • ${words} words • ${readTime}m read`;
        badge.title = `${lines} lines, ${words} words, ${chars} characters, ~${readTime} min read time`;
    }
    if (quickBadge) {
        quickBadge.textContent = `${lines} lines • ${words} words`;
        quickBadge.title = `${lines} lines, ${words} words, ${chars} characters, ~${readTime} min read time`;
    }
}

// Expose functions globally for inline HTML onclick handlers
window.setupRibbonTabs = setupRibbonTabs;
window.toggleRibbonPopover = toggleRibbonPopover;
window.closeAllRibbonPopovers = closeAllRibbonPopovers;
window.applyNeonEffect = applyNeonEffect;
window.applyAnimatedText = applyAnimatedText;
window.insertSymbol = insertSymbol;
window.insertEmoji = insertEmoji;
window.insertFlowSteps = insertFlowSteps;
window.insertArrowDivider = insertArrowDivider;
window.insertNeonBanner = insertNeonBanner;
window.insertPillBadge = insertPillBadge;
window.insertMetricTile = insertMetricTile;
window.insertToggleBlock = insertToggleBlock;
window.insertMathBox = insertMathBox;
window.insertKbdBadge = insertKbdBadge;
window.handleTextCaseChange = handleTextCaseChange;
window.handlePrintNote = handlePrintNote;
window.updateDocumentStats = updateDocumentStats;
window.createNewRootNode = createNewRootNode;
window.createSubNode = createSubNode;
window.openPaintModal = openPaintModal;
window.closePaintModal = closePaintModal;
window.openShapeModal = openShapeModal;
window.closeShapeModal = closeShapeModal;
window.insertShapeDirect = insertShapeDirect;
window.exportNoteAs = exportNoteAs;
window.insertTimeline = insertTimeline;
window.insertQuoteCard = insertQuoteCard;
window.insertFancyDivider = insertFancyDivider;
window.toggleZenMode = toggleZenMode;
window.performUndo = performUndo;
window.performRedo = performRedo;
window.syncActiveNoteDirectly = syncActiveNoteDirectly;

function applyTextColorQuick(color) {
    if (state.isReadOnly) return;
    execFormat('foreColor', color);
    const ind = document.getElementById('text-color-indicator');
    if (ind) ind.style.backgroundColor = color;
    const picker = document.getElementById('text-color-picker');
    if (picker) picker.value = color;
}
window.applyTextColorQuick = applyTextColorQuick;

// --- WYSIWYG Formatting Actions ---
function ensureEditorSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
        const currentRange = sel.getRangeAt(0);
        if (noteEditor.contains(currentRange.commonAncestorContainer)) {
            return currentRange;
        }
    }
    if (restoreSelection()) {
        const restoredSel = window.getSelection();
        if (restoredSel && restoredSel.rangeCount > 0) {
            const restoredRange = restoredSel.getRangeAt(0);
            if (noteEditor.contains(restoredRange.commonAncestorContainer)) {
                return restoredRange;
            }
        }
    }
    const range = document.createRange();
    range.selectNodeContents(noteEditor);
    range.collapse(false);
    if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
    }
    return range;
}

function applyCollapsedColorSpan(range, command, color) {
    const styleProp = command === 'hiliteColor' ? 'backgroundColor' : 'color';
    const container = range.startContainer;
    const containerEl = container.nodeType === Node.TEXT_NODE ? container.parentElement : container;
    const existingSpan = containerEl?.closest('span[data-color-typing="true"]');

    let targetTextNode = null;
    if (existingSpan && noteEditor.contains(existingSpan) && (existingSpan.textContent || '').replace(/\u200B/g, '') === '') {
        existingSpan.style[styleProp] = color;
        if (existingSpan.firstChild && existingSpan.firstChild.nodeType === Node.TEXT_NODE) {
            targetTextNode = existingSpan.firstChild;
        } else {
            targetTextNode = document.createTextNode('\u200B');
            existingSpan.textContent = '';
            existingSpan.appendChild(targetTextNode);
        }
    } else {
        const span = document.createElement('span');
        span.setAttribute('data-color-typing', 'true');
        span.style[styleProp] = color;
        targetTextNode = document.createTextNode('\u200B');
        span.appendChild(targetTextNode);
        range.insertNode(span);
    }

    const sel = window.getSelection();
    if (sel && targetTextNode) {
        const newRange = document.createRange();
        newRange.setStart(targetTextNode, targetTextNode.nodeValue.length);
        newRange.collapse(true);
        sel.removeAllRanges();
        sel.addRange(newRange);
    }
    saveSelection();
}

function cleanupColorTypingSpans() {
    if (!noteEditor) return;
    const typingSpans = noteEditor.querySelectorAll('span[data-color-typing="true"]');
    if (!typingSpans.length) return;

    const sel = window.getSelection();
    const isCollapsed = sel && sel.rangeCount > 0 && sel.isCollapsed;
    const anchorNode = isCollapsed ? sel.anchorNode : null;
    const anchorOffset = isCollapsed ? sel.anchorOffset : 0;

    typingSpans.forEach((span) => {
        const rawText = span.textContent || '';
        const cleanText = rawText.replace(/\u200B/g, '');
        if (cleanText.length === 0) return;

        const walker = document.createTreeWalker(span, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) {
            const val = textNode.nodeValue || '';
            if (!val.includes('\u200B')) continue;

            if (textNode === anchorNode) {
                const beforeCursor = val.slice(0, anchorOffset);
                const removedBefore = (beforeCursor.match(/\u200B/g) || []).length;
                textNode.nodeValue = val.replace(/\u200B/g, '');
                const newOffset = Math.max(0, Math.min(textNode.nodeValue.length, anchorOffset - removedBefore));
                const newRange = document.createRange();
                newRange.setStart(textNode, newOffset);
                newRange.collapse(true);
                sel.removeAllRanges();
                sel.addRange(newRange);
            } else {
                textNode.nodeValue = val.replace(/\u200B/g, '');
            }
        }
        span.removeAttribute('data-color-typing');
    });
}

function execFormat(command, value = null) {
    if (state.isReadOnly) return;
    const hadEditorFocus = document.activeElement === noteEditor || noteEditor.contains(document.activeElement);
    if (!hadEditorFocus) {
        noteEditor.focus({ preventScroll: true });
        restoreSelection();
    }
    const range = ensureEditorSelection();
    if ((command === 'foreColor' || command === 'hiliteColor') && value && range && range.collapsed) {
        applyCollapsedColorSpan(range, command, value);
    } else {
        document.execCommand(command, false, value);
        saveSelection();
    }
    handleEditorInput();
    pushHistorySnapshot(true);
}

function handleFontFamilyChange(font) {
    if (state.isReadOnly) return;
    noteEditor.focus();
    restoreSelection();
    if (font === 'inherit') {
        document.execCommand('fontName', false, '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif');
    } else {
        document.execCommand('fontName', false, font);
    }
    handleEditorInput();
}

function handleFontSizeChange(size) {
    if (state.isReadOnly) return;
    noteEditor.focus();
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    const span = document.createElement('span');
    span.style.fontSize = size;
    try {
        range.surroundContents(span);
    } catch (e) {
        document.execCommand('fontSize', false, '3');
    }
    handleEditorInput();
}

function handleHeadingChange(val) {
    if (state.isReadOnly) return;
    noteEditor.focus();
    if (val === 'p') {
        document.execCommand('formatBlock', false, '<p>');
    } else {
        document.execCommand('formatBlock', false, `<${val}>`);
    }
    handleEditorInput();
}

function handleCalloutInsert(type) {
    if (state.isReadOnly || !type) return;
    const calloutSvgs = {
        tip: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`,
        warning: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        danger: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>`
    };
    const html = `
        <div class="callout-box callout-${type}" contenteditable="false">
            <span class="callout-icon">${calloutSvgs[type] || calloutSvgs.info}</span>
            <div class="callout-content" contenteditable="true">Callout note text here...</div>
        </div><p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertTodoItem() {
    if (state.isReadOnly) return;
    const html = `
        <div class="todo-item" contenteditable="false">
            <input type="checkbox" onchange="if(this.checked){this.setAttribute('checked','checked')}else{this.removeAttribute('checked')} this.nextElementSibling.classList.toggle('todo-done', this.checked); if(typeof handleEditorInput==='function') handleEditorInput();">
            <span contenteditable="true" class="todo-text">Checklist task</span>
        </div><p><br></p>
    `;
    insertHtmlAtCursor(html);
}

function insertTimestamp() {
    if (state.isReadOnly) return;
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = ` [${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}] `;
    insertHtmlAtCursor(`<b>${stamp}</b>`);
}

function insertDivider() {
    if (state.isReadOnly) return;
    execFormat('insertHorizontalRule');
}

function insertHyperlink() {
    if (state.isReadOnly) return;
    const rawUrl = prompt('Enter Web Link URL (e.g. https://github.com):');
    if (!rawUrl) return;
    const trimmed = rawUrl.trim();
    if (/^(javascript|data|vbscript):/i.test(trimmed)) {
        showToast('Invalid or unsafe link URL.', 'warning');
        return;
    }
    const safeUrl = /^(https?:\/\/|mailto:|#|\/)/i.test(trimmed) ? trimmed : `https://${trimmed}`;
    execFormat('createLink', safeUrl);
}


// --- CodeBox Modal & Insertion ---
function openCodeBoxModal() {
    saveSelection();
    document.getElementById('codebox-modal').style.display = 'flex';
    document.getElementById('codebox-text').focus();
}

function closeCodeBoxModal() {
    document.getElementById('codebox-modal').style.display = 'none';
}

function confirmInsertCodeBox() {
    if (state.isReadOnly) return;
    const lang = document.getElementById('codebox-lang').value || 'bash';
    const code = document.getElementById('codebox-text').value;
    const cleanCode = escapeHtml(code);

    restoreSelection();
    const html = `
        <div class="code-box" contenteditable="false">
            <div class="code-box-header">
                <span>${lang.toUpperCase()}</span>
                <button class="btn-copy-code" onclick="copySnippet(this)"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copy Code</button>
            </div>
            <pre contenteditable="true"><code>${cleanCode || 'code snippet here...'}</code></pre>
        </div><p><br></p>
    `;
    insertHtmlAtCursor(html);
    document.getElementById('codebox-text').value = '';
    closeCodeBoxModal();
}

function copySnippet(btn) {
    const pre = btn.closest('.code-box')?.querySelector('pre code, pre');
    if (!pre) return;
    navigator.clipboard.writeText(pre.innerText).then(() => {
        showToast('Copied code to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy code.', 'warning');
    });
}

// --- Photos, Screenshots & Clipboard Paste ---
function triggerImageUpload() {
    if (state.isReadOnly) return;
    saveSelection();
    document.getElementById('image-file-input').click();
}

// --- Smart Image & Canvas Compression (Protects 15 GB Google Drive Quota) ---
function compressImageSource(dataUrl, maxDimension = 1280, quality = 0.82) {
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            let width = img.width;
            let height = img.height;

            if (width > maxDimension || height > maxDimension) {
                if (width > height) {
                    height = Math.round((height * maxDimension) / width);
                    width = maxDimension;
                } else {
                    width = Math.round((width * maxDimension) / height);
                    height = maxDimension;
                }
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            // Preserve transparency for PNG/WebP/SVG by encoding as WebP; use JPEG for opaque photos
            const hasAlphaFormat = /^data:image\/(png|webp|svg\+xml)/i.test(dataUrl);
            const mime = hasAlphaFormat ? 'image/webp' : 'image/jpeg';
            const compressed = canvas.toDataURL(mime, quality);
            resolve(compressed);
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
    });
}

function handleImageFileSelected(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        restoreSelection();
        const compressed = await compressImageSource(event.target.result);
        insertImageElement(compressed, file.name);
        handleEditorInput();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
}

function handleClipboardPaste(e) {
    if (state.isReadOnly) return;
    const items = (e.clipboardData || e.originalEvent?.clipboardData)?.items;
    if (!items) return;

    for (const item of items) {
        if (item.type.indexOf('image') === 0) {
            e.preventDefault();
            saveSelection();
            const blob = item.getAsFile();
            const reader = new FileReader();
            reader.onload = async (event) => {
                const compressed = await compressImageSource(event.target.result);
                insertImageElement(compressed, 'Pasted Screenshot');
                handleEditorInput();
            };
            reader.readAsDataURL(blob);
            return;
        }
    }
}

function insertImageElement(src, alt, align = 'center') {
    if (state.isReadOnly) return;
    noteEditor.focus();
    restoreSelection();

    const alignVal = align || 'center';
    let wrapStyle = 'margin: 14px auto; text-align: center; display: block; max-width: 100%;';
    let imgStyle = 'max-width: 100%; height: auto; border-radius: 6px; display: inline-block; margin: 0 auto;';
    if (alignVal === 'left') {
        wrapStyle = 'margin: 14px 0; text-align: left; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; border-radius: 6px; display: inline-block; margin: 0;';
    } else if (alignVal === 'right') {
        wrapStyle = 'margin: 14px 0 14px auto; text-align: right; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; border-radius: 6px; display: inline-block; margin: 0 0 0 auto;';
    }

    const html = `<div class="editor-img-wrap" data-align="${alignVal}" style="${wrapStyle}"><img src="${src}" alt="${alt || 'Image'}" style="${imgStyle}"></div><p><br></p>`;
    insertHtmlAtCursor(html);

    setTimeout(() => {
        const imgs = noteEditor.querySelectorAll('.editor-img-wrap img');
        if (imgs.length > 0) {
            selectImageElement(imgs[imgs.length - 1]);
        }
    }, 50);

    flushAndPersistActiveNode();
    handleEditorInput();
}

// Floating Image Controls & Corner Resizing
function setupImageInteractions() {
    noteEditor.addEventListener('click', (e) => {
        if (state.isReadOnly) {
            hideImageToolbar();
            hideImageResizeOverlay();
            return;
        }
        const img = e.target.tagName === 'IMG' ? e.target : e.target.closest('.editor-img-wrap')?.querySelector('img');
        if (img) {
            selectImageElement(img);
        } else if (!e.target.closest('#image-toolbar') && !e.target.closest('#image-resize-overlay') && !e.target.closest('#editor-drop-line')) {
            hideImageToolbar();
        }
    });

    setupImageResizeHandles();
    setupImageMoveInteractions();
    setupImageRotationInteractions();
    setupShapeToolbarControls();
    setupNoteShapeDrawing();

    const editorScrollArea = document.getElementById('editor-scroll-area');
    if (editorScrollArea) {
        editorScrollArea.addEventListener('click', (e) => {
            if (e.target === editorScrollArea && !state.isReadOnly) {
                noteEditor.focus();
                const sel = window.getSelection();
                if (sel) {
                    const range = document.createRange();
                    range.selectNodeContents(noteEditor);
                    range.collapse(false);
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
            }
        });
    }
}

function updateAlignmentButtonsUI(alignment) {
    const align = alignment || 'center';
    ['left', 'center', 'right', 'free'].forEach(al => {
        const tbBtn = document.getElementById(`btn-img-align-${al}`);
        if (tbBtn) tbBtn.classList.toggle('active', al === align);
        const ovBtn = document.getElementById(`btn-overlay-align-${al}`);
        if (ovBtn) ovBtn.classList.toggle('active', al === align);
    });
    const floatL = document.getElementById('btn-img-float-left');
    if (floatL) floatL.classList.toggle('active', align === 'float-left');
    const floatR = document.getElementById('btn-img-float-right');
    if (floatR) floatR.classList.toggle('active', align === 'float-right');
}

function selectImageElement(img) {
    if (state.isReadOnly) return;
    state.activeImageElement = img;
    document.querySelectorAll('.wysiwyg-canvas img').forEach(i => i.classList.remove('selected-img'));
    img.classList.add('selected-img');

    // Customize title label dynamically for Shape / Signature / Drawing / Photo
    const isShape = img.classList.contains('note-vector-shape') || !!img.closest('.editor-shape-wrap');
    const typeLabel = document.getElementById('img-tb-type-label');
    if (typeLabel) {
        if (isShape) {
            typeLabel.textContent = 'Shape:';
        } else if (img.classList.contains('note-signature-img') || img.closest('.editor-signature-wrap')) {
            typeLabel.textContent = 'Signature:';
        } else if (img.classList.contains('note-paint-img') || img.closest('.editor-paint-wrap')) {
            typeLabel.textContent = 'Drawing:';
        } else {
            typeLabel.textContent = 'Image:';
        }
    }

    // Toggle dedicated shape in-place styler
    const shapeControls = document.getElementById('shape-tb-controls');
    if (shapeControls) {
        shapeControls.style.display = isShape ? 'inline-flex' : 'none';
        if (isShape) {
            syncShapeToolbarUI(img);
        }
    }

    const btnUp = document.getElementById('btn-img-move-up');
    const btnDown = document.getElementById('btn-img-move-down');
    if (btnUp) btnUp.style.display = isShape ? 'none' : 'inline-flex';
    if (btnDown) btnDown.style.display = isShape ? 'none' : 'inline-flex';

    const wrap = img.closest('.editor-img-wrap') || img;
    const curAlign = wrap.getAttribute('data-align') || (wrap.style.textAlign || 'center');
    updateAlignmentButtonsUI(curAlign);

    imageToolbar.style.display = 'flex';
    updateImageResizeOverlay();
}

function hideImageToolbar() {
    if (state.activeImageElement) {
        state.activeImageElement.classList.remove('selected-img');
        state.activeImageElement = null;
    }
    imageToolbar.style.display = 'none';
    const overlay = document.getElementById('image-resize-overlay');
    if (overlay) overlay.style.display = 'none';
    const dropLine = document.getElementById('editor-drop-line');
    if (dropLine) dropLine.style.display = 'none';
}

function updateImageResizeOverlay() {
    const overlay = document.getElementById('image-resize-overlay');
    const scrollArea = document.getElementById('editor-scroll-area');
    if (!overlay || !scrollArea) return;

    if (!state.activeImageElement || !state.activeImageElement.isConnected) {
        overlay.style.display = 'none';
        return;
    }

    const img = state.activeImageElement;
    const wrap = img.closest('.editor-img-wrap') || img;
    const curRotate = parseInt(wrap.getAttribute('data-rotate') || '0', 10) || 0;

    const scrollRect = scrollArea.getBoundingClientRect();
    let left = 0;
    let top = 0;
    let width = 0;
    let height = 0;

    if (wrap.getAttribute('data-align') === 'free' && wrap.style.position === 'absolute' && wrap.parentNode === noteEditor) {
        const edRect = noteEditor.getBoundingClientRect();
        const edOffsetX = edRect.left - scrollRect.left - scrollArea.clientLeft + scrollArea.scrollLeft;
        const edOffsetY = edRect.top - scrollRect.top - scrollArea.clientTop + scrollArea.scrollTop;

        left = edOffsetX + parseFloat(wrap.style.left || 0);
        top = edOffsetY + parseFloat(wrap.style.top || 0);
        width = wrap.offsetWidth;
        height = wrap.offsetHeight;
    } else {
        const imgRect = img.getBoundingClientRect();
        const rawW = img.offsetWidth || imgRect.width;
        const rawH = img.offsetHeight || imgRect.height;
        const centerX = imgRect.left + imgRect.width / 2;
        const centerY = imgRect.top + imgRect.height / 2;
        width = curRotate !== 0 ? rawW : imgRect.width;
        height = curRotate !== 0 ? rawH : imgRect.height;
        left = (centerX - width / 2) - scrollRect.left - scrollArea.clientLeft + scrollArea.scrollLeft;
        top = (centerY - height / 2) - scrollRect.top - scrollArea.clientTop + scrollArea.scrollTop;
    }

    if (width === 0 || height === 0) {
        overlay.style.display = 'none';
        return;
    }

    overlay.style.display = 'block';
    overlay.style.left = `${Math.round(left)}px`;
    overlay.style.top = `${Math.round(top)}px`;
    overlay.style.width = `${Math.round(width)}px`;
    overlay.style.height = `${Math.round(height)}px`;
    overlay.style.transform = `rotate(${curRotate}deg)`;
    overlay.style.transformOrigin = 'center center';

    const badge = document.getElementById('img-dimension-badge');
    if (badge) {
        badge.textContent = `${Math.round(width)} × ${Math.round(height)}`;
    }

    const rotBadge = document.getElementById('img-overlay-rotate-badge');
    if (rotBadge) {
        rotBadge.textContent = `${curRotate}°`;
    }
    const tbRotBadge = document.getElementById('img-tb-rotate-badge');
    if (tbRotBadge) {
        tbRotBadge.textContent = `${curRotate}°`;
    }

    const controls = document.getElementById('img-overlay-controls');
    if (controls) {
        if (top < 44) {
            controls.classList.add('docked-bottom');
        } else {
            controls.classList.remove('docked-bottom');
        }
    }
}

function setupImageResizeHandles() {
    const overlay = document.getElementById('image-resize-overlay');
    if (!overlay) return;

    let isResizing = false;
    let currentHandle = null;
    let startX = 0;
    let startWidth = 0;

    overlay.querySelectorAll('.img-resize-handle').forEach(handle => {
        handle.addEventListener('mousedown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!state.activeImageElement) return;

            isResizing = true;
            currentHandle = handle.dataset.handle;
            startX = e.clientX;
            const rect = state.activeImageElement.getBoundingClientRect();
            startWidth = rect.width;

            document.body.style.userSelect = 'none';
        });

        handle.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1 || !state.activeImageElement) return;
            isResizing = true;
            currentHandle = handle.dataset.handle;
            startX = e.touches[0].clientX;
            const rect = state.activeImageElement.getBoundingClientRect();
            startWidth = rect.width;
        }, { passive: true });
    });

    window.addEventListener('mousemove', (e) => {
        if (!isResizing || !state.activeImageElement) return;
        const dx = e.clientX - startX;
        let newWidth = startWidth;

        if (currentHandle === 'se' || currentHandle === 'ne') {
            newWidth = startWidth + dx;
        } else if (currentHandle === 'sw' || currentHandle === 'nw') {
            newWidth = startWidth - dx;
        }

        const editorWidth = noteEditor.clientWidth || 600;
        newWidth = Math.max(60, Math.min(newWidth, editorWidth - 20));

        state.activeImageElement.style.width = `${Math.round(newWidth)}px`;
        state.activeImageElement.style.height = 'auto';
        updateImageResizeOverlay();
    });

    window.addEventListener('touchmove', (e) => {
        if (!isResizing || !state.activeImageElement || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        let newWidth = startWidth;

        if (currentHandle === 'se' || currentHandle === 'ne') {
            newWidth = startWidth + dx;
        } else if (currentHandle === 'sw' || currentHandle === 'nw') {
            newWidth = startWidth - dx;
        }

        const editorWidth = noteEditor.clientWidth || 600;
        newWidth = Math.max(60, Math.min(newWidth, editorWidth));

        state.activeImageElement.style.width = `${Math.round(newWidth)}px`;
        state.activeImageElement.style.height = 'auto';
        updateImageResizeOverlay();
    });

    const finishResize = () => {
        if (isResizing) {
            isResizing = false;
            currentHandle = null;
            document.body.style.userSelect = '';
            handleEditorInput();
        }
    };

    window.addEventListener('mouseup', finishResize);
    window.addEventListener('touchend', finishResize);

    const scrollArea = document.getElementById('editor-scroll-area');
    if (scrollArea) {
        scrollArea.addEventListener('scroll', updateImageResizeOverlay);
    }
    window.addEventListener('resize', updateImageResizeOverlay);
}

// Copy selected image / signature to clipboard
async function copyActiveImage() {
    if (!state.activeImageElement) return;
    const img = state.activeImageElement;

    try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width || 300;
        canvas.height = img.naturalHeight || img.height || 200;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        canvas.toBlob(async (blob) => {
            if (!blob) throw new Error('Could not extract blob from canvas');
            if (navigator.clipboard && navigator.clipboard.write) {
                await navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': blob })
                ]);
                showToast('✓ Image copied to clipboard!');
            } else if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(img.src);
                showToast('✓ Image data copied to clipboard!');
            }
        }, 'image/png');
    } catch (err) {
        console.warn('Copy image error:', err);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(img.src);
            showToast('✓ Image data copied to clipboard!');
        }
    }
}

// Global key shortcuts for image copy and note saving
window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && state.activeImageElement) {
        const sel = window.getSelection();
        if (!sel || sel.isCollapsed || sel.toString().trim() === '') {
            e.preventDefault();
            copyActiveImage();
        }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        triggerDriveSave();
    }
});

function setImageSize(pct) {
    if (!state.activeImageElement) return;
    state.activeImageElement.style.width = pct;
    state.activeImageElement.style.height = 'auto';
    updateImageResizeOverlay();
    flushAndPersistActiveNode();
    handleEditorInput();
}

function moveActiveImageUp() {
    if (!state.activeImageElement) return;
    const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
    let prev = wrap.previousElementSibling;
    while (prev && (prev.id === 'editor-drop-line' || prev.classList?.contains('image-resize-overlay') || prev.classList?.contains('table-resize-overlay'))) {
        prev = prev.previousElementSibling;
    }
    if (prev && wrap.parentNode) {
        wrap.parentNode.insertBefore(wrap, prev);
        updateImageResizeOverlay();
        flushAndPersistActiveNode();
        handleEditorInput();
        showToast('Moved Up');
    }
}

function moveActiveImageDown() {
    if (!state.activeImageElement) return;
    const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
    let next = wrap.nextElementSibling;
    while (next && (next.id === 'editor-drop-line' || next.classList?.contains('image-resize-overlay') || next.classList?.contains('table-resize-overlay'))) {
        next = next.nextElementSibling;
    }
    if (next && wrap.parentNode) {
        wrap.parentNode.insertBefore(wrap, next.nextSibling);
        updateImageResizeOverlay();
        flushAndPersistActiveNode();
        handleEditorInput();
        showToast('Moved Down');
    }
}

function setImageAlign(alignment) {
    if (!state.activeImageElement) return;
    const img = state.activeImageElement;
    const wrap = img.closest('.editor-img-wrap') || img;

    wrap.setAttribute('data-align', alignment);

    if (alignment === 'free') {
        if (wrap.parentNode !== noteEditor) {
            const wrapRect = wrap.getBoundingClientRect();
            const edRect = noteEditor.getBoundingClientRect();
            const curL = wrapRect.left - edRect.left;
            const curT = wrapRect.top - edRect.top;
            noteEditor.appendChild(wrap);
            wrap.style.left = `${Math.round(Math.max(0, curL))}px`;
            wrap.style.top = `${Math.round(Math.max(0, curT))}px`;
        } else if (!wrap.style.left || wrap.style.left === 'auto') {
            const wrapRect = wrap.getBoundingClientRect();
            const edRect = noteEditor.getBoundingClientRect();
            wrap.style.left = `${Math.round(Math.max(0, wrapRect.left - edRect.left))}px`;
            wrap.style.top = `${Math.round(Math.max(0, wrapRect.top - edRect.top))}px`;
        }
        wrap.style.position = 'absolute';
        wrap.style.margin = '0';
        wrap.style.zIndex = '15';
        wrap.style.display = 'inline-block';
        wrap.style.float = 'none';
        wrap.style.textAlign = 'left';
        img.style.display = 'block';
        img.style.margin = '0';
        showToast('Free Float Mode: Drag anywhere on canvas');
    } else {
        wrap.style.position = 'relative';
        wrap.style.left = 'auto';
        wrap.style.top = 'auto';
        wrap.style.zIndex = 'auto';

        if (alignment === 'left') {
            wrap.style.display = 'block';
            wrap.style.float = 'none';
            wrap.style.margin = '14px 0';
            wrap.style.textAlign = 'left';
            img.style.margin = '0';
            img.style.display = 'inline-block';
        } else if (alignment === 'center') {
            wrap.style.display = 'block';
            wrap.style.float = 'none';
            wrap.style.margin = '14px auto';
            wrap.style.textAlign = 'center';
            img.style.margin = '0 auto';
            img.style.display = 'inline-block';
        } else if (alignment === 'right') {
            wrap.style.display = 'block';
            wrap.style.float = 'none';
            wrap.style.margin = '14px 0 14px auto';
            wrap.style.textAlign = 'right';
            img.style.margin = '0 0 0 auto';
            img.style.display = 'inline-block';
        } else if (alignment === 'float-left') {
            wrap.style.display = 'inline-block';
            wrap.style.float = 'left';
            wrap.style.margin = '4px 16px 12px 0';
            wrap.style.textAlign = 'left';
            img.style.margin = '0';
            img.style.display = 'block';
        } else if (alignment === 'float-right') {
            wrap.style.display = 'inline-block';
            wrap.style.float = 'right';
            wrap.style.margin = '4px 0 12px 16px';
            wrap.style.textAlign = 'right';
            img.style.margin = '0';
            img.style.display = 'block';
        }
    }
    updateAlignmentButtonsUI(alignment);
    updateImageResizeOverlay();
    flushAndPersistActiveNode();
    handleEditorInput();
}

function deleteActiveImage() {
    if (!state.activeImageElement) return;
    const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
    wrap.remove();
    hideImageToolbar();
    flushAndPersistActiveNode();
    handleEditorInput();
}

function setupImageMoveInteractions() {
    const moveHandle = document.getElementById('img-move-handle');
    const dropLine = document.getElementById('editor-drop-line');
    const scrollArea = document.getElementById('editor-scroll-area');
    if (!moveHandle || !dropLine || !scrollArea) return;

    let isMoving = false;
    let hasMoved = false;
    let activeWrap = null;
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    let startClientX = 0;
    let startClientY = 0;
    let curTargetLeft = 0;
    let curTargetTop = 0;

    const startMove = (clientX, clientY) => {
        if (!state.activeImageElement || state.isReadOnly) return;
        activeWrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
        if (!activeWrap) return;

        isMoving = true;
        hasMoved = false;
        startClientX = clientX;
        startClientY = clientY;
        document.body.style.userSelect = 'none';
        moveHandle.classList.add('dragging');

        const rect = activeWrap.getBoundingClientRect();
        const edRect = noteEditor.getBoundingClientRect();
        mouseOffsetX = clientX - rect.left;
        mouseOffsetY = clientY - rect.top;
        curTargetLeft = Math.max(0, rect.left - edRect.left);
        curTargetTop = Math.max(0, rect.top - edRect.top);
    };

    const handlePointerMove = (clientX, clientY) => {
        if (!isMoving || !activeWrap) return;

        const dist = Math.hypot(clientX - startClientX, clientY - startClientY);
        if (dist < 4 && !hasMoved) return;
        if (!hasMoved) {
            hasMoved = true;
            if (activeWrap.parentNode !== noteEditor) {
                noteEditor.appendChild(activeWrap);
            }
            activeWrap.setAttribute('data-align', 'free');
            activeWrap.style.position = 'absolute';
            activeWrap.style.margin = '0';
            activeWrap.style.display = 'inline-block';
            activeWrap.style.float = 'none';
            activeWrap.style.zIndex = '1000';
            activeWrap.classList.add('moving-active');
            updateAlignmentButtonsUI('free');
        }

        const editorRect = noteEditor.getBoundingClientRect();
        let targetLeft = clientX - mouseOffsetX - editorRect.left;
        let targetTop = clientY - mouseOffsetY - editorRect.top;

        const maxLeft = Math.max(0, noteEditor.clientWidth - activeWrap.offsetWidth - 5);
        targetLeft = Math.max(0, Math.min(targetLeft, maxLeft));
        targetTop = Math.max(0, targetTop);

        curTargetLeft = targetLeft;
        curTargetTop = targetTop;

        activeWrap.style.left = `${Math.round(targetLeft)}px`;
        activeWrap.style.top = `${Math.round(targetTop)}px`;

        // Smoothly update resize overlay so handles & controls follow in real-time
        updateImageResizeOverlay();

        // Position elegant floating coordinate badge only during active drag
        if (dropLine) {
            const scrollRect = scrollArea.getBoundingClientRect();
            const badgeLeft = clientX - scrollRect.left - scrollArea.clientLeft + scrollArea.scrollLeft;
            const badgeTop = clientY - scrollRect.top - scrollArea.clientTop + scrollArea.scrollTop;

            dropLine.style.display = 'flex';
            dropLine.style.left = `${Math.round(badgeLeft + 15)}px`;
            dropLine.style.top = `${Math.round(badgeTop - 34)}px`;
            dropLine.style.width = 'auto';
            dropLine.style.height = 'auto';
            dropLine.style.background = 'transparent';
            dropLine.style.border = 'none';
            dropLine.style.boxShadow = 'none';

            const badge = dropLine.querySelector('.editor-drop-badge');
            if (badge) {
                badge.innerHTML = `<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:middle;margin-right:3px;"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>X: ${Math.round(targetLeft)}px, Y: ${Math.round(targetTop)}px`;
            }
        }
    };

    const finishMove = () => {
        // Unconditionally hide coordinate badge
        if (dropLine) dropLine.style.display = 'none';
        if (!isMoving) return;
        const didMove = hasMoved;
        isMoving = false;
        hasMoved = false;
        document.body.style.userSelect = '';
        moveHandle.classList.remove('dragging');
        if (activeWrap && didMove) {
            activeWrap.classList.remove('moving-active');
            activeWrap.style.zIndex = '15';
            activeWrap.style.left = `${Math.round(curTargetLeft)}px`;
            activeWrap.style.top = `${Math.round(curTargetTop)}px`;
            updateAlignmentButtonsUI('free');
            updateImageResizeOverlay();
            flushAndPersistActiveNode();
            handleEditorInput();
            showToast(`Placed at (${Math.round(curTargetLeft)}px, ${Math.round(curTargetTop)}px)`);
        }
        activeWrap = null;
    };

    moveHandle.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        startMove(e.clientX, e.clientY);
    });

    moveHandle.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        startMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    // Allow dragging selected image/shape directly
    noteEditor.addEventListener('mousedown', (e) => {
        if (e.target.tagName === 'IMG' && e.target === state.activeImageElement) {
            e.preventDefault();
            e.stopPropagation();
            startMove(e.clientX, e.clientY);
        }
    });

    noteEditor.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1 && e.target.tagName === 'IMG' && e.target === state.activeImageElement) {
            startMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
        if (isMoving) {
            handlePointerMove(e.clientX, e.clientY);
        }
    });

    window.addEventListener('touchmove', (e) => {
        if (isMoving && e.touches.length === 1) {
            e.preventDefault();
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: false });

    window.addEventListener('mouseup', () => {
        if (dropLine) dropLine.style.display = 'none';
        finishMove();
    });
    window.addEventListener('touchend', () => {
        if (dropLine) dropLine.style.display = 'none';
        finishMove();
    });
}

// --- 360° Rotation Interactions for Shapes & Images ---
function setupImageRotationInteractions() {
    const rotateHandle = document.getElementById('img-rotate-handle');
    if (!rotateHandle) return;

    let isRotating = false;
    let activeWrap = null;
    let centerX = 0;
    let centerY = 0;

    const startRotate = (clientX, clientY) => {
        if (!state.activeImageElement || state.isReadOnly) return;
        activeWrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
        if (!activeWrap) return;

        isRotating = true;
        rotateHandle.classList.add('rotating');
        document.body.style.userSelect = 'none';

        const rect = activeWrap.getBoundingClientRect();
        centerX = rect.left + rect.width / 2;
        centerY = rect.top + rect.height / 2;
    };

    const handleRotateMove = (clientX, clientY, shiftKey) => {
        if (!isRotating || !activeWrap) return;
        const rad = Math.atan2(clientY - centerY, clientX - centerX);
        let deg = Math.round(rad * (180 / Math.PI)) + 90;
        deg = ((deg % 360) + 360) % 360;

        if (shiftKey) {
            deg = Math.round(deg / 15) * 15;
        }

        rotateActiveImage(deg);
    };

    const finishRotate = () => {
        if (!isRotating) return;
        isRotating = false;
        rotateHandle.classList.remove('rotating');
        document.body.style.userSelect = '';
        flushAndPersistActiveNode();
        handleEditorInput();
        activeWrap = null;
    };

    rotateHandle.addEventListener('mousedown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        startRotate(e.clientX, e.clientY);
    });

    rotateHandle.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        startRotate(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    window.addEventListener('mousemove', (e) => {
        if (isRotating) {
            handleRotateMove(e.clientX, e.clientY, e.shiftKey);
        }
    });

    window.addEventListener('touchmove', (e) => {
        if (isRotating && e.touches.length === 1) {
            handleRotateMove(e.touches[0].clientX, e.touches[0].clientY, false);
        }
    }, { passive: true });

    window.addEventListener('mouseup', finishRotate);
    window.addEventListener('touchend', finishRotate);

    // Overlay Rotate buttons
    const btnOvRotLeft = document.getElementById('btn-overlay-rotate-left');
    if (btnOvRotLeft) btnOvRotLeft.onclick = () => stepActiveImageRotation(-45);

    const btnOvRotRight = document.getElementById('btn-overlay-rotate-right');
    if (btnOvRotRight) btnOvRotRight.onclick = () => stepActiveImageRotation(45);

    const btnOvRotReset = document.getElementById('btn-overlay-rotate-reset');
    if (btnOvRotReset) btnOvRotReset.onclick = () => {
        rotateActiveImage(0);
        flushAndPersistActiveNode();
        handleEditorInput();
        showToast('Rotation reset to 0°');
    };

    // Toolbar Rotate buttons
    const btnTbRotLeft = document.getElementById('btn-img-rotate-left');
    if (btnTbRotLeft) btnTbRotLeft.onclick = () => stepActiveImageRotation(-45);

    const btnTbRotRight = document.getElementById('btn-img-rotate-right');
    if (btnTbRotRight) btnTbRotRight.onclick = () => stepActiveImageRotation(45);

    const btnTbRotReset = document.getElementById('btn-img-rotate-reset');
    if (btnTbRotReset) btnTbRotReset.onclick = () => {
        rotateActiveImage(0);
        flushAndPersistActiveNode();
        handleEditorInput();
        showToast('Rotation reset to 0°');
    };
}

function rotateActiveImage(deg) {
    if (!state.activeImageElement) return;
    const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
    const normalized = ((Math.round(deg) % 360) + 360) % 360;

    wrap.setAttribute('data-rotate', normalized);
    wrap.style.transform = `rotate(${normalized}deg)`;
    wrap.style.transformOrigin = 'center center';

    const overlay = document.getElementById('image-resize-overlay');
    if (overlay) {
        overlay.style.transform = `rotate(${normalized}deg)`;
        overlay.style.transformOrigin = 'center center';
    }

    const ovBadge = document.getElementById('img-overlay-rotate-badge');
    if (ovBadge) ovBadge.textContent = `${normalized}°`;

    const tbBadge = document.getElementById('img-tb-rotate-badge');
    if (tbBadge) tbBadge.textContent = `${normalized}°`;
}

function stepActiveImageRotation(delta) {
    if (!state.activeImageElement) return;
    const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
    const cur = parseInt(wrap.getAttribute('data-rotate') || '0', 10) || 0;
    const next = cur + delta;
    rotateActiveImage(next);
    flushAndPersistActiveNode();
    handleEditorInput();
    showToast(`Rotated to ${((next % 360) + 360) % 360}°`);
}

// In-Place Shape Toolbar Controls (Draw.io basic styles)
function setupShapeToolbarControls() {
    const colorInput = document.getElementById('shape-tb-color');
    if (colorInput) {
        colorInput.oninput = (e) => {
            updateActiveShapeStyle({ color: e.target.value });
        };
    }

    const btnMode = document.getElementById('btn-shape-tb-mode');
    if (btnMode) {
        btnMode.onclick = () => {
            if (!state.activeImageElement) return;
            const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
            const curMode = wrap.getAttribute('data-shape-mode') || 'none';
            const modes = ['none', 'tint', 'solid'];
            const nextMode = modes[(modes.indexOf(curMode) + 1) % modes.length];
            updateActiveShapeStyle({ mode: nextMode });
        };
    }

    const btnWidth = document.getElementById('btn-shape-tb-width');
    if (btnWidth) {
        btnWidth.onclick = () => {
            if (!state.activeImageElement) return;
            const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
            const curWidth = parseFloat(wrap.getAttribute('data-shape-width')) || 3;
            const widths = [1.5, 3, 5, 8];
            const nextWidth = widths[(widths.indexOf(curWidth) + 1) % widths.length] || 3;
            updateActiveShapeStyle({ strokeWidth: nextWidth });
        };
    }

    const btnStyle = document.getElementById('btn-shape-tb-style');
    if (btnStyle) {
        btnStyle.onclick = () => {
            if (!state.activeImageElement) return;
            const wrap = state.activeImageElement.closest('.editor-img-wrap') || state.activeImageElement;
            const curStyle = wrap.getAttribute('data-shape-style') || 'solid';
            const styles = ['solid', 'dashed', 'dotted'];
            const nextStyle = styles[(styles.indexOf(curStyle) + 1) % styles.length];
            updateActiveShapeStyle({ strokeStyle: nextStyle });
        };
    }
}

function updateActiveShapeStyle(newProps = {}) {
    if (!state.activeImageElement) return;
    const img = state.activeImageElement;
    const wrap = img.closest('.editor-img-wrap') || img;

    const shape = wrap.getAttribute('data-shape-type') || 'rect';
    const color = newProps.color !== undefined ? newProps.color : (wrap.getAttribute('data-shape-color') || '#00ffff');
    const mode = newProps.mode !== undefined ? newProps.mode : (wrap.getAttribute('data-shape-mode') || 'none');
    const strokeWidth = newProps.strokeWidth !== undefined ? newProps.strokeWidth : (parseFloat(wrap.getAttribute('data-shape-width')) || 3);
    const strokeStyle = newProps.strokeStyle !== undefined ? newProps.strokeStyle : (wrap.getAttribute('data-shape-style') || 'solid');

    wrap.setAttribute('data-shape-color', color);
    wrap.setAttribute('data-shape-mode', mode);
    wrap.setAttribute('data-shape-width', strokeWidth);
    wrap.setAttribute('data-shape-style', strokeStyle);

    const curWidth = img.offsetWidth || 200;
    const { fullSvg } = generateShapeSvg(shape, color, mode, strokeWidth, curWidth, strokeStyle);
    img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(fullSvg);

    syncShapeToolbarUI(img);
    flushAndPersistActiveNode();
    handleEditorInput();
}

function syncShapeToolbarUI(img) {
    const wrap = img.closest('.editor-img-wrap') || img;
    const color = wrap.getAttribute('data-shape-color') || '#00ffff';
    const mode = wrap.getAttribute('data-shape-mode') || 'none';
    const strokeWidth = wrap.getAttribute('data-shape-width') || '3';
    const strokeStyle = wrap.getAttribute('data-shape-style') || 'solid';

    const colorInput = document.getElementById('shape-tb-color');
    if (colorInput) colorInput.value = color;

    const modeLabel = document.getElementById('shape-tb-mode-label');
    if (modeLabel) {
        modeLabel.textContent = mode === 'solid' ? 'Solid' : (mode === 'tint' ? 'Tint' : 'Outline');
    }

    const widthLabel = document.getElementById('shape-tb-width-label');
    if (widthLabel) {
        widthLabel.textContent = `${strokeWidth}px`;
    }

    const styleLabel = document.getElementById('shape-tb-style-label');
    if (styleLabel) {
        styleLabel.textContent = strokeStyle === 'dashed' ? 'Dashed' : (strokeStyle === 'dotted' ? 'Dotted' : 'Solid');
    }
}

// --- Draw / Insert Table Studio ---
function openTableModal() {
    saveSelection();
    document.getElementById('table-modal').style.display = 'flex';
}

function closeTableModal() {
    document.getElementById('table-modal').style.display = 'none';
}

function confirmInsertTable() {
    if (state.isReadOnly) return;
    const rows = parseInt(document.getElementById('tbl-input-rows').value, 10) || 3;
    const cols = parseInt(document.getElementById('tbl-input-cols').value, 10) || 3;

    let html = '<table><thead><tr>';
    for (let c = 0; c < cols; c++) {
        html += `<th contenteditable="true">Header ${c + 1}</th>`;
    }
    html += '</tr></thead><tbody>';

    for (let r = 0; r < rows - 1; r++) {
        html += '<tr>';
        for (let c = 0; c < cols; c++) {
            html += `<td contenteditable="true">Item</td>`;
        }
        html += '</tr>';
    }
    html += '</tbody></table><p><br></p>';

    restoreSelection();
    insertHtmlAtCursor(html);
    closeTableModal();
}

// Floating Table Actions & Interactive Resizing
let isResizingTableCol = false;
let resizeColIdx = -1;
let resizeTableElem = null;
let resizeStartX = 0;
let resizeStartWidth = 0;
let resizeHoverCell = null;

function updateTableResizeOverlay() {
    const overlay = document.getElementById('table-resize-overlay');
    const scrollArea = document.getElementById('editor-scroll-area');
    if (!overlay || !scrollArea) return;

    if (!state.activeTableElement || !state.activeTableElement.isConnected) {
        overlay.style.display = 'none';
        return;
    }

    const table = state.activeTableElement;
    const tblRect = table.getBoundingClientRect();
    const scrollRect = scrollArea.getBoundingClientRect();

    if (tblRect.width === 0 || tblRect.height === 0) {
        overlay.style.display = 'none';
        return;
    }

    overlay.style.display = 'block';
    const left = tblRect.left - scrollRect.left - scrollArea.clientLeft + scrollArea.scrollLeft;
    const top = tblRect.top - scrollRect.top - scrollArea.clientTop + scrollArea.scrollTop;

    overlay.style.left = `${Math.round(left)}px`;
    overlay.style.top = `${Math.round(top)}px`;
    overlay.style.width = `${Math.round(tblRect.width)}px`;
    overlay.style.height = `${Math.round(tblRect.height)}px`;

    const badge = document.getElementById('tbl-dimension-badge');
    if (badge) {
        badge.textContent = `${Math.round(tblRect.width)} × ${Math.round(tblRect.height)}px`;
    }
}

function hideTableResizeOverlay() {
    const overlay = document.getElementById('table-resize-overlay');
    if (overlay) overlay.style.display = 'none';
    if (tableToolbar) tableToolbar.style.display = 'none';
    state.activeTableElement = null;
    state.activeTableCell = null;
}

function setupTableResizeHandles() {
    const overlay = document.getElementById('table-resize-overlay');
    if (!overlay) return;

    let isResizing = false;
    let currentHandle = null;
    let startX = 0;
    let startY = 0;
    let startWidth = 0;
    let startHeight = 0;
    let startTable = null;
    let startColWidths = [];
    let startRowHeights = [];

    const onStart = (clientX, clientY, handle) => {
        if (!state.activeTableElement || state.isReadOnly) return;

        isResizing = true;
        currentHandle = handle.dataset.handle;
        startX = clientX;
        startY = clientY;
        startTable = state.activeTableElement;
        startWidth = startTable.offsetWidth;
        startHeight = startTable.offsetHeight;

        startTable.style.tableLayout = 'fixed';

        const firstRow = startTable.rows[0];
        if (firstRow) {
            startColWidths = Array.from(firstRow.children).map(c => c.offsetWidth);
        } else {
            startColWidths = [];
        }
        startRowHeights = Array.from(startTable.rows).map(r => r.offsetHeight);

        document.body.style.userSelect = 'none';
        if (currentHandle === 'se') document.body.style.cursor = 'nwse-resize';
        else if (currentHandle === 'sw') document.body.style.cursor = 'nesw-resize';
        else if (currentHandle === 'e') document.body.style.cursor = 'ew-resize';
        else if (currentHandle === 's') document.body.style.cursor = 'ns-resize';
    };

    const onMove = (clientX, clientY) => {
        if (!isResizing || !startTable) return;

        const deltaX = clientX - startX;
        const deltaY = clientY - startY;

        // Width adjustment
        let newWidth = startWidth;
        if (currentHandle === 'se' || currentHandle === 'e') {
            newWidth = Math.max(120, startWidth + deltaX);
        } else if (currentHandle === 'sw') {
            newWidth = Math.max(120, startWidth - deltaX);
        }

        if (newWidth !== startWidth && startWidth > 0) {
            const scaleX = newWidth / startWidth;
            const firstRow = startTable.rows[0];
            if (firstRow && startColWidths.length > 0) {
                let colSum = 0;
                for (let i = 0; i < firstRow.children.length; i++) {
                    const cw = Math.max(30, Math.round(startColWidths[i] * scaleX));
                    colSum += cw;
                    for (const row of startTable.rows) {
                        if (row.children[i]) {
                            row.children[i].style.width = `${cw}px`;
                        }
                    }
                }
                startTable.style.width = `${colSum}px`;
            }
        }

        // Height adjustment
        let newHeight = startHeight;
        if (currentHandle === 'se' || currentHandle === 's' || currentHandle === 'sw') {
            newHeight = Math.max(48, startHeight + deltaY);
        }

        if (newHeight !== startHeight && startHeight > 0 && startRowHeights.length > 0) {
            const scaleY = newHeight / startHeight;
            for (let r = 0; r < startTable.rows.length; r++) {
                const rh = Math.max(24, Math.round(startRowHeights[r] * scaleY));
                startTable.rows[r].style.height = `${rh}px`;
                for (const cell of startTable.rows[r].children) {
                    cell.style.height = `${rh}px`;
                }
            }
        }

        updateTableResizeOverlay();
    };

    overlay.addEventListener('mousedown', (e) => {
        const handle = e.target.closest('.tbl-resize-handle');
        if (!handle) return;
        e.preventDefault();
        e.stopPropagation();
        onStart(e.clientX, e.clientY, handle);
    });

    overlay.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        const handle = e.target.closest('.tbl-resize-handle');
        if (!handle) return;
        e.preventDefault();
        onStart(e.touches[0].clientX, e.touches[0].clientY, handle);
    }, { passive: false });

    window.addEventListener('mousemove', (e) => {
        onMove(e.clientX, e.clientY);
    });

    window.addEventListener('touchmove', (e) => {
        if (!isResizing || e.touches.length !== 1) return;
        if (e.cancelable) e.preventDefault();
        onMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    const finishResize = () => {
        if (isResizing) {
            isResizing = false;
            currentHandle = null;
            startTable = null;
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            updateTableResizeOverlay();
            handleEditorInput();
        }
    };

    window.addEventListener('mouseup', finishResize);
    window.addEventListener('touchend', finishResize);

    const scrollArea = document.getElementById('editor-scroll-area');
    if (scrollArea) {
        scrollArea.addEventListener('scroll', updateTableResizeOverlay);
    }
    window.addEventListener('resize', updateTableResizeOverlay);
}

function setupTableInteractions() {
    setupTableResizeHandles();

    // Table click & selection
    noteEditor.addEventListener('click', (e) => {
        if (state.isReadOnly) {
            hideTableToolbar();
            hideTableResizeOverlay();
            return;
        }
        const table = e.target.closest('table');
        const cell = e.target.closest('td, th');
        if (table) {
            state.activeTableElement = table;
            state.activeTableCell = cell || table.querySelector('td, th');
            tableToolbar.style.display = 'flex';
            updateTableResizeOverlay();
        } else if (!e.target.closest('#table-toolbar') && !e.target.closest('#table-resize-overlay')) {
            hideTableResizeOverlay();
        }
    });

    // Focus listener to show table toolbar and overlay
    noteEditor.addEventListener('focusin', (e) => {
        if (state.isReadOnly) {
            hideTableToolbar();
            hideTableResizeOverlay();
            return;
        }
        const cell = e.target.closest('td, th');
        const table = e.target.closest('table');
        if (cell && table) {
            state.activeTableCell = cell;
            state.activeTableElement = table;
            tableToolbar.style.display = 'flex';
            updateTableResizeOverlay();
        }
    });

    // Detect column borders on hover and set col-resize cursor
    noteEditor.addEventListener('mousemove', (e) => {
        if (isResizingTableCol) return;
        const cell = e.target.closest('td, th');
        if (!cell || state.isReadOnly) {
            if (resizeHoverCell) {
                resizeHoverCell.style.cursor = '';
                resizeHoverCell = null;
            }
            return;
        }

        const rect = cell.getBoundingClientRect();
        const distFromRight = rect.right - e.clientX;
        if (distFromRight >= -2 && distFromRight <= 8) {
            cell.style.cursor = 'col-resize';
            resizeHoverCell = cell;
        } else {
            cell.style.cursor = '';
            if (resizeHoverCell === cell) resizeHoverCell = null;
        }
    });

    const startColResize = (cell, clientX) => {
        isResizingTableCol = true;
        resizeHoverCell = cell;
        resizeTableElem = cell.closest('table');
        resizeColIdx = cell.cellIndex;
        resizeStartX = clientX;
        resizeStartWidth = cell.offsetWidth;

        if (resizeTableElem) {
            resizeTableElem.style.tableLayout = 'fixed';
            const firstRow = resizeTableElem.rows[0];
            if (firstRow) {
                for (let i = 0; i < firstRow.children.length; i++) {
                    const colCell = firstRow.children[i];
                    if (!colCell.style.width) {
                        colCell.style.width = `${colCell.offsetWidth}px`;
                    }
                }
            }
        }

        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
    };

    const moveColResize = (clientX) => {
        if (!isResizingTableCol || !resizeTableElem || resizeColIdx < 0) return;

        const delta = clientX - resizeStartX;
        const newWidth = Math.max(35, resizeStartWidth + delta);

        for (const row of resizeTableElem.rows) {
            if (row.children[resizeColIdx]) {
                row.children[resizeColIdx].style.width = `${newWidth}px`;
            }
        }

        let totalW = 0;
        const firstRow = resizeTableElem.rows[0];
        if (firstRow) {
            for (let i = 0; i < firstRow.children.length; i++) {
                totalW += firstRow.children[i].offsetWidth;
            }
            resizeTableElem.style.width = `${totalW}px`;
        }

        updateTableResizeOverlay();
    };

    // Start column drag resizing on mousedown
    noteEditor.addEventListener('mousedown', (e) => {
        if (state.isReadOnly) return;
        const cell = e.target.closest('td, th');
        if (!cell) return;

        const rect = cell.getBoundingClientRect();
        const distFromRight = rect.right - e.clientX;
        if (distFromRight >= -2 && distFromRight <= 8) {
            e.preventDefault();
            e.stopPropagation();
            startColResize(cell, e.clientX);
        }
    });

    // Start column drag resizing on touchstart
    noteEditor.addEventListener('touchstart', (e) => {
        if (state.isReadOnly || !e.touches || e.touches.length !== 1) return;
        const cell = e.target.closest('td, th');
        if (!cell) return;

        const touch = e.touches[0];
        const rect = cell.getBoundingClientRect();
        const distFromRight = rect.right - touch.clientX;
        if (distFromRight >= -6 && distFromRight <= 16) {
            e.preventDefault();
            e.stopPropagation();
            startColResize(cell, touch.clientX);
        }
    }, { passive: false });

    // Handle column resize dragging on window
    window.addEventListener('mousemove', (e) => {
        moveColResize(e.clientX);
    });

    window.addEventListener('touchmove', (e) => {
        if (!isResizingTableCol || !e.touches || e.touches.length === 0) return;
        e.preventDefault();
        moveColResize(e.touches[0].clientX);
    }, { passive: false });

    // Finish column resize dragging on window
    const finishColResize = () => {
        if (isResizingTableCol) {
            isResizingTableCol = false;
            resizeColIdx = -1;
            resizeTableElem = null;
            document.body.style.cursor = '';
            document.body.style.userSelect = '';
            if (resizeHoverCell) {
                resizeHoverCell.style.cursor = '';
                resizeHoverCell = null;
            }
            updateTableResizeOverlay();
            handleEditorInput();
        }
    };

    window.addEventListener('mouseup', finishColResize);
    window.addEventListener('mouseleave', finishColResize);
    window.addEventListener('touchend', finishColResize);
    window.addEventListener('touchcancel', finishColResize);
}

function setTableWidthFull() {
    if (!state.activeTableElement) return;
    const table = state.activeTableElement;
    table.style.width = '100%';
    table.style.tableLayout = 'fixed';
    for (const row of table.rows) {
        for (const c of row.children) {
            c.style.width = '';
        }
    }
    updateTableResizeOverlay();
    handleEditorInput();
}

function setTableWidthAuto() {
    if (!state.activeTableElement) return;
    const table = state.activeTableElement;
    table.style.width = 'auto';
    table.style.tableLayout = 'auto';
    for (const row of table.rows) {
        for (const c of row.children) {
            c.style.width = '';
        }
    }
    updateTableResizeOverlay();
    handleEditorInput();
}

function distributeTableColsEvenly() {
    if (!state.activeTableElement) return;
    const table = state.activeTableElement;
    const cols = table.rows[0]?.children.length || 1;
    const pct = (100 / cols).toFixed(2);
    table.style.width = '100%';
    table.style.tableLayout = 'fixed';
    for (const row of table.rows) {
        for (const c of row.children) {
            c.style.width = `${pct}%`;
        }
    }
    updateTableResizeOverlay();
    handleEditorInput();
}

function adjustActiveColWidth(delta) {
    if (!state.activeTableCell || !state.activeTableElement) return;
    const colIdx = state.activeTableCell.cellIndex;
    const table = state.activeTableElement;
    table.style.tableLayout = 'fixed';

    const curWidth = state.activeTableCell.offsetWidth;
    const newWidth = Math.max(35, curWidth + delta);

    for (const row of table.rows) {
        if (row.children[colIdx]) {
            row.children[colIdx].style.width = `${newWidth}px`;
        }
    }

    let totalW = 0;
    const firstRow = table.rows[0];
    if (firstRow) {
        for (let i = 0; i < firstRow.children.length; i++) {
            totalW += firstRow.children[i].offsetWidth;
        }
        table.style.width = `${totalW}px`;
    }

    updateTableResizeOverlay();
    handleEditorInput();
}

function addTableRow(above = false) {
    if (!state.activeTableCell || !state.activeTableElement) return;
    const tr = state.activeTableCell.closest('tr');
    if (!tr) return;
    const table = state.activeTableElement;
    const colsCount = tr.children.length;
    const inThead = tr.parentNode && tr.parentNode.tagName === 'THEAD';
    const newTr = document.createElement('tr');
    for (let i = 0; i < colsCount; i++) {
        const cell = document.createElement(inThead && above ? 'th' : 'td');
        cell.contentEditable = true;
        cell.textContent = inThead && above ? 'Header' : 'Item';
        newTr.appendChild(cell);
    }
    if (inThead && !above) {
        let tbody = table.querySelector('tbody');
        if (!tbody) {
            tbody = document.createElement('tbody');
            table.appendChild(tbody);
        }
        tbody.insertBefore(newTr, tbody.firstChild);
    } else if (above) {
        tr.parentNode.insertBefore(newTr, tr);
    } else {
        tr.parentNode.insertBefore(newTr, tr.nextSibling);
    }
    handleEditorInput();
}

function addTableColumn(left = false) {
    if (!state.activeTableCell || !state.activeTableElement) return;
    const cellIdx = state.activeTableCell.cellIndex;
    const table = state.activeTableElement;

    for (const row of table.rows) {
        const isHeader = row.parentNode.tagName === 'THEAD';
        const cell = document.createElement(isHeader ? 'th' : 'td');
        cell.contentEditable = true;
        cell.textContent = isHeader ? 'Header' : 'Item';
        if (left) {
            row.insertBefore(cell, row.children[cellIdx]);
        } else {
            row.insertBefore(cell, row.children[cellIdx + 1] || null);
        }
    }
    handleEditorInput();
}

function deleteTableRow() {
    if (!state.activeTableCell || !state.activeTableElement) return;
    const table = state.activeTableElement;
    const tr = state.activeTableCell.closest('tr');
    if (tr) tr.remove();
    state.activeTableCell = null;
    if (tableToolbar) tableToolbar.style.display = 'none';
    if (table.rows.length === 0) {
        table.remove();
        state.activeTableElement = null;
        hideTableResizeOverlay();
    } else {
        updateTableResizeOverlay();
    }
    handleEditorInput();
}

function deleteTableColumn() {
    if (!state.activeTableCell || !state.activeTableElement) return;
    const cellIdx = state.activeTableCell.cellIndex;
    const table = state.activeTableElement;
    for (const row of Array.from(table.rows)) {
        if (row.children[cellIdx]) row.children[cellIdx].remove();
    }
    state.activeTableCell = null;
    if (tableToolbar) tableToolbar.style.display = 'none';
    const remainingCols = table.rows[0] ? table.rows[0].children.length : 0;
    if (table.rows.length === 0 || remainingCols === 0) {
        table.remove();
        state.activeTableElement = null;
        hideTableResizeOverlay();
    } else {
        updateTableResizeOverlay();
    }
    handleEditorInput();
}

function deleteEntireTable() {
    if (!state.activeTableElement) return;
    state.activeTableElement.remove();
    state.activeTableElement = null;
    state.activeTableCell = null;
    if (tableToolbar) tableToolbar.style.display = 'none';
    hideTableResizeOverlay();
    handleEditorInput();
}

function hideFloatingToolbars() {
    if (tableToolbar) tableToolbar.style.display = 'none';
    if (imageToolbar) imageToolbar.style.display = 'none';
    hideTableResizeOverlay();
    hideImageToolbar();
    closeEditorContextMenu();
}

// --- Canvas Auto-Crop & Transparency Helpers ---
function isCanvasEmpty(canvas, isTransparent = state.paintTransparentBg) {
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let i = 0; i < data.length; i += 4) {
        const a = data[i + 3];
        if (a > 10) {
            if (isTransparent) return false;
            if (data[i] < 245 || data[i + 1] < 245 || data[i + 2] < 245) return false;
        }
    }
    return true;
}

function getCroppedCanvas(srcCanvas, isTransparent) {
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const ctx = srcCanvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    let minX = w, minY = h, maxX = 0, maxY = 0;
    let hasContent = false;

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            let isDrawn = false;
            if (isTransparent) {
                if (a > 15) isDrawn = true;
            } else {
                if (a > 15 && (r < 240 || g < 240 || b < 240)) isDrawn = true;
            }

            if (isDrawn) {
                hasContent = true;
                if (x < minX) minX = x;
                if (x > maxX) maxX = x;
                if (y < minY) minY = y;
                if (y > maxY) maxY = y;
            }
        }
    }

    if (!hasContent) return srcCanvas;

    const pad = 12;
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(w, maxX + pad);
    maxY = Math.min(h, maxY + pad);

    const cropW = Math.max(20, maxX - minX);
    const cropH = Math.max(20, maxY - minY);

    const out = document.createElement('canvas');
    out.width = cropW;
    out.height = cropH;
    const outCtx = out.getContext('2d');

    if (!isTransparent) {
        outCtx.fillStyle = '#ffffff';
        outCtx.fillRect(0, 0, cropW, cropH);
    }
    outCtx.drawImage(srcCanvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
    return out;
}

// Convert cropped canvas to lightweight, ultra-crisp data URL (WebP with PNG fallback)
function getOptimizedCanvasDataUrl(canvas, isTransparent) {
    if (!canvas) return '';
    let outCanvas = canvas;
    const maxW = 560;
    const maxH = 280;
    if (canvas.width > maxW || canvas.height > maxH) {
        const ratio = Math.min(maxW / canvas.width, maxH / canvas.height);
        const scaledW = Math.max(20, Math.round(canvas.width * ratio));
        const scaledH = Math.max(20, Math.round(canvas.height * ratio));
        const scaledCanvas = document.createElement('canvas');
        scaledCanvas.width = scaledW;
        scaledCanvas.height = scaledH;
        const sCtx = scaledCanvas.getContext('2d');
        if (!isTransparent) {
            sCtx.fillStyle = '#ffffff';
            sCtx.fillRect(0, 0, scaledW, scaledH);
        }
        sCtx.drawImage(canvas, 0, 0, scaledW, scaledH);
        outCanvas = scaledCanvas;
    }

    try {
        const webp = outCanvas.toDataURL('image/webp', 0.90);
        if (webp.startsWith('data:image/webp')) {
            return webp;
        }
    } catch (e) {}
    return outCanvas.toDataURL('image/png');
}

// --- Windows Paint & Signature Studio ---
function setupPaintStudio() {
    const canvas = document.getElementById('paint-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const btnSignature = document.getElementById('btn-paint-tool-signature');
    const btnBrush = document.getElementById('btn-paint-tool-brush');
    const btnEraser = document.getElementById('btn-paint-tool-eraser');
    const btnBgToggle = document.getElementById('btn-paint-bg-toggle');
    const bgLabel = document.getElementById('paint-bg-label');
    const widthSlider = document.getElementById('paint-width-slider');
    const widthVal = document.getElementById('paint-width-val');
    const customColor = document.getElementById('paint-custom-color');
    const btnClear = document.getElementById('btn-paint-clear');
    const btnInsert = document.getElementById('btn-paint-insert');

    function applyBgMode() {
        if (state.paintTransparentBg) {
            canvas.classList.add('checkered-bg');
            if (bgLabel) bgLabel.textContent = 'Transparent';
            if (btnBgToggle) btnBgToggle.classList.add('active');
        } else {
            canvas.classList.remove('checkered-bg');
            if (bgLabel) bgLabel.textContent = 'White Paper';
            if (btnBgToggle) btnBgToggle.classList.remove('active');
        }
    }

    function clearCanvas() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (!state.paintTransparentBg) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
    }

    if (btnBgToggle) {
        btnBgToggle.onclick = () => {
            const wasEmpty = isCanvasEmpty(canvas);
            state.paintTransparentBg = !state.paintTransparentBg;
            applyBgMode();
            if (wasEmpty) {
                clearCanvas();
            } else if (!state.paintTransparentBg) {
                const currentData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = canvas.width;
                tempCanvas.height = canvas.height;
                tempCanvas.getContext('2d').putImageData(currentData, 0, 0);
                ctx.drawImage(tempCanvas, 0, 0);
            }
        };
    }

    clearCanvas();
    applyBgMode();

    if (btnSignature) btnSignature.onclick = () => setPaintTool('signature');
    if (btnBrush) btnBrush.onclick = () => setPaintTool('brush');
    if (btnEraser) btnEraser.onclick = () => setPaintTool('eraser');

    if (widthSlider) {
        widthSlider.oninput = (e) => {
            state.paintWidth = parseInt(e.target.value, 10);
            if (widthVal) widthVal.textContent = state.paintWidth + 'px';
        };
    }

    document.querySelectorAll('.paint-color-opt').forEach(opt => {
        opt.onclick = () => {
            document.querySelectorAll('.paint-color-opt').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            state.paintColor = opt.dataset.color;
            if (state.paintTool === 'eraser') setPaintTool('brush');
        };
    });

    if (customColor) {
        customColor.oninput = (e) => {
            state.paintColor = e.target.value;
            if (state.paintTool === 'eraser') setPaintTool('brush');
        };
    }

    if (btnClear) {
        btnClear.onclick = clearCanvas;
    }

    // Setup Paint Alignment Buttons (Left, Center, Right)
    state.paintAlignment = state.paintAlignment || 'center';
    ['left', 'center', 'right'].forEach(al => {
        const btn = document.getElementById(`btn-paint-align-${al}`);
        if (btn) {
            btn.onclick = () => {
                state.paintAlignment = al;
                ['left', 'center', 'right'].forEach(a2 => {
                    document.getElementById(`btn-paint-align-${a2}`)?.classList.toggle('active', a2 === al);
                });
            };
        }
    });

    function getCanvasCoords(e) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left) * (canvas.width / rect.width),
            y: (e.clientY - rect.top) * (canvas.height / rect.height)
        };
    }

    function configurePaintStroke() {
        ctx.lineWidth = state.paintTool === 'eraser' ? state.paintWidth * 2.5 : state.paintWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        if (state.paintTool === 'eraser') {
            if (state.paintTransparentBg) {
                ctx.globalCompositeOperation = 'destination-out';
                ctx.strokeStyle = 'rgba(0,0,0,1)';
            } else {
                ctx.globalCompositeOperation = 'source-over';
                ctx.strokeStyle = '#ffffff';
            }
        } else {
            ctx.globalCompositeOperation = 'source-over';
            ctx.strokeStyle = state.paintColor;
        }
    }

    function startPaint(pt) {
        state.isPainting = true;
        state.paintPoints = [pt];
        state.lastPaintMid = pt;
        configurePaintStroke();
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + 0.01, pt.y + 0.01);
        ctx.stroke();
    }

    function drawPaint(pt) {
        if (!state.isPainting) return;
        const pts = state.paintPoints;
        const prev = pts[pts.length - 1];
        pts.push(pt);
        configurePaintStroke();

        if (state.paintTool === 'signature' && pts.length >= 3) {
            const mid = { x: (prev.x + pt.x) / 2, y: (prev.y + pt.y) / 2 };
            const lastMid = state.lastPaintMid || prev;
            ctx.beginPath();
            ctx.moveTo(lastMid.x, lastMid.y);
            ctx.quadraticCurveTo(prev.x, prev.y, mid.x, mid.y);
            ctx.stroke();
            state.lastPaintMid = mid;
        } else {
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(pt.x, pt.y);
            ctx.stroke();
            state.lastPaintMid = pt;
        }
    }

    function stopPaint() {
        if (state.isPainting) {
            state.isPainting = false;
            state.paintPoints = [];
            state.lastPaintMid = null;
            ctx.globalCompositeOperation = 'source-over';
        }
    }

    canvas.addEventListener('mousedown', (e) => startPaint(getCanvasCoords(e)));
    canvas.addEventListener('mousemove', (e) => drawPaint(getCanvasCoords(e)));
    window.addEventListener('mouseup', stopPaint);

    canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            e.preventDefault();
            startPaint(getCanvasCoords(e.touches[0]));
        }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
        if (state.isPainting && e.touches.length === 1) {
            e.preventDefault();
            drawPaint(getCanvasCoords(e.touches[0]));
        }
    }, { passive: false });

    canvas.addEventListener('touchend', stopPaint);
    canvas.addEventListener('touchcancel', stopPaint);

    if (btnInsert) {
        btnInsert.onclick = () => {
            const cropped = getCroppedCanvas(canvas, state.paintTransparentBg);
            const dataUrl = getOptimizedCanvasDataUrl(cropped, state.paintTransparentBg);
            const chosenAlign = state.paintAlignment || 'center';
            clearCanvas();
            closePaintModal();
            restoreSelection();
            if (state.paintTool === 'signature') {
                insertSignatureElement(dataUrl, 'Handwritten Signature', chosenAlign);
            } else {
                insertPaintDrawingElement(dataUrl, 'Paint Drawing', chosenAlign);
            }
        };
    }
}

function setPaintTool(tool) {
    state.paintTool = tool;
    ['signature', 'brush', 'eraser'].forEach(t => {
        const btn = document.getElementById(`btn-paint-tool-${t}`);
        if (btn) btn.classList.toggle('active', tool === t);
    });
}

function openPaintModal(initialTool = 'signature') {
    saveSelection();
    const modal = document.getElementById('paint-modal');
    if (modal) modal.style.display = 'flex';
    setPaintTool(initialTool);
}

function closePaintModal() {
    const modal = document.getElementById('paint-modal');
    if (modal) modal.style.display = 'none';
}

function insertSignatureElement(src, alt, align = 'center') {
    if (state.isReadOnly) return;
    noteEditor.focus();
    restoreSelection();

    const alignVal = align || state.paintAlignment || 'center';
    let wrapStyle = 'margin: 14px 0; text-align: left; display: block; max-width: 100%;';
    let imgStyle = 'max-width: 100%; height: auto; display: inline-block; border: none; background: transparent; box-shadow: none;';

    if (alignVal === 'center') {
        wrapStyle = 'margin: 14px auto; text-align: center; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; display: inline-block; margin: 0 auto; border: none; background: transparent; box-shadow: none;';
    } else if (alignVal === 'right') {
        wrapStyle = 'margin: 14px 0 14px auto; text-align: right; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; display: inline-block; margin: 0 0 0 auto; border: none; background: transparent; box-shadow: none;';
    }

    const html = `<div class="editor-img-wrap editor-signature-wrap" data-align="${alignVal}" style="${wrapStyle}"><img class="note-signature-img" src="${src}" alt="${alt || 'Signature'}" style="${imgStyle}"></div><p><br></p>`;
    insertHtmlAtCursor(html);

    setTimeout(() => {
        const imgs = noteEditor.querySelectorAll('.note-signature-img');
        if (imgs.length > 0) {
            selectImageElement(imgs[imgs.length - 1]);
        }
    }, 50);

    flushAndPersistActiveNode();
    handleEditorInput();
}

function insertPaintDrawingElement(src, alt, align = 'center') {
    if (state.isReadOnly) return;
    noteEditor.focus();
    restoreSelection();

    const alignVal = align || state.paintAlignment || 'center';
    let wrapStyle = 'margin: 14px 0; text-align: left; display: block; max-width: 100%;';
    let imgStyle = 'max-width: 100%; height: auto; display: inline-block; border-radius: 6px;';

    if (alignVal === 'center') {
        wrapStyle = 'margin: 14px auto; text-align: center; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; display: inline-block; margin: 0 auto; border-radius: 6px;';
    } else if (alignVal === 'right') {
        wrapStyle = 'margin: 14px 0 14px auto; text-align: right; display: block; max-width: 100%;';
        imgStyle = 'max-width: 100%; height: auto; display: inline-block; margin: 0 0 0 auto; border-radius: 6px;';
    }

    const html = `<div class="editor-img-wrap editor-paint-wrap" data-align="${alignVal}" style="${wrapStyle}"><img class="note-paint-img" src="${src}" alt="${alt || 'Paint Drawing'}" style="${imgStyle}"></div><p><br></p>`;
    insertHtmlAtCursor(html);

    setTimeout(() => {
        const imgs = noteEditor.querySelectorAll('.note-paint-img');
        if (imgs.length > 0) {
            selectImageElement(imgs[imgs.length - 1]);
        }
    }, 50);

    flushAndPersistActiveNode();
    handleEditorInput();
}

// --- Dedicated Geometric Shape Studio & Direct In-Note Shape Library ---
function generateShapeSvg(shape, color, mode, strokeWidth, size, strokeStyle = 'solid') {
    let fillAttr = 'none';
    let fillOpacity = '0';
    if (mode === 'solid') {
        fillAttr = color;
        fillOpacity = '1';
    } else if (mode === 'tint') {
        fillAttr = color;
        fillOpacity = '0.22';
    }

    const strokeAttr = color;
    const sw = strokeWidth || 3;
    let dashAttr = '';
    if (strokeStyle === 'dashed') {
        dashAttr = `stroke-dasharray="${sw * 3.5}, ${sw * 2}"`;
    } else if (strokeStyle === 'dotted') {
        dashAttr = `stroke-dasharray="${sw * 1.2}, ${sw * 1.8}"`;
    }

    let vbW = 200;
    let vbH = 200;
    let innerSvg = '';

    switch (shape) {
        case 'rect':
            innerSvg = `<rect x="15" y="15" width="170" height="170" rx="3" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} />`;
            break;
        case 'rounded':
            innerSvg = `<rect x="15" y="15" width="170" height="170" rx="28" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} />`;
            break;
        case 'circle':
            innerSvg = `<circle cx="100" cy="100" r="84" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} />`;
            break;
        case 'oval':
            vbW = 200; vbH = 120;
            innerSvg = `<ellipse cx="100" cy="60" rx="86" ry="46" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} />`;
            break;
        case 'diamond':
            innerSvg = `<polygon points="100,14 186,100 100,186 14,100" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'parallelogram':
            innerSvg = `<polygon points="48,22 186,22 152,178 14,178" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'triangle':
            innerSvg = `<polygon points="100,16 186,184 14,184" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'triangle-right':
            innerSvg = `<polygon points="20,16 184,100 20,184" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'hexagon':
            innerSvg = `<polygon points="100,14 182,60 182,140 100,186 18,140 18,60" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'cylinder':
            vbW = 160; vbH = 200;
            innerSvg = `<ellipse cx="80" cy="40" rx="64" ry="24" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} /><path d="M 16 40 L 16 160 A 64 24 0 0 0 144 160 L 144 40" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} /><ellipse cx="80" cy="40" rx="64" ry="24" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" />`;
            break;
        case 'cloud':
            vbW = 200; vbH = 140;
            innerSvg = `<path d="M 50 110 A 30 30 0 0 1 40 60 A 35 35 0 0 1 85 30 A 45 45 0 0 1 155 45 A 35 35 0 0 1 180 90 A 30 30 0 0 1 150 125 L 50 125 Z" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'document':
            vbW = 160; vbH = 200;
            innerSvg = `<path d="M 20 16 L 105 16 L 142 53 L 142 184 L 20 184 Z" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} /><polyline points="105,16 105,53 142,53" fill="none" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" />`;
            break;
        case 'actor':
            vbW = 120; vbH = 200;
            innerSvg = `<circle cx="60" cy="36" r="22" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} /><line x1="60" y1="58" x2="60" y2="130" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" /><line x1="16" y1="84" x2="104" y2="84" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" /><line x1="60" y1="130" x2="24" y2="186" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" /><line x1="60" y1="130" x2="96" y2="186" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" />`;
            break;
        case 'cube':
            vbW = 200; vbH = 200;
            innerSvg = `<polygon points="100,18 178,58 100,98 22,58" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} /><polygon points="22,58 100,98 100,182 22,142" fill="${fillAttr}" fill-opacity="${mode === 'tint' ? '0.35' : fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} /><polygon points="100,98 178,58 178,142 100,182" fill="${fillAttr}" fill-opacity="${mode === 'tint' ? '0.15' : fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'callout':
        case 'speech':
            vbW = 200; vbH = 170;
            innerSvg = `<path d="M 22 18 L 178 18 C 185 18 188 22 188 28 L 188 122 C 188 128 185 132 178 132 L 80 132 L 40 162 L 52 132 L 22 132 C 15 132 12 128 12 122 L 12 28 C 12 22 15 18 22 18 Z" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'trapezoid':
            vbW = 200; vbH = 150;
            innerSvg = `<polygon points="46,18 154,18 186,134 14,134" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'internal-storage':
            vbW = 200; vbH = 140;
            innerSvg = `<rect x="14" y="14" width="172" height="112" rx="3" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} /><line x1="44" y1="14" x2="44" y2="126" stroke="${strokeAttr}" stroke-width="${sw}" /><line x1="156" y1="14" x2="156" y2="126" stroke="${strokeAttr}" stroke-width="${sw}" />`;
            break;
        case 'arrow':
        case 'arrow-right':
            vbW = 200; vbH = 110;
            innerSvg = `<polygon points="16,36 120,36 120,16 186,55 120,94 120,74 16,74" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'arrow-left':
            vbW = 200; vbH = 110;
            innerSvg = `<polygon points="184,36 80,36 80,16 14,55 80,94 80,74 184,74" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'arrow-up':
            vbW = 110; vbH = 200;
            innerSvg = `<polygon points="36,184 36,80 16,80 55,14 94,80 74,80 74,184" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'arrow-down':
            vbW = 110; vbH = 200;
            innerSvg = `<polygon points="36,16 36,120 16,120 55,186 94,120 74,120 74,16" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'arrow-diagonal':
            vbW = 160; vbH = 160;
            innerSvg = `<polygon points="140,140 126,154 50,78 26,102 18,18 102,26 78,50 154,126" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'arrow-double':
            vbW = 200; vbH = 110;
            innerSvg = `<polygon points="14,55 58,18 58,38 142,38 142,18 186,55 142,92 142,72 58,72 58,92" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'line':
            vbW = 200; vbH = 40;
            innerSvg = `<line x1="14" y1="20" x2="186" y2="20" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" ${dashAttr} />`;
            break;
        case 'line-arrow':
            vbW = 200; vbH = 60;
            innerSvg = `<line x1="14" y1="30" x2="166" y2="30" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" ${dashAttr} /><polygon points="156,18 188,30 156,42" fill="${color}" stroke="${strokeAttr}" stroke-width="1" stroke-linejoin="round" />`;
            break;
        case 'line-double-arrow':
            vbW = 200; vbH = 60;
            innerSvg = `<line x1="34" y1="30" x2="166" y2="30" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" ${dashAttr} /><polygon points="12,30 42,18 42,42" fill="${color}" stroke="${strokeAttr}" stroke-width="1" stroke-linejoin="round" /><polygon points="188,30 158,18 158,42" fill="${color}" stroke="${strokeAttr}" stroke-width="1" stroke-linejoin="round" />`;
            break;
        case 'line-curved-arrow':
            vbW = 180; vbH = 180;
            innerSvg = `<path d="M 24 156 C 24 80, 156 160, 156 46" fill="none" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linecap="round" ${dashAttr} /><polygon points="156,22 142,48 170,48" fill="${color}" stroke="${strokeAttr}" stroke-width="1" stroke-linejoin="round" />`;
            break;
        case 'star':
            innerSvg = `<polygon points="100,12 126,68 188,76 143,120 154,182 100,152 46,182 57,120 12,76 74,68" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'cross':
            innerSvg = `<polygon points="68,16 132,16 132,68 184,68 184,132 132,132 132,184 68,184 68,132 16,132 16,68 68,68" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        case 'heart':
            vbW = 200; vbH = 180;
            innerSvg = `<path d="M 100 162 C 22 108, 16 48, 56 24 C 80 10, 95 30, 100 46 C 105 30, 120 10, 144 24 C 184 48, 178 108, 100 162 Z" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" stroke-linejoin="round" ${dashAttr} />`;
            break;
        default:
            innerSvg = `<rect x="15" y="15" width="170" height="170" rx="3" fill="${fillAttr}" fill-opacity="${fillOpacity}" stroke="${strokeAttr}" stroke-width="${sw}" ${dashAttr} />`;
    }

    const calcW = size;
    const calcH = Math.round(size * (vbH / vbW));
    const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vbW} ${vbH}" width="${calcW}" height="${calcH}" style="background:transparent;overflow:visible;">${innerSvg}</svg>`;

    return { vbW, vbH, innerSvg, fullSvg, calcW, calcH };
}

function renderShapePreview() {
    const s = state.shapeState;
    const { vbW, vbH, innerSvg } = generateShapeSvg(s.shape, s.color, s.mode, s.strokeWidth, s.size);
    const svgElem = document.getElementById('shape-live-preview-svg');
    if (svgElem) {
        svgElem.setAttribute('viewBox', `0 0 ${vbW} ${vbH}`);
        svgElem.innerHTML = innerSvg;
    }
}

function setupShapeStudio() {
    const shapeBtns = document.querySelectorAll('.shape-opt-btn');
    const modeBtns = document.querySelectorAll('.shape-mode-btn');
    const colorDots = document.querySelectorAll('.shape-color-dot');
    const customColor = document.getElementById('shape-custom-color');
    const strokeBtns = document.querySelectorAll('.shape-stroke-btn');
    const sizeBtns = document.querySelectorAll('.shape-size-btn');
    const btnConfirm = document.getElementById('btn-insert-shape-confirm');

    shapeBtns.forEach(btn => {
        btn.onclick = () => {
            shapeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.shapeState.shape = btn.dataset.shape;
            renderShapePreview();
        };
    });

    modeBtns.forEach(btn => {
        btn.onclick = () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.shapeState.mode = btn.dataset.mode;
            renderShapePreview();
        };
    });

    colorDots.forEach(dot => {
        dot.onclick = () => {
            colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            state.shapeState.color = dot.dataset.color;
            if (customColor) customColor.value = dot.dataset.color;
            renderShapePreview();
        };
    });

    if (customColor) {
        customColor.oninput = (e) => {
            colorDots.forEach(d => d.classList.remove('active'));
            state.shapeState.color = e.target.value;
            renderShapePreview();
        };
    }

    strokeBtns.forEach(btn => {
        btn.onclick = () => {
            strokeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.shapeState.strokeWidth = parseFloat(btn.dataset.width) || 3;
            renderShapePreview();
        };
    });

    sizeBtns.forEach(btn => {
        btn.onclick = () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.shapeState.size = parseInt(btn.dataset.size, 10) || 220;
            renderShapePreview();
        };
    });

    if (btnConfirm) {
        btnConfirm.onclick = () => {
            const s = state.shapeState;
            const normMode = (s.mode === 'outline') ? 'none' : (s.mode || 'none');
            const { fullSvg, calcW } = generateShapeSvg(s.shape, s.color, normMode, s.strokeWidth, s.size);
            const dataUrl = 'data:image/svg+xml;utf8,' + encodeURIComponent(fullSvg);
            closeShapeModal();
            restoreSelection();
            insertShapeElement(dataUrl, `${s.shape} shape`, calcW, { ...s, mode: normMode });
        };
    }

    renderShapePreview();
}

function openShapeModal(initialShape = 'rect') {
    saveSelection();
    if (initialShape) {
        state.shapeState.shape = initialShape;
        document.querySelectorAll('.shape-opt-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.shape === initialShape);
        });
    }
    renderShapePreview();
    const modal = document.getElementById('shape-modal');
    if (modal) modal.style.display = 'flex';
}

function closeShapeModal() {
    const modal = document.getElementById('shape-modal');
    if (modal) modal.style.display = 'none';
}

function insertShapeElement(src, alt, width, shapeMeta = null) {
    if (state.isReadOnly) return;
    noteEditor.focus();
    const w = width ? `${width}px` : '220px';
    const meta = shapeMeta || state.shapeState || {};
    const shapeType = meta.shape || 'rect';
    const shapeColor = meta.color || '#00ffff';
    const shapeMode = (meta.mode === 'outline' || !meta.mode) ? 'none' : meta.mode;
    const shapeWidth = meta.strokeWidth || 3;
    const shapeStyle = meta.strokeStyle || 'solid';
    const html = `<p><br></p><div class="editor-img-wrap editor-shape-wrap" data-shape-type="${escapeHtml(shapeType)}" data-shape-color="${escapeHtml(shapeColor)}" data-shape-mode="${escapeHtml(shapeMode)}" data-shape-width="${shapeWidth}" data-shape-style="${escapeHtml(shapeStyle)}" style="margin: 14px 0; display: inline-block; max-width: 100%; border: none; background: transparent;"><img class="note-vector-shape" src="${src}" alt="${escapeHtml(alt || 'Shape')}" style="width: ${w}; max-width: 100%; height: auto; display: block; border: none; background: transparent; box-shadow: none;"></div><p><br></p>`;
    document.execCommand('insertHTML', false, html);
    handleEditorInput();
}

// Direct In-Note Shape Insertion (Draw.io style free positioning & rotation)
function insertShapeDirect(shapeType = 'rect', customColor = null, optWidth = null, optHeight = null, optLeft = null, optTop = null) {
    if (state.isReadOnly) return;
    noteEditor.focus();

    const color = customColor || state.shapeDirectColor || '#00ffff';
    const initialWidth = optWidth || 200;
    const mode = 'none';
    const strokeWidth = 3;
    const strokeStyle = 'solid';

    const { fullSvg, calcW } = generateShapeSvg(shapeType, color, mode, strokeWidth, initialWidth, strokeStyle);
    const dataUrl = 'data:image/svg+xml;utf8,' + encodeURIComponent(fullSvg);

    // Compute pleasant placement in noteEditor
    const scrollArea = document.getElementById('editor-scroll-area');
    const scrollY = scrollArea ? scrollArea.scrollTop : 0;
    const posX = optLeft != null ? optLeft : 60;
    const posY = optTop != null ? optTop : (scrollY + 50);

    const wrap = document.createElement('div');
    wrap.className = 'editor-img-wrap editor-shape-wrap';
    wrap.setAttribute('data-align', 'free');
    wrap.setAttribute('data-rotate', '0');
    wrap.setAttribute('data-shape-type', shapeType);
    wrap.setAttribute('data-shape-color', color);
    wrap.setAttribute('data-shape-mode', mode);
    wrap.setAttribute('data-shape-width', strokeWidth);
    wrap.setAttribute('data-shape-style', strokeStyle);

    wrap.style.position = 'absolute';
    wrap.style.left = `${Math.round(posX)}px`;
    wrap.style.top = `${Math.round(posY)}px`;
    wrap.style.zIndex = '15';
    wrap.style.margin = '0';
    wrap.style.display = 'inline-block';
    wrap.style.transform = 'rotate(0deg)';
    wrap.style.transformOrigin = 'center center';
    wrap.style.background = 'transparent';
    wrap.style.border = 'none';

    const img = document.createElement('img');
    img.className = 'note-vector-shape';
    img.src = dataUrl;
    img.alt = `${shapeType} shape`;
    img.style.width = `${calcW}px`;
    img.style.maxWidth = '100%';
    img.style.height = 'auto';
    img.style.display = 'block';
    img.style.background = 'transparent';
    img.style.border = 'none';
    img.style.boxShadow = 'none';

    wrap.appendChild(img);
    noteEditor.appendChild(wrap);

    closeAllRibbonPopovers();
    selectImageElement(img);
    updateAlignmentButtonsUI('free');
    updateImageResizeOverlay();
    flushAndPersistActiveNode();
    handleEditorInput();
    showToast(`Placed ${shapeType} shape on note`);
}

// Direct In-Note Drag-to-Draw Interaction
function setupNoteShapeDrawing() {
    state.isDrawingShapeMode = false;
    state.drawingShapeType = 'rect';
    state.shapeDirectColor = '#00ffff';
    state.shapePaletteMode = 'click';

    const pillClick = document.getElementById('pill-shape-click');
    const pillDraw = document.getElementById('pill-shape-draw');
    if (pillClick && pillDraw) {
        pillClick.onclick = () => {
            pillClick.classList.add('active');
            pillDraw.classList.remove('active');
            state.shapePaletteMode = 'click';
        };
        pillDraw.onclick = () => {
            pillDraw.classList.add('active');
            pillClick.classList.remove('active');
            state.shapePaletteMode = 'draw';
        };
    }

    document.querySelectorAll('.palette-color-dot').forEach(dot => {
        dot.onclick = () => {
            document.querySelectorAll('.palette-color-dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
            state.shapeDirectColor = dot.dataset.color || '#00ffff';
        };
    });

    document.querySelectorAll('.shape-palette-btn').forEach(btn => {
        btn.onclick = () => {
            const shapeType = btn.dataset.shape || 'rect';
            if (state.shapePaletteMode === 'draw') {
                state.isDrawingShapeMode = true;
                state.drawingShapeType = shapeType;
                closeAllRibbonPopovers();
                noteEditor.style.cursor = 'crosshair';
                showToast(`Draw Mode Active: Drag on note to draw ${shapeType} (Esc to cancel)`);
            } else {
                insertShapeDirect(shapeType, state.shapeDirectColor);
            }
        };
    });

    let isDrawing = false;
    let startX = 0;
    let startY = 0;
    let ghost = null;

    const startShapeDraw = (clientX, clientY) => {
        isDrawing = true;
        const edRect = noteEditor.getBoundingClientRect();
        startX = clientX - edRect.left;
        startY = clientY - edRect.top;

        ghost = document.createElement('div');
        ghost.id = 'shape-draw-ghost';
        ghost.style.left = `${Math.round(startX)}px`;
        ghost.style.top = `${Math.round(startY)}px`;
        ghost.style.width = '0px';
        ghost.style.height = '0px';
        ghost.innerHTML = `<span style="position:absolute;top:-24px;left:0;background:#0f172a;color:#00ffff;font-size:0.7rem;font-weight:700;padding:2px 8px;border-radius:4px;border:1px solid #00ffff;white-space:nowrap;" id="ghost-dim">0 × 0</span>`;
        noteEditor.appendChild(ghost);
    };

    const moveShapeDraw = (clientX, clientY) => {
        if (!isDrawing || !ghost) return;
        const edRect = noteEditor.getBoundingClientRect();
        const curX = clientX - edRect.left;
        const curY = clientY - edRect.top;

        const left = Math.min(startX, curX);
        const top = Math.min(startY, curY);
        const width = Math.abs(curX - startX);
        const height = Math.abs(curY - startY);

        ghost.style.left = `${Math.round(left)}px`;
        ghost.style.top = `${Math.round(top)}px`;
        ghost.style.width = `${Math.round(width)}px`;
        ghost.style.height = `${Math.round(height)}px`;

        const dim = document.getElementById('ghost-dim');
        if (dim) dim.textContent = `${Math.round(width)} × ${Math.round(height)}`;
    };

    const cancelShapeDraw = () => {
        isDrawing = false;
        state.isDrawingShapeMode = false;
        noteEditor.style.cursor = '';
        if (ghost) {
            ghost.remove();
            ghost = null;
        }
    };

    noteEditor.addEventListener('mousedown', (e) => {
        if (!state.isDrawingShapeMode || state.isReadOnly) return;
        e.preventDefault();
        e.stopPropagation();
        startShapeDraw(e.clientX, e.clientY);
    });

    noteEditor.addEventListener('touchstart', (e) => {
        if (!state.isDrawingShapeMode || state.isReadOnly || !e.touches || e.touches.length !== 1) return;
        e.preventDefault();
        e.stopPropagation();
        startShapeDraw(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    window.addEventListener('mousemove', (e) => {
        moveShapeDraw(e.clientX, e.clientY);
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDrawing || !e.touches || e.touches.length === 0) return;
        e.preventDefault();
        moveShapeDraw(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });

    const finishDrawing = () => {
        if (!isDrawing) return;
        isDrawing = false;

        let finalW = 180;
        let finalL = startX;
        let finalT = startY;

        if (ghost) {
            finalL = parseFloat(ghost.style.left) || startX;
            finalT = parseFloat(ghost.style.top) || startY;
            finalW = parseFloat(ghost.style.width) || 0;
            ghost.remove();
            ghost = null;
        }

        state.isDrawingShapeMode = false;
        noteEditor.style.cursor = '';

        if (finalW < 18) {
            finalW = 200;
        }

        insertShapeDirect(state.drawingShapeType || 'rect', state.shapeDirectColor || '#00ffff', Math.round(finalW), null, Math.round(finalL), Math.round(finalT));
    };

    window.addEventListener('mouseup', finishDrawing);
    window.addEventListener('touchend', finishDrawing);
    window.addEventListener('touchcancel', cancelShapeDraw);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.isDrawingShapeMode) {
            cancelShapeDraw();
            showToast('Shape drawing mode cancelled');
        }
    });
}


// --- Node Color Picker Modal ---
function openNodeColorModal() {
    if (state.isReadOnly || !state.activeNodeId) return;
    document.getElementById('node-color-modal').style.display = 'flex';
}

function closeNodeColorModal() {
    document.getElementById('node-color-modal').style.display = 'none';
}

function applyNodeColor(color) {
    if (!state.activeNodeId) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    node.color = color;
    updateNodeColorDot(color);
    const isFolder = !!(node.is_folder || node.icon === 'folder');
    if (iconPickerBtn) {
        iconPickerBtn.innerHTML = getNodeIconSvg(node.icon, color, isFolder, false, 18);
    }
    sendDeltaPatch(state.activeNodeId, { color });
    renderTree();
    if (isFolder) {
        renderFolderExplorerView(state.activeNodeId);
    }
    scheduleManifestUploadToDrive();
    closeNodeColorModal();
}

// --- Node Anchor Links ---
function openNodeLinkModal() {
    if (state.isReadOnly) return;
    saveSelection();
    document.getElementById('nodelink-modal').style.display = 'flex';
    renderNodeLinkList('');
}

function closeNodeLinkModal() {
    document.getElementById('nodelink-modal').style.display = 'none';
}

function renderNodeLinkList(search) {
    const list = document.getElementById('nodelink-list');
    list.innerHTML = '';
    const q = search.toLowerCase();

    for (const node of state.nodes.values()) {
        if (node.id === state.activeNodeId) continue;
        if (q && !node.title.toLowerCase().includes(q)) continue;

        const div = document.createElement('div');
        div.className = 'nodelink-item';
        const isFolder = node.is_folder || node.icon === 'folder';
        div.innerHTML = `${getNodeIconSvg(node.icon, node.color, isFolder, false, 14)} <b>${escapeHtml(node.title || 'Untitled')}</b>`;
        div.onclick = () => {
            restoreSelection();
            insertNodeLink(node.id, node.title);
            closeNodeLinkModal();
        };
        list.appendChild(div);
    }
}

function insertNodeLink(targetId, targetTitle) {
    const html = `<a href="javascript:void(0)" class="node-anchor-link" data-node-id="${targetId}" onclick="selectNode('${targetId}')"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>${targetTitle}</a> `;
    insertHtmlAtCursor(html);
}

// --- Find & Replace ---
function toggleFindBar() {
    const isVisible = findReplaceBar.style.display === 'flex';
    const btn = document.getElementById('btn-toggle-find');
    if (isVisible) {
        closeFindBar();
    } else {
        findReplaceBar.style.display = 'flex';
        if (btn) btn.classList.add('active');
        findInput.focus();
        findInput.select();
    }
}

function closeFindBar() {
    findReplaceBar.style.display = 'none';
    findCount.textContent = '';
    const btn = document.getElementById('btn-toggle-find');
    if (btn) btn.classList.remove('active');
}

function performFind() {
    const query = findInput.value.trim();
    if (!query) {
        findCount.textContent = '';
        return;
    }

    if (window.find) {
        const found = window.find(query, false, false, true, false, false, false);
        findCount.textContent = found ? 'Found match' : '0 matches';
    }
}

function performReplace() {
    if (state.isReadOnly) {
        showToast('Note is Read-Only.', 'warning');
        return;
    }
    const query = findInput.value;
    const replacement = replaceInput.value;
    if (!query) return;

    const sel = window.getSelection();
    if (sel && sel.toString().toLowerCase() === query.toLowerCase()) {
        document.execCommand('insertText', false, replacement);
        handleEditorInput();
        performFind();
    } else {
        performFind();
    }
}

function performReplaceAll() {
    if (state.isReadOnly) {
        showToast('Note is Read-Only.', 'warning');
        return;
    }
    const query = findInput.value;
    const replacement = replaceInput.value;
    if (!query || !noteEditor) return;

    const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const walker = document.createTreeWalker(noteEditor, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];
    let current;
    while ((current = walker.nextNode())) {
        if (current.nodeValue && regex.test(current.nodeValue)) {
            regex.lastIndex = 0;
            textNodes.push(current);
        }
    }
    let replacedCount = 0;
    for (const tNode of textNodes) {
        tNode.nodeValue = tNode.nodeValue.replace(regex, () => {
            replacedCount++;
            return replacement;
        });
    }
    if (replacedCount > 0) {
        handleEditorInput();
    }
    findCount.textContent = replacedCount > 0 ? `Replaced ${replacedCount}` : '0 matches';
}

// --- Tree Info Modal ---
function openTreeInfoModal() {
    const modal = document.getElementById('tree-info-modal');
    const container = document.getElementById('tree-info-content');

    let totalWords = 0;
    let totalChars = 0;
    for (const n of state.nodes.values()) {
        const text = (n.content || '').replace(/<[^>]*>/g, ' ');
        totalWords += text.trim() ? text.trim().split(/\s+/).length : 0;
        totalChars += text.length;
    }

    const activeNode = state.activeNodeId ? state.nodes.get(state.activeNodeId) : null;
    let depth = 0;
    let cur = activeNode;
    while (cur && cur.parent_id) {
        depth++;
        cur = state.nodes.get(cur.parent_id);
    }

    const subnodesCount = activeNode ? Array.from(state.nodes.values()).filter(n => n.parent_id === activeNode.id).length : 0;

    container.innerHTML = `
        <table style="width:100%; border-collapse:collapse; font-size:0.9rem;">
            <tr><td style="padding:6px; font-weight:600;">Total Notes in Tree:</td><td>${state.nodes.size}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Total Notebook Words:</td><td>${totalWords.toLocaleString()}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Total Notebook Characters:</td><td>${totalChars.toLocaleString()}</td></tr>
            <tr><td colspan="2"><hr style="border:none; border-top:1px solid var(--border-color); margin:8px 0;"></td></tr>
            <tr><td style="padding:6px; font-weight:600;">Selected Note:</td><td>${activeNode ? activeNode.title : 'None'}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Node Depth:</td><td>Level ${depth}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Sub-Notes Count:</td><td>${subnodesCount}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Node ID:</td><td><code>${activeNode ? activeNode.id : '-'}</code></td></tr>
            <tr><td style="padding:6px; font-weight:600;">Node Color:</td><td><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${activeNode?.color || 'transparent'};border:1px solid var(--border-color);"></span> ${activeNode?.color || 'Default'}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Created:</td><td>${activeNode ? new Date(activeNode.created_at).toLocaleString() : '-'}</td></tr>
            <tr><td style="padding:6px; font-weight:600;">Last Modified:</td><td>${activeNode ? new Date(activeNode.updated_at).toLocaleString() : '-'}</td></tr>
        </table>
    `;
    modal.style.display = 'flex';
}

function closeTreeInfoModal() {
    document.getElementById('tree-info-modal').style.display = 'none';
}

// --- Google Drive & Security Modal ---
function openDriveModal() {
    const modal = document.getElementById('drive-modal');
    modal.style.display = 'flex';
    updateGoogleUserUI();

    const e2eeToggle = document.getElementById('e2ee-toggle');
    const e2eePassGroup = document.getElementById('e2ee-password-group');
    if (e2eeToggle) {
        e2eeToggle.checked = state.e2eeEnabled;
        if (e2eePassGroup) e2eePassGroup.style.display = state.e2eeEnabled ? 'flex' : 'none';
    }
}

function closeDriveModal() {
    document.getElementById('drive-modal').style.display = 'none';
}

// --- About CyberNote & Support Prekarshamaxx123 Modal ---
function openAboutModal() {
    const modal = document.getElementById('about-modal');
    if (modal) modal.style.display = 'flex';
}

function closeAboutModal() {
    const modal = document.getElementById('about-modal');
    if (modal) modal.style.display = 'none';
}

// --- GitHub Sync Modal ---
function openGitHubModal() {
    const modal = document.getElementById('github-modal');
    modal.style.display = 'flex';
    const conf = JSON.parse(localStorage.getItem('cybernote_gh_config') || localStorage.getItem('treekeep_gh_config') || '{}');
    if (conf.username) document.getElementById('gh-username').value = conf.username;
    if (conf.repo) document.getElementById('gh-repo').value = conf.repo;
    if (conf.token) document.getElementById('gh-token').value = conf.token;
}

function closeGitHubModal() {
    document.getElementById('github-modal').style.display = 'none';
}

let isGitHubSyncInProgress = false;
let isRestoringFromGitHub = false;
let githubAutoSyncTimer = null;
let footerUploadHideTimer = null;

function formatBytesCompact(bytes) {
    if (!bytes || bytes < 1024) return `${Math.max(0, Math.round(bytes || 0))} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatEtaCompact(seconds) {
    if (!isFinite(seconds) || seconds < 0) return '--s';
    if (seconds < 60) return `${Math.max(1, Math.round(seconds))}s`;
    const m = Math.floor(seconds / 60);
    const s = Math.round(seconds % 60);
    return `${m}m ${s}s`;
}

function updateFooterUploadProgress({ active, reason = '', percent = 0, loadedBytes = 0, totalBytes = 0, speedBps = 0, etaSeconds = 0, autoHideMs = 0 }) {
    const wrap = document.getElementById('footer-upload-progress');
    const reasonEl = document.getElementById('footer-upload-reason');
    const fillEl = document.getElementById('footer-upload-bar-fill');
    const statsEl = document.getElementById('footer-upload-stats');
    const syncDetailEl = document.getElementById('footer-sync-detail');
    if (!wrap) return;

    if (footerUploadHideTimer) {
        clearTimeout(footerUploadHideTimer);
        footerUploadHideTimer = null;
    }

    if (!active) {
        wrap.style.display = 'none';
        if (syncDetailEl) syncDetailEl.style.display = '';
        return;
    }

    if (syncDetailEl) syncDetailEl.style.display = 'none';
    wrap.style.display = 'inline-flex';
    const clampedPct = Math.max(0, Math.min(100, Math.round(percent)));
    if (reasonEl) reasonEl.textContent = reason || 'Background Upload';
    if (fillEl) fillEl.style.width = `${clampedPct}%`;
    if (statsEl) {
        const parts = [`${clampedPct}%`];
        if (totalBytes > 0) parts.push(`${formatBytesCompact(loadedBytes)} / ${formatBytesCompact(totalBytes)}`);
        if (speedBps > 0) parts.push(`${formatBytesCompact(speedBps)}/s`);
        if (etaSeconds > 0 && clampedPct < 100) parts.push(`~${formatEtaCompact(etaSeconds)} left`);
        statsEl.textContent = parts.join(' • ');
    }

    if (autoHideMs > 0) {
        footerUploadHideTimer = setTimeout(() => {
            wrap.style.display = 'none';
            if (syncDetailEl) syncDetailEl.style.display = '';
        }, autoHideMs);
    }
}

function xhrPutJsonWithProgress(url, headers, bodyObj, onProgress) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const bodyStr = JSON.stringify(bodyObj);
        const startTime = Date.now();
        xhr.open('PUT', url, true);
        Object.entries(headers || {}).forEach(([k, v]) => xhr.setRequestHeader(k, v));

        xhr.upload.onprogress = (e) => {
            if (!onProgress) return;
            const total = e.lengthComputable ? e.total : bodyStr.length;
            const loaded = e.loaded || 0;
            const elapsedSec = Math.max(0.1, (Date.now() - startTime) / 1000);
            const speedBps = loaded / elapsedSec;
            const remainingBytes = Math.max(0, total - loaded);
            const etaSeconds = speedBps > 0 ? remainingBytes / speedBps : 0;
            const percent = total > 0 ? (loaded / total) * 100 : 0;
            onProgress({ loaded, total, percent, speedBps, etaSeconds });
        };

        xhr.onload = () => {
            let json = null;
            try { json = JSON.parse(xhr.responseText || '{}'); } catch (e) {}
            resolve({ ok: xhr.status >= 200 && xhr.status < 300, status: xhr.status, json });
        };
        xhr.onerror = () => reject(new Error('Network error during GitHub upload'));
        xhr.send(bodyStr);
    });
}

function handleGitHubAuthOrApiError(status, message, statusDiv, silent) {
    const isAuthErr = status === 401 || (status === 403 && /bad credentials|expired|token|authentication/i.test(message || ''));
    if (isAuthErr) {
        state.githubTokenExpired = true;
        const expMsg = 'GitHub Token expired or invalid (401). Please update your Personal Access Token in Settings → GitHub Sync.';
        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--danger);">${escapeHtml(expMsg)}</span>`;
        const tabStatus = document.getElementById('gh-tab-status');
        if (tabStatus) tabStatus.innerHTML = `<span style="color:var(--danger);">${escapeHtml(expMsg)}</span>`;
        setSyncStatus('error', 'GitHub Token Expired');
        showToast(expMsg, true);
        return true;
    }
    if (!silent) {
        const errText = message || `GitHub returned status ${status}`;
        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--danger);">Error: ${escapeHtml(errText)}</span>`;
        showToast(`GitHub Sync Error: ${errText}`, true);
    }
    return false;
}

function decodeGitHubBase64Utf8(b64) {
    const clean = (b64 || '').replace(/\s+/g, '');
    return decodeURIComponent(escape(atob(clean)));
}

function encodeGitHubBase64Utf8(str) {
    return btoa(unescape(encodeURIComponent(str)));
}

function scheduleGitHubAutoSync() {
    if (isRestoringFromGitHub || isGitHubSyncInProgress || state.githubTokenExpired || !navigator.onLine) return;
    const gh = getStoredGitHubConfig();
    if (!gh || !gh.username || !gh.repo || !gh.token) return;
    if (githubAutoSyncTimer) clearTimeout(githubAutoSyncTimer);
    githubAutoSyncTimer = setTimeout(() => {
        connectAndSyncGitHub({ silent: true }).catch(() => {});
    }, 10000);
}

function getGitHubCredentialsFromInputs() {
    const stored = getStoredGitHubConfig() || {};
    const settingsRepoRaw = document.getElementById('gh-repo-settings')?.value.trim() || '';
    const settingsToken = document.getElementById('gh-token-settings')?.value.trim() || '';
    const branch = document.getElementById('gh-branch-settings')?.value.trim() || state.githubBranch || stored.branch || 'main';

    let username = document.getElementById('gh-username')?.value.trim() || stored.username || '';
    let repo = document.getElementById('gh-repo')?.value.trim() || stored.repo || '';
    const token = settingsToken || document.getElementById('gh-token')?.value.trim() || state.githubToken || stored.token || '';

    if (settingsRepoRaw) {
        if (settingsRepoRaw.includes('/')) {
            const parts = settingsRepoRaw.split('/').map(s => s.trim()).filter(Boolean);
            username = parts[0] || username;
            repo = parts[1] || repo;
        } else {
            repo = settingsRepoRaw;
        }
    }

    return { username, repo, token, branch };
}

function getGitHubNodeFingerprint(n) {
    if (!n) return '';
    return `${n.updated_at || 0}|${n.parent_id || ''}|${Number(n.position) || 0}|${n.is_pinned ? 1 : 0}|${n.is_readonly ? 1 : 0}|${n.icon || ''}|${n.color || ''}|${n.tags || ''}|${(n.title || '').length}|${(n.content || '').length}|${state.e2eeEnabled ? 1 : 0}`;
}

async function fetchGitHubFileUtf8(username, repo, filePath, branch, ghHeaders) {
    const encodedPath = filePath.split('/').map(seg => encodeURIComponent(seg)).join('/');
    const res = await fetch(
        `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/${encodedPath}?ref=${encodeURIComponent(branch)}`,
        { headers: ghHeaders }
    );
    if (res.status === 401) {
        const errBody = await res.json().catch(() => ({}));
        const err = new Error(errBody.message || 'GitHub authentication failed (401)');
        err.status = 401;
        throw err;
    }
    if (res.status === 404) {
        return { exists: false, sha: null, text: null };
    }
    if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        const err = new Error(errBody.message || `GitHub returned status ${res.status}`);
        err.status = res.status;
        throw err;
    }
    const fileData = await res.json();
    let cleanB64 = (fileData.content || '').replace(/\s+/g, '');
    if (!cleanB64 && fileData.sha) {
        const blobRes = await fetch(
            `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/git/blobs/${encodeURIComponent(fileData.sha)}`,
            { headers: ghHeaders }
        );
        if (!blobRes.ok) {
            const err = new Error(`Failed to fetch GitHub blob (${blobRes.status})`);
            err.status = blobRes.status;
            throw err;
        }
        const blobData = await blobRes.json();
        cleanB64 = (blobData.content || '').replace(/\s+/g, '');
    }
    return {
        exists: true,
        sha: fileData.sha || null,
        text: cleanB64 ? decodeGitHubBase64Utf8(cleanB64) : ''
    };
}

async function restoreFromGitHubManifestData({ username, repo, branch, ghHeaders, manifestText, manifestSha, hashesOut = null }) {
    let manifestObj = JSON.parse(manifestText);
    let sessionPass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass') || null;

    if (manifestObj && manifestObj.e2ee) {
        if (!sessionPass) sessionPass = prompt('Enter E2EE password to decrypt your GitHub backup:');
        if (!sessionPass) return { cancelled: true, count: 0, deletedCount: 0, remoteNodeCount: 0 };
        try {
            manifestObj = JSON.parse(await decryptData(manifestObj, sessionPass));
        } catch (decErr) {
            throw new Error('Failed to decrypt GitHub manifest: incorrect password.');
        }
    }

    const manifestDelMap = (manifestObj && manifestObj.deletedMap) || {};
    const nodeTimestamps = (manifestObj && manifestObj.nodeTimestamps) || null;
    const allRemoteIds = Array.isArray(manifestObj?.nodeIds)
        ? manifestObj.nodeIds.filter(nid => nid && !manifestDelMap[nid])
        : [];

    // Incremental download: only fetch notes that are missing locally or newer on GitHub
    const idsToFetch = allRemoteIds.filter(nid => {
        const local = state.nodes.get(nid);
        if (!local) return true;
        if (!nodeTimestamps || nodeTimestamps[nid] === undefined) return true;
        const localTs = local.updated_at || local.created_at || 0;
        return Number(nodeTimestamps[nid]) > localTs;
    });

    const fetchedNodes = [];
    const CONCURRENCY = 4;
    for (let i = 0; i < idsToFetch.length; i += CONCURRENCY) {
        const batch = idsToFetch.slice(i, i + CONCURRENCY);
        const batchResults = await Promise.all(batch.map(async (nid) => {
            const noteFile = await fetchGitHubFileUtf8(username, repo, `data/nodes/${nid}.json`, branch, ghHeaders);
            if (!noteFile.exists || !noteFile.text) return null;
            let parsedNode = JSON.parse(noteFile.text);
            if (parsedNode && parsedNode.e2ee) {
                if (!sessionPass) sessionPass = prompt('Enter E2EE password to decrypt GitHub notes:');
                if (!sessionPass) return { cancelled: true };
                parsedNode = JSON.parse(await decryptData(parsedNode, sessionPass));
            }
            return parsedNode && parsedNode.id ? parsedNode : null;
        }));
        for (const item of batchResults) {
            if (item && item.cancelled) return { cancelled: true, count: 0, deletedCount: 0, remoteNodeCount: allRemoteIds.length };
            if (item) fetchedNodes.push(item);
        }
    }

    const result = await restoreNodesFromBackupPayload(JSON.stringify({
        version: 2,
        updated_at: manifestObj.updated_at || Date.now(),
        nodes: fetchedNodes,
        deletedMap: manifestDelMap
    }));

    if (manifestSha) localStorage.setItem('cybernote_gh_manifest_sha', manifestSha);
    if (hashesOut) {
        for (const n of fetchedNodes) {
            if (state.nodes.has(n.id)) {
                hashesOut[n.id] = getGitHubNodeFingerprint(state.nodes.get(n.id));
            }
        }
        for (const delId of Object.keys(manifestDelMap)) {
            delete hashesOut[delId];
        }
    }

    return {
        cancelled: false,
        count: result.count || 0,
        deletedCount: result.deletedCount || 0,
        remoteNodeCount: allRemoteIds.length
    };
}

async function connectAndSyncGitHub(options = {}) {
    const silent = Boolean(options && options.silent);
    if (isGitHubSyncInProgress) return;
    if (!silent) state.githubTokenExpired = false;
    if (silent && state.githubTokenExpired) return;

    const { username, repo, token, branch: settingsBranch } = getGitHubCredentialsFromInputs();
    const statusDiv = document.getElementById('gh-sync-status');
    const tabStatus = document.getElementById('gh-tab-status');
    const setBothStatus = (html) => {
        if (statusDiv) statusDiv.innerHTML = html;
        if (tabStatus) tabStatus.innerHTML = html;
    };

    if (!username || !repo || !token) {
        if (!silent) {
            setBothStatus('<span style="color:var(--danger);">Please enter username/repo (e.g. user/repo) and Personal Access Token.</span>');
            showToast('Please enter GitHub repository (owner/repo) and Personal Access Token.', 'warning');
        }
        return;
    }

    isGitHubSyncInProgress = true;
    saveLocalGitHubConfig({ username, repo, token, branch: settingsBranch });
    if (isUserSignedIn()) {
        syncThemePreferencesToDrive(true).catch(err => {
            console.warn('[CyberNote] Failed to sync GitHub config to Drive:', err);
        });
    }
    if (!silent) {
        setBothStatus('Connecting to GitHub API...');
        showToast('Checking GitHub sync...', 'info');
    }

    const ghHeaders = {
        'Authorization': `token ${token}`,
        'Accept': 'application/vnd.github.v3+json'
    };

    try {
        const testRes = await fetch(`https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}`, {
            headers: ghHeaders
        });

        if (!testRes.ok) {
            const errBody = await testRes.json().catch(() => ({}));
            handleGitHubAuthOrApiError(testRes.status, errBody.message || `GitHub returned status ${testRes.status}`, statusDiv, silent);
            return;
        }

        const isLocalEmpty = state.nodes.size === 0 || (state.nodes.size === 1 && state.nodes.has('welcome-root'));
        const prevHashes = safeJsonParse(localStorage.getItem('cybernote_gh_note_hashes') || '{}', {});
        const nextHashes = { ...prevHashes };

        // 1. Check lightweight data/manifest.json first (per-note incremental index)
        let remoteManifest = { exists: false, sha: null, text: null };
        try {
            remoteManifest = await fetchGitHubFileUtf8(username, repo, 'data/manifest.json', settingsBranch, ghHeaders);
        } catch (mErr) {
            if (mErr.status === 401) {
                handleGitHubAuthOrApiError(401, mErr.message, statusDiv, silent);
                return;
            }
        }

        let remoteLegacy = { exists: false, sha: null, text: null };
        if (!remoteManifest.exists) {
            try {
                remoteLegacy = await fetchGitHubFileUtf8(username, repo, 'data/notes.json', settingsBranch, ghHeaders);
            } catch (lErr) {
                if (lErr.status === 401) {
                    handleGitHubAuthOrApiError(401, lErr.message, statusDiv, silent);
                    return;
                }
            }
        }

        // Auto-restore instead of overwriting when local session is empty/fresh
        if ((remoteManifest.exists || remoteLegacy.exists) && isLocalEmpty) {
            isGitHubSyncInProgress = false;
            await downloadFromGitHub({ silent });
            return;
        }

        // Merge any newer remote edits/deletions before pushing local changes
        const lastManifestSha = localStorage.getItem('cybernote_gh_manifest_sha');
        if (remoteManifest.exists && remoteManifest.sha && lastManifestSha !== remoteManifest.sha && remoteManifest.text) {
            try {
                isRestoringFromGitHub = true;
                await restoreFromGitHubManifestData({
                    username,
                    repo,
                    branch: settingsBranch,
                    ghHeaders,
                    manifestText: remoteManifest.text,
                    manifestSha: remoteManifest.sha,
                    hashesOut: nextHashes
                });
            } catch (mergeErr) {
                console.warn('GitHub incremental pre-sync merge warning:', mergeErr);
            } finally {
                isRestoringFromGitHub = false;
            }
        } else if (!remoteManifest.exists && remoteLegacy.exists && remoteLegacy.text) {
            const lastLegacySha = localStorage.getItem('cybernote_gh_last_sha');
            if (remoteLegacy.sha && lastLegacySha !== remoteLegacy.sha) {
                try {
                    isRestoringFromGitHub = true;
                    await restoreNodesFromBackupPayload(remoteLegacy.text, 'Enter E2EE password to merge remote GitHub notes:');
                    localStorage.setItem('cybernote_gh_last_sha', remoteLegacy.sha);
                } catch (mergeErr) {
                    console.warn('GitHub legacy pre-sync merge warning:', mergeErr);
                } finally {
                    isRestoringFromGitHub = false;
                }
            }
        }

        const allNodes = Array.from(state.nodes.values());
        const ghDeletedMap = getGitHubDeletedMap();
        for (const n of allNodes) {
            const delAt = ghDeletedMap[n.id] || 0;
            if (delAt && (n.updated_at || n.created_at || 0) > delAt) {
                delete ghDeletedMap[n.id];
            }
        }
        saveGitHubDeletedMap(ghDeletedMap);

        // Identify ONLY notes that changed or haven't been synced incrementally yet
        const changedNodes = allNodes.filter(n => nextHashes[n.id] !== getGitHubNodeFingerprint(n));
        const deletedIdsToRemoveFromRepo = Object.keys(ghDeletedMap).filter(delId => !state.nodes.has(delId) && Boolean(nextHashes[delId]));
        const deletedHash = JSON.stringify(Object.entries(ghDeletedMap).sort((a, b) => a[0].localeCompare(b[0])));
        const prevDeletedHash = localStorage.getItem('cybernote_gh_deleted_hash') || '';
        const deletionsChanged = deletedHash !== prevDeletedHash;
        const needsInitialManifest = !remoteManifest.exists;

        if (changedNodes.length === 0 && !deletionsChanged && !needsInitialManifest && deletedIdsToRemoveFromRepo.length === 0) {
            safeLocalStorageSet('cybernote_gh_note_hashes', JSON.stringify(nextHashes));
            if (!silent) {
                setBothStatus(`<div style="color:var(--success); font-weight:600;">✓ Already up to date with GitHub (${escapeHtml(username)}/${escapeHtml(repo)})</div>`);
                showToast('Already up to date with GitHub!', 'success');
            }
            setSyncStatus('live', `Synced to GitHub (${username}/${repo})`);
            return;
        }

        const e2eePass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass');

        // 2. Upload ONLY changed notes individually to data/nodes/<id>.json
        if (changedNodes.length > 0) {
            if (!silent) setBothStatus(`Syncing ${changedNodes.length} updated note(s) to GitHub...`);
            const totalChangedBytes = changedNodes.reduce((acc, n) => acc + getUtf8ByteSize(JSON.stringify(n)), 0);
            const showUploadBar = changedNodes.length > 1 || totalChangedBytes > 40 * 1024;
            const reasonLabel = `GitHub Incremental Sync (${changedNodes.length} note${changedNodes.length > 1 ? 's' : ''})`;
            const chunkStart = Date.now();
            let uploadedNodeBytes = 0;

            for (let idx = 0; idx < changedNodes.length; idx++) {
                const n = changedNodes[idx];
                let nodeStr = JSON.stringify(n, null, 2);
                if (state.e2eeEnabled && e2eePass && window.crypto?.subtle) {
                    nodeStr = await encryptData(nodeStr, e2eePass);
                }
                const nodeB64 = encodeGitHubBase64Utf8(nodeStr);
                const nodePath = `data/nodes/${encodeURIComponent(n.id)}.json`;

                let nodeSha = undefined;
                try {
                    const chk = await fetch(
                        `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/${nodePath}?ref=${encodeURIComponent(settingsBranch)}`,
                        { headers: ghHeaders }
                    );
                    if (chk.status === 401) {
                        handleGitHubAuthOrApiError(401, 'Token expired during upload', statusDiv, silent);
                        updateFooterUploadProgress({ active: false });
                        return;
                    }
                    if (chk.ok) {
                        nodeSha = (await chk.json()).sha;
                    }
                } catch (e) {}

                const putNodeRes = await xhrPutJsonWithProgress(
                    `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/${nodePath}`,
                    { ...ghHeaders, 'Content-Type': 'application/json' },
                    {
                        message: `Sync note ${n.title || n.id}`,
                        content: nodeB64,
                        branch: settingsBranch,
                        sha: nodeSha
                    },
                    (prog) => {
                        if (showUploadBar && changedNodes.length === 1) {
                            updateFooterUploadProgress({
                                active: true,
                                reason: reasonLabel,
                                percent: Math.min(90, prog.percent * 0.9),
                                loadedBytes: prog.loaded,
                                totalBytes: prog.total,
                                speedBps: prog.speedBps,
                                etaSeconds: prog.etaSeconds
                            });
                        }
                    }
                );
                if (putNodeRes.status === 401) {
                    handleGitHubAuthOrApiError(401, putNodeRes.json?.message, statusDiv, silent);
                    updateFooterUploadProgress({ active: false });
                    return;
                }
                if (!putNodeRes.ok) {
                    updateFooterUploadProgress({ active: false });
                    handleGitHubAuthOrApiError(putNodeRes.status, putNodeRes.json?.message || `Failed to sync note ${n.id}`, statusDiv, silent);
                    return;
                }
                nextHashes[n.id] = getGitHubNodeFingerprint(n);

                uploadedNodeBytes += getUtf8ByteSize(nodeStr);
                if (showUploadBar) {
                    const elapsedSec = Math.max(0.2, (Date.now() - chunkStart) / 1000);
                    const speedBps = uploadedNodeBytes / elapsedSec;
                    const remBytes = Math.max(0, totalChangedBytes - uploadedNodeBytes);
                    const etaSeconds = speedBps > 0 ? remBytes / speedBps : 0;
                    const pct = ((idx + 1) / changedNodes.length) * 90;
                    updateFooterUploadProgress({
                        active: true,
                        reason: `${reasonLabel} (${idx + 1}/${changedNodes.length})`,
                        percent: pct,
                        loadedBytes: uploadedNodeBytes,
                        totalBytes: totalChangedBytes,
                        speedBps,
                        etaSeconds
                    });
                }

                if (changedNodes.length > 1) {
                    await new Promise(r => setTimeout(r, 120));
                }
            }
            safeLocalStorageSet('cybernote_gh_note_hashes', JSON.stringify(nextHashes));
        }

        // 3. Best-effort remove deleted note files from data/nodes/<id>.json on GitHub
        for (const delId of deletedIdsToRemoveFromRepo) {
            const delPath = `data/nodes/${encodeURIComponent(delId)}.json`;
            try {
                const chk = await fetch(
                    `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/${delPath}?ref=${encodeURIComponent(settingsBranch)}`,
                    { headers: ghHeaders }
                );
                if (chk.ok) {
                    const d = await chk.json();
                    await fetch(
                        `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/${delPath}`,
                        {
                            method: 'DELETE',
                            headers: { ...ghHeaders, 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                message: `Delete note ${delId}`,
                                sha: d.sha,
                                branch: settingsBranch
                            })
                        }
                    );
                }
                delete nextHashes[delId];
            } catch (e) {}
        }

        // 4. Update lightweight data/manifest.json index (tree/timestamps/deletions)
        const nodeTimestamps = {};
        for (const n of allNodes) {
            nodeTimestamps[n.id] = n.updated_at || n.created_at || 0;
        }
        let manifestStr = JSON.stringify({
            version: 2,
            updated_at: Date.now(),
            nodeIds: allNodes.map(n => n.id),
            nodeTimestamps,
            deletedMap: ghDeletedMap
        }, null, 2);
        if (state.e2eeEnabled && e2eePass && window.crypto?.subtle) {
            manifestStr = await encryptData(manifestStr, e2eePass);
        }

        const manifestRes = await xhrPutJsonWithProgress(
            `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo)}/contents/data/manifest.json`,
            { ...ghHeaders, 'Content-Type': 'application/json' },
            {
                message: `Update manifest (${changedNodes.length} updated, ${deletedIdsToRemoveFromRepo.length} deleted) [${new Date().toISOString()}]`,
                content: encodeGitHubBase64Utf8(manifestStr),
                branch: settingsBranch,
                sha: remoteManifest.sha || undefined
            }
        );

        if (!manifestRes.ok) {
            updateFooterUploadProgress({ active: false });
            handleGitHubAuthOrApiError(manifestRes.status, manifestRes.json?.message || 'Failed to update GitHub manifest', statusDiv, silent);
            return;
        }

        if (manifestRes.json?.content?.sha) {
            localStorage.setItem('cybernote_gh_manifest_sha', manifestRes.json.content.sha);
        }
        safeLocalStorageSet('cybernote_gh_note_hashes', JSON.stringify(nextHashes));
        localStorage.setItem('cybernote_gh_deleted_hash', deletedHash);

        updateFooterUploadProgress({
            active: true,
            reason: `GitHub Synced (${changedNodes.length} updated)`,
            percent: 100,
            autoHideMs: 1400
        });

        const safeUser = escapeHtml(username);
        const safeRepo = escapeHtml(repo);
        if (!silent) {
            setBothStatus(`
                <div style="color:var(--success); font-weight:600;">Synced ${changedNodes.length} updated note(s) to GitHub!</div>
                <div style="font-size:0.8rem; margin-top:4px;">Repo: <b>${safeUser}/${safeRepo}</b></div>
                <div style="font-size:0.8rem;">Live: <code>https://${safeUser}.github.io/${safeRepo}/</code></div>
            `);
            showToast(`✓ Synced ${changedNodes.length} updated note(s) to GitHub`, 'success');
        }
        setSyncStatus('live', `Synced to GitHub (${username}/${repo})`);
    } catch (err) {
        updateFooterUploadProgress({ active: false });
        if (!silent) {
            setBothStatus(`<span style="color:var(--danger);">Error: ${escapeHtml(err.message)}</span>`);
            showToast(`GitHub Sync Error: ${err.message}`, true);
        }
    } finally {
        isGitHubSyncInProgress = false;
    }
}

async function downloadFromGitHub(options = {}) {
    const silent = Boolean(options && options.silent);
    const { username, repo, token, branch } = getGitHubCredentialsFromInputs();
    const tabStatus = document.getElementById('gh-tab-status');
    const modalStatus = document.getElementById('gh-sync-status');
    const dlBtn = document.getElementById('btn-gh-download-tab');

    const setStatusHtml = (html) => {
        if (tabStatus) tabStatus.innerHTML = html;
        if (modalStatus) modalStatus.innerHTML = html;
    };

    if (!username || !repo || !token) {
        if (!silent) {
            const msg = 'Please enter repository (owner/repo) and Personal Access Token.';
            setStatusHtml(`<span style="color:var(--danger);">${msg}</span>`);
            showToast(msg, 'warning');
        }
        return;
    }

    if (!silent) state.githubTokenExpired = false;
    saveLocalGitHubConfig({ username, repo, token, branch });
    if (!silent) {
        setStatusHtml('Checking GitHub backup...');
        showToast('Downloading updates from GitHub...', 'info');
    }
    if (dlBtn) {
        dlBtn.disabled = true;
        dlBtn.textContent = 'Downloading...';
    }

    try {
        const ghHeaders = {
            'Authorization': `token ${token}`,
            'Accept': 'application/vnd.github.v3+json'
        };

        isRestoringFromGitHub = true;
        let restoredTotal = 0;
        let deletedTotal = 0;
        let remoteNodeTotal = 0;
        const nextHashes = safeJsonParse(localStorage.getItem('cybernote_gh_note_hashes') || '{}', {});

        // 1. Check incremental data/manifest.json first
        const manifestFile = await fetchGitHubFileUtf8(username, repo, 'data/manifest.json', branch, ghHeaders);
        if (manifestFile.exists && manifestFile.text) {
            const res = await restoreFromGitHubManifestData({
                username,
                repo,
                branch,
                ghHeaders,
                manifestText: manifestFile.text,
                manifestSha: manifestFile.sha,
                hashesOut: nextHashes
            });
            if (res.cancelled) {
                setStatusHtml('<span style="color:var(--warning);">Decryption cancelled.</span>');
                return;
            }
            restoredTotal = res.count;
            deletedTotal = res.deletedCount;
            remoteNodeTotal = res.remoteNodeCount;
            safeLocalStorageSet('cybernote_gh_note_hashes', JSON.stringify(nextHashes));
        } else {
            // 2. Fallback to legacy single-file data/notes.json
            const legacyFile = await fetchGitHubFileUtf8(username, repo, 'data/notes.json', branch, ghHeaders);
            if (!legacyFile.exists) {
                if (!silent) throw new Error('Backup file (data/manifest.json or data/notes.json) not found in this repository/branch.');
                return;
            }
            if (!legacyFile.text) throw new Error('Backup file is empty.');

            const result = await restoreNodesFromBackupPayload(legacyFile.text, 'Enter E2EE password to decrypt your GitHub backup:');
            if (result.cancelled) {
                setStatusHtml('<span style="color:var(--warning);">Decryption cancelled.</span>');
                return;
            }
            restoredTotal = result.count;
            deletedTotal = result.deletedCount || 0;
            remoteNodeTotal = state.nodes.size;
            if (legacyFile.sha) localStorage.setItem('cybernote_gh_last_sha', legacyFile.sha);
        }

        if (restoredTotal === 0 && deletedTotal === 0) {
            if (remoteNodeTotal > 0) {
                if (!silent) {
                    setStatusHtml(`<span style="color:var(--success); font-weight:600;">✓ Already up to date with GitHub (${escapeHtml(username)}/${escapeHtml(repo)})!</span>`);
                    showToast('Already up to date with GitHub!', 'success');
                }
                setSyncStatus('live', `Synced with GitHub (${username}/${repo})`);
                return;
            }
            if (!silent) {
                setStatusHtml('<span style="color:var(--warning);">No notes found in GitHub backup.</span>');
                showToast('No notes found in GitHub backup.', 'warning');
            }
            return;
        }

        if (restoredTotal === 0 && deletedTotal > 0) {
            setStatusHtml(`<span style="color:var(--success); font-weight:600;">✓ Synced ${deletedTotal} deletion(s) from GitHub (${escapeHtml(username)}/${escapeHtml(repo)})!</span>`);
            setSyncStatus('live', `Synced GitHub deletions (${username}/${repo})`);
            if (!silent) showToast(`✓ Removed ${deletedTotal} deleted note(s) from GitHub sync!`, 'success');
        } else {
            const delSuffix = deletedTotal > 0 ? ` &amp; removed ${deletedTotal} deleted` : '';
            const toastDelSuffix = deletedTotal > 0 ? ` & removed ${deletedTotal} deleted` : '';
            setStatusHtml(`<span style="color:var(--success); font-weight:600;">✓ Downloaded &amp; restored ${restoredTotal} notes${delSuffix} from GitHub (${escapeHtml(username)}/${escapeHtml(repo)})!</span>`);
            setSyncStatus('live', `Downloaded from GitHub (${username}/${repo})`);
            if (!silent) showToast(`✓ Restored ${restoredTotal} notes${toastDelSuffix} from GitHub!`, 'success');
        }
    } catch (err) {
        if (err && err.status === 401) {
            handleGitHubAuthOrApiError(401, err.message, modalStatus, silent);
            return;
        }
        if (!silent) {
            setStatusHtml(`<span style="color:var(--danger);">Error: ${escapeHtml(err.message)}</span>`);
            showToast(`GitHub Download Error: ${err.message}`, true);
        }
    } finally {
        isRestoringFromGitHub = false;
        if (dlBtn) {
            dlBtn.disabled = false;
            dlBtn.textContent = 'Download';
        }
    }
}
window.downloadFromGitHub = downloadFromGitHub;

async function restoreNodesFromBackupPayload(rawText, promptMessage = 'Enter E2EE password to decrypt backup:') {
    let parsed = JSON.parse(rawText);

    if (parsed && parsed.e2ee) {
        const pass = state.e2eePassword || localStorage.getItem('cybernote_e2ee_pass') || prompt(promptMessage);
        if (!pass) {
            return { cancelled: true, count: 0 };
        }
        try {
            const decrypted = await decryptData(parsed, pass);
            parsed = JSON.parse(decrypted);
        } catch (decErr) {
            throw new Error('Failed to decrypt backup: incorrect password.');
        }
    }

    const importedNodes = Array.isArray(parsed)
        ? parsed
        : (parsed && Array.isArray(parsed.nodes) ? parsed.nodes : []);

    const ghDeletedMap = getGitHubDeletedMap();
    const remoteDeletedMap = {};
    if (parsed && !Array.isArray(parsed)) {
        if (parsed.deletedMap && typeof parsed.deletedMap === 'object') {
            for (const [id, ts] of Object.entries(parsed.deletedMap)) {
                if (id && typeof ts === 'number') remoteDeletedMap[id] = ts;
            }
        }
        if (Array.isArray(parsed.deletedIds)) {
            const fallbackTs = parsed.updated_at || Date.now();
            for (const id of parsed.deletedIds) {
                if (id && !remoteDeletedMap[id]) remoteDeletedMap[id] = fallbackTs;
            }
        }
    }

    // Apply deletions from other devices (if deleted more recently than local edit)
    let deletedAppliedCount = 0;
    for (const [delId, delTime] of Object.entries(remoteDeletedMap)) {
        const localNode = state.nodes.get(delId);
        if (localNode) {
            const localTime = localNode.updated_at || localNode.created_at || 0;
            if (delTime >= localTime) {
                state.nodes.delete(delId);
                markNodeDeleted(delId, delTime);
                ghDeletedMap[delId] = Math.max(ghDeletedMap[delId] || 0, delTime);
                if (state.isServerMode) {
                    fetch(`${API_BASE}/api/nodes/${encodeURIComponent(delId)}`, { method: 'DELETE' }).catch(() => {});
                }
                deletedAppliedCount++;
            } else {
                // Local was edited/restored more recently than remote deletion
                delete ghDeletedMap[delId];
            }
        } else {
            markNodeDeleted(delId, delTime);
            ghDeletedMap[delId] = Math.max(ghDeletedMap[delId] || 0, delTime);
        }
    }
    saveGitHubDeletedMap(ghDeletedMap);

    if (importedNodes.length === 0 && deletedAppliedCount === 0) {
        return { cancelled: false, count: 0 };
    }

    if (importedNodes.length > 0 && state.nodes.size === 1 && state.nodes.has('welcome-root')) {
        state.nodes.delete('welcome-root');
    }

    let restoredCount = 0;
    for (const n of importedNodes) {
        if (!n || !n.id) continue;
        const nodeTime = n.updated_at || n.created_at || 0;
        const delTime = ghDeletedMap[n.id] || 0;
        if (delTime && delTime >= nodeTime) {
            continue;
        }
        if (delTime && nodeTime > delTime) {
            unmarkNodeDeleted(n.id);
        }
        if (n.content && hasEscapedHtmlTags(n.content)) {
            n.content = repairEscapedHtml(n.content);
        }
        n._contentLoaded = true;
        const existing = state.nodes.get(n.id);
        if (!existing || nodeTime >= (existing.updated_at || existing.created_at || 0)) {
            state.nodes.set(n.id, n);
            restoredCount++;
        }
    }

    deduplicateNodes();
    saveLocalNodesBackup();
    renderTree();

    if (state.activeNodeId && !state.nodes.has(state.activeNodeId)) {
        selectNode(state.nodes.size > 0 ? state.nodes.keys().next().value : null);
    } else if (state.nodes.size > 0 && !state.activeNodeId) {
        selectNode(state.nodes.keys().next().value);
    } else if (state.activeNodeId && state.nodes.has(state.activeNodeId)) {
        selectNode(state.activeNodeId);
    }

    return { cancelled: false, count: restoredCount, deletedCount: deletedAppliedCount };
}

// --- Import / Export ---
async function importJsonBackupFile(file) {
    const statusDiv = document.getElementById('import-status');
    if (!file) return;
    if (statusDiv) statusDiv.textContent = 'Reading JSON backup...';

    try {
        const rawText = await file.text();
        const result = await restoreNodesFromBackupPayload(rawText, 'Enter E2EE password to decrypt backup:');
        if (result.cancelled) {
            if (statusDiv) statusDiv.innerHTML = '<span style="color:var(--warning);">Decryption cancelled.</span>';
            return;
        }
        if (result.count === 0) {
            if (statusDiv) statusDiv.innerHTML = '<span style="color:var(--warning);">No valid notes found in JSON file.</span>';
            return;
        }

        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--success);">✓ Imported ${result.count} notes from JSON backup!</span>`;
        showToast(`✓ Imported ${result.count} notes from JSON backup!`, 'success');
        setTimeout(() => closeImportModal(), 1000);
    } catch (err) {
        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--danger);">JSON import failed: ${escapeHtml(err.message)}</span>`;
    }
}

function convertCherryTreeNodeToHtml(nodeElem) {
    const parts = [];
    for (const child of nodeElem.children) {
        const tag = child.tagName;
        if (tag === 'rich_text') {
            let txt = escapeHtml(child.textContent || '').replace(/\r?\n/g, '<br>');
            if (!txt) continue;

            const weight = child.getAttribute('weight');
            const style = child.getAttribute('style');
            const underline = child.getAttribute('underline');
            const strikethrough = child.getAttribute('strikethrough');
            const family = child.getAttribute('family');
            const fg = child.getAttribute('foreground');
            const bg = child.getAttribute('background');
            const scale = child.getAttribute('scale');
            const link = child.getAttribute('link') || '';

            if (family === 'monospace') txt = `<code>${txt}</code>`;
            if (weight === 'heavy' || weight === 'bold') txt = `<strong>${txt}</strong>`;
            if (style === 'italic') txt = `<em>${txt}</em>`;
            if (underline === 'single') txt = `<u>${txt}</u>`;
            if (strikethrough === 'true') txt = `<s>${txt}</s>`;

            const inlineStyles = [];
            if (fg && /^#[0-9a-fA-F]{3,8}$/.test(fg)) inlineStyles.push(`color:${fg}`);
            if (bg && /^#[0-9a-fA-F]{3,8}$/.test(bg)) inlineStyles.push(`background-color:${bg}`);
            if (inlineStyles.length) {
                txt = `<span style="${inlineStyles.join(';')}">${txt}</span>`;
            }

            if (link.startsWith('webs ')) {
                const rawHref = link.slice(5).trim();
                if (/^https?:\/\//i.test(rawHref)) {
                    txt = `<a href="${escapeHtml(rawHref)}" target="_blank" rel="noopener noreferrer">${txt}</a>`;
                }
            }

            if (scale === 'h1' || scale === 'h2' || scale === 'h3') {
                txt = `<${scale}>${txt}</${scale}>`;
            }
            parts.push(txt);
        } else if (tag === 'codebox') {
            const code = child.getAttribute('txt') || child.textContent || '';
            const lang = escapeHtml((child.getAttribute('syntax') || 'code').toUpperCase());
            parts.push(`<div class="code-box" contenteditable="false"><div class="code-box-header" contenteditable="false"><span>${lang}</span><button class="btn-copy-code" onclick="copySnippet(this)">Copy</button></div><pre><code>${escapeHtml(code)}</code></pre></div><p><br></p>`);
        } else if (tag === 'table') {
            const rows = Array.from(child.children).filter(c => c.tagName === 'row');
            if (rows.length > 0) {
                const trs = rows.map((rowEl, rIdx) => {
                    const cells = Array.from(rowEl.children).filter(c => c.tagName === 'cell');
                    const cellTag = rIdx === 0 ? 'th' : 'td';
                    return `<tr>${cells.map(c => `<${cellTag}>${escapeHtml(c.textContent || '').replace(/\r?\n/g, '<br>')}</${cellTag}>`).join('')}</tr>`;
                }).join('');
                parts.push(`<table><tbody>${trs}</tbody></table><p><br></p>`);
            }
        }
    }
    return parts.join('');
}

async function importCherryTreeXmlFile(file) {
    const statusDiv = document.getElementById('import-status');
    if (!file) return;
    if (statusDiv) statusDiv.textContent = 'Parsing CherryTree XML (.ctd)...';

    try {
        const xmlText = await file.text();
        const doc = new DOMParser().parseFromString(xmlText, 'application/xml');
        if (doc.querySelector('parsererror')) {
            throw new Error('Invalid CherryTree XML (.ctd) file.');
        }

        const rootEl = doc.documentElement;
        if (!rootEl || rootEl.tagName !== 'cherrytree') {
            throw new Error('File does not appear to be a valid CherryTree XML (.ctd) document.');
        }

        const importedNodes = [];
        const now = Date.now();
        let fallbackSeq = 0;

        function walkXmlNode(nodeElem, parentId, pos) {
            fallbackSeq++;
            const uId = nodeElem.getAttribute('unique_id') || `${now}-${fallbackSeq}`;
            const targetId = `ct-${uId}`;
            const title = nodeElem.getAttribute('name') || 'Untitled';
            const tags = nodeElem.getAttribute('tags') || '';
            const syntax = nodeElem.getAttribute('prog_lang') || '';
            const tsC = parseInt(nodeElem.getAttribute('ts_creation') || '0', 10) || 0;
            const tsM = parseInt(nodeElem.getAttribute('ts_lastsave') || '0', 10) || 0;
            const childNodes = Array.from(nodeElem.children).filter(c => c.tagName === 'node');
            const isFolder = childNodes.length > 0 && !convertCherryTreeNodeToHtml(nodeElem).trim();

            const icon = isFolder
                ? 'folder'
                : (syntax && syntax.includes('sh') ? 'terminal' : (syntax && syntax !== 'custom-colors' ? 'code' : 'file-text'));

            importedNodes.push({
                id: targetId,
                parent_id: parentId,
                title,
                content: convertCherryTreeNodeToHtml(nodeElem),
                icon,
                tags,
                color: '',
                position: pos,
                is_folder: isFolder ? 1 : 0,
                is_expanded: 1,
                is_pinned: 0,
                is_readonly: 0,
                created_at: tsC ? tsC * 1000 : now,
                updated_at: tsM ? tsM * 1000 : now,
                _contentLoaded: true
            });

            childNodes.forEach((childEl, idx) => walkXmlNode(childEl, targetId, idx));
        }

        const topNodes = Array.from(rootEl.children).filter(c => c.tagName === 'node');
        topNodes.forEach((el, idx) => walkXmlNode(el, null, idx));

        if (importedNodes.length === 0) {
            if (statusDiv) statusDiv.innerHTML = '<span style="color:var(--warning);">No nodes found in CherryTree file.</span>';
            return;
        }

        if (state.nodes.size === 1 && state.nodes.has('welcome-root')) {
            state.nodes.delete('welcome-root');
        }

        for (const n of importedNodes) {
            unmarkNodeDeleted(n.id);
            state.nodes.set(n.id, n);
            if (state.isServerMode) {
                fetch(`${API_BASE}/api/nodes`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(n)
                }).catch(() => {});
            }
        }

        deduplicateNodes();
        saveLocalNodesBackup();
        renderTree();
        selectNode(importedNodes[0].id);
        scheduleManifestUploadToDrive();
        if (isUserSignedIn()) {
            saveAllNotesToDrive(true).catch(() => {});
        }

        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--success);">✓ Imported ${importedNodes.length} notes from CherryTree XML!</span>`;
        showToast(`✓ Imported ${importedNodes.length} notes from CherryTree (.ctd)!`, 'success');
        setTimeout(() => closeImportModal(), 1000);
    } catch (err) {
        if (statusDiv) statusDiv.innerHTML = `<span style="color:var(--danger);">CherryTree import failed: ${escapeHtml(err.message)}</span>`;
    }
}

function openImportModal() {
    const modal = document.getElementById('import-modal');
    if (modal) modal.style.display = 'flex';
    const serverGroup = document.getElementById('import-server-path-group');
    const doImportBtn = document.getElementById('btn-do-import');
    if (serverGroup) serverGroup.style.display = state.isServerMode ? 'block' : 'none';
    if (doImportBtn) doImportBtn.style.display = state.isServerMode ? 'inline-flex' : 'none';
    const statusDiv = document.getElementById('import-status');
    if (statusDiv) statusDiv.textContent = '';

    const fileInput = document.getElementById('import-backup-file-input');
    if (fileInput && !fileInput.dataset.bound) {
        fileInput.dataset.bound = '1';
        fileInput.onchange = (e) => {
            const file = e.target.files?.[0];
            if (file) {
                const name = file.name.toLowerCase();
                if (name.endsWith('.ctd') || name.endsWith('.xml')) {
                    importCherryTreeXmlFile(file);
                } else if (name.endsWith('.ctb')) {
                    if (statusDiv) {
                        statusDiv.innerHTML = '<span style="color:var(--warning);">Binary <code>.ctb</code> files require local server mode. In CherryTree, use File → Export → XML (<code>.ctd</code>) to import directly in the browser.</span>';
                    }
                } else {
                    importJsonBackupFile(file);
                }
            }
            e.target.value = '';
        };
    }
}

function closeImportModal() {
    document.getElementById('import-modal').style.display = 'none';
}

async function doImportCherryTree() {
    const pathInput = document.getElementById('import-file-path').value.trim();
    const statusDiv = document.getElementById('import-status');
    statusDiv.textContent = 'Importing notes... please wait.';

    if (!state.isServerMode) {
        statusDiv.innerHTML = '<span style="color:var(--warning);">Local server required to import .ctb files directly from disk.</span>';
        return;
    }

    try {
        const res = await fetch(`${API_BASE}/api/import/cherrytree`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ path: pathInput })
        });
        const data = await res.json();
        if (data.success) {
            statusDiv.innerHTML = `<span style="color:var(--success);">✓ Successfully imported ${data.count} notes!</span>`;
            setTimeout(() => {
                closeImportModal();
                loadTree();
            }, 1200);
        } else {
            statusDiv.innerHTML = `<span style="color:var(--danger);">Error: ${data.error}</span>`;
        }
    } catch (err) {
        statusDiv.innerHTML = `<span style="color:var(--danger);">Import failed: ${err.message}</span>`;
    }
}

function exportNotes() {
    const all = Array.from(state.nodes.values());
    const blob = new Blob([JSON.stringify(all, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cybernote-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

// --- Icon Picker ---
function openIconModal() {
    if (state.isReadOnly) return;
    const modal = document.getElementById('icon-modal');
    if (!modal) return;

    const activeNode = state.activeNodeId ? state.nodes.get(state.activeNodeId) : null;
    const currentIcon = activeNode ? (activeNode.icon || (activeNode.is_folder || activeNode.icon === 'folder' ? 'folder' : 'file-text')) : '';

    // Style icon options with vector SVG icons
    const iconGrid = document.getElementById('icon-grid');
    if (iconGrid) {
        if (!iconGrid.dataset.svgInitialized) {
            iconGrid.dataset.svgInitialized = 'true';
            iconGrid.querySelectorAll('.icon-opt').forEach(opt => {
                const iconKey = opt.dataset.icon;
                const label = opt.textContent.replace(/^[^\w\s]+/, '').trim();
                opt.innerHTML = `${getNodeIconSvg(iconKey, null, false, false, 18)} <span>${label}</span>`;
                opt.style.display = 'inline-flex';
                opt.style.alignItems = 'center';
                opt.style.gap = '8px';
            });
        }

        // Highlight current icon & bind click handler reliably
        iconGrid.querySelectorAll('.icon-opt').forEach(opt => {
            const iconKey = opt.dataset.icon;
            const isSelected = iconKey === currentIcon;
            opt.classList.toggle('selected-icon-opt', isSelected);
            opt.onclick = (e) => {
                e.preventDefault();
                e.stopPropagation();
                selectIcon(iconKey);
            };
        });
    }
    modal.style.display = 'flex';
}

function closeIconModal() {
    document.getElementById('icon-modal').style.display = 'none';
}

function selectIcon(iconName) {
    if (!state.activeNodeId || state.isReadOnly) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    const wasFolder = !!(node.is_folder || node.icon === 'folder');
    node.icon = iconName;
    if (wasFolder) {
        node.is_folder = 1; // Preserve folder status even when icon is changed
    }

    if (iconPickerBtn) {
        iconPickerBtn.innerHTML = getNodeIconSvg(iconName, node.color, wasFolder, false, 18);
    }
    closeIconModal();
    sendDeltaPatch(state.activeNodeId, { icon: iconName, is_folder: wasFolder ? 1 : 0 });
    renderTree();

    if (wasFolder) {
        renderFolderExplorerView(state.activeNodeId);
    }

    scheduleManifestUploadToDrive();
    showToast(`✓ Icon set to "${iconName}"`);
}

// ==========================================================================
// UNDO & REDO HISTORY ENGINE (Snapshot-based Multi-Level State Manager)
// ==========================================================================
const editorHistory = {
    stack: [],
    index: -1,
    maxSize: 60,
    isUndoingRedoing: false,
    debounceTimer: null,
    currentNoteId: null
};

function initEditorHistory(noteId, initialContent) {
    if (editorHistory.debounceTimer) {
        clearTimeout(editorHistory.debounceTimer);
        editorHistory.debounceTimer = null;
    }
    editorHistory.currentNoteId = noteId;
    editorHistory.stack = [initialContent || ''];
    editorHistory.index = 0;
    editorHistory.isUndoingRedoing = false;
    updateUndoRedoUI();
}

function pushHistorySnapshot(force = false) {
    if (editorHistory.isUndoingRedoing) return;
    if (state.isReadOnly || !state.activeNodeId) return;

    const currentHtml = noteEditor.innerHTML;

    // Avoid duplicate snapshots if content hasn't changed
    if (editorHistory.index >= 0 && editorHistory.stack[editorHistory.index] === currentHtml) {
        return;
    }

    const doPush = () => {
        if (editorHistory.isUndoingRedoing) return;
        // Truncate redo history if we are branched
        if (editorHistory.index < editorHistory.stack.length - 1) {
            editorHistory.stack = editorHistory.stack.slice(0, editorHistory.index + 1);
        }

        editorHistory.stack.push(currentHtml);
        if (editorHistory.stack.length > editorHistory.maxSize) {
            editorHistory.stack.shift();
        } else {
            editorHistory.index++;
        }
        updateUndoRedoUI();
    };

    if (force) {
        if (editorHistory.debounceTimer) {
            clearTimeout(editorHistory.debounceTimer);
            editorHistory.debounceTimer = null;
        }
        doPush();
    } else {
        if (editorHistory.debounceTimer) clearTimeout(editorHistory.debounceTimer);
        editorHistory.debounceTimer = setTimeout(() => {
            doPush();
            editorHistory.debounceTimer = null;
        }, 350);
    }
}

function performUndo() {
    if (state.isReadOnly || !state.activeNodeId) return;

    // Check if there is an unsaved debounced typing snapshot
    if (editorHistory.debounceTimer) {
        clearTimeout(editorHistory.debounceTimer);
        editorHistory.debounceTimer = null;
        const currentHtml = noteEditor.innerHTML;
        if (editorHistory.index >= 0 && editorHistory.stack[editorHistory.index] !== currentHtml) {
            if (editorHistory.index < editorHistory.stack.length - 1) {
                editorHistory.stack = editorHistory.stack.slice(0, editorHistory.index + 1);
            }
            editorHistory.stack.push(currentHtml);
            editorHistory.index++;
        }
    }

    if (editorHistory.index > 0) {
        editorHistory.isUndoingRedoing = true;
        editorHistory.index--;
        const previousHtml = editorHistory.stack[editorHistory.index];
        hideFloatingToolbars();
        state.activeImageElement = null;
        state.activeTableElement = null;
        state.activeTableCell = null;
        noteEditor.innerHTML = previousHtml;

        const node = state.nodes.get(state.activeNodeId);
        if (node) {
            node.content = previousHtml;
            node.updated_at = Date.now();
        }
        scheduleSave('content', previousHtml);
        scheduleDriveAutoBackup();
        updateWordStats();
        updateDocumentStats();
        updateUndoRedoUI();

        editorHistory.isUndoingRedoing = false;
        noteEditor.focus();
        showToast('↺ Undo');
        return;
    }

    // Fallback to browser execCommand if available
    try {
        noteEditor.focus();
        const success = document.execCommand('undo');
        if (success) {
            handleEditorInput();
            updateWordStats();
            updateDocumentStats();
            showToast('↺ Undo');
        }
    } catch (e) {
        console.warn('execCommand undo fallback error:', e);
    }
}

function performRedo() {
    if (state.isReadOnly || !state.activeNodeId) return;

    if (editorHistory.index < editorHistory.stack.length - 1) {
        editorHistory.isUndoingRedoing = true;
        editorHistory.index++;
        const nextHtml = editorHistory.stack[editorHistory.index];
        hideFloatingToolbars();
        state.activeImageElement = null;
        state.activeTableElement = null;
        state.activeTableCell = null;
        noteEditor.innerHTML = nextHtml;

        const node = state.nodes.get(state.activeNodeId);
        if (node) {
            node.content = nextHtml;
            node.updated_at = Date.now();
        }
        scheduleSave('content', nextHtml);
        scheduleDriveAutoBackup();
        updateWordStats();
        updateDocumentStats();
        updateUndoRedoUI();

        editorHistory.isUndoingRedoing = false;
        noteEditor.focus();
        showToast('↻ Redo');
        return;
    }

    // Fallback to browser execCommand if available
    try {
        noteEditor.focus();
        const success = document.execCommand('redo');
        if (success) {
            handleEditorInput();
            updateWordStats();
            updateDocumentStats();
            showToast('↻ Redo');
        }
    } catch (e) {
        console.warn('execCommand redo fallback error:', e);
    }
}

function updateUndoRedoUI() {
    const canUndo = editorHistory.index > 0;
    const canRedo = editorHistory.index < editorHistory.stack.length - 1;

    document.querySelectorAll('.btn-undo-target').forEach(btn => {
        btn.style.opacity = canUndo ? '1' : '0.4';
        btn.title = canUndo ? 'Undo (Ctrl+Z)' : 'Undo (Ctrl+Z) - No earlier changes';
    });

    document.querySelectorAll('.btn-redo-target').forEach(btn => {
        btn.style.opacity = canRedo ? '1' : '0.4';
        btn.title = canRedo ? 'Redo (Ctrl+Y)' : 'Redo (Ctrl+Y) - No forward changes';
    });
}

// --- Word Stats & Editor Input ---
function handleEditorInput(e) {
    if (state.isReadOnly) return;
    if (!e || !e.isComposing) {
        cleanupColorTypingSpans();
    }
    if (state.activeNodeId && state.nodes.has(state.activeNodeId)) {
        const node = state.nodes.get(state.activeNodeId);
        node._userActuallyTyped = true;
        node._userEditedThisSession = true;
        node._contentLoaded = true;
    }
    updateWordStats();
    updateDocumentStats();
    scheduleSave('content', noteEditor.innerHTML);
    pushHistorySnapshot(false);
    scheduleGitHubAutoSync();
}

function updateWordStats() {
    if (state.activeNodeId) {
        const activeNode = state.nodes.get(state.activeNodeId);
        if (activeNode && (activeNode.is_folder || activeNode.icon === 'folder')) {
            const children = Array.from(state.nodes.values()).filter(n => n.parent_id === state.activeNodeId);
            const subf = children.filter(c => c.is_folder || c.icon === 'folder').length;
            const subn = children.length - subf;
            footerStats.textContent = `${children.length} items (${subf} folders, ${subn} notes)`;
            return;
        }
    }

    const text = noteEditor.innerText || '';
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text.length > 0 ? text.split(/\r\n|\r|\n/).length : 0;
    const ribbonBadge = document.getElementById('ribbon-word-count');
    const quickBadge = document.getElementById('ribbon-quick-word-count');
    if (ribbonBadge) {
        ribbonBadge.textContent = `${lines} lines • ${words} words`;
    }
    if (quickBadge) {
        quickBadge.textContent = `${lines} lines • ${words} words`;
    }
    if (chars > 3000) {
        const estCompressedKb = Math.max(1, Math.round((chars * 0.04) / 1024));
        footerStats.textContent = `${lines} lines, ${words} words, ${chars} chars (~${(chars / 1024).toFixed(1)} KB) • Compressed: ~${estCompressedKb} KB (< 0.05 B/char)`;
    } else {
        footerStats.textContent = `${lines} lines, ${words} words, ${chars} characters`;
    }
}

// --- Markdown to HTML Converter for Legacy / Imported Notes ---
function convertMarkdownToHtml(md) {
    if (!md) return '';
    const isHtml = /<\s*\/?(?:div|span|p|b|i|u|s|h[1-6]|table|thead|tbody|tr|td|th|ul|ol|li|code|pre|blockquote|hr|br|img|mark|kbd|input|button|a|svg)\b/i.test(md);
    let html = isHtml ? md : escapeHtml(md);

    const codeBlocks = [];
    html = html.replace(/```([a-zA-Z0-9_\-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        const language = lang || 'code';
        const blockHtml = `<div class="code-box" contenteditable="false"><div class="code-box-header"><span>${escapeHtml(language.toUpperCase())}</span><button class="btn-copy-code" onclick="copySnippet(this)"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle;margin-right:4px;"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>Copy Code</button></div><pre contenteditable="true"><code>${code.trim()}</code></pre></div><p><br></p>`;
        const idx = codeBlocks.length;
        codeBlocks.push(blockHtml);
        return `@@CYBERNOTE_CODEBLOCK_${idx}@@`;
    });

    const todoOnchange = `if(this.checked){this.setAttribute('checked','checked');}else{this.removeAttribute('checked');}this.nextElementSibling.classList.toggle('todo-done',this.checked);if(typeof handleEditorInput==='function')handleEditorInput();`;
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
    html = html.replace(/\*([^*]+)\*/g, '<i>$1</i>');
    html = html.replace(/~~([^~]+)~~/g, '<s>$1</s>');
    html = html.replace(/^- \[x\] (.*$)/gim, `<div class="todo-item" contenteditable="false"><input type="checkbox" checked="checked" onchange="${todoOnchange}"><span contenteditable="true" class="todo-text todo-done">$1</span></div>`);
    html = html.replace(/^- \[ \] (.*$)/gim, `<div class="todo-item" contenteditable="false"><input type="checkbox" onchange="${todoOnchange}"><span contenteditable="true" class="todo-text">$1</span></div>`);
    html = html.replace(/^- (.*$)/gim, '<li>$1</li>');
    html = html.replace(/\n\n/g, '<p></p>');
    html = html.replace(/\n/g, '<br>');
    html = html.replace(/@@CYBERNOTE_CODEBLOCK_(\d+)@@/g, (_, idx) => codeBlocks[Number(idx)] || '');
    return html;
}

function escapeHtml(text) {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// --- Interactive Tag Chips Management ---
function renderTagChips(tagsString = '') {
    const list = document.getElementById('tags-chips-list');
    if (!list) return;
    list.innerHTML = '';

    const hiddenInput = document.getElementById('note-tags');
    if (hiddenInput) hiddenInput.value = tagsString;

    if (!tagsString) return;

    const tags = tagsString
        .split(/[,;]/)
        .map(t => t.trim())
        .filter(t => t.length > 0);

    const uniqueTags = [...new Set(tags)];

    uniqueTags.forEach(tag => {
        const chip = document.createElement('div');
        chip.className = 'tag-chip';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'tag-chip-name';
        nameSpan.textContent = `#${tag}`;
        nameSpan.title = `Click to search notes with #${tag}`;
        nameSpan.onclick = () => {
            const searchInput = document.getElementById('global-search');
            if (searchInput) {
                if (window.innerWidth <= 768) {
                    const hdrCenter = document.getElementById('header-center-search');
                    if (hdrCenter) hdrCenter.classList.add('mobile-search-open');
                }
                searchInput.value = tag;
                performGlobalSearch(tag);
            }
        };

        const removeBtn = document.createElement('span');
        removeBtn.className = 'tag-chip-remove';
        removeBtn.innerHTML = '&times;';
        removeBtn.title = 'Remove tag';
        removeBtn.onclick = (e) => {
            e.stopPropagation();
            if (state.isReadOnly) return;
            removeTagFromCurrentNode(tag);
        };

        chip.appendChild(nameSpan);
        chip.appendChild(removeBtn);
        list.appendChild(chip);
    });
}

function addTagToCurrentNode(rawTag) {
    if (!state.activeNodeId || state.isReadOnly) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    const clean = rawTag.replace(/^[#\s]+/, '').replace(/[,;]/g, '').trim();
    if (!clean) return;

    const currentTags = (node.tags || '')
        .split(/[,;]/)
        .map(t => t.trim())
        .filter(t => t.length > 0);

    if (!currentTags.includes(clean)) {
        currentTags.push(clean);
        const newTagStr = currentTags.join(', ');
        if (noteTagsInput) noteTagsInput.value = newTagStr;
        scheduleSave('tags', newTagStr);
        node.tags = newTagStr;
        saveLocalNodesBackup();
        renderTagChips(newTagStr);
        if (isUserSignedIn()) scheduleDriveAutoBackup();
    }
}

function removeTagFromCurrentNode(tagToRemove) {
    if (!state.activeNodeId || state.isReadOnly) return;
    const node = state.nodes.get(state.activeNodeId);
    if (!node) return;

    const currentTags = (node.tags || '')
        .split(/[,;]/)
        .map(t => t.trim())
        .filter(t => t.length > 0 && t !== tagToRemove);

    const newTagStr = currentTags.join(', ');
    if (noteTagsInput) noteTagsInput.value = newTagStr;
    scheduleSave('tags', newTagStr);
    node.tags = newTagStr;
    saveLocalNodesBackup();
    renderTagChips(newTagStr);
    if (isUserSignedIn()) scheduleDriveAutoBackup();
}

function setupTagInteractions() {
    const input = document.getElementById('note-tags-input');
    if (!input || input.dataset.tagBound === '1') return;
    input.dataset.tagBound = '1';

    input.addEventListener('keydown', (e) => {
        if (state.isReadOnly) return;
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const val = input.value.trim();
            if (val) {
                addTagToCurrentNode(val);
                input.value = '';
            }
        } else if (e.key === 'Backspace' && input.value === '') {
            if (!state.activeNodeId) return;
            const node = state.nodes.get(state.activeNodeId);
            if (!node || !node.tags) return;
            const tags = node.tags.split(/[,;]/).map(t => t.trim()).filter(Boolean);
            if (tags.length > 0) {
                removeTagFromCurrentNode(tags[tags.length - 1]);
            }
        }
    });

    input.addEventListener('blur', () => {
        if (state.isReadOnly) return;
        const val = input.value.trim();
        if (val) {
            addTagToCurrentNode(val);
            input.value = '';
        }
    });
}

// --- Mandatory Google Authentication Gateway Modal ---
function checkMandatoryLogin() {
    const isExplicitlyLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';
    const welcomeModal = document.getElementById('welcome-modal');
    if (!welcomeModal) return;

    if (!state.googleUser || isExplicitlyLoggedOut) {
        welcomeModal.style.display = 'flex';
        welcomeModal.classList.add('mandatory-auth-active');
    } else {
        welcomeModal.style.display = 'none';
        welcomeModal.classList.remove('mandatory-auth-active');
    }
}

function checkFirstVisitWelcome() {
    checkMandatoryLogin();
}

function closeWelcomeModal() {
    const isExplicitlyLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';
    if (!state.googleUser || isExplicitlyLoggedOut) {
        // Enforce mandatory authentication: cannot dismiss without logging in
        return;
    }
    const welcomeModal = document.getElementById('welcome-modal');
    if (welcomeModal) {
        welcomeModal.style.display = 'none';
        welcomeModal.classList.remove('mandatory-auth-active');
    }
    localStorage.setItem('cybernote_welcome_dismissed', '1');
    checkShowStarBanner();
}

// --- Onboarding & Star GitHub Notification Banner ---
function checkShowStarBanner() {
    if (localStorage.getItem('cybernote_star_dismissed') === 'true') return;
    setTimeout(() => {
        const banner = document.getElementById('github-star-banner');
        if (banner) {
            banner.style.display = 'block';
        }
    }, 1600);
}

function dismissStarBanner(clickedStar = false) {
    const banner = document.getElementById('github-star-banner');
    if (banner) {
        banner.style.opacity = '0';
        banner.style.transition = 'opacity 0.25s ease';
        setTimeout(() => banner.style.display = 'none', 250);
    }
    localStorage.setItem('cybernote_star_dismissed', 'true');
    if (clickedStar) {
        showToast('Thank you for starring CyberNote! ⭐');
    }
}
window.dismissStarBanner = dismissStarBanner;
window.checkShowStarBanner = checkShowStarBanner;

// --- Centralized Settings Hub & Bug Report ---
function openSettingsModal(targetTab = 'tab-gdrive') {
    hideFloatingToolbars();
    closeTreeContextMenu();
    const modal = document.getElementById('settings-modal');
    if (!modal) return;
    modal.style.display = 'flex';
    switchSettingsTab(targetTab);
    updateSettingsUI();
}

function closeSettingsModal() {
    const modal = document.getElementById('settings-modal');
    if (modal) modal.style.display = 'none';
}

const SETTINGS_TAB_TITLES = {
    'tab-gdrive': 'Google Drive',
    'tab-offline': 'Offline & Storage',
    'tab-migration': 'Import & Export',
    'tab-github': 'GitHub Sync',
    'tab-security': 'Security & E2EE',
    'tab-bug': 'Bug Report',
    'tab-mirrors': 'Mirror Sites'
};

function switchSettingsTab(tabId) {
    document.querySelectorAll('.settings-tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.tab === tabId);
    });
    document.querySelectorAll('.settings-tab-pane').forEach(p => {
        p.classList.toggle('active', p.id === tabId);
    });
    const titleEl = document.getElementById('settings-current-tab-title');
    if (titleEl && SETTINGS_TAB_TITLES[tabId]) {
        titleEl.textContent = SETTINGS_TAB_TITLES[tabId];
    }
    if (tabId === 'tab-mirrors') {
        highlightCurrentMirror();
    }
}

function copyMirrorUrl(url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
            showToast('✓ Mirror link copied to clipboard!', 'success');
        }).catch(() => {
            showToast('Link: ' + url, 'info');
        });
    } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast('✓ Mirror link copied to clipboard!', 'success');
    }
}

function highlightCurrentMirror() {
    const curHost = (window.location.hostname || '').toLowerCase();
    document.querySelectorAll('.mirror-card').forEach(card => {
        const domain = (card.dataset.domain || '').toLowerCase();
        const indicator = card.querySelector('.mirror-current-indicator');
        if (domain && curHost.includes(domain)) {
            card.classList.add('active-mirror');
            if (indicator) indicator.style.display = 'inline-flex';
        } else {
            card.classList.remove('active-mirror');
            if (indicator) indicator.style.display = 'none';
        }
    });
}

function updateSettingsUI() {
    // 1. Google Drive info
    const nameEl = document.getElementById('settings-drive-status-name');
    const detailEl = document.getElementById('settings-drive-status-detail');
    const pillEl = document.getElementById('settings-drive-status-pill');
    const avatarImg = document.getElementById('settings-user-avatar');
    const placeholder = document.getElementById('settings-user-avatar-placeholder');
    const loggedOutSection = document.getElementById('settings-gdrive-logged-out');
    const loggedInSection = document.getElementById('settings-gdrive-logged-in');

    const storageTitle = document.getElementById('settings-storage-title');
    const storageUsedTag = document.getElementById('settings-storage-used');
    const storageFill = document.getElementById('settings-storage-fill');
    const storageText = document.getElementById('settings-storage-text');
    const storageSubtext = document.getElementById('settings-storage-subtext');

    // 2. Storage footprint calculation
    const allNodes = Array.from(state.nodes.values());
    const minifiedJson = JSON.stringify(allNodes);
    const sizeBytes = new Blob([minifiedJson]).size;
    const sizeKb = (sizeBytes / 1024).toFixed(1);

    const isExplicitlyLoggedOut = localStorage.getItem('cybernote_logged_out') === '1';
    const hasValidToken = Boolean(state.googleUser && !isExplicitlyLoggedOut && isGoogleSessionValid());

    if (hasValidToken) {
        if (nameEl) nameEl.textContent = state.googleUser.name || 'Google User';
        if (pillEl) {
            pillEl.textContent = '● Connected';
            pillEl.className = 'status-pill status-pill-online';
        }
        if (detailEl) detailEl.textContent = state.googleUser.email || 'Auto-Sync Active';
        if (avatarImg && state.googleUser.picture) {
            avatarImg.src = state.googleUser.picture;
            avatarImg.style.display = 'block';
            if (placeholder) placeholder.style.display = 'none';
        }
        if (loggedOutSection) loggedOutSection.style.display = 'none';
        if (loggedInSection) loggedInSection.style.display = 'flex';

        if (storageTitle) storageTitle.textContent = 'Google Drive Storage Footprint (15 GB Quota)';
        if (storageUsedTag) storageUsedTag.textContent = `${sizeKb} KB (< 0.001% used)`;
        if (storageFill) storageFill.style.width = '2%';
        if (storageText) storageText.textContent = `Backup size: ~${sizeKb} KB (Minified JSON)`;
        if (storageSubtext) {
            storageSubtext.textContent = '✓ ~14.9999 GB Free Space Remaining';
            storageSubtext.style.color = 'var(--success)';
        }
    } else {
        const isExpiredSession = Boolean(state.googleUser && !isExplicitlyLoggedOut);
        if (nameEl) nameEl.textContent = isExpiredSession ? (state.googleUser.name || 'Session Expired') : 'Guest User';
        if (pillEl) {
            pillEl.textContent = isExpiredSession ? 'Session Expired (Signed Out)' : 'Offline Mode';
            pillEl.className = 'status-pill status-pill-offline';
        }
        if (detailEl) detailEl.textContent = isExpiredSession ? 'Token expired — Sign in again to resume Google Drive sync' : 'Google Drive Cloud Sync Paused';
        if (avatarImg) avatarImg.style.display = 'none';
        if (placeholder) placeholder.style.display = 'flex';
        if (loggedOutSection) loggedOutSection.style.display = 'flex';
        if (loggedInSection) loggedInSection.style.display = 'none';

        if (storageTitle) storageTitle.textContent = 'Local Notebook Footprint';
        if (storageUsedTag) storageUsedTag.textContent = `${sizeKb} KB (Local Database)`;
        if (storageFill) storageFill.style.width = '2%';
        if (storageText) storageText.textContent = `Local storage size: ~${sizeKb} KB (Minified JSON & SQLite)`;
        if (storageSubtext) {
            storageSubtext.textContent = 'Sign in with Google to enable automatic cloud backup to your 15 GB quota';
            storageSubtext.style.color = 'var(--text-muted)';
        }
    }

    // 3. Connection indicator
    const isOnline = navigator.onLine;
    const connInd = document.getElementById('settings-conn-indicator');
    const connTitle = document.getElementById('settings-conn-title');
    const connDesc = document.getElementById('settings-conn-desc');

    if (connInd) connInd.className = isOnline ? 'sync-dot live' : 'sync-dot offline';
    if (connTitle) connTitle.textContent = isOnline ? 'Connection Status: Online' : 'Connection Status: Offline';
    if (connDesc) connDesc.textContent = isOnline
        ? 'All edits are saved locally and synced continuously with the cloud.'
        : 'Running in offline mode. Notes are saved locally in browser storage & SQLite.';

    // 4. Bug report URL strictly locked to official repository
    localStorage.removeItem('cybernote_bug_url');
    const bugInput = document.getElementById('bug-report-url-input');
    if (bugInput) bugInput.value = OFFICIAL_BUG_URL;

    // 5. E2EE toggle
    const e2eeToggle = document.getElementById('settings-e2ee-toggle');
    const e2eePassGroup = document.getElementById('settings-e2ee-pass-group');
    const e2eePass = document.getElementById('settings-e2ee-password');
    if (e2eeToggle) {
        e2eeToggle.checked = state.e2eeEnabled;
        if (e2eePassGroup) e2eePassGroup.style.display = state.e2eeEnabled ? 'block' : 'none';
        if (e2eePass && state.e2eePassword) e2eePass.value = state.e2eePassword;
    }

    // 6. GitHub Sync settings fields
    syncGitHubSettingsInputs();
}

const OFFICIAL_BUG_URL = 'https://github.com/Prekarshamaxx123/CyberNote/issues';

function openBugReportPage() {
    window.open(OFFICIAL_BUG_URL, '_blank');
}

function saveGitHubSettingsFromTab() {
    const token = document.getElementById('gh-token-settings')?.value.trim();
    const repo = document.getElementById('gh-repo-settings')?.value.trim();
    const branch = document.getElementById('gh-branch-settings')?.value.trim() || 'main';

    if (token) state.githubToken = token;
    if (repo) state.githubRepo = repo;
    if (branch) state.githubBranch = branch;

    localStorage.setItem('cybernote_gh_token', token);
    localStorage.setItem('cybernote_gh_repo', repo);
    localStorage.setItem('cybernote_gh_branch', branch);
    state.githubTokenExpired = false;

    connectAndSyncGitHub();
}

function downloadFromGitHubFromTab() {
    const token = document.getElementById('gh-token-settings')?.value.trim();
    const repo = document.getElementById('gh-repo-settings')?.value.trim();
    const branch = document.getElementById('gh-branch-settings')?.value.trim() || 'main';

    if (token) state.githubToken = token;
    if (repo) state.githubRepo = repo;
    if (branch) state.githubBranch = branch;

    if (token) localStorage.setItem('cybernote_gh_token', token);
    if (repo) localStorage.setItem('cybernote_gh_repo', repo);
    if (branch) localStorage.setItem('cybernote_gh_branch', branch);

    downloadFromGitHub();
}
window.downloadFromGitHubFromTab = downloadFromGitHubFromTab;

// ==========================================================================
// SMART TAB ENGINE (Column Tab Stops, Table Navigation & Multi-line Indent)
// ==========================================================================
function getCursorLineColumnOffset(range) {
    try {
        let block = range.startContainer;
        while (block && block !== noteEditor) {
            if (block.nodeType === 1) {
                const disp = window.getComputedStyle(block).display;
                if (disp === 'block' || disp === 'flex' || disp === 'table-row' || disp === 'table-cell' || disp === 'list-item') {
                    break;
                }
            }
            block = block.parentElement;
        }
        if (!block) block = noteEditor;

        const preRange = document.createRange();
        preRange.selectNodeContents(block);
        preRange.setEnd(range.startContainer, range.startOffset);

        const text = preRange.toString();
        const lastNl = Math.max(text.lastIndexOf('\n'), text.lastIndexOf('\r'));
        const lineText = lastNl >= 0 ? text.slice(lastNl + 1) : text;

        let col = 0;
        for (let i = 0; i < lineText.length; i++) {
            if (lineText[i] === '\t') {
                col += (8 - (col % 8));
            } else {
                col += 1;
            }
        }
        return col;
    } catch (err) {
        console.warn('Tab column calculation fallback:', err);
        return 0;
    }
}

function focusCell(cell) {
    if (!cell) return;
    const editableTarget = cell.querySelector('.cyber-term-pill') || cell;
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(editableTarget);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    editableTarget.focus();
}

function handleCellTabNavigation(currentCell, isShift) {
    const container = currentCell.closest('.cyber-aligned-columns, table');
    if (!container) return;

    const cells = Array.from(container.querySelectorAll('.aligned-cell, td, th')).filter(el => {
        return !el.classList.contains('aligned-col-sep');
    });
    const currentIndex = cells.indexOf(currentCell);

    if (currentIndex === -1) return;

    if (isShift) {
        if (currentIndex > 0) {
            focusCell(cells[currentIndex - 1]);
        }
    } else {
        if (currentIndex < cells.length - 1) {
            focusCell(cells[currentIndex + 1]);
        } else {
            // Append a new row at the bottom
            if (container.classList.contains('cyber-aligned-columns')) {
                const newRow = document.createElement('div');
                newRow.className = 'aligned-row';
                newRow.innerHTML = `
                    <div class="aligned-cell aligned-col-term" contenteditable="true"><span class="cyber-term-pill">cmd</span></div>
                    <div class="aligned-cell aligned-col-sep" contenteditable="false">—</div>
                    <div class="aligned-cell aligned-col-desc" contenteditable="true">description</div>
                `;
                container.appendChild(newRow);
                handleEditorInput();
                const termCell = newRow.querySelector('.aligned-col-term');
                if (termCell) focusCell(termCell);
            } else if (container.tagName === 'TABLE') {
                const row = currentCell.closest('tr');
                if (row && row.parentElement) {
                    const colCount = row.children.length;
                    const newTr = document.createElement('tr');
                    for (let c = 0; c < colCount; c++) {
                        const newTd = document.createElement('td');
                        newTd.innerHTML = '&nbsp;';
                        newTr.appendChild(newTd);
                    }
                    row.parentElement.appendChild(newTr);
                    handleEditorInput();
                    focusCell(newTr.children[0]);
                }
            }
        }
    }
}

function handleMultiLineTabIndent(range, isShift) {
    const selectedText = range.toString();
    const lines = selectedText.split('\n');
    let modifiedLines;

    if (isShift) {
        modifiedLines = lines.map(line => {
            if (line.startsWith('\t')) return line.slice(1);
            if (line.startsWith('    ')) return line.slice(4);
            return line.replace(/^ {1,3}/, '');
        });
    } else {
        modifiedLines = lines.map(line => '    ' + line);
    }

    const newText = modifiedLines.join('\n');
    document.execCommand('insertText', false, newText);
    handleEditorInput();
}

function handleEditorTabKey(e) {
    if (state.isReadOnly) return;

    // Handle Enter inside .aligned-cell to insert new aligned row
    if (e.key === 'Enter' && !e.shiftKey) {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
            const range = sel.getRangeAt(0);
            const currentCell = range.startContainer.parentElement?.closest('.aligned-cell');
            if (currentCell) {
                e.preventDefault();
                const currentRow = currentCell.closest('.aligned-row');
                const container = currentCell.closest('.cyber-aligned-columns');
                if (currentRow && container) {
                    const newRow = document.createElement('div');
                    newRow.className = 'aligned-row';
                    newRow.innerHTML = `
                        <div class="aligned-cell aligned-col-term" contenteditable="true"><span class="cyber-term-pill">cmd</span></div>
                        <div class="aligned-cell aligned-col-sep" contenteditable="false">—</div>
                        <div class="aligned-cell aligned-col-desc" contenteditable="true">description</div>
                    `;
                    currentRow.after(newRow);
                    handleEditorInput();
                    const firstCell = newRow.querySelector('.aligned-col-term');
                    if (firstCell) focusCell(firstCell);
                    return;
                }
            }
        }
    }

    if (e.key !== 'Tab') return;

    e.preventDefault();

    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);

    // 1. Table or Aligned Column cell navigation
    const currentCell = range.startContainer.parentElement?.closest('.aligned-cell, td, th');
    if (currentCell) {
        handleCellTabNavigation(currentCell, e.shiftKey);
        return;
    }

    // 2. Multi-line selection: indent or outdent
    if (!range.collapsed && range.toString().includes('\n')) {
        handleMultiLineTabIndent(range, e.shiftKey);
        return;
    }

    // 3. Shift+Tab on single line
    if (e.shiftKey) {
        document.execCommand('outdent');
        handleEditorInput();
        return;
    }

    // 4. Normal Tab key: Smart Column Tab Stop snapping (8-character tab stops)
    const col = getCursorLineColumnOffset(range);
    const tabStop = 8;
    const spacesNeeded = tabStop - (col % tabStop);
    const spaceStr = '&nbsp;'.repeat(spacesNeeded);

    document.execCommand('insertHTML', false, spaceStr);
    handleEditorInput();
}

// ==========================================================================
// AUTO STYLE ENGINE (Smart Column Alignment, Command Badges & Grid Tables)
// ==========================================================================
function extractLinesFromRangeOrElement(range) {
    if (!range) return [];
    try {
        const fragment = range.cloneContents();
        const tempDiv = document.createElement('div');
        tempDiv.appendChild(fragment);

        tempDiv.querySelectorAll('br').forEach(br => br.replaceWith(document.createTextNode('\n')));
        tempDiv.querySelectorAll('div, p, li, tr').forEach(block => {
            block.prepend(document.createTextNode('\n'));
        });

        const rawText = tempDiv.textContent || tempDiv.innerText || '';
        const lines = rawText.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
        if (lines.length > 0) return lines;
    } catch (e) {
        console.warn('extractLinesFromRangeOrElement error, using fallback:', e);
    }
    return range.toString().split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
}

function parseTextForAutoStyle(text) {
    if (!text) return [];
    const lines = text.split(/\r?\n/).map(l => l.trim()).filter(l => l.length > 0);
    const rows = [];

    for (const line of lines) {
        // 1. Check for ' - ' or ' — ' or ' – '
        const dashMatch = line.match(/^([^\s—–\-].*?)\s+([—–\-])\s+(.*)$/);
        if (dashMatch) {
            rows.push({ term: dashMatch[1].trim(), sep: '—', desc: dashMatch[3].trim() });
            continue;
        }

        // 2. Check for ' -> ' or ' => '
        const arrowMatch = line.match(/^([^\s\-=>].*?)\s+(->|=>)\s+(.*)$/);
        if (arrowMatch) {
            rows.push({ term: arrowMatch[1].trim(), sep: '→', desc: arrowMatch[3].trim() });
            continue;
        }

        // 3. Check for ' : ' or ':'
        const colonMatch = line.match(/^([^:]+?)\s*:\s*(.*)$/);
        if (colonMatch) {
            rows.push({ term: colonMatch[1].trim(), sep: ':', desc: colonMatch[2].trim() });
            continue;
        }

        // 4. Check for ' = '
        const eqMatch = line.match(/^([^=]+?)\s*=\s*(.*)$/);
        if (eqMatch) {
            rows.push({ term: eqMatch[1].trim(), sep: '=', desc: eqMatch[2].trim() });
            continue;
        }

        // 5. Check for tab '\t'
        if (line.includes('\t')) {
            const parts = line.split('\t').map(p => p.trim()).filter(p => p.length > 0);
            if (parts.length >= 2) {
                rows.push({ term: parts[0], sep: '—', desc: parts.slice(1).join(' ') });
                continue;
            }
        }

        // 6. Check for multiple consecutive spaces (2 or more spaces)
        const multiSpaceMatch = line.match(/^(\S.*?)\s{2,}(.*)$/);
        if (multiSpaceMatch) {
            rows.push({ term: multiSpaceMatch[1].trim(), sep: '—', desc: multiSpaceMatch[2].trim() });
            continue;
        }

        // 7. Single space separator or single word
        const firstSpaceIdx = line.indexOf(' ');
        if (firstSpaceIdx > 0) {
            rows.push({ term: line.slice(0, firstSpaceIdx).trim(), sep: '—', desc: line.slice(firstSpaceIdx + 1).trim() });
        } else {
            rows.push({ term: line, sep: '—', desc: '' });
        }
    }

    return rows;
}

function generateSmartColumnsHtml(rows) {
    let rowsHtml = '';
    for (const r of rows) {
        const safeTerm = escapeHtml(r.term);
        const safeSep = escapeHtml(r.sep || '—');
        const safeDesc = escapeHtml(r.desc || '');
        rowsHtml += `
            <div class="aligned-row">
                <div class="aligned-cell aligned-col-term" contenteditable="true"><span class="cyber-term-pill">${safeTerm}</span></div>
                <div class="aligned-cell aligned-col-sep" contenteditable="false">${safeSep}</div>
                <div class="aligned-cell aligned-col-desc" contenteditable="true">${safeDesc}</div>
            </div>`;
    }
    return `<div class="cyber-aligned-columns" contenteditable="true">${rowsHtml}</div><p><br></p>`;
}

function generateBadgesHtml(rows) {
    let rowsHtml = '';
    for (const r of rows) {
        const safeTerm = escapeHtml(r.term);
        const safeSep = r.sep === '→' ? '→' : '→';
        const safeDesc = escapeHtml(r.desc || '');
        rowsHtml += `
            <div class="ref-badge-row">
                <code class="ref-badge-code" contenteditable="true">${safeTerm}</code>
                <span class="ref-badge-arrow" contenteditable="false">${safeSep}</span>
                <span class="ref-badge-desc" contenteditable="true">${safeDesc}</span>
            </div>`;
    }
    return `<div class="cyber-ref-badges" contenteditable="true">${rowsHtml}</div><p><br></p>`;
}

function generateTableHtml(rows) {
    let rowsHtml = '';
    for (const r of rows) {
        const safeTerm = escapeHtml(r.term);
        const safeDesc = escapeHtml(r.desc || '');
        rowsHtml += `
            <tr>
                <td style="font-weight: 600;"><code>${safeTerm}</code></td>
                <td>${safeDesc}</td>
            </tr>`;
    }
    return `
        <table>
            <thead>
                <tr>
                    <th style="width: 35%;">Command / Term</th>
                    <th>Description / Details</th>
                </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
        </table><p><br></p>`;
}

function generateCodeBoxHtml(rows) {
    const maxTermLen = Math.max(...rows.map(r => r.term.length), 4);
    let codeText = '';
    for (const r of rows) {
        const paddedTerm = r.term.padEnd(maxTermLen + 2, ' ');
        const sep = r.sep || '—';
        codeText += `${paddedTerm}${sep}  ${r.desc}\n`;
    }
    const safeCode = escapeHtml(codeText.trimEnd());
    return `
        <div class="code-box" contenteditable="false">
            <div class="code-box-header" contenteditable="false">
                <span>TERMINAL REFERENCE</span>
                <button class="btn-copy-code" onclick="copySnippet(this)">Copy</button>
            </div>
            <pre contenteditable="true">${safeCode}</pre>
        </div><p><br></p>`;
}

function applyAutoStyle(mode = 'smart') {
    if (state.isReadOnly) {
        showToast('🔒 Editor is in Read-Only mode');
        return;
    }

    const sel = window.getSelection();
    let targetRange = null;

    if (savedEditorRange) {
        targetRange = savedEditorRange;
    } else if (sel && sel.rangeCount > 0 && noteEditor.contains(sel.anchorNode)) {
        targetRange = sel.getRangeAt(0);
    }

    let lines = [];
    if (targetRange && !targetRange.collapsed) {
        lines = extractLinesFromRangeOrElement(targetRange);
    } else if (targetRange) {
        let block = targetRange.startContainer;
        while (block && block !== noteEditor) {
            if (block.nodeType === 1 && (block.tagName === 'P' || block.tagName === 'DIV' || block.tagName === 'PRE' || block.tagName === 'LI')) {
                break;
            }
            block = block.parentElement;
        }
        if (block && block !== noteEditor) {
            targetRange = document.createRange();
            targetRange.selectNode(block);
            lines = extractLinesFromRangeOrElement(targetRange);
        }
    }

    if (!lines || lines.length === 0) {
        showToast('ℹ️ Please select lines to Auto Style');
        return;
    }

    // Save snapshot to history for instant Undo (Ctrl+Z)
    pushHistorySnapshot(true);

    const parsedRows = [];
    for (const line of lines) {
        const rows = parseTextForAutoStyle(line);
        if (rows.length) parsedRows.push(...rows);
    }

    if (parsedRows.length === 0) {
        showToast('⚠️ No content could be aligned');
        return;
    }

    let generatedHtml = '';
    if (mode === 'smart') {
        generatedHtml = generateSmartColumnsHtml(parsedRows);
    } else if (mode === 'badges') {
        generatedHtml = generateBadgesHtml(parsedRows);
    } else if (mode === 'table') {
        generatedHtml = generateTableHtml(parsedRows);
    } else if (mode === 'codebox') {
        generatedHtml = generateCodeBoxHtml(parsedRows);
    }

    // Restore target range before execCommand
    if (targetRange) {
        sel.removeAllRanges();
        sel.addRange(targetRange);
    }

    document.execCommand('insertHTML', false, generatedHtml);
    handleEditorInput();
    pushHistorySnapshot(true);
    savedEditorRange = null;

    showToast(`✨ Auto Style (${mode}) applied!`);
}

// ==========================================================================
// EDITOR CONTEXT MENU (Right-Click Auto Style & Clipboard)
// ==========================================================================
let savedEditorRange = null;

function setupEditorContextMenu() {
    const editorMenu = document.getElementById('editor-context-menu');
    if (!editorMenu) return;

    noteEditor.addEventListener('contextmenu', (e) => {
        if (state.isReadOnly) return;
        if (e.target.closest('img')) return;

        e.preventDefault();
        e.stopPropagation();
        closeTreeContextMenu();

        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0 && noteEditor.contains(sel.anchorNode)) {
            savedEditorRange = sel.getRangeAt(0).cloneRange();
        } else {
            savedEditorRange = null;
        }

        editorMenu.style.display = 'flex';
        const menuWidth = editorMenu.offsetWidth || 230;
        const menuHeight = editorMenu.offsetHeight || 280;

        let x = e.clientX;
        let y = e.clientY;

        if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth - 12;
        if (y + menuHeight > window.innerHeight) y = window.innerHeight - menuHeight - 12;

        editorMenu.style.left = `${Math.max(10, x)}px`;
        editorMenu.style.top = `${Math.max(10, y)}px`;
    });

    const bindCtx = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeEditorContextMenu();
            fn();
        };
    };

    bindCtx('ctx-editor-autostyle-smart', () => applyAutoStyle('smart'));
    bindCtx('ctx-editor-autostyle-badges', () => applyAutoStyle('badges'));
    bindCtx('ctx-editor-autostyle-table', () => applyAutoStyle('table'));
    bindCtx('ctx-editor-autostyle-codebox', () => applyAutoStyle('codebox'));

    bindCtx('ctx-editor-cut', () => {
        if (savedEditorRange) {
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(savedEditorRange);
        }
        document.execCommand('cut');
        handleEditorInput();
    });

    bindCtx('ctx-editor-copy', () => {
        if (savedEditorRange) {
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(savedEditorRange);
        }
        document.execCommand('copy');
        showToast('📋 Copied to clipboard');
    });

    bindCtx('ctx-editor-paste', async () => {
        if (savedEditorRange) {
            const sel = window.getSelection();
            sel.removeAllRanges();
            sel.addRange(savedEditorRange);
        }
        try {
            if (navigator.clipboard && navigator.clipboard.readText) {
                const text = await navigator.clipboard.readText();
                if (text) {
                    document.execCommand('insertText', false, text);
                    handleEditorInput();
                    showToast('📝 Pasted from clipboard');
                    return;
                }
            }
        } catch (err) {
            // fallback
        }
        document.execCommand('paste');
        handleEditorInput();
    });

    bindCtx('ctx-editor-select-all', () => {
        const sel = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(noteEditor);
        sel.removeAllRanges();
        sel.addRange(range);
    });
}

function closeEditorContextMenu() {
    const editorMenu = document.getElementById('editor-context-menu');
    if (editorMenu) editorMenu.style.display = 'none';
}

// --- Setup All Event Listeners ---
function setupEventListeners() {
    // Theme toggle
    document.getElementById('btn-theme').onclick = toggleTheme;

    // All Notes Navigation (Google Keep style overview)
    const navAllNotes = document.getElementById('nav-all-notes');
    if (navAllNotes) navAllNotes.onclick = showAllNotesView;

    // Local Browser Trash Navigation & Actions
    const navTrash = document.getElementById('nav-trash');
    if (navTrash) navTrash.onclick = showTrashView;
    const trashSearch = document.getElementById('trash-search-input');
    if (trashSearch) trashSearch.oninput = renderTrashView;
    const btnTrashRestoreAll = document.getElementById('btn-trash-restore-all');
    if (btnTrashRestoreAll) btnTrashRestoreAll.onclick = restoreAllFromTrash;
    const btnTrashClearAll = document.getElementById('btn-trash-clear-all');
    if (btnTrashClearAll) btnTrashClearAll.onclick = clearAllTrash;

    // Google Sign-In & Settings Hub
    const btnHeaderLogin = document.getElementById('btn-header-login');
    if (btnHeaderLogin) btnHeaderLogin.onclick = requestGoogleLogin;
    const btnNoNoteSignin = document.getElementById('btn-no-note-signin');
    if (btnNoNoteSignin) btnNoNoteSignin.onclick = requestGoogleLogin;
    const btnHeaderSignout = document.getElementById('btn-header-signout');
    if (btnHeaderSignout) btnHeaderSignout.onclick = signoutGoogle;
    if (userProfileBadge) userProfileBadge.onclick = () => openSettingsModal('tab-gdrive');
    const btnToggleUsername = document.getElementById('btn-toggle-username');
    if (btnToggleUsername) btnToggleUsername.onclick = toggleUsernameVisibility;
    const btnOpenSettings = document.getElementById('btn-open-settings');
    if (btnOpenSettings) btnOpenSettings.onclick = () => openSettingsModal('tab-gdrive');
    const syncStatusBadge = document.getElementById('sync-status');
    if (syncStatusBadge) {
        syncStatusBadge.onclick = async () => {
            if (!isUserSignedIn()) {
                requestGoogleLogin();
            } else {
                const valid = await ensureGoogleTokenValid({ interactive: true });
                if (valid) {
                    triggerTwoWaySync(false);
                } else {
                    openSettingsModal('tab-gdrive');
                }
            }
        };
    }
    // Settings Modal Tab Buttons
    document.querySelectorAll('.settings-tab-btn').forEach(btn => {
        btn.onclick = () => switchSettingsTab(btn.dataset.tab);
    });

    // Settings Modal Action Buttons
    const btnSettingsGLogin = document.getElementById('btn-settings-google-login');
    if (btnSettingsGLogin) btnSettingsGLogin.onclick = requestGoogleLogin;
    const btnSettingsBackup = document.getElementById('btn-settings-backup-now');
    if (btnSettingsBackup) btnSettingsBackup.onclick = () => saveAllNotesToDrive(false, { forceAll: true });
    const btnSettingsRestore = document.getElementById('btn-settings-restore-now');
    if (btnSettingsRestore) btnSettingsRestore.onclick = () => downloadAllNotesFromDrive(false);
    const btnSettingsSignout = document.getElementById('btn-settings-signout');
    if (btnSettingsSignout) btnSettingsSignout.onclick = signoutGoogle;

    // Sidebar & Settings Two-Way Sync Buttons
    const btnSidebarSync = document.getElementById('btn-sidebar-sync');
    if (btnSidebarSync) btnSidebarSync.onclick = () => triggerTwoWaySync(false);
    const btnSettingsSync = document.getElementById('btn-settings-sync-now');
    if (btnSettingsSync) btnSettingsSync.onclick = () => triggerTwoWaySync(false);

    // Note-Level Fast Direct Sync Buttons (Note-meta bar and Mobile bottom bar)
    const syncTriggers = document.querySelectorAll('.btn-sync-active-note-trigger, #btn-sync-active-note-meta, #m-btn-sync-note');
    syncTriggers.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            isSyncButtonPressed = true;
        });
        btn.addEventListener('touchstart', () => {
            isSyncButtonPressed = true;
        }, { passive: true });
        btn.addEventListener('mouseleave', () => {
            if (!isDirectSyncRunning) isSyncButtonPressed = false;
        });
        btn.addEventListener('touchcancel', () => {
            if (!isDirectSyncRunning) isSyncButtonPressed = false;
        }, { passive: true });
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            syncActiveNoteDirectly();
        });
    });
    // Note: #btn-quick-zen already has onclick="toggleZenMode()" in index.html; do not double-bind!

    // Sync Conflict / Merge Modal Actions
    const btnSyncMerge = document.getElementById('btn-sync-merge');
    if (btnSyncMerge) {
        btnSyncMerge.onclick = async () => {
            closeSyncConflictModal();
            showSyncOverlay('Merging with Google Drive...', 'Combining your local notes with Google Drive notes...');
            await downloadAllNotesFromDrive(false, { manageOverlay: false });
            await saveAllNotesToDrive(false, { forceAll: false, manageOverlay: false });
            hideSyncOverlay();
            if (isUserSignedIn()) {
                showToast('✓ Successfully merged local notes with Google Drive!', 'success');
            }
        };
    }
    const btnSyncPullOnly = document.getElementById('btn-sync-pull-only');
    if (btnSyncPullOnly) {
        btnSyncPullOnly.onclick = async () => {
            closeSyncConflictModal();
            showSyncOverlay('Downloading from Drive...', 'Loading notes from Google Drive...');
            clearAllLocalNotesData();
            await downloadAllNotesFromDrive(false, { manageOverlay: false });
            hideSyncOverlay();
            if (isUserSignedIn()) {
                showToast('✓ Loaded notes from Google Drive.', 'info');
            }
        };
    }
    const btnSyncPushOnly = document.getElementById('btn-sync-push-only');
    if (btnSyncPushOnly) {
        btnSyncPushOnly.onclick = async () => {
            closeSyncConflictModal();
            showSyncOverlay('Uploading to Drive...', 'Overwriting Drive with local notes...');
            await saveAllNotesToDrive(false, { forceAll: true, manageOverlay: false });
            hideSyncOverlay();
            if (isUserSignedIn()) {
                showToast('✓ Uploaded local notes to Google Drive.', 'success');
            }
        };
    }

    const btnDriveBackup = document.getElementById('btn-drive-backup-now');
    if (btnDriveBackup) btnDriveBackup.onclick = () => saveAllNotesToDrive(false);
    const btnDriveRestore = document.getElementById('btn-drive-restore-now');
    if (btnDriveRestore) btnDriveRestore.onclick = () => downloadAllNotesFromDrive(false);
    const btnDriveSignout = document.getElementById('btn-drive-signout');
    if (btnDriveSignout) btnDriveSignout.onclick = signoutGoogle;

    // Settings Tab Search Filter (Matches photo)
    const settingsSearch = document.getElementById('settings-tab-search');
    if (settingsSearch) {
        settingsSearch.oninput = (e) => {
            const q = e.target.value.toLowerCase().trim();
            document.querySelectorAll('.settings-tab-btn').forEach(btn => {
                const text = btn.textContent.toLowerCase();
                btn.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
            });
        };
    }

    // Bug Report Button (Locked to Official Repository)
    const btnBugReport = document.getElementById('btn-open-bug-report');
    if (btnBugReport) btnBugReport.onclick = openBugReportPage;

    // Mandatory Authentication Gateway Modal Buttons & Backdrop Shield
    const btnWelcomeSignin = document.getElementById('btn-welcome-google-signin');
    if (btnWelcomeSignin) {
        btnWelcomeSignin.onclick = () => {
            requestGoogleLogin();
        };
    }

    // Shield mandatory authentication modal against backdrop clicks and Escape key dismiss
    window.addEventListener('click', (e) => {
        const welcomeModal = document.getElementById('welcome-modal');
        if (welcomeModal && e.target === welcomeModal && welcomeModal.classList.contains('mandatory-auth-active')) {
            e.stopPropagation();
            e.preventDefault();
        }
    }, true);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const welcomeModal = document.getElementById('welcome-modal');
            if (welcomeModal && welcomeModal.classList.contains('mandatory-auth-active') && welcomeModal.style.display !== 'none') {
                e.stopPropagation();
                e.preventDefault();
            }
        }
    }, true);

    // E2EE Toggles & Passwords
    const e2eeToggle = document.getElementById('e2ee-toggle');
    const e2eePassGroup = document.getElementById('e2ee-password-group');
    const settingsE2eeToggle = document.getElementById('settings-e2ee-toggle');
    const settingsE2eePassGroup = document.getElementById('settings-e2ee-pass-group');

    const handleE2eeToggle = (checked) => {
        state.e2eeEnabled = checked;
        localStorage.setItem('cybernote_e2ee_enabled', checked);
        if (e2eeToggle) e2eeToggle.checked = checked;
        if (settingsE2eeToggle) settingsE2eeToggle.checked = checked;
        if (e2eePassGroup) e2eePassGroup.style.display = checked ? 'flex' : 'none';
        if (settingsE2eePassGroup) settingsE2eePassGroup.style.display = checked ? 'block' : 'none';
    };

    if (e2eeToggle) e2eeToggle.onchange = (e) => handleE2eeToggle(e.target.checked);
    if (settingsE2eeToggle) settingsE2eeToggle.onchange = (e) => handleE2eeToggle(e.target.checked);

    const handleE2eePassword = (pass) => {
        state.e2eePassword = pass;
        const e2eePassInput = document.getElementById('e2ee-password');
        const settingsE2eePass = document.getElementById('settings-e2ee-password');
        if (e2eePassInput && e2eePassInput.value !== pass) e2eePassInput.value = pass;
        if (settingsE2eePass && settingsE2eePass.value !== pass) settingsE2eePass.value = pass;
    };

    const e2eePassInput = document.getElementById('e2ee-password');
    if (e2eePassInput) e2eePassInput.oninput = (e) => handleE2eePassword(e.target.value);
    const settingsE2eePass = document.getElementById('settings-e2ee-password');
    if (settingsE2eePass) settingsE2eePass.oninput = (e) => handleE2eePassword(e.target.value);

    setupTagInteractions();

    // Title editing
    const handleTitleCommit = (val) => {
        if (state.isReadOnly) return;
        if (state.activeNodeId && state.nodes.has(state.activeNodeId)) {
            const node = state.nodes.get(state.activeNodeId);
            node._userActuallyTyped = true;
            node._userEditedThisSession = true;
            node._contentLoaded = true;
        }
        scheduleSave('title', val);
        if (state.activeNodeId && state.nodes.has(state.activeNodeId)) {
            state.nodes.get(state.activeNodeId).title = val;
            const itemLabel = document.querySelector(`.tree-node[data-id="${state.activeNodeId}"] .tree-label`);
            if (itemLabel) itemLabel.textContent = val || 'Untitled Note';
        }
    };
    noteTitleInput.addEventListener('input', (e) => handleTitleCommit(e.target.value));
    noteTitleInput.addEventListener('compositionend', (e) => handleTitleCommit(e.target.value));
    noteTitleInput.addEventListener('blur', handleEditorFieldBlur);

    // Tags editing
    const handleTagsCommit = (val) => {
        if (state.isReadOnly) return;
        if (state.activeNodeId && state.nodes.has(state.activeNodeId)) {
            const node = state.nodes.get(state.activeNodeId);
            node._userActuallyTyped = true;
            node._userEditedThisSession = true;
            node._contentLoaded = true;
        }
        scheduleSave('tags', val);
    };
    noteTagsInput.addEventListener('input', (e) => handleTagsCommit(e.target.value));
    noteTagsInput.addEventListener('compositionend', (e) => handleTagsCommit(e.target.value));
    noteTagsInput.addEventListener('blur', handleEditorFieldBlur);

    let lastReadOnlyNoticeTime = 0;
    function notifyReadOnlyNotice() {
        const now = Date.now();
        if (now - lastReadOnlyNoticeTime > 2500) {
            lastReadOnlyNoticeTime = now;
            showToast('🔒 Note is locked. Click "Unlock Note" above to edit.', 'warning');
        }
    }

    // Strict Read-Only Input Protection (Capture Phase - blocks any attempt to edit nested elements)
    noteEditor.addEventListener('beforeinput', (e) => {
        if (state.isReadOnly) {
            e.preventDefault();
            e.stopPropagation();
            notifyReadOnlyNotice();
        }
    }, true);

    noteEditor.addEventListener('keydown', (e) => {
        if (state.isReadOnly) {
            // Allow copy (Ctrl+C, Cmd+C) and select all (Ctrl+A, Cmd+A)
            if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C' || e.key === 'a' || e.key === 'A')) {
                return;
            }
            // Allow cursor navigation and reading keys
            if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) {
                return;
            }
            e.preventDefault();
            e.stopPropagation();
            notifyReadOnlyNotice();
        }
    }, true);

    noteEditor.addEventListener('paste', (e) => {
        if (state.isReadOnly) {
            e.preventDefault();
            e.stopPropagation();
            notifyReadOnlyNotice();
        }
    }, true);

    noteEditor.addEventListener('cut', (e) => {
        if (state.isReadOnly) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);

    noteEditor.addEventListener('drop', (e) => {
        if (state.isReadOnly) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);

    noteEditor.addEventListener('click', (e) => {
        if (state.isReadOnly) {
            if (e.target.tagName === 'INPUT' || e.target.type === 'checkbox') {
                e.preventDefault();
                e.stopPropagation();
            }
        }
    }, true);

    // Editor content editing
    noteEditor.addEventListener('input', handleEditorInput);
    noteEditor.addEventListener('keyup', handleEditorInput);
    noteEditor.addEventListener('compositionend', handleEditorInput);
    noteEditor.addEventListener('blur', handleEditorFieldBlur);
    noteEditor.addEventListener('paste', handleClipboardPaste);

    // Tab & Enter key handling in editor (Smart Column Tab Stop, Table Navigation & Multi-line Indent)
    noteEditor.addEventListener('keydown', handleEditorTabKey);

    // Undo / Redo (Targets all undo/redo buttons in header and ribbon)
    document.querySelectorAll('.btn-undo-target, #btn-undo, #btn-header-undo, #btn-ribbon-undo').forEach(btn => {
        btn.addEventListener('mousedown', (e) => e.preventDefault());
        btn.onclick = (e) => {
            e.preventDefault();
            performUndo();
        };
    });

    document.querySelectorAll('.btn-redo-target, #btn-redo, #btn-header-redo, #btn-ribbon-redo').forEach(btn => {
        btn.addEventListener('mousedown', (e) => e.preventDefault());
        btn.onclick = (e) => {
            e.preventDefault();
            performRedo();
        };
    });

    const btnDriveDownload = document.getElementById('btn-drive-download');
    if (btnDriveDownload) btnDriveDownload.onclick = triggerDriveDownload;

    // Font Family & Size
    document.getElementById('select-font-family').onchange = (e) => handleFontFamilyChange(e.target.value);
    document.getElementById('select-font-size').onchange = (e) => handleFontSizeChange(e.target.value);
    document.getElementById('select-heading').onchange = (e) => {
        handleHeadingChange(e.target.value);
        e.target.value = 'p';
    };

    // Text Styles
    document.getElementById('btn-bold').onclick = () => execFormat('bold');
    document.getElementById('btn-italic').onclick = () => execFormat('italic');
    document.getElementById('btn-underline').onclick = () => execFormat('underline');
    document.getElementById('btn-strike').onclick = () => execFormat('strikeThrough');
    document.getElementById('btn-subscript').onclick = () => execFormat('subscript');
    document.getElementById('btn-superscript').onclick = () => execFormat('superscript');

    // Colors & Swatch Indicators
    const textColorPicker = document.getElementById('text-color-picker');
    if (textColorPicker) {
        const applyPickerTextColor = (e) => {
            const ind = document.getElementById('text-color-indicator');
            if (ind) ind.style.backgroundColor = e.target.value;
            execFormat('foreColor', e.target.value);
        };
        textColorPicker.oninput = applyPickerTextColor;
        textColorPicker.onchange = applyPickerTextColor;
    }
    const bgColorPicker = document.getElementById('bg-color-picker');
    if (bgColorPicker) {
        const applyPickerBgColor = (e) => {
            const ind = document.getElementById('bg-color-indicator');
            if (ind) ind.style.backgroundColor = e.target.value;
            execFormat('hiliteColor', e.target.value);
        };
        bgColorPicker.oninput = applyPickerBgColor;
        bgColorPicker.onchange = applyPickerBgColor;
    }

    // Alignments
    document.getElementById('btn-align-left').onclick = () => execFormat('justifyLeft');
    document.getElementById('btn-align-center').onclick = () => execFormat('justifyCenter');
    document.getElementById('btn-align-right').onclick = () => execFormat('justifyRight');
    document.getElementById('btn-align-justify').onclick = () => execFormat('justifyFull');
    document.getElementById('btn-clear-format').onclick = () => execFormat('removeFormat');

    // Insertions (Row 1 & 2)
    const btnOpenPaint = document.getElementById('btn-open-paint');
    if (btnOpenPaint) btnOpenPaint.onclick = () => openPaintModal('signature');
    document.getElementById('btn-insert-image').onclick = triggerImageUpload;
    document.getElementById('image-file-input').onchange = handleImageFileSelected;
    document.getElementById('btn-open-table-modal').onclick = openTableModal;
    document.getElementById('btn-insert-table-confirm').onclick = confirmInsertTable;
    document.getElementById('btn-insert-codebox').onclick = openCodeBoxModal;
    document.getElementById('btn-insert-codebox-confirm').onclick = confirmInsertCodeBox;
    document.getElementById('btn-insert-todo').onclick = insertTodoItem;
    document.getElementById('select-callout').onchange = (e) => {
        handleCalloutInsert(e.target.value);
        e.target.value = '';
    };
    document.getElementById('btn-bullet-list').onclick = () => execFormat('insertUnorderedList');
    document.getElementById('btn-numbered-list').onclick = () => execFormat('insertOrderedList');
    document.getElementById('btn-quote').onclick = () => execFormat('formatBlock', '<blockquote>');
    document.getElementById('btn-hr').onclick = insertDivider;
    document.getElementById('btn-insert-timestamp').onclick = insertTimestamp;
    document.getElementById('btn-insert-link').onclick = insertHyperlink;
    document.getElementById('btn-insert-nodelink').onclick = openNodeLinkModal;
    document.getElementById('nodelink-search').oninput = (e) => renderNodeLinkList(e.target.value);

    // New Studio & Utility Items (Toggle, Math, Kbd, Inline Code, Indent/Outdent, Case, Print)
    const btnToggle = document.getElementById('btn-insert-toggle');
    if (btnToggle) btnToggle.onclick = insertToggleBlock;

    const btnMath = document.getElementById('btn-insert-math');
    if (btnMath) btnMath.onclick = insertMathBox;

    const btnKbd = document.getElementById('btn-insert-kbd');
    if (btnKbd) btnKbd.onclick = insertKbdBadge;

    const btnInlineCode = document.getElementById('btn-inline-code');
    if (btnInlineCode) {
        btnInlineCode.onclick = () => {
            restoreSelection();
            const sel = window.getSelection();
            let text = 'code';
            if (sel && sel.rangeCount > 0 && !sel.isCollapsed && noteEditor.contains(sel.getRangeAt(0).commonAncestorContainer)) {
                text = sel.getRangeAt(0).toString() || text;
            }
            insertHtmlAtCursor(`<code>${escapeHtml(text)}</code>&nbsp;`);
        };
    }

    const btnIndent = document.getElementById('btn-indent');
    if (btnIndent) btnIndent.onclick = () => execFormat('indent');

    const btnOutdent = document.getElementById('btn-outdent');
    if (btnOutdent) btnOutdent.onclick = () => execFormat('outdent');

    const btnCaseUpper = document.getElementById('btn-case-upper');
    if (btnCaseUpper) btnCaseUpper.onclick = () => handleTextCaseChange('upper');

    const btnCaseLower = document.getElementById('btn-case-lower');
    if (btnCaseLower) btnCaseLower.onclick = () => handleTextCaseChange('lower');

    const btnCaseTitle = document.getElementById('btn-case-title');
    if (btnCaseTitle) btnCaseTitle.onclick = () => handleTextCaseChange('title');

    const btnCaseSentence = document.getElementById('btn-case-sentence');
    if (btnCaseSentence) btnCaseSentence.onclick = () => handleTextCaseChange('sentence');

    const btnPrint = document.getElementById('btn-print-note');
    if (btnPrint) btnPrint.onclick = handlePrintNote;

    // Creative Ribbon Popovers (Emoji, Neon, Animations, Arrows, Shapes)
    const btnEmoji = document.getElementById('btn-emoji-picker');
    if (btnEmoji) btnEmoji.onclick = (e) => toggleRibbonPopover('emoji-dropdown-menu', btnEmoji, e);

    const btnNeon = document.getElementById('btn-neon-effects');
    if (btnNeon) btnNeon.onclick = (e) => toggleRibbonPopover('neon-dropdown-menu', btnNeon, e);

    const btnAnim = document.getElementById('btn-anim-effects');
    if (btnAnim) btnAnim.onclick = (e) => toggleRibbonPopover('anim-dropdown-menu', btnAnim, e);

    const btnArrows = document.getElementById('btn-arrows-menu');
    if (btnArrows) btnArrows.onclick = (e) => toggleRibbonPopover('arrows-dropdown-menu', btnArrows, e);

    const btnShapes = document.getElementById('btn-shapes-menu');
    if (btnShapes) btnShapes.onclick = (e) => toggleRibbonPopover('shapes-dropdown-menu', btnShapes, e);

    const btnDrawShape = document.getElementById('btn-draw-shape');
    if (btnDrawShape) btnDrawShape.onclick = (e) => toggleRibbonPopover('shape-palette-popover', btnDrawShape, e);

    const btnZenMode = document.getElementById('btn-zen-mode');
    if (btnZenMode) btnZenMode.onclick = toggleZenMode;

    const selectLineSpacing = document.getElementById('select-line-spacing');
    if (selectLineSpacing) {
        selectLineSpacing.onchange = (e) => {
            noteEditor.style.lineHeight = e.target.value;
            handleEditorInput();
        };
    }

    const btnExportMenu = document.getElementById('btn-export-menu');
    if (btnExportMenu) btnExportMenu.onclick = (e) => toggleRibbonPopover('export-dropdown-menu', btnExportMenu, e);

    // Initialize Microsoft Word-style Ribbon Tabs
    setupRibbonTabs();

    // Prevent toolbar click from stealing focus from noteEditor
    document.querySelector('.editor-ribbon')?.addEventListener('mousedown', (e) => {
        saveSelection();
        if (e.target.closest('button, .popover-item, .emoji-chip, .color-indicator-bar, .ribbon-quick-swatch')) {
            e.preventDefault();
        }
    });

    // Global outside click & escape closer for ribbon popovers and context menus
    document.addEventListener('pointerdown', (e) => {
        if (!e.target.closest('.ribbon-dropdown-wrap, .ribbon-popover-menu')) {
            closeAllRibbonPopovers();
        }
        if (!e.target.closest('#tree-context-menu')) {
            closeTreeContextMenu();
        }
        if (!e.target.closest('#editor-context-menu')) {
            closeEditorContextMenu();
        }
    });

    document.addEventListener('click', (e) => {
        if (!e.target.closest('.ribbon-dropdown-wrap, .ribbon-popover-menu')) {
            closeAllRibbonPopovers();
        }
        if (!e.target.closest('#tree-context-menu')) {
            closeTreeContextMenu();
        }
        if (!e.target.closest('#editor-context-menu')) {
            closeEditorContextMenu();
        }
    });

    window.addEventListener('resize', () => {
        closeAllRibbonPopovers();
        closeEditorContextMenu();
    });
    window.addEventListener('scroll', (e) => {
        if (e.target && e.target.closest && e.target.closest('.ribbon-popover-menu, #editor-context-menu')) return;
        closeAllRibbonPopovers();
        closeEditorContextMenu();
    }, true);

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllRibbonPopovers();
            closeTreeContextMenu();
            closeEditorContextMenu();
        }
    });

    // Floating Image Toolbar Actions
    const btnImgMoveUp = document.getElementById('btn-img-move-up');
    if (btnImgMoveUp) btnImgMoveUp.onclick = moveActiveImageUp;
    const btnImgMoveDown = document.getElementById('btn-img-move-down');
    if (btnImgMoveDown) btnImgMoveDown.onclick = moveActiveImageDown;
    document.getElementById('btn-img-size-25').onclick = () => setImageSize('25%');
    document.getElementById('btn-img-size-50').onclick = () => setImageSize('50%');
    document.getElementById('btn-img-size-100').onclick = () => setImageSize('100%');
    const btnImgAlignFree = document.getElementById('btn-img-align-free');
    if (btnImgAlignFree) btnImgAlignFree.onclick = () => setImageAlign('free');
    document.getElementById('btn-img-align-left').onclick = () => setImageAlign('left');
    document.getElementById('btn-img-align-center').onclick = () => setImageAlign('center');
    document.getElementById('btn-img-align-right').onclick = () => setImageAlign('right');
    const btnImgFloatL = document.getElementById('btn-img-float-left');
    if (btnImgFloatL) btnImgFloatL.onclick = () => setImageAlign('float-left');
    const btnImgFloatR = document.getElementById('btn-img-float-right');
    if (btnImgFloatR) btnImgFloatR.onclick = () => setImageAlign('float-right');
    const btnImgCopy = document.getElementById('btn-img-copy');
    if (btnImgCopy) btnImgCopy.onclick = copyActiveImage;
    document.getElementById('btn-img-delete').onclick = deleteActiveImage;

    // Image / Signature / Drawing Overlay Quick Actions
    const overlayAlignFree = document.getElementById('btn-overlay-align-free');
    if (overlayAlignFree) {
        overlayAlignFree.onclick = (e) => { e.preventDefault(); e.stopPropagation(); setImageAlign('free'); };
    }
    const overlayAlignLeft = document.getElementById('btn-overlay-align-left');
    if (overlayAlignLeft) {
        overlayAlignLeft.onclick = (e) => { e.preventDefault(); e.stopPropagation(); setImageAlign('left'); };
    }
    const overlayAlignCenter = document.getElementById('btn-overlay-align-center');
    if (overlayAlignCenter) {
        overlayAlignCenter.onclick = (e) => { e.preventDefault(); e.stopPropagation(); setImageAlign('center'); };
    }
    const overlayAlignRight = document.getElementById('btn-overlay-align-right');
    if (overlayAlignRight) {
        overlayAlignRight.onclick = (e) => { e.preventDefault(); e.stopPropagation(); setImageAlign('right'); };
    }

    // Floating Table Toolbar Actions
    document.getElementById('btn-tbl-add-row-above').onclick = () => addTableRow(true);
    document.getElementById('btn-tbl-add-row-below').onclick = () => addTableRow(false);
    document.getElementById('btn-tbl-add-col-left').onclick = () => addTableColumn(true);
    document.getElementById('btn-tbl-add-col-right').onclick = () => addTableColumn(false);
    document.getElementById('btn-tbl-del-row').onclick = deleteTableRow;
    document.getElementById('btn-tbl-del-col').onclick = deleteTableColumn;
    document.getElementById('btn-tbl-del-table').onclick = deleteEntireTable;

    const btnTblWidthFull = document.getElementById('btn-tbl-width-full');
    if (btnTblWidthFull) btnTblWidthFull.onclick = setTableWidthFull;
    const btnTblWidthAuto = document.getElementById('btn-tbl-width-auto');
    if (btnTblWidthAuto) btnTblWidthAuto.onclick = setTableWidthAuto;
    const btnTblDistributeCols = document.getElementById('btn-tbl-distribute-cols');
    if (btnTblDistributeCols) btnTblDistributeCols.onclick = distributeTableColsEvenly;
    const btnTblColWider = document.getElementById('btn-tbl-col-wider');
    if (btnTblColWider) btnTblColWider.onclick = () => adjustActiveColWidth(30);
    const btnTblColNarrower = document.getElementById('btn-tbl-col-narrower');
    if (btnTblColNarrower) btnTblColNarrower.onclick = () => adjustActiveColWidth(-30);

    // Node Actions
    const btnSidebarNewNote = document.getElementById('btn-sidebar-new-note');
    if (btnSidebarNewNote) btnSidebarNewNote.onclick = () => createNewRootNode('note');
    const btnSidebarNewFolder = document.getElementById('btn-sidebar-new-folder');
    if (btnSidebarNewFolder) btnSidebarNewFolder.onclick = () => createNewRootNode('folder');

    const btnToggleRo = document.getElementById('btn-toggle-readonly');
    if (btnToggleRo) btnToggleRo.onclick = () => toggleReadOnlyMode();
    const btnTogglePwd = document.getElementById('btn-toggle-password-lock');
    if (btnTogglePwd) {
        btnTogglePwd.onclick = () => handleTogglePasswordLockClick();
        btnTogglePwd.oncontextmenu = (e) => {
            e.preventDefault();
            if (state.activeNodeId) openPasswordLockModal(state.activeNodeId);
        };
    }
    const btnRibbonLock = document.getElementById('btn-ribbon-lock');
    if (btnRibbonLock) btnRibbonLock.onclick = () => toggleReadOnlyMode();

    // Password unlock view & Password Modal Listeners
    const btnSubmitUnlock = document.getElementById('btn-submit-unlock-password');
    if (btnSubmitUnlock) btnSubmitUnlock.onclick = submitUnlockPassword;
    const unlockPwdInput = document.getElementById('note-unlock-password-input');
    if (unlockPwdInput) {
        unlockPwdInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                submitUnlockPassword();
            }
        });
    }

    const btnCancelPwdModal = document.getElementById('btn-cancel-password-modal');
    if (btnCancelPwdModal) btnCancelPwdModal.onclick = closePasswordLockModal;

    const btnSavePwdModal = document.getElementById('btn-save-password-modal');
    if (btnSavePwdModal) btnSavePwdModal.onclick = savePasswordModal;

    const btnRemovePwdModal = document.getElementById('btn-remove-password-modal');
    if (btnRemovePwdModal) btnRemovePwdModal.onclick = removePasswordModal;

    const btnLockNowModal = document.getElementById('btn-lock-now-password-modal');
    if (btnLockNowModal) btnLockNowModal.onclick = lockNowModal;

    const pwdModal = document.getElementById('password-lock-modal');
    if (pwdModal) {
        pwdModal.addEventListener('click', (e) => {
            if (e.target === pwdModal) closePasswordLockModal();
        });
    }

    const modalConfirmPwd = document.getElementById('modal-confirm-password');
    if (modalConfirmPwd) {
        modalConfirmPwd.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                savePasswordModal();
            }
        });
    }

    // Tree Right-Click Context Menu Actions
    const ctxNewRoot = document.getElementById('ctx-new-root');
    if (ctxNewRoot) ctxNewRoot.onclick = () => {
        closeTreeContextMenu();
        createNewRootNode('note');
    };
    const ctxNewFolder = document.getElementById('ctx-new-folder');
    if (ctxNewFolder) ctxNewFolder.onclick = () => {
        closeTreeContextMenu();
        createNewRootNode('folder');
    };
    const ctxSubnode = document.getElementById('ctx-subnode');
    if (ctxSubnode) ctxSubnode.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid) createSubNode(tid, 'note');
        else createNewRootNode('note');
    };
    const ctxSubfolder = document.getElementById('ctx-subfolder');
    if (ctxSubfolder) ctxSubfolder.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid) createSubNode(tid, 'folder');
        else createNewRootNode('folder');
    };
    const ctxPin = document.getElementById('ctx-pin');
    if (ctxPin) ctxPin.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        if (tid) togglePinNode(tid);
        closeTreeContextMenu();
    };
    const ctxRename = document.getElementById('ctx-rename');
    if (ctxRename) ctxRename.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid && tid !== state.activeNodeId) selectNode(tid);
        renameActiveNode();
    };
    const ctxColor = document.getElementById('ctx-color');
    if (ctxColor) ctxColor.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid && tid !== state.activeNodeId) selectNode(tid);
        openNodeColorModal();
    };
    const ctxIcon = document.getElementById('ctx-icon');
    if (ctxIcon) ctxIcon.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid && tid !== state.activeNodeId) selectNode(tid);
        openIconModal();
    };
    const ctxDuplicate = document.getElementById('ctx-duplicate');
    if (ctxDuplicate) ctxDuplicate.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid && tid !== state.activeNodeId) selectNode(tid);
        duplicateCurrentNode();
    };
    const ctxReadonly = document.getElementById('ctx-readonly');
    if (ctxReadonly) ctxReadonly.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid) {
            toggleReadOnlyMode(tid);
        }
    };
    const ctxPasswordLock = document.getElementById('ctx-password-lock');
    if (ctxPasswordLock) ctxPasswordLock.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid) {
            openPasswordLockModal(tid);
        }
    };
    const ctxExpandAll = document.getElementById('ctx-expand-all');
    if (ctxExpandAll) ctxExpandAll.onclick = () => {
        closeTreeContextMenu();
        expandAll();
    };
    const ctxCollapseAll = document.getElementById('ctx-collapse-all');
    if (ctxCollapseAll) ctxCollapseAll.onclick = () => {
        closeTreeContextMenu();
        collapseAll();
    };
    const ctxDelete = document.getElementById('ctx-delete');
    if (ctxDelete) ctxDelete.onclick = () => {
        const tid = activeContextMenuNodeId || state.activeNodeId;
        closeTreeContextMenu();
        if (tid) deleteNode(tid);
    };

    // Node Color
    if (titleColorDot) titleColorDot.onclick = openNodeColorModal;
    document.querySelectorAll('.node-color-choice').forEach(btn => {
        btn.onclick = () => applyNodeColor(btn.dataset.color);
    });
    const btnApplyCustomColor = document.getElementById('btn-apply-custom-node-color');
    if (btnApplyCustomColor) {
        btnApplyCustomColor.onclick = () => {
            const hex = document.getElementById('node-custom-color-input').value;
            applyNodeColor(hex);
        };
    }

    // Icon Picker
    if (iconPickerBtn) iconPickerBtn.onclick = openIconModal;
    document.querySelectorAll('.icon-opt').forEach(opt => {
        opt.onclick = () => selectIcon(opt.dataset.icon);
    });

    // Find & Replace
    const btnToggleFind = document.getElementById('btn-toggle-find');
    if (btnToggleFind) btnToggleFind.onclick = toggleFindBar;
    document.getElementById('btn-find-close').onclick = closeFindBar;
    document.getElementById('btn-find-next').onclick = performFind;
    document.getElementById('btn-find-replace').onclick = performReplace;
    document.getElementById('btn-find-replace-all').onclick = performReplaceAll;

    // Tree Info & Modals
    const btnAbout = document.getElementById('btn-about');
    if (btnAbout) btnAbout.onclick = openAboutModal;
    const btnGhSave = document.getElementById('btn-gh-save');
    if (btnGhSave) btnGhSave.onclick = connectAndSyncGitHub;
    const btnDoImport = document.getElementById('btn-do-import');
    if (btnDoImport) btnDoImport.onclick = doImportCherryTree;

    // Network Offline / Online Auto-Sync Detection
    window.addEventListener('online', async () => {
        setSyncStatus('syncing', 'Back online - Syncing...');
        const connInd = document.getElementById('settings-conn-indicator');
        const connTitle = document.getElementById('settings-conn-title');
        if (connInd) connInd.className = 'sync-dot live';
        if (connTitle) connTitle.textContent = 'Connection Status: Online';

        if (state.isServerMode) {
            for (const [id, node] of state.nodes.entries()) {
                fetch(`${API_BASE}/api/nodes/${id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(node)
                }).catch(() => {});
            }
        }

        if (state.googleAccessToken) {
            await uploadPendingNotesToDrive();
        } else {
            setSyncStatus('live', 'Online - Synced');
        }
    });

    window.addEventListener('offline', () => {
        setSyncStatus('offline', 'Offline (Saved locally)');
        const connInd = document.getElementById('settings-conn-indicator');
        const connTitle = document.getElementById('settings-conn-title');
        if (connInd) connInd.className = 'sync-dot offline';
        if (connTitle) connTitle.textContent = 'Connection Status: Offline';
    });

    // Sync pending offline notes and check for remote updates when switching back to the window
    window.addEventListener('focus', () => {
        if (isUserSignedIn()) {
            if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                uploadPendingNotesToDrive();
            } else if (state.activeNodeId) {
                downloadSingleNoteFromDrive(state.activeNodeId, { silent: true }).catch(() => {});
            }
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && isUserSignedIn()) {
            if (state.pendingUploadNodeIds && state.pendingUploadNodeIds.size > 0) {
                uploadPendingNotesToDrive();
            } else if (state.activeNodeId) {
                downloadSingleNoteFromDrive(state.activeNodeId, { silent: true }).catch(() => {});
            }
        }
    });

    // Close modals and context menu on clicking backdrop
    window.addEventListener('click', (e) => {
        if (e.target && e.target.classList && e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
        const ctxMenu = document.getElementById('tree-context-menu');
        if (ctxMenu && ctxMenu.style.display !== 'none' && !ctxMenu.contains(e.target)) {
            closeTreeContextMenu();
        }
        const editorCtxMenu = document.getElementById('editor-context-menu');
        if (editorCtxMenu && editorCtxMenu.style.display !== 'none' && !editorCtxMenu.contains(e.target)) {
            closeEditorContextMenu();
        }
    });

    // Deep Global Search across All Notes, Nodes & Content
    const searchInput = document.getElementById('global-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            performGlobalSearch(e.target.value);
        });

        searchInput.addEventListener('focus', () => {
            if (searchInput.value.trim()) {
                performGlobalSearch(searchInput.value);
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            const dropdown = document.getElementById('search-results-dropdown');
            const list = document.getElementById('search-results-list');
            if (!dropdown || dropdown.style.display === 'none') {
                if (e.key === 'Enter') {
                    performGlobalSearch(searchInput.value);
                }
                return;
            }

            const items = list.querySelectorAll('.search-result-item');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (items.length > 0) {
                    selectedSearchIndex = (selectedSearchIndex + 1) % items.length;
                    updateSelectedSearchItem(items);
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (items.length > 0) {
                    selectedSearchIndex = (selectedSearchIndex - 1 + items.length) % items.length;
                    updateSelectedSearchItem(items);
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (items.length > 0 && selectedSearchIndex >= 0 && selectedSearchIndex < items.length) {
                    const targetId = items[selectedSearchIndex].dataset.nodeId;
                    selectNode(targetId);
                    closeGlobalSearchDropdown();
                    highlightSearchMatchInEditor(searchInput.value.trim());
                }
            } else if (e.key === 'Escape') {
                closeGlobalSearchDropdown();
            }
        });
    }

    document.addEventListener('click', (e) => {
        const searchBox = document.querySelector('.header-center');
        if (searchBox && !searchBox.contains(e.target)) {
            closeGlobalSearchDropdown();
        }
    });

    // Global keyboard shortcuts
    window.addEventListener('keydown', (e) => {
        const isCtrl = e.ctrlKey || e.metaKey;

        if (e.key === 'Escape') {
            closeTreeContextMenu();
            closeEditorContextMenu();
            closeGlobalSearchDropdown();
        }
        if (isCtrl && e.key.toLowerCase() === 'f') {
            e.preventDefault();
            toggleFindBar();
        }
        if (isCtrl && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
                searchInput.select();
                if (searchInput.value.trim()) {
                    performGlobalSearch(searchInput.value);
                }
            }
        }
        const activeTag = document.activeElement?.tagName;
        const isFormField = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT';
        if (!isFormField && isCtrl && e.key.toLowerCase() === 'z') {
            e.preventDefault();
            if (e.shiftKey) {
                performRedo();
            } else {
                performUndo();
            }
        }
        if (!isFormField && isCtrl && e.key.toLowerCase() === 'y') {
            e.preventDefault();
            performRedo();
        }
        if (e.altKey && e.key === 'ArrowUp') {
            e.preventDefault();
            moveActiveNode('up');
        }
        if (e.altKey && e.key === 'ArrowDown') {
            e.preventDefault();
            moveActiveNode('down');
        }
        if (isCtrl && (e.key === '\\' || e.key === '|')) {
            e.preventDefault();
            toggleSidebar();
        }
    });

    setupImageInteractions();
    setupTableInteractions();

    const toggleSidebar = () => {
        const sidebar = document.getElementById('sidebar');
        const backdrop = document.getElementById('mobile-sidebar-backdrop');
        if (!sidebar) return;
        if (window.innerWidth <= 768) {
            const isOpen = sidebar.classList.toggle('open');
            if (backdrop) backdrop.classList.toggle('open', isOpen);
        } else {
            sidebar.classList.toggle('collapsed');
            if (backdrop) backdrop.classList.remove('open');
        }
    };

    const toggleSidebarBtn = document.getElementById('btn-toggle-sidebar');
    const sidebarBackdrop = document.getElementById('mobile-sidebar-backdrop');
    if (toggleSidebarBtn) toggleSidebarBtn.onclick = toggleSidebar;
    if (sidebarBackdrop) {
        sidebarBackdrop.onclick = () => {
            document.getElementById('sidebar')?.classList.remove('open');
            sidebarBackdrop.classList.remove('open');
        };
    }

    // Mobile Search Bar Toggle
    const btnMobileSearch = document.getElementById('btn-mobile-search');
    const headerCenterSearch = document.getElementById('header-center-search');
    if (btnMobileSearch && headerCenterSearch) {
        btnMobileSearch.onclick = (e) => {
            e.stopPropagation();
            const isOpen = headerCenterSearch.classList.toggle('mobile-search-open');
            if (isOpen) {
                const input = document.getElementById('global-search');
                if (input) setTimeout(() => input.focus(), 40);
            } else {
                closeGlobalSearchDropdown();
            }
        };
    }

    // Close Theme Picker Popover & Mobile Search when clicking outside
    document.addEventListener('pointerdown', (e) => {
        const themePopover = document.getElementById('theme-picker-popover');
        if (themePopover && themePopover.style.display !== 'none') {
            if (!e.target.closest('#theme-picker-popover, #btn-theme')) {
                closeThemePickerPopover();
            }
        }
        if (headerCenterSearch && headerCenterSearch.classList.contains('mobile-search-open')) {
            if (!e.target.closest('#header-center-search, #btn-mobile-search')) {
                headerCenterSearch.classList.remove('mobile-search-open');
                closeGlobalSearchDropdown();
            }
        }
    });

    setupSidebarResizer();
    setupSelectionBubble();
    setupSlashCommandMenu();
    setupEditorContextMenu();
    setupMobileBottomToolbar();
}

// ==========================================================================
// DRAGGABLE SIDEBAR RESIZER (Mouse & Touch Support + Persistent Width)
// ==========================================================================
function setupSidebarResizer() {
    const sidebar = document.getElementById('sidebar');
    const resizer = document.getElementById('resizer');
    if (!sidebar || !resizer) return;

    const MIN_WIDTH = 170;
    const DEFAULT_WIDTH = 290;

    const getMaxWidth = () => {
        const vw = window.innerWidth || 1024;
        return vw <= 768 ? Math.floor(vw * 0.92) : Math.floor(vw * 0.82);
    };

    const applySidebarWidth = (w) => {
        const clamped = Math.max(MIN_WIDTH, Math.min(getMaxWidth(), Math.round(w)));
        sidebar.style.width = `${clamped}px`;
        document.documentElement.style.setProperty('--sidebar-width', `${clamped}px`);
        return clamped;
    };

    // Restore saved sidebar width if valid
    const savedWidth = parseInt(localStorage.getItem('cybernote_sidebar_width') || '', 10);
    if (!isNaN(savedWidth) && savedWidth >= MIN_WIDTH) {
        applySidebarWidth(savedWidth);
    } else {
        document.documentElement.style.setProperty('--sidebar-width', `${DEFAULT_WIDTH}px`);
    }

    let isDragging = false;
    let currentWidth = sidebar.offsetWidth || DEFAULT_WIDTH;

    const startDrag = (e) => {
        if (sidebar.classList.contains('collapsed')) return;
        isDragging = true;
        sidebar.classList.add('resizing');
        resizer.classList.add('dragging');
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none';
        if (e.cancelable) e.preventDefault();
    };

    const onMove = (clientX) => {
        if (!isDragging) return;
        currentWidth = applySidebarWidth(clientX);
    };

    const stopDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        sidebar.classList.remove('resizing');
        resizer.classList.remove('dragging');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
        try {
            localStorage.setItem('cybernote_sidebar_width', String(currentWidth));
        } catch (_) {}
    };

    // Mouse Events
    resizer.addEventListener('mousedown', startDrag);
    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        onMove(e.clientX);
    });
    window.addEventListener('mouseup', stopDrag);

    // Touch Events (Mobile & Tablet)
    resizer.addEventListener('touchstart', startDrag, { passive: false });
    window.addEventListener('touchmove', (e) => {
        if (!isDragging || !e.touches || !e.touches[0]) return;
        if (e.cancelable) e.preventDefault();
        onMove(e.touches[0].clientX);
    }, { passive: false });
    window.addEventListener('touchend', stopDrag);
    window.addEventListener('touchcancel', stopDrag);

    // Double-click resizer to toggle between Auto-Fit (longest node name) and Default (290px)
    resizer.addEventListener('dblclick', () => {
        const cur = sidebar.offsetWidth || DEFAULT_WIDTH;
        if (Math.abs(cur - DEFAULT_WIDTH) > 15) {
            currentWidth = applySidebarWidth(DEFAULT_WIDTH);
        } else {
            let maxNeeded = 340;
            sidebar.querySelectorAll('.tree-node').forEach(nodeEl => {
                const labelEl = nodeEl.querySelector('.tree-label');
                if (labelEl) {
                    const needed = nodeEl.offsetLeft + labelEl.scrollWidth + 95;
                    if (needed > maxNeeded) maxNeeded = needed;
                }
            });
            currentWidth = applySidebarWidth(maxNeeded);
        }
        try {
            localStorage.setItem('cybernote_sidebar_width', String(currentWidth));
        } catch (_) {}
    });

    window.addEventListener('resize', () => {
        const saved = parseInt(localStorage.getItem('cybernote_sidebar_width') || '', 10);
        if (!isNaN(saved) && saved >= MIN_WIDTH) {
            applySidebarWidth(saved);
        }
    });
}

// ==========================================================================
// NOTION-STYLE FLOATING SELECTION BUBBLE
// ==========================================================================
const selectionBubble = document.getElementById('selection-bubble');

function setupSelectionBubble() {
    if (!selectionBubble) return;

    const updateBubblePosition = () => {
        if (state.isReadOnly) {
            selectionBubble.style.display = 'none';
            return;
        }

        const selection = window.getSelection();
        if (!selection || selection.isCollapsed || !noteEditor.contains(selection.anchorNode)) {
            selectionBubble.style.display = 'none';
            return;
        }

        const selectedText = selection.toString().trim();
        if (!selectedText) {
            selectionBubble.style.display = 'none';
            return;
        }

        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) {
            selectionBubble.style.display = 'none';
            return;
        }

        selectionBubble.style.display = 'flex';
        const bubbleX = Math.round(rect.left + rect.width / 2);
        const bubbleY = Math.round(rect.top);

        selectionBubble.style.left = `${bubbleX}px`;
        selectionBubble.style.top = `${bubbleY}px`;
    };

    document.addEventListener('selectionchange', () => {
        requestAnimationFrame(updateBubblePosition);
    });

    // Bubble button actions
    const bindBubbleBtn = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.onclick = (e) => { e.preventDefault(); fn(); };
    };

    bindBubbleBtn('bubble-bold', () => execFormat('bold'));
    bindBubbleBtn('bubble-italic', () => execFormat('italic'));
    bindBubbleBtn('bubble-underline', () => execFormat('underline'));
    bindBubbleBtn('bubble-strike', () => execFormat('strikeThrough'));
    bindBubbleBtn('bubble-code', () => {
        const sel = window.getSelection();
        if (sel && sel.rangeCount > 0) {
            const range = sel.getRangeAt(0);
            const parentCode = range.commonAncestorContainer.parentElement?.closest('code');
            if (parentCode) {
                const text = parentCode.textContent;
                parentCode.replaceWith(document.createTextNode(text));
            } else {
                const codeEl = document.createElement('code');
                codeEl.textContent = sel.toString();
                range.deleteContents();
                range.insertNode(codeEl);
            }
            handleEditorInput();
        }
    });
    bindBubbleBtn('bubble-h1', () => handleHeadingChange('h1'));
    bindBubbleBtn('bubble-h2', () => handleHeadingChange('h2'));
    bindBubbleBtn('bubble-quote', () => execFormat('formatBlock', '<blockquote>'));
    bindBubbleBtn('bubble-link', () => insertHyperlink());
    bindBubbleBtn('bubble-auto-style', () => applyAutoStyle('smart'));

    const bubbleTextColor = document.getElementById('bubble-text-color');
    if (bubbleTextColor) {
        bubbleTextColor.oninput = (e) => {
            const ind = document.getElementById('text-color-indicator');
            if (ind) ind.style.backgroundColor = e.target.value;
            execFormat('foreColor', e.target.value);
        };
    }
    const bubbleBgColor = document.getElementById('bubble-bg-color');
    if (bubbleBgColor) {
        bubbleBgColor.oninput = (e) => {
            const ind = document.getElementById('bg-color-indicator');
            if (ind) ind.style.backgroundColor = e.target.value;
            execFormat('hiliteColor', e.target.value);
        };
    }
}

// ==========================================================================
// NOTION / REMNOTE-STYLE SLASH COMMAND PALETTE (/)
// ==========================================================================
const slashMenu = document.getElementById('slash-menu');
const slashItemsList = document.getElementById('slash-items-list');

const SLASH_COMMANDS = [
    {
        id: 'autostyle',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
        name: 'Auto Style (Smart Align Columns)',
        desc: 'Format text into laser-aligned columns, commands, or reference list',
        action: () => applyAutoStyle('smart'),
        keywords: ['autostyle', 'align', 'format', 'columns', 'pretty', 'style', 'table']
    },
    {
        id: 'paint',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>',
        name: 'Paint & Signature Studio',
        desc: 'Draw diagrams, freehand sketches, or sign handwritten notes',
        action: openPaintModal,
        keywords: ['paint', 'draw', 'sign', 'sketch', 'signature', 'canvas']
    },
    {
        id: 'shape',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="1"/><circle cx="17" cy="7" r="4"/><polygon points="7 15 11 21 3 21"/></svg>',
        name: 'Geometric Shape Studio',
        desc: 'Insert transparent, resizable vector shapes (Rect, Circle, Star, Arrow, etc.)',
        action: () => openShapeModal('rect'),
        keywords: ['shape', 'shapes', 'vector', 'rectangle', 'circle', 'triangle', 'arrow', 'star']
    },
    {
        id: 'table',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="12" y1="3" x2="12" y2="21"/></svg>',
        name: 'Table',
        desc: 'Insert customizable grid table with rows & columns',
        action: openTableModal,
        keywords: ['table', 'grid', 'matrix', 'rows', 'columns']
    },
    {
        id: 'code',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
        name: 'CodeBox with 1-Click Copy',
        desc: 'Syntax container with dark theme & instant copy button',
        action: openCodeBoxModal,
        keywords: ['code', 'codebox', 'pre', 'snippet', 'python', 'bash', 'terminal']
    },
    {
        id: 'todo',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
        name: 'Interactive To-Do Checklist',
        desc: 'Task item with clickable checkbox toggle',
        action: insertTodoItem,
        keywords: ['todo', 'task', 'check', 'checklist', 'checkbox']
    },
    {
        id: 'callout-tip',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
        name: 'Callout: Tip Box',
        desc: 'Highlighted helpful tip container',
        action: () => handleCalloutInsert('tip'),
        keywords: ['callout', 'tip', 'hint', 'idea']
    },
    {
        id: 'callout-warning',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        name: 'Callout: Warning Box',
        desc: 'Highlighted warning / caution banner',
        action: () => handleCalloutInsert('warning'),
        keywords: ['warning', 'caution', 'alert', 'danger']
    },
    {
        id: 'callout-info',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
        name: 'Callout: Info Note',
        desc: 'Informational note box',
        action: () => handleCalloutInsert('info'),
        keywords: ['info', 'note', 'information']
    },
    {
        id: 'image',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>',
        name: 'Insert Photo / Screenshot',
        desc: 'Upload image file or paste with Ctrl+V',
        action: triggerImageUpload,
        keywords: ['photo', 'image', 'picture', 'screenshot', 'img']
    },
    {
        id: 'h1',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="m17 12 3-2v8"/></svg>',
        name: 'Heading 1',
        desc: 'Top-level large section heading',
        action: () => handleHeadingChange('h1'),
        keywords: ['h1', 'heading', 'title', 'large']
    },
    {
        id: 'h2',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M21 18h-4c0-4 4-3 4-6 0-1.5-1-2.5-2.5-2.5A2.5 2.5 0 0 0 16 12"/></svg>',
        name: 'Heading 2',
        desc: 'Medium subsection heading',
        action: () => handleHeadingChange('h2'),
        keywords: ['h2', 'subheading', 'medium']
    },
    {
        id: 'h3',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M17.5 10.5c1.7-1 4.5.5 3 2.5 1.5 2-.8 3.5-3 2.5"/><path d="M17 9h4"/></svg>',
        name: 'Heading 3',
        desc: 'Small topic heading',
        action: () => handleHeadingChange('h3'),
        keywords: ['h3', 'small']
    },
    {
        id: 'bullet',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
        name: 'Bulleted List',
        desc: 'Standard bullet point list',
        action: () => execFormat('insertUnorderedList'),
        keywords: ['bullet', 'list', 'ul', 'points']
    },
    {
        id: 'numbered',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
        name: 'Numbered List',
        desc: 'Ordered numerical sequence list',
        action: () => execFormat('insertOrderedList'),
        keywords: ['numbered', 'number', 'ol', 'ordered']
    },
    {
        id: 'quote',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1 0 1-1.5 3-4 5"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1 0 1-1.5 3-4 5"/></svg>',
        name: 'Quote Block',
        desc: 'Styled quotation block with accent border',
        action: () => execFormat('formatBlock', '<blockquote>'),
        keywords: ['quote', 'blockquote', 'citation']
    },
    {
        id: 'divider',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/></svg>',
        name: 'Horizontal Divider',
        desc: 'Clean visual separator line between sections',
        action: insertDivider,
        keywords: ['divider', 'hr', 'line', 'separator']
    },
    {
        id: 'timestamp',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        name: 'Current Timestamp',
        desc: 'Insert current date and time string',
        action: insertTimestamp,
        keywords: ['timestamp', 'date', 'time', 'now', 'clock']
    },
    {
        id: 'link',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
        name: 'Hyperlink',
        desc: 'Insert external web link',
        action: insertHyperlink,
        keywords: ['link', 'url', 'web', 'hyperlink']
    },
    {
        id: 'nodelink',
        icon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>',
        name: 'Internal Node Link',
        desc: 'Link to another note in your hierarchy tree',
        action: openNodeLinkModal,
        keywords: ['nodelink', 'node', 'internal', 'reference', 'page']
    }
];

let slashState = {
    active: false,
    query: '',
    selectedIndex: 0,
    filteredCommands: [],
    triggerRange: null,
    textNode: null,
    slashIndex: -1
};

function renderSlashMenuItems() {
    if (!slashItemsList) return;
    slashItemsList.innerHTML = '';

    const q = slashState.query.toLowerCase().trim();
    slashState.filteredCommands = SLASH_COMMANDS.filter(cmd => {
        if (!q) return true;
        if (cmd.name.toLowerCase().includes(q)) return true;
        if (cmd.keywords.some(k => k.toLowerCase().includes(q))) return true;
        return false;
    });

    if (slashState.filteredCommands.length === 0) {
        slashItemsList.innerHTML = `<div style="padding: 12px; color: var(--text-muted); font-size: 0.8rem; text-align: center;">No matching actions for "/${q}"</div>`;
        return;
    }

    if (slashState.selectedIndex >= slashState.filteredCommands.length) {
        slashState.selectedIndex = 0;
    }

    slashState.filteredCommands.forEach((cmd, idx) => {
        const item = document.createElement('div');
        item.className = `slash-item ${idx === slashState.selectedIndex ? 'selected' : ''}`;
        item.innerHTML = `
            <div class="slash-item-icon">${cmd.icon}</div>
            <div class="slash-item-info">
                <div class="slash-item-name">${cmd.name}</div>
                <div class="slash-item-desc">${cmd.desc}</div>
            </div>
        `;
        item.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            executeSlashCommand(cmd);
        };
        slashItemsList.appendChild(item);
    });

    const selectedEl = slashItemsList.children[slashState.selectedIndex];
    if (selectedEl) {
        selectedEl.scrollIntoView({ block: 'nearest' });
    }
}

function openSlashMenuAtCursor() {
    if (!slashMenu) return;
    const selection = window.getSelection();
    if (!selection || !selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    let rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0 && rect.top === 0 && rect.left === 0) {
        const containerEl = range.startContainer.nodeType === Node.ELEMENT_NODE
            ? range.startContainer
            : range.startContainer.parentElement;
        rect = (containerEl && containerEl.getBoundingClientRect)
            ? containerEl.getBoundingClientRect()
            : noteEditor.getBoundingClientRect();
    }

    slashState.active = true;
    slashState.query = '';
    slashState.selectedIndex = 0;
    slashState.triggerRange = range.cloneRange();

    slashMenu.style.display = 'flex';

    let menuX = Math.round(rect.left);
    let menuY = Math.round(rect.bottom + 6);

    if (menuX + 310 > window.innerWidth) {
        menuX = window.innerWidth - 320;
    }
    if (menuY + 360 > window.innerHeight) {
        menuY = Math.max(16, Math.round(rect.top - 370));
    }

    slashMenu.style.left = `${Math.max(16, menuX)}px`;
    slashMenu.style.top = `${Math.max(16, menuY)}px`;

    renderSlashMenuItems();
}

function closeSlashMenu() {
    if (!slashMenu) return;
    slashMenu.style.display = 'none';
    slashState.active = false;
    slashState.query = '';
    slashState.selectedIndex = 0;
    slashState.triggerRange = null;
    slashState.textNode = null;
    slashState.slashIndex = -1;
}

function executeSlashCommand(cmd) {
    if (slashState.textNode && slashState.slashIndex !== -1) {
        try {
            const currentText = slashState.textNode.textContent;
            const beforeSlash = currentText.substring(0, slashState.slashIndex);
            const afterQuery = currentText.substring(slashState.slashIndex + 1 + slashState.query.length);
            slashState.textNode.textContent = beforeSlash + afterQuery;

            const sel = window.getSelection();
            const newRange = document.createRange();
            newRange.setStart(slashState.textNode, beforeSlash.length);
            newRange.collapse(true);
            sel.removeAllRanges();
            sel.addRange(newRange);
        } catch (err) {
            console.warn('Error removing slash command text:', err);
        }
    }

    saveSelection();
    closeSlashMenu();

    if (cmd && typeof cmd.action === 'function') {
        cmd.action();
    }
}

function setupSlashCommandMenu() {
    if (!slashMenu || !noteEditor) return;

    noteEditor.addEventListener('keydown', (e) => {
        if (state.isReadOnly) return;
        if (!slashState.active) {
            if (e.key === '/') {
                setTimeout(() => {
                    if (slashState.active) return;
                    const sel = window.getSelection();
                    if (!sel || !sel.rangeCount) return;
                    const node = sel.anchorNode;
                    const offset = sel.anchorOffset;
                    if (node && node.nodeType === Node.TEXT_NODE) {
                        const text = node.textContent;
                        const slashPos = offset - 1;
                        if (slashPos === 0 || /\s/.test(text[slashPos - 1])) {
                            slashState.textNode = node;
                            slashState.slashIndex = slashPos;
                            openSlashMenuAtCursor();
                        }
                    }
                }, 10);
            }
            return;
        }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (slashState.filteredCommands.length > 0) {
                slashState.selectedIndex = (slashState.selectedIndex + 1) % slashState.filteredCommands.length;
                renderSlashMenuItems();
            }
            return;
        }

        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (slashState.filteredCommands.length > 0) {
                slashState.selectedIndex = (slashState.selectedIndex - 1 + slashState.filteredCommands.length) % slashState.filteredCommands.length;
                renderSlashMenuItems();
            }
            return;
        }

        if (e.key === 'Enter') {
            e.preventDefault();
            if (slashState.filteredCommands.length > 0) {
                executeSlashCommand(slashState.filteredCommands[slashState.selectedIndex]);
            } else {
                closeSlashMenu();
            }
            return;
        }

        if (e.key === 'Escape') {
            e.preventDefault();
            closeSlashMenu();
            return;
        }

        setTimeout(() => {
            if (!slashState.active) return;
            if (slashState.textNode) {
                const text = slashState.textNode.textContent;
                if (slashState.slashIndex < text.length && text[slashState.slashIndex] === '/') {
                    slashState.query = text.substring(slashState.slashIndex + 1);
                    renderSlashMenuItems();
                } else {
                    closeSlashMenu();
                }
            }
        }, 10);
    });

    // Support Android / iOS soft keyboards where e.key is 'Unidentified' on '/'
    noteEditor.addEventListener('input', (e) => {
        if (state.isReadOnly) return;
        if (!slashState.active && e.data === '/') {
            const sel = window.getSelection();
            if (!sel || !sel.rangeCount) return;
            const node = sel.anchorNode;
            const offset = sel.anchorOffset;
            if (node && node.nodeType === Node.TEXT_NODE) {
                const text = node.textContent;
                const slashPos = offset - 1;
                if (slashPos === 0 || /\s/.test(text[slashPos - 1])) {
                    slashState.textNode = node;
                    slashState.slashIndex = slashPos;
                    openSlashMenuAtCursor();
                }
            }
        } else if (slashState.active && slashState.textNode) {
            const text = slashState.textNode.textContent;
            if (slashState.slashIndex < text.length && text[slashState.slashIndex] === '/') {
                slashState.query = text.substring(slashState.slashIndex + 1);
                renderSlashMenuItems();
            } else {
                closeSlashMenu();
            }
        }
    });

    document.addEventListener('mousedown', (e) => {
        if (slashState.active && !slashMenu.contains(e.target) && e.target !== noteEditor && !e.target.closest('#m-btn-slash')) {
            closeSlashMenu();
        }
    });
}

// ==========================================================================
// MOBILE & PWA BOTTOM KEYBOARD-AWARE TOOLBAR ENGINE
// ==========================================================================
let activeMobileDrawerId = null;
let mobileHeadingCycleIdx = 0;
const MOBILE_HEADINGS_ORDER = ['h1', 'h2', 'h3', 'p'];
let mobileAlignCycleIdx = 0;
const MOBILE_ALIGNS_ORDER = [
    { cmd: 'justifyLeft', label: 'Align Left' },
    { cmd: 'justifyCenter', label: 'Align Center' },
    { cmd: 'justifyRight', label: 'Align Right' },
    { cmd: 'justifyFull', label: 'Justify' }
];
let maxObservedViewportHeight = window.innerHeight || 800;

function closeMobileToolbarDrawer() {
    const drawer = document.getElementById('mobile-toolbar-drawer');
    if (drawer) drawer.style.display = 'none';
    ['m-drawer-insert', 'm-drawer-format', 'm-drawer-tools'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    ['m-btn-insert', 'm-btn-format', 'm-btn-tools'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.classList.remove('active');
    });
    activeMobileDrawerId = null;
}
window.closeMobileToolbarDrawer = closeMobileToolbarDrawer;

function toggleMobileToolbarDrawer(paneId, btnId) {
    saveSelection();
    closeSlashMenu();
    const drawer = document.getElementById('mobile-toolbar-drawer');
    if (!drawer) return;

    if (activeMobileDrawerId === paneId && drawer.style.display !== 'none') {
        closeMobileToolbarDrawer();
        return;
    }

    ['m-drawer-insert', 'm-drawer-format', 'm-drawer-tools'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = id === paneId ? 'flex' : 'none';
    });
    ['m-btn-insert', 'm-btn-format', 'm-btn-tools'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.classList.toggle('active', id === btnId);
    });

    drawer.style.display = 'block';
    activeMobileDrawerId = paneId;
}

function setupMobileBottomToolbar() {
    const mobileBar = document.getElementById('mobile-bottom-toolbar');
    const mobileDrawer = document.getElementById('mobile-toolbar-drawer');
    if (!mobileBar) return;

    // 1. Prevent tapping toolbar buttons from stealing focus or closing the virtual keyboard
    const preventFocusSteal = (e) => {
        saveSelection();
        if (e.target.closest('select, input')) return;
        if (e.target.closest('button, .m-color-swatch')) {
            e.preventDefault();
        }
    };
    mobileBar.addEventListener('mousedown', preventFocusSteal);
    if (mobileDrawer) mobileDrawer.addEventListener('mousedown', preventFocusSteal);

    // 2. Wire up Mobile Bottom Bar Buttons (100% CyberNote Tools)
    const bindM = (id, fn) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            fn(e);
        };
    };

    // Drawers (+, Aa, Tools)
    bindM('m-btn-insert', () => toggleMobileToolbarDrawer('m-drawer-insert', 'm-btn-insert'));
    bindM('m-btn-format', () => toggleMobileToolbarDrawer('m-drawer-format', 'm-btn-format'));
    bindM('m-btn-tools', () => toggleMobileToolbarDrawer('m-drawer-tools', 'm-btn-tools'));

    // Slash Quick Actions Menu (/)
    bindM('m-btn-slash', () => {
        closeMobileToolbarDrawer();
        if (slashState.active) {
            closeSlashMenu();
            return;
        }
        restoreSelection();
        if (document.activeElement !== noteEditor) {
            noteEditor.focus();
        }
        slashState.active = true;
        slashState.query = '';
        slashState.selectedIndex = 0;
        slashState.textNode = null;
        slashState.slashIndex = -1;
        if (slashMenu) {
            slashMenu.style.display = 'flex';
            renderSlashMenuItems();
        }
    });

    // Studio & Media Actions
    bindM('m-btn-photo', () => {
        closeMobileToolbarDrawer();
        triggerImageUpload();
    });
    bindM('m-btn-paint', () => {
        closeMobileToolbarDrawer();
        openPaintModal('signature');
    });
    bindM('m-btn-shape', () => {
        closeMobileToolbarDrawer();
        openShapeModal('rect');
    });
    bindM('m-btn-table', () => {
        closeMobileToolbarDrawer();
        openTableModal();
    });
    bindM('m-btn-codebox', () => {
        closeMobileToolbarDrawer();
        openCodeBoxModal();
    });

    // Indentation, Lists & Links
    bindM('m-btn-outdent', () => execFormat('outdent'));
    bindM('m-btn-indent', () => execFormat('indent'));
    bindM('m-btn-link', () => {
        closeMobileToolbarDrawer();
        insertHyperlink();
    });
    bindM('m-btn-todo', () => insertTodoItem());
    bindM('m-btn-ul', () => execFormat('insertUnorderedList'));
    bindM('m-btn-ol', () => execFormat('insertOrderedList'));

    // Undo, Redo & Clear Formatting
    bindM('m-btn-undo', () => performUndo());
    bindM('m-btn-redo', () => performRedo());
    bindM('m-btn-clear', () => execFormat('removeFormat'));

    // Heading & Alignment Cycles + Character Styles
    bindM('m-btn-heading', () => {
        const tag = MOBILE_HEADINGS_ORDER[mobileHeadingCycleIdx % MOBILE_HEADINGS_ORDER.length];
        mobileHeadingCycleIdx = (mobileHeadingCycleIdx + 1) % MOBILE_HEADINGS_ORDER.length;
        handleHeadingChange(tag);
    });
    bindM('m-btn-align', () => {
        const item = MOBILE_ALIGNS_ORDER[mobileAlignCycleIdx % MOBILE_ALIGNS_ORDER.length];
        mobileAlignCycleIdx = (mobileAlignCycleIdx + 1) % MOBILE_ALIGNS_ORDER.length;
        execFormat(item.cmd);
        showToast(`✓ ${item.label}`);
    });
    bindM('m-btn-bold', () => execFormat('bold'));
    bindM('m-btn-italic', () => execFormat('italic'));
    bindM('m-btn-underline', () => execFormat('underline'));
    bindM('m-btn-autostyle', () => {
        closeMobileToolbarDrawer();
        applyAutoStyle('smart');
    });

    // Right Pinned Keyboard Dismiss / Toggle Button
    bindM('m-btn-kb-toggle', () => {
        if (activeMobileDrawerId) {
            closeMobileToolbarDrawer();
        }
        if (slashState.active) {
            closeSlashMenu();
        }
        const isKbOpen = document.body.classList.contains('mobile-kb-open') ||
                         document.activeElement === noteEditor ||
                         document.activeElement === noteTitleInput ||
                         document.activeElement === noteTagsInput;
        if (isKbOpen) {
            if (document.activeElement && typeof document.activeElement.blur === 'function') {
                document.activeElement.blur();
            }
            noteEditor.blur();
        } else {
            noteEditor.focus();
        }
    });

    // Close mobile drawer when tapping inside editor or outside drawer
    document.addEventListener('pointerdown', (e) => {
        if (activeMobileDrawerId && !e.target.closest('#mobile-bottom-toolbar-wrap')) {
            closeMobileToolbarDrawer();
        }
    });

    // 3. Real-Time Virtual Keyboard Tracking (visualViewport API)
    let kbRaf = null;
    const syncKeyboardViewport = () => {
        if (kbRaf) cancelAnimationFrame(kbRaf);
        kbRaf = requestAnimationFrame(() => {
            const vv = window.visualViewport;
            const layoutH = window.innerHeight || document.documentElement.clientHeight;
            if (layoutH > maxObservedViewportHeight) {
                maxObservedViewportHeight = layoutH;
            }
            if (!vv) {
                document.documentElement.style.setProperty('--kb-offset', '0px');
                return;
            }
            if (vv.height > maxObservedViewportHeight) {
                maxObservedViewportHeight = vv.height;
            }

            // Distance from bottom of layout viewport to bottom of visible viewport (top of keyboard)
            const viewportBottom = vv.offsetTop + vv.height;
            const kbOffset = Math.max(0, Math.round(layoutH - viewportBottom));

            // Detect if virtual keyboard is open (either via visualViewport offset or shrunk layout viewport)
            const heightDrop = maxObservedViewportHeight - vv.height;
            const isKbOpen = kbOffset > 60 || heightDrop > 140;

            document.documentElement.style.setProperty('--kb-offset', `${kbOffset}px`);
            document.body.classList.toggle('mobile-kb-open', isKbOpen);

            // Keep active typing cursor visible above the bottom toolbar when keyboard opens
            if (isKbOpen && document.activeElement === noteEditor) {
                ensureCaretVisibleAboveMobileBar(vv.height);
            }
        });
    };

    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', syncKeyboardViewport);
        window.visualViewport.addEventListener('scroll', syncKeyboardViewport);
    }
    window.addEventListener('resize', syncKeyboardViewport);
    window.addEventListener('orientationchange', () => {
        maxObservedViewportHeight = 0;
        setTimeout(syncKeyboardViewport, 150);
    });
    noteEditor.addEventListener('focus', () => setTimeout(syncKeyboardViewport, 80));
    noteEditor.addEventListener('blur', () => setTimeout(syncKeyboardViewport, 80));
    noteEditor.addEventListener('keyup', () => {
        if (window.innerWidth <= 768 && window.visualViewport) {
            ensureCaretVisibleAboveMobileBar(window.visualViewport.height);
        }
    });

    syncKeyboardViewport();
}

function ensureCaretVisibleAboveMobileBar(visibleViewportHeight) {
    try {
        const sel = window.getSelection();
        if (!sel || !sel.rangeCount) return;
        const range = sel.getRangeAt(0);
        if (!noteEditor.contains(range.commonAncestorContainer)) return;
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.top === 0 && rect.bottom === 0)) return;

        const safeBottomLimit = visibleViewportHeight - 62; // 46px bar + 16px breathing room
        const scrollArea = document.getElementById('editor-scroll-area');
        if (scrollArea && rect.bottom > safeBottomLimit) {
            scrollArea.scrollBy({
                top: rect.bottom - safeBottomLimit + 20,
                behavior: 'smooth'
            });
        }
    } catch (_) {}
}

// ==========================================================================
// PWA & BROWSER APK INSTALLATION & OFFLINE SERVICE WORKER
// ==========================================================================
let deferredInstallPrompt = null;

let pwaUpdatePopupShown = false;
function showPwaUpdatePopup() {
    if (pwaUpdatePopupShown || document.getElementById('pwa-update-popup')) return;
    pwaUpdatePopupShown = true;

    const popup = document.createElement('div');
    popup.id = 'pwa-update-popup';
    popup.className = 'pwa-update-popup';
    popup.innerHTML = `
        <div class="pwa-update-text">
            <b>Update Available</b><br>
            <span style="color:var(--text-secondary); font-size:0.76rem;">A new version of CyberNote is ready. Refresh to apply updates.</span>
        </div>
        <div class="pwa-update-actions">
            <button type="button" id="btn-pwa-refresh-now" class="btn btn-primary btn-sm">Refresh</button>
            <button type="button" id="btn-pwa-refresh-later" class="btn btn-secondary btn-sm">Later</button>
        </div>
    `;
    document.body.appendChild(popup);

    const btnRefresh = document.getElementById('btn-pwa-refresh-now');
    const btnLater = document.getElementById('btn-pwa-refresh-later');
    if (btnRefresh) {
        btnRefresh.onclick = () => window.location.reload();
    }
    if (btnLater) {
        btnLater.onclick = () => popup.remove();
    }
}

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'CYBERNOTE_UPDATE_AVAILABLE') {
            showPwaUpdatePopup();
        }
    });

    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then((reg) => {
            console.log('✓ CyberNote Service Worker active:', reg.scope);

            if (reg.waiting && navigator.serviceWorker.controller) {
                showPwaUpdatePopup();
            }

            reg.addEventListener('updatefound', () => {
                const newWorker = reg.installing;
                if (!newWorker) return;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        newWorker.postMessage({ type: 'SKIP_WAITING' });
                        showPwaUpdatePopup();
                    }
                });
            });

            if (navigator.onLine) {
                reg.update().catch(() => {});
            }
            setInterval(() => {
                if (navigator.onLine) reg.update().catch(() => {});
            }, 30 * 60 * 1000);
        }).catch((err) => {
            console.warn('ServiceWorker registration note:', err);
        });
    });
}

// --- Mobile App Download / PWA Install Prompt (Android & Apple iOS) ---
function checkAndShowMobileInstallPrompt() {
    // 1. Detect device platform: Only show on Android or Apple (iOS) mobile devices. NEVER on PC / Desktop.
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isAndroid = /Android/i.test(ua);
    const isMobile = isIOS || isAndroid || (/webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua));

    // If on PC / Desktop, do NOT show the popup
    if (!isMobile) return;

    // 2. Do NOT show if the app is already installed and opened in standalone mode
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches
        || window.navigator.standalone === true
        || document.referrer.includes('android-app://');

    if (isStandalone) return;

    // 2.5 Do NOT show while the mandatory welcome/auth modal is blocking the screen
    const welcomeModal = document.getElementById('welcome-modal');
    if (welcomeModal && (welcomeModal.classList.contains('mandatory-auth-active') || welcomeModal.style.display === 'flex')) {
        return;
    }

    // 3. Do NOT show if the user dismissed recently (within 3 days)
    const dismissedAt = parseInt(localStorage.getItem('cybernote_mobile_install_dismissed') || '0', 10);
    if (Date.now() - dismissedAt < 3 * 24 * 60 * 60 * 1000) return;

    // 4. Show customized popup based on Android vs Apple iOS
    const modal = document.getElementById('mobile-install-popup');
    if (!modal) return;

    const androidView = document.getElementById('android-install-view');
    const iosView = document.getElementById('ios-install-view');
    const badge = document.getElementById('mobile-install-badge');

    if (isIOS) {
        if (badge) badge.textContent = 'Apple iOS';
        if (iosView) iosView.style.display = 'flex';
        if (androidView) androidView.style.display = 'none';
    } else {
        if (badge) badge.textContent = 'Android';
        if (androidView) androidView.style.display = 'flex';
        if (iosView) iosView.style.display = 'none';
    }

    modal.style.display = 'flex';
}

function dismissMobileInstallPrompt() {
    const modal = document.getElementById('mobile-install-popup');
    if (modal) modal.style.display = 'none';
    localStorage.setItem('cybernote_mobile_install_dismissed', Date.now().toString());
}
window.dismissMobileInstallPrompt = dismissMobileInstallPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btnInstall = document.getElementById('btn-install-pwa');
    if (btnInstall) {
        btnInstall.style.display = 'inline-flex';
    }
    // Check if on mobile device to show install popup
    setTimeout(checkAndShowMobileInstallPrompt, 1200);
});

window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    dismissMobileInstallPrompt();
    const btnInstall = document.getElementById('btn-install-pwa');
    if (btnInstall) btnInstall.style.display = 'none';
    showToast('✓ CyberNote successfully installed on your device!');
});

async function triggerPwaInstall() {
    if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
            showToast('Installing CyberNote app... 📱');
            dismissMobileInstallPrompt();
        }
        deferredInstallPrompt = null;
    } else {
        // Fallback for Android browsers if event not captured or already fired
        showToast('To install, tap your browser menu (⋮) and tap "Install app" or "Add to Home screen" 📱', 'info');
    }
}
window.triggerPwaInstall = triggerPwaInstall;
