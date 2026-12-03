const DISCORD_CLIENT_ID = "1546182857364607076";
const TARGET_GUILD_ID = "1545048902032556173";

// Discordログインの確認は、このサーバー(バックエンド)を通す。ブラウザからDiscordのAPIを直接呼ばない
const AUTH_SERVER_URL = "https://auth-login-gvn-apis.onrender.com";
let authChecking = false;

let currentUserData = null;
let currentUserRoles = [];
let isUserJoinedGuild = false;
let currentView = 'home';
let isMobileMenuOpen = false;
let isMobileMenuClosing = false;

function getNewsData() {
    return typeof NEWS_LIST !== 'undefined' ? NEWS_LIST : [];
}

function getRoleDefs() {
    return typeof ROLE_DEFINITIONS !== 'undefined' ? ROLE_DEFINITIONS : {};
}

function getVipLinksData() {
    return typeof VIP_LINKS !== 'undefined' ? VIP_LINKS : [];
}

function getMembersData() {
    return typeof MEMBERS_LIST !== 'undefined' ? MEMBERS_LIST : [];
}

function hasRole(userRoles, roleRule) {
    if (!roleRule) return true;
    if (Array.isArray(roleRule)) {
        return roleRule.some(r => userRoles.includes(r));
    }
    return userRoles.includes(roleRule);
}

function loginWithDiscord() {
    const redirectUri = encodeURIComponent(window.location.origin + window.location.pathname);
    const authUrl = `https://discord.com/oauth2/authorize?client_id=${DISCORD_CLIENT_ID}&redirect_uri=${redirectUri}&response_type=token&scope=identify+guilds+guilds.members.read`;
    window.location.href = authUrl;
}

function logoutDiscord() {
    sessionStorage.removeItem('discord_token');
    currentUserData = null;
    currentUserRoles = [];
    isUserJoinedGuild = false;
    renderApp();
}

// 認証サーバーに、Discordのトークンを確認してもらう(ユーザー情報・サーバー参加・ロールが返る)
// サーバーが眠っていて遅いときのために、25秒待って、だめなら1回やり直す
async function fetchDiscordProfile(token) {
    for (let attempt = 0; attempt < 2; attempt++) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 25000);
        try {
            const res = await fetch(`${AUTH_SERVER_URL}/discord/me`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ discordToken: token, guildId: TARGET_GUILD_ID }),
                signal: ctrl.signal
            });
            clearTimeout(timer);
            if (res.status === 401) return { expired: true };   // トークンの期限切れ
            if (res.ok) {
                const j = await res.json();
                if (j && j.success) return j;
            }
        } catch (e) {
            clearTimeout(timer);
        }
    }
    return { unavailable: true };   // サーバーにつながらない(ログアウト扱いにはしない)
}

async function checkDiscordAuth() {
    const hash = window.location.hash;
    let token = null;

    if (hash && hash.includes('access_token')) {
        const params = new URLSearchParams(hash.substring(1));
        token = params.get('access_token');
        sessionStorage.setItem('discord_token', token);
        history.replaceState(null, null, window.location.origin + window.location.pathname);
    } else {
        token = sessionStorage.getItem('discord_token');
    }

    if (!token) {
        renderApp();
        return;
    }

    authChecking = true;
    renderApp();   // まず画面を出す(サーバーの返事を待たせない。ヘッダーには「確認中…」と出る)
    const result = await fetchDiscordProfile(token);
    authChecking = false;

    if (result.expired) {
        sessionStorage.removeItem('discord_token');
    } else if (result.unavailable) {
        showToast('ログインの確認ができませんでした。少し待って、ページを開き直してください');
    } else {
        currentUserData = result.user;
        currentUserRoles = result.roles || [];
        isUserJoinedGuild = !!result.member;
    }
    renderApp();
}

function navigateToView(viewName, sectionId = null) {
    if (isMobileMenuOpen) {
        animateCloseMobileMenu(() => navigateToViewImpl(viewName, sectionId));
    } else {
        navigateToViewImpl(viewName, sectionId);
    }
}

function navigateToViewImpl(viewName, sectionId = null) {
    currentView = viewName;
    isMobileMenuOpen = false;
    
    if (viewName === 'profile') {
        history.pushState(null, null, '#profile');
        renderApp();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        if (window.location.hash === '#profile') {
            history.pushState(null, null, window.location.pathname);
        }
        renderApp();
        if (sectionId) {
            setTimeout(() => {
                const el = document.getElementById(sectionId);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 50);
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
}

// メニューを閉じるアニメーション(上へスライド)を再生してから処理を実行
function animateCloseMobileMenu(done) {
    const panel = document.querySelector('.mobile-menu-panel');
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isMobileMenuOpen || !panel || reduceMotion) {
        isMobileMenuOpen = false;
        isMobileMenuClosing = false;
        done();
        return;
    }
    if (isMobileMenuClosing) return;

    isMobileMenuClosing = true;
    panel.classList.add('is-closing');

    let finished = false;
    const finish = () => {
        if (finished) return;
        finished = true;
        isMobileMenuClosing = false;
        isMobileMenuOpen = false;
        done();
    };
    panel.addEventListener('animationend', finish, { once: true });
    setTimeout(finish, 400);
}

function toggleMobileMenu() {
    if (isMobileMenuOpen) {
        animateCloseMobileMenu(renderApp);
    } else {
        isMobileMenuOpen = true;
        renderApp();
    }
}

function closeMobileMenu() {
    animateCloseMobileMenu(renderApp);
}

function getStatusBadgesHTML(maxVisible = Infinity) {
    if (!currentUserData) return '';
    
    const roleDefs = getRoleDefs();
    const badgeRoles = currentUserRoles.filter(rId => roleDefs[rId] && roleDefs[rId].type === 'badge');

    if (badgeRoles.length > 0) {
        const visible = badgeRoles.slice(0, maxVisible);
        const hiddenCount = badgeRoles.length - visible.length;
        const html = visible.map(rId => {
            const def = roleDefs[rId];
            return `<span class="text-[10px] leading-none px-2 py-1 rounded font-bold border whitespace-nowrap" style="background-color: ${def.color}15; color: ${def.color}; border-color: ${def.color}40;">${def.name}</span>`;
        }).join('');
        const more = hiddenCount > 0
            ? `<span class="text-[10px] leading-none px-2 py-1 rounded font-bold border whitespace-nowrap bg-slate-800 text-slate-300 border-slate-700" title="${badgeRoles.slice(maxVisible).map(rId => roleDefs[rId].name).join(', ')}">+${hiddenCount}</span>`
            : '';
        return html + more;
    }

    if (!isUserJoinedGuild) {
        return '<span class="text-[10px] leading-none bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-1 rounded font-medium whitespace-nowrap">未参加</span>';
    }

    return '<span class="text-[10px] leading-none bg-slate-800 text-slate-400 border border-slate-700 px-2 py-1 rounded font-medium whitespace-nowrap">一般</span>';
}

function renderHeader() {
    const avatarUrl = currentUserData && currentUserData.avatar 
        ? `https://cdn.discordapp.com/avatars/${currentUserData.id}/${currentUserData.avatar}.png` 
        : 'https://cdn.discordapp.com/embed/avatars/0.png';

    const authArea = currentUserData ? `
        <div class="flex items-center space-x-2.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-full cursor-pointer hover:border-slate-700 transition" onclick="navigateToView('profile')">
            <img src="${avatarUrl}" alt="${currentUserData.username}" class="w-7 h-7 rounded-full border border-slate-700">
            <span class="text-xs font-bold text-white">${currentUserData.global_name || currentUserData.username}</span>
            <div class="flex items-center gap-1">${getStatusBadgesHTML(2)}</div>
            <button onclick="event.stopPropagation(); logoutDiscord();" class="text-slate-500 hover:text-rose-400 text-xs ml-1 transition" title="ログアウト">
                <i class="fas fa-sign-out-alt"></i>
            </button>
        </div>
    ` : authChecking ? `
        <span class="text-xs text-slate-400 px-4 py-2">確認中…</span>
    ` : `
        <button onclick="loginWithDiscord()" class="flex items-center space-x-2 bg-discord hover:bg-discord-hover text-white px-4 py-2 rounded-lg font-semibold text-xs transition shadow-md shadow-indigo-500/20">
            <i class="fab fa-discord text-base"></i>
            <span>Discordでログイン</span>
        </button>
    `;

    return `
        <header class="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center space-x-3 cursor-pointer" onclick="navigateToView('home')">
                        <img src="https://raw.githubusercontent.com/GVN-Team/icons./refs/heads/icons/058ED449-2810-4F2A-929D-781F35B2C9D4.png" alt="GVN ORG" class="w-9 h-9 rounded-lg object-cover shadow-lg shadow-blue-500/20">
                        <span class="text-xl font-extrabold tracking-wider text-white">GVN ORG</span>
                    </div>

                    <nav class="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <button onclick="navigateToView('home')" class="text-slate-400 hover:text-white transition">HOME</button>
                        <button onclick="navigateToView('profile')" class="text-slate-400 hover:text-white transition">PROFILE</button>
                        <button onclick="navigateToView('home', 'about')" class="text-slate-400 hover:text-white transition">ABOUT</button>
                        <button onclick="navigateToView('home', 'members')" class="text-slate-400 hover:text-white transition">MEMBERS</button>
                        <button onclick="navigateToView('home', 'community')" class="text-slate-400 hover:text-white transition">COMMUNITY</button>
                        <button onclick="navigateToView('home', 'news')" class="text-slate-400 hover:text-white transition">NEWS</button>
                        <button onclick="navigateToView('home', 'vip-section')" class="text-slate-400 hover:text-white transition">VIP</button>

                        <a href="https://discord.gg/E5NfgyDM3M" target="_blank" rel="noopener noreferrer" class="text-slate-400 hover:text-discord transition flex items-center space-x-1">
                            <i class="fab fa-discord text-lg"></i>
                            <span class="text-xs">サーバー</span>
                        </a>

                        <div>${authArea}</div>
                    </nav>

                    <div class="md:hidden flex items-center space-x-3">
                        <button onclick="toggleMobileMenu()" class="text-slate-400 hover:text-white focus:outline-none p-2">
                            <i class="fas fa-bars text-xl"></i>
                        </button>
                    </div>
                </div>
            </div>

            ${renderMobileMenu()}
        </header>
    `;
}

function renderMobileMenu() {
    if (!isMobileMenuOpen) return '';

    const authAreaMobile = currentUserData ? `
        <div class="bg-slate-950 border border-slate-800 p-3 rounded-xl cursor-pointer space-y-3" onclick="navigateToView('profile')">
            <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0 flex-1">
                    <img src="${currentUserData.avatar ? `https://cdn.discordapp.com/avatars/${currentUserData.id}/${currentUserData.avatar}.png` : 'https://cdn.discordapp.com/embed/avatars/0.png'}" class="w-9 h-9 rounded-full border border-slate-700 shrink-0">
                    <span class="text-sm font-bold text-white truncate">${currentUserData.global_name || currentUserData.username}</span>
                </div>
                <button onclick="event.stopPropagation(); logoutDiscord();" class="shrink-0 text-rose-400 hover:text-rose-300 text-xs px-2 py-1 bg-rose-500/10 rounded border border-rose-500/20">
                    ログアウト
                </button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">${getStatusBadgesHTML(4)}</div>
        </div>
    ` : authChecking ? `
        <span class="block text-center text-xs text-slate-400 py-2.5">確認中…</span>
    ` : `
        <button onclick="loginWithDiscord()" class="w-full flex items-center justify-center space-x-2 bg-discord hover:bg-discord-hover text-white px-4 py-2.5 rounded-lg font-semibold text-xs transition">
            <i class="fab fa-discord text-base"></i>
            <span>Discordでログイン</span>
        </button>
    `;

    return `
        <div class="mobile-menu-panel md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 shadow-2xl shadow-black/50 px-4 pt-3 pb-5 space-y-3 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <button onclick="navigateToView('home')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">HOME</button>
            <button onclick="navigateToView('profile')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">PROFILE</button>
            <button onclick="navigateToView('home', 'about')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">ABOUT</button>
            <button onclick="navigateToView('home', 'members')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">MEMBERS</button>
            <button onclick="navigateToView('home', 'community')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">COMMUNITY</button>
            <button onclick="navigateToView('home', 'news')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">NEWS</button>
            <button onclick="navigateToView('home', 'vip-section')" class="block w-full text-left py-1.5 text-slate-300 hover:text-white font-medium">VIP</button>

            <div class="pt-2 border-t border-slate-800 space-y-2">
                <a href="https://discord.gg/E5NfgyDM3M" target="_blank" rel="noopener noreferrer" class="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2.5 rounded-lg font-semibold text-xs transition border border-slate-700">
                    <i class="fab fa-discord text-base"></i>
                    <span>Discordサーバーに参加</span>
                </a>
                ${authAreaMobile}
            </div>
        </div>
    `;
}

function renderHomeView() {
    const newsList = getNewsData();
    const vipLinks = getVipLinksData();

    const visibleVipLinks = vipLinks.filter(link => hasRole(currentUserRoles, link.requiredRole));

    const newsHtml = newsList.length > 0 ? newsList.map(item => `
        <div class="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div class="flex items-center space-x-4">
                <time class="text-xs font-mono text-slate-500">${item.date}</time>
                ${isRecentNews(item.date) ? '<span class="new-badge">NEW</span>' : ''}
                <span class="text-xs font-semibold px-2.5 py-0.5 bg-blue-500/10 text-accent rounded border border-blue-500/20">${item.category}</span>
            </div>
            <div class="sm:flex-1 min-w-0">
                <p class="text-slate-300 text-sm">${item.content}</p>
                ${renderNewsFiles(item.files)}
            </div>
        </div>
    `).join('') : '<p class="text-center text-slate-500 text-sm">お知らせはありません。</p>';

    const vipHtml = visibleVipLinks.length > 0 ? visibleVipLinks.map(link => `
        <div class="bg-slate-900/90 p-6 rounded-2xl border border-amber-500/30 shadow-lg shadow-amber-500/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="flex items-center space-x-4">
                <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                    <i class="fas fa-crown text-lg"></i>
                </div>
                <div>
                    <h4 class="text-base font-bold text-white">${link.title}</h4>
                    <p class="text-slate-400 text-xs mt-0.5">${link.description}</p>
                </div>
            </div>
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-6 py-2.5 rounded-xl transition shadow-md">
                <span>サイトへ移動</span>
                <i class="fas fa-external-link-alt text-xs"></i>
            </a>
        </div>
    `).join('') : `
        <div class="text-center py-8 bg-slate-900/50 rounded-2xl border border-slate-800">
            <p class="text-slate-400 text-sm">${currentUserData ? '利用可能なVIPコンテンツがありません。' : 'VIPコンテンツを閲覧するにはログインが必要です。'}</p>
        </div>
    `;

    return `
        <div>
            <section class="relative py-28 md:py-40 overflow-hidden border-b border-slate-800">
                <div class="absolute inset-0 opacity-20 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
                <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <span class="inline-block px-4 py-1.5 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-accent mb-6 border border-blue-500/20">
                        OFFICIAL WEBSITE
                    </span>
                    <h1 class="text-5xl sm:text-7xl font-black tracking-tight mb-8 text-white">GVN ORG</h1>
                    <p class="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        革新的なアイデアと独自のビジョンで、新しい価値を創造するクリエイティブ・グループ。
                    </p>
                    <div class="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                        <button onclick="navigateToView('home', 'about')" class="bg-accent hover:bg-blue-600 text-white font-semibold px-8 py-3.5 rounded-lg shadow-lg shadow-blue-500/25 transition transform hover:-translate-y-0.5">
                            グループについて
                        </button>
                        <a href="https://discord.gg/E5NfgyDM3M" target="_blank" rel="noopener noreferrer" class="bg-discord hover:bg-discord-hover text-white font-semibold px-8 py-3.5 rounded-lg shadow-lg shadow-indigo-500/25 transition flex items-center justify-center space-x-2">
                            <i class="fab fa-discord text-lg"></i>
                            <span>Discord サーバーに参加</span>
                        </a>
                    </div>
                </div>
            </section>

            <section id="about" class="py-24 bg-slate-900/50">
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="text-xs font-bold text-accent tracking-widest uppercase mb-2">Philosophy</h2>
                        <h3 class="text-3xl font-extrabold text-white">ABOUT GVN ORG</h3>
                        <div class="w-10 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div class="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition">
                            <div class="w-12 h-12 rounded-xl bg-blue-500/10 text-accent flex items-center justify-center text-xl mb-6">
                                <i class="fas fa-lightbulb"></i>
                            </div>
                            <h4 class="text-lg font-bold text-white mb-3">Vision</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">
                                枠にとらわれない自由な発想で、新しい視点や作品を提供し続けます。
                            </p>
                        </div>
                        <div class="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition">
                            <div class="w-12 h-12 rounded-xl bg-blue-500/10 text-accent flex items-center justify-center text-xl mb-6">
                                <i class="fas fa-layer-group"></i>
                            </div>
                            <h4 class="text-lg font-bold text-white mb-3">Activity</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">
                                多岐にわたる分野でのプロジェクト企画、制作、発信を積極的に行っています。
                            </p>
                        </div>
                        <div class="p-8 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition">
                            <div class="w-12 h-12 rounded-xl bg-blue-500/10 text-accent flex items-center justify-center text-xl mb-6">
                                <i class="fas fa-shield-halved"></i>
                            </div>
                            <h4 class="text-lg font-bold text-white mb-3">Community</h4>
                            <p class="text-slate-400 text-sm leading-relaxed">
                                信頼できるメンバー同士で強固なネットワークを形成し、クオリティを高め合います。
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="members" class="py-24 bg-slate-950 border-t border-slate-900">
                <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="text-xs font-bold text-accent tracking-widest uppercase mb-2">Team</h2>
                        <h3 class="text-3xl font-extrabold text-white">MEMBERS</h3>
                        <div class="w-10 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        ${getMembersData().map(member => `
                        <div class="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex items-center space-x-4">
                            <div class="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 text-2xl flex-shrink-0 overflow-hidden">
                                ${member.avatar
                                    ? `<img src="${member.avatar}" alt="${member.name}" class="w-full h-full object-cover">`
                                    : `<i class="fas fa-user"></i>`
                                }
                            </div>
                            <div>
                                <span class="text-xs font-mono text-accent">${member.label || ''}</span>
                                <h4 class="text-lg font-bold text-white mt-0.5">${member.name || ''}</h4>
                                <p class="text-slate-400 text-xs mt-1">${member.role || ''}</p>
                            </div>
                        </div>
                        `).join('')}
                    </div>
                </div>
            </section>

            <section id="community" class="py-24 bg-slate-900/40 border-t border-slate-900">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
                        <div class="absolute -right-10 -bottom-10 opacity-10 text-white text-9xl">
                            <i class="fab fa-discord"></i>
                        </div>
                        <div class="relative z-10">
                            <span class="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold bg-discord/20 text-indigo-300 border border-discord/30 mb-4">
                                DISCORD COMMUNITY
                            </span>
                            <h3 class="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                                GVN ORG コミュニティに参加しよう
                            </h3>
                            <p class="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                                メンバー同士の交流や最新ニュースの配信を行っている公式Discordサーバーです。以下のボタンから直接参加できます。
                            </p>
                            <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
                                <a href="https://discord.gg/E5NfgyDM3M" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-discord hover:bg-discord-hover text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/30 transition transform hover:scale-105">
                                    <i class="fab fa-discord text-xl"></i>
                                    <span>Discord サーバーに参加する</span>
                                </a>
                                <button onclick="loginWithDiscord()" class="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-slate-800 hover:bg-slate-700 text-white font-bold px-8 py-4 rounded-xl border border-slate-700 transition">
                                    <i class="fas fa-sign-in-alt text-lg"></i>
                                    <span>Discordでログイン</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="news" class="py-24 bg-slate-950 border-t border-slate-900">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-16">
                        <h2 class="text-xs font-bold text-accent tracking-widest uppercase mb-2">Updates</h2>
                        <h3 class="text-3xl font-extrabold text-white">LATEST NEWS</h3>
                        <div class="w-10 h-1 bg-accent mx-auto mt-4 rounded-full"></div>
                    </div>
                    <div class="space-y-4">
                        ${newsHtml}
                    </div>
                </div>
            </section>

            <section id="vip-section" class="py-16 bg-gradient-to-b from-slate-950 to-slate-900 border-t border-amber-500/20">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="text-center mb-10">
                        <h2 class="text-xs font-bold text-amber-400 tracking-widest uppercase mb-2">VIP Exclusive</h2>
                        <h3 class="text-2xl font-extrabold text-white">VIP 特典コンテンツ</h3>
                        <div class="w-10 h-1 bg-amber-400 mx-auto mt-3 rounded-full"></div>
                    </div>

                    <div class="space-y-4">
                        ${vipHtml}
                    </div>
                </div>
            </section>
        </div>
    `;
}

function renderProfileView() {
    if (!currentUserData) {
        return `
            <div class="py-12 md:py-20">
                <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button onclick="navigateToView('home')" class="inline-flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition text-sm">
                        <i class="fas fa-arrow-left"></i>
                        <span>ホームへ戻る</span>
                    </button>

                    <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
                        <div class="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
                        <div class="px-6 sm:px-10 pb-10 relative">
                            <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-8 gap-4">
                                <div class="flex items-end space-x-5">
                                    <div class="w-28 h-28 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-slate-600 text-4xl shadow-xl">
                                        <i class="fas fa-user"></i>
                                    </div>
                                    <div class="mb-2">
                                        <h2 class="text-2xl font-bold text-white">ゲスト ユーザー</h2>
                                        <p class="text-xs text-slate-400">未ログイン</p>
                                    </div>
                                </div>
                                <button onclick="loginWithDiscord()" class="bg-discord hover:bg-discord-hover text-white px-6 py-3 rounded-xl font-bold text-sm transition shadow-lg shadow-indigo-500/20 flex items-center justify-center space-x-2">
                                    <i class="fab fa-discord text-lg"></i>
                                    <span>Discordでログイン</span>
                                </button>
                            </div>

                            <div class="p-6 bg-slate-950/60 rounded-2xl border border-slate-800/80 text-center text-slate-400 text-sm">
                                Discordアカウントでログインすると、ユーザー情報や所属しているDiscordサーバーのロールを表示できます。
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    const avatarUrl = currentUserData.avatar 
        ? `https://cdn.discordapp.com/avatars/${currentUserData.id}/${currentUserData.avatar}.png` 
        : 'https://cdn.discordapp.com/embed/avatars/0.png';

    const roleDefs = getRoleDefs();

    const rolesBadgesHtml = currentUserRoles.length > 0
        ? currentUserRoles.map(rId => {
            const def = roleDefs[rId];
            if (def) {
                return `
                    <span class="px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center space-x-1.5" style="background-color: ${def.color}15; color: ${def.color}; border-color: ${def.color}40;">
                        <i class="fas fa-shield-alt text-[10px] opacity-70"></i>
                        <span>${def.name}</span>
                    </span>
                `;
            }
            return `
                <span class="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 text-slate-400 border border-slate-800 flex items-center space-x-1">
                    <i class="fas fa-tag text-[10px] opacity-60"></i>
                    <span>${rId}</span>
                </span>
            `;
        }).join('')
        : '<span class="text-xs text-slate-500">所持している対象ロールはありません。</span>';

    return `
        <div class="py-12 md:py-20">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <button onclick="navigateToView('home')" class="inline-flex items-center space-x-2 text-slate-400 hover:text-white mb-8 transition text-sm">
                    <i class="fas fa-arrow-left"></i>
                    <span>ホームへ戻る</span>
                </button>

                <div class="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
                    <div class="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
                    
                    <div class="px-6 sm:px-10 pb-10 relative">
                        <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-8 gap-4">
                            <div class="flex items-end space-x-5">
                                <img src="${avatarUrl}" class="w-28 h-28 rounded-full border-4 border-slate-900 shadow-xl bg-slate-800">
                                <div class="mb-2">
                                    <div class="flex items-center space-x-3 mb-1">
                                        <h2 class="text-2xl font-black text-white">${currentUserData.global_name || currentUserData.username}</h2>
                                    </div>
                                    <p class="text-xs text-slate-400 font-mono flex items-center gap-2">
                                        <span>ID: ${currentUserData.id}</span>
                                        <button onclick="copyText('${currentUserData.id}', 'IDをコピーしました')" class="text-slate-500 hover:text-white transition" title="IDをコピー"><i class="far fa-copy"></i></button>
                                    </p>
                                </div>
                            </div>
                            <div class="flex items-center space-x-3">
                                <button onclick="logoutDiscord()" class="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5">
                                    <i class="fas fa-sign-out-alt"></i>
                                    <span>ログアウト</span>
                                </button>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80 space-y-4">
                                <h3 class="text-xs font-bold text-accent tracking-widest uppercase flex items-center space-x-2">
                                    <i class="fas fa-shield-alt"></i>
                                    <span>アカウントステータス</span>
                                </h3>
                                <div class="space-y-3 text-xs">
                                    <div class="flex justify-between py-2 border-b border-slate-800/60">
                                        <span class="text-slate-400">GVN ORG サーバー参加:</span>
                                        <span class="font-bold ${isUserJoinedGuild ? 'text-emerald-400' : 'text-amber-400'}">
                                            ${isUserJoinedGuild ? '参加済み' : '未参加'}
                                        </span>
                                    </div>
                                    <div class="flex justify-between py-2 border-b border-slate-800/60">
                                        <span class="text-slate-400">ユーザー識別子:</span>
                                        <span class="font-mono text-slate-300">${currentUserData.username}</span>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80 space-y-4">
                                <h3 class="text-xs font-bold text-accent tracking-widest uppercase flex items-center space-x-2">
                                    <i class="fas fa-tags"></i>
                                    <span>所持しているロール</span>
                                </h3>
                                <div class="flex flex-wrap gap-2">
                                    ${rolesBadgesHtml}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderFooter() {
    return `
        <footer class="bg-slate-950 py-12 border-t border-slate-900 text-slate-500 text-sm mt-auto">
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div class="flex items-center space-x-2">
                    <img src="https://raw.githubusercontent.com/GVN-Team/icons./refs/heads/icons/058ED449-2810-4F2A-929D-781F35B2C9D4.png" alt="GVN ORG" class="w-6 h-6 rounded object-cover">
                    <span class="text-white font-bold tracking-wider">GVN ORG</span>
                </div>
                <div class="flex flex-col sm:flex-row items-center gap-3">
                    <button onclick="shareSite()" class="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-full transition">
                        <i class="fas fa-share-alt"></i><span>サイトを共有</span>
                    </button>
                    <p class="text-xs">&copy; 2026 GVN ORG. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
}

function renderApp() {
    const app = document.getElementById('app');
    if (!app) return;

    const mainContent = currentView === 'profile' ? renderProfileView() : renderHomeView();

    app.innerHTML = `
        ${renderHeader()}
        <main class="flex-grow">
            ${mainContent}
        </main>
        ${renderFooter()}
    `;
}

window.onload = function() {
    if (window.location.hash === '#profile') {
        currentView = 'profile';
    } else {
        currentView = 'home';
    }
    checkDiscordAuth();
};


// ===== 追加機能 =====

// 14日以内のお知らせに NEW を表示 (日付形式: 2026.09.18)
// ---- お知らせの添付ファイル(news_config.js の files: [{ name, url }]) ----
function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// javascript: などの危険なURLは使わない
function safeFileUrl(url) {
    const u = String(url == null ? '' : url).trim();
    if (!u || /^(javascript|data|vbscript):/i.test(u)) return '';
    return u;
}

function fileIconClass(name) {
    const m = /\.([A-Za-z0-9]+)(\?.*)?$/.exec(String(name || ''));
    const e = m ? m[1].toLowerCase() : '';
    if (e === 'pdf') return 'fa-file-pdf';
    if (/^(zip|rar|7z|gz|tar)$/.test(e)) return 'fa-file-zipper';
    if (/^(png|jpe?g|gif|webp|svg|heic)$/.test(e)) return 'fa-file-image';
    if (/^(mp4|mov|webm|mkv)$/.test(e)) return 'fa-file-video';
    if (/^(mp3|wav|m4a|ogg)$/.test(e)) return 'fa-file-audio';
    if (/^(docx?)$/.test(e)) return 'fa-file-word';
    if (/^(xlsx?|csv)$/.test(e)) return 'fa-file-excel';
    if (/^(pptx?)$/.test(e)) return 'fa-file-powerpoint';
    if (/^(txt|md)$/.test(e)) return 'fa-file-lines';
    return 'fa-file';
}

function renderNewsFiles(files) {
    if (!Array.isArray(files)) return '';
    const chips = files.map(f => {
        const url = safeFileUrl(f && f.url);
        if (!url) return '';
        const name = (f.name && String(f.name).trim()) || decodeURIComponent(url.split('?')[0].split('/').pop() || '') || 'ファイル';
        return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" class="news-file inline-flex items-center gap-2 max-w-full px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 transition">
            <i class="fas ${fileIconClass(name)} text-accent"></i><span class="truncate">${escapeHtml(name)}</span><i class="fas fa-download text-slate-500 text-[10px]"></i>
        </a>`;
    }).filter(Boolean);
    return chips.length ? `<div class="flex flex-wrap gap-2 mt-3">${chips.join('')}</div>` : '';
}

function isRecentNews(dateStr, days = 14) {
    const d = new Date(String(dateStr).replace(/\./g, '-'));
    if (isNaN(d)) return false;
    return (Date.now() - d.getTime()) / 86400000 <= days;
}

// トースト通知
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
}

// クリップボードにコピー
async function copyText(text, message = 'コピーしました') {
    try {
        await navigator.clipboard.writeText(text);
    } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
    }
    showToast(message);
}

// サイト共有 (対応端末は共有シート、非対応はURLコピー)
async function shareSite() {
    const url = location.origin + location.pathname;
    if (navigator.share) {
        try { await navigator.share({ title: 'GVN ORG', url }); return; } catch (e) { return; }
    }
    copyText(url, 'サイトのリンクをコピーしました');
}

// スクロール連動: 進捗バー + トップへ戻るボタン
function setupScrollUI() {
    if (document.getElementById('scroll-progress')) return;

    const bar = document.createElement('div');
    bar.id = 'scroll-progress';
    document.body.appendChild(bar);

    const topBtn = document.createElement('button');
    topBtn.id = 'back-to-top';
    topBtn.setAttribute('aria-label', 'ページの先頭へ');
    topBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    topBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(topBtn);

    const update = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const y = window.scrollY;
        bar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
        topBtn.classList.toggle('show', y > 400);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

// セクションのスクロール表示アニメーション
function setupReveal() {
    const targets = document.querySelectorAll('main section');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('reveal-in');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.08 });
    targets.forEach((el, i) => {
        // ヒーロー・既に表示範囲内/通過済みのセクションは即表示(メニュー開閉の再描画で消えないように)
        if (i === 0 || el.getBoundingClientRect().top < window.innerHeight) return;
        el.classList.add('reveal');
        io.observe(el);
    });
}

// renderApp 後に追加機能を初期化
(function () {
    const baseRender = renderApp;
    renderApp = function () {
        baseRender();
        setupScrollUI();
        setupReveal();
    };
})();
