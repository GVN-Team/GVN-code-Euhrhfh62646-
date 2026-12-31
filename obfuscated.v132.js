const APP_LAYOUT_HTML = String.raw`
        <div id="loginScreen" class="min-h-screen flex items-center justify-center p-6 bg-brandBg flex-col z-50 relative">
        <div class="w-full max-w-sm bg-brandSurface p-8 sm:p-10 rounded-theme border border-brandBorder theme-shadow relative overflow-hidden transition-all duration-300">
            
            <h2 class="text-5xl text-brandAccent mb-8 sm:mb-10 flex justify-center tracking-[0.1em]">
                <span style="font-family: 'Bebas Neue', sans-serif; transform: scaleY(1.15); transform-origin: bottom;">LOGIN</span>
            </h2>
            
            <form id="loginForm" onsubmit="event.preventDefault(); if (typeof handleLogin === 'function') { handleLogin(event); } else { document.getElementById('loginError').classList.remove('hidden'); document.getElementById('loginError').classList.add('flex'); document.getElementById('loginErrorMsg').textContent = '読み込み中です。数秒待ってからもう一度お試しください'; } return false;" class="space-y-6 sm:space-y-8">
                <div class="relative">
                    <input type="text" id="userId" required placeholder=" " class="floating-input w-full bg-transparent border-b border-brandBorder py-2.5 text-brandText focus:border-brandAccent outline-none transition-all text-base">
                    <label class="floating-label absolute left-0 top-2.5 text-brandMuted pointer-events-none text-sm">Username</label>
                </div>
                <div class="relative">
                    <input type="password" id="userPwd" required placeholder=" " class="floating-input w-full bg-transparent border-b border-brandBorder py-2.5 text-brandText focus:border-brandAccent outline-none transition-all text-base">
                    <label class="floating-label absolute left-0 top-2.5 text-brandMuted pointer-events-none text-sm">Password</label>
                </div>
                
                                <div class="pt-2 flex flex-col gap-3.5" id="loginBtnContainer">
                    <button type="submit" class="w-full bg-brandAccent hover:bg-brandAccentHover text-white h-12 rounded-full font-bold transition-all shadow-lg uppercase tracking-widest text-sm active:scale-95 flex items-center justify-center">
                        Sign in
                    </button>

                                        <button type="button" onclick="if (typeof loginWithDiscord === 'function') { loginWithDiscord(); } else { document.getElementById('loginError').classList.remove('hidden'); document.getElementById('loginError').classList.add('flex'); document.getElementById('loginErrorMsg').textContent = '読み込み中です。数秒待ってからもう一度お試しください'; }" class="w-full bg-[#5865F2] hover:bg-[#4752C4] text-white h-12 px-4 rounded-full font-bold transition-all shadow-lg flex items-center justify-center gap-2.5 text-sm active:scale-95">
                        <svg class="w-5 h-5 fill-current flex-shrink-0" viewBox="0 0 127.14 96.36">
                            <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,45.91,53.87,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,45.91,96.11,53,91.08,65.69,84.69,65.69Z"/>
                        </svg>
                        <span>Discordでログイン</span>
                    </button>
                                        <button type="button" id="chatterLoginBtn" style="background:#ffffff;color:#111827;" onclick="if (typeof loginWithChatter === 'function') { loginWithChatter(); } else { document.getElementById('loginError').classList.remove('hidden'); document.getElementById('loginError').classList.add('flex'); document.getElementById('loginErrorMsg').textContent = '読み込み中です。数秒待ってからもう一度お試しください'; }" class="w-full  hover:opacity-90 text-white h-12 px-4 rounded-full font-bold transition-all shadow-lg flex items-center justify-center gap-2.5 text-sm active:scale-95">
<img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiB2aWV3Qm94PSI0NC44IDQ1IDU1MC40IDU1MC40Ij48dGl0bGU+Q2hhdHRlcjwvdGl0bGU+PHBhdGggZD0iTTIxNy43NyA1MTkuMzhMNzAuNTYgNTY5LjAzTDEyMS43IDQyMy44NEEyMzguNDkgMjM4LjQ5IDAgMSAxIDIxNy43NyA1MTkuMzhaIiBmaWxsPSJub25lIiBzdHJva2U9IiMwNTdlNjkiIHN0cm9rZS13aWR0aD0iNTEuNDIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjwvc3ZnPgo=" alt="" class="w-5 h-5 flex-shrink-0" style="box-sizing:border-box;padding:1.05px;">
<span>Chatterでログイン</span>
</button>
                </div>
            </form>

            <div id="loadingArea" class="hidden flex-col items-center justify-center mt-6 pt-4">
                <div class="gauge mb-4"><div class="gauge-bar"></div></div>
                                <div id="loadingTextContainer" class="flex items-center justify-center text-brandAccent text-xs font-bold tracking-wide font-mono h-6 text-center w-full">
                    <span id="loadingMsg">サーバー状況を確認しています</span>
                    <span id="loadingDots" class="w-4 text-left inline-block"></span>
                </div>
            </div>

            <div id="loginError" class="hidden items-center justify-center gap-2 text-red-500 bg-red-950/30 border border-red-900 py-3 px-4 rounded-xl mt-6">
                <i data-lucide="alert-circle" class="w-5 h-5 flex-shrink-0"></i>
                <span id="loginErrorMsg" class="text-xs font-bold tracking-normal leading-relaxed break-all">認証に失敗しました</span>
            </div>
        </div>
    </div>

        <div id="mainContent" class="hidden flex-col w-full min-h-screen">
        
        <header id="mainHeader" class="w-full bg-brandHeader border-b border-brandBorder py-3 px-3 sm:px-6 md:px-10 flex items-center justify-between gap-3 shadow-md z-40 transition-all duration-500 select-none">
            
            <div class="flex items-center flex-shrink-0">
                <button onclick="openSettings()" class="p-2.5 text-brandMuted hover:text-brandAccent hover:bg-brandSurface rounded-full transition-all active:scale-90 min-w-[44px] min-h-[44px] flex items-center justify-center" title="UI・プレイヤー設定">
                    <i data-lucide="settings" class="w-6 h-6"></i>
                </button>
            </div>

            <div class="flex-1 min-w-0 overflow-x-auto no-scrollbar py-1" id="externalLinksContainer">
                <div class="flex items-center gap-2.5" id="linksList"></div>
            </div>
            
            <div class="flex items-center gap-3 flex-shrink-0">
                <div class="text-right hidden sm:block">
                    <p class="text-[10px] text-brandMuted">Welcome,</p>
                    <p id="headerUsername" class="text-xs font-bold text-brandAccent tracking-wide">User</p>
                </div>

                                <div class="relative">
                    <div id="userMenuBtn" onclick="toggleUserMenu(event)" class="cursor-pointer w-10 h-10 rounded-full bg-brandSurface border border-brandBorder flex items-center justify-center text-brandMuted shadow-inner overflow-hidden hover:border-brandAccent transition-colors">
                        <i data-lucide="user" class="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none"></i>
                    </div>
                    
                    <div id="userMenuDropdown" class="hidden absolute right-0 top-full mt-3 w-48 bg-brandSurface border border-brandBorder rounded-xl shadow-2xl py-2 z-50 origin-top-right">
                        <a href="javascript:void(0)" onclick="closeUserMenu(); openMyPage();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="layout-dashboard" class="w-4 h-4 text-brandMuted"></i> マイページ</a>
                        <a href="javascript:void(0)" onclick="closeUserMenu(); openHistoryModal();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="history" class="w-4 h-4 text-brandMuted"></i> 視聴履歴</a>
                        <a href="javascript:void(0)" onclick="closeUserMenu(); openFavoritesModal();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="heart" class="w-4 h-4 text-brandMuted"></i> お気に入り</a>
                        <a href="javascript:void(0)" onclick="closeUserMenu(); openSavesModal();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="bookmark" class="w-4 h-4 text-brandMuted"></i> あとで見る</a>
                        <a href="javascript:void(0)" onclick="closeUserMenu(); openNotificationSettingsModal();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="bell" class="w-4 h-4 text-brandMuted"></i> 通知設定</a>
                        <a href="javascript:void(0)" onclick="closeUserMenu(); showShortcutsModal();" class="block px-4 py-3 text-xs font-bold text-brandText hover:bg-brandBg transition-colors flex items-center gap-2.5"><i data-lucide="keyboard" class="w-4 h-4 text-brandMuted"></i> ショートカット</a>
                        
                        <hr class="border-brandBorder my-2 opacity-50">
                        
                        <button onclick="logout()" class="w-full text-left px-4 py-3 text-xs font-bold text-red-500 hover:bg-red-950/30 transition-colors flex items-center gap-2.5"><i data-lucide="log-out" class="w-4 h-4"></i> ログアウト</button>
                    </div>
                </div>
            </div>
        </header>

                <div id="mainLayoutGrid" class="max-w-6xl w-full mx-auto p-3 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 flex-grow mt-2 sm:mt-4 transition-all duration-300">
            
                        <div id="playerColumn" class="lg:col-span-2 space-y-5 sm:space-y-6 transition-all duration-300">
                <div id="videoContainer" class="relative w-full aspect-video bg-black rounded-theme overflow-hidden shadow-2xl border border-brandBorder group transition-all duration-300">
                    
                                        <div id="playerHost" class="w-full h-full" style="display:block;"></div>

                                        <div id="imageViewer" class="absolute inset-0 z-[25] hidden bg-black flex-col overflow-hidden">
                                                <div id="imageTrack" class="flex w-full h-full transition-transform duration-300 ease-out touch-pan-y">
                                                    </div>
                        
                                                <button id="prevImgBtn" onclick="prevImage(event)" class="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0 z-30 shadow-lg">
                            <i data-lucide="chevron-left" class="w-5 h-5 sm:w-6 sm:h-6"></i>
                        </button>
                        <button id="nextImgBtn" onclick="nextImage(event)" class="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 bg-black/60 hover:bg-black/80 text-white rounded-full transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0 z-30 shadow-lg">
                            <i data-lucide="chevron-right" class="w-5 h-5 sm:w-6 sm:h-6"></i>
                        </button>
                        
                                                <button type="button" id="imgFsBtn" onclick="event.stopPropagation(); document.getElementById('fullscreenBtn').click()" class="img-top-btn absolute w-11 h-11 rounded-full bg-black/60 text-white text-xl z-30 border border-white/10 flex items-center justify-center" style="left:12px" aria-label="全画面">⛶</button>
                        <button type="button" onclick="event.stopPropagation(); setImgAuto()" class="img-top-btn absolute w-11 h-11 rounded-full bg-black/60 text-white text-xl z-30 border border-white/10 flex items-center justify-center" style="left:64px" aria-label="自動送りの設定"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg></button>
                        <div id="imgAutoMenu" class="img-top-btn absolute hidden z-30 p-2 rounded-xl bg-black/85 border border-white/10 text-white" style="left:12px; margin-top:52px"><div class="text-[11px] mb-1">自動でページを送る</div><div class="flex gap-1"><button type="button" data-sec="0" class="tool-chip" onclick="event.stopPropagation(); setImgAuto(0)">オフ</button><button type="button" data-sec="3" class="tool-chip" onclick="event.stopPropagation(); setImgAuto(3)">3秒</button><button type="button" data-sec="5" class="tool-chip" onclick="event.stopPropagation(); setImgAuto(5)">5秒</button><button type="button" data-sec="10" class="tool-chip" onclick="event.stopPropagation(); setImgAuto(10)">10秒</button></div><div class="text-[11px] mt-2 mb-1">操作をやめてから点を消す</div><div class="flex gap-1"><button type="button" data-hide="0" class="tool-chip" onclick="event.stopPropagation(); setDotHide(0)">常に表示</button><button type="button" data-hide="2" class="tool-chip" onclick="event.stopPropagation(); setDotHide(2)">2秒</button><button type="button" data-hide="3" class="tool-chip" onclick="event.stopPropagation(); setDotHide(3)">3秒</button><button type="button" data-hide="5" class="tool-chip" onclick="event.stopPropagation(); setDotHide(5)">5秒</button></div></div>

                        <div id="imageIndicators" class="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-30"></div>
                        
                                                <div class="absolute top-4 right-4 bg-black/60 backdrop-blur text-white text-xs font-mono px-3 py-1.5 rounded-full z-30 shadow-lg border border-white/10">
                            <span id="currentImgNum">1</span> / <span id="totalImgNum">1</span>
                        </div>
                    </div>

                                        <div id="touchGestureOverlay" class="absolute inset-0 z-20 flex pointer-events-auto">
                        <div id="leftTapZone" class="w-1/2 h-full relative flex items-center justify-center">
                            <div id="leftRipple" class="hidden flex-col items-center justify-center bg-white/20 rounded-full w-24 h-24 p-2 text-white double-tap-ripple pointer-events-none">
                                <i data-lucide="rotate-ccw" class="w-8 h-8"></i>
                                <span id="leftRippleText" class="text-[11px] font-bold mt-1">10秒戻る</span>
                            </div>
                        </div>
                        <div id="rightTapZone" class="w-1/2 h-full relative flex items-center justify-center">
                            <div id="rightRipple" class="hidden flex-col items-center justify-center bg-white/20 rounded-full w-24 h-24 p-2 text-white double-tap-ripple pointer-events-none">
                                <i data-lucide="rotate-cw" class="w-8 h-8"></i>
                                <span id="rightRippleText" class="text-[11px] font-bold mt-1">10秒進む</span>
                            </div>
                        </div>
                    </div>
                    
                                        <div id="playerControls" class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-3 sm:p-5 transition-opacity duration-300 flex flex-col gap-2.5 sm:gap-3 z-30 opacity-100">
                        <div class="flex items-center gap-2 sm:gap-3">
                            <span id="currentTime" class="text-xs text-brandMuted font-mono min-w-10 whitespace-nowrap text-right select-none">00:00</span>
                            <input type="range" id="seekBar" class="w-full" value="0" max="100" step="any" style="touch-action:none">
                            <span id="duration" class="text-xs text-brandMuted font-mono min-w-10 whitespace-nowrap select-none">00:00</span>
                        </div>
                        
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2 sm:gap-4">
                                <button id="skipBackBtn" onclick="skipTime(-appConfig.doubleTapSeek)" class="p-2 text-white hover:text-brandAccent transition-colors active:scale-90 min-w-[40px] min-h-[40px] flex items-center justify-center" title="10秒戻る">
                                    <i data-lucide="rotate-ccw" class="w-5 h-5"></i>
                                </button>
                                
                                <button id="playBtn" class="p-2 text-white hover:text-brandAccent transition-colors active:scale-90 min-w-[40px] min-h-[40px] flex items-center justify-center">
                                    <i data-lucide="play" class="w-6 h-6 fill-current"></i>
                                </button>

                                <button id="skipForwardBtn" onclick="skipTime(appConfig.doubleTapSeek)" class="p-2 text-white hover:text-brandAccent transition-colors active:scale-90 min-w-[40px] min-h-[40px] flex items-center justify-center" title="10秒進む">
                                    <i data-lucide="rotate-cw" class="w-5 h-5"></i>
                                </button>

                                <div class="flex items-center gap-1.5 ml-1 sm:ml-2">
                                    <button id="muteBtn" class="p-2 text-white hover:text-brandMuted transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center">
                                        <i data-lucide="volume-2" class="w-5 h-5"></i>
                                    </button>
                                    <input type="range" id="volumeBar" class="w-14 sm:w-24 transition-all" value="100" max="100">
                                    <span id="volumeLevel" class="hidden sm:inline-block text-[10px] text-brandMuted font-mono w-8 text-left select-none">100%</span>
                                </div>
                            </div>

                            <div class="flex items-center gap-1.5 sm:gap-4">
                                <button id="lockBtn" onclick="toggleControlsLock()" style="display:none" class="p-2 text-white hover:text-brandAccent transition-colors flex items-center justify-center min-w-[40px] min-h-[40px] active:scale-90" title="操作ロック">
                            <i data-lucide="lock-open" class="w-5 h-5"></i>
                        </button>
                        <button id="airplayBtn" onclick="showAirPlayPicker()" class="hidden p-2 text-white hover:text-brandAccent transition-colors flex items-center justify-center min-w-[40px] min-h-[40px] active:scale-90" title="AirPlay">
                            <i data-lucide="airplay" class="w-5 h-5"></i>
                        </button>
                        <button id="toolsBtn" onclick="toggleToolsMenu(event)" style="display:none" class="p-2 text-white hover:text-brandAccent transition-colors flex items-center justify-center min-w-[40px] min-h-[40px] active:scale-90" title="ツール">
                            <i data-lucide="sliders-horizontal" class="w-5 h-5"></i>
                        </button>
                        <button id="theaterBtn" onclick="toggleTheaterMode()" class="p-2 text-white hover:text-brandAccent transition-colors hidden sm:flex items-center justify-center min-w-[40px] min-h-[40px]" title="大画面モード切替 (T)">
                                    <i data-lucide="rectangle-horizontal" class="w-5 h-5"></i>
                                </button>
                                <button id="pipBtn" onclick="togglePiP()" class="p-2 text-white hover:text-brandAccent transition-colors hidden sm:flex items-center justify-center min-w-[40px] min-h-[40px]" title="ピクチャーインピクチャー">
                                    <i data-lucide="picture-in-picture-2" class="w-5 h-5"></i>
                                </button>
                                <button id="fullscreenBtn" class="p-2 text-white hover:text-brandAccent transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center active:scale-90" title="全画面 (F)">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                    <button id="unlockPill" onclick="unlockControls()" class="absolute top-3 left-1/2 px-6 py-2 rounded-full bg-black/80 border border-white/30 text-white text-xs font-black tracking-wider z-50 flex items-center gap-2 shadow-xl" style="transform: translate(-50%, -160%); opacity: 0; pointer-events: none; transition: transform .35s cubic-bezier(.2,.9,.3,1.2), opacity .25s;">
                        <i data-lucide="lock-open" class="w-3.5 h-3.5"></i><span>解除</span>
                    </button>
                    <div id="speedIndicator" class="hidden absolute top-4 left-1/2 -translate-x-1/2 bg-black/70 text-white text-xs font-black px-3 py-1.5 rounded-full z-40 pointer-events-none">2倍速 ▶▶</div>
                    <div id="toolsMenu" class="hidden absolute right-2 bottom-24 sm:bottom-28 w-64 max-w-[calc(100%-1rem)] max-h-[70%] overflow-y-auto bg-black/90 border border-white/15 rounded-2xl p-4 z-50 space-y-4 text-white shadow-2xl" onclick="event.stopPropagation()">
                        <div>
                            <div class="flex items-center justify-between mb-2"><span class="text-[11px] font-black tracking-wider">スリープタイマー</span><span id="sleepStatus" class="text-[10px] text-brandAccent font-mono"></span></div>
                            <div id="sleepChips" class="flex flex-wrap gap-1.5">
                                <button class="tool-chip" data-min="0" onclick="setSleepTimer(0)">オフ</button>
                                <button class="tool-chip" data-min="15" onclick="setSleepTimer(15)">15分</button>
                                <button class="tool-chip" data-min="30" onclick="setSleepTimer(30)">30分</button>
                                <button class="tool-chip" data-min="60" onclick="setSleepTimer(60)">60分</button>
                                <button class="tool-chip" data-min="-1" onclick="setSleepTimer(-1)">動画の終わり</button>
                            </div>
                        </div>
                        <div>
                            <div class="flex items-center justify-between mb-2"><span class="text-[11px] font-black tracking-wider">A-Bリピート</span><span id="abStatus" class="text-[10px] text-brandAccent font-mono"></span></div>
                            <button id="abBtn" class="tool-chip w-full" onclick="abStep()">A点を設定</button>
                        </div>
                        <div>
                            <div class="flex items-center justify-between mb-2"><span class="text-[11px] font-black tracking-wider">音量ブースト</span><span id="boostStatus" class="text-[10px] text-brandAccent font-mono"></span></div>
                            <div id="boostChips" class="flex flex-wrap gap-1.5">
                                <button class="tool-chip" data-level="1" onclick="setBoost(1)">オフ</button>
                                <button class="tool-chip" data-level="1.5" onclick="setBoost(1.5)">150%</button>
                                <button class="tool-chip" data-level="2" onclick="setBoost(2)">200%</button>
                                <button class="tool-chip" data-level="3" onclick="setBoost(3)">300%</button>
                            </div>
                        </div>
                        <div>
                            <button class="tool-chip w-full flex items-center justify-center gap-1.5" onclick="takeScreenshot()"><i data-lucide="camera" class="w-3.5 h-3.5"></i>スクリーンショットを保存</button>
                        </div>
                    </div>
                    <div id="videoSpinner" class="absolute inset-0 bg-black/50 flex items-center justify-center pointer-events-none hidden z-20">
                        <div class="login-spinner rounded-full h-12 w-12 border-4 border-brandAccent border-t-transparent"></div>
                    </div>
                </div>

                                <div id="videoInfoBox" class="bg-brandSurface p-4 sm:p-6 rounded-theme border border-brandBorder space-y-4 shadow-xl transition-all duration-500">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div class="space-y-1">
                            <h1 id="videoTitle" class="text-lg sm:text-xl lg:text-2xl font-black tracking-tight leading-tight text-brandText">読み込み中...</h1>
                            <p class="text-xs text-brandMuted" id="videoDate">公開日: ----/--/--</p>
                        </div>
                        <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                            <button id="favoriteBtn" onclick="toggleFavorite()" title="お気に入り" class="p-3 bg-brandBg border border-brandBorder hover:border-rose-400 active:scale-95 transition-all rounded-full text-brandText shadow-md flex items-center justify-center min-w-[44px] min-h-[44px]">
                                <i data-lucide="heart" class="w-5 h-5 text-rose-400 fill-transparent"></i>
                            </button>
                            <button id="saveBtn" onclick="toggleSave()" title="あとで見る" class="p-3 bg-brandBg border border-brandBorder hover:border-amber-400 active:scale-95 transition-all rounded-full text-brandText shadow-md flex items-center justify-center min-w-[44px] min-h-[44px]">
                                <i data-lucide="bookmark" class="w-5 h-5 text-amber-400 fill-transparent"></i>
                            </button>
                            <button onclick="shareVideo()" class="flex items-center gap-1.5 px-4 py-3 bg-brandBg border border-brandBorder hover:border-brandAccent active:scale-95 transition-all rounded-full text-xs font-bold text-brandText shadow-md min-h-[44px]">
                                <i data-lucide="share-2" class="w-4 h-4 text-blue-400"></i><span>共有する</span>
                            </button>
                            <button id="downloadBtn" onclick="downloadMedia()" class="flex items-center gap-1.5 px-4 py-3 bg-brandBg border border-brandBorder hover:border-brandAccent active:scale-95 transition-all rounded-full text-xs font-bold text-brandText shadow-md min-h-[44px]">
                                <i data-lucide="download" class="w-4 h-4 text-green-400"></i><span id="downloadBtnText">ダウンロード</span>
                            </button>
                        </div>
                    </div>
                    <div class="p-4 bg-brandBg rounded-2xl text-sm leading-relaxed border border-brandBorder">
                        <p id="videoDesc" class="whitespace-pre-line text-xs lg:text-sm text-brandMuted select-text">動画情報をロード中...</p>
                    </div>
                    <div id="extraInfo" class="space-y-5">
                        <div id="relatedBox" class="hidden space-y-2">
                            <h2 class="text-xs font-black text-brandMuted tracking-wider flex items-center gap-2"><i data-lucide="layers" class="w-4 h-4"></i>関連動画</h2>
                            <div id="relatedList" class="flex gap-3 overflow-x-auto pb-2 scrollbar-thin"></div>
                        </div>
                        <div class="space-y-2">
                            <h2 class="text-xs font-black text-brandMuted tracking-wider flex items-center gap-2"><i data-lucide="smile" class="w-4 h-4"></i>リアクション</h2>
                            <div id="reactionBar" class="flex flex-wrap gap-2"></div>
                        </div>
                        <div class="space-y-3">
                            <h2 class="text-xs font-black text-brandMuted tracking-wider flex items-center gap-2"><i data-lucide="message-circle" class="w-4 h-4"></i>コメント <span id="commentCount" class="text-brandAccent font-mono"></span></h2>
                            <div class="flex gap-2">
                                <input id="commentInput" type="text" maxlength="300" placeholder="コメントを書く..." class="flex-1 min-w-0 bg-brandBg border border-brandBorder rounded-xl px-3 py-2.5 text-xs text-brandText placeholder-brandMuted focus:border-brandAccent focus:outline-none transition-colors">
                                <button id="commentSendBtn" onclick="postComment()" class="px-4 py-2.5 bg-brandAccent text-white rounded-xl text-xs font-black active:scale-95 transition-all min-h-[40px]">送信</button>
                            </div>
                            <p id="commentStatus" class="text-[10px] text-brandMuted break-all"></p>
                            <div id="commentList" class="space-y-2"></div>
                        </div>
                    </div>
                </div>
            </div>

                        <aside id="sidebarArea" class="space-y-4 transition-all duration-500">
                <div class="flex items-center justify-between px-1">
                    <h2 class="text-xs font-black text-brandMuted flex items-center gap-2 tracking-wider uppercase">
                        <i data-lucide="play-circle" class="w-4 h-4 text-brandAccent animate-pulse"></i>
                        <span>プレイリスト</span>
                    </h2>
                    
                    <div class="flex items-center gap-2">
                        <button id="randomBtn" onclick="playRandom()" title="ランダム再生" class="text-[11px] text-brandMuted hover:text-brandText bg-brandSurface px-3 py-2 rounded-xl border border-brandBorder transition-colors flex items-center gap-1.5 font-bold active:scale-95">
                            <i data-lucide="shuffle" class="w-3.5 h-3.5"></i>
                            <span>ランダム</span>
                        </button>
                        <div class="relative">
                            <button onclick="toggleSortDropdown(event)" id="sortBtn" class="text-[11px] text-brandMuted hover:text-brandText bg-brandSurface px-3 py-2 rounded-xl border border-brandBorder transition-colors flex items-center gap-1.5 font-bold active:scale-95">
                                <i data-lucide="arrow-down-up" class="w-3.5 h-3.5"></i>
                                <span id="sortLabel">新しい順</span>
                                <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-brandMuted"></i>
                            </button>

                            <div id="sortDropdown" class="hidden absolute right-0 top-full mt-2 w-32 bg-brandSurface border border-brandBorder rounded-xl shadow-2xl py-1 z-50 origin-top-right overflow-hidden">
                                <div id="sortDropdownList" class="flex flex-col"></div>
                            </div>
                        </div>
                    </div>
                </div>

                                <div class="relative flex items-center">
                    <i data-lucide="search" class="w-4 h-4 text-brandMuted absolute left-3.5 pointer-events-none"></i>
                    <input type="text" id="searchInput" oninput="handleSearch()" placeholder="タイトル・ハッシュタグで検索..." 
                           class="w-full bg-brandSurface border border-brandBorder rounded-xl pl-10 pr-9 py-2.5 text-xs text-brandText placeholder-brandMuted focus:border-brandAccent focus:outline-none transition-colors">
                    <button id="searchClearBtn" onclick="clearSearch()" class="hidden absolute right-3 text-brandMuted hover:text-brandText transition-colors p-1">
                        <i data-lucide="x" class="w-4 h-4"></i>
                    </button>
                    <div id="searchHistoryBox" class="hidden absolute left-0 right-0 top-full mt-1 z-30 bg-brandSurface border border-brandBorder rounded-xl overflow-hidden shadow-xl"></div>
                </div>

                <select id="monthFilter" onchange="setMonthFilter(this.value)" class="w-full bg-brandSurface border border-brandBorder rounded-xl px-3 py-2.5 text-xs text-brandText font-bold focus:border-brandAccent focus:outline-none transition-colors">
                    <option value="">すべての月</option>
                </select>
                <div id="tagChips" class="hidden flex gap-2 overflow-x-auto pb-1 scrollbar-thin"></div>

                <div class="flex justify-end gap-1"><button type="button" onclick="document.getElementById('playlist').dataset.cols=1; try{localStorage.setItem('plCols',1)}catch(e){}" class="px-3 py-1.5 rounded-lg border border-brandBorder text-[11px] text-brandText">1列</button><button type="button" onclick="document.getElementById('playlist').dataset.cols=2; try{localStorage.setItem('plCols',2)}catch(e){}" class="px-3 py-1.5 rounded-lg border border-brandBorder text-[11px] text-brandText">2列</button><button type="button" onclick="document.getElementById('playlist').dataset.cols=3; try{localStorage.setItem('plCols',3)}catch(e){}" class="px-3 py-1.5 rounded-lg border border-brandBorder text-[11px] text-brandText">3列</button></div>
                <div id="playlist" class="space-y-3"></div>
            </aside>
        </div>

        <footer id="mainFooter" class="bg-brandHeader border-t border-brandBorder py-6 mt-8 transition-all duration-500">
            <div class="max-w-7xl mx-auto px-4 text-center space-y-1">
                <p class="text-xs text-brandMuted">© 2026 GVN Organization - <a href="https://gvn-org.onrender.com/" onclick="window.open('https://gvn-org.onrender.com/', '_blank'); return false;" class="gradient underline font-bold hover:opacity-80 transition-opacity">GVN ORG</a></p>
            </div>
        </footer>
    </div>

        <div id="settingsModal" class="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 hidden opacity-0 transition-opacity duration-300">
        <div id="settingsModalScaleWrapper" class="transform scale-95 transition-transform duration-300 w-full max-w-lg">
        <div class="bg-brandSurface border border-brandBorder rounded-theme w-full max-h-[90vh] px-6 pt-6 pb-0 shadow-2xl relative overflow-y-auto scrollbar-thin" id="settingsModalContent">
            
            <button onclick="closeSettings()" class="absolute top-4 right-4 text-brandMuted hover:text-brandAccent transition active:scale-90 bg-brandBg p-2 rounded-full border border-brandBorder">
                <i data-lucide="x" class="w-5 h-5"></i>
            </button>
            
            <h2 class="text-xl font-black text-brandAccent mb-6 flex items-center gap-2 tracking-widest border-b border-brandBorder pb-3">
                <i data-lucide="sliders" class="w-5 h-5"></i> SETTINGS
            </h2>
            
            <h3 class="text-sm font-bold text-brandText mb-4 flex items-center gap-2 bg-brandBg py-2 px-3 rounded-lg border border-brandBorder">
                <i data-lucide="play-square" class="w-4 h-4 text-brandAccent"></i> 動作設定 (Player)
            </h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">画像の自動送り</span>
                    <select id="config-imgAuto" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="try{localStorage.setItem('imgAuto',this.value)}catch(e){}">
                        <option value="0">オフ</option>
                        <option value="3">3秒ごと</option>
                        <option value="5">5秒ごと</option>
                        <option value="10">10秒ごと</option>
                    </select>
                </label>
                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">再生速度</span>
                    <select id="config-playbackRate" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('playbackRate', parseFloat(this.value))">
                        <option value="0.5">0.5x (スロー)</option>
                        <option value="1.0">1.0x (標準)</option>
                        <option value="1.25">1.25x (少し速い)</option>
                        <option value="1.5">1.5x (速い)</option>
                        <option value="2.0">2.0x (超速)</option>
                    </select>
                </label>

                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">デフォルト音量 (<span id="volumeValueLabel">100</span>%)</span>
                    <input type="range" id="config-defaultVolume" min="0" max="100" step="5" class="w-full h-11 accent-brandAccent" oninput="document.getElementById('volumeValueLabel').textContent = this.value" onchange="updateAppConfig('defaultVolume', parseInt(this.value))">
                </label>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">自動再生 (選択時)</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-autoPlay" class="sr-only toggle-checkbox" onchange="updateAppConfig('autoPlay', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">次の動画を自動再生</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-autoNext" class="sr-only toggle-checkbox" onchange="updateAppConfig('autoNext', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">ループ再生</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-loop" class="sr-only toggle-checkbox" onchange="updateAppConfig('loop', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">ミュート状態を記憶</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-rememberMute" class="sr-only toggle-checkbox" onchange="updateAppConfig('rememberMute', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>
            </div>

            <h3 class="text-sm font-bold text-brandText mb-4 flex items-center gap-2 bg-brandBg py-2 px-3 rounded-lg border border-brandBorder">
                <i data-lucide="hand" class="w-4 h-4 text-brandAccent"></i> 操作・ジェスチャー設定
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">ダブルタップのシーク秒数</span>
                    <select id="config-doubleTapSeek" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('doubleTapSeek', parseInt(this.value))">
                        <option value="5">5秒</option>
                        <option value="10">10秒</option>
                        <option value="15">15秒</option>
                        <option value="30">30秒</option>
                    </select>
                </label>

                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">矢印キーのシーク秒数</span>
                    <select id="config-arrowKeySeek" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('arrowKeySeek', parseInt(this.value))">
                        <option value="5">5秒</option>
                        <option value="10">10秒</option>
                        <option value="15">15秒</option>
                        <option value="30">30秒</option>
                    </select>
                </label>

                <label class="block sm:col-span-2">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">コントロールバーの自動非表示</span>
                    <select id="config-controlsHideDelay" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('controlsHideDelay', parseInt(this.value))">
                        <option value="0">常に表示する</option>
                        <option value="6">6秒後に隠す(標準)</option>
                        <option value="10">10秒後に隠す</option>
                        <option value="15">15秒後に隠す</option>
                        <option value="30">30秒後に隠す</option>
                    </select>
                </label>
            </div>

            <h3 class="text-sm font-bold text-brandText mb-4 flex items-center gap-2 bg-brandBg py-2 px-3 rounded-lg border border-brandBorder">
                <i data-lucide="palette" class="w-4 h-4 text-brandAccent"></i> 表示設定
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">アクセントカラー</span>
                    <input type="color" id="config-accentColor" class="w-full h-11 px-1 py-1 rounded bg-brandBg border border-brandBorder cursor-pointer" onchange="updateAppConfig('accentColor', this.value)">
                </label>

                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">UIサイズ</span>
                    <select id="config-uiScale" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('uiScale', parseInt(this.value))">
                        <option value="85">小</option>
                        <option value="100">標準</option>
                        <option value="115">大</option>
                        <option value="130">特大</option>
                    </select>
                </label>

                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">テーマ</span>
                    <select id="config-theme" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('theme', this.value)">
                        <option value="dark">ダーク</option>
                        <option value="light">ライト</option>
                        <option value="auto">端末に合わせる</option>
                    </select>
                </label>

                <label class="block">
                    <span class="text-xs text-brandMuted block mb-1 font-bold">プレイリストの並び順(初期値)</span>
                    <select id="config-defaultSortOrder" class="w-full h-11 px-3 rounded bg-brandBg text-brandText border border-brandBorder outline-none font-bold text-sm" onchange="updateAppConfig('defaultSortOrder', this.value)">
                        <option value="newest">新しい順</option>
                        <option value="oldest">古い順</option>
                    </select>
                </label>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">大画面モードで開始</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-theaterModeDefault" class="sr-only toggle-checkbox" onchange="updateAppConfig('theaterModeDefault', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11 sm:col-span-2">
                    <span class="text-xs font-bold text-brandText">モーションを減らす (アニメーション軽減)</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-reduceMotion" class="sr-only toggle-checkbox" onchange="updateAppConfig('reduceMotion', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>
            </div>

            <h3 class="text-sm font-bold text-brandText mb-4 flex items-center gap-2 bg-brandBg py-2 px-3 rounded-lg border border-brandBorder">
                <i data-lucide="wrench" class="w-4 h-4 text-brandAccent"></i> 再生ツール (Tools)
            </h3>

            <div class="space-y-4 mb-8 p-3 border border-brandBorder rounded bg-brandBg">
                <div>
                    <div class="flex items-center justify-between mb-2"><span class="text-xs font-bold text-brandText">スリープタイマー</span><span id="sleepStatusS" class="text-[10px] text-brandAccent font-mono"></span></div>
                    <div id="sleepChipsS" class="flex flex-wrap gap-1.5">
                        <button class="tool-chip" data-min="0" onclick="setSleepTimer(0)">オフ</button>
                        <button class="tool-chip" data-min="15" onclick="setSleepTimer(15)">15分</button>
                        <button class="tool-chip" data-min="30" onclick="setSleepTimer(30)">30分</button>
                        <button class="tool-chip" data-min="60" onclick="setSleepTimer(60)">60分</button>
                        <button class="tool-chip" data-min="-1" onclick="setSleepTimer(-1)">動画の終わり</button>
                    </div>
                </div>
                <div>
                    <div class="flex items-center justify-between mb-2"><span class="text-xs font-bold text-brandText">A-Bリピート</span><span id="abStatusS" class="text-[10px] text-brandAccent font-mono"></span></div>
                    <button id="abBtnS" class="tool-chip w-full" onclick="abStep()">A点を設定</button>
                    <p class="text-[10px] text-brandMuted mt-1.5">現在の再生位置をA/Bに設定します。設定を閉じて動画を進めてからB点を設定してください。</p>
                </div>
                <div>
                    <div class="flex items-center justify-between mb-2"><span class="text-xs font-bold text-brandText">音量ブースト</span><span id="boostStatusS" class="text-[10px] text-brandAccent font-mono"></span></div>
                    <div id="boostChipsS" class="flex flex-wrap gap-1.5">
                        <button class="tool-chip" data-level="1" onclick="setBoost(1)">オフ</button>
                        <button class="tool-chip" data-level="1.5" onclick="setBoost(1.5)">150%</button>
                        <button class="tool-chip" data-level="2" onclick="setBoost(2)">200%</button>
                        <button class="tool-chip" data-level="3" onclick="setBoost(3)">300%</button>
                    </div>
                </div>
                <div>
                    <button class="tool-chip w-full flex items-center justify-center gap-1.5" onclick="takeScreenshot()"><i data-lucide="camera" class="w-3.5 h-3.5"></i>スクリーンショットを保存</button>
                </div>
            </div>

            <h3 class="text-sm font-bold text-brandText mb-4 flex items-center gap-2 bg-brandBg py-2 px-3 rounded-lg border border-brandBorder">
                <i data-lucide="database" class="w-4 h-4 text-brandAccent"></i> データ・通知
            </h3>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">視聴履歴を自動記録</span>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="config-recordHistory" class="sr-only toggle-checkbox" onchange="updateAppConfig('recordHistory', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">通知設定を開く</span>
                    <button onclick="closeSettings(); openNotificationSettingsModal();" class="text-xs bg-brandSurface border border-brandBorder hover:border-brandAccent text-brandText px-3 py-1.5 rounded-lg font-bold transition">
                        設定
                    </button>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">データをエクスポート</span>
                    <button onclick="exportUserData()" class="text-xs bg-brandSurface border border-brandBorder hover:border-brandAccent text-brandText px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1">
                        <i data-lucide="download" class="w-3.5 h-3.5"></i> 保存
                    </button>
                </div>

                <div class="flex items-center justify-between p-3 border border-brandBorder rounded bg-brandBg h-11">
                    <span class="text-xs font-bold text-brandText">データをインポート</span>
                    <button onclick="document.getElementById('importFileInput').click()" class="text-xs bg-brandSurface border border-brandBorder hover:border-brandAccent text-brandText px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1">
                        <i data-lucide="upload" class="w-3.5 h-3.5"></i> 読込
                    </button>
                    <input type="file" id="importFileInput" class="hidden" onchange="importUserData(this)">
                </div>

                <div class="flex items-center justify-between p-3 border border-red-900/50 rounded bg-brandBg h-11 sm:col-span-2">
                    <span class="text-xs font-bold text-red-500">設定・保存データを全て初期化</span>
                    <button onclick="resetAllSettingsAndData()" class="text-xs bg-red-950/40 border border-red-900 hover:bg-red-900/50 text-red-400 px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> 初期化
                    </button>
                </div>
            </div>

            <div class="mt-6 pt-4 border-t border-brandBorder flex justify-end gap-3 sticky bottom-0 bg-brandSurface pb-6">
                <button onclick="closeSettings()" class="px-6 py-3 bg-brandAccent hover:bg-brandAccentHover text-white rounded-full transition text-sm font-bold shadow-lg shadow-brandAccent/30">
                    閉じる
                </button>
            </div>
        </div>
        </div>
    </div>

        <div id="notificationSettingsModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-md w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder flex-shrink-0">
                <h3 class="text-lg font-bold text-brandText flex items-center gap-2"><i data-lucide="bell" class="text-brandAccent"></i><span>通知設定</span></h3>
                <button onclick="closeNotificationSettingsModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            
            <div class="mt-3 relative flex items-center flex-shrink-0">
                <i data-lucide="search" class="w-4 h-4 text-brandMuted absolute left-3.5 pointer-events-none"></i>
                <input type="text" id="notifSearchInput" oninput="filterNotificationItems()" placeholder="通知項目を検索..." 
                       class="w-full bg-brandBg border border-brandBorder rounded-xl pl-10 pr-9 py-2.5 text-xs text-brandText placeholder-brandMuted focus:border-brandAccent focus:outline-none transition-colors">
                <button id="notifSearchClearBtn" onclick="clearNotifSearch()" class="hidden absolute right-3 text-brandMuted hover:text-brandText transition-colors p-1">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>

            <div id="notifItemsContainer" class="overflow-y-auto flex-grow my-3 space-y-3 scrollbar-thin max-h-[50vh] pr-1">
                
                <div id="pushToggleItem" class="notif-item flex items-center justify-between gap-3 p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="新着動画のお知らせ" data-desc="新しい動画が追加されたときに、アプリへ通知します">
                    <div>
                        <p class="text-xs font-bold text-brandText">新着動画のお知らせ</p>
                        <p id="pushToggleDesc" class="text-[10px] text-brandMuted">新しい動画が追加されたときに、お知らせします</p>
                        <p id="pushToggleDiag" class="hidden text-[10px] text-brandMuted whitespace-pre-wrap" style="margin-top:6px;line-height:1.6;"></p>
                    </div>
                    <label class="flex items-center cursor-pointer flex-none">
                        <div class="relative">
                            <input type="checkbox" id="notif-push" class="sr-only toggle-checkbox" onchange="togglePushNotifications(this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="再生速度の変更" data-desc="速度を変更した際の通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">再生速度の変更</p>
                        <p class="text-[10px] text-brandMuted">速度を変更した際の通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-playbackRate" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('playbackRate', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="共有・リンクコピー完了" data-desc="共有メニュー起動、URLコピー完了通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">共有・リンクコピー完了</p>
                        <p class="text-[10px] text-brandMuted">共有メニュー起動、URLコピー完了通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-share" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('share', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="「お気に入り・あとで見る」追加・削除" data-desc="リスト追加、削除操作の完了通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">「お気に入り・あとで見る」追加・削除</p>
                        <p class="text-[10px] text-brandMuted">リスト追加、削除操作の完了通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-watchLater" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('watchLater', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="視聴履歴の消去" data-desc="履歴クリア操作の完了通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">視聴履歴の消去</p>
                        <p class="text-[10px] text-brandMuted">履歴クリア操作の完了通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-historyClear" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('historyClear', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="続きから再生（レジューム）" data-desc="前回停止位置からの再開通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">続きから再生（レジューム）</p>
                        <p class="text-[10px] text-brandMuted">前回停止位置からの再開通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-resume" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('resume', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="大画面モードの切替" data-desc="シアターモードON/OFF時の通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">大画面モードの切替</p>
                        <p class="text-[10px] text-brandMuted">シアターモードON/OFF時の通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-theaterMode" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('theaterMode', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="次の動画への自動再生" data-desc="プレイリストの続きへ自動遷移した際の通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">次の動画への自動再生</p>
                        <p class="text-[10px] text-brandMuted">プレイリストの続きへ自動遷移した際の通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-autoNext" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('autoNext', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="画像保存・ダウンロード" data-desc="画像の保存開始、動画ダウンロード開始通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">画像保存・ダウンロード</p>
                        <p class="text-[10px] text-brandMuted">画像の保存開始、動画ダウンロード開始通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-download" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('download', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="ログイン・ログアウト" data-desc="ログアウト完了、ログイン必須の案内通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">ログイン・ログアウト</p>
                        <p class="text-[10px] text-brandMuted">ログアウト完了、ログイン必須の案内通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-account" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('account', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="データのバックアップ・初期化" data-desc="エクスポート、インポート、全データ初期化の通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">データのバックアップ・初期化</p>
                        <p class="text-[10px] text-brandMuted">エクスポート、インポート、全データ初期化の通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-data" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('data', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div class="notif-item flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder" data-title="その他（エラー等）" data-desc="上記に当てはまらないその他の通知">
                    <div>
                        <p class="text-xs font-bold text-brandText">その他（エラー等）</p>
                        <p class="text-[10px] text-brandMuted">上記に当てはまらないその他の通知</p>
                    </div>
                    <label class="flex items-center cursor-pointer">
                        <div class="relative">
                            <input type="checkbox" id="notif-system" class="sr-only toggle-checkbox" checked onchange="updateNotificationCategory('system', this.checked)">
                            <div class="block bg-brandSurface border border-brandBorder w-10 h-6 rounded-full transition toggle-label"></div>
                            <div class="dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform duration-200"></div>
                        </div>
                    </label>
                </div>

                <div id="noNotifMatchMsg" class="hidden text-center py-6 text-brandMuted text-xs font-bold">
                    一致する通知項目が見つかりません
                </div>
            </div>

            <div class="pt-3 border-t border-brandBorder flex gap-2 flex-shrink-0">
                <button onclick="setAllNotifications(false)" class="w-1/2 py-3 bg-brandBg border border-brandBorder hover:border-brandAccent text-brandMuted hover:text-brandText rounded-xl text-xs font-bold transition-all min-h-[44px]">すべてOFF</button>
                <button onclick="setAllNotifications(true)" class="w-1/2 py-3 bg-brandAccent hover:bg-brandAccentHover text-white rounded-xl text-xs font-bold transition-all shadow-lg min-h-[44px]">すべてON</button>
            </div>
        </div>
    </div>

        <div id="resumeModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-sm w-full p-6 shadow-2xl space-y-4 text-center">
            <div class="w-12 h-12 bg-brandAccent/20 text-brandAccent rounded-full flex items-center justify-center mx-auto mb-2">
                <i data-lucide="play-circle" class="w-6 h-6"></i>
            </div>
            <h3 class="text-base font-bold text-brandText">前回の続きから再生しますか？</h3>
            <p id="resumeTimeText" class="text-xs text-brandMuted">再生位置: 00:00</p>
            <div class="flex gap-3 pt-2">
                <button onclick="confirmResume(false)" class="w-1/2 py-3 bg-brandBg border border-brandBorder hover:border-brandText text-brandMuted hover:text-brandText rounded-xl text-xs font-bold transition-all min-h-[44px]">最初から</button>
                <button onclick="confirmResume(true)" class="w-1/2 py-3 bg-brandAccent hover:bg-brandAccentHover text-white rounded-xl text-xs font-bold transition-all shadow-lg min-h-[44px]">続きから再生</button>
            </div>
        </div>
    </div>

        <div id="shortcutsModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-sm w-full p-6 shadow-2xl space-y-4">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder">
                <h3 class="text-base font-bold text-brandText flex items-center gap-2"><i data-lucide="keyboard" class="text-brandAccent"></i><span>ショートカットキー</span></h3>
                <button onclick="closeShortcutsModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div class="space-y-2 text-xs">
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">Space / K</span><span class="font-bold text-brandText">再生 / 一時停止</span></div>
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">T</span><span class="font-bold text-brandText">大画面モード切替</span></div>
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">F</span><span class="font-bold text-brandText">全画面表示</span></div>
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">M</span><span class="font-bold text-brandText">ミュート切り替え</span></div>
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">← / →</span><span class="font-bold text-brandText">5秒移動 / 画像切替</span></div>
                <div class="flex justify-between items-center bg-brandBg p-3 rounded-xl border border-brandBorder"><span class="text-brandMuted font-mono">↑ / ↓</span><span class="font-bold text-brandText">音量 5% 変更</span></div>
            </div>
            <button onclick="closeShortcutsModal()" class="w-full py-3 bg-brandBg border border-brandBorder hover:border-brandAccent text-brandText rounded-xl text-xs font-bold transition-all">閉じる</button>
        </div>
    </div>

        <div id="historyModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-md w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder flex-shrink-0">
                <h3 class="text-lg font-bold text-brandText flex items-center gap-2"><i data-lucide="history" class="text-brandAccent"></i><span>視聴履歴</span></h3>
                <button onclick="closeHistoryModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="historyListContainer" class="overflow-y-auto flex-grow py-4 space-y-3 scrollbar-thin"></div>
            <div class="pt-3 border-t border-brandBorder flex gap-2 flex-shrink-0">
                <button onclick="clearHistory()" class="w-1/2 py-3 bg-red-950/40 border border-red-900/60 hover:bg-red-900/60 text-red-400 rounded-xl text-xs font-bold transition-all min-h-[44px]">履歴を消去</button>
                <button onclick="closeHistoryModal()" class="w-1/2 py-3 bg-brandBg border border-brandBorder hover:border-brandAccent text-brandText rounded-xl text-xs font-bold transition-all min-h-[44px]">閉じる</button>
            </div>
        </div>
    </div>

        <div id="favoritesModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-md w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder flex-shrink-0">
                <h3 class="text-lg font-bold text-brandText flex items-center gap-2"><i data-lucide="heart" class="text-rose-400"></i><span>お気に入り</span></h3>
                <button onclick="closeFavoritesModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="favoritesListContainer" class="overflow-y-auto flex-grow py-4 space-y-3 scrollbar-thin"></div>
            <div class="pt-3 border-t border-brandBorder flex-shrink-0">
                <button onclick="closeFavoritesModal()" class="w-full py-3 bg-brandBg border border-brandBorder hover:border-brandAccent text-brandText rounded-xl text-xs font-bold transition-all min-h-[44px]">閉じる</button>
            </div>
        </div>
    </div>

        <div id="savesModal" class="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 hidden">
        <div class="bg-brandSurface border border-brandBorder rounded-theme max-w-md w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder flex-shrink-0">
                <h3 class="text-lg font-bold text-brandText flex items-center gap-2"><i data-lucide="bookmark" class="text-amber-400"></i><span>あとで見る</span></h3>
                <button onclick="closeSavesModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div id="savesListContainer" class="overflow-y-auto flex-grow py-4 space-y-3 scrollbar-thin"></div>
            <div class="pt-3 border-t border-brandBorder flex-shrink-0">
                <button onclick="closeSavesModal()" class="w-full py-3 bg-brandBg border border-brandBorder hover:border-brandAccent text-brandText rounded-xl text-xs font-bold transition-all min-h-[44px]">閉じる</button>
            </div>
        </div>
    </div>

        <div id="downloadModal" class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 hidden">
        <div id="downloadModalContainer" class="bg-brandSurface border border-brandBorder rounded-theme max-w-md w-full max-h-[85vh] flex flex-col p-6 shadow-2xl">
            <div class="flex justify-between items-center pb-3 border-b border-brandBorder flex-shrink-0">
                <h3 class="text-lg font-bold text-brandText flex items-center gap-2"><i data-lucide="info" class="text-brandAccent"></i><span>ダウンロード方法</span></h3>
                <button onclick="closeModal()" class="text-brandMuted hover:text-brandText transition-colors p-2"><i data-lucide="x" class="w-5 h-5"></i></button>
            </div>
            <div class="overflow-y-auto flex-grow py-4 pr-1 space-y-4 scrollbar-thin">
                <p id="downloadReason" class="hidden text-[11px] text-red-400 bg-brandBg border border-brandBorder rounded-xl p-3 leading-relaxed break-all"></p>
<div class="space-y-3">
                    <details class="group bg-brandBg rounded-2xl border border-brandBorder overflow-hidden" open>
                        <summary class="flex justify-between items-center p-4 cursor-pointer select-none hover:bg-brandSurface transition-colors">
                            <span class="text-sm font-black text-brandText flex items-center gap-2"><i data-lucide="smartphone" class="w-4 h-4 text-blue-400"></i>iPhone</span>
                            <i data-lucide="chevron-down" class="w-4 h-4 text-brandMuted transition-transform duration-200 group-open:rotate-180"></i>
                        </summary>
                        <div class="p-4 border-t border-brandBorder text-xs text-brandMuted space-y-3 leading-relaxed">
                            <p>1. こちらを「<a href="https://www.icloud.com/shortcuts/a6ca0b7cf395429bbdef8a541cdd6b1e" target="_blank" class="gradient underline font-bold hover:opacity-80 transition-opacity">ダウンロード</a>」してください。</p>
                            <p>2. 次に共有マークを押して、先ほどダウンロードしたショートカット（保存）を実行。</p>
                            <p>3. 許可を求められたら「常に許可」を押してください。</p>
                            <div class="pt-2 border-t border-brandBorder">手順を覚えたら「<a id="iphoneDirectLink" href="#" target="_blank" class="gradient underline font-bold">こちら</a>」</div>
                        </div>
                    </details>
                    <details class="group bg-brandBg rounded-2xl border border-brandBorder overflow-hidden">
                        <summary class="flex justify-between items-center p-4 cursor-pointer select-none hover:bg-brandSurface transition-colors">
                            <span class="text-sm font-black text-brandText flex items-center gap-2"><i data-lucide="smartphone" class="w-4 h-4 text-green-400"></i>Android</span>
                            <i data-lucide="chevron-down" class="w-4 h-4 text-brandMuted transition-transform duration-200 group-open:rotate-180"></i>
                        </summary>
                        <div class="p-4 border-t border-brandBorder text-xs text-brandMuted space-y-3 leading-relaxed">
                            <p>1. 動画を長押しして保存を選択</p>
                            <div class="pt-2 border-t border-brandBorder">手順を覚えたら「<a id="androidDirectLink" href="#" target="_blank" class="gradient underline font-bold">こちら</a>」</div>
                        </div>
                    </details>
                </div>
            </div>
            <div class="pt-3 border-t border-brandBorder flex-shrink-0">
                <button onclick="closeModal()" class="w-full py-3 bg-brandBg border border-brandBorder hover:border-brandAccent active:scale-95 transition-all text-brandText rounded-xl text-xs font-bold min-h-[44px]">閉じる</button>
            </div>
        </div>
    </div>

        <div id="toast" class="fixed bottom-5 right-5 z-50 transform translate-y-10 opacity-0 pointer-events-none transition-all duration-300 bg-brandSurface border border-brandBorder text-brandText px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3">
        <div class="bg-brandAccent/20 text-brandAccent p-1 rounded-md"><i data-lucide="bell" class="w-4 h-4"></i></div>
        <span id="toastMsg" class="text-xs font-bold">通知メッセージ</span>
    </div>

        
`;

(function buildAppLayout() {
    const body = document.body;
    Array.from(body.children).forEach((el) => {
        if (el.tagName !== 'SCRIPT') el.remove();
    });
    body.removeAttribute('style');
    body.className = 'min-h-screen flex flex-col selection:bg-brandAccent selection:text-white transition-colors duration-500';
    body.insertAdjacentHTML('afterbegin', APP_LAYOUT_HTML);
})();

// ブックマーク・ホーム画面・タブ用のアイコンを全サイト共通で設定する(各サイトのindex.htmlに書かなくてよい)
(function ensureSiteIcons() {
    try {
        const base = 'https://pub-40f6c9fe79c641f888beceae914fdf2c.r2.dev/';
        const head = document.head;
        head.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"], link[rel="apple-touch-icon-precomposed"]').forEach((l) => l.remove());
        const add = (attrs) => {
            const l = document.createElement('link');
            Object.keys(attrs).forEach((k) => l.setAttribute(k, attrs[k]));
            head.appendChild(l);
        };
        add({ rel: 'apple-touch-icon', href: base + 'apple-touch-icon.png' });
        add({ rel: 'icon', href: base + 'favicon.ico', sizes: 'any' });
        add({ rel: 'icon', type: 'image/png', sizes: '192x192', href: base + 'icon-192.png' });
    } catch (e) {}
})();

window.__firebase_config = JSON.stringify({
    apiKey: "AIzaSyCMct_8D2DIqRifQIOsapJxRZah53o5RVs",
    authDomain: "gvn-org-cloud.firebaseapp.com",
    projectId: "gvn-org-cloud",
    storageBucket: "gvn-org-cloud.firebasestorage.app",
    messagingSenderId: "775860589726",
    appId: "1:775860589726:web:c18f9bc5765d9b1f87978f"
});

(async function initFirebaseSync() {
    const appId = typeof __app_id !== 'undefined' ? __app_id : window.APP_UNIQUE_ID;
    let db = null;
    let auth = null;
    let authUser = null;

    let firestoreReadyResolve;
    window.firestoreReady = new Promise((resolve) => { firestoreReadyResolve = resolve; });

    if (typeof __firebase_config !== 'undefined' && __firebase_config) {
        try {
            const { initializeApp } = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
            const { getAuth, signInWithCustomToken, signInAnonymously, onAuthStateChanged } = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js');
            const {
                getFirestore, initializeFirestore, collection, doc, addDoc, setDoc, getDoc, getDocs,
                deleteDoc, onSnapshot, query, orderBy, serverTimestamp
            } = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js');

            const firebaseConfig = JSON.parse(__firebase_config);
            const app = initializeApp(firebaseConfig);
            auth = getAuth(app);
            try {
                db = initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
            } catch (e) {
                db = getFirestore(app);
            }

            window.firestoreFns = {
                collection, doc, addDoc, setDoc, getDoc, getDocs,
                deleteDoc, onSnapshot, query, orderBy, serverTimestamp
            };

            const initAuth = async () => {
                try {
                    if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
                        await signInWithCustomToken(auth, __initial_auth_token);
                    } else {
                        await signInAnonymously(auth);
                    }
                } catch (err) {
                    console.error('Firebase認証エラー:', err);
                } finally {
                    firestoreReadyResolve();
                }
            };
            initAuth();

            onAuthStateChanged(auth, (user) => {
                authUser = user;
                if (user && window.currentUser) {
                    if (typeof syncUserDataFromCloud === 'function') syncUserDataFromCloud();
                }
            });
        } catch (e) {
            console.error('Firebase初期化エラー:', e);
            firestoreReadyResolve();
        }
    } else {
        firestoreReadyResolve();
    }

    window.db = db;
    window.getAuthUser = () => authUser;
    window.appId = appId;
})();

        const STORAGE_PREFIX = window.APP_UNIQUE_ID + "_";

        let savedScrollY = 0;
        function lockBodyScroll() {
            if (document.body.dataset.scrollLocked === '1') return;
            savedScrollY = window.scrollY || window.pageYOffset || 0;
            document.body.style.position = 'fixed';
            document.body.style.top = `-${savedScrollY}px`;
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.width = '100%';
            document.body.dataset.scrollLocked = '1';
        }
        function unlockBodyScroll() {
            if (document.body.dataset.scrollLocked !== '1') return;
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.left = '';
            document.body.style.right = '';
            document.body.style.width = '';
            document.body.dataset.scrollLocked = '';
            window.scrollTo(0, savedScrollY);
        }

        function getStoredData(key, defaultVal) {
            try {
                const item = localStorage.getItem(STORAGE_PREFIX + key);
                return item ? JSON.parse(item) : defaultVal;
            } catch (e) {
                return defaultVal;
            }
        }
        function setStoredData(key, val) {
            try {
                localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(val));
            } catch (e) {}
        }

        const NOTIFICATION_CATEGORIES = ['playbackRate', 'share', 'watchLater', 'historyClear', 'resume', 'theaterMode', 'autoNext', 'download', 'account', 'data', 'system'];

        const notificationSettings = getStoredData('notifications_config', {
            playbackRate: true,
            share: true,
            watchLater: true,
            historyClear: true,
            resume: true,
            theaterMode: true,
            autoNext: true,
            download: true,
            account: true,
            data: true,
            system: true
        });

        const DEFAULT_APP_CONFIG = {
            playbackRate: 1.0,
            autoPlay: true,
            defaultVolume: 100,
            rememberMute: false,
            loop: false,
            autoNext: true,
            doubleTapSeek: 10,
            arrowKeySeek: 5,
            controlsHideDelay: 6,
            theaterModeDefault: false,
            reduceMotion: false,
            defaultSortOrder: "newest",
            accentColor: "#ea580c",
            uiScale: 100,
            recordHistory: true,
            theme: "dark"
        };
        const appConfig = Object.assign({}, DEFAULT_APP_CONFIG, getStoredData('app_config', {}));
        if (appConfig.controlsHideDelay > 0 && appConfig.controlsHideDelay < 6) appConfig.controlsHideDelay = 6;

        let searchQuery = "";
        let currentSortOrder = appConfig.defaultSortOrder;
        let isTheaterMode = false;
        let pendingResumeTime = 0;
        let controlsTimeout = null;

        function updateNotificationCategory(category, value) {
            notificationSettings[category] = value;
            setStoredData('notifications_config', notificationSettings);
        }

        function filterNotificationItems() {
            const input = document.getElementById('notifSearchInput');
            const clearBtn = document.getElementById('notifSearchClearBtn');
            const query = input.value.trim().toLowerCase();
            const items = document.querySelectorAll('.notif-item');
            let matchCount = 0;

            if (query.length > 0) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }

            items.forEach(item => {
                const title = item.getAttribute('data-title') ? item.getAttribute('data-title').toLowerCase() : '';
                const desc = item.getAttribute('data-desc') ? item.getAttribute('data-desc').toLowerCase() : '';
                
                if (title.includes(query) || desc.includes(query)) {
                    item.classList.remove('hidden');
                    item.classList.add('flex');
                    matchCount++;
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('flex');
                }
            });

            const noMatchMsg = document.getElementById('noNotifMatchMsg');
            if (matchCount === 0) {
                noMatchMsg.classList.remove('hidden');
            } else {
                noMatchMsg.classList.add('hidden');
            }
        }

        function clearNotifSearch() {
            const input = document.getElementById('notifSearchInput');
            input.value = '';
            filterNotificationItems();
        }

        function setAllNotifications(enable) {
            const categories = NOTIFICATION_CATEGORIES;
            categories.forEach(cat => {
                notificationSettings[cat] = enable;
                const checkbox = document.getElementById(`notif-${cat}`);
                if (checkbox) checkbox.checked = enable;
            });
            setStoredData('notifications_config', notificationSettings);
            showToast(enable ? "すべての通知をONにしました" : "すべての通知をOFFにしました", "system");
        }

        function openNotificationSettingsModal() {
            const categories = NOTIFICATION_CATEGORIES;
            categories.forEach(cat => {
                const checkbox = document.getElementById(`notif-${cat}`);
                if (checkbox) checkbox.checked = !!notificationSettings[cat];
            });
            if (window.refreshPushToggle) window.refreshPushToggle();
            clearNotifSearch();
            lockBodyScroll();
            document.getElementById('notificationSettingsModal').classList.remove('hidden');
        }

        function closeNotificationSettingsModal() {
            document.getElementById('notificationSettingsModal').classList.add('hidden');
            unlockBodyScroll();
        }

        function updateAppConfig(key, value) {
            appConfig[key] = value;
            setStoredData('app_config', appConfig);

            switch (key) {
                case 'playbackRate':
                    if (player) player.playbackRate = value;
                    showToast(`再生速度を ${value}x に変更しました`, 'playbackRate');
                    break;
                case 'defaultVolume':
                    if (player) { player.volume = value / 100; }
                    break;
                case 'loop':
                    if (player) player.loop = value;
                    break;
                case 'defaultSortOrder':
                    currentSortOrder = value;
                    renderPlaylist();
                    break;
                case 'theaterModeDefault':
                    if (value !== isTheaterMode) toggleTheaterMode(true);
                    break;
                case 'reduceMotion':
                    applyReduceMotion(value);
                    break;
                case 'accentColor':
                    applyAccentColor(value);
                    break;
                case 'uiScale':
                    applyUiScale(value);
                    break;
                case 'theme':
                    applyTheme(value);
                    break;
                case 'doubleTapSeek':
                    updateSkipLabels();
                    break;
            }
        }

        function darkenHexColor(hex, percent) {
            hex = (hex || '#ea580c').replace('#', '');
            if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
            const num = parseInt(hex, 16);
            let r = Math.max(0, (num >> 16) - Math.round(255 * percent / 100));
            let g = Math.max(0, ((num >> 8) & 0x00FF) - Math.round(255 * percent / 100));
            let b = Math.max(0, (num & 0x0000FF) - Math.round(255 * percent / 100));
            return '#' + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
        }

        function applyAccentColor(hex) {
            const root = document.documentElement;
            root.style.setProperty('--accent', hex);
            try { localStorage.setItem('pk_accent', hex); } catch (e) {}
            root.style.setProperty('--accent-hover', darkenHexColor(hex, 15));
            root.style.setProperty('--shadow-color', hex);
        }

        function resolveTheme(t) {
            if (t === 'auto') {
                return (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
            }
            return t === 'light' ? 'light' : 'dark';
        }

        function applyTheme(t) {
            document.documentElement.setAttribute('data-theme', resolveTheme(t));
        }

        function applyUiScale(pct) {
            document.documentElement.style.fontSize = pct + '%';
        }

        function applyReduceMotion(enabled) {
            document.documentElement.classList.toggle('reduce-motion', !!enabled);
        }

        function updateSkipLabels() {
            const sec = appConfig.doubleTapSeek;
            const leftText = document.getElementById('leftRippleText');
            const rightText = document.getElementById('rightRippleText');
            if (leftText) leftText.textContent = `${sec}秒戻る`;
            if (rightText) rightText.textContent = `${sec}秒進む`;
            const skipBackBtn = document.getElementById('skipBackBtn');
            const skipForwardBtn = document.getElementById('skipForwardBtn');
            if (skipBackBtn) skipBackBtn.title = `${sec}秒戻る`;
            if (skipForwardBtn) skipForwardBtn.title = `${sec}秒進む`;
        }

        function applyStartupConfig() {
            applyAccentColor(appConfig.accentColor);
            applyUiScale(appConfig.uiScale);
            applyTheme(appConfig.theme);
            applyReduceMotion(appConfig.reduceMotion);
            updateSkipLabels();
            if (appConfig.theaterModeDefault) toggleTheaterMode(true);
        }

        function getNextVideoId() {
            let filtered = videos.filter(v => {
                if (!searchQuery) return true;
                const titleMatch = v.title.toLowerCase().includes(searchQuery);
                const descMatch = v.desc.toLowerCase().includes(searchQuery);
                const dateMatch = v.date.includes(searchQuery);
                return titleMatch || descMatch || dateMatch;
            });
            filtered.sort(compareVideos);
            const idx = filtered.findIndex(v => v.id === activeId);
            if (idx === -1 || idx === filtered.length - 1) return null;
            return filtered[idx + 1].id;
        }

        // ================= GVN Pack(独自のバックアップ形式) =================
        // JSON → UTF-8 → 独自LZW圧縮 → 鍵ストリーム+連鎖で攪拌 → ヘッダ付与 → 独自アルファベットのBase64風テキスト
        // 注意: 難読化であり、暗号としての安全性はありません(復号に必要な情報がこのJS内にあるため)
        const GVN_PACK_HEAD = '<<GVN-PACK:1>>';
        const GVN_PACK_SECRET = 'GVN.ORG//pack//v1//k9Qz7!rT2^mXw4Lp';
        const GVN_PACK_MAGIC = [0x47, 0x56, 0x4E, 0x50];
        const GVN_PACK_ALPHABET = (() => {
            const base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'.split('');
            const rng = gvnRng(0x47564E31);
            for (let i = base.length - 1; i > 0; i--) {
                const j = rng() % (i + 1);
                const t = base[i]; base[i] = base[j]; base[j] = t;
            }
            return base.join('');
        })();

        function gvnRng(seed) {
            let a = seed >>> 0;
            return function () {
                a = (a + 0x6D2B79F5) >>> 0;
                let t = a;
                t = Math.imul(t ^ (t >>> 15), t | 1);
                t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
                return (t ^ (t >>> 14)) >>> 0;
            };
        }

        function gvnHash(bytes) {
            let h = 0x811C9DC5;
            for (let i = 0; i < bytes.length; i++) {
                h ^= bytes[i];
                h = Math.imul(h, 0x01000193) >>> 0;
            }
            return h >>> 0;
        }

        function gvnLzwEncode(input) {
            const dict = new Map();
            for (let i = 0; i < 256; i++) dict.set(String.fromCharCode(i), i);
            let next = 256;
            let w = '';
            const codes = [];
            for (let i = 0; i < input.length; i++) {
                const c = String.fromCharCode(input[i]);
                const wc = w + c;
                if (dict.has(wc)) {
                    w = wc;
                } else {
                    codes.push(dict.get(w));
                    if (next < 65535) dict.set(wc, next++);
                    w = c;
                }
            }
            if (w !== '') codes.push(dict.get(w));
            const out = new Uint8Array(codes.length * 2);
            for (let i = 0; i < codes.length; i++) {
                out[i * 2] = codes[i] >> 8;
                out[i * 2 + 1] = codes[i] & 255;
            }
            return out;
        }

        function gvnLzwDecode(bytes) {
            if (bytes.length % 2 !== 0) throw new Error('壊れたデータです');
            const dict = [];
            for (let i = 0; i < 256; i++) dict.push([i]);
            const out = [];
            let w = null;
            for (let i = 0; i < bytes.length; i += 2) {
                const k = (bytes[i] << 8) | bytes[i + 1];
                let entry;
                if (k < dict.length) entry = dict[k];
                else if (k === dict.length && w) entry = w.concat(w[0]);
                else throw new Error('壊れたデータです');
                for (let j = 0; j < entry.length; j++) out.push(entry[j]);
                if (w && dict.length < 65535) dict.push(w.concat(entry[0]));
                w = entry;
            }
            return Uint8Array.from(out);
        }

        function gvnScramble(bytes, salt, decode) {
            const secret = new TextEncoder().encode(GVN_PACK_SECRET);
            const seedBytes = new Uint8Array(secret.length + salt.length);
            seedBytes.set(secret, 0);
            seedBytes.set(salt, secret.length);
            const rng = gvnRng(gvnHash(seedBytes));
            const out = new Uint8Array(bytes.length);
            let prev = 0;
            for (let i = 0; i < bytes.length; i++) {
                const k = rng() >>> 24;
                if (!decode) {
                    const c = (((bytes[i] ^ k) + prev + (i * 31)) & 255);
                    out[i] = c;
                    prev = c;
                } else {
                    out[i] = (((bytes[i] - prev - (i * 31)) & 255) ^ k);
                    prev = bytes[i];
                }
            }
            return out;
        }

        function gvnB64Encode(bytes) {
            const A = GVN_PACK_ALPHABET;
            let out = '';
            let i = 0;
            for (; i + 2 < bytes.length; i += 3) {
                const n = (bytes[i] << 16) | (bytes[i + 1] << 8) | bytes[i + 2];
                out += A[(n >> 18) & 63] + A[(n >> 12) & 63] + A[(n >> 6) & 63] + A[n & 63];
            }
            const rem = bytes.length - i;
            if (rem === 1) {
                const n = bytes[i] << 16;
                out += A[(n >> 18) & 63] + A[(n >> 12) & 63];
            } else if (rem === 2) {
                const n = (bytes[i] << 16) | (bytes[i + 1] << 8);
                out += A[(n >> 18) & 63] + A[(n >> 12) & 63] + A[(n >> 6) & 63];
            }
            return out;
        }

        function gvnB64Decode(str) {
            const idx = {};
            for (let i = 0; i < GVN_PACK_ALPHABET.length; i++) idx[GVN_PACK_ALPHABET[i]] = i;
            const clean = str.replace(/\s+/g, '');
            if (clean.length % 4 === 1) throw new Error('壊れたデータです');
            const out = [];
            for (let i = 0; i < clean.length; i += 4) {
                const chunk = clean.slice(i, i + 4);
                const v = [];
                for (let j = 0; j < chunk.length; j++) {
                    const x = idx[chunk[j]];
                    if (x === undefined) throw new Error('壊れたデータです');
                    v.push(x);
                }
                const n = ((v[0] << 18) | (v[1] << 12) | ((v[2] || 0) << 6) | (v[3] || 0));
                out.push((n >> 16) & 255);
                if (v.length > 2) out.push((n >> 8) & 255);
                if (v.length > 3) out.push(n & 255);
            }
            return Uint8Array.from(out);
        }

        function gvnPackEncode(obj) {
            const raw = new TextEncoder().encode(JSON.stringify(obj));
            const packed = gvnLzwEncode(raw);
            const salt = new Uint8Array(4);
            if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(salt);
            else for (let i = 0; i < 4; i++) salt[i] = Math.floor(Math.random() * 256);
            const body = gvnScramble(packed, salt, false);
            const checksum = gvnHash(packed);
            const head = new Uint8Array(17);
            head.set(GVN_PACK_MAGIC, 0);
            head[4] = 1;
            head.set(salt, 5);
            head[9] = (raw.length >>> 24) & 255; head[10] = (raw.length >>> 16) & 255; head[11] = (raw.length >>> 8) & 255; head[12] = raw.length & 255;
            head[13] = (checksum >>> 24) & 255; head[14] = (checksum >>> 16) & 255; head[15] = (checksum >>> 8) & 255; head[16] = checksum & 255;
            const all = new Uint8Array(head.length + body.length);
            all.set(head, 0);
            all.set(body, head.length);
            const text = gvnB64Encode(all);
            const lines = text.match(/.{1,64}/g) || [];
            return GVN_PACK_HEAD + '\n' + lines.join('\n') + '\n';
        }

        function gvnPackDecode(text) {
            const t = String(text || '').trim();
            if (!t.startsWith(GVN_PACK_HEAD)) throw new Error('GVN Pack形式のファイルではありません');
            const all = gvnB64Decode(t.slice(GVN_PACK_HEAD.length));
            if (all.length < 17) throw new Error('壊れたデータです');
            for (let i = 0; i < 4; i++) if (all[i] !== GVN_PACK_MAGIC[i]) throw new Error('GVN Pack形式のファイルではありません');
            if (all[4] !== 1) throw new Error('未対応のバージョンです');
            const salt = all.slice(5, 9);
            const rawLen = ((all[9] << 24) | (all[10] << 16) | (all[11] << 8) | all[12]) >>> 0;
            const checksum = ((all[13] << 24) | (all[14] << 16) | (all[15] << 8) | all[16]) >>> 0;
            const packed = gvnScramble(all.slice(17), salt, true);
            if (gvnHash(packed) !== checksum) throw new Error('ファイルが壊れているか、書き換えられています');
            const raw = gvnLzwDecode(packed);
            if (raw.length !== rawLen) throw new Error('ファイルが壊れています');
            return JSON.parse(new TextDecoder().decode(raw));
        }

        // バックアップに含めない・読み込まない項目(ログイン情報や一時データ)
        function isBackupExcludedKey(key) {
            return key.startsWith('session_') || key === 'pending_link';
        }

        function exportUserData() {
            const data = {};
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(STORAGE_PREFIX)) {
                    const shortKey = key.slice(STORAGE_PREFIX.length);
                    if (isBackupExcludedKey(shortKey)) continue;
                    data[shortKey] = localStorage.getItem(key);
                }
            }
            const payload = { app: 'GVN', site: window.APP_UNIQUE_ID, exportedAt: Date.now(), data: data };
            const blob = new Blob([gvnPackEncode(payload)], { type: 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${window.APP_UNIQUE_ID}_backup_${new Date().toISOString().slice(0,10)}.gvn`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
            showToast("データをエクスポートしました", "data");
        }

        function importUserData(fileInput) {
            const file = fileInput.files && fileInput.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const text = String(e.target.result || '');
                    let payload;
                    if (text.trim().startsWith('{')) {
                        // 以前のJSON形式のバックアップ
                        payload = { site: window.APP_UNIQUE_ID, data: JSON.parse(text) };
                    } else {
                        payload = gvnPackDecode(text);
                    }
                    if (!payload || typeof payload.data !== 'object' || payload.data === null) throw new Error('データがありません');
                    if (payload.site && payload.site !== window.APP_UNIQUE_ID) {
                        if (!confirm(`別のサイト(${payload.site})のバックアップです。読み込みますか?`)) return;
                    }
                    Object.keys(payload.data).forEach(key => {
                        if (isBackupExcludedKey(key)) return;
                        localStorage.setItem(STORAGE_PREFIX + key, String(payload.data[key]));
                    });
                    showToast("データを読み込みました。再読み込みします", "data");
                    setTimeout(() => location.reload(), 1000);
                } catch (err) {
                    showToast("ファイルの読み込みに失敗しました(" + (err && err.message ? err.message : '形式エラー') + ")", "data");
                }
            };
            reader.readAsText(file);
            fileInput.value = '';
        }

        function buildMyPageHTML() {
            const uniqueWatchedIds = [...new Set(userWatchHistory.map(h => h.id))];
            const watchedCount = uniqueWatchedIds.length;
            const savedCount = userSaved.length;
            const totalCount = videos.length;
            const recent = userWatchHistory.slice(0, 6)
                .map(h => videos.find(v => v.id === h.id))
                .filter(Boolean);

            const recentHtml = recent.length > 0 ? recent.map(v => `
                <div onclick="closeMyPage(); loadMedia(${v.id});" class="cursor-pointer group">
                    <div class="aspect-video rounded-lg overflow-hidden border border-brandBorder relative bg-brandBg">
                        <img src="${mediaUrl(v.thumbnail)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="">
                        <span class="absolute bottom-1 right-1 bg-black/70 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">${v.duration || ''}</span>
                    </div>
                    <p class="text-[11px] text-brandText font-bold mt-1 truncate">${v.title || '(無題)'}</p>
                </div>
            `).join('') : `<p class="text-xs text-brandMuted col-span-3 sm:col-span-4 text-center py-10">まだ視聴履歴がありません</p>`;

            return `
            <div id="myPageModal" class="fixed inset-0 bg-brandBg z-[60] flex flex-col opacity-0 translate-y-3 transition-all duration-300">
                <div class="flex items-center gap-3 px-4 sm:px-6 py-4 border-b border-brandBorder bg-brandSurface flex-shrink-0 shadow-sm">
                    <button onclick="closeMyPage()" class="p-2 -ml-2 rounded-full hover:bg-brandBg transition active:scale-90 text-brandText">
                        <i data-lucide="arrow-left" class="w-5 h-5"></i>
                    </button>
                    <h1 class="text-base font-black text-brandText tracking-wide flex items-center gap-2">
                        <i data-lucide="layout-dashboard" class="w-4 h-4 text-brandAccent"></i> マイページ
                    </h1>
                </div>

                <div class="flex-1 overflow-y-auto scrollbar-thin" id="myPageContent">
                    <div class="max-w-2xl mx-auto p-5 sm:p-8">

                        <div class="flex items-center gap-4 mb-8 pb-6 border-b border-brandBorder">
                            <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-brandSurface border-2 border-brandAccent overflow-hidden flex items-center justify-center flex-shrink-0 shadow-lg shadow-brandAccent/20">
                                ${currentUserAvatar ? `<img src="${currentUserAvatar}" class="w-full h-full object-cover" alt="">` : `<i data-lucide="user" class="w-10 h-10 text-brandMuted"></i>`}
                            </div>
                            <div class="min-w-0">
                                <p class="text-xl sm:text-2xl font-black text-brandText truncate">${currentUser || 'ゲスト'}</p>
                                ${currentUserDiscordId ? `<p onclick="navigator.clipboard && navigator.clipboard.writeText('${currentUserDiscordId}').then(()=>showToast('IDをコピーしました','account'))" class="text-[11px] text-brandMuted font-mono mt-0.5 cursor-pointer active:opacity-60 truncate" title="タップでコピー">ID: ${currentUserDiscordId}</p>` : ''}
                                <p class="text-xs text-brandAccent font-bold flex items-center gap-1 mt-1"><i data-lucide="check-circle" class="w-3.5 h-3.5"></i> ログイン中</p>
                            </div>
                        </div>

                        <div class="grid grid-cols-3 gap-3 mb-8">
                            <div class="bg-brandSurface border border-brandBorder rounded-xl p-4 text-center">
                                <p class="text-2xl sm:text-3xl font-black text-brandAccent">${watchedCount}</p>
                                <p class="text-[10px] sm:text-xs text-brandMuted font-bold mt-1">視聴済み</p>
                            </div>
                            <div class="bg-brandSurface border border-brandBorder rounded-xl p-4 text-center">
                                <p class="text-2xl sm:text-3xl font-black text-brandAccent">${savedCount}</p>
                                <p class="text-[10px] sm:text-xs text-brandMuted font-bold mt-1">あとで見る</p>
                            </div>
                            <div class="bg-brandSurface border border-brandBorder rounded-xl p-4 text-center">
                                <p class="text-2xl sm:text-3xl font-black text-brandAccent">${totalCount}</p>
                                <p class="text-[10px] sm:text-xs text-brandMuted font-bold mt-1">全コンテンツ</p>
                            </div>
                        </div>

                        <h3 class="text-xs font-bold text-brandMuted mb-3 flex items-center gap-1.5"><i data-lucide="clock" class="w-3.5 h-3.5"></i> 最近見た動画</h3>
                        <div class="grid grid-cols-3 sm:grid-cols-4 gap-3 mb-8">
                            ${recentHtml}
                        </div>

                        <h3 class="text-xs font-bold text-brandMuted mb-3 flex items-center gap-1.5"><i data-lucide="zap" class="w-3.5 h-3.5"></i> クイックアクション</h3>
                        <div class="grid grid-cols-2 gap-2.5 mb-2">
                            <button onclick="closeMyPage(); openHistoryModal();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="history" class="w-4 h-4 text-brandMuted"></i> 視聴履歴</button>
                            <button onclick="closeMyPage(); openSavesModal();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="bookmark" class="w-4 h-4 text-brandMuted"></i> あとで見る</button>
                            <button onclick="closeMyPage(); openSettings();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="settings" class="w-4 h-4 text-brandMuted"></i> 設定</button>
                            <button onclick="closeMyPage(); openNotificationSettingsModal();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="bell" class="w-4 h-4 text-brandMuted"></i> 通知設定</button>
                            <button onclick="closeMyPage(); showShortcutsModal();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="keyboard" class="w-4 h-4 text-brandMuted"></i> ショートカット</button>
                            <button onclick="exportUserData();" class="flex items-center gap-2 text-xs font-bold text-brandText bg-brandSurface border border-brandBorder hover:border-brandAccent rounded-lg px-3 py-3 transition"><i data-lucide="download" class="w-4 h-4 text-brandMuted"></i> データ保存</button>
                        </div>

                        <button onclick="closeMyPage(); logout();" class="w-full mt-6 flex items-center justify-center gap-2 text-xs font-bold text-red-500 bg-red-950/20 border border-red-900/50 hover:bg-red-950/40 rounded-lg px-3 py-3.5 transition">
                            <i data-lucide="log-out" class="w-4 h-4"></i> ログアウト
                        </button>
                    </div>
                </div>
            </div>`;
        }

        function openMyPage() {
            if (!currentUser) {
                showToast("マイページはログイン後にご利用いただけます", "account");
                return;
            }
            const existing = document.getElementById('myPageModal');
            if (existing) existing.remove();

            document.body.insertAdjacentHTML('beforeend', buildMyPageHTML());
            const modal = document.getElementById('myPageModal');

            lockBodyScroll();
            lucide.createIcons();

            requestAnimationFrame(() => {
                modal.classList.remove('opacity-0', 'translate-y-3');
            });
        }

        function closeMyPage() {
            const modal = document.getElementById('myPageModal');
            if (!modal) return;
            modal.classList.add('opacity-0', 'translate-y-3');
            unlockBodyScroll();
            setTimeout(() => modal.remove(), 300);
        }

        function resetAllSettingsAndData() {
            if (!confirm("設定とデータ(履歴・お気に入り・視聴位置・設定。アカウントの「あとで見る」は消えません)をすべて初期化します。よろしいですか？")) return;
            const keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key && key.startsWith(STORAGE_PREFIX)) keysToRemove.push(key);
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));
            showToast("初期化しました。再読み込みします", "data");
            setTimeout(() => location.reload(), 1000);
        }

        function populateSettingsInputs() {
            const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };
            const setChecked = (id, val) => { const el = document.getElementById(id); if (el) el.checked = !!val; };

            setVal('config-playbackRate', appConfig.playbackRate);
            setChecked('config-autoPlay', appConfig.autoPlay);
            setVal('config-defaultVolume', appConfig.defaultVolume);
            const volLabel = document.getElementById('volumeValueLabel');
            if (volLabel) volLabel.textContent = appConfig.defaultVolume;
            setChecked('config-rememberMute', appConfig.rememberMute);
            setChecked('config-loop', appConfig.loop);
            setChecked('config-autoNext', appConfig.autoNext);
            setVal('config-doubleTapSeek', appConfig.doubleTapSeek);
            setVal('config-arrowKeySeek', appConfig.arrowKeySeek);
            setVal('config-controlsHideDelay', appConfig.controlsHideDelay);
            setChecked('config-theaterModeDefault', appConfig.theaterModeDefault);
            setChecked('config-reduceMotion', appConfig.reduceMotion);
            setVal('config-defaultSortOrder', appConfig.defaultSortOrder);
            setVal('config-accentColor', appConfig.accentColor);
            setVal('config-uiScale', appConfig.uiScale);
            setVal('config-theme', appConfig.theme);
            setChecked('config-recordHistory', appConfig.recordHistory);
        }

        let currentUser = null;
        let currentUserAvatar = "";
        let currentUserDiscordId = "";
        let userWatchHistory = [];
        let userFavorites = [];
        let userResumeTimes = {};

        function displayLoginError(msgHTML) {
            const errBox = document.getElementById('loginError');
            const errText = document.getElementById('loginErrorMsg');
            const btnArea = document.getElementById('loginBtnContainer');
            const loadArea = document.getElementById('loadingArea');

            clearInterval(dotInterval);
            loadArea.classList.add('hidden');
            loadArea.classList.remove('flex');
            btnArea.classList.remove('hidden');

            errText.innerHTML = msgHTML;
            errBox.classList.remove('hidden');
            errBox.classList.add('flex');
            lucide.createIcons();
        }

async function exchangeDiscordCode(code, clientId, redirectUri) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 60000);
    try {
        const res = await fetch(String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '') + '/discord/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, clientId, redirectUri }),
            signal: ctrl.signal
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok || !j.access_token) throw new Error(j.error || ('HTTP ' + res.status));
        return j.access_token;
    } finally {
        clearTimeout(timer);
    }
}

function newOAuthState(provider) {
    localStorage.setItem('discord_oauth_provider', provider || 'discord');
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) => x.toString(16).padStart(2, '0')).join('');
    // 戻り先のサイトも一緒に入れる(バックエンドが読んで、このサイトへ戻す)
    const state = btoa(JSON.stringify({ r: location.origin + location.pathname, n: nonce })).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    localStorage.setItem('discord_oauth_state', state);
    return state;
}

function takeOAuthState(state) {
    const saved = localStorage.getItem('discord_oauth_state');
    localStorage.removeItem('discord_oauth_state');
    return !!saved && saved === state;
}

        function wakeAuthServer() {
            try {
                const base = String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '');
                if (base) fetch(base + '/', { mode: 'no-cors', cache: 'no-store', keepalive: true }).catch(() => {});
            } catch (e) {}
        }

        let chatterCfg = null;
        async function loadChatterButton() {
            try {
                const base = String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '');
                if (!base) return;
                const res = await fetch(base + '/chatter/config?siteId=' + encodeURIComponent(window.APP_UNIQUE_ID), { cache: 'no-store' });
                const j = await res.json();
                if (j && j.clientId && j.authorizeUrl) chatterCfg = j;   // ボタンは常に表示する。入れるかどうかは、押したときに確認する
            } catch (e) {}
        }

        function loginWithChatter() {
            wakeAuthServer();
            if (!chatterCfg) { displayLoginError('Chatterログインの準備ができていません。少し待ってからもう一度お試しください'); loadChatterButton(); return; }
            if (!chatterCfg.enabled) { displayLoginError('このサイトのChatterログインは、まだ準備中です'); return; }
            const authUrl = new URL(chatterCfg.authorizeUrl);
            authUrl.searchParams.set('client_id', chatterCfg.clientId);
            authUrl.searchParams.set('redirect_uri', String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '') + '/discord/callback');
            authUrl.searchParams.set('response_type', 'code');
            authUrl.searchParams.set('scope', 'identify channels');
            authUrl.searchParams.set('state', newOAuthState('chatter'));
            window.location.href = authUrl.toString();
        }

        async function handleChatterCallback(code, state) {
            const errBox = document.getElementById('loginError');
            const btnArea = document.getElementById('loginBtnContainer');
            const loadArea = document.getElementById('loadingArea');
            const loadMsg = document.getElementById('loadingMsg');
            errBox.classList.add('hidden');
            btnArea.classList.add('hidden');
            loadArea.classList.remove('hidden');
            loadArea.classList.add('flex');
            clearInterval(dotInterval);
            startDots();
            if (loadMsg) loadMsg.textContent = 'Chatterで確認しています';
            window.history.replaceState({}, document.title, window.location.pathname);
            const reasons = { 'not-member': '許可されたChatterのチャンネルに入っていません', 'no-role': 'このチャンネルでのロールが足りません', 'not-registered': 'Chatterのアカウント登録が済んでいません', 'chatter-disabled': 'このサイトのChatterログインは停止中です' };
            if (!takeOAuthState(state)) { displayLoginError('認証の確認に失敗しました。もう一度ログインしてください'); return; }
            const base = String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '');
            try {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 60000);
                const res = await fetch(base + '/chatter/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ siteId: window.APP_UNIQUE_ID, code, redirectUri: base + '/discord/callback' }),
                    signal: ctrl.signal
                });
                clearTimeout(timer);
                const data = await res.json().catch(() => null);
                if (!data || !data.success) {
                    displayLoginError(reasons[data && data.error] || ('Chatter認証に失敗しました(' + ((data && data.error) || ('HTTP ' + res.status)) + ')'));
                    return;
                }
                clearInterval(dotInterval);
                setStoredData('session_auth_token', data.token);
                setStoredData('session_user', data.username);
                setStoredData('session_avatar', data.avatar || '');
                setStoredData('session_discord_id', '');
                setStoredData('session_discord_username', '');
                setStoredData('session_discord_roles', []);
                applyLoginState(data.username, data.avatar || '', '');
            } catch (e) {
                displayLoginError('Chatter認証に失敗しました(' + (e && e.name === 'AbortError' ? '時間切れ' : (e && e.message)) + ')');
            }
        }

        function loginWithDiscord() {
            wakeAuthServer();
            if (!DISCORD_CONFIG["verify-url"] || !DISCORD_CONFIG["client-id"]) {
                displayLoginError('Discordの設定が読み込まれていません(discord-config-adminで保存してください)');
                return;
            }
            const authUrl = new URL(DISCORD_CONFIG["verify-url"]);
            authUrl.searchParams.set('redirect_uri', String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '') + '/discord/callback');
            authUrl.searchParams.set('response_type', 'code');
            authUrl.searchParams.set('state', newOAuthState());
            window.location.href = authUrl.toString();
        }

        async function fetchGuildMember(token) {
            let res = null;
            for (let i = 0; i < 3; i++) {
                res = await fetch(`https://discord.com/api/v10/users/@me/guilds/${DISCORD_CONFIG["server-id"]}/member`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                if (res.status !== 429 && res.status < 500) return res;
                let ra = Number(res.headers.get('retry-after'));
                // Discordが指定する秒数は本文に入っている。その分だけ待ってから、もう一度聞く
                try { ra = (await res.clone().json()).retry_after || ra; } catch (e) {}
                if (i === 2 || ra > 8) return res; // 長く待たされるときは、すぐ知らせる
                await new Promise(r => setTimeout(r, Math.max(isFinite(ra) ? ra * 1000 + 300 : 0, 1000 * (i + 1))));
            }
            return res;
        }

        async function handleDiscordCallback() {
            const urlParams = new URLSearchParams(window.location.search);
            const code = urlParams.get('code');
            const state = urlParams.get('state');
            // Discordから戻ったときの code= は1回限りの合言葉。読み取ったらすぐアドレスから消す
            if (code) {
                const clean = new URL(window.location.href);
                clean.searchParams.delete('code');
                clean.searchParams.delete('state');
                window.history.replaceState(null, '', clean.toString());
            }

            if (!code) {
                // Discordで「キャンセル」したときなど
                if (urlParams.get('error') && state) window.history.replaceState({}, document.title, window.location.pathname);
                return;
            }

            if (localStorage.getItem('discord_oauth_provider') === 'chatter') {
                localStorage.removeItem('discord_oauth_provider');
                return handleChatterCallback(code, state);
            }
            localStorage.removeItem('discord_oauth_provider');
            const errBox = document.getElementById('loginError');
            const btnArea = document.getElementById('loginBtnContainer');
            const loadArea = document.getElementById('loadingArea');
            const loadTextContainer = document.getElementById('loadingTextContainer');

            errBox.classList.add('hidden');
            btnArea.classList.add('hidden');
            loadArea.classList.remove('hidden');
            loadArea.classList.add('flex');
            
            const loadMsg = document.getElementById('loadingMsg');
            const wait = (ms) => new Promise(r => setTimeout(r, ms));
            const setStep = async (msg) => {
                if (loadMsg) loadMsg.textContent = msg;
                await wait(0);
            };
            if (loadTextContainer) {
                loadTextContainer.classList.remove('hidden');
            }
            clearInterval(dotInterval);
            startDots();
            await setStep('DiscordのAPIを取得しています');

            window.history.replaceState({}, document.title, window.location.pathname);

            try {
                let token = '';
                if (takeOAuthState(state)) {
                    try {
                        token = await exchangeDiscordCode(code, DISCORD_CONFIG["client-id"], String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '') + '/discord/callback');
                    } catch (e) {
                        clearInterval(dotInterval);
                        displayLoginError('Discord認証に失敗しました(' + e.message + ')');
                        return;
                    }
                } else {
                    clearInterval(dotInterval);
                    displayLoginError('認証の確認に失敗しました。もう一度ログインしてください');
                    return;
                }

                await setStep('ユーザー情報を取得しています');
                const memberPromise = fetchGuildMember(token);   // 同時に始める(待ち時間を短くする)
                memberPromise.catch(() => {});
                const userRes = await fetch('https://discord.com/api/v10/users/@me', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (!userRes.ok) {
                    throw new Error('AUTH_FAILED');
                }

                const userData = await userRes.json();
                
                let avatarUrl = "";
                if (userData.avatar) {
                    avatarUrl = `https://cdn.discordapp.com/avatars/${userData.id}/${userData.avatar}.png`;
                } else if (userData.id) {
                    const defaultIndex = Number(BigInt(userData.id) % 5n);
                    avatarUrl = `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
                }

                await setStep('サーバーのメンバー情報を取得しています');
                const guildMemberRes = await memberPromise;

                if (!guildMemberRes.ok && guildMemberRes.status !== 404 && guildMemberRes.status !== 403) {
                    clearInterval(dotInterval);
                    let detail = 'HTTP ' + guildMemberRes.status;
                    try {
                        const j = await guildMemberRes.clone().json();
                        if (j && j.retry_after) detail += ', ' + Math.ceil(j.retry_after) + '秒待つ';
                        if (j && j.message) detail += ', ' + String(j.message).slice(0, 60);
                    } catch (e) {}
                    displayLoginError(guildMemberRes.status === 429 || guildMemberRes.status >= 500 ? 'Discordが混み合っています。少し待ってからもう一度ログインしてください(' + detail + ')' : 'Discord認証に失敗しました。もう一度ログインしてください(' + detail + ')');
                    return;
                }

                if (!guildMemberRes.ok) {
                    displayLoginError(`ロールを所持していません<br><a href="${DISCORD_CONFIG["invite-url"]}" target="_blank" class="underline font-bold text-amber-400">${DISCORD_CONFIG["invite-url"]}</a> でロールを購入してください`);
                    return;
                }

                const memberData = await guildMemberRes.json();
                await setStep('ロールを確認しています');
                const hasRole = memberData.roles && memberData.roles.some(role => String(role) === String(DISCORD_CONFIG["role-id"]));
                        try { setStoredData('session_discord_roles', (memberData.roles || []).map(String)); refilterVideos(); } catch (e) {}

                if (hasRole) {
                    await setStep('ログイン情報を保存しています');
                    clearInterval(dotInterval);
                    const discordUsername = userData.global_name || userData.username || "DiscordUser";
                    setStoredData('session_user', discordUsername);
                    setStoredData('session_avatar', avatarUrl);
                    setStoredData('session_token', token);
                    setStoredData('session_discord_id', userData.id || '');
                    setStoredData('session_discord_username', userData.username || '');
                    setStoredData('session_token_checked_at', Date.now());
                    if (userData.id) setStoredData('session_account_key', 'dc_' + userData.id);
                    applyLoginState(discordUsername, avatarUrl, userData.id || '');
                } else {
                    displayLoginError(`ロールを所持していません<br><a href="${DISCORD_CONFIG["invite-url"]}" target="_blank" class="underline font-bold text-amber-400">${DISCORD_CONFIG["invite-url"]}</a> でロールを購入してください`);
                }
            } catch (err) {
                displayLoginError('Discord認証に失敗しました');
            }
        }

        // ================= Face ID(パスキー)でのロック・ログイン =================
        const PK_FLAG = 'pk_lock_on';      // この端末でFace IDのロックがONか(サイトごとに別のオリジンなので、接頭辞なし)
        const PK_CRED = 'pk_lock_cred';    // 登録したパスキーのID
        let pkAuthBusy = false;
        let pkDisableArmed = 0;

        const PK_LOCK_SVG = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';

        // SETTINGで設定されている色(アクセントカラー)。未設定なら、前回の色、なければ標準のオレンジ
        function pkAccentHex() {
            let h = '';
            try { h = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim(); } catch (e) {}
            if (!/^#[0-9a-f]{6}$/i.test(h)) { try { h = localStorage.getItem('pk_accent') || ''; } catch (e) {} }
            return /^#[0-9a-f]{6}$/i.test(h) ? h : '#ea580c';
        }
        function pkRgba(hex, a) {
            const n = parseInt(hex.slice(1), 16);
            return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
        }
        function stylePkOverlay() {
            const b = document.getElementById('pkLockBtn');
            if (!b) return;
            const c = pkAccentHex();
            b.style.color = c;
            b.style.borderColor = c;
            b.style.boxShadow = '0 0 18px ' + pkRgba(c, 0.45);
        }

        function pkLockOn() { try { return localStorage.getItem(PK_FLAG) === '1'; } catch (e) { return false; } }

        function pkSupported() { return !!(window.PublicKeyCredential && navigator.credentials && navigator.credentials.create); }

        function pkB64ToBuf(s) {
            s = String(s || '').replace(/-/g, '+').replace(/_/g, '/');
            while (s.length % 4) s += '=';
            const bin = atob(s);
            const out = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
            return out.buffer;
        }

        function pkBufToB64(buf) {
            const bytes = new Uint8Array(buf);
            let bin = '';
            for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
            return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
        }

        async function pkPost(path, body) {
            const base = trackBase();
            if (!base) throw new Error('認証サーバーのURLが設定されていません');
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 60000);
            try {
                const res = await fetch(base + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ctrl.signal });
                const json = await res.json().catch(() => ({}));
                if (!res.ok || !json.success) throw Object.assign(new Error(json.error || ('HTTP ' + res.status)), { status: res.status });
                return json;
            } finally { clearTimeout(timer); }
        }

        // ---- 認証画面(アプリを開いた瞬間・アプリを切り替えたときに表示) ----
        function ensurePkOverlay() {
            let o = document.getElementById('pkLock');
            if (o) return o;
            o = document.createElement('div');
            o.id = 'pkLock';
            o.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;visibility:visible;');
            o.innerHTML = '<button id="pkLockBtn" type="button" style="display:flex;align-items:center;gap:10px;background:transparent;color:#ea580c;border:1px solid currentColor;border-radius:16px;padding:16px 30px;font:700 16px \'IBM Plex Mono\',ui-monospace,monospace;cursor:pointer;-webkit-tap-highlight-color:transparent;">' + PK_LOCK_SVG + '<span>認証する</span></button><p id="pkLockMsg" style="margin:0;min-height:16px;max-width:80%;text-align:center;color:#ff6b6b;font:12px ui-monospace,monospace;"></p>';
            (document.body || document.documentElement).appendChild(o);
            return o;
        }

        function bindPkOverlay() {
            const btn = document.getElementById('pkLockBtn');
            if (btn && !btn.dataset.bound) { btn.dataset.bound = '1'; btn.addEventListener('click', pkUnlock); }
        }

        function showPkLock() {
            if (!pkLockOn()) return;
            const o = ensurePkOverlay();
            o.style.display = 'flex';
            document.documentElement.classList.add('pk-lock');
            bindPkOverlay();
            stylePkOverlay();
            prefetchAuthOptions();
        }

        function hidePkLock() {
            const o = document.getElementById('pkLock');
            if (o) o.style.display = 'none';
            document.documentElement.classList.remove('pk-lock');
        }

        function setPkMsg(msg) { const m = document.getElementById('pkLockMsg'); if (m) m.textContent = msg || ''; }

        let pkIgnoreUntil = 0;
        function pkLockNow() { if (pkLockOn() && !pkAuthBusy && Date.now() >= pkIgnoreUntil) showPkLock(); }

        // 認証に成功したあと: パスワードのアカウントなら、ログイン状態にする(別のアカウントや未ログインなら切り替えて再読み込み)
        function applyPasskeyLogin(out) {
            if (out.type === 'pw') {
                const sameUser = getStoredData('session_user', '') === out.username && getStoredData('session_auth_token', '');
                setStoredData('session_account_key', out.accountKey);
                setStoredData('session_auth_token', out.token);
                setStoredData('session_user', out.username);
                setStoredData('session_avatar', '');
                if (!sameUser) {
                    setStoredData('session_discord_id', '');
                    try { sessionStorage.setItem('pk_unlock_once', String(Date.now())); } catch (e) {}
                    location.reload();
                    return true;
                }
            }
            return false;
        }

        // 認証の準備(サーバーから受け取る一回きりの確認コード)を先に済ませておく。
        // iPhoneは、ボタンを押した直後でないとFace IDの画面を出せないので、押す前に通信を終えておく
        let pkAuthOpts = null;
        let pkRegOpts = null;
        const PK_OPTS_FRESH_MS = 240000;
        const pkFresh = (o) => !!(o && Date.now() - o.t < PK_OPTS_FRESH_MS);

        async function prefetchAuthOptions() {
            if (!pkLockOn() || pkFresh(pkAuthOpts) || pkAuthOpts === 'loading') return;
            pkAuthOpts = 'loading';
            try {
                const credId = localStorage.getItem(PK_CRED) || '';
                const data = await pkPost('/passkey/auth-options', { siteId: window.APP_UNIQUE_ID, credIds: credId ? [credId] : [] });
                pkAuthOpts = { t: Date.now(), data };
            } catch (e) { pkAuthOpts = null; }
        }

        async function prefetchPasskeyOptions() {
            if (pkLockOn() || !pkSupported() || pkFresh(pkRegOpts) || pkRegOpts === 'loading') return;
            const cred = gateCredentials();
            const accountKey = currentAccountKey();
            if (!cred || !accountKey) return;
            pkRegOpts = 'loading';
            try {
                const data = await pkPost('/passkey/register-options', Object.assign({ siteId: window.APP_UNIQUE_ID, accountKey }, cred));
                pkRegOpts = { t: Date.now(), data };
            } catch (e) { pkRegOpts = null; }
        }

        function pkSerializeAssertion(assertion) {
            const r = assertion.response;
            return {
                id: assertion.id,
                rawId: pkBufToB64(assertion.rawId),
                type: assertion.type,
                response: {
                    clientDataJSON: pkBufToB64(r.clientDataJSON),
                    authenticatorData: pkBufToB64(r.authenticatorData),
                    signature: pkBufToB64(r.signature),
                    userHandle: r.userHandle ? pkBufToB64(r.userHandle) : ''
                }
            };
        }

        async function pkUnlock() {
            if (pkAuthBusy) return;
            const btn = document.getElementById('pkLockBtn');
            if (!pkSupported()) { setPkMsg('この端末(ブラウザ)はパスキーに対応していません'); return; }
            // 準備済みの確認コードがあれば、通信を待たずに、すぐFace IDの画面を出す
            const ready = pkFresh(pkAuthOpts) ? pkAuthOpts.data : null;
            if (!ready) {
                setPkMsg('準備しています…');
                await prefetchAuthOptions();
                if (pkFresh(pkAuthOpts)) setPkMsg('準備できました。もう一度押してください');
                else setPkMsg('認証サーバーに接続できません。しばらくしてから、もう一度押してください');
                return;
            }
            pkAuthOpts = null;
            pkAuthBusy = true;
            setPkMsg('');
            if (btn) btn.style.opacity = '0.5';
            try {
                const assertion = await navigator.credentials.get({ publicKey: {
                    challenge: pkB64ToBuf(ready.challenge),
                    allowCredentials: (ready.allowCredentials || []).map(id => ({ type: 'public-key', id: pkB64ToBuf(id) })),
                    userVerification: 'required',
                    timeout: 60000
                } });
                const out = await pkPost('/passkey/auth-verify', { siteId: window.APP_UNIQUE_ID, credential: pkSerializeAssertion(assertion) });
                if (applyPasskeyLogin(out)) return;
                hidePkLock();
            } catch (e) {
                const name = e && e.name;
                if (e && e.status === 404) {
                    // サーバーにパスキーが無い(アカウント削除など)ときは、ロックを解除して閉じ込められないようにする
                    try { localStorage.removeItem(PK_FLAG); localStorage.removeItem(PK_CRED); } catch (err) {}
                    hidePkLock();
                    updatePasskeyRow();
                    return;
                }
                setPkMsg(name === 'NotAllowedError' ? '認証がキャンセルされました。もう一度押してください' : ('認証できませんでした(' + ((e && e.message) || name || 'error') + ')'));
                pushAppLog('エラー', 'パスキー認証: ' + ((e && e.message) || name));
                prefetchAuthOptions();
            } finally {
                pkIgnoreUntil = Date.now() + 1500;
                pkAuthBusy = false;
                if (btn) btn.style.opacity = '1';
            }
        }

        // ---- 設定画面の「Face ID: ON/OFF」 ----
        function updatePasskeyRow() {
            const b = document.getElementById('pkSettingBtn');
            if (!b) return;
            if (!pkSupported()) { b.textContent = 'Face ID: 非対応'; b.disabled = true; return; }
            b.disabled = false;
            b.textContent = 'Face ID: ' + (pkLockOn() ? 'ON' : 'OFF');
            b.classList.toggle('active', pkLockOn());
            prefetchPasskeyOptions();
        }

        function registerPasskey() {
            const cred = gateCredentials();
            if (!cred) { showToast('ログインしてから設定してください(古いログインの場合は、一度ログインし直してください)', 'system'); return; }
            if (!pkSupported()) { showToast('この端末(ブラウザ)はパスキーに対応していません', 'system'); return; }
            const accountKey = currentAccountKey();
            if (!accountKey) { showToast('アカウントを確認できません。ログインし直してください', 'system'); return; }
            const opts = pkFresh(pkRegOpts) ? pkRegOpts.data : null;
            if (!opts) {
                // 準備がまだのときだけ、準備を待つ(準備済みなら、下で、押した瞬間にFace IDの画面を出す)
                showToast('準備しています…少しお待ちください', 'system');
                prefetchPasskeyOptions().then(() => { showToast(pkFresh(pkRegOpts) ? '準備できました。もう一度押してください' : '認証サーバーに接続できませんでした', 'system'); });
                return;
            }
            pkRegOpts = null;
            pkAuthBusy = true;
            // ここでは、通信を待たずに、すぐパスキーの追加画面を出す
            const createPromise = navigator.credentials.create({ publicKey: {
                rp: { name: opts.rpName },
                user: { id: pkB64ToBuf(opts.user.id), name: opts.user.name, displayName: opts.user.displayName },
                challenge: pkB64ToBuf(opts.challenge),
                pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
                authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'required', requireResidentKey: true, userVerification: 'required' },
                attestation: 'none',
                excludeCredentials: (opts.excludeCredentials || []).map(id => ({ type: 'public-key', id: pkB64ToBuf(id) })),
                timeout: 60000
            } });
            (async () => {
                try {
                    const created = await createPromise;
                    const r = created.response;
                    await pkPost('/passkey/register-verify', Object.assign({ siteId: window.APP_UNIQUE_ID, accountKey, credential: {
                        id: created.id,
                        rawId: pkBufToB64(created.rawId),
                        type: created.type,
                        response: { clientDataJSON: pkBufToB64(r.clientDataJSON), attestationObject: pkBufToB64(r.attestationObject) }
                    } }, cred));
                    localStorage.setItem(PK_CRED, created.id);
                    localStorage.setItem(PK_FLAG, '1');
                    showToast('Face IDを設定しました。アプリを閉じると、次に開いたときから認証が必要になります', 'system');
                } catch (e) {
                    const name = e && e.name;
                    if (name === 'InvalidStateError') showToast('この端末には、すでにパスキーが登録されています', 'system');
                    else if (name === 'NotAllowedError') showToast('Face IDの設定がキャンセルされました', 'system');
                    else showToast('Face IDを設定できませんでした(' + ((e && e.message) || name || 'error') + ')', 'system');
                    pushAppLog('エラー', 'パスキー登録: ' + ((e && e.message) || name));
                } finally {
                    pkIgnoreUntil = Date.now() + 1500;
                    pkAuthBusy = false;
                    updatePasskeyRow();
                }
            })();
        }

        async function disablePasskey() {
            const cred = gateCredentials();
            const credId = localStorage.getItem(PK_CRED) || '';
            try {
                if (cred && credId) await pkPost('/passkey/remove', Object.assign({ siteId: window.APP_UNIQUE_ID, credId }, cred));
                localStorage.removeItem(PK_FLAG);
                localStorage.removeItem(PK_CRED);
                showToast('Face IDをOFFにしました(端末のパスキーは、iPhoneの設定の「パスワード」から削除できます)', 'system');
            } catch (e) {
                showToast('Face IDをOFFにできませんでした(' + ((e && e.message) || 'error') + ')', 'system');
            }
            updatePasskeyRow();
        }

        function initPasskeyUi() {
            if (document.getElementById('pkSettingBtn')) { updatePasskeyRow(); return; }
            const modal = document.getElementById('settingsModal');
            const h2 = modal && modal.querySelector('h2');
            if (!h2) return;
            const wrap = document.createElement('div');
            wrap.className = 'mb-5';
            const b = document.createElement('button');
            b.id = 'pkSettingBtn';
            b.type = 'button';
            b.className = 'tool-chip w-full flex items-center justify-center gap-2';
            b.onclick = () => {
                if (pkLockOn()) {
                    if (Date.now() - pkDisableArmed < 4000) { pkDisableArmed = 0; disablePasskey(); }
                    else { pkDisableArmed = Date.now(); showToast('もう一度押すと、Face IDをOFFにします', 'system'); }
                } else registerPasskey();
            };
            wrap.appendChild(b);
            h2.insertAdjacentElement('afterend', wrap);
            updatePasskeyRow();
        }

        function pkBoot() {
            // Face ID直後の再読み込みでは、もう一度は認証を求めない
            let skip = false;
            try {
                const t = Number(sessionStorage.getItem('pk_unlock_once') || 0);
                sessionStorage.removeItem('pk_unlock_once');
                skip = t && Date.now() - t < 15000;
            } catch (e) {}
            const css = document.createElement('style');
            css.textContent = 'html.pk-lock body > *:not(#pkLock){visibility:hidden !important;} html.pk-lock{overflow:hidden;}';
            document.head.appendChild(css);
            // 認証画面を、先に作っておく(アプリを閉じた瞬間に、すぐ出せるように)
            if (pkLockOn()) { const o = ensurePkOverlay(); bindPkOverlay(); stylePkOverlay(); if (!skip) o.style.display = 'none'; }
            if (skip) { hidePkLock(); } else if (pkLockOn()) { showPkLock(); }

            // アプリを閉じた・切り替えたことを、いくつもの方法で検知して、すぐに認証画面を出す
            //  1) 画面が見えなくなった(visibilitychange / pagehide / blur / freeze)
            //  2) 動きが止まっていた(アプリが一時停止され、時計が飛んだ)
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'hidden') pkLockNow();
                else if (pkLockOn()) { showPkLock(); prefetchAuthOptions(); }
            });
            window.addEventListener('pagehide', pkLockNow);
            window.addEventListener('blur', pkLockNow);
            window.addEventListener('freeze', pkLockNow);
            document.addEventListener('freeze', pkLockNow);
            window.addEventListener('pageshow', (e) => { if (e.persisted) { pkLockNow(); prefetchAuthOptions(); } });
            let pkTick = Date.now();
            setInterval(() => {
                const now = Date.now();
                if (pkLockOn() && now - pkTick > 4000) pkLockNow();
                pkTick = now;
            }, 1000);
            // 認証の準備コードは、5分で期限が切れるので、認証画面が出ている間は更新しておく
            setInterval(() => { if (pkLockOn() && document.getElementById('pkLock') && document.getElementById('pkLock').style.display !== 'none') prefetchAuthOptions(); }, 60000);
        }

        if (document.body) pkBoot(); else document.addEventListener('DOMContentLoaded', pkBoot);

        function initApp() {
            loadFeatures();
            setupMentionPicker();
            loadChatterButton();
            wakeAuthServer();
            updateMediaSession();
            capturePendingLink();
            injectNewUi();
            lucide.createIcons();
            applyStartupConfig();
            
            handleDiscordCallback();

            const savedUser = getStoredData('session_user', null);
            const savedAvatar = getStoredData('session_avatar', null);
            const savedDiscordId = getStoredData('session_discord_id', '');
            if (savedUser) {
                applyLoginState(savedUser, savedAvatar, savedDiscordId);
                verifyDiscordRoleOrKick();
            }
            startRoleWatcher();
            setupKeyboardShortcuts();
            setupDoubleTapGestures();
            setupAutoFadeControls();
            initPipButton();
            setupUrlRecovery();
            initFlyingMarks();
            initStatsUi();
            setupTapToggleControls();
            setupSwipeDownExit();
            setupImageSwipeEvents();
        }


        const loaderMessages = [
            "サーバーとのセキュア接続を確立中",
            "データベースからユーザー情報を取得中",
            "資格情報とハッシュキーを照合中",
            "アクセス権限を検証しています",
            "暗号化されたセッションを初期化中"
        ];
        let dotInterval;

        function startDots() {
            let count = 0;
            const dotsEl = document.getElementById('loadingDots');
            dotInterval = setInterval(() => {
                count = (count % 3) + 1;
                dotsEl.textContent = ".".repeat(count);
            }, 100);
        }

        async function handleLogin(event) {
            event.preventDefault();
            const userInp = document.getElementById('userId');
            const passInp = document.getElementById('userPwd');
            const btnArea = document.getElementById('loginBtnContainer');
            const loadArea = document.getElementById('loadingArea');
            const loadTextContainer = document.getElementById('loadingTextContainer');
            const loadMsg = document.getElementById('loadingMsg');

            document.getElementById('loginError').classList.add('hidden');
            btnArea.classList.add('hidden');
            
            if (loadTextContainer) {
                loadTextContainer.classList.remove('hidden');
            }
            loadArea.classList.remove('hidden');
            loadArea.classList.add('flex');

            startDots();
            
            const steps = 3; 
            for (let i = 0; i < steps; i++) {
                loadMsg.textContent = loaderMessages[Math.floor(Math.random() * loaderMessages.length)];
                await new Promise(r => setTimeout(r, 400));
            }

            const authBase = String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '');
            if (!authBase) {
                clearInterval(dotInterval);
                displayLoginError('認証サーバーのURLが設定されていません(auth-server-url-adminで保存してください)');
                return;
            }

            try {
                const controller = new AbortController();
                const timer = setTimeout(() => controller.abort(), 60000);
                const res = await fetch(authBase + '/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        siteId: window.APP_UNIQUE_ID,
                        username: userInp.value,
                        password: passInp.value
                    }),
                    signal: controller.signal
                });
                clearTimeout(timer);
                let data = null;
                try { data = await res.json(); } catch (e) { data = null; }
                clearInterval(dotInterval);

                if (data && data.success) {
                    try {
                        setStoredData('session_account_key', await accountKeyFromCredentials(data.username || userInp.value, passInp.value));
                    } catch (e) {}
                    if (data.token) setStoredData('session_auth_token', data.token);
                    setStoredData('session_user', data.username);
                    setStoredData('session_avatar', "");
                    applyLoginState(data.username, "");
                } else if (data) {
                    userInp.value = ""; passInp.value = "";
                    displayLoginError(res.status === 429 ? '試行回数が多すぎます。1分ほど待ってからもう一度お試しください' : '認証に失敗しました');
                } else {
                    displayLoginError('サーバーの応答が不正です(HTTP ' + res.status + ')。認証サーバーのURLを確認してください');
                }
            } catch (err) {
                clearInterval(dotInterval);
                userInp.value = ""; passInp.value = "";
                displayLoginError('サーバーに接続できませんでした(サーバー停止中、またはALLOWED_ORIGINSにこのサイトのURLが無い可能性があります)');
            }
        }

        function applyLoginState(username, avatarUrl, discordId) {
            currentUser = username;
            currentUserAvatar = avatarUrl || getStoredData('session_avatar', '');
            currentUserDiscordId = discordId || getStoredData('session_discord_id', '');
            
            userWatchHistory = getStoredData('history_' + currentUser, []);
            userFavorites = getStoredData('favorites_' + currentUser, []);
            {
                // 前回の閲覧(30分以上あけた訪問)以降に追加された動画を「NEW」にする
                const nowMs = Date.now();
                const lastVisit = getStoredData('last_visit_' + currentUser, 0);
                let prevVisit = getStoredData('prev_visit_' + currentUser, 0);
                if (!lastVisit) prevVisit = 0;
                else if (nowMs - lastVisit > 30 * 60 * 1000) prevVisit = lastVisit;
                setStoredData('prev_visit_' + currentUser, prevVisit);
                setStoredData('last_visit_' + currentUser, nowMs);
                newSinceMs = prevVisit;
            }
            getLikesAuth().then(() => renderSocial()).catch(() => {});
            userResumeTimes = getStoredData('resumes_' + currentUser, {});

            window.currentUser = currentUser;
            window.currentUserDiscordId = currentUserDiscordId;
            
            if (window.db && window.getAuthUser && window.getAuthUser()) {
                syncUserDataFromCloud(); 
            }

            document.getElementById('headerUsername').textContent = username;
            
            const userMenuBtn = document.getElementById('userMenuBtn');
            if (currentUserAvatar) {
                userMenuBtn.innerHTML = `<img src="${currentUserAvatar}" alt="${username}" class="w-full h-full object-cover rounded-full">`;
            } else {
                userMenuBtn.innerHTML = `<i data-lucide="user" class="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none"></i>`;
                lucide.createIcons();
            }

            document.getElementById('loginScreen').classList.add('hidden');
            document.getElementById('loginScreen').classList.remove('flex');
            const mainContent = document.getElementById('mainContent');
            mainContent.classList.remove('hidden');
            mainContent.classList.add('flex');
            downloadCfgReady = refreshDownloadCfg(true);
            initPlayer();
            initVideosFromFirestore();
            loadSavesForAccount();
        }

        function toggleUserMenu(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('userMenuDropdown');
            menu.classList.toggle('hidden');
        }

        function closeUserMenu() {
            const menu = document.getElementById('userMenuDropdown');
            if (menu) menu.classList.add('hidden');
        }

        function logout(silent) {
            // 1) 先に画面を切り替える(以降の処理で何かが失敗しても即ログイン画面になる)
            try {
                const mc = document.getElementById('mainContent');
                mc.classList.add('hidden'); mc.classList.remove('flex');
                const ls = document.getElementById('loginScreen');
                ls.classList.remove('hidden'); ls.classList.add('flex');
                document.getElementById('userMenuDropdown').classList.add('hidden');
                document.getElementById('loadingArea').classList.add('hidden');
                document.getElementById('loadingArea').classList.remove('flex');
                document.getElementById('loginBtnContainer').classList.remove('hidden');
                document.getElementById('loginError').classList.add('hidden');
                document.getElementById('userId').value = "";
                document.getElementById('userPwd').value = "";
            } catch (e) {}

            // 2) セッション削除
            try {
                localStorage.removeItem(STORAGE_PREFIX + 'session_user');
                localStorage.removeItem(STORAGE_PREFIX + 'session_avatar');
                localStorage.removeItem(STORAGE_PREFIX + 'session_token');
                localStorage.removeItem(STORAGE_PREFIX + 'session_token_checked_at');
                localStorage.removeItem(STORAGE_PREFIX + 'session_discord_id');
                localStorage.removeItem(STORAGE_PREFIX + 'session_account_key');
                localStorage.removeItem(STORAGE_PREFIX + 'session_auth_token');
                localStorage.removeItem(STORAGE_PREFIX + 'session_discord_roles');
                localStorage.removeItem(STORAGE_PREFIX + 'session_discord_username');
            } catch (e) {}

            currentUser = null;
            currentUserAvatar = "";
            currentUserDiscordId = "";
            window.currentUser = null;
            window.currentUserDiscordId = null;
            userWatchHistory = [];
            userFavorites = [];
            userSaved = [];
            savesReady = false;
            userResumeTimes = {};
            syncPulled = false;
            downloadCfg = null;
            downloadCfgSettled = false;
            signedMedia.clear();

            // 3) 後始末(失敗しても無視)
            try { clearInterval(dotInterval); } catch (e) {}
            try { closeUserMenu(); } catch (e) {}
            try { const rm = document.getElementById('resumeModal'); if (rm) rm.classList.add('hidden'); } catch (e) {}
            try { unlockBodyScroll(); } catch (e) {}
            try {
                if (player) {
                    player.pause();
                    player.removeAttribute('src');
                    if (playerSrc) playerSrc.removeAttribute('src');
                    player.load();
                }
            } catch (e) {}
            try {
                const userMenuBtn = document.getElementById('userMenuBtn');
                if (userMenuBtn) {
                    userMenuBtn.innerHTML = `<i data-lucide="user" class="w-5 h-5 sm:w-6 sm:h-6 pointer-events-none"></i>`;
                    lucide.createIcons();
                }
            } catch (e) {}

            if (silent !== true) { try { showToast("ログアウトしました", "account"); } catch (e) {} }
        }

        document.addEventListener('click', (e) => {
            const userMenu = document.getElementById('userMenuDropdown');
            const userBtn = document.getElementById('userMenuBtn');
            if (userMenu && !userMenu.classList.contains('hidden')) {
                if (!userMenu.contains(e.target) && !userBtn.contains(e.target)) {
                    userMenu.classList.add('hidden');
                }
            }

            const sortDropdown = document.getElementById('sortDropdown');
            const sortBtn = document.getElementById('sortBtn');
            if (sortDropdown && !sortDropdown.classList.contains('hidden')) {
                if (!sortDropdown.contains(e.target) && !sortBtn.contains(e.target)) {
                    sortDropdown.classList.add('hidden');
                }
            }
        });

        function recordHistory(videoId) {
            if (!featureOn('history')) return;
            if (!currentUser) return;
            const now = new Date();
            const timeString = `${now.getMonth()+1}/${now.getDate()} ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}`;
            userWatchHistory = userWatchHistory.filter(item => item.id !== videoId);
            userWatchHistory.unshift({ id: videoId, watchedAt: timeString });
            saveUserDataToCloud();
        }

        function openHistoryModal() {
            const container = document.getElementById('historyListContainer');
            container.innerHTML = "";
            if (userWatchHistory.length === 0) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">視聴履歴はありません</p>`;
            } else {
                userWatchHistory.forEach(item => {
                    const v = videos.find(video => video.id === item.id);
                    if (!v) return;
                    const el = document.createElement('div');
                    el.className = "flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder cursor-pointer hover:border-brandAccent transition-all";
                    el.onclick = () => {
                        loadMedia(v.id);
                        closeHistoryModal();
                    };
                    el.innerHTML = `
                        <div class="flex items-center gap-3 min-w-0">
                            <img src="${mediaUrl(v.thumbnail)}" class="w-16 h-10 object-contain bg-black rounded border border-brandBorder flex-shrink-0">
                            <div class="min-w-0">
                                <p class="text-xs font-bold text-brandText truncate">${v.title}</p>
                                <p class="text-[10px] text-brandMuted">${item.watchedAt}</p>
                            </div>
                        </div>
                        <i data-lucide="play-circle" class="w-5 h-5 text-brandAccent flex-shrink-0 ml-2"></i>
                    `;
                    container.appendChild(el);
                });
            }
            document.getElementById('historyModal').classList.remove('hidden');
            lockBodyScroll();
            lucide.createIcons();
        }

        function closeHistoryModal() {
            document.getElementById('historyModal').classList.add('hidden');
            unlockBodyScroll();
        }

        function clearHistory() {
            if (!currentUser) return;
            userWatchHistory = [];
            saveUserDataToCloud();
            openHistoryModal();
            showToast("視聴履歴を消去しました", "historyClear");
        }

        function myHeartReaction() {
            const k = currentAccountKey();
            return !!(k && socialReactions.some(r => r.accountKey === k && r.emoji === 'heart'));
        }

        function toggleFavorite() {
            if (!currentUser) return;
            const hasFav = userFavorites.includes(activeId);
            const hasHeart = myHeartReaction();
            const turningOn = !(hasFav || hasHeart);
            if (turningOn) {
                if (!hasFav) userFavorites.push(activeId);
                showToast("お気に入りに追加しました", "watchLater");
            } else {
                if (hasFav) userFavorites.splice(userFavorites.indexOf(activeId), 1);
                showToast("お気に入りから削除しました", "watchLater");
            }
            setStoredData('favorites_' + currentUser, userFavorites);
            updateFavoriteBtnUI();
            renderPlaylist();
            // ハートは「いいね」(❤️のリアクション)も兼ねる。数はすぐ変わり、Firebaseへの保存は後から行われる
            if (currentAccountKey()) {
                if (turningOn && !hasHeart) toggleReaction('heart');
                else if (!turningOn && hasHeart) toggleReaction('heart');
            }
        }

        function updateFavoriteBtnUI() {
            const btn = document.getElementById('favoriteBtn');
            if (!btn) return;
            const on = userFavorites.includes(activeId) || myHeartReaction();
            btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 text-rose-400 ${on ? 'fill-rose-400' : 'fill-transparent'}"></i>`;
            lucide.createIcons();
        }

        function openFavoritesModal() {
            const container = document.getElementById('favoritesListContainer');
            container.innerHTML = "";
            const items = userFavorites.map(id => videos.find(video => video.id === id)).filter(Boolean);
            if (items.length === 0) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">お気に入りはまだありません</p>`;
            } else {
                items.forEach(v => {
                    const el = document.createElement('div');
                    el.className = "flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder";
                    el.innerHTML = `
                        <div class="flex items-center gap-3 min-w-0 cursor-pointer flex-grow" onclick="loadMedia(${v.id}); closeFavoritesModal();">
                            <img src="${mediaUrl(v.thumbnail)}" class="w-16 h-10 object-contain bg-black rounded border border-brandBorder flex-shrink-0">
                            <div class="min-w-0">
                                <p class="text-xs font-bold text-brandText truncate">${v.title}</p>
                                <p class="text-[10px] text-brandMuted">${v.duration}</p>
                            </div>
                        </div>
                        <button onclick="removeFromFavorites(${v.id}, event)" class="p-2 text-brandMuted hover:text-red-500 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    `;
                    container.appendChild(el);
                });
            }
            document.getElementById('favoritesModal').classList.remove('hidden');
            lockBodyScroll();
            lucide.createIcons();
        }

        function removeFromFavorites(id, e) {
            if (e) e.stopPropagation();
            if (!currentUser) return;
            const index = userFavorites.indexOf(id);
            if (index >= 0) {
                userFavorites.splice(index, 1);
                setStoredData('favorites_' + currentUser, userFavorites);
                openFavoritesModal();
                updateFavoriteBtnUI();
                renderPlaylist();
                showToast("お気に入りから削除しました", "watchLater");
            }
        }

        function closeFavoritesModal() {
            document.getElementById('favoritesModal').classList.add('hidden');
            unlockBodyScroll();
        }

        const SAVES_PROJECT_ID = 'likes-and-saves';
        const SAVES_API_KEY = 'AIzaSyDPxlr5-fCoWrHrwk61DmzW-iYmCPnEKHk';
        const SAVES_BASE = 'https://firestore.googleapis.com/v1/projects/' + SAVES_PROJECT_ID + '/databases/(default)/documents/userSaves';
        let userSaved = [];
        let savesReady = false;
        let savePending = false;

        async function sha256Hex(text) {
            try {
                if (window.crypto && window.crypto.subtle) {
                    const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
                    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
                }
            } catch (e) {}
            let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
            for (let i = 0; i < text.length; i++) {
                const ch = text.charCodeAt(i);
                h1 = Math.imul(h1 ^ ch, 2654435761);
                h2 = Math.imul(h2 ^ ch, 1597334677);
            }
            h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
            h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
            return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
        }

        async function accountKeyFromCredentials(username, password) {
            return 'pw_' + await sha256Hex(username + '\n' + password);
        }

        function currentAccountKey() {
            const k = getStoredData('session_account_key', '');
            if (k) return k;
            if (currentUserDiscordId) return 'dc_' + currentUserDiscordId;
            return '';
        }

        function savesDocId() {
            const k = currentAccountKey();
            return k ? (window.APP_UNIQUE_ID + '__' + k) : '';
        }

        async function savesFetch(url, options) {
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 12000);
            try {
                return await fetch(url, Object.assign({}, options || {}, { signal: ctrl.signal }));
            } finally {
                clearTimeout(timer);
            }
        }

        async function fetchSavedFromCloud() {
            const id = savesDocId();
            if (!id) return null;
            const res = await savesFetch(SAVES_BASE + '/' + encodeURIComponent(id) + '?key=' + SAVES_API_KEY, { headers: await likesAuthHeaders() });
            if (res.status === 404) return [];
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            const vals = (json.fields && json.fields.saved && json.fields.saved.arrayValue && json.fields.saved.arrayValue.values) || [];
            return vals.map(v => parseInt(v.integerValue, 10)).filter(n => Number.isInteger(n));
        }

        async function pushSavedToCloud(list) {
            const id = savesDocId();
            if (!id) throw new Error('アカウント未確認');
            const body = {
                fields: {
                    saved: { arrayValue: { values: list.map(n => ({ integerValue: String(n) })) } },
                    updatedAt: { timestampValue: new Date().toISOString() }
                }
            };
            const res = await savesFetch(
                SAVES_BASE + '/' + encodeURIComponent(id) + '?updateMask.fieldPaths=saved&updateMask.fieldPaths=updatedAt&key=' + SAVES_API_KEY,
                { method: 'PATCH', headers: Object.assign({ 'Content-Type': 'application/json' }, await likesAuthHeaders()), body: JSON.stringify(body) }
            );
            if (!res.ok) throw new Error('HTTP ' + res.status);
        }

        async function loadSavesForAccount() {
            userSaved = [];
            savesReady = false;
            updateSaveBtnUI();
            if (!currentAccountKey()) return;
            const user = currentUser;
            try {
                const list = await fetchSavedFromCloud();
                if (currentUser !== user) return;
                userSaved = list || [];
                savesReady = true;
                try {
                    const legacy = getStoredData('watchlater_' + user, []);
                    if (Array.isArray(legacy) && legacy.length > 0) {
                        const merged = userSaved.slice();
                        legacy.forEach(id => { if (Number.isInteger(id) && !merged.includes(id)) merged.push(id); });
                        if (merged.length !== userSaved.length) await pushSavedToCloud(merged);
                        userSaved = merged;
                        localStorage.removeItem(STORAGE_PREFIX + 'watchlater_' + user);
                    }
                } catch (e) {}
            } catch (e) {
                savesReady = false;
            }
            updateSaveBtnUI();
            renderPlaylist();
        }

        async function toggleSave() {
            if (!currentUser) return;
            if (!currentAccountKey()) {
                showToast("「あとで見る」を使うには、一度ログアウトしてもう一度ログインしてください", "system");
                return;
            }
            if (savePending) return;
            if (!savesReady) {
                await loadSavesForAccount();
                if (!savesReady) {
                    showToast("サーバーに接続できませんでした", "system");
                    return;
                }
            }
            savePending = true;
            const prev = userSaved.slice();
            const index = userSaved.indexOf(activeId);
            const savedVid = activeId;
            if (index >= 0) userSaved.splice(index, 1); else userSaved.push(activeId);
            const saveDelta = index >= 0 ? -1 : 1;
            bumpStat(savedVid, 'saves', saveDelta);
            updateSaveBtnUI();
            renderPlaylist();
            try {
                await pushSavedToCloud(userSaved);
                trackEvent(index >= 0 ? 'unsave' : 'save', savedVid).then(r => { if (!(r && r.json && r.json.counted)) bumpStat(savedVid, 'saves', -saveDelta); });
                showToast(index >= 0 ? "「あとで見る」から削除しました" : "「あとで見る」に追加しました", "watchLater");
            } catch (e) {
                userSaved = prev;
                bumpStat(savedVid, 'saves', -saveDelta);
                updateSaveBtnUI();
                renderPlaylist();
                showToast("「あとで見る」の更新に失敗しました (" + (e && e.message ? e.message : '通信エラー') + ")", "system");
            } finally {
                savePending = false;
            }
        }

        function updateSaveBtnUI() {
            const btn = document.getElementById('saveBtn');
            if (!btn) return;
            const on = userSaved.includes(activeId);
            btn.innerHTML = `<i data-lucide="bookmark" class="w-5 h-5 text-amber-400 ${on ? 'fill-amber-400' : 'fill-transparent'}"></i>`;
            lucide.createIcons();
        }

        async function openSavesModal() {
            const container = document.getElementById('savesListContainer');
            document.getElementById('savesModal').classList.remove('hidden');
            lockBodyScroll();
            if (!currentAccountKey()) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">「あとで見る」を使うには、一度ログアウトしてもう一度ログインしてください</p>`;
                return;
            }
            if (!savesReady) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">読み込み中</p>`;
                await loadSavesForAccount();
            }
            renderSavesList();
        }

        function renderSavesList() {
            const container = document.getElementById('savesListContainer');
            if (!container) return;
            container.innerHTML = "";
            if (!savesReady) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">サーバーに接続できませんでした</p>`;
                return;
            }
            const items = userSaved.map(id => videos.find(video => video.id === id)).filter(Boolean);
            if (items.length === 0) {
                container.innerHTML = `<p class="text-xs text-brandMuted text-center py-8">「あとで見る」リストは空です</p>`;
            } else {
                items.forEach(v => {
                    const el = document.createElement('div');
                    el.className = "flex items-center justify-between p-3 bg-brandBg rounded-xl border border-brandBorder";
                    el.innerHTML = `
                        <div class="flex items-center gap-3 min-w-0 cursor-pointer flex-grow" onclick="loadMedia(${v.id}); closeSavesModal();">
                            <img src="${mediaUrl(v.thumbnail)}" class="w-16 h-10 object-contain bg-black rounded border border-brandBorder flex-shrink-0">
                            <div class="min-w-0">
                                <p class="text-xs font-bold text-brandText truncate">${v.title}</p>
                                <p class="text-[10px] text-brandMuted">${v.duration}</p>
                            </div>
                        </div>
                        <button onclick="removeFromSaves(${v.id}, event)" class="p-2 text-brandMuted hover:text-red-500 transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    `;
                    container.appendChild(el);
                });
            }
            lucide.createIcons();
        }

        async function removeFromSaves(id, e) {
            if (e) e.stopPropagation();
            if (!savesReady || savePending) return;
            const index = userSaved.indexOf(id);
            if (index < 0) return;
            savePending = true;
            const prev = userSaved.slice();
            userSaved.splice(index, 1);
            renderSavesList();
            updateSaveBtnUI();
            renderPlaylist();
            try {
                await pushSavedToCloud(userSaved);
                showToast("「あとで見る」から削除しました", "watchLater");
            } catch (err) {
                userSaved = prev;
                renderSavesList();
                updateSaveBtnUI();
                renderPlaylist();
                showToast("「あとで見る」からの削除に失敗しました", "system");
            } finally {
                savePending = false;
            }
        }

        function closeSavesModal() {
            document.getElementById('savesModal').classList.add('hidden');
            unlockBodyScroll();
        }

        function updateMediaSession() {
            try {
                if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
                navigator.mediaSession.metadata = new MediaMetadata({
                    title: document.title,
                    artwork: [
                        { src: 'https://pub-40f6c9fe79c641f888beceae914fdf2c.r2.dev/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
                        { src: 'https://pub-40f6c9fe79c641f888beceae914fdf2c.r2.dev/icon-512.png', sizes: '512x512', type: 'image/png' }
                    ]
                });
            } catch (e) {}
        }

        // ================= 新着・進捗・月絞り込み・関連動画 =================
        let monthFilter = '';
        let newSinceMs = 0;

        function parseDurationSec(str) {
            if (!str) return 0;
            const p = String(str).trim().split(':').map(Number);
            if (p.some(n => isNaN(n))) return 0;
            if (p.length === 3) return p[0] * 3600 + p[1] * 60 + p[2];
            if (p.length === 2) return p[0] * 60 + p[1];
            return 0;
        }

        function monthKeyOf(v) {
            const m = String((v && v.date) || '').match(/(\d{4})\D+(\d{1,2})/);
            return m ? m[1] + '-' + String(m[2]).padStart(2, '0') : '';
        }

        function updateMonthOptions() {
            const sel = document.getElementById('monthFilter');
            if (!sel) return;
            const counts = {};
            videos.forEach(v => { const k = monthKeyOf(v); if (k) counts[k] = (counts[k] || 0) + 1; });
            const keys = Object.keys(counts).sort().reverse();
            const sig = keys.map(k => k + ':' + counts[k]).join(',');
            if (sel.dataset.sig === sig) return;
            sel.dataset.sig = sig;
            const cur = monthFilter;
            sel.innerHTML = '<option value="">すべての月</option>' + keys.map(k =>
                `<option value="${k}">${k.slice(0, 4)}年${parseInt(k.slice(5), 10)}月 (${counts[k]})</option>`).join('');
            if (keys.includes(cur)) sel.value = cur; else { sel.value = ''; monthFilter = ''; }
        }

        function setMonthFilter(val) {
            monthFilter = val || '';
            renderPlaylist();
        }

        function getCreatedMs(v) {
            const c = v && v.createdAt;
            if (c && typeof c.toMillis === 'function') return c.toMillis();
            if (typeof c === 'string') { const t = Date.parse(c); if (!isNaN(t)) return t; }
            if (typeof c === 'number') return c;
            const d = Date.parse(String((v && v.date) || '').replace(/\./g, '/'));
            return isNaN(d) ? 0 : d;
        }

        function isNewVideo(v) {
            if (!newSinceMs) return false;
            if (userWatchHistory.some(h => h.id === v.id)) return false;
            return getCreatedMs(v) > newSinceMs;
        }

        function progressRatio(v) {
            if (!v || v.type === 'image' || v.images) return 0;
            const d = parseDurationSec(v.duration);
            const t = userResumeTimes[v.id] || 0;
            if (!d || t < 5) return 0;
            const r = t / d;
            return r > 0.97 ? 1 : Math.min(1, r);
        }

        function tagsOf(v) {
            const m = String((v && v.desc) || '').match(/[#＃][^\s#＃]+/g) || [];
            return Array.from(new Set(m.map(t => t.slice(1).toLowerCase())));
        }

        function renderRelated() {
            const box = document.getElementById('relatedBox');
            const list = document.getElementById('relatedList');
            if (!box || !list) return;
            const cur = videos.find(x => x.id === activeId);
            if (!cur) { box.classList.add('hidden'); return; }
            const tags = tagsOf(cur);
            const items = videos.filter(x => x.id !== cur.id)
                .map(x => ({ v: x, score: tagsOf(x).filter(t => tags.includes(t)).length }))
                .filter(x => x.score > 0)
                .sort((a, b) => b.score - a.score || new Date(b.v.date) - new Date(a.v.date))
                .slice(0, 8);
            // サムネのURLも目印に含める(期限付きURLが届いたら作り直す)
            const sig = cur.id + ':' + items.map(x => x.v.id + '|' + (mediaUrl(x.v.thumbnail) || '')).join(',');
            if (list.dataset.sig === sig) return;
            list.dataset.sig = sig;
            list.innerHTML = '';
            if (items.length === 0) { box.classList.add('hidden'); return; }
            box.classList.remove('hidden');
            items.forEach(({ v }) => {
                const card = document.createElement('div');
                card.className = 'flex-shrink-0 w-36 cursor-pointer group';
                card.onclick = () => {
                    loadMedia(v.id);
                    const c = document.getElementById('videoContainer');
                    if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'center' });
                };
                const th = document.createElement('div');
                th.className = 'relative w-36 h-20 bg-black rounded-xl overflow-hidden border border-brandBorder';
                const img = document.createElement('img');
                img.src = mediaUrl(v.thumbnail) || '';
                img.className = 'absolute inset-0 w-full h-full object-contain';
                th.appendChild(img);
                const title = document.createElement('p');
                title.className = 'text-[11px] font-bold text-brandText line-clamp-2 mt-1.5 group-hover:text-brandAccent transition-colors';
                title.textContent = v.title || '';
                card.appendChild(th);
                card.appendChild(title);
                list.appendChild(card);
            });
        }

        // ================= ツール(スリープ・A-B・音量ブースト・スクリーンショット) =================
        let sleepMinutes = 0;
        let sleepTimerEnd = 0;
        let sleepTimerId = null;
        let sleepAtEnd = false;
        let abA = null;
        let abB = null;
        let abTimer = null;
        let boostLevel = 1;
        let boostCtx = null;
        let boostGain = null;
        let boostRouted = false;

        function formatMmSs(ms) {
            const s = Math.max(0, Math.ceil(ms / 1000));
            return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        }

        function toggleToolsMenu(e) {
            if (e) e.stopPropagation();
            const menu = document.getElementById('toolsMenu');
            if (!menu) return;
            menu.classList.toggle('hidden');
            updateToolsUI();
            lucide.createIcons();
        }

        function updateToolsUI() {
            ['', 'S'].forEach(sfx => {
                const sleepStatus = document.getElementById('sleepStatus' + sfx);
                if (sleepStatus) {
                    sleepStatus.textContent = sleepAtEnd ? '動画の終わりまで' : (sleepTimerEnd ? '残り ' + formatMmSs(sleepTimerEnd - Date.now()) : '');
                }
                document.querySelectorAll('#sleepChips' + sfx + ' .tool-chip').forEach(b => {
                    b.classList.toggle('active', parseInt(b.getAttribute('data-min'), 10) === sleepMinutes);
                });
                const abBtn = document.getElementById('abBtn' + sfx);
                const abStatus = document.getElementById('abStatus' + sfx);
                if (abBtn && abStatus) {
                    if (abA === null) { abBtn.textContent = 'A点を設定'; abStatus.textContent = ''; abBtn.classList.remove('active'); }
                    else if (abB === null) { abBtn.textContent = 'B点を設定'; abStatus.textContent = 'A ' + formatTime(abA); abBtn.classList.remove('active'); }
                    else { abBtn.textContent = '解除'; abStatus.textContent = formatTime(abA) + ' → ' + formatTime(abB); abBtn.classList.add('active'); }
                }
                document.querySelectorAll('#boostChips' + sfx + ' .tool-chip').forEach(b => {
                    b.classList.toggle('active', parseFloat(b.getAttribute('data-level')) === boostLevel);
                });
                const boostStatus = document.getElementById('boostStatus' + sfx);
                if (boostStatus) boostStatus.textContent = boostLevel > 1 ? Math.round(boostLevel * 100) + '%' : '';
            });
            const toolsBtnEl = document.getElementById('toolsBtn');
            if (toolsBtnEl) {
                const any = sleepMinutes !== 0 || abA !== null || boostLevel > 1;
                toolsBtnEl.classList.toggle('text-brandAccent', any);
                toolsBtnEl.classList.toggle('text-white', !any);
            }
        }

        function setSleepTimer(min) {
            if (sleepTimerId) { clearInterval(sleepTimerId); sleepTimerId = null; }
            sleepTimerEnd = 0;
            sleepAtEnd = false;
            sleepMinutes = min;
            if (min > 0) {
                sleepTimerEnd = Date.now() + min * 60000;
                sleepTimerId = setInterval(() => {
                    if (Date.now() >= sleepTimerEnd) {
                        clearInterval(sleepTimerId);
                        sleepTimerId = null;
                        sleepTimerEnd = 0;
                        sleepMinutes = 0;
                        if (player) player.pause();
                        showToast("スリープタイマーで停止しました", "system");
                    }
                    updateToolsUI();
                }, 1000);
                showToast(min + "分後に停止します", "system");
            } else if (min < 0) {
                sleepAtEnd = true;
                showToast("この動画が終わったら停止します", "system");
            }
            updateToolsUI();
        }

        function abStep() {
            if (!player || isNaN(player.duration)) { showToast("動画を読み込んでから使ってください", "system"); return; }
            if (abA === null) {
                abA = player.currentTime;
            } else if (abB === null) {
                const t = player.currentTime;
                if (t <= abA + 0.5) { showToast("B点はA点より後ろにしてください", "system"); return; }
                abB = t;
                if (abTimer) clearInterval(abTimer);
                abTimer = setInterval(() => {
                    if (abA !== null && abB !== null && player.currentTime >= abB) player.currentTime = abA;
                }, 80);
            } else {
                clearAbRepeat();
            }
            updateToolsUI();
        }

        function clearAbRepeat() {
            abA = null;
            abB = null;
            if (abTimer) { clearInterval(abTimer); abTimer = null; }
        }

        function resetPlayerTools() {
            clearAbRepeat();
            updateToolsUI();
        }

        async function hostAllowsCors(url) {
            if (String(url).startsWith('blob:')) return true;
            if (/\/stream\/[^/]+$/.test(String(url))) return true; // 認証サーバー経由の配信は、サイト用のCORS設定済み
            try {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 8000);
                // 署名付きURLはHEADでは通らないため、先頭1バイトだけGETで確認する
                const signedUrl = /X-Amz-Signature=/.test(url);
                const res = await fetch(url, signedUrl
                    ? { method: 'GET', headers: { Range: 'bytes=0-0' }, mode: 'cors', signal: ctrl.signal }
                    : { method: 'HEAD', mode: 'cors', signal: ctrl.signal });
                clearTimeout(timer);
                return res.ok;
            } catch (e) {
                return false;
            }
        }

        async function setBoost(level) {
            if (!player) return;
            if (level <= 1 && !boostRouted) { boostLevel = 1; updateToolsUI(); return; }
            const cur = videos.find(x => x.id === activeId);
            if (!cur || cur.type === 'image' || cur.images) { showToast("動画の再生中だけ使えます", "system"); return; }
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) { showToast("この端末は音量ブーストに対応していません", "system"); return; }
            if (!boostCtx) {
                // タップ直後に作らないとiPhoneで音が出なくなるため、最初に同期で作る
                boostCtx = new AC();
                if (boostCtx.resume) boostCtx.resume().catch(() => {});
            }
            if (!boostRouted) {
                if (!(await hostAllowsCors(currentPlayUrl || cur.url))) {
                    showToast("この動画の配信元がCORSを許可していないため、音量ブーストは使えません", "system");
                    return;
                }
                const t = player.currentTime;
                const wasPlaying = !player.paused;
                player.crossOrigin = 'anonymous';
                const ok = await new Promise((resolve) => {
                    const done = (r) => {
                        player.removeEventListener('loadedmetadata', onOk);
                        player.removeEventListener('error', onNg);
                        resolve(r);
                    };
                    const onOk = () => done(true);
                    const onNg = () => done(false);
                    player.addEventListener('loadedmetadata', onOk);
                    player.addEventListener('error', onNg);
                    player.load();
                });
                if (!ok) {
                    player.removeAttribute('crossorigin');
                    player.load();
                    showToast("音量ブーストを有効にできませんでした", "system");
                    return;
                }
                try { player.currentTime = t; } catch (e) {}
                if (wasPlaying) player.play().catch(() => {});
                try {
                    const src = boostCtx.createMediaElementSource(player);
                    boostGain = boostCtx.createGain();
                    src.connect(boostGain);
                    boostGain.connect(boostCtx.destination);
                    boostRouted = true;
                } catch (e) {
                    showToast("音量ブーストを有効にできませんでした", "system");
                    return;
                }
            }
            boostLevel = level;
            boostGain.gain.value = level;
            if (boostCtx.state === 'suspended') boostCtx.resume().catch(() => {});
            updateToolsUI();
            showToast(level > 1 ? "音量を" + Math.round(level * 100) + "%にしました" : "音量ブーストをオフにしました", "system");
        }

        // ブースト使用後は音声がWebAudio経由になる。CORS非対応の動画だと無音になるため、その場合は再読み込みで戻す
        async function verifyBoostCompat(v) {
            if (!boostRouted || !v || v.type === 'image' || v.images) return;
            const signedPlay = signedMedia.get(v.url);
            const ok = await hostAllowsCors((signedPlay && signedPlay.url) || v.url);
            if (ok || activeId !== v.id) return;
            showToast("この動画は音量ブースト後に音が出ないため、ページを再読み込みします", "system");
            setStoredData(PENDING_LINK_KEY, { v: v.id, t: 0, ts: Date.now() });
            setTimeout(() => window.location.reload(), 2500);
        }

        function frameToBlob(el) {
            return new Promise((resolve, reject) => {
                const c = document.createElement('canvas');
                c.width = el.videoWidth;
                c.height = el.videoHeight;
                c.getContext('2d').drawImage(el, 0, 0);
                c.toBlob(b => b ? resolve(b) : reject(new Error('toBlob')), 'image/png');
            });
        }

        function frameViaCorsVideo(url, t) {
            return new Promise((resolve, reject) => {
                const vid = document.createElement('video');
                vid.crossOrigin = 'anonymous';
                vid.muted = true;
                vid.preload = 'auto';
                vid.playsInline = true;
                const finish = (fn, arg) => { clearTimeout(timer); vid.removeAttribute('src'); vid.load(); fn(arg); };
                const timer = setTimeout(() => finish(reject, new Error('timeout')), 20000);
                vid.onerror = () => finish(reject, new Error('load'));
                vid.onloadedmetadata = () => { try { vid.currentTime = Math.min(t, vid.duration || t); } catch (e) { finish(reject, e); } };
                vid.onseeked = () => { frameToBlob(vid).then(b => finish(resolve, b)).catch(e => finish(reject, e)); };
                vid.src = url;
            });
        }

        async function takeScreenshot() {
            const v = videos.find(x => x.id === activeId);
            if (!v || v.type === 'image' || v.images || !player || !player.videoWidth) {
                showToast("動画を再生してから撮影してください", "system");
                return;
            }
            // ダウンロード権限と共通(画像として取り出せるため)
            if (!(await checkDownloadPermission())) return;
            const t = player.currentTime;
            let blob = null;
            try { blob = await frameToBlob(player); } catch (e) { blob = null; }
            if (!blob) {
                try { blob = await frameViaCorsVideo(currentPlayUrl || v.url, t); } catch (e) { blob = null; }
            }
            if (!blob) {
                showToast("撮影できませんでした(動画の配信元がCORSを許可していない可能性があります)", "system");
                return;
            }
            const base = String(v.title || 'screenshot').replace(/[\\/:*?"<>|]/g, '_').slice(0, 60);
            const name = base + '_' + formatTime(t).replace(':', '-') + '.png';
            const file = new File([blob], name, { type: 'image/png' });
            const isMobile = /iPhone|iPad|Android/i.test(navigator.userAgent);
            if (isMobile && navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({ files: [file] });
                    return;
                } catch (e) {
                    if (e && e.name === 'AbortError') return;
                }
            }
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 10000);
            showToast("スクリーンショットを保存しました", "download");
        }

        // ================= リアクション・コメント(likes-and-saves) =================
        const LIKES_FIREBASE_CONFIG = {
            apiKey: SAVES_API_KEY,
            authDomain: 'likes-and-saves.firebaseapp.com',
            projectId: 'likes-and-saves',
            storageBucket: 'likes-and-saves.firebasestorage.app',
            messagingSenderId: '336427657362',
            appId: '1:336427657362:web:9d8ca4cf6080b0d0265e4b'
        };
        const LIKES_DOCS = 'https://firestore.googleapis.com/v1/projects/likes-and-saves/databases/(default)/documents';
        const REACTION_TYPES = [['heart', '❤️'], ['fire', '🔥'], ['laugh', '😂'], ['clap', '👏'], ['wow', '😮']];
        let likesAuthPromise = null;
        let likesUid = '';
        let socialVideoId = null;
        let socialComments = [];
        let socialReactions = [];
        let commentSending = false;
        let lastCommentAt = 0;
        let replyTarget = null;
        let replyPrefilled = '';   // 返信ボタンで自動で入れた「@名前 」
        let commentSort = 'new';
        const expandedReplies = new Set();
        let statsMap = {};
        let statsLoadedAt = 0;
        let viewTimer = null;
        const trackSid = Math.random().toString(36).slice(2) + Date.now().toString(36);

        let likesAuthFor = '';
        let likesName = '';
        let likesAnonReason = '';   // 匿名ログインに切り替えた理由(画面に出す用)

        async function fetchLikesToken() {
            const base = trackBase();
            const cred = gateCredentials();
            if (!base || !cred) return null;
            // 認証サーバーが眠っていると、返事が遅い。25秒待って、だめならもう1回やり直す
            for (let attempt = 0; attempt < 2; attempt++) {
                const ctrl = new AbortController();
                const timer = setTimeout(() => ctrl.abort(), 25000);
                try {
                    const res = await fetch(base + '/likes-token', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(Object.assign({ siteId: window.APP_UNIQUE_ID, accountKey: currentAccountKey() }, cred)),
                        signal: ctrl.signal
                    });
                    clearTimeout(timer);
                    if (!res.ok) { const j = await res.json().catch(() => ({})); throw Object.assign(new Error(j.error || ('HTTP ' + res.status)), { status: res.status }); }
                    return await res.json();
                } catch (e) {
                    clearTimeout(timer);
                    if (e && e.status) throw e;   // サーバーが答えた失敗は、やり直さない
                }
            }
            throw new Error('認証サーバーにつながりません(眠っているかもしれません。少し待って、もう一度お試しください)');
        }

        // 本人の券でFirebaseにログインする(アカウントが変わったら、ログインし直す)
        function getLikesAuth() {
            const want = currentAccountKey();
            if (likesAuthPromise && likesAuthFor === want) return likesAuthPromise;
            likesAuthFor = want;
            likesAuthPromise = (async () => {
                const appMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js');
                const authMod = await import('https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js');
                const app = appMod.getApps().find(a => a.name === 'likes') || appMod.initializeApp(LIKES_FIREBASE_CONFIG, 'likes');
                const auth = authMod.getAuth(app);
                if (auth.currentUser && want && auth.currentUser.uid === want) { likesUid = want; return auth; }
                if (auth.currentUser) { try { await authMod.signOut(auth); } catch (e) {} }
                likesUid = '';
                likesName = '';
                if (!want) return auth; // ログインしていない間は、読み取りだけ(コメント・リアクションの表示)
                let signed = false;
                try {
                    const t = await fetchLikesToken();
                    if (t && t.token) {
                        await authMod.signInWithCustomToken(auth, t.token);
                        likesName = t.name || '';
                        likesAnonReason = '';
                        signed = true;
                    }
                } catch (e) {
                    pushAppLog('通信', 'ログイン券を取得できませんでした(' + ((e && e.message) || e) + ')');
                    // サーバー側の設定が済んでいない(501/404)ときだけ、匿名ログインに切り替える。通信の失敗などは、ごまかさずに失敗にして、次にやり直せるようにする
                    if (!(e && (e.status === 501 || e.status === 404))) throw e;
                    likesAnonReason = e.status === 501 ? '認証サーバーに LIKES_SERVICE_ACCOUNT が設定されていません' : '認証サーバーが古く、/likes-token がありません(再デプロイしてください)';
                }
                if (!signed) {
                    // サーバー側の設定が済んでいない間だけ、従来の匿名ログインを使う
                    await new Promise((resolve, reject) => {
                        const timer = setTimeout(() => reject(new Error('認証がタイムアウトしました')), 12000);
                        authMod.onAuthStateChanged(auth, (u) => { if (u) { clearTimeout(timer); resolve(u); } });
                        authMod.signInAnonymously(auth).catch((err) => { clearTimeout(timer); reject(err); });
                    });
                }
                likesUid = auth.currentUser.uid;
                return auth;
            })().catch((e) => { likesAuthPromise = null; likesAuthFor = ''; throw e; });
            return likesAuthPromise;
        }

        // Firestoreの失敗の理由(「Missing or insufficient permissions」など)を読み取る
        async function likesHttpError(res) {
            let detail = '';
            try { const j = await res.json(); detail = (j && j.error && (j.error.message || j.error.status)) || ''; } catch (x) {}
            return new Error('HTTP ' + res.status + (detail ? ' ' + String(detail).slice(0, 80) : ''));
        }

        // 今の「本人の券」の状態(画面内ログ用)。403のとき、どこが悪いかを見分けるために使う
        async function likesAuthSummary() {
            try {
                const auth = await getLikesAuth();
                const u = auth.currentUser;
                if (!u) return 'ログインなし';
                const r = await u.getIdTokenResult();
                const dev = currentAccountKey();
                return (u.isAnonymous ? '匿名' : '券') + ' ak=' + (r.claims.ak ? 'あり' : 'なし') + ' nm=' + (r.claims.nm ? 'あり' : 'なし') + ' 端末のキー=' + (dev ? 'あり' : 'なし')
                    + ((r.claims.ak && dev && r.claims.ak !== dev) ? ' ★券とキーが一致しません' : '');
            } catch (e) { return '状態を取得できません(' + ((e && e.message) || e) + ')'; }
        }

        // 失敗したときの、画面に出す文面(403のときは、原因の見当も付ける)
        async function likesFailMessage(label, e) {
            if (e && e.name === 'AbortError') return label + 'に失敗しました (応答なし。もう一度お試しください)';
            const m = e && e.message ? e.message : '通信エラー';
            let msg = label + 'に失敗しました (' + m + ')';
            if (/HTTP 40[13]/.test(m)) {
                const st = await likesAuthSummary();
                try { pushAppLog('通信', label + '失敗: ' + m + ' / 券の状態: ' + st); } catch (x) {}
                if (st.indexOf('匿名') === 0) msg += ' ログイン券を発行できません: ' + (likesAnonReason || '認証サーバーの設定が未完了の可能性があります');
                else if (st.indexOf('一致しません') >= 0) msg += ' ログイン情報がずれています。ログアウトして、もう一度ログインしてください';
                else if (st.indexOf('ak=なし') >= 0) msg += ' ログイン券に必要な情報がありません(認証サーバーの更新が必要かもしれません)';
                else msg += ' 券は正しいので、Firestoreのルールが最新か確認してください';
            }
            return msg;
        }

        async function likesAuthHeaders() {
            const auth = await getLikesAuth();
            if (!auth.currentUser) throw new Error('ログインが必要です');
            const token = await auth.currentUser.getIdToken();
            return { Authorization: 'Bearer ' + token };
        }

        function plainDoc(d) {
            const o = {};
            const f = d.fields || {};
            for (const k in f) o[k] = unwrapFsValue(f[k]);
            o._id = String(d.name || '').split('/').pop();
            return o;
        }

        async function likesRunQuery(collectionId, siteId, videoId) {
            const body = {
                structuredQuery: {
                    from: [{ collectionId: collectionId }],
                    where: {
                        compositeFilter: {
                            op: 'AND',
                            filters: [
                                { fieldFilter: { field: { fieldPath: 'siteId' }, op: 'EQUAL', value: { stringValue: siteId } } },
                                { fieldFilter: { field: { fieldPath: 'videoId' }, op: 'EQUAL', value: { integerValue: String(videoId) } } }
                            ]
                        }
                    },
                    limit: 300
                }
            };
            const res = await savesFetch(LIKES_DOCS + ':runQuery?key=' + SAVES_API_KEY, {
                method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
            });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const arr = await res.json();
            return arr.filter(x => x.document).map(x => plainDoc(x.document));
        }

        function setCommentStatus(msg) {
            const el = document.getElementById('commentStatus');
            if (el) el.textContent = msg || '';
        }

        function formatAgo(ms) {
            const diff = Date.now() - ms;
            if (diff < 60000) return 'たった今';
            if (diff < 3600000) return Math.floor(diff / 60000) + '分前';
            if (diff < 86400000) return Math.floor(diff / 3600000) + '時間前';
            const d = new Date(ms);
            return (d.getMonth() + 1) + '/' + d.getDate();
        }

        function renderSocial() {
            const bar = document.getElementById('reactionBar');
            const list = document.getElementById('commentList');
            if (!bar || !list) return;
            const myKey = currentAccountKey();
            const mine = socialReactions.find(r => r.accountKey === myKey);
            bar.innerHTML = '';
            REACTION_TYPES.forEach(([key, emoji]) => {
                const count = socialReactions.filter(r => r.emoji === key).length;
                const on = !!(mine && mine.emoji === key);
                const b = document.createElement('button');
                b.className = 'px-3 py-2 rounded-full border text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-all min-h-[40px] ' +
                    (on ? 'border-brandAccent bg-brandAccent/20 text-brandText' : 'border-brandBorder bg-brandBg text-brandMuted');
                const e1 = document.createElement('span');
                e1.textContent = emoji;
                const e2 = document.createElement('span');
                e2.className = 'text-xs font-mono';
                e2.textContent = String(count);
                b.appendChild(e1);
                b.appendChild(e2);
                b.onclick = () => toggleReaction(key);
                bar.appendChild(b);
            });

            const cc = document.getElementById('commentCount');
            if (cc) cc.textContent = socialComments.length > 0 ? String(socialComments.length) : '';
            renderStatsLine();
            list.innerHTML = '';
            if (socialComments.length === 0) {
                const p = document.createElement('p');
                p.className = 'text-[11px] text-brandMuted';
                p.textContent = 'まだコメントはありません';
                list.appendChild(p);
                return;
            }
            const ids = new Set(socialComments.map(c => c._id));
            const byId = new Map(socialComments.map(c => [c._id, c]));
            // 返信は「返信した相手のコメント」を指す。たどって一番上のコメントを探し、その下にまとめる
            const rootIdOf = (c) => {
                let cur = c;
                for (let i = 0; i < 30; i++) {
                    if (!cur.parentId || !byId.has(cur.parentId)) return cur._id;
                    cur = byId.get(cur.parentId);
                }
                return cur._id;
            };
            const repliesOf = new Map();
            const tops = [];
            socialComments.forEach(c => {
                const rid = rootIdOf(c);
                if (rid !== c._id) {
                    if (!repliesOf.has(rid)) repliesOf.set(rid, []);
                    repliesOf.get(rid).push(c);
                } else tops.push(c);
            });
            const pinnedId = String((statsMap[String(socialVideoId)] || {}).pinned || '');
            const buildRow = (c) => {
                const row = document.createElement('div');
                row.className = 'bg-brandBg border border-brandBorder rounded-xl px-3 py-2.5';
                const head = document.createElement('div');
                head.className = 'flex items-center justify-between gap-2';
                const who = document.createElement('span');
                who.className = 'text-[11px] font-black text-brandText truncate';
                who.textContent = (c._id === pinnedId ? '📌 ' : '') + (c.name || '名無し');
                if (c.isAi === true || c.uid === 'ai_gvn') {
                    const aiTag = document.createElement('span');
                    aiTag.className = 'ml-1 px-1 rounded text-[9px] font-black bg-brandAccent text-black';
                    aiTag.textContent = 'AI';
                    who.appendChild(aiTag);
                }
                const target = c.parentId ? byId.get(c.parentId) : null;
                if (target && target._id !== rootIdOf(c)) {
                    const arrow = document.createElement('span');
                    arrow.className = 'text-brandMuted font-normal mx-1';
                    arrow.textContent = '▶︎';
                    const to = document.createElement('span');
                    to.className = 'text-brandAccent';
                    to.textContent = target.name || '名無し';
                    who.appendChild(arrow);
                    who.appendChild(to);
                }
                const right = document.createElement('span');
                right.className = 'flex items-center gap-2 flex-shrink-0';
                const when = document.createElement('span');
                when.className = 'text-[10px] text-brandMuted';
                when.textContent = formatAgo(c.createdAt || 0);
                right.appendChild(when);
                if (currentUser) {
                    const rep = document.createElement('button');
                    rep.className = 'text-[10px] text-brandMuted hover:text-brandAccent transition-colors p-1';
                    rep.textContent = '返信';
                    rep.onclick = () => startReply(c);
                    right.appendChild(rep);
                }
                if (likesUid && c.uid === likesUid) {
                    const del = document.createElement('button');
                    del.className = 'text-[10px] text-brandMuted hover:text-red-500 transition-colors p-1';
                    del.textContent = '削除';
                    del.onclick = () => deleteComment(c._id);
                    right.appendChild(del);
                }
                head.appendChild(who);
                head.appendChild(right);
                const text = document.createElement('p');
                text.className = 'text-xs text-brandText mt-1 whitespace-pre-line break-words select-text';
                text.textContent = c.text || '';
                row.appendChild(head);
                row.appendChild(text);
                return row;
            };
            const replyCount = (c) => (repliesOf.get(c._id) || []).length;
            tops.sort((x, y) => {
                if (x._id === pinnedId) return -1;
                if (y._id === pinnedId) return 1;
                if (commentSort === 'old') return (x.createdAt || 0) - (y.createdAt || 0);
                if (commentSort === 'replies') return (replyCount(y) - replyCount(x)) || ((y.createdAt || 0) - (x.createdAt || 0));
                return (y.createdAt || 0) - (x.createdAt || 0);
            });
            tops.forEach(c => {
                const wrap = document.createElement('div');
                wrap.appendChild(buildRow(c));
                const rs = (repliesOf.get(c._id) || []).sort((x, y) => (x.createdAt || 0) - (y.createdAt || 0));
                if (rs.length) {
                    const open = expandedReplies.has(c._id);
                    const toggle = document.createElement('button');
                    toggle.className = 'flex items-center gap-2 mt-1.5 ml-3 text-[11px] font-bold text-brandMuted hover:text-brandAccent transition-colors';
                    const line = document.createElement('span');
                    line.className = 'inline-block w-6 h-px bg-brandBorder';
                    const label = document.createElement('span');
                    label.textContent = open ? '返信を非表示' : '返信を表示(' + rs.length + '件)';
                    toggle.appendChild(line);
                    toggle.appendChild(label);
                    toggle.onclick = () => {
                        if (open) expandedReplies.delete(c._id); else expandedReplies.add(c._id);
                        renderSocial();
                    };
                    wrap.appendChild(toggle);
                    if (open) {
                        const box = document.createElement('div');
                        box.className = 'ml-4 mt-1.5 pl-2 border-l border-brandBorder space-y-1.5';
                        rs.forEach(r => box.appendChild(buildRow(r)));
                        wrap.appendChild(box);
                    }
                }
                list.appendChild(wrap);
            });
        }

        async function loadSocial(videoId) {
            socialVideoId = videoId;
            socialComments = [];
            socialReactions = [];
            replyTarget = null;
            updateReplyBanner();
            onVideoSelectedForStats(videoId);
            renderSocial();
            if (!likesUid) getLikesAuth().then(() => renderSocial()).catch(() => {});
            try {
                const [comments, reactions] = await Promise.all([
                    likesRunQuery('comments', window.APP_UNIQUE_ID, videoId),
                    likesRunQuery('reactions', window.APP_UNIQUE_ID, videoId)
                ]);
                if (socialVideoId !== videoId) return;
                socialComments = comments.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                socialReactions = reactions;
                setCommentStatus('');
            } catch (e) {
                if (socialVideoId === videoId) setCommentStatus('コメントを読み込めませんでした (' + (e && e.message ? e.message : '通信エラー') + ')');
            }
            if (socialVideoId === videoId) { renderSocial(); updateFavoriteBtnUI(); }
        }

        async function toggleReaction(key) {
            if (!currentUser) return;
            const accountKey = currentAccountKey();
            if (!accountKey) {
                showToast("リアクションを使うには、一度ログアウトしてもう一度ログインしてください", "system");
                return;
            }
            const videoId = activeId;
            const docId = window.APP_UNIQUE_ID + '__' + videoId + '__' + accountKey;
            const prev = socialReactions.slice();
            const mine = socialReactions.find(r => r.accountKey === accountKey);
            const removing = !!(mine && mine.emoji === key);
            socialReactions = socialReactions.filter(r => r.accountKey !== accountKey);
            if (!removing) socialReactions.push({ accountKey: accountKey, emoji: key, siteId: window.APP_UNIQUE_ID, videoId: videoId });
            renderSocial();
            updateFavoriteBtnUI();
            try {
                const headers = await likesAuthHeaders();
                const url = LIKES_DOCS + '/reactions/' + encodeURIComponent(docId);
                let res;
                if (removing) {
                    res = await savesFetch(url, { method: 'DELETE', headers: headers });
                } else {
                    res = await savesFetch(url, {
                        method: 'PATCH',
                        headers: Object.assign({ 'Content-Type': 'application/json' }, headers),
                        body: JSON.stringify({ fields: {
                            siteId: { stringValue: window.APP_UNIQUE_ID },
                            videoId: { integerValue: String(videoId) },
                            accountKey: { stringValue: accountKey },
                            emoji: { stringValue: key }
                        } })
                    });
                }
                if (!res.ok) throw await likesHttpError(res);
            } catch (e) {
                if (socialVideoId === videoId) { socialReactions = prev; renderSocial(); updateFavoriteBtnUI(); }
                showToast(await likesFailMessage('リアクション', e), "system");
            }
        }

        // ================= 透かし・回数・返信 =================
        const WATERMARK_TEXT = (typeof window.APP_WATERMARK_TEXT === 'string' && window.APP_WATERMARK_TEXT) || 'gvn-org.onrender.com';

        // 動画の上に、文字をいろんな方向へ飛ばす(画面の端で跳ね返る)
        function initFlyingMarks() {
            const box = document.getElementById('videoContainer');
            if (!box || document.getElementById('flyMarks')) return;
            const layer = document.createElement('div');
            layer.id = 'flyMarks';
            layer.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:27;';
            box.appendChild(layer);
            const marks = [];
            for (let i = 0; i < 5; i++) {
                const el = document.createElement('span');
                el.textContent = WATERMARK_TEXT;
                el.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;font:700 12px/1 "IBM Plex Mono",monospace;color:#fff;opacity:.3;text-shadow:0 0 4px rgba(0,0,0,.9);will-change:transform;user-select:none;-webkit-user-select:none;';
                layer.appendChild(el);
                const ang = Math.random() * Math.PI * 2;
                const sp = 28 + Math.random() * 42;
                marks.push({ el, x: Math.random() * 240, y: Math.random() * 160, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, w: 0, h: 0, rot: Math.random() * 70 - 35, turnAt: performance.now() + 4000 + Math.random() * 6000 });
            }
            let last = performance.now();
            function frame(now) {
                const dt = Math.min(0.1, (now - last) / 1000);
                last = now;
                const W = layer.clientWidth, H = layer.clientHeight;
                if (W > 0 && H > 0) {
                    // 見ている画面の大きさ(縦×横の平均)に比例して大きくする。動く速さも同じ割合で変える
                    const size = Math.sqrt(W * H);
                    const fs = Math.max(8, Math.round(size * 0.032));
                    const scale = Math.max(0.6, size / 400);
                    marks.forEach(m => {
                        if (m.fs !== fs) { m.fs = fs; m.el.style.fontSize = fs + 'px'; m.w = m.el.offsetWidth; m.h = m.el.offsetHeight; }
                        if (now > m.turnAt) {
                            const a = Math.random() * Math.PI * 2, sp = 28 + Math.random() * 42;
                            m.vx = Math.cos(a) * sp; m.vy = Math.sin(a) * sp;
                            m.turnAt = now + 4000 + Math.random() * 6000;
                        }
                        m.x += m.vx * dt * scale; m.y += m.vy * dt * scale;
                        if (m.x < 0) { m.x = 0; m.vx = Math.abs(m.vx); } else if (m.x > W - m.w) { m.x = Math.max(0, W - m.w); m.vx = -Math.abs(m.vx); }
                        if (m.y < 0) { m.y = 0; m.vy = Math.abs(m.vy); } else if (m.y > H - m.h) { m.y = Math.max(0, H - m.h); m.vy = -Math.abs(m.vy); }
                        m.el.style.transform = 'translate(' + m.x.toFixed(1) + 'px,' + m.y.toFixed(1) + 'px) rotate(' + m.rot.toFixed(0) + 'deg)';
                    });
                }
                requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
        }

        // 保存する画像に、文字をいろんな向きで重ねる
        async function stampImageBlob(blob) {
            try {
                const bmp = await createImageBitmap(blob);
                const c = document.createElement('canvas');
                c.width = bmp.width;
                c.height = bmp.height;
                const ctx = c.getContext('2d');
                ctx.drawImage(bmp, 0, 0);
                const fs = Math.max(14, Math.round(Math.min(c.width, c.height) / 26));
                ctx.font = '700 ' + fs + 'px "IBM Plex Mono", monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.shadowColor = 'rgba(0,0,0,0.8)';
                ctx.shadowBlur = fs / 4;
                ctx.fillStyle = 'rgba(255,255,255,0.4)';
                const spots = [[0.22, 0.18, -0.5], [0.75, 0.25, 0.35], [0.45, 0.5, -0.15], [0.2, 0.78, 0.6], [0.78, 0.8, -0.7], [0.5, 0.12, 0.1], [0.5, 0.88, -0.3]];
                spots.forEach(([fx, fy, ang]) => {
                    ctx.save();
                    ctx.translate(c.width * fx, c.height * fy);
                    ctx.rotate(ang);
                    ctx.fillText(WATERMARK_TEXT, 0, 0);
                    ctx.restore();
                });
                return await new Promise(res => c.toBlob(b => res(b || blob), 'image/jpeg', 0.92));
            } catch (e) {
                return blob;
            }
        }

        // ---- 回数(再生・共有・保存)と同時視聴の確認 ----
        function trackBase() { return String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, ''); }

        async function trackEvent(kind, videoId) {
            const base = trackBase();
            if (!base) return null;
            const cred = gateCredentials();
            if (!cred) { setTrackNote('ログインし直すと、再生・共有・保存の回数が記録されます'); return null; }
            videoId = Number(videoId);
            if (!Number.isInteger(videoId)) return null;
            try {
                const res = await fetch(base + '/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.assign({ siteId: window.APP_UNIQUE_ID, videoId: videoId, kind: kind, sid: trackSid }, cred)),
                    keepalive: true
                });
                const json = await res.json().catch(() => ({}));
                if (kind !== 'heartbeat') {
                    if (res.status >= 400 && res.status !== 429) setTrackNote('回数を記録できませんでした(' + (json.error || ('HTTP ' + res.status)) + ')');
                    else if (res.ok) setTrackNote('');
                }
                return { status: res.status, json: json };
            } catch (e) {
                if (kind !== 'heartbeat') setTrackNote('回数を記録できませんでした(認証サーバーに接続できません)');
                return null;
            }
        }

        function bumpStat(videoId, field, d) {
            const k = String(videoId);
            if (!statsMap[k]) statsMap[k] = { views: 0, shares: 0, saves: 0 };
            statsMap[k][field] = Math.max(0, (statsMap[k][field] || 0) + d);
            renderStatsLine();
        }

        async function loadStats() {
            const base = trackBase();
            if (!base) return;
            statsLoadedAt = Date.now();
            try {
                const res = await fetch(base + '/stats?siteId=' + encodeURIComponent(window.APP_UNIQUE_ID));
                const j = await res.json();
                if (j && j.success) {
                    statsMap = j.stats || {};
                    renderStatsLine();
                    if (['views', 'saves', 'shares'].includes(currentSortOrder)) renderPlaylist();
                    renderSocial();
                }
            } catch (e) {}
        }

        const COUNT_SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd', 'Nod', 'Vg', 'Uvg', 'Dvg', 'Tvg', 'Qavg', 'Qivg', 'Sxvg', 'Spvg', 'Ocvg', 'Novg', 'Tg', 'Utg', 'Dtg'];

        // 1000倍ごとの単位(K, M, B, T, Qa … Dtg まで)で短く表す。Dtg(10の99乗)を超える数は 1.23e+102 の形
        function fmtCount(n) {
            n = Number(n) || 0;
            if (n < 1000) return String(Math.floor(n));
            let idx = Math.floor(Math.log10(n) / 3);
            if (idx >= COUNT_SUFFIXES.length) return n.toExponential(2);
            let s = (n / Math.pow(10, idx * 3)).toFixed(2);
            if (parseFloat(s) >= 1000 && idx + 1 < COUNT_SUFFIXES.length) {
                idx++;
                s = (n / Math.pow(10, idx * 3)).toFixed(2);
            }
            return s.replace(/\.?0+$/, '') + COUNT_SUFFIXES[idx];
        }

        function setTrackNote(msg) {
            const n = document.getElementById('statsNote');
            if (!n) return;
            n.textContent = msg || '';
            n.style.display = msg ? 'block' : 'none';
        }

        function renderStatsLine() {
            const box = document.getElementById('statsLine');
            if (!box) return;
            const s = statsMap[String(activeId)] || {};
            const hasSrv = !!trackBase();
            const vals = {
                views: s.views || 0,
                likes: socialReactions.length + (s.likesBonus || 0),
                comments: socialComments.length + (s.commentsBonus || 0),
                saves: s.saves || 0,
                shares: s.shares || 0
            };
            box.querySelectorAll('[data-stat]').forEach(cell => {
                const k = cell.getAttribute('data-stat');
                cell.style.display = (!hasSrv && (k === 'views' || k === 'saves' || k === 'shares')) ? 'none' : 'flex';
                const num = cell.querySelector('.stat-num');
                if (num) num.textContent = fmtCount(vals[k]);
            });
        }

        function onVideoSelectedForStats(videoId) {
            clearTimeout(viewTimer);
            if (rangeEnd && rangeEnd.id !== videoId) rangeEnd = null;
            rangeStart = null;
            rangeStop = null;
            updateRangeUi();
            renderStatsLine();
            if (Date.now() - statsLoadedAt > 20000) loadStats();
            viewTimer = setTimeout(() => {
                if (activeId !== videoId) return;
                const v = videos.find(x => x.id === videoId);
                const isImg = !!(v && (v.type === 'image' || v.images));
                if (!isImg && player.paused) return;
                trackEvent('view', videoId).then(r => { if (r && r.json && r.json.counted) bumpStat(videoId, 'views', 1); });
            }, 5000);
        }

        async function sendHeartbeat() {
            if (!trackBase() || player.paused || player.ended || activeId == null) return;
            const r = await trackEvent('heartbeat', activeId);
            if (r && r.status === 403 && r.json && r.json.error === 'no-role') { showRoleLostOverlay(); return; }
            if (r && r.status === 429 && r.json && r.json.error === 'too-many-streams') {
                player.pause();
                showToast('同じアカウントで同時に見られるのは' + (r.json.limit || '') + '台までです', 'system');
            }
        }

        function initStatsUi() {
            const h1 = document.getElementById('videoTitle');
            if (h1 && !document.getElementById('statsLine')) {
                const wrap = document.createElement('div');
                const grid = document.createElement('div');
                grid.id = 'statsLine';
                grid.className = 'flex gap-1.5 mt-3';
                [['views', 'eye', '再生'], ['likes', 'heart', 'いいね'], ['comments', 'message-circle', 'コメント'], ['saves', 'bookmark', '保存'], ['shares', 'share-2', '共有']].forEach(([key, icon, label]) => {
                    const cell = document.createElement('div');
                    cell.setAttribute('data-stat', key);
                    cell.className = 'flex-1 min-w-0 flex-col items-center justify-center rounded-xl border border-brandBorder bg-brandBg py-2';
                    cell.style.display = 'flex';
                    const ic = document.createElement('i');
                    ic.setAttribute('data-lucide', icon);
                    ic.className = 'w-4 h-4 text-brandAccent';
                    const num = document.createElement('span');
                    num.className = 'stat-num text-sm font-black font-mono text-brandText mt-1 leading-none';
                    num.textContent = '0';
                    const lab = document.createElement('span');
                    lab.className = 'text-[9px] text-brandMuted mt-1 leading-none';
                    lab.textContent = label;
                    cell.appendChild(ic);
                    cell.appendChild(num);
                    cell.appendChild(lab);
                    grid.appendChild(cell);
                });
                const note = document.createElement('p');
                note.id = 'statsNote';
                note.className = 'text-[10px] text-amber-400 mt-1.5';
                note.style.display = 'none';
                wrap.appendChild(grid);
                wrap.appendChild(note);
                h1.insertAdjacentElement('afterend', wrap);
                if (window.lucide) lucide.createIcons();
                renderStatsLine();
            }
            initCommentSortUi();
            initRangeShareUi();
            initErrorLogUi();
            initPasskeyUi();
            setTimeout(deviceCheck, 4000);
            setInterval(() => { if (rawVideos.some(v => Number(v.publishAt) > 0 && videos.indexOf(v) < 0)) refilterVideos(); }, 60000);
            player.addEventListener('timeupdate', () => {
                if (rangeEnd && rangeEnd.id === activeId && player.currentTime >= rangeEnd.e) {
                    const e = rangeEnd.e;
                    rangeEnd = null;
                    player.pause();
                    try { player.currentTime = Math.max(0, e - 0.05); } catch (err) {}
                    showToast('共有された区間はここまでです', 'system');
                }
            });
            loadStats();
            player.addEventListener('playing', () => { sendHeartbeat(); });
            setInterval(sendHeartbeat, 15000);
        }

        // ---- コメントの並び替え ----
        function initCommentSortUi() {
            const list = document.getElementById('commentList');
            if (!list || document.getElementById('commentSortSel')) return;
            const wrap = document.createElement('div');
            wrap.className = 'flex justify-end';
            const sel = document.createElement('select');
            sel.id = 'commentSortSel';
            sel.className = 'text-[11px] bg-brandBg text-brandMuted border border-brandBorder rounded-lg px-2 py-1 outline-none';
            [['new', '新しい順'], ['old', '古い順'], ['replies', '返信が多い順']].forEach(([k, label]) => {
                const o = document.createElement('option');
                o.value = k;
                o.textContent = label;
                sel.appendChild(o);
            });
            sel.onchange = () => { commentSort = sel.value; renderSocial(); };
            wrap.appendChild(sel);
            list.parentNode.insertBefore(wrap, list);
        }

        // ---- 新しい端末の確認(管理者がONにしているときだけ、Discordに通知される) ----
        function getDeviceId() {
            try {
                let id = localStorage.getItem('device_id');
                if (!id) {
                    id = 'd' + Math.random().toString(36).slice(2) + Date.now().toString(36);
                    localStorage.setItem('device_id', id);
                }
                return id;
            } catch (e) { return ''; }
        }

        async function deviceCheck() {
            const base = trackBase();
            const cred = gateCredentials();
            const id = getDeviceId();
            if (!base || !cred || !id) return;
            try {
                await fetch(base + '/device-check', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.assign({ siteId: window.APP_UNIQUE_ID, deviceId: id }, cred))
                });
            } catch (e) {}
        }

        // ---- 区間を指定した共有リンク ----
        function fmtClock(sec) {
            sec = Math.max(0, Math.floor(sec));
            const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
            return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
        }

        function rangeLink() {
            if (rangeStart === null || rangeStop === null || rangeStop <= rangeStart) return '';
            const base = SHARE_CONFIG.url || (window.location.origin + window.location.pathname);
            const u = new URL(base, window.location.href);
            u.searchParams.set('v', activeId);
            u.searchParams.set('t', rangeStart);
            u.searchParams.set('e', rangeStop);
            return u.toString();
        }

        function updateRangeUi() {
            const info = document.getElementById('rangeInfo');
            const box = document.getElementById('rangeBox');
            const cur = videos.find(v => v.id === activeId);
            if (box) box.style.display = (cur && cur.type !== 'image' && !cur.images) ? 'block' : 'none';
            if (!info) return;
            const a = rangeStart === null ? '--:--' : fmtClock(rangeStart);
            const b = rangeStop === null ? '--:--' : fmtClock(rangeStop);
            info.textContent = '開始 ' + a + ' → 終了 ' + b;
            const inp = document.getElementById('rangeLinkInput');
            if (inp) inp.value = rangeLink();
        }

        function initRangeShareUi() {
            const anchor = document.getElementById('statsLine');
            if (!anchor || document.getElementById('rangeBox')) return;
            const det = document.createElement('details');
            det.id = 'rangeBox';
            det.className = 'mt-2 text-[11px] text-brandMuted';
            const sum = document.createElement('summary');
            sum.className = 'cursor-pointer font-bold py-1';
            sum.textContent = '区間を指定して共有';
            det.appendChild(sum);
            const row = document.createElement('div');
            row.className = 'flex gap-1.5 mt-1.5';
            const mk = (label, fn) => {
                const b = document.createElement('button');
                b.className = 'tool-chip flex-1';
                b.textContent = label;
                b.onclick = fn;
                row.appendChild(b);
            };
            mk('ここを開始', () => { rangeStart = Math.floor(player.currentTime || 0); if (rangeStop !== null && rangeStop <= rangeStart) rangeStop = null; updateRangeUi(); });
            mk('ここを終了', () => { rangeStop = Math.floor(player.currentTime || 0); updateRangeUi(); });
            det.appendChild(row);
            const info = document.createElement('p');
            info.id = 'rangeInfo';
            info.className = 'mt-1.5 font-mono';
            det.appendChild(info);
            const inp = document.createElement('input');
            inp.id = 'rangeLinkInput';
            inp.readOnly = true;
            inp.placeholder = '開始と終了を決めると、リンクが出ます';
            inp.className = 'w-full mt-1.5 bg-brandBg border border-brandBorder rounded-lg px-2 py-1.5 text-[11px] text-brandText outline-none';
            inp.onfocus = () => inp.select();
            det.appendChild(inp);
            const copy = document.createElement('button');
            copy.className = 'tool-chip w-full mt-1.5';
            copy.textContent = 'リンクをコピー';
            copy.onclick = async () => {
                const link = rangeLink();
                if (!link) { showToast('開始と終了を決めてください(終了は開始より後)', 'system'); return; }
                try { await navigator.clipboard.writeText(link); showToast('区間のリンクをコピーしました', 'share'); }
                catch (e) { inp.focus(); inp.select(); showToast('リンクを選択しました。コピーしてください', 'share'); }
                const cur = videos.find(v => v.id === activeId);
                if (cur) { bumpStat(cur.id, 'shares', 1); trackEvent('share', cur.id).then(r => { if (!(r && r.json && r.json.counted)) bumpStat(cur.id, 'shares', -1); }); }
            };
            det.appendChild(copy);
            anchor.parentNode.appendChild(det);
            updateRangeUi();
        }

        // ---- 画面内のエラーログ(開発者コンソールが見られない端末向け) ----
        const appLog = [];
        function pushAppLog(kind, msg) {
            try {
                appLog.push({ t: Date.now(), kind: kind, msg: String(msg).slice(0, 400) });
                if (appLog.length > 80) appLog.shift();
            } catch (e) {}
        }
        (function installErrorLog() {
            window.addEventListener('error', (e) => pushAppLog('エラー', (e.message || '') + (e.filename ? ' @' + String(e.filename).split('/').pop() + ':' + e.lineno : '')));
            window.addEventListener('unhandledrejection', (e) => pushAppLog('未処理', (e.reason && (e.reason.message || e.reason)) || 'rejection'));
            const origErr = console.error;
            console.error = function () {
                try {
                    pushAppLog('console', Array.from(arguments).map(a => {
                        if (a && a.message) return a.message;
                        if (typeof a === 'object') { try { return JSON.stringify(a); } catch (e) { return '[object]'; } }
                        return String(a);
                    }).join(' '));
                } catch (e) {}
                return origErr.apply(console, arguments);
            };
            const origFetch = window.fetch;
            window.fetch = function (input, init) {
                const url = typeof input === 'string' ? input : (input && input.url) || '';
                const short = url.split('?')[0].slice(0, 90);
                return origFetch.apply(this, arguments).then((res) => {
                    if (!res.ok && res.status !== 404) pushAppLog('通信', 'HTTP ' + res.status + ' ' + short);
                    return res;
                }, (err) => { pushAppLog('通信', '失敗 ' + short + ' (' + ((err && err.message) || err) + ')'); throw err; });
            };
        })();

        function renderAppLog() {
            const pre = document.getElementById('appLogView');
            if (!pre) return;
            if (!appLog.length) { pre.textContent = '(ログはありません)'; return; }
            pre.textContent = appLog.slice().reverse().map((l) => {
                const d = new Date(l.t);
                return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0') + ' [' + l.kind + '] ' + l.msg;
            }).join('\n');
        }

        function initErrorLogUi() {
            if (document.getElementById('appLogView')) return;
            const modal = document.getElementById('settingsModal');
            const h2 = modal && modal.querySelector('h2');
            if (!h2) return;
            const det = document.createElement('details');
            det.className = 'mb-5 border border-brandBorder rounded-lg bg-brandBg px-3';
            const sum = document.createElement('summary');
            sum.className = 'cursor-pointer text-sm font-bold text-brandText py-2.5';
            sum.textContent = 'ログ(不具合の調べ方)';
            det.appendChild(sum);
            const pre = document.createElement('pre');
            pre.id = 'appLogView';
            pre.className = 'text-[10px] leading-relaxed text-brandMuted whitespace-pre-wrap break-all max-h-48 overflow-y-auto select-text';
            det.appendChild(pre);
            const row = document.createElement('div');
            row.className = 'flex gap-1.5 py-2.5';
            const mk = (label, fn) => {
                const b = document.createElement('button');
                b.className = 'tool-chip flex-1';
                b.textContent = label;
                b.onclick = fn;
                row.appendChild(b);
            };
            mk('更新', renderAppLog);
            mk('コピー', async () => {
                try { await navigator.clipboard.writeText(pre.textContent); showToast('ログをコピーしました', 'system'); }
                catch (e) { showToast('コピーできませんでした', 'system'); }
            });
            mk('消去', () => { appLog.length = 0; renderAppLog(); });
            det.appendChild(row);
            det.addEventListener('toggle', () => { if (det.open) renderAppLog(); });
            h2.insertAdjacentElement('afterend', det);
        }

        // ---- コメントへの返信 ----
        function updateReplyBanner() {
            const input = document.getElementById('commentInput');
            if (!input) return;
            let bar = document.getElementById('replyBanner');
            if (!replyTarget) { if (bar) bar.remove(); return; }
            if (!bar) {
                bar = document.createElement('div');
                bar.id = 'replyBanner';
                bar.className = 'flex items-center justify-between gap-2 text-[11px] text-brandAccent bg-brandBg border border-brandBorder rounded-lg px-3 py-1.5 mb-2';
                const row = input.parentNode;
                row.parentNode.insertBefore(bar, row);
            }
            bar.innerHTML = '';
            const label = document.createElement('span');
            label.className = 'truncate';
            label.textContent = (replyTarget.name || '名無し') + ' さんに返信';
            const x = document.createElement('button');
            x.className = 'text-brandMuted hover:text-red-500 p-1';
            x.textContent = '×';
            x.onclick = () => {
                replyTarget = null;
                updateReplyBanner();
                const inp = document.getElementById('commentInput');
                if (inp && replyPrefilled && inp.value === replyPrefilled) inp.value = '';   // 自動で入れた分だけ消す
                replyPrefilled = '';
            };
            bar.appendChild(label);
            bar.appendChild(x);
        }

        function startReply(c) {
            // id: 返信した相手のコメント(保存する) / rootId: 一番上のコメント(返信の一覧を開く用)
            const byIdNow = new Map(socialComments.map(x => [x._id, x]));
            let rootId = c._id;
            for (let i = 0; i < 30; i++) {
                const cur = byIdNow.get(rootId);
                if (!cur || !cur.parentId || !byIdNow.has(cur.parentId)) break;
                rootId = cur.parentId;
            }
            replyTarget = { id: c._id, rootId: rootId, name: c.name, isAi: c.isAi === true || c.uid === 'ai_gvn' };
            updateReplyBanner();
            const input = document.getElementById('commentInput');
            if (input) {
                // 返信する相手を、文の先頭に「@名前 」で入れる
                const prefix = '@' + String(c.name || '名無し').replace(/[@＠\s]+/g, ' ').trim() + ' ';
                if (!input.value.trim() || input.value === replyPrefilled) { input.value = prefix; replyPrefilled = prefix; }
                input.focus();
                try { input.setSelectionRange(input.value.length, input.value.length); } catch (e) {}
            }
        }

        let commentSendingAt = 0;
        async function postComment() {
            if (!featureOn('comments')) return;
            if (commentSending && Date.now() - commentSendingAt < 45000) return;   // 送信中(45秒たっても終わらなければ、止まっているとみて、やり直せるようにする)
            if (!currentUser) { setCommentStatus('ログインが必要です'); return; }
            const input = document.getElementById('commentInput');
            const btn = document.getElementById('commentSendBtn');
            const text = input.value.trim();
            if (!text || (replyPrefilled && text === replyPrefilled.trim())) return;   // 「@名前」だけは送らない
            if (Date.now() - lastCommentAt < 5000) { setCommentStatus('連続投稿はできません。少し待ってください'); return; }
            commentSending = true;
            commentSendingAt = Date.now();
            btn.disabled = true;
            setCommentStatus('送信中...');
            const videoId = activeId;
            try {
                const headers = Object.assign({ 'Content-Type': 'application/json' }, await likesAuthHeaders());
                const body = { fields: {
                    siteId: { stringValue: window.APP_UNIQUE_ID },
                    videoId: { integerValue: String(videoId) },
                    name: { stringValue: String(likesName || currentUser).slice(0, 40) },
                    text: { stringValue: text.slice(0, 300) },
                    uid: { stringValue: likesUid },
                    createdAt: { integerValue: String(Date.now()) }
                } };
                if (replyTarget && replyTarget.id) body.fields.parentId = { stringValue: String(replyTarget.id).slice(0, 64) };
                const res = await savesFetch(LIKES_DOCS + '/comments', { method: 'POST', headers: headers, body: JSON.stringify(body) });
                if (!res.ok) throw await likesHttpError(res);
                const created = plainDoc(await res.json());
                input.value = '';
                if (replyTarget && replyTarget.id) expandedReplies.add(replyTarget.rootId || replyTarget.id);
                const replyToAi = !!(replyTarget && replyTarget.isAi);
                replyTarget = null;
                replyPrefilled = '';
                updateReplyBanner();
                lastCommentAt = Date.now();
                if (socialVideoId === videoId) { socialComments.unshift(created); renderSocial(); }
                setCommentStatus('');
                if ((/[@＠]gvn/i.test(text) || replyToAi) && created._id) requestAiReply(created._id, videoId);
            } catch (e) {
                setCommentStatus(await likesFailMessage('投稿', e));
            } finally {
                commentSending = false;
                btn.disabled = false;
            }
        }

        // コメント欄で @ を打つと、このサイトでログインした人の一覧を出す
        let mentionUsers = null, mentionLoadedAt = 0;
        async function loadMentionUsers() {
            if (mentionUsers && Date.now() - mentionLoadedAt < 300000) return;
            const cred = gateCredentials();
            if (!cred) return;
            try {
                const res = await fetch(trackBase() + '/mentions/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ siteId: window.APP_UNIQUE_ID }, cred)) });
                const j = await res.json();
                if (j && j.success && Array.isArray(j.users)) { mentionUsers = j.users; mentionLoadedAt = Date.now(); }
            } catch (e) {}
        }

        function setupMentionPicker() {
            const input = document.getElementById('commentInput');
            if (!input || input.dataset.mentionReady) return;
            input.dataset.mentionReady = '1';
            const row = input.parentNode;
            row.style.position = 'relative';
            const box = document.createElement('div');
            box.id = 'mentionBox';
            box.className = 'hidden absolute left-0 right-0 bg-brandSurface border border-brandBorder rounded-xl overflow-hidden z-50 max-h-52 overflow-y-auto shadow-lg';
            box.style.bottom = '100%';
            box.style.marginBottom = '6px';
            row.appendChild(box);
            const hide = () => box.classList.add('hidden');
            const pick = (name) => {
                const pos = input.selectionStart || input.value.length;
                const m = /(^|\s)@([^\s@]*)$/.exec(input.value.slice(0, pos));
                if (!m) return hide();
                const start = pos - m[2].length - 1;
                input.value = input.value.slice(0, start) + '@' + name + ' ' + input.value.slice(pos);
                const np = start + name.length + 2;
                input.focus();
                try { input.setSelectionRange(np, np); } catch (e) {}
                hide();
            };
            const render = async () => {
                const pos = input.selectionStart || input.value.length;
                const m = /(^|\s)@([^\s@]{0,30})$/.exec(input.value.slice(0, pos));
                if (!m) return hide();
                await loadMentionUsers();
                const q = m[2].toLowerCase();
                const seen = new Set();
                const names = [{ name: 'GVN', ai: true }].concat(mentionUsers || []).filter((u) => { const k = u.name.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return k.includes(q); }).slice(0, 8);
                if (!names.length) return hide();
                box.textContent = '';
                names.forEach((u) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'w-full text-left px-3 py-2 text-sm text-brandText hover:bg-brandBg flex items-center gap-2';
                    const t = document.createElement('span');
                    t.textContent = '@' + u.name;
                    b.appendChild(t);
                    if (u.ai) {
                        const tag = document.createElement('span');
                        tag.className = 'px-1 rounded text-[9px] font-black bg-brandAccent text-black';
                        tag.textContent = 'AI';
                        b.appendChild(tag);
                    }
                    b.addEventListener('mousedown', (e) => e.preventDefault());   // 入力欄から、キーボードが外れないように
                    b.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
                    b.addEventListener('click', () => pick(u.name));
                    box.appendChild(b);
                });
                box.classList.remove('hidden');
            };
            input.addEventListener('input', render);
            input.addEventListener('click', render);
            input.addEventListener('blur', () => setTimeout(hide, 150));
        }

        // コメントに @GVN と書いたとき、AIが返信する
        async function requestAiReply(commentId, videoId) {
            const cred = gateCredentials();
            if (!cred) return;
            const frames = ['․', '‥', '…'];
            let n = 0;
            setCommentStatus('AIが考えています' + frames[0]);
            const timer = setInterval(() => setCommentStatus('AIが考えています' + frames[++n % 3]), 100);
            try {
                const ctrl = new AbortController();
                const t = setTimeout(() => ctrl.abort(), 70000);
                const res = await fetch(trackBase() + '/ai/comment-reply', {
                    method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
                    body: JSON.stringify(Object.assign({
                        siteId: window.APP_UNIQUE_ID, videoId, commentId
                    }, cred))
                });
                clearTimeout(t);
                const data = await res.json().catch(() => null);
                if (!data || !data.success) throw new Error((data && data.error) || ('HTTP ' + res.status));
                if (socialVideoId === videoId && data.comment) {
                    // 返信の一覧が閉じていても、AIの返信が見えるように、一番上のコメントを開いておく
                    const byId = new Map(socialComments.map((x) => [x._id, x]));
                    let rootId = commentId;
                    for (let i = 0; i < 30; i++) { const cur = byId.get(rootId); if (!cur || !cur.parentId || !byId.has(cur.parentId)) break; rootId = cur.parentId; }
                    expandedReplies.add(rootId);
                    socialComments.unshift(data.comment);
                    renderSocial();
                }
                setCommentStatus('');
            } catch (e) {
                const msg = { 'too-many-requests': '使いすぎです。少し待ってください', 'ai-not-configured': 'AIコメントはまだ準備中です', 'already-replied': 'すでにAIが返信しています' }[e && e.message] || ('AIの返信に失敗しました(' + (e && e.name === 'AbortError' ? '時間切れ' : (e && e.message)) + ')');
                setCommentStatus(msg);
                setTimeout(() => setCommentStatus(''), 5000);
            } finally {
                clearInterval(timer);
            }
        }

        async function deleteComment(id) {
            if (!id || !confirm('このコメントを削除しますか?')) return;
            const videoId = activeId;
            try {
                const headers = await likesAuthHeaders();
                const res = await savesFetch(LIKES_DOCS + '/comments/' + encodeURIComponent(id), { method: 'DELETE', headers: headers });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                if (socialVideoId === videoId) { socialComments = socialComments.filter(c => c._id !== id); renderSocial(); }
            } catch (e) {
                setCommentStatus('削除に失敗しました (' + (e && e.message ? e.message : '通信エラー') + ')');
            }
        }

        // ================= 動画URLの保護(期限付きURL) =================
        let downloadCfg = null;
        let guardSeq = 0;
        let allowedCache = { key: null, v: null };
        let activeBlobUrl = null;
        let blobAbort = null;
        // ダウンロード権限のない人は、動画を端末内(blob:)に読み込んでから再生する。これより大きい動画は通常再生(0で無効)
        const BLOB_PLAY_MAX_MB = (typeof window.BLOB_PLAY_MAX_MB === 'number') ? window.BLOB_PLAY_MAX_MB : 0;
        function allowedKey() { return String(currentUserDiscordId || getStoredData('session_discord_id', '') || currentUser || ''); }
        function cachedAllowed() { return allowedCache.key === allowedKey() ? allowedCache.v : null; }
        let downloadCfgAt = 0;
        let downloadCfgSettled = false;
        let downloadCfgReady = null;
        let currentPlayUrl = '';
        const signedMedia = new Map();
        // 期限内の期限付きURLは端末に保存して使い回す(同じURLなら、端末のキャッシュが効きやすい)
        const SIGNED_KEY = 'signedMediaCache';
        let signedSaveTimer = 0;
        try {
            JSON.parse(localStorage.getItem(SIGNED_KEY) || '[]').forEach(([u, h]) => { if (h.exp > Date.now() + 10 * 60000) signedMedia.set(u, h); });
        } catch (e) {}
        const setSigned = signedMedia.set.bind(signedMedia), clearSigned = signedMedia.clear.bind(signedMedia);
        signedMedia.set = (u, h) => {
            setSigned(u, h);
            clearTimeout(signedSaveTimer);
            signedSaveTimer = setTimeout(() => {
                try { localStorage.setItem(SIGNED_KEY, JSON.stringify([...signedMedia].filter(([, x]) => Number.isFinite(x.exp) && x.exp > Date.now()).slice(-600))); } catch (e) {}
            }, 500);
            return signedMedia;
        };
        signedMedia.clear = () => { clearTimeout(signedSaveTimer); clearSigned(); try { localStorage.removeItem(SIGNED_KEY); } catch (e) {} if (window.caches) caches.delete('media-cache-v1').catch(() => {}); };
        let thumbSigning = false;
        let thumbFailAt = 0;
        let thumbRetries = 0;

        async function refreshDownloadCfg(force) {
            if (!force && downloadCfgSettled && Date.now() - downloadCfgAt < 5 * 60000) return downloadCfg;
            try { downloadCfg = await fetchDownloadPermissions(); } catch (e) { /* 取得できなければ以前の値のまま */ }
            downloadCfgAt = Date.now();
            downloadCfgSettled = true;
            if (videos.length > 0) renderPlaylist();
            return downloadCfg;
        }

        // 読めなかった画像は「?」を出さずに隠す(期限付きURLで読めたら出る)
        document.addEventListener('error', (e) => { if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
        document.addEventListener('load', (e) => { if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = ''; }, true);

        function gateOn() {
            return !!(downloadCfg && downloadCfg.gate === true && String(AUTH_SERVER_URL || '').trim());
        }

        function gateCredentials() {
            const discordId = currentUserDiscordId || getStoredData('session_discord_id', '');
            if (discordId) {
                const t = getStoredData('session_token', null);
                return t ? { discordToken: t } : null;
            }
            const tk = getStoredData('session_auth_token', '');
            return tk ? { token: tk } : null;
        }

        async function signMediaUrls(urls, mode, ttlSec, filename) {
            const cred = gateCredentials();
            if (!cred) { const e = new Error('NO_CRED'); e.code = 'NO_CRED'; throw e; }
            const base = String(AUTH_SERVER_URL || '').trim().replace(/\/+$/, '');
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 60000);
            let res;
            try {
                res = await fetch(base + '/sign', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.assign({ siteId: window.APP_UNIQUE_ID, urls: urls, mode: mode }, ttlSec ? { ttl: ttlSec } : {}, filename ? { filename } : {}, cred)),
                    signal: ctrl.signal
                });
            } catch (e) {
                const err = new Error('NETWORK'); err.code = 'NETWORK'; throw err;
            } finally { clearTimeout(timer); }
            let json = null;
            try { json = await res.json(); } catch (e) {}
            if (!res.ok || !json || !json.success) {
                const err = new Error((json && json.error) || ('HTTP ' + res.status));
                err.code = (json && json.error) || 'HTTP';
                err.status = res.status;
                throw err;
            }
            return json;
        }

        function gateErrorMessage(err) {
            const code = err && err.code;
            if (code === 'NO_CRED') return "一度ログアウトして、もう一度ログインしてください";
            if (code === 'download-denied') return "ダウンロード権限が不足しています";
            if (code === 'no-role') return "この動画を見る権限がありません";
            if (code === 'role-restricted') return "この動画は、特定のロールの人だけが見られます";
            if (code === 'not-published') return "この動画は、まだ公開されていません";
            if (code === 'discord-unavailable') return "Discordの確認が混み合っています。少し待ってから、もう一度お試しください";
            if (code === 'unauthorized') return "ログインの有効期限が切れました。もう一度ログインしてください";
            if (code === 'NETWORK') return "認証サーバーに接続できませんでした";
            return "動画のURLを取得できませんでした (" + ((err && err.message) || '不明') + ")";
        }

        function mediaUrl(u) {
            if (!u) return u;
            const h = signedMedia.get(u);
            return (h && h.exp > Date.now()) ? h.url : u;
        }

        async function ensureSigned(urls) {
            const need = urls.filter(u => { const h = signedMedia.get(u); return !h || h.exp - Date.now() < 10 * 60000; });
            if (need.length === 0) return;
            const json = await signMediaUrls(need, 'play');
            json.urls.forEach((u, i) => signedMedia.set(need[i], { url: u, exp: json.signed[i] ? json.expiresAt : Infinity }));
        }

        // 一覧が出たら動画のURLも先に発行しておく(押してから待たない)。1本ずつ頼むので、見られない動画があっても他は準備できる
        const prefetched = new Set();
        let prefetching = false;
        async function prefetchVideoUrls() {
            if (prefetching || !gateOn()) return;
            prefetching = true;
            const list = videos.filter((v) => v.type !== 'image' && !v.images && v.url && !prefetched.has(v.url)).slice(0, 30);
            let next = 0;
            const worker = async () => {
                while (next < list.length) {
                    const url = list[next++].url;
                    prefetched.add(url);
                    try { await ensureSigned([url]); } catch (e) {}
                }
            };
            await Promise.all([worker(), worker(), worker()]);
            prefetching = false;
        }

        function maybeSignThumbnails() {
            setTimeout(prefetchVideoUrls, 0);
            // 設定がまだなら先に読む(読み終わると renderPlaylist からもう一度呼ばれる)
            if (!downloadCfg && !downloadCfgSettled) {
                if (!downloadCfgReady) downloadCfgReady = refreshDownloadCfg(false);
                return;
            }
            if (!gateOn() || thumbSigning || Date.now() - thumbFailAt < 60000) return;
            const need = [];
            videos.forEach(v => {
                if (!v.thumbnail) return;
                const h = signedMedia.get(v.thumbnail);
                if (!h || h.exp - Date.now() < 30 * 60000) need.push(v.thumbnail);
            });
            const urls = Array.from(new Set(need)).slice(0, 500);
            if (urls.length === 0) return;
            thumbSigning = true;
            signMediaUrls(urls, 'play').then(json => {
                json.urls.forEach((u, i) => signedMedia.set(urls[i], { url: u, exp: json.signed[i] ? json.expiresAt : Infinity }));
                renderPlaylist();
            }).catch(() => {
                thumbFailAt = Date.now();
                if (thumbRetries++ < 5) setTimeout(() => { thumbFailAt = 0; maybeSignThumbnails(); }, 5000);
            }).finally(() => { thumbSigning = false; });
        }

        async function loadGatedImages(v) {
            if (!gateOn()) { setupImageViewer(v.images); return; }
            try { await ensureSigned(v.images); } catch (err) { showToast(gateErrorMessage(err), "system"); }
            if (activeId === v.id) setupImageViewer(v.images);
        }

        // 動画のURLは、選ぶたびに新しく作る。有効期限は「動画の長さ+10分」(長さが不明、または full のときは従来の長さ)
        // mp4の期限付きURL → 同じ動画のm3u8のURL
        const hlsUrls = new Map();
        function playSource(url) {
            const h = hlsUrls.get(url);
            return h && !boostRouted && player.canPlayType('application/vnd.apple.mpegurl') ? h : url;
        }

        async function resolvePlayUrl(v, full) {
            const dur = parseDurationSec(v.duration);
            const json = await signMediaUrls([v.url], 'play', (!full && dur > 0) ? dur + 600 : 0);
            signedMedia.set(v.url, { url: json.urls[0], exp: json.signed[0] ? json.expiresAt : Infinity });
            if (json.hls && json.hls[0]) hlsUrls.set(json.urls[0], json.hls[0]);
            return json.urls[0];
        }

        let blobDotTimer = null;
        function showBlobProgress(pct) {
            let box = document.getElementById('blobProgress');
            if (!box) {
                box = document.createElement('div');
                box.id = 'blobProgress';
                box.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:45;background:rgba(0,0,0,0.78);border:1px solid color-mix(in srgb, var(--accent) 50%, transparent);color:var(--accent);font:700 13px ui-monospace,monospace;padding:10px 16px;border-radius:12px;pointer-events:none;box-shadow:0 0 18px color-mix(in srgb, var(--accent) 25%, transparent);white-space:nowrap;';
                document.getElementById('videoContainer').appendChild(box);
            }
            const frames = ['\u2024', '\u2025', '\u2026'];
            let i = 0;
            const draw = () => { box.textContent = '読み込み中' + frames[i++ % 3] + (pct.v ? pct.v + '%' : ''); };
            box.style.display = 'block';
            clearInterval(blobDotTimer);
            draw();
            blobDotTimer = setInterval(draw, 100);
        }

        function hideBlobProgress() {
            clearInterval(blobDotTimer);
            const box = document.getElementById('blobProgress');
            if (box) box.style.display = 'none';
        }

        // 動画を端末の中に読み込み、blob: のURLにして返す。大きすぎる・失敗したときは null(=通常再生)
        async function loadAsBlob(url) {
            const ctrl = new AbortController();
            blobAbort = ctrl;
            const cap = BLOB_PLAY_MAX_MB * 1048576;
            const pct = { v: null };
            showBlobProgress(pct);
            try {
                const res = await fetch(url, { signal: ctrl.signal, mode: 'cors' });
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const total = Number(res.headers.get('content-length')) || 0;
                if (total > cap) { try { res.body.cancel(); } catch (e) {} return null; }
                const ct = String(res.headers.get('content-type') || '');
                const type = ct.startsWith('video/') ? ct : 'video/mp4';
                if (!res.body || !res.body.getReader) {
                    const b = await res.blob();
                    return URL.createObjectURL(new Blob([b], { type }));
                }
                const reader = res.body.getReader();
                const chunks = [];
                let loaded = 0;
                for (;;) {
                    const r = await reader.read();
                    if (r.done) break;
                    chunks.push(r.value);
                    loaded += r.value.length;
                    if (loaded > cap) { try { ctrl.abort(); } catch (e) {} return null; }
                    pct.v = total ? Math.min(99, Math.floor(loaded / total * 100)) : null;
                }
                return URL.createObjectURL(new Blob(chunks, { type }));
            } catch (e) {
                if (!(e && e.name === 'AbortError')) showToast('保護再生の読み込みに失敗したため、通常再生にします', 'system');
                return null;
            } finally {
                if (blobAbort === ctrl) blobAbort = null;
                hideBlobProgress();
            }
        }

        let urlRecovering = false;
        function setupUrlRecovery() {
        player.addEventListener('error', async () => {
            // m3u8で再生できなかったときは、同じ動画のmp4に切り替える
            if (playerSrc.src.indexOf('/hls/') >= 0 && currentPlayUrl) {
                const at = player.currentTime;
                const playing = !player.paused;
                hlsUrls.delete(currentPlayUrl);
                playerSrc.src = startFrame(currentPlayUrl);
                player.load();
                player.addEventListener('loadedmetadata', () => {
                    if (at > 0) { try { player.currentTime = at; } catch (e) {} }
                    if (playing) player.play().catch(() => {});
                }, { once: true });
                return;
            }
            if (urlRecovering || !gateOn() || activeBlobUrl) return;
            const v = videos.find(x => x.id === activeId);
            if (!v) return;
            const h = signedMedia.get(v.url);
            if (!h || h.exp > Date.now() + 2000) return;
            urlRecovering = true;
            const t = player.currentTime;
            const was = !player.paused;
            try {
                const url = await resolvePlayUrl(v, true);
                if (activeId !== v.id) return;
                currentPlayUrl = url;
                player.preload = 'auto';
                playerSrc.src = startFrame(url); // サムネがない動画は、再生前に最初の1コマを出す
                player.load();
                player.addEventListener('loadedmetadata', function once() {
                    player.removeEventListener('loadedmetadata', once);
                    try { player.currentTime = t; } catch (e) {}
                    if (was) player.play().catch(() => {});
                });
            } catch (e) { showToast(gateErrorMessage(e), 'system'); }
            finally { urlRecovering = false; }
        });
        }

        function attachVideoSource(v, autoPlayNow) {
            applyDownloadGuard();
            if (blobAbort) { try { blobAbort.abort(); } catch (e) {} blobAbort = null; }
            hideBlobProgress();
            if (activeBlobUrl) { URL.revokeObjectURL(activeBlobUrl); activeBlobUrl = null; }
            const needBlob = () => BLOB_PLAY_MAX_MB > 0 && cachedAllowed() !== true;
            const apply = (url) => {
                if (activeId !== v.id) return;
                currentPlayUrl = url;
                player.preload = 'auto';
                playerSrc.src = startFrame(playSource(url)); // サムネがない動画は、再生前に最初の1コマを出す
                player.load();
                try { performance.clearResourceTimings(); } catch (e) {}
            };
            const deferred = (factory) => {
                playerSrc.removeAttribute('src');
                player.load();
                (async () => {
                    let url = await factory();
                    if (activeId !== v.id) return;
                    if (BLOB_PLAY_MAX_MB > 0) {
                        let allowed = cachedAllowed();
                        if (allowed === null) {
                            try { allowed = await isDownloadAllowedSilent(); } catch (e) { allowed = false; }
                            allowedCache = { key: allowedKey(), v: allowed };
                        }
                        if (activeId !== v.id) return;
                        if (!allowed) {
                            const b = await loadAsBlob(url);
                            if (activeId !== v.id) { if (b) URL.revokeObjectURL(b); return; }
                            if (b) { activeBlobUrl = b; url = b; }
                        }
                    }
                    apply(url);
                    // 非同期で読み込んだ場合は、最初の再生開始が間に合わないのでここで再生する
                    if (autoPlayNow && document.getElementById('resumeModal').classList.contains('hidden')) {
                        player.play().then(() => {
                            playBtn.innerHTML = `<i data-lucide="pause" class="w-6 h-6 fill-current"></i>`;
                            lucide.createIcons();
                        }).catch(() => {});
                    }
                })().catch((err) => {
                    if (activeId !== v.id) return;
                    videoSpinner.classList.add('hidden');
                    hideBlobProgress();
                    showToast(gateErrorMessage(err), "system");
                });
            };
            if (!downloadCfgSettled) {
                deferred(async () => {
                    await (downloadCfgReady || refreshDownloadCfg(false));
                    return gateOn() ? await resolvePlayUrl(v) : v.url;
                });
                return;
            }
            if (!gateOn()) {
                if (needBlob()) { deferred(async () => v.url); return; }
                currentPlayUrl = v.url; player.preload = 'auto'; playerSrc.src = startFrame(v.url); player.load();
                return;
            }
            deferred(() => resolvePlayUrl(v));
        }

        // ================= 端末をまたぐ同期(履歴・再開位置・設定) =================
        const SYNC_BASE = SAVES_BASE.replace('/userSaves', '/userSync');
        let syncPulled = false;
        let syncPushing = false;
        let syncInFlight = false;
        let syncTimer = null;
        let syncDebounce = null;

        function syncDocId() {
            const k = currentAccountKey();
            return k ? (window.APP_UNIQUE_ID + '__' + k) : '';
        }

        function collectSyncPayload() {
            return { h: userWatchHistory, r: userResumeTimes, c: appConfig, n: notificationSettings };
        }

        function syncHashOf(p) {
            return gvnHash(new TextEncoder().encode(JSON.stringify(p)));
        }

        function syncStateKey() { return 'sync_state_' + currentUser; }

        // localDirty=true(この端末に未同期の変更がある)なら和集合、falseならクラウドの内容をそのまま採用
        function mergeSync(local, remote, localDirty) {
            if (!localDirty) {
                return { h: remote.h || [], r: remote.r || {}, c: remote.c || local.c, n: remote.n || local.n };
            }
            const h = [];
            const seen = new Set();
            (local.h || []).concat(remote.h || []).forEach(x => {
                const id = x && x.id;
                if (id !== undefined && !seen.has(id)) { seen.add(id); h.push(x); }
            });
            return {
                h: h.slice(0, 200),
                r: Object.assign({}, remote.r || {}, local.r || {}),
                c: Object.assign({}, remote.c || {}, local.c || {}),
                n: Object.assign({}, remote.n || {}, local.n || {})
            };
        }

        async function fetchSyncDoc() {
            const id = syncDocId();
            if (!id) return null;
            const res = await savesFetch(SYNC_BASE + '/' + encodeURIComponent(id) + '?key=' + SAVES_API_KEY, { headers: await likesAuthHeaders() });
            if (res.status === 404) return null;
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            const str = json.fields && json.fields.data && json.fields.data.stringValue;
            if (!str) return null;
            return { payload: JSON.parse(str) };
        }

        async function pushSync(payload, keepalive) {
            const id = syncDocId();
            if (!id) throw new Error('アカウント未確認');
            const body = { fields: {
                data: { stringValue: JSON.stringify(payload) },
                updatedAt: { timestampValue: new Date().toISOString() }
            } };
            const res = await savesFetch(
                SYNC_BASE + '/' + encodeURIComponent(id) + '?updateMask.fieldPaths=data&updateMask.fieldPaths=updatedAt&key=' + SAVES_API_KEY,
                { method: 'PATCH', headers: Object.assign({ 'Content-Type': 'application/json' }, await likesAuthHeaders()), body: JSON.stringify(body), keepalive: !!keepalive }
            );
            if (!res.ok) throw new Error('HTTP ' + res.status);
        }

        function applySyncPayload(p) {
            if (Array.isArray(p.h)) userWatchHistory = p.h;
            if (p.r && typeof p.r === 'object') userResumeTimes = p.r;
            if (p.c && typeof p.c === 'object') Object.assign(appConfig, p.c);
            if (p.n && typeof p.n === 'object') Object.assign(notificationSettings, p.n);
            setStoredData('history_' + currentUser, userWatchHistory);
            setStoredData('resumes_' + currentUser, userResumeTimes);
            setStoredData('app_config', appConfig);
            setStoredData('notifications_config', notificationSettings);
        }

        async function syncUserDataFromCloud() {
            if (!currentUser || syncInFlight) return;
            if (!syncDocId()) return;
            const user = currentUser;
            syncInFlight = true;
            try {
                const remote = await fetchSyncDoc();
                if (currentUser !== user) return;
                const local = collectSyncPayload();
                const state = getStoredData(syncStateKey(), null);
                if (!remote) {
                    await pushSync(local, false);
                    setStoredData(syncStateKey(), { hash: syncHashOf(local), t: Date.now() });
                } else {
                    const localDirty = !state || state.hash !== syncHashOf(local);
                    const merged = mergeSync(local, remote.payload, localDirty);
                    applySyncPayload(merged);
                    try { applyStartupConfig(); populateSettingsInputs(); } catch (e) {}
                    renderPlaylist();
                    const after = collectSyncPayload();
                    if (JSON.stringify(after) !== JSON.stringify(remote.payload)) await pushSync(after, false);
                    setStoredData(syncStateKey(), { hash: syncHashOf(after), t: Date.now() });
                }
                syncPulled = true;
                startSyncTimer();
            } catch (e) {
                // 同期できなくても、この端末では今まで通り使える(次回ログイン時に再試行)
            } finally {
                syncInFlight = false;
            }
        }

        async function pushSyncNow(keepalive) {
            if (!currentUser || !syncPulled || syncPushing) return;
            const payload = collectSyncPayload();
            const hash = syncHashOf(payload);
            const state = getStoredData(syncStateKey(), null);
            if (state && state.hash === hash) return;
            syncPushing = true;
            try {
                await pushSync(payload, keepalive);
                setStoredData(syncStateKey(), { hash: hash, t: Date.now() });
            } catch (e) {} finally { syncPushing = false; }
        }

        function startSyncTimer() {
            if (syncTimer) return;
            syncTimer = setInterval(() => pushSyncNow(false), 30000);
            document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') pushSyncNow(true); });
            window.addEventListener('pagehide', () => pushSyncNow(true));
        }

        async function saveUserDataToCloud() {
            if (!currentUser) return;
            setStoredData('history_' + currentUser, userWatchHistory);
            setStoredData('favorites_' + currentUser, userFavorites);
            setStoredData('resumes_' + currentUser, userResumeTimes);
            clearTimeout(syncDebounce);
            syncDebounce = setTimeout(() => pushSyncNow(false), 8000);
        }

        // ================= タグでの絞り込み・検索履歴 =================
        let tagFilter = '';

        function updateTagChips() {
            const box = document.getElementById('tagChips');
            if (!box) return;
            const counts = {};
            videos.forEach(v => tagsOf(v).forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
            const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b)).slice(0, 24);
            const sig = tags.map(t => t + ':' + counts[t]).join(',') + '|' + tagFilter;
            if (box.dataset.sig === sig) return;
            box.dataset.sig = sig;
            box.innerHTML = '';
            if (tags.length === 0) { box.classList.add('hidden'); return; }
            box.classList.remove('hidden');
            tags.forEach(t => {
                const on = tagFilter === t;
                const b = document.createElement('button');
                b.className = 'flex-shrink-0 px-3 py-1.5 rounded-full border text-[11px] font-bold transition-all active:scale-95 ' +
                    (on ? 'border-brandAccent bg-brandAccent text-white' : 'border-brandBorder bg-brandSurface text-brandMuted');
                b.textContent = '#' + t + ' ' + counts[t];
                b.onclick = () => setTagFilter(on ? '' : t);
                box.appendChild(b);
            });
        }

        function setTagFilter(t) {
            tagFilter = t || '';
            renderPlaylist();
        }

        function getSearchHistory() {
            const h = getStoredData('search_history', []);
            return Array.isArray(h) ? h : [];
        }

        function pushSearchHistory(q) {
            const text = String(q || '').trim();
            if (!text) return;
            const h = getSearchHistory().filter(x => x !== text);
            h.unshift(text);
            setStoredData('search_history', h.slice(0, 8));
        }

        function renderSearchHistory() {
            const box = document.getElementById('searchHistoryBox');
            const input = document.getElementById('searchInput');
            if (!box || !input) return;
            const h = getSearchHistory();
            if (input.value.trim() !== '' || h.length === 0) { box.classList.add('hidden'); return; }
            box.innerHTML = '';
            h.forEach(q => {
                const row = document.createElement('div');
                row.className = 'flex items-center justify-between px-3 py-2.5 text-xs text-brandText hover:bg-brandBg cursor-pointer';
                const label = document.createElement('span');
                label.className = 'truncate flex-1';
                label.textContent = q;
                row.onpointerdown = (e) => {
                    e.preventDefault();
                    input.value = q;
                    handleSearch();
                    box.classList.add('hidden');
                };
                const del = document.createElement('button');
                del.className = 'p-1 text-brandMuted hover:text-red-500 flex-shrink-0';
                del.textContent = '×';
                del.onpointerdown = (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setStoredData('search_history', getSearchHistory().filter(x => x !== q));
                    renderSearchHistory();
                };
                row.appendChild(label);
                row.appendChild(del);
                box.appendChild(row);
            });
            const clear = document.createElement('div');
            clear.className = 'px-3 py-2 text-[10px] text-brandMuted text-center border-t border-brandBorder cursor-pointer hover:text-brandText';
            clear.textContent = '履歴をすべて消す';
            clear.onpointerdown = (e) => {
                e.preventDefault();
                setStoredData('search_history', []);
                box.classList.add('hidden');
            };
            box.appendChild(clear);
            box.classList.remove('hidden');
        }

        // ================= AirPlay・長押し倍速 =================
        function showAirPlayPicker() {
            try { player.webkitShowPlaybackTargetPicker(); } catch (e) {}
        }

        function setupLongPressSpeed() {
            const overlay = document.getElementById('touchGestureOverlay');
            const badge = document.getElementById('speedIndicator');
            const stage = document.getElementById('videoContainer');
            if (stage && player) {
                let two = null;
                const stop = (e) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); };
                stage.addEventListener('touchstart', (e) => {
                    if (e.touches.length !== 2 || (e.target.closest && e.target.closest('#imageViewer'))) return;
                    two = { at: Date.now(), x: e.touches[0].clientX, y: e.touches[0].clientY, moved: false };
                }, { capture: true, passive: true });
                stage.addEventListener('touchmove', (e) => {
                    if (two && Math.hypot(e.touches[0].clientX - two.x, e.touches[0].clientY - two.y) > 20) two.moved = true;
                }, { capture: true, passive: true });
                stage.addEventListener('touchend', (e) => {
                    if (!two) return;
                    stop(e);
                    if (e.touches.length) return;
                    if (!two.moved && Date.now() - two.at < 400) { if (player.paused) player.play().catch(() => {}); else player.pause(); }
                    two = null;
                }, { capture: true, passive: false });
                stage.addEventListener('touchcancel', () => { two = null; }, true);
            }
            if (!overlay || !player) return;
            let timer = null;
            let active = false;
            let sx = 0, sy = 0, endAt = 0, prevRate = 1;
            const end = () => {
                clearTimeout(timer);
                timer = null;
                if (active) {
                    active = false;
                    player.playbackRate = prevRate;
                    endAt = Date.now();
                    longPressEndAt = endAt;
                    if (badge) badge.classList.add('hidden');
                }
            };
            overlay.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1 || controlsLocked) return;
                sx = e.touches[0].clientX;
                sy = e.touches[0].clientY;
                clearTimeout(timer);
                timer = setTimeout(() => {
                    if (!featureOn('longPress') || player.paused || player.ended) return;
                    active = true;
                    prevRate = player.playbackRate;
                    player.playbackRate = 2;
                    if (badge) badge.classList.remove('hidden');
                    try { if (navigator.vibrate) navigator.vibrate(15); } catch (err) {}
                }, 450);
            }, { passive: true });
            overlay.addEventListener('touchmove', (e) => {
                const t = e.touches[0];
                if (!active && t && (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10)) clearTimeout(timer);
            }, { passive: true });
            overlay.addEventListener('touchend', end);
            overlay.addEventListener('touchcancel', end);
            // 長押しを離した直後のタップ(再生/停止の切り替え)を無効にする
            overlay.addEventListener('click', (e) => {
                if (Date.now() - endAt < 500) { e.stopPropagation(); e.preventDefault(); }
            }, true);
        }

        function setupExtraControls() {
            try {
                if (player) {
                    player.setAttribute('x-webkit-airplay', 'allow');
                    if (typeof player.webkitShowPlaybackTargetPicker === 'function') {
                        const b = document.getElementById('airplayBtn');
                        if (b) b.classList.remove('hidden');
                    }
                }
            } catch (e) {}
            setupLongPressSpeed();
            const si = document.getElementById('searchInput');
            const box = document.getElementById('searchHistoryBox');
            if (si && box) {
                si.addEventListener('focus', renderSearchHistory);
                si.addEventListener('input', renderSearchHistory);
                si.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' && !e.isComposing) { pushSearchHistory(si.value); box.classList.add('hidden'); }
                });
                si.addEventListener('blur', () => {
                    pushSearchHistory(si.value);
                    setTimeout(() => box.classList.add('hidden'), 200);
                });
            }
        }

        function playRandom() {
            if (!featureOn('random')) return;
            const pool = videos.filter(v => {
                if (v.id === activeId) return false;
                if (monthFilter && monthKeyOf(v) !== monthFilter) return false;
                if (tagFilter && !tagsOf(v).includes(tagFilter)) return false;
                if (!searchQuery) return true;
                return (v.title || '').toLowerCase().includes(searchQuery)
                    || (v.desc || '').toLowerCase().includes(searchQuery)
                    || (v.date || '').includes(searchQuery);
            });
            if (pool.length === 0) {
                showToast("ほかに再生できる動画がありません", "autoNext");
                return;
            }
            const pick = pool[Math.floor(Math.random() * pool.length)];
            showToast("ランダム再生", "autoNext");
            loadMedia(pick.id);
            const box = document.getElementById('videoContainer');
            if (box && box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        const PENDING_LINK_KEY = 'pending_link';
        let linkSeek = null;
        let rangeEnd = null;
        let rangeStart = null;
        let rangeStop = null;
        let linkSeekTimer = null;
        let linkSeekToasted = false;

        // 通知を押して開いたとき: 控えてある行き先(追加された作品)へ移動する
        async function openFromPush() {
            try {
                const box = await caches.open('push-open');
                const res = await box.match('/__push_open');
                if (!res) return;
                await box.delete('/__push_open');
                const { url, at } = await res.json();
                const to = new URL(url);
                const v = to.searchParams.get('v');
                if (Date.now() - at > 2 * 60000 || !v || to.origin !== location.origin) return;
                if (new URLSearchParams(location.search).get('v') !== v) location.replace(to.href);
            } catch (e) {}
        }
        if (window.caches) {
            openFromPush();
            document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(openFromPush, 300); });
            window.addEventListener('focus', () => setTimeout(openFromPush, 300));
            if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', openFromPush);
        }

        function capturePendingLink() {
            try {
                const params = new URLSearchParams(window.location.search);
                const v = parseInt(params.get('v'));
                if (!Number.isInteger(v) || v <= 0) return;
                const t = parseFloat(params.get('t'));
                const e = parseFloat(params.get('e'));
                setStoredData(PENDING_LINK_KEY, { v: v, t: (isFinite(t) && t > 0) ? Math.floor(t) : 0, e: (isFinite(e) && e > 0) ? Math.floor(e) : 0, ts: Date.now() });
            } catch (e) {}
        }

        function consumePendingLink() {
            const p = getStoredData(PENDING_LINK_KEY, null);
            try { localStorage.removeItem(STORAGE_PREFIX + PENDING_LINK_KEY); } catch (e) {}
            if (!p || !p.v || (Date.now() - p.ts) > 60 * 60 * 1000) return null;
            return p;
        }

        function linkifyTimestamps(line) {
            return line.replace(/(^|[\s(（\[【「>])(\d{1,2}:\d{2}(?::\d{2})?)(?![\d:])/g, (m, pre, ts) => {
                const parts = ts.split(':').map(Number);
                if (parts.slice(1).some(n => n >= 60)) return m;
                const sec = parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1];
                return `${pre}<span class="ts-link" data-t="${sec}">${ts}</span>`;
            });
        }

        const EXTRA_CSS = `
            .gauge { position: relative; width: min(130px, 40vw); height: 3px; border-radius: 999px; background: var(--border-color); overflow: hidden; }
            .gauge-bar { position: absolute; top: 0; left: 0; height: 100%; width: 30%; background: linear-gradient(90deg, rgba(234,88,12,0) 0%, #ea580c 35%, #ea580c 65%, rgba(234,88,12,0) 100%); animation: gauge-slide 1.4s ease-in-out infinite alternate; }
            @keyframes gauge-slide { from { transform: translateX(0); } to { transform: translateX(233.34%); } }
            .tool-chip { padding: 6px 10px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.25); font-size: 11px; font-weight: 700; color: #fff; background: transparent; }
            #videoContainer.pseudo-fs { position: fixed !important; top: 0; left: 0; right: 0; bottom: 0; width: auto !important; height: auto !important; max-width: none !important; aspect-ratio: auto !important; border-radius: 0 !important; border: 0 !important; z-index: 9999 !important; background: #000 !important; }
            #videoContainer.fs-active #playerControls #volumeBar { width: 128px !important; }
            body.fs-on { background: #000 !important; }
            #imageIndicators { left: 50%; right: auto; transform: translateX(-50%); padding: 7px 12px; border-radius: 99px; background: rgba(0,0,0,.7); }
            #imageIndicators:empty { display: none; }
            #imageSpinner { position: absolute; left: 50%; top: 50%; width: 46px; height: 46px; margin: -23px 0 0 -23px; border-radius: 50%; background: conic-gradient(transparent 0deg, var(--accent, #ea580c) 45deg, transparent 90deg, transparent 360deg), conic-gradient(rgba(255,255,255,.14) 0 100%); -webkit-mask: radial-gradient(closest-side, transparent 79%, #000 82%); mask: radial-gradient(closest-side, transparent 79%, #000 82%); animation: imgSpin .8s linear infinite; pointer-events: none; z-index: 20; }
            @keyframes imgSpin { to { transform: rotate(360deg); } }
            #prevImgBtn, #nextImgBtn { display: none !important; }
            #imageIndicators { transition: opacity .25s; min-height: 34px; min-width: 96px; align-items: center; touch-action: none; cursor: ew-resize; }
            #imageIndicators { bottom: 16px; }
            #videoContainer.fs-active #imageIndicators { bottom: calc(env(safe-area-inset-bottom, 0px) + 48px); }
            .img-top-btn { top: 12px; }
            #videoContainer.fs-active .img-top-btn { top: max(12px, env(safe-area-inset-top, 0px)); }
            html.standalone #videoContainer.fs-active #imageIndicators { bottom: calc(env(safe-area-inset-bottom, 0px) + 72px); }
            html.standalone #videoContainer.fs-active #playerControls { padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 36px) !important; }
            #imageIndicators > * { box-shadow: 0 0 0 1px rgba(0,0,0,.6); }
            #videoContainer.fs-active #imageViewer, #videoContainer.fs-active #imageViewer * { touch-action: none !important; overscroll-behavior: none; }
            body.fs-on header, body.fs-on footer, body.fs-on #mainLayoutGrid > :not(#playerColumn), body.fs-on #playerColumn > :not(#videoContainer) { display: none !important; }
            #pipBtn { display: none !important; }
            #videoContainer.fs-active #pipBtn[data-pip-ok="1"] { display: flex !important; }
            @media (min-width: 640px), (orientation: landscape) { #pipBtn[data-pip-ok="1"] { display: flex !important; } }
            @media (max-width: 639px) { #volumeBar { width: 44px !important; } }
            #playerControls button, #playerControls input, #toolsMenu button { touch-action: manipulation; }
            #videoContainer.fs-active #playerControls button { position: relative; }
            #videoContainer.fs-active #playerControls button::after { content: ''; position: absolute; left: -2px; right: -2px; top: 100%; height: 26px; }
            #videoContainer.fs-active #playerControls { padding-left: max(env(safe-area-inset-left, 0px), 14px) !important; padding-right: max(env(safe-area-inset-right, 0px), 14px) !important; padding-bottom: max(env(safe-area-inset-bottom, 0px) + 8px, 22px) !important; }
            @media (max-width: 600px) and (orientation: portrait) {
                #videoContainer.fs-active #playerControls { padding: 8px 6px max(env(safe-area-inset-bottom, 0px) + 6px, 14px) !important; }
                #videoContainer.fs-active #playerControls button { min-width: 30px !important; min-height: 36px !important; padding: 4px !important; }
                #videoContainer.fs-active #playerControls div { gap: 2px !important; }
                #videoContainer.fs-active #playerControls .ml-1 { margin-left: 0 !important; }
                #videoContainer.fs-active #playerControls #volumeBar { width: 72px !important; }
                #videoContainer.fs-active #playerControls #currentTime, #videoContainer.fs-active #playerControls #duration { width: 36px !important; font-size: 11px !important; }
                #videoContainer.fs-active #playerControls svg { width: 20px !important; height: 20px !important; }
            }
            html[data-theme="light"] .tool-chip { color: var(--text-main); border-color: rgba(0,0,0,0.28); }
            html[data-theme="light"] .tool-chip.active { color: #fff; border-color: var(--accent); }
            html[data-theme="light"] #toolsMenu .tool-chip { color: #fff; border-color: rgba(255,255,255,0.25); }
            html[data-theme="light"] #toolsMenu .tool-chip.active { border-color: var(--accent); }
            .tool-chip.active { background: var(--accent); border-color: var(--accent); }
            .ts-link { color: var(--accent); font-weight: 700; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }
            html[data-theme="light"] { --bg-main: #f4f4f5; --bg-surface: #ffffff; --text-main: #18181b; --text-muted: #71717a; --border-color: #d4d4d8; --header-bg: #ffffff; color-scheme: light; }
        `;

        function injectNewUi() {
            if (document.getElementById('extraUiStyle')) return;

            const style = document.createElement('style');
            style.id = 'extraUiStyle';
            style.textContent = EXTRA_CSS;
            document.head.appendChild(style);

            if (window.matchMedia) {
                const mq = window.matchMedia('(prefers-color-scheme: light)');
                const onChange = () => { if (appConfig.theme === 'auto') applyTheme('auto'); };
                if (mq.addEventListener) mq.addEventListener('change', onChange);
                else if (mq.addListener) mq.addListener(onChange);
            }

            document.addEventListener('click', (e) => {
                const el = e.target && e.target.closest ? e.target.closest('.ts-link') : null;
                if (!el) return;
                e.stopPropagation();
                const sec = parseInt(el.getAttribute('data-t'), 10);
                const cur = videos.find(x => x.id === activeId);
                if (!cur || cur.type === 'image' || cur.images || !player || !isFinite(sec)) return;
                const d = player.duration;
                player.currentTime = (isFinite(d) && sec > d) ? Math.max(0, d - 1) : sec;
                if (player.paused) player.play().catch(() => {});
                const box = document.getElementById('videoContainer');
                if (box && box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });

            document.addEventListener('click', (e) => {
                const menu = document.getElementById('toolsMenu');
                if (menu && !menu.classList.contains('hidden') && !menu.contains(e.target)) menu.classList.add('hidden');
            });
            const ci = document.getElementById('commentInput');
            if (ci) ci.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); postComment(); }
            });

            setupExtraControls();
            lucide.createIcons();
        }

        function showShortcutsModal() {
            document.getElementById('shortcutsModal').classList.remove('hidden');
            lockBodyScroll();
        }
        function closeShortcutsModal() {
            document.getElementById('shortcutsModal').classList.add('hidden');
            unlockBodyScroll();
        }

        function openSettings() {
            try { document.getElementById('config-imgAuto').value = localStorage.getItem('imgAuto') || '0'; } catch (e) {}
            updatePasskeyRow();
            const modal = document.getElementById('settingsModal');
            const wrapper = document.getElementById('settingsModalScaleWrapper');
            populateSettingsInputs();
            updateToolsUI();
            lockBodyScroll();
            modal.classList.remove('hidden');
            setTimeout(() => {
                modal.classList.remove('opacity-0');
                wrapper.classList.remove('scale-95'); wrapper.classList.add('scale-100');
            }, 10);
        }
        function closeSettings() {
            const modal = document.getElementById('settingsModal');
            const wrapper = document.getElementById('settingsModalScaleWrapper');
            modal.classList.add('opacity-0');
            wrapper.classList.remove('scale-100'); wrapper.classList.add('scale-95');
            setTimeout(() => modal.classList.add('hidden'), 300);
            unlockBodyScroll();
        }

        function renderExternalLinks() {
            const container = document.getElementById("linksList");
            container.innerHTML = "";
            const sortedLinks = [...externalLinks].sort((a, b) => a.no - b.no);

            sortedLinks.forEach((link) => {
                const linkEl = document.createElement("a");
                linkEl.href = link.url;
                linkEl.target = "_blank";
                linkEl.title = `${link.title}へ移動`;
                linkEl.className = "orbit-btn-wrapper flex-shrink-0 active:scale-95 transition-all cursor-pointer";

                if (link.borderColor) {
                    linkEl.style.setProperty('--btn-border-color', link.borderColor);
                }

                let textColorClass = "text-white"; 
                if (link.color) {
                    textColorClass = link.color.startsWith('text-') ? link.color : `text-${link.color}`;
                }

                let iconHtml = "";
                if (link.icon && link.icon.trim() !== "") {
                    iconHtml = `<i data-lucide="${link.icon}" class="w-3.5 h-3.5 ${textColorClass}"></i>`;
                }

                linkEl.innerHTML = `
                    <div class="orbit-btn-inner px-4 py-2 flex items-center gap-1.5">
                        ${iconHtml}
                        <span class="tracking-widest ${textColorClass} text-xs font-black select-none">${link.title}</span>
                    </div>
                `;
                container.appendChild(linkEl);
            });
            lucide.createIcons();
        }

        // Firestoreの本物のデータが届くまでは空のまま。
        // config.jsのvideosDataは、Firebaseが使えない時だけの最終フォールバックとして扱う。
        let videos = [];
        let rawVideos = [];

        // 動画ごとの「見られるロール」。空なら全員。Discordのロールを持つ人だけが見られる
        function canSeeVideo(v) {
            if (Number(v.publishAt) > Date.now()) return false;
            const need = Array.isArray(v.roles) ? v.roles.map(String).filter(Boolean) : [];
            if (!need.length) return true;
            const isDiscord = !!(currentUserDiscordId || getStoredData('session_discord_id', ''));
            // ユーザーネーム+パスワードでログインした人は、管理画面で「見せる」にした動画だけ見られる
            if (!isDiscord) return !!v.rolesAllowPw;
            const mine = getStoredData('session_discord_roles', []);
            return Array.isArray(mine) && mine.some(r => need.includes(String(r)));
        }
        function setVideos(list) { rawVideos = list; videos = list.filter(canSeeVideo); }
        function refilterVideos() {
            if (!rawVideos.length) return;
            videos = rawVideos.filter(canSeeVideo);
            renderPlaylist();
        }

        function getVideosCollectionRef() {
            if (!window.db || !window.firestoreFns) return null;
            return window.firestoreFns.collection(window.db, 'sites', window.APP_UNIQUE_ID, 'videos');
        }

        function showVideoLoadStatus(msg) {
            const pl = document.getElementById('playlist');
            if (!pl || videos.length > 0) return;
            pl.innerHTML = '<div class="p-4 text-center text-xs text-brandMuted leading-relaxed">' + msg +
                '<br><button onclick="retryLoadVideos()" class="mt-3 px-4 py-2 rounded-full border border-brandBorder text-brandAccent font-bold">再取得</button></div>';
        }

        // SDKが固まる環境(iPhone Safari等)向け: 公開読み取りのREST APIで直接取得する
        async function loadVideosViaRest() {
            const unwrap = (v) => {
                if (v == null) return null;
                if ('stringValue' in v) return v.stringValue;
                if ('integerValue' in v) return parseInt(v.integerValue, 10);
                if ('doubleValue' in v) return v.doubleValue;
                if ('booleanValue' in v) return v.booleanValue;
                if ('timestampValue' in v) return v.timestampValue;
                if ('mapValue' in v) { const o = {}; const f = (v.mapValue && v.mapValue.fields) || {}; for (const k in f) o[k] = unwrap(f[k]); return o; }
                if ('arrayValue' in v) return ((v.arrayValue && v.arrayValue.values) || []).map(unwrap);
                return null;
            };
            const base = 'https://firestore.googleapis.com/v1/projects/gvn-org-cloud/databases/(default)/documents/sites/' +
                encodeURIComponent(window.APP_UNIQUE_ID) + '/videos';
            const out = [];
            let pageToken = '';
            do {
                const ctrl = new AbortController();
                const t = setTimeout(() => ctrl.abort(), 15000);
                const res = await fetch(base + '?pageSize=300' + (pageToken ? '&pageToken=' + encodeURIComponent(pageToken) : ''), { signal: ctrl.signal });
                clearTimeout(t);
                if (!res.ok) throw new Error('HTTP ' + res.status);
                const json = await res.json();
                (json.documents || []).forEach(d => {
                    const o = {}; const f = d.fields || {};
                    for (const k in f) o[k] = unwrap(f[k]);
                    o._docId = d.name.split('/').pop();
                    out.push(o);
                });
                pageToken = json.nextPageToken || '';
            } while (pageToken);
            out.sort((a, b) => (a.id || 0) - (b.id || 0));
            return out;
        }

        let videoRestRunning = false;
        async function fallbackLoadVideos() {
            if (videos.length > 0 || videoRestRunning) return;
            videoRestRunning = true;
            try {
                const docs = await loadVideosViaRest();
                if (docs.length > 0 && videos.length === 0) {
                    setVideos(docs);
                    renderPlaylist();
                } else if (docs.length === 0 && videos.length === 0) {
                    showVideoLoadStatus('動画が見つかりませんでした(このサイトIDの動画が未登録の可能性があります)');
                }
            } catch (err) {
                showVideoLoadStatus('動画を取得できませんでした(' + (err && err.message ? err.message : '通信エラー') + ')');
            }
            videoRestRunning = false;
        }

        function retryLoadVideos() {
            videoRestRunning = false;
            fallbackLoadVideos();
            initVideosFromFirestore();
        }

        let videosSubscribed = false;
        async function initVideosFromFirestore() {
            // 5秒たっても動画が届かなければRESTで取得する(SDKの待ちとは並行して動く)
            setTimeout(() => { if (videos.length === 0) fallbackLoadVideos(); }, 5000);

            const readyOrTimeout = await Promise.race([
                window.firestoreReady.then(() => true),
                new Promise(r => setTimeout(() => r(false), 8000))
            ]);
            if (!readyOrTimeout || !window.db || !window.firestoreFns) {
                if (typeof videosData !== 'undefined' && Array.isArray(videosData) && videosData.length > 0 && videos.length === 0) {
                    setVideos(videosData.slice());
                    renderPlaylist();
                }
                fallbackLoadVideos();
                return;
            }
            if (videosSubscribed) return;
            videosSubscribed = true;

            const { query, orderBy, onSnapshot, getDocs } = window.firestoreFns;
            const videosRef = getVideosCollectionRef();
            const q = query(videosRef, orderBy('id', 'asc'));

            try {
                await Promise.race([
                    getDocs(q),
                    new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 8000))
                ]);
            } catch (err) {
                console.error('Firestore初期取得エラー:', err);
                fallbackLoadVideos();
            }

            onSnapshot(q, (snap) => {
                const docs = [];
                snap.forEach(d => docs.push({ ...d.data(), _docId: d.id }));
                if (docs.length > 0) {
                    setVideos(docs);
                    renderPlaylist();
                }
            }, (err) => {
                console.error('Firestore購読エラー:', err);
                videosSubscribed = false;
                fallbackLoadVideos();
            });
        }

        const ADMIN_URL_HASH = '#qz8f2mx91kd';

        let activeId = 1;
        let hasLoadedInitialMedia = false;
        try { performance.setResourceTimingBufferSize(0); } catch (e) {}
        // 動画要素はページの外から見つけられないよう、閉じたShadow DOMの中に置き、<source>も使わない
        const playerHost = document.getElementById("playerHost");
        const playerRoot = playerHost.attachShadow({ mode: 'closed' });
        const player = document.createElement('video');
        player.setAttribute('playsinline', '');
        player.setAttribute('webkit-playsinline', '');
        const playerStyle = document.createElement('style');
        playerStyle.textContent = ':host{display:block;width:100%;height:100%;}video{display:block;width:100%;height:100%;object-fit:contain;background:#000;}';
        playerRoot.appendChild(playerStyle);
        playerRoot.appendChild(player);
        const playerSrc = {
            get src() { return player.getAttribute('src') || ''; },
            set src(v) { player.src = v; },
            removeAttribute(n) { if (n === 'src') player.removeAttribute('src'); }
        };
        const vTitle = document.getElementById("videoTitle");
        const vDate = document.getElementById("videoDate");
        const vDesc = document.getElementById("videoDesc");
        const playBtn = document.getElementById("playBtn");
        const muteBtn = document.getElementById("muteBtn");
        const seekBar = document.getElementById("seekBar");
        const volumeBar = document.getElementById("volumeBar");
        const volumeLevelText = document.getElementById("volumeLevel");
        const durationText = document.getElementById("duration");
        const currentTimeText = document.getElementById("currentTime");
        const fullscreenBtn = document.getElementById("fullscreenBtn");
        const playlistContainer = document.getElementById("playlist");
        const videoSpinner = document.getElementById("videoSpinner");

        function forceLoadIdOneUntilReady() {
            const intervalMs = 500;
            const burstIntervalMs = 10;
            const burstDurationMs = 100;

            const attemptLoad = () => {
                const originalAutoPlay = appConfig.autoPlay;
                appConfig.autoPlay = false;
                loadMedia(activeId);
                appConfig.autoPlay = originalAutoPlay;
            };


            // 届くまでは無期限に試行し続ける
            let missTicks = 0;
            const timer = setInterval(() => {
                const found = videos.some(v => v.id === activeId);
                if (!found) {
                    missTicks = videos.length > 0 ? missTicks + 1 : 0;
                    if (missTicks >= 4) { activeId = videos[0].id; linkSeek = null; missTicks = 0; }
                    return;
                }

                attemptLoad();
                hasLoadedInitialMedia = true;
                clearInterval(timer);

                // 届いた直後の0.1秒だけ、0.01秒間隔で念押しに再読み込みする
                let burstElapsed = 0;
                const burstTimer = setInterval(() => {
                    attemptLoad();
                    burstElapsed += burstIntervalMs;
                    if (burstElapsed >= burstDurationMs) clearInterval(burstTimer);
                }, burstIntervalMs);
            }, intervalMs);
        }

        function initPlayer() {
            const params = new URLSearchParams(window.location.search);
            const vParam = parseInt(params.get('v'));
            // この時点ではvideosがまだ空(Firestore読み込み前)のことがあるので、
            // 存在チェックはせず数値として有効なら採用する。実際に存在するかはforceLoadIdOneUntilReady側で判定される。
            activeId = (Number.isInteger(vParam) && vParam > 0) ? vParam : 1;
            const pending = consumePendingLink();
            if (pending) {
                activeId = pending.v;
                if (pending.t > 0) linkSeek = { id: pending.v, t: pending.t };
                if (pending.e > 0 && pending.e > (pending.t || 0)) rangeEnd = { id: pending.v, e: pending.e };
                try {
                    const u = new URL(window.location.href);
                    u.searchParams.set('v', pending.v);
                    u.searchParams.delete('t');
                    u.searchParams.delete('e');
                    history.replaceState(null, '', u.toString());
                } catch (e) {}
            }

            forceLoadIdOneUntilReady();

            renderPlaylist();
            renderExternalLinks(); 
            lucide.createIcons();
            setupPlayerEventListeners();
            updateVolumeBarUI(100);
            
            player.playbackRate = appConfig.playbackRate;
        }

        function formatHashtags(text) {
            if (!text) return "";
            let escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
            return escaped.split('\n').map(line => linkifyTimestamps(line).replace(/<[^>]*>|&#\d+;|[#＃]([^\s#＃&<]+)/g, (m, tag) =>
                tag ? `<span class="hashtag-container-gradient cursor-pointer" data-tag="${tag}" onclick="filterByTagText(this.dataset.tag)">${m}</span>` : m
            )).join('<br>');
        }

        function filterByTagText(tagText) {
            const input = document.getElementById("searchInput");
            input.value = tagText;
            handleSearch();
        }

        const ROLE_CHECK_CACHE_MS = 5 * 60 * 1000; // 5分間は再チェックをスキップ

        let roleCheckBusy = false;
        let roleCheckLastAt = 0;

        // force=true のときは、5分のキャッシュを使わずに今すぐ確認する(使用中の定期確認・復帰時)
        async function verifyDiscordRoleOrKick(force) {
            const token = getStoredData('session_token', null);
            if (!token) return true; // ID/PWログインなどDiscordセッションがない場合はチェック対象外
            if (roleCheckBusy) return true;

            if (force) {
                if (Date.now() - roleCheckLastAt < 15000) return true; // 連続呼び出しでDiscordを叩きすぎない
            } else {
                const lastChecked = getStoredData('session_token_checked_at', 0);
                if (Date.now() - lastChecked < ROLE_CHECK_CACHE_MS) return true; // 直近確認済みならAPIを叩かない
            }
            roleCheckBusy = true;
            roleCheckLastAt = Date.now();

            try {
                const guildMemberRes = await fetchGuildMember(token);

                if (guildMemberRes.status === 401) {
                    logout(true);
                    displayLoginError('ログインの有効期限が切れました。もう一度ログインしてください');
                    return false;
                }
                if (!guildMemberRes.ok && guildMemberRes.status !== 404 && guildMemberRes.status !== 403) {
                    return true; // 混雑・Discord側の不調では、権限なしにしない(次回また確認する)
                }
                if (!guildMemberRes.ok) {
                    showRoleLostOverlay();
                    return false;
                }

                const memberData = await guildMemberRes.json();
                const hasRole = memberData.roles && memberData.roles.some(role => String(role) === String(DISCORD_CONFIG["role-id"]));
                        try { setStoredData('session_discord_roles', (memberData.roles || []).map(String)); refilterVideos(); } catch (e) {}

                if (!hasRole) {
                    showRoleLostOverlay();
                    return false;
                }
                setStoredData('session_token_checked_at', Date.now());
                return true;
            } catch (err) {
                console.error('ロール確認エラー:', err);
                return true; // ネットワークエラー時は誤ログアウトを避けるため通す
            } finally {
                roleCheckBusy = false;
            }
        }

        // 使用中も、ロールが外れていないか見張る(見えている間30秒ごと+アプリに戻ったとき)
        function startRoleWatcher() {
            if (window._roleWatcherStarted) return;
            window._roleWatcherStarted = true;
            setInterval(() => {
                if (document.visibilityState === 'hidden') return;
                if (!getStoredData('session_token', null)) return;
                verifyDiscordRoleOrKick(true);
            }, 30000);
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible' && getStoredData('session_token', null)) verifyDiscordRoleOrKick(true);
            });
            window.addEventListener('pageshow', () => {
                if (getStoredData('session_token', null)) verifyDiscordRoleOrKick(true);
            });
        }

        function showRoleLostOverlay() {
            if (window._roleLostHandled) return;
            window._roleLostHandled = true;
            try { if (player) player.pause(); } catch (e) {}
            logout(true);          // すぐログアウト(画面を切り替えて、保存したログイン情報も消す)
            showRoleLostNotice();
            setTimeout(() => { window._roleLostHandled = false; }, 4000);
        }

        function showRoleLostNotice() {
            const wrap = document.createElement('div');
            wrap.id = 'roleLostNoticeWrap';
            wrap.className = 'fixed inset-0 z-[1000] flex items-center justify-center pointer-events-none px-6';
            wrap.innerHTML = `
                <div id="roleLostNotice" class="border-2 border-red-500 rounded-xl px-6 py-4 bg-black/80 text-center">
                    <p class="text-red-400 font-bold text-base">ロールを持っていません</p>
                    <p class="text-white/70 text-xs mt-2 leading-relaxed">ログアウトしました。<br>ロールを取得してから、もう一度ログインしてください。</p>
                </div>
            `;
            document.body.appendChild(wrap);
            setTimeout(() => wrap.remove(), 4500);
        }

        // サムネがあるときは、そのまま出し続ける(#t を付けると、サムネが最初の1コマに置き換わる)
        function startFrame(url) {
            return player.getAttribute('poster') ? url : url + '#t=0.001';
        }

        // 非公開のバケットのサムネは、期限付きURLをもらってから出し直す
        async function showPoster(v) {
            if (!v.thumbnail) return;
            try {
                if (!downloadCfg && !downloadCfgSettled) await (downloadCfgReady || (downloadCfgReady = refreshDownloadCfg(false)));
                if (!gateOn()) return;
                await ensureSigned([v.thumbnail]);
                if (activeId === v.id) player.poster = mediaUrl(v.thumbnail);
            } catch (e) { console.warn(e); }
        }

        // 読み込みが終わるまで、動画の上に画像(指定がなければサムネ)を重ねる
        let loadingCover = null;
        async function showLoadingCover(v) {
            if (loadingCover) loadingCover.remove();
            loadingCover = null;
            const src = v.loadingImage || v.thumbnail;
            if (!src || !player.parentElement) return;
            const img = document.createElement('img');
            img.alt = '';
            img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000;pointer-events:none;';
            loadingCover = img;
            if (getComputedStyle(player.parentElement).position === 'static') player.parentElement.style.position = 'relative';
            player.after(img);
            // 画像が出てから最低1.5秒は見せて、動画の準備ができたら消す
            let ready = false;
            let shownAt = 0;
            const done = () => {
                ready = true;
                if (shownAt) setTimeout(() => img.remove(), Math.max(0, 1500 - (Date.now() - shownAt)));
            };
            img.onload = () => { shownAt = Date.now(); if (ready) done(); };
            img.onerror = () => img.remove();
            ['loadedmetadata', 'playing', 'error'].forEach((n) => player.addEventListener(n, done, { once: true }));
            setTimeout(() => img.remove(), 30000);
            try {
                if (gateOn()) await ensureSigned([src]);
            } catch (e) { console.warn(e); }
            img.src = mediaUrl(src);
        }

        function loadMedia(id) {
            const v = videos.find(item => item.id === id);
            if (!v) {
                return;
            }
            activeId = id;
            
            vTitle.textContent = v.title;
            vDate.textContent = `公開日: ${v.date}`;
            vDesc.innerHTML = formatHashtags(v.desc);
            renderPlaylist();
            updateFavoriteBtnUI();
            updateSaveBtnUI();
            updateMediaSession();
            resetPlayerTools();
            renderRelated();
            loadSocial(v.id);
            verifyBoostCompat(v);
            if (appConfig.recordHistory) recordHistory(v.id);

            const imageViewer = document.getElementById('imageViewer');
            const controls = document.getElementById('playerControls');
            const touchOverlay = document.getElementById('touchGestureOverlay');

            if (v.type === 'image' || v.images) {
                if (player) player.pause();
                player.classList.add('hidden');
                controls.classList.add('hidden');
                touchOverlay.classList.add('hidden');
                
                imageViewer.classList.remove('hidden');
                imageViewer.classList.add('flex');
                
                loadGatedImages(v);
            } else {
                imageViewer.classList.add('hidden');
                imageViewer.classList.remove('flex');
                
                player.classList.remove('hidden');
                controls.classList.remove('hidden');
                touchOverlay.classList.remove('hidden');

                currentPlayUrl = v.url;
                player.poster = mediaUrl(v.thumbnail);
                showPoster(v);
                showLoadingCover(v);
                attachVideoSource(v, appConfig.autoPlay);
                
                player.playbackRate = appConfig.playbackRate;
                player.loop = appConfig.loop;
                player.volume = appConfig.defaultVolume / 100;
                if (appConfig.rememberMute) {
                    player.muted = getStoredData('muted_state', false);
                }
                videoSpinner.classList.remove("hidden");
                updateSeekBarUI(0);

                const savedTime = userResumeTimes[v.id] || 0;
                if (linkSeek && linkSeek.id === v.id && linkSeek.t > 0) {
                    const target = linkSeek.t;
                    const applySeek = () => {
                        if (!linkSeek || linkSeek.id !== v.id) return;
                        const d = player.duration;
                        player.currentTime = (isFinite(d) && target > d) ? Math.max(0, d - 1) : target;
                        if (!linkSeekToasted) {
                            linkSeekToasted = true;
                            showToast(`共有された位置 (${formatTime(target)}) から`, 'resume');
                        }
                        if (!linkSeekTimer) {
                            linkSeekTimer = setTimeout(() => { linkSeek = null; linkSeekTimer = null; linkSeekToasted = false; }, 1500);
                        }
                    };
                    if (player.readyState >= 1) applySeek();
                    else player.addEventListener('loadedmetadata', applySeek, { once: true });
                    startVideoPlayback();
                } else if (savedTime > 5) {
                    pendingResumeTime = savedTime;
                    document.getElementById('resumeTimeText').textContent = `再生位置: ${formatTime(savedTime)}`;
                    document.getElementById('resumeModal').classList.remove('hidden');
                    lockBodyScroll();
                } else {
                    startVideoPlayback();
                }
            }
        }

        let currentImageIndex = 0;
        let currentImages = [];

        function setupImageViewer(images) {
            currentImages = images;
            currentImageIndex = 0;
            
            const track = document.getElementById('imageTrack');
            const indicators = document.getElementById('imageIndicators');
            document.getElementById('totalImgNum').textContent = images.length;
            
            track.querySelectorAll('img').forEach((i) => { if (i.src.startsWith('blob:')) URL.revokeObjectURL(i.src); });
            track.innerHTML = '';
            indicators.innerHTML = '';
            
            images.forEach((src, idx) => {
                const img = document.createElement('img');
                img.dataset.src = mediaUrl(src);
                img.dataset.key = src;
                img.className = 'w-full h-full object-contain flex-shrink-0 select-none';
                img.ondragstart = () => false;
                track.appendChild(img);
                
                const dot = document.createElement('div');
                dot.className = `h-2 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-brandAccent w-4' : 'bg-white/50 w-2'}`;
                indicators.appendChild(dot);
            });
            
            updateImageViewer();
            updateImageSpinner();
            loadImagesInOrder(track);
        }

        function startImage(img, priority) {
            if (!img || !img.dataset.src) return Promise.resolve();
            const url = img.dataset.src;
            delete img.dataset.src;
            img.dataset.loading = '1';
            return new Promise((resolve) => {
                img.onload = img.onerror = () => { delete img.dataset.loading; updateImageSpinner(); resolve(); };
                cachedImage(img.dataset.key, url, priority).then((src) => { img.src = src; });
            });
        }

        // 期限付きURLの画像は、元のURLを目印に端末へ保存する(URLが変わっても、2回目からは通信なしで出る)
        const MEDIA_CACHE = 'media-cache-v1';
        async function cachedImage(key, url, priority) {
            if (!window.caches || url === key) return url; // 公開の画像は、ブラウザのキャッシュに任せる
            try {
                const cache = await caches.open(MEDIA_CACHE);
                let res = await cache.match(key);
                if (!res) {
                    res = await fetch(url, { mode: 'cors', priority });
                    if (!res.ok) return url;
                    cache.put(key, res.clone())
                        .then(() => cache.keys())
                        .then((all) => Promise.all(all.slice(0, Math.max(0, all.length - 300)).map((k) => cache.delete(k))))
                        .catch(() => {});
                }
                return URL.createObjectURL(await res.blob());
            } catch (e) { return url; }
        }

        // 今のページと次の2枚を先に読み、残りは3枚ずつ順番に裏で全部読む
        async function loadImagesInOrder(track) {
            const imgs = Array.from(track.children);
            await Promise.all(imgs.slice(0, 3).map((img) => startImage(img, 'high')));
            let next = 3;
            const worker = async () => {
                while (next < imgs.length && imgs[next].parentNode === track) await startImage(imgs[next++], 'low');
            };
            await Promise.all([worker(), worker(), worker()]);
        }

        function updateImageSpinner() {
            const viewer = document.getElementById('imageViewer');
            const img = document.getElementById('imageTrack').children[currentImageIndex];
            let spin = document.getElementById('imageSpinner');
            if (!spin) {
                spin = document.createElement('div');
                spin.id = 'imageSpinner';
                spin.setAttribute('aria-label', '読み込み中');
                viewer.appendChild(spin);
            }
            spin.style.display = img && (img.dataset.src || img.dataset.loading || !img.complete) ? 'block' : 'none';
        }

        function updateImageViewer() {
            // 飛んだ先のページは、順番を待たずにすぐ読む
            const pages = document.getElementById('imageTrack').children;
            [0, 1, -1].forEach((k) => startImage(pages[currentImageIndex + k], 'high'));
            updateImageSpinner();
            resetImgZoom();
            const track = document.getElementById('imageTrack');
            track.style.transform = `translateX(-${currentImageIndex * 100}%)`;
            
            document.getElementById('currentImgNum').textContent = currentImageIndex + 1;
            
            const dots = document.getElementById('imageIndicators').children;
            const n = dots.length;
            const from = Math.max(0, Math.min(currentImageIndex - 2, n - 5));
            for (let i = 0; i < n; i++) {
                const k = i - from;
                let size = 8;
                if (from > 0 && k < 2) size = k === 0 ? 4 : 6;
                if (from + 5 < n && k > 2) size = k === 4 ? 4 : 6;
                dots[i].className = 'rounded-full transition-all duration-300 flex-shrink-0 ' + (i === currentImageIndex ? 'bg-brandAccent' : 'bg-white');
                dots[i].style.cssText = k < 0 || k > 4 ? 'display:none' : 'width:' + size + 'px;height:' + size + 'px;align-self:center';
            }

            document.getElementById('prevImgBtn').disabled = currentImageIndex === 0;
            document.getElementById('nextImgBtn').disabled = currentImageIndex === currentImages.length - 1;
        }

        function prevImage(e) {
            if(e) e.stopPropagation();
            if (currentImageIndex > 0) {
                currentImageIndex--;
                updateImageViewer();
            }
        }
        
        function nextImage(e) {
            if(e) e.stopPropagation();
            if (currentImageIndex < currentImages.length - 1) {
                currentImageIndex++;
                updateImageViewer();
            }
        }

        // 引数なし: メニューの開閉 / 秒数あり: 保存して閉じる
        function setImgAuto(sec) {
            const menu = document.getElementById('imgAutoMenu');
            let cur = '0';
            try {
                if (sec !== undefined) localStorage.setItem('imgAuto', sec);
                cur = localStorage.getItem('imgAuto') || '0';
            } catch (e) {}
            menu.classList.toggle('hidden', sec !== undefined || !menu.classList.contains('hidden'));
            menu.querySelectorAll('[data-sec]').forEach((b) => { b.style.background = b.dataset.sec === cur ? 'var(--grad-start)' : 'transparent'; });
        }
        window.setImgAuto = setImgAuto;

        // 下の点: 操作をやめて設定した秒数がたったら消す(画面を触るとまた出る)
        let dotTimer = 0, dotBusy = false, dotSet = '';
        function showDots() {
            const d = document.getElementById('imageIndicators');
            if (!d) return;
            clearTimeout(dotTimer);
            d.style.opacity = '1';
            let n = 0;
            try { n = Number(localStorage.getItem('dotHide')) || 0; } catch (e) {}
            if (n && !dotBusy) dotTimer = setTimeout(() => { d.style.opacity = '0'; }, n * 1000);
            document.querySelectorAll('#imgAutoMenu [data-hide]').forEach((b) => { b.style.background = b.dataset.hide === String(n) ? 'var(--grad-start)' : 'transparent'; });
        }
        function setDotHide(sec) {
            try { localStorage.setItem('dotHide', sec); } catch (e) {}
            showDots();
        }
        window.setDotHide = setDotHide;

        // 点を左右になぞると、ページを一気に進める・戻す
        function setupDotScrub() {
            const d = document.getElementById('imageIndicators');
            const v = document.getElementById('imageViewer');
            if (!d || !v) return;
            ['touchstart', 'touchend', 'pointerup'].forEach((t) => v.addEventListener(t, showDots, { passive: true, capture: true }));
            v.addEventListener('click', showDots, true);
            let x = 0, from = 0;
            const start = (cx) => { dotBusy = true; x = cx; from = currentImageIndex; showDots(); };
            const move = (cx) => {
                if (!dotBusy) return;
                const step = Math.max(8, Math.min(28, 240 / currentImages.length));
                const next = Math.max(0, Math.min(currentImages.length - 1, from + Math.round((cx - x) / step)));
                if (next !== currentImageIndex) { currentImageIndex = next; updateImageViewer(); }
            };
            const end = () => { dotBusy = false; showDots(); };
            const stop = (e) => { e.stopPropagation(); if (e.cancelable) e.preventDefault(); };
            // 二本指(拡大)のときはページを動かさず、なぞり始めたページに戻す
            const cancelScrub = () => {
                if (!dotBusy) return;
                if (currentImageIndex !== from) { currentImageIndex = from; updateImageViewer(); }
                end();
            };
            v.addEventListener('touchstart', (e) => { if (e.touches.length > 1) cancelScrub(); }, { passive: true, capture: true });
            d.addEventListener('touchstart', (e) => {
                if (e.touches.length > 1) return; // 拡大の操作は画像側に任せる
                stop(e); start(e.touches[0].clientX);
            }, { passive: false });
            d.addEventListener('touchmove', (e) => {
                if (e.touches.length > 1) { cancelScrub(); return; }
                if (!dotBusy) return;
                stop(e); move(e.touches[0].clientX);
            }, { passive: false });
            d.addEventListener('touchend', (e) => { if (dotBusy) { stop(e); end(); } }, { passive: false });
            d.addEventListener('touchcancel', end);
            d.addEventListener('mousedown', (e) => {
                stop(e); start(e.clientX);
                const mm = (ev) => move(ev.clientX);
                window.addEventListener('mousemove', mm);
                window.addEventListener('mouseup', () => { window.removeEventListener('mousemove', mm); end(); }, { once: true });
            });
            d.addEventListener('click', (e) => e.stopPropagation());
        }
        // ホーム画面から開いたかどうか
        if (navigator.standalone || window.matchMedia('(display-mode: standalone)').matches) document.documentElement.classList.add('standalone');

        // 画像の自動送り(手で切り替えたら数え直し。拡大中・設定中・裏画面では止める)
        let autoSec = 0, autoKey = '';
        let imgDragging = false;
        setInterval(() => {
            let n = 0;
            try { n = Number(localStorage.getItem('imgAuto')) || 0; } catch (e) {}
            const v = document.getElementById('imageViewer');
            const modal = document.getElementById('settingsModal');
            const key = currentImageIndex + '|' + currentImages[0];
            if (currentImages[0] !== dotSet) { dotSet = currentImages[0]; showDots(); }
            if (!n || imgDragging || !v || v.classList.contains('hidden') || imgZoom.scale > 1 || document.hidden || currentImages.length < 2 || (modal && !modal.classList.contains('hidden')) || key !== autoKey) {
                autoSec = 0; autoKey = key; return;
            }
            if (++autoSec >= n) {
                currentImageIndex = (currentImageIndex + 1) % currentImages.length;
                updateImageViewer();
            }
        }, 1000);

        let touchStartX = 0;
        let touchEndX = 0;
        
        let imgZoom = { scale: 1, x: 0, y: 0 };

        function currentZoomImg() {
            const track = document.getElementById('imageTrack');
            return track ? track.children[currentImageIndex] : null;
        }

        function applyImgZoom() {
            const img = currentZoomImg();
            if (!img) return;
            img.style.transformOrigin = 'center center';
            img.style.transform = imgZoom.scale === 1 ? '' : `translate(${imgZoom.x}px, ${imgZoom.y}px) scale(${imgZoom.scale})`;
        }

        function resetImgZoom() {
            const track = document.getElementById('imageTrack');
            if (track) Array.from(track.children).forEach(img => { img.style.transform = ''; });
            imgZoom = { scale: 1, x: 0, y: 0 };
        }

        function clampImgPan() {
            const viewer = document.getElementById('imageViewer');
            const mx = viewer.clientWidth * (imgZoom.scale - 1) / 2;
            const my = viewer.clientHeight * (imgZoom.scale - 1) / 2;
            imgZoom.x = Math.max(-mx, Math.min(mx, imgZoom.x));
            imgZoom.y = Math.max(-my, Math.min(my, imgZoom.y));
        }

        function toggleImgZoomAt(clientX, clientY) {
            if (imgZoom.scale > 1) {
                resetImgZoom();
                return;
            }
            const viewer = document.getElementById('imageViewer');
            const rect = viewer.getBoundingClientRect();
            const target = 2.5;
            imgZoom.scale = target;
            imgZoom.x = (clientX - (rect.left + rect.width / 2)) * (1 - target);
            imgZoom.y = (clientY - (rect.top + rect.height / 2)) * (1 - target);
            clampImgPan();
            applyImgZoom();
        }

        function setupImageSwipeEvents() {
            const viewer = document.getElementById('imageViewer');
            let mode = null;
            let startDist = 0, startScale = 1;
            let lastX = 0, lastY = 0, moved = false;
            let tapTimer = 0;
            const tapPage = (x) => {
                if (imgZoom.scale > 1) return;
                const r = viewer.getBoundingClientRect();
                if (x > r.left + r.width / 2) nextImage(); else prevImage();
            };
            let lastTap = 0, lastTapX = 0, lastTapY = 0, lastTouchAt = 0;
            const dist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

            viewer.addEventListener('touchstart', (e) => {
                lastTouchAt = Date.now();
                if (e.target.closest && e.target.closest('button')) { mode = null; return; }
                if (e.touches.length === 2) {
                    mode = 'pinch';
                    startDist = dist(e.touches);
                    startScale = imgZoom.scale;
                    return;
                }
                if (e.touches.length === 1) {
                    const t = e.touches[0];
                    touchStartX = t.clientX;
                    touchEndX = touchStartX;
                    lastX = t.clientX; lastY = t.clientY;
                    moved = false;
                    mode = imgZoom.scale > 1 ? 'pan' : 'swipe';
                }
            }, { passive: true });

            viewer.addEventListener('touchmove', (e) => {
                if (mode === 'pinch' && e.touches.length === 2) {
                    e.preventDefault();
                    imgZoom.scale = Math.max(1, Math.min(5, startScale * dist(e.touches) / startDist));
                    if (imgZoom.scale === 1) { imgZoom.x = 0; imgZoom.y = 0; }
                    clampImgPan();
                    applyImgZoom();
                    return;
                }
                if (mode === 'pan' && e.touches.length === 1) {
                    e.preventDefault();
                    const t = e.touches[0];
                    imgZoom.x += t.clientX - lastX;
                    imgZoom.y += t.clientY - lastY;
                    lastX = t.clientX; lastY = t.clientY;
                    moved = true;
                    clampImgPan();
                    applyImgZoom();
                    return;
                }
                if (mode === 'swipe' && e.touches.length === 1) {
                    // 全画面では、指の動きでページ(画面)が上下に動かないように止める
                    if ((isPseudoFullscreen() || document.fullscreenElement || document.webkitFullscreenElement) && e.cancelable) e.preventDefault();
                    touchEndX = e.touches[0].clientX;
                    if (Math.abs(e.touches[0].clientX - lastX) > 8 || Math.abs(e.touches[0].clientY - lastY) > 8) moved = true;
                }
            }, { passive: false });

            // 指で引いている間も、隣のページを一緒に動かして見せる
            const track = document.getElementById('imageTrack');
            let axis = null;
            // ページを引いた分だけ、オレンジの点を隣の点へ動かす
            let slider = null, fromDot = null;
            const hideSlider = () => {
                if (slider) slider.remove();
                if (fromDot) fromDot.style.background = '';
                slider = fromDot = null;
            };
            const moveSlider = (dx) => {
                const dots = document.getElementById('imageIndicators').children;
                const cur = dots[currentImageIndex], next = dots[currentImageIndex + (dx < 0 ? 1 : -1)];
                if (!cur || !next || next.style.display === 'none') { hideSlider(); return; }
                const base = viewer.getBoundingClientRect(), a = cur.getBoundingClientRect(), b = next.getBoundingClientRect();
                const k = Math.min(1, Math.abs(dx) / base.width);
                if (!slider) {
                    fromDot = cur;
                    slider = document.createElement('div');
                    slider.style.cssText = 'position:absolute;border-radius:99px;pointer-events:none;z-index:40;';
                    slider.style.background = getComputedStyle(cur).backgroundColor;
                    cur.style.background = '#fff';
                    viewer.appendChild(slider);
                }
                const mid = (r) => r.left + r.width / 2;
                const size = a.width + (b.width - a.width) * k;
                slider.style.width = slider.style.height = size + 'px';
                slider.style.left = (mid(a) + (mid(b) - mid(a)) * k - base.left - size / 2) + 'px';
                slider.style.top = (a.top + a.height / 2 - base.top - size / 2) + 'px';
            };
            const snapBack = () => {
                hideSlider();
                if (axis !== 'x') { axis = null; return; }
                axis = null; imgDragging = false;
                track.style.transition = '';
                track.style.transform = `translateX(-${currentImageIndex * 100}%)`;
            };
            viewer.addEventListener('touchstart', snapBack, { passive: true });
            viewer.addEventListener('touchmove', (e) => {
                if (mode !== 'swipe' || e.touches.length !== 1 || imgZoom.scale > 1) return;
                const dx = e.touches[0].clientX - lastX, dy = e.touches[0].clientY - lastY;
                if (!axis && Math.max(Math.abs(dx), Math.abs(dy)) > 8) axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
                if (axis !== 'x') return;
                if (e.cancelable) e.preventDefault();
                imgDragging = true;
                const edge = (dx > 0 && currentImageIndex === 0) || (dx < 0 && currentImageIndex === currentImages.length - 1);
                track.style.transition = 'none';
                track.style.transform = `translateX(calc(-${currentImageIndex * 100}% + ${edge ? dx / 3 : dx}px))`;
                moveSlider(dx);
            }, { passive: false });
            viewer.addEventListener('touchcancel', snapBack);
            viewer.addEventListener('touchend', snapBack); // 下のページ送りより先に実行する

            viewer.addEventListener('touchend', (e) => {
                if (mode === 'pinch') {
                    if (e.touches.length === 0) mode = null;
                    else if (e.touches.length === 1) {
                        mode = imgZoom.scale > 1 ? 'pan' : null;
                        lastX = e.touches[0].clientX; lastY = e.touches[0].clientY;
                    }
                    return;
                }
                if (e.touches.length > 0 || !mode) return;
                const t = e.changedTouches[0];
                if (mode === 'swipe') {
                    touchEndX = t.clientX;
                    // 全画面の下スワイプは、setupSwipeDownExit が処理する(ここではタップやページ送りをしない)
                    const dy = t.clientY - lastY;
                    const fs = isPseudoFullscreen() || document.fullscreenElement || document.webkitFullscreenElement;
                    if (fs && dy > 20 && dy > Math.abs(touchStartX - touchEndX)) {
                        clearTimeout(tapTimer);
                        mode = null;
                        return;
                    }
                    if (Math.abs(touchStartX - touchEndX) > 40) {
                        handleSwipe();
                        mode = null;
                        return;
                    }
                }
                if (!moved) {
                    const now = Date.now();
                    if (now - lastTap < 300 && Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 30) {
                        if (e.cancelable) e.preventDefault();
                        clearTimeout(tapTimer);
                        toggleImgZoomAt(t.clientX, t.clientY);
                        lastTap = 0;
                    } else {
                        lastTap = now; lastTapX = t.clientX; lastTapY = t.clientY;
                        const x = t.clientX;
                        clearTimeout(tapTimer);
                        tapTimer = setTimeout(() => tapPage(x), 300);
                    }
                }
                mode = null;
            });

            viewer.addEventListener('click', (e) => {
                if (Date.now() - lastTouchAt < 800 || (e.target.closest && e.target.closest('button'))) return;
                clearTimeout(tapTimer);
                if (e.detail === 1) { const x = e.clientX; tapTimer = setTimeout(() => tapPage(x), 300); }
            });

            viewer.addEventListener('dblclick', (e) => {
                if (Date.now() - lastTouchAt < 800) return;
                if (e.target.closest && e.target.closest('button')) return;
                toggleImgZoomAt(e.clientX, e.clientY);
            });

            viewer.addEventListener('wheel', (e) => {
                if (!e.ctrlKey && imgZoom.scale === 1) return;
                e.preventDefault();
                imgZoom.scale = Math.max(1, Math.min(5, imgZoom.scale - e.deltaY * 0.01));
                if (imgZoom.scale === 1) { imgZoom.x = 0; imgZoom.y = 0; }
                clampImgPan();
                applyImgZoom();
            }, { passive: false });
        }

        function handleSwipe() {
            const diffX = touchStartX - touchEndX;
            const threshold = 40; 
            
            if (diffX > threshold) {
                nextImage();
            } else if (diffX < -threshold) {
                prevImage();
            }
        }

        function confirmResume(shouldResume) {
            document.getElementById('resumeModal').classList.add('hidden');
            unlockBodyScroll();
            if (shouldResume && pendingResumeTime > 0) {
                player.currentTime = pendingResumeTime;
                showToast(`続きから再生 (${formatTime(pendingResumeTime)})`, 'resume');
            } else {
                player.currentTime = 0;
            }
            startVideoPlayback();
        }

        function startVideoPlayback() {
            if (appConfig.autoPlay) {
                player.play().then(() => {
                    playBtn.innerHTML = `<i data-lucide="pause" class="w-6 h-6 fill-current"></i>`;
                    lucide.createIcons();
                }).catch((err) => {
                    playBtn.innerHTML = `<i data-lucide="play" class="w-6 h-6 fill-current"></i>`;
                    lucide.createIcons();
                });
            } else {
                playBtn.innerHTML = `<i data-lucide="play" class="w-6 h-6 fill-current"></i>`;
                lucide.createIcons();
                player.addEventListener('canplay', () => videoSpinner.classList.add("hidden"), {once:true});
            }
            resetControlsTimeout();
        }

        function skipTime(seconds) {
            if (!player || isNaN(player.duration)) return;
            player.currentTime = Math.min(Math.max(player.currentTime + seconds, 0), player.duration);
            resetControlsTimeout();
        }

        function togglePlay() {
            if (player.paused) {
                player.play();
                playBtn.innerHTML = `<i data-lucide="pause" class="w-6 h-6 fill-current"></i>`;
            } else {
                player.pause();
                playBtn.innerHTML = `<i data-lucide="play" class="w-6 h-6 fill-current"></i>`;
            }
            lucide.createIcons();
            resetControlsTimeout();
        }

        function toggleTheaterMode(silent) {
            isTheaterMode = !isTheaterMode;
            const grid = document.getElementById("mainLayoutGrid");
            const playerCol = document.getElementById("playerColumn");
            const theaterBtn = document.getElementById("theaterBtn");

            if (isTheaterMode) {
                grid.classList.remove("max-w-6xl");
                grid.classList.add("max-w-7xl");
                playerCol.classList.remove("lg:col-span-2");
                playerCol.classList.add("lg:col-span-3");
                
                theaterBtn.innerHTML = `<i data-lucide="rectangle-vertical" class="w-5 h-5 text-brandAccent"></i>`;
                if (!silent) showToast("大画面モード: ON", 'theaterMode');
            } else {
                grid.classList.remove("max-w-7xl");
                grid.classList.add("max-w-6xl");
                playerCol.classList.remove("lg:col-span-3");
                playerCol.classList.add("lg:col-span-2");
                
                theaterBtn.innerHTML = `<i data-lucide="rectangle-horizontal" class="w-5 h-5"></i>`;
                if (!silent) showToast("大画面モード: OFF", 'theaterMode');
            }
            lucide.createIcons();
        }

        function pipSupported() {
            if (!player) return false;
            if (document.pictureInPictureEnabled && player.requestPictureInPicture) return true;
            return !!(player.webkitSupportsPresentationMode && player.webkitSupportsPresentationMode('picture-in-picture'));
        }

        function initPipButton() {
            const btn = document.getElementById('pipBtn');
            if (!btn) return;
            if (player) player.removeAttribute('disablePictureInPicture');
            btn.classList.remove('hidden', 'sm:flex');
            // 動画を読み込む前は対応の判定が false になる端末(iPhone)があるので、「明らかに非対応」のときだけ隠す
            const maybe = !!(document.pictureInPictureEnabled || (player && (typeof player.webkitSetPresentationMode === 'function' || typeof player.requestPictureInPicture === 'function')));
            btn.setAttribute('data-pip-ok', maybe ? '1' : '0');
        }

        async function togglePiP() {
            const webkitOk = () => typeof player.webkitSetPresentationMode === 'function'
                && (typeof player.webkitSupportsPresentationMode !== 'function' || player.webkitSupportsPresentationMode('picture-in-picture'));
            try {
                if (document.pictureInPictureElement) { await document.exitPictureInPicture(); return; }
                if (player.webkitPresentationMode === 'picture-in-picture') { player.webkitSetPresentationMode('inline'); return; }
                if (player.readyState === 0) { showToast('動画を読み込んでから使ってください', 'system'); return; }
                // iPhone/Safariは独自の方式のほうが確実なので、先に試す
                if (webkitOk()) {
                    player.webkitSetPresentationMode('picture-in-picture');
                    return;
                }
                if (document.pictureInPictureEnabled && player.requestPictureInPicture) {
                    await player.requestPictureInPicture();
                    return;
                }
                showToast('この端末ではピクチャーインピクチャーを使えません', 'system');
            } catch (e) {
                // 失敗したときは、もう一方の方式も試す
                try {
                    if (webkitOk()) { player.webkitSetPresentationMode('picture-in-picture'); return; }
                } catch (e2) { e = e2; }
                const sup = typeof player.webkitSupportsPresentationMode === 'function' ? String(player.webkitSupportsPresentationMode('picture-in-picture')) : 'なし';
                showToast('ピクチャーインピクチャーを開始できませんでした(' + ((e && e.name) || 'error') + ' / webkit対応:' + sup + ' / 読込:' + player.readyState + ')', 'system');
            }
        }

        async function shareVideo() {
            if (!featureOn('share')) return;
            let finalShareUrl = SHARE_CONFIG.url || (window.location.origin + window.location.pathname);
            const cur = videos.find(item => item.id === activeId);
            if (cur) {
                try {
                    const u = new URL(finalShareUrl, window.location.href);
                    u.searchParams.set('v', cur.id);
                    const isImg = cur.type === 'image' || cur.images;
                    const t = (!isImg && player) ? Math.floor(player.currentTime || 0) : 0;
                    if (t >= 3) u.searchParams.set('t', t); else u.searchParams.delete('t');
                    finalShareUrl = u.toString();
                } catch (e) {}
            }
            if (navigator.share) {
                try {
                    // iPhoneの共有メニューは「テキスト + URL」をつなげてコピーするため、テキスト内のURLは除いてURLが2個続かないようにする
                    const shareText = String(SHARE_CONFIG.text || '').replace(/https?:\/\/\S+/g, '').trim();
                    const payload = { url: finalShareUrl };
                    if (SHARE_CONFIG.title) payload.title = SHARE_CONFIG.title;
                    if (shareText) payload.text = shareText;
                    await navigator.share(payload);
                    showToast("共有メニューを開きました", 'share');
                    if (cur) { bumpStat(cur.id, 'shares', 1); trackEvent('share', cur.id).then(r => { if (!(r && r.json && r.json.counted)) bumpStat(cur.id, 'shares', -1); }); }
                } catch (error) {}
            } else {
                const temp = document.createElement("input"); temp.value = finalShareUrl; document.body.appendChild(temp); temp.select(); document.execCommand("copy"); document.body.removeChild(temp);
                showToast("リンクをコピーしました", 'share');
                if (cur) { bumpStat(cur.id, 'shares', 1); trackEvent('share', cur.id).then(r => { if (!(r && r.json && r.json.counted)) bumpStat(cur.id, 'shares', -1); }); }
            }
        }

        const SETTING_BASE = 'https://firestore.googleapis.com/v1/projects/gvn-org-setting/databases/(default)/documents';

        function unwrapFsValue(v) {
            if (v == null) return null;
            if ('stringValue' in v) return v.stringValue;
            if ('integerValue' in v) return parseInt(v.integerValue, 10);
            if ('doubleValue' in v) return v.doubleValue;
            if ('booleanValue' in v) return v.booleanValue;
            if ('mapValue' in v) {
                const o = {};
                const f = (v.mapValue && v.mapValue.fields) || {};
                for (const k in f) o[k] = unwrapFsValue(f[k]);
                return o;
            }
            if ('arrayValue' in v) return ((v.arrayValue && v.arrayValue.values) || []).map(unwrapFsValue);
            return null;
        }

        async function fetchDownloadPermissions() {
            const res = await savesFetch(SETTING_BASE + '/downloadPermissions/' + encodeURIComponent(window.APP_UNIQUE_ID));
            if (res.status === 404) return null;
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const json = await res.json();
            const out = {};
            const f = json.fields || {};
            for (const k in f) out[k] = unwrapFsValue(f[k]);
            return out;
        }

        async function getDiscordIdentity() {
            let id = String(currentUserDiscordId || getStoredData('session_discord_id', '') || '');
            let username = String(getStoredData('session_discord_username', '') || '');
            if (id && !username) {
                // 以前のログインにはユーザー名が保存されていないので、Discordから取得して補う
                const token = getStoredData('session_token', null);
                if (token) {
                    try {
                        const r = await savesFetch('https://discord.com/api/v10/users/@me', { headers: { Authorization: 'Bearer ' + token } });
                        if (r.ok) {
                            const u = await r.json();
                            username = String(u.username || '');
                            if (u.id) id = String(u.id);
                            if (username) setStoredData('session_discord_username', username);
                        }
                    } catch (e) {}
                }
            }
            return { id: id, username: username };
        }

        // 画面に何も出さずに、ダウンロードしてよい人かを判定する(checkDownloadPermission と同じ条件)
        async function isDownloadAllowedSilent() {
            let cfg = null;
            try { cfg = await refreshDownloadCfg(false); } catch (e) { return false; }
            if (cfg && cfg.restrict === false) return true;
            if (!cfg) return false;
            const hasDiscord = !!(currentUserDiscordId || getStoredData('session_discord_id', ''));
            if (hasDiscord) {
                const me = await getDiscordIdentity();
                const list = Array.isArray(cfg.discord) ? cfg.discord : [];
                if (me.id && me.username && list.some(d => d && String(d.id) === me.id && String(d.username) === me.username)) return true;
                const roleIds = (Array.isArray(cfg.roleIds) ? cfg.roleIds : []).map(r => (r && typeof r === 'object') ? String(r.id) : String(r));
                const myRoles = getStoredData('session_discord_roles', []);
                return Array.isArray(myRoles) && myRoles.some(r => roleIds.includes(String(r)));
            }
            const list = Array.isArray(cfg.accounts) ? cfg.accounts : [];
            return !!currentUser && list.some(n => String(n) === String(currentUser));
        }

        // ダウンロード権限がない人には、ブラウザの保存ボタン・長押し/右クリックの保存メニュー・ドラッグ保存を出さない
        async function applyDownloadGuard() {
            const my = ++guardSeq;
            const guardOn = () => {
                player.setAttribute('controlsList', 'nodownload');
                player.oncontextmenu = (e) => { e.preventDefault(); return false; };
                player.ondragstart = (e) => { e.preventDefault(); return false; };
                player.style.webkitTouchCallout = 'none';
                player.style.userSelect = 'none';
            };
            guardOn();
            let allowed = false;
            try { allowed = await isDownloadAllowedSilent(); } catch (e) { allowed = false; }
            allowedCache = { key: allowedKey(), v: allowed };
            if (my !== guardSeq || !allowed) return;
            player.removeAttribute('controlsList');
            player.oncontextmenu = null;
            player.ondragstart = null;
            player.style.webkitTouchCallout = '';
            player.style.userSelect = '';
        }

        // ダウンロードしてよい人か確認する(管理画面の「ダウンロード権限の管理」で設定)
        async function checkDownloadPermission() {
            let cfg;
            try {
                cfg = await fetchDownloadPermissions();
            } catch (e) {
                showToast("ダウンロード権限を確認できませんでした(通信エラー)", "system");
                return false;
            }
            if (cfg && cfg.restrict === false) return true;
            let allowed = false;
            if (cfg) {
                const hasDiscord = !!(currentUserDiscordId || getStoredData('session_discord_id', ''));
                if (hasDiscord) {
                    const me = await getDiscordIdentity();
                    const list = Array.isArray(cfg.discord) ? cfg.discord : [];
                    allowed = !!me.id && !!me.username && list.some(d => d && String(d.id) === me.id && String(d.username) === me.username);
                    if (!allowed) {
                        const roleIds = (Array.isArray(cfg.roleIds) ? cfg.roleIds : []).map(r => (r && typeof r === 'object') ? String(r.id) : String(r));
                        const myRoles = getStoredData('session_discord_roles', []);
                        allowed = Array.isArray(myRoles) && myRoles.some(r => roleIds.includes(String(r)));
                    }
                } else {
                    const list = Array.isArray(cfg.accounts) ? cfg.accounts : [];
                    allowed = !!currentUser && list.some(n => String(n) === String(currentUser));
                }
            }
            if (!allowed) showToast("ダウンロード権限が不足しています", "system");
            return allowed;
        }

        // 圧縮なしのZIPを作る(画像はもともと圧縮されているので、まとめるだけ)
        async function makeZip(files) {
            const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
            const parts = [], central = [];
            const header = (size, fields) => {
                const v = new DataView(new ArrayBuffer(size));
                let o = 0;
                fields.forEach(([n, len]) => { if (len === 2) v.setUint16(o, n, true); else v.setUint32(o, n, true); o += len; });
                return v.buffer;
            };
            let offset = 0, cdSize = 0;
            for (const f of files) {
                const name = new TextEncoder().encode(f.name);
                const data = new Uint8Array(await f.blob.arrayBuffer());
                let c = 0xffffffff;
                for (let i = 0; i < data.length; i++) c = table[(c ^ data[i]) & 255] ^ (c >>> 8);
                const crc = (c ^ 0xffffffff) >>> 0;
                const common = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [crc, 4], [data.length, 4], [data.length, 4], [name.length, 2], [0, 2]];
                parts.push(header(30, [[0x04034b50, 4], ...common]), name, data);
                central.push(header(46, [[0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), name);
                offset += 30 + name.length + data.length;
                cdSize += 46 + name.length;
            }
            const end = header(22, [[0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [cdSize, 4], [offset, 4], [0, 2]]);
            return new Blob([...parts, ...central, end], { type: 'application/zip' });
        }

        // 作品の画像をすべて、登録した順の番号を付けてZIPで保存する
        async function downloadImagesZip(v, urls) {
            const btn = document.getElementById('downloadBtn');
            const txt = document.getElementById('downloadBtnText');
            const label = txt.textContent;
            btn.disabled = true;
            try {
                let list = urls;
                if (gateOn()) {
                    list = [];
                    for (let i = 0; i < urls.length; i += 20) list.push(...(await signMediaUrls(urls.slice(i, i + 20), 'download')).urls);
                }
                const files = [];
                const width = Math.max(2, String(list.length).length);
                for (let i = 0; i < list.length; i++) {
                    txt.textContent = `${i + 1} / ${list.length}`;
                    const res = await fetch(list[i]);
                    if (!res.ok) throw new Error(`${i + 1}枚目が取得できません(HTTP ${res.status})`);
                    const blob = await stampImageBlob(await res.blob());
                    const ext = ({ 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' })[blob.type] || 'jpg';
                    files.push({ name: String(i + 1).padStart(width, '0') + '.' + ext, blob });
                }
                const url = URL.createObjectURL(await makeZip(files));
                const a = document.createElement('a');
                a.href = url;
                a.download = (String(v.title || 'images').replace(/[\\/:*?"<>|]/g, '_').trim().slice(0, 60) || 'images') + '.zip';
                document.body.appendChild(a); a.click(); a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 60000);
                showToast('ZIPで保存しました', 'download');
            } catch (e) {
                showToast('ダウンロードに失敗しました: ' + e.message, 'system');
            } finally {
                btn.disabled = false;
                txt.textContent = label;
            }
        }

        async function downloadMedia() {
            if (!featureOn('download')) return;
            const v = videos.find(item => item.id === activeId);
            if (!v) return;

            const gateBtn = document.getElementById("downloadBtn");
            const gateTxt = document.getElementById("downloadBtnText");
            if (gateBtn && gateBtn.disabled) return;
            const gateLabel = gateTxt ? gateTxt.textContent : '';
            if (gateBtn) gateBtn.disabled = true;
            if (gateTxt) gateTxt.textContent = '確認中...';
            await refreshDownloadCfg(false);
            let signedDl = null;
            let permitted;
            if (gateOn()) {
                // 動画URLの保護がオン: 認証サーバーが本人確認と権限を判定して、5分だけ有効なURLを返す
                try {
                    const target = (v.type === 'image' || v.images) ? currentImages[currentImageIndex] : v.url;
                    signedDl = (await signMediaUrls([target], 'download', 0, (v.type === 'image' || v.images) ? '' : buildDownloadName(v, 'mp4'))).urls[0];
                    permitted = true;
                } catch (err) {
                    showToast(gateErrorMessage(err), "system");
                    permitted = false;
                }
            } else {
                permitted = await checkDownloadPermission();
            }
            if (gateBtn) gateBtn.disabled = false;
            if (gateTxt) gateTxt.textContent = gateLabel || 'ダウンロード';
            if (!permitted) return;

            if ((v.type === 'image' || v.images) && currentImages.length > 1) {
                await downloadImagesZip(v, currentImages.slice());
            } else if (v.type === 'image' || v.images) {
                const imgUrl = signedDl || currentImages[currentImageIndex];
                try {
                    const res = await fetch(imgUrl);
                    const blob = await stampImageBlob(await res.blob());
                    const blobUrl = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = blobUrl; 
                    a.download = `image_${activeId}_${currentImageIndex + 1}.jpg`;
                    document.body.appendChild(a); a.click(); document.body.removeChild(a);
                    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                    showToast("画像を保存しました", 'download');
                } catch(e) {
                    window.open(imgUrl, '_blank');
                }
            } else {
                const btn = document.getElementById("downloadBtn");
                const txt = document.getElementById("downloadBtnText");
                btn.disabled = true; txt.textContent = "準備中...";
                // HLS(m3u8)の動画は、同じ場所にある video.mp4 を保存する
                if (/\/index\.m3u8(\?|$)/i.test(v.url)) {
                    const a = document.createElement('a'); a.href = v.url.replace(/index\.m3u8.*$/i, 'video.mp4'); a.rel = 'noopener';
                    document.body.appendChild(a); a.click(); a.remove();
                    btn.disabled = false; txt.textContent = 'ダウンロード';
                    showToast('ブラウザのダウンロードに渡しました', 'download');
                    return;
                }
                // 添付ファイル指定のURLは、そのまま開くだけでブラウザが保存する(サイトのメモリを使わないので再読み込みしない)
                if (signedDl && signedDl.includes('response-content-disposition')) {
                    const a = document.createElement('a'); a.href = signedDl; a.rel = 'noopener';
                    document.body.appendChild(a); a.click(); a.remove();
                    btn.disabled = false; txt.textContent = 'ダウンロード';
                    showToast('ブラウザのダウンロードに渡しました', 'download');
                    return;
                }
                try {
                    const res = await fetch(signedDl || v.url);
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    const len = +res.headers.get('Content-Length');
                    const reader = res.body.getReader();
                    let rec = 0, chunks = [];
                    while(true) {
                        const {done, value} = await reader.read();
                        if (done) break;
                        chunks.push(value); rec += value.length;
                        if (len) txt.textContent = `${Math.round((rec / len) * 100)}%`;
                    }
                    const blob = new Blob(chunks, { type: "video/mp4" });
                    const blobUrl = URL.createObjectURL(blob);
                    const a = document.createElement("a"); a.href = blobUrl; a.download = buildDownloadName(v, 'mp4');
                    document.body.appendChild(a); a.click(); document.body.removeChild(a);
                    setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
                    showToast("ダウンロード開始", 'download');
                } catch (e) {
                    let reason;
                    if (e && /^HTTP/.test(e.message || '')) reason = '配信元がエラーを返しました (' + e.message + ')';
                    else if (e && e.name === 'TypeError') reason = 'ブラウザが動画の取得をブロックしました(配信元がCORSを許可していない、または通信エラー)';
                    else reason = (e && e.message) ? e.message : '不明なエラー';
                    openDownloadModal(signedDl || v.url, reason);
                } finally {
                    btn.disabled = false; txt.textContent = "ダウンロード";
                }
            }
        }

        function buildDownloadName(v, ext) {
            let name = '';
            try {
                name = decodeURIComponent(String(v.url).split('?')[0].split('#')[0].split('/').pop() || '');
            } catch (e) {}
            if (!name || !/\.[A-Za-z0-9]{2,5}$/.test(name)) {
                const base = String(v.title || ('video_' + v.id)).replace(/[\\/:*?"<>|]/g, '_').trim().slice(0, 80) || ('video_' + v.id);
                name = base + '.' + ext;
            }
            return name;
        }

        function openDownloadModal(url, reason) {
            const reasonEl = document.getElementById("downloadReason");
            if (reasonEl) {
                if (reason) { reasonEl.textContent = '自動ダウンロードに失敗した理由: ' + reason; reasonEl.classList.remove('hidden'); }
                else { reasonEl.textContent = ''; reasonEl.classList.add('hidden'); }
            }
            document.getElementById("downloadModal").classList.remove("hidden");
            document.getElementById("iphoneDirectLink").href = url;
            document.getElementById("androidDirectLink").href = url;
        }
        function closeModal() { document.getElementById("downloadModal").classList.add("hidden"); }

        function handleSearch() {
            const input = document.getElementById("searchInput");
            const clearBtn = document.getElementById("searchClearBtn");
            searchQuery = input.value.trim().toLowerCase();

            if (searchQuery.length > 0) {
                clearBtn.classList.remove("hidden");
            } else {
                clearBtn.classList.add("hidden");
            }
            renderPlaylist();
        }

        function clearSearch() {
            const input = document.getElementById("searchInput");
            input.value = "";
            searchQuery = "";
            document.getElementById("searchClearBtn").classList.add("hidden");
            renderPlaylist();
        }

        // 並び順: 新しい順 / 古い順 / 再生・保存・共有が多い順(同数なら新しい順)
        function compareVideos(a, b) {
            if (currentSortOrder === "oldest") return new Date(a.date) - new Date(b.date);
            if (currentSortOrder === "views" || currentSortOrder === "saves" || currentSortOrder === "shares") {
                const k = currentSortOrder;
                const da = (statsMap[String(a.id)] || {})[k] || 0;
                const db = (statsMap[String(b.id)] || {})[k] || 0;
                if (da !== db) return da < db ? 1 : -1;
            }
            return new Date(b.date) - new Date(a.date);
        }

        const sortOptions = [
            { key: "newest", label: "新しい順" },
            { key: "oldest", label: "古い順" },
            { key: "views", label: "再生が多い順" },
            { key: "saves", label: "保存が多い順" },
            { key: "shares", label: "共有が多い順" }
        ];

        function toggleSortDropdown(e) {
            if (e) e.stopPropagation();
            const dropdown = document.getElementById("sortDropdown");
            const isHidden = dropdown.classList.contains("hidden");

            if (isHidden) {
                renderSortDropdownItems();
                dropdown.classList.remove("hidden");
            } else {
                dropdown.classList.add("hidden");
            }
        }

        function renderSortDropdownItems() {
            const container = document.getElementById("sortDropdownList");
            container.innerHTML = "";

            sortOptions.forEach(opt => {
                const isSelected = opt.key === currentSortOrder;
                const btn = document.createElement("button");
                btn.className = `px-3 py-2.5 text-left text-xs font-bold transition-colors flex items-center justify-between ${
                    isSelected ? "text-brandAccent bg-brandBg" : "text-brandText hover:bg-brandBg"
                }`;
                btn.onclick = () => selectSortOption(opt.key);
                btn.innerHTML = `
                    <span>${opt.label}</span>
                    ${isSelected ? '<i data-lucide="check" class="w-3.5 h-3.5 text-brandAccent"></i>' : ''}
                `;
                container.appendChild(btn);
            });
            lucide.createIcons();
        }

        function selectSortOption(key) {
            currentSortOrder = key;
            const currentObj = sortOptions.find(o => o.key === key);
            document.getElementById("sortLabel").textContent = currentObj ? currentObj.label : "新しい順";
            document.getElementById("sortDropdown").classList.add("hidden");
            renderPlaylist();
        }

        function renderPlaylist() {
            playlistContainer.innerHTML = "";
            try { playlistContainer.dataset.cols = localStorage.getItem('plCols') || 1; } catch (e) {}
            updateMonthOptions();
            updateTagChips();
            maybeSignThumbnails();
            renderRelated();

            let filtered = videos.filter(v => {
                if (monthFilter && monthKeyOf(v) !== monthFilter) return false;
                if (tagFilter && !tagsOf(v).includes(tagFilter)) return false;
                if (!searchQuery) return true;
                const titleMatch = v.title.toLowerCase().includes(searchQuery);
                const descMatch = v.desc.toLowerCase().includes(searchQuery);
                const dateMatch = v.date.includes(searchQuery);
                return titleMatch || descMatch || dateMatch;
            });

            filtered.sort(compareVideos);
            // ピン留めされた動画を先頭に(並び順は保つ)
            filtered = filtered.filter(v => v.pinned).concat(filtered.filter(v => !v.pinned));

            if (filtered.length === 0) {
                playlistContainer.innerHTML = `
                    <div class="text-center py-8 text-brandMuted space-y-2 border border-dashed border-brandBorder rounded-2xl p-4">
                        <i data-lucide="search-x" class="w-8 h-8 mx-auto opacity-50"></i>
                        <p class="text-xs font-bold">該当する動画が見つかりませんでした</p>
                    </div>`;
                lucide.createIcons();
                return;
            }

            filtered.forEach(v => {
                const isActive = v.id === activeId;
                const isImage = v.type === 'image';
                const isNewV = isNewVideo(v);
                const prog = progressRatio(v);
                const card = document.createElement("div");
                card.onclick = () => {
                    if(!isActive) loadMedia(v.id);
                };
                card.className = `group flex gap-3 p-3 rounded-2xl cursor-pointer transition-all border border-transparent ${ isActive ? "bg-brandBg border-brandBorder shadow-inner" : "bg-brandSurface/50 hover:bg-brandSurface hover:border-brandBorder" }`;
                card.innerHTML = `
                    <div class="relative w-28 lg:w-32 h-16 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-brandBorder">
                        <img class="absolute inset-0 w-full h-full object-contain transition-transform group-hover:scale-105" src="${mediaUrl(v.thumbnail)}">
                        ${userFavorites.includes(v.id) ? '<i data-lucide="heart" class="absolute top-1 left-1 w-3.5 h-3.5 text-rose-400 fill-rose-400 z-10"></i>' : ''}
                        ${userSaved.includes(v.id) ? '<i data-lucide="bookmark" class="absolute top-1 right-1 w-3.5 h-3.5 text-amber-400 fill-amber-400 z-10"></i>' : ''}
                        ${isNewV ? '<span class="absolute bottom-1 left-1 bg-brandAccent text-white text-[8px] font-black px-1 rounded z-10">NEW</span>' : ''}
                        ${prog > 0 ? `<div class="absolute bottom-0 left-0 right-0 h-[3px] bg-white/25 z-10"><div class="h-full bg-brandAccent" style="width:${Math.round(prog * 100)}%"></div></div>` : ''}
                        <span class="absolute bottom-1 right-1 bg-black/80 text-[9px] px-1 rounded font-mono text-white z-10 flex items-center gap-1">
                            ${isImage ? '<i data-lucide="image" class="w-2.5 h-2.5"></i>' : ''}${v.duration}
                        </span>
                        ${isActive ? '<div class="absolute inset-0 bg-brandAccent/20 flex items-center justify-center z-20"><i data-lucide="play" class="w-5 h-5 text-brandAccent fill-current"></i></div>' : ''}
                    </div>
                    <div class="flex flex-col justify-between py-0.5 min-w-0">
                        <h3 class="text-xs font-bold text-brandText line-clamp-2 group-hover:text-brandAccent transition-colors">${v.pinned ? '📌 ' : ''}${v.title}</h3>
                        <p class="text-[10px] text-brandMuted">${v.date}</p>
                    </div>`;
                playlistContainer.appendChild(card);
            });
            lucide.createIcons();
        }

        function setupPlayerEventListeners() {
            if (!player) return;

            playBtn.onclick = togglePlay;
            muteBtn.onclick = () => {
                player.muted = !player.muted;
                if (appConfig.rememberMute) setStoredData('muted_state', player.muted);
                muteBtn.innerHTML = player.muted 
                    ? `<i data-lucide="volume-x" class="w-5 h-5 text-red-400"></i>` 
                    : `<i data-lucide="volume-2" class="w-5 h-5"></i>`;
                lucide.createIcons();
            };

            player.addEventListener("ended", () => {
                if (sleepAtEnd) {
                    sleepAtEnd = false;
                    sleepMinutes = 0;
                    updateToolsUI();
                    showToast("スリープタイマーで停止しました", "system");
                } else if (appConfig.autoNext && featureOn('autoNext')) {
                    const nextId = getNextVideoId();
                    if (nextId) {
                        showToast("次の動画を再生します", "autoNext");
                        loadMedia(nextId);
                    }
                }
            });

            fullscreenBtn.onclick = () => {
                const container = document.getElementById("videoContainer");
                const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;

                if (isPseudoFullscreen()) {
                    setPseudoFullscreen(false);
                } else if (isFullscreen) {
                    if (document.exitFullscreen) {
                        document.exitFullscreen().catch(err => console.error("全画面終了に失敗:", err));
                    } else if (document.webkitExitFullscreen) {
                        document.webkitExitFullscreen();
                    }
                } else if (container.requestFullscreen) {
                    container.requestFullscreen().catch(err => console.error("全画面開始に失敗:", err));
                } else if (container.webkitRequestFullscreen) {
                    container.webkitRequestFullscreen();
                } else {
                    // iPhone Safariはコンテナの全画面に対応していないため、画面いっぱいに広げる疑似全画面にする
                    setPseudoFullscreen(true);
                }
            };
            document.addEventListener('fullscreenchange', updateFullscreenUI);
            document.addEventListener('webkitfullscreenchange', updateFullscreenUI);
            updateFullscreenUI();

            let seekDragging = false;
            player.addEventListener("timeupdate", () => {
                if (isNaN(player.duration)) return;
                if (!seekDragging) {
                    updateSeekBarUI((player.currentTime / player.duration) * 100);
                    currentTimeText.textContent = formatTime(player.currentTime);
                }
                durationText.textContent = formatTime(player.duration);

                if (currentUser && activeId) {
                    userResumeTimes[activeId] = player.currentTime;
                    setStoredData('resumes_' + currentUser, userResumeTimes);
                }
            });

            player.addEventListener("loadedmetadata", () => {
                durationText.textContent = formatTime(player.duration);
                videoSpinner.classList.add("hidden");
            });

            player.addEventListener("waiting", () => videoSpinner.classList.remove("hidden"));
            // 動画の読み込み表示は、オレンジ枠の「読み込み中」だけにする(ぐるぐるは出さない)
            videoSpinner.firstElementChild.style.display = 'none';
            const streamPct = { v: null };
            let streamShown = false;
            setInterval(() => {
                const box = document.getElementById('blobProgress');
                if (videoSpinner.classList.contains('hidden')) {
                    if (streamShown) { streamShown = false; hideBlobProgress(); }
                    return;
                }
                let sec = 0;
                for (let k = 0; k < player.buffered.length; k++) sec += player.buffered.end(k) - player.buffered.start(k);
                const d = player.duration;
                const pct = Number.isFinite(d) && d > 0 ? Math.min(100, Math.floor(sec / d * 100)) : 0;
                streamPct.v = pct > 0 ? pct : null; // まだ何も読めていない間は、0%を出さない
                if (!box || box.style.display === 'none') { streamShown = true; showBlobProgress(streamPct); }
            }, 100);
            player.addEventListener("playing", () => videoSpinner.classList.add("hidden"));

            player.addEventListener("play", () => {
                playBtn.innerHTML = `<i data-lucide="pause" class="w-6 h-6 fill-current"></i>`;
                lucide.createIcons();
            });

            player.addEventListener("pause", () => {
                playBtn.innerHTML = `<i data-lucide="play" class="w-6 h-6 fill-current"></i>`;
                lucide.createIcons();
            });

            // なぞっている間は表示だけ変えて、指を離したときに1回だけ移動する(読み込みながら再生では、動かすたびに移動すると固まる)
            seekBar.addEventListener("input", (e) => {
                if (isNaN(player.duration)) return;
                seekDragging = true;
                const val = parseFloat(e.target.value);
                currentTimeText.textContent = formatTime((val / 100) * player.duration);
                updateSeekBarUI(val);
            });
            seekBar.addEventListener("change", (e) => {
                seekDragging = false;
                if (isNaN(player.duration)) return;
                player.currentTime = (parseFloat(e.target.value) / 100) * player.duration;
            });
            // 指の位置がそのまま再生位置になる(つまみを掴まなくても、タップ・ゆっくりなぞるでも移動)
            const seekTo = (e) => {
                e.preventDefault(); e.stopPropagation();
                const r = seekBar.getBoundingClientRect();
                seekBar.value = Math.max(0, Math.min(100, (e.touches[0].clientX - r.left) / r.width * 100));
                seekBar.dispatchEvent(new Event('input'));
            };
            // バーが細くても押せるように、上下の余白ごと反応させる
            seekBar.style.padding = '12px 0';
            seekBar.style.margin = '-12px 0';
            seekBar.addEventListener("touchstart", seekTo, { passive: false });
            seekBar.addEventListener("touchmove", seekTo, { passive: false });
            seekBar.addEventListener("touchend", (e) => { e.preventDefault(); e.stopPropagation(); seekBar.dispatchEvent(new Event('change')); }, { passive: false });
            seekBar.addEventListener("touchcancel", () => { seekDragging = false; });

            // 動画が切り替わった瞬間に、時間の表示を戻す(長さは読めたらすぐ出る)
            player.addEventListener("emptied", () => {
                seekDragging = false;
                currentTimeText.textContent = '00:00';
                durationText.textContent = '--:--';
                updateSeekBarUI(0);
            });
            let showRemaining = false;
            const drawTotal = () => {
                if (!Number.isFinite(player.duration)) return;
                durationText.textContent = showRemaining ? '-' + formatTime(Math.max(0, player.duration - player.currentTime)) : formatTime(player.duration);
            };
            durationText.style.cursor = 'pointer';
            durationText.style.padding = '8px 4px';
            durationText.addEventListener('click', (e) => { e.stopPropagation(); showRemaining = !showRemaining; drawTotal(); });
            player.addEventListener('timeupdate', drawTotal);
            player.addEventListener("durationchange", () => {
                if (Number.isFinite(player.duration)) durationText.textContent = formatTime(player.duration);
            });

            volumeBar.addEventListener("input", (e) => {
                const val = parseFloat(e.target.value);
                player.volume = val / 100;
                player.muted = (val === 0);
                updateVolumeBarUI(val);
            });
        }

        function setupDoubleTapGestures() {
            const leftZone = document.getElementById("leftTapZone");
            const rightZone = document.getElementById("rightTapZone");
            const leftRipple = document.getElementById("leftRipple");
            const rightRipple = document.getElementById("rightRipple");

            let lastTapLeft = 0;
            let lastTapRight = 0;

            if (leftZone) {
                leftZone.addEventListener("click", () => {
                    if (controlsLocked) return;
                    const now = Date.now();
                    if (now - lastTapLeft < 300) {
                        skipTime(-appConfig.doubleTapSeek);
                        showRipple(leftRipple);
                    }
                    lastTapLeft = now;
                });
            }

            if (rightZone) {
                rightZone.addEventListener("click", () => {
                    if (controlsLocked) return;
                    const now = Date.now();
                    if (now - lastTapRight < 300) {
                        skipTime(appConfig.doubleTapSeek);
                        showRipple(rightRipple);
                    }
                    lastTapRight = now;
                });
            }
        }

        function showRipple(el) {
            if (!el) return;
            el.classList.remove("hidden");
            el.classList.add("flex");
            setTimeout(() => {
                el.classList.add("hidden");
                el.classList.remove("flex");
            }, 500);
        }

        function setupAutoFadeControls() {
            const container = document.getElementById("videoContainer");
            const controls = document.getElementById("playerControls");

            function showControls() {
                if (controlsLocked) return;
                setControlsVisible(true);
                clearTimeout(controlsTimeout);
                if (!player.paused) {
                    controlsTimeout = setTimeout(hideControlsIfIdle, Math.max(appConfig.controlsHideDelay, 6) * 1000);
                }
            }

            // マウスを動かしたら表示(パソコン用)。タッチは、タップで表示/非表示を切り替える(setupTapToggleControls)
            container.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') showControls(); });
            ['touchstart', 'pointerdown'].forEach((ev) => {
                controls.addEventListener(ev, () => { if (!controlsLocked && controlsShown) resetControlsTimeout(); }, { passive: true });
            });
            const toolsMenuEl = document.getElementById('toolsMenu');
            if (toolsMenuEl) ['touchstart', 'pointerdown'].forEach((ev) => {
                toolsMenuEl.addEventListener(ev, () => { if (!controlsLocked) resetControlsTimeout(); }, { passive: true });
            });
            container.addEventListener("dblclick", () => { if (controlsLocked) showUnlockPill(); });
        }

        // ================= 操作バーの表示切り替え・ロック =================
        let controlsLocked = false;
        let controlsShown = true;
        let unlockPillTimer = null;
        let longPressEndAt = 0;

        function setControlsVisible(visible) {
            const controls = document.getElementById("playerControls");
            if (!controls) return;
            controlsShown = visible;
            controls.style.opacity = visible ? "1" : "0";
            controls.style.pointerEvents = visible ? "auto" : "none";
            if (!visible) {
                const menu = document.getElementById('toolsMenu');
                if (menu) menu.classList.add('hidden');
            }
        }

        function updateLockBtnUI() {
            const btn = document.getElementById('lockBtn');
            if (!btn) return;
            btn.innerHTML = `<i data-lucide="${controlsLocked ? 'lock' : 'lock-open'}" class="w-5 h-5 ${controlsLocked ? 'text-brandAccent' : ''}"></i>`;
            lucide.createIcons();
        }

        function toggleControlsLock() {
            if (controlsLocked) { unlockControls(); return; }
            controlsLocked = true;
            clearTimeout(controlsTimeout);
            setControlsVisible(false);
            updateLockBtnUI();
            showUnlockPill();
            showToast("操作をロックしました(ダブルタップで「解除」が出ます)", "system");
        }

        function unlockControls() {
            controlsLocked = false;
            hideUnlockPill();
            updateLockBtnUI();
            resetControlsTimeout();
        }

        // 上から「解除」ボタンがスッと降りてくる
        function showUnlockPill() {
            const pill = document.getElementById('unlockPill');
            if (!pill) return;
            pill.style.transform = 'translate(-50%, 0)';
            pill.style.opacity = '1';
            pill.style.pointerEvents = 'auto';
            clearTimeout(unlockPillTimer);
            unlockPillTimer = setTimeout(hideUnlockPill, 3500);
        }

        function hideUnlockPill() {
            const pill = document.getElementById('unlockPill');
            if (!pill) return;
            clearTimeout(unlockPillTimer);
            pill.style.transform = 'translate(-50%, -160%)';
            pill.style.opacity = '0';
            pill.style.pointerEvents = 'none';
        }

        // 操作部分以外を1回タップ → 操作バーを全部隠す(もう1回で表示)。ダブルタップは10秒スキップ用に空ける。
        function setupTapToggleControls() {
            const overlay = document.getElementById('touchGestureOverlay');
            if (!overlay) return;
            let sx = 0, sy = 0, moved = false, lastTapAt = 0, tapTimer = null;
            overlay.addEventListener('touchstart', (e) => {
                if (e.touches.length !== 1) { moved = true; return; }
                sx = e.touches[0].clientX;
                sy = e.touches[0].clientY;
                moved = false;
            }, { passive: true });
            overlay.addEventListener('touchmove', (e) => {
                const t = e.touches[0];
                if (t && (Math.abs(t.clientX - sx) > 10 || Math.abs(t.clientY - sy) > 10)) moved = true;
            }, { passive: true });
            overlay.addEventListener('touchend', (e) => {
                if (moved || e.changedTouches.length !== 1) return;
                if (Date.now() - longPressEndAt < 500) return;
                const now = Date.now();
                if (now - lastTapAt < 300) {
                    // ダブルタップ: ロック中なら「解除」ボタンを出す(ロックしていなければ、10秒スキップが動く)
                    clearTimeout(tapTimer);
                    tapTimer = null;
                    lastTapAt = 0;
                    if (controlsLocked) showUnlockPill();
                    return;
                }
                lastTapAt = now;
                clearTimeout(tapTimer);
                const wasShown = controlsShown;
                tapTimer = setTimeout(() => {
                    tapTimer = null;
                    if (controlsLocked) return;
                    if (wasShown) { clearTimeout(controlsTimeout); setControlsVisible(false); }
                    else { setControlsVisible(true); resetControlsTimeout(); }
                }, 280);
            });
        }

        function exitFullscreenAny() {
            if (isPseudoFullscreen()) { setPseudoFullscreen(false); return; }
            if (document.fullscreenElement || document.webkitFullscreenElement) {
                if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
                else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
            }
        }

        // 全画面のとき: 画面を下へスワイプするにつれて、動画が元のプレイヤーの大きさに縮んでいく。
        // 指を離したとき、十分に縮んでいれば全画面を解除し、足りなければ元の大きさに戻る
        function setupSwipeDownExit() {
            setupDotScrub();
            const overlay = document.getElementById('touchGestureOverlay');
            if (!overlay) return;
            let sx = 0, sy = 0, st = 0, single = false, mode = '', prog = 0, lastDy = 0;
            const box = () => document.getElementById('videoContainer');
            const inFs = () => !!(document.fullscreenElement || document.webkitFullscreenElement || isPseudoFullscreen());

            const IMP = (c, k, v) => c.style.setProperty(k, v, 'important');
            let dragging = false;

            // 周りのレイアウトを、黒い幕を薄くすることで、少しずつ見せる
            function backdrop() {
                let bd = document.getElementById('fsBackdrop');
                if (!bd) {
                    bd = document.createElement('div');
                    bd.id = 'fsBackdrop';
                    bd.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:#000;z-index:9998;pointer-events:none;opacity:1;';
                    document.body.appendChild(bd);
                }
                return bd;
            }

            function beginDrag() {
                if (dragging) return;
                dragging = true;
                backdrop();
                document.body.classList.remove('fs-on'); // ページの中身を、幕の下に戻す
            }

            // 全画面の大きさから、元のプレイヤーの位置と大きさへ、指の動きに合わせて少しずつ近づける
            function shrink(dx, dy) {
                const c = box();
                if (!c || !isPseudoFullscreen()) return;
                beginDrag();
                const vw = window.innerWidth || 400, vh = window.innerHeight || 700;
                prog = Math.max(0, Math.min(1, dy / (vh * 0.45)));
                let r = pseudoOrigRect;
                if (!r || !(r.width > 0) || !(r.height > 0)) { const w = vw * 0.6; r = { left: (vw - w) / 2, top: vh * 0.15, width: w, height: w * 9 / 16 }; }
                const w = vw + (r.width - vw) * prog;
                const h = vh + (r.height - vh) * prog;
                const left = r.left * prog + dx * 0.3 * (1 - prog);
                const top = r.top * prog;
                c.style.transition = 'none';
                IMP(c, 'left', left.toFixed(1) + 'px');
                IMP(c, 'top', top.toFixed(1) + 'px');
                IMP(c, 'width', w.toFixed(1) + 'px');
                IMP(c, 'height', h.toFixed(1) + 'px');
                c.style.borderRadius = (prog * 14).toFixed(1) + 'px';
                c.style.overflow = 'hidden';
                const bd = backdrop();
                bd.style.transition = 'none';
                bd.style.opacity = String(Math.max(0, 1 - prog).toFixed(3));
            }

            function clearShrink() {
                const c = box();
                if (c) {
                    c.style.transition = '';
                    c.style.borderRadius = '';
                    c.style.overflow = '';
                    ['left', 'top', 'width', 'height'].forEach(k => c.style.removeProperty(k));
                }
                const bd = document.getElementById('fsBackdrop');
                if (bd && !isPseudoFullscreen()) bd.remove();
                dragging = false;
                syncPseudoFsBox(); // 全画面なら、画面いっぱいの大きさに戻す
            }

            function release(dismiss) {
                const c = box();
                if (!c || !isPseudoFullscreen()) { if (dismiss) exitFullscreenAny(); return; }
                const ease = 'left .2s ease, top .2s ease, width .2s ease, height .2s ease, border-radius .2s ease';
                const bd = backdrop();
                c.style.transition = ease;
                bd.style.transition = 'opacity .2s ease';
                if (dismiss) {
                    shrink(0, (window.innerHeight || 700) * 0.45);
                    c.style.transition = ease;
                    bd.style.transition = 'opacity .2s ease';
                    bd.style.opacity = '0';
                    setTimeout(() => { exitFullscreenAny(); clearShrink(); }, 210);
                } else {
                    const vw = window.innerWidth || 400, vh = window.innerHeight || 700;
                    IMP(c, 'left', '0px'); IMP(c, 'top', '0px'); IMP(c, 'width', vw + 'px'); IMP(c, 'height', vh + 'px');
                    c.style.borderRadius = '';
                    bd.style.opacity = '1';
                    setTimeout(() => {
                        // 元の全画面の表示(周りを隠す)に戻す
                        if (isPseudoFullscreen()) document.body.classList.add('fs-on');
                        const b2 = document.getElementById('fsBackdrop');
                        if (b2) b2.remove();
                        clearShrink();
                    }, 220);
                }
            }

            [overlay, document.getElementById('imageViewer')].forEach((target) => {
            if (!target) return;
            target.addEventListener('touchstart', (e) => {
                if (dragging) release(false); // 途中のまま残った縮みを戻す
                single = e.touches.length === 1 && !(target.id === 'imageViewer' && imgZoom.scale > 1);
                mode = '';
                prog = 0;
                lastDy = 0;
                if (!single) return;
                sx = e.touches[0].clientX;
                sy = e.touches[0].clientY;
                st = Date.now();
            }, { passive: true });

            target.addEventListener('touchmove', (e) => {
                if (mode === 'drag' && e.touches.length !== 1) { mode = ''; release(false); return; }
                if (!single || controlsLocked || !inFs() || e.touches.length !== 1) return;
                const dx = e.touches[0].clientX - sx;
                const dy = e.touches[0].clientY - sy;
                if (mode === '' && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
                    mode = (dy > 0 && Math.abs(dy) > Math.abs(dx) * 1.2) ? 'drag' : 'ignore';
                }
                if (mode !== 'drag') return;
                lastDy = dy;
                if (e.cancelable) e.preventDefault();
                shrink(dx, dy);
            }, { passive: false });

            target.addEventListener('touchend', (e) => {
                if (mode !== 'drag') { mode = ''; return; }
                mode = '';
                const fast = Date.now() - st < 350 && lastDy >= 90;
                const dismiss = prog > 0.35 || fast;
                if (isPseudoFullscreen()) release(dismiss);
                else if (dismiss) exitFullscreenAny();
            }, { passive: true });

            target.addEventListener('touchcancel', () => {
                if (mode === 'drag') release(false);
                mode = '';
            }, { passive: true });
            });
        }

        // 全画面のとき: 全画面ボタンを「縮める」矢印に、ロックとツールのボタンを表示する
        function isPseudoFullscreen() {
            const c = document.getElementById('videoContainer');
            return !!(c && c.classList.contains('pseudo-fs'));
        }

        function syncPseudoFsBox() {
            const c = document.getElementById('videoContainer');
            if (!c) return;
            const keys = ['top', 'left', 'width', 'height'];
            const vv = window.visualViewport;
            if (!c.classList.contains('pseudo-fs') || !vv) { keys.forEach((k) => c.style.removeProperty(k)); return; }
            c.style.setProperty('top', vv.offsetTop + 'px', 'important');
            c.style.setProperty('left', vv.offsetLeft + 'px', 'important');
            c.style.setProperty('width', vv.width + 'px', 'important');
            c.style.setProperty('height', vv.height + 'px', 'important');
        }

        if (window.visualViewport) {
            window.visualViewport.addEventListener('resize', syncPseudoFsBox);
            window.visualViewport.addEventListener('scroll', syncPseudoFsBox);
        }
        window.addEventListener('orientationchange', () => setTimeout(syncPseudoFsBox, 300));

        // iPhoneの横向きでは、既定だと画面の左右(ノッチ側)と下(ホームバー)が黒い余白になる。
        // 全画面の間だけ viewport-fit=cover にして、画面いっぱいまで使う(操作ボタンは安全な領域の内側に置く)
        function setViewportCover(on) {
            const m = document.querySelector('meta[name="viewport"]');
            if (!m) return;
            if (on) {
                if (m.dataset.orig === undefined) m.dataset.orig = m.getAttribute('content') || '';
                if (!/viewport-fit/.test(m.dataset.orig)) m.setAttribute('content', m.dataset.orig + (m.dataset.orig ? ', ' : '') + 'viewport-fit=cover');
            } else if (m.dataset.orig !== undefined) {
                m.setAttribute('content', m.dataset.orig);
                delete m.dataset.orig;
            }
        }

        let pseudoOrigRect = null;

        function setPseudoFullscreen(on) {
            const c = document.getElementById('videoContainer');
            if (!c) return;
            if (on === isPseudoFullscreen()) return;
            if (on) {
                try {
                    const r = c.getBoundingClientRect();
                    pseudoOrigRect = { left: r.left, top: r.top, width: r.width, height: r.height };
                    if (c.parentNode && !document.getElementById('pseudoFsPh') && r.height > 0) {
                        const ph = document.createElement('div');
                        ph.id = 'pseudoFsPh';
                        ph.style.cssText = 'width:100%;flex:none;background:#000;height:' + r.height + 'px;';
                        c.parentNode.insertBefore(ph, c);
                    }
                } catch (e) { pseudoOrigRect = null; }
                lockBodyScroll();
                c.classList.add('pseudo-fs');
                document.body.classList.add('fs-on');
            } else {
                document.body.classList.remove('fs-on');
                c.classList.remove('pseudo-fs');
                const ph = document.getElementById('pseudoFsPh');
                if (ph) ph.remove();
                const bd = document.getElementById('fsBackdrop');
                if (bd) bd.remove();
                unlockBodyScroll();
            }
            setViewportCover(on);
            syncPseudoFsBox();
            if (on) [100, 400, 900].forEach(ms => setTimeout(syncPseudoFsBox, ms));
            updateFullscreenUI();
        }

        function updateFullscreenUI() {
            const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || isPseudoFullscreen());
            const fsBtn = document.getElementById('fullscreenBtn');
            if (fsBtn) {
                fsBtn.innerHTML = isFs ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-brandAccent"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>' : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
                fsBtn.title = isFs ? '全画面を解除 (F)' : '全画面 (F)';
            }
            const fsBox = document.getElementById('videoContainer');
            if (fsBox) fsBox.classList.toggle('fs-active', isFs);
            const imgFs = document.getElementById('imgFsBtn');
            if (imgFs && fsBtn) { imgFs.innerHTML = isFs ? fsBtn.innerHTML : '⛶'; imgFs.setAttribute('aria-label', isFs ? '小さい画面に戻す' : '全画面'); }
            const lockEl = document.getElementById('lockBtn');
            const toolsEl = document.getElementById('toolsBtn');
            if (lockEl) lockEl.style.display = isFs ? 'flex' : 'none';
            if (toolsEl) toolsEl.style.display = isFs ? 'flex' : 'none';
            if (!isFs) {
                const menu = document.getElementById('toolsMenu');
                if (menu) menu.classList.add('hidden');
                // 全画面をやめたらロックも外す(ロックボタンが見えない状態で残らないように)
                if (controlsLocked) unlockControls();
            }
            lucide.createIcons();
        }

        function setupKeyboardShortcuts() {
            document.addEventListener("keydown", (e) => {
                const tag = document.activeElement.tagName.toLowerCase();
                if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
                if (controlsLocked) return;

                if (e.code === 'Space' || e.code === 'KeyK') {
                    e.preventDefault();
                    togglePlay();
                } else if (e.code === 'KeyF') {
                    e.preventDefault();
                    document.getElementById("fullscreenBtn").click();
                } else if (e.code === 'Escape' && isPseudoFullscreen()) {
                    e.preventDefault();
                    setPseudoFullscreen(false);
                } else if (e.code === 'KeyT') {
                    e.preventDefault();
                    toggleTheaterMode();
                } else if (e.code === 'KeyM') {
                    e.preventDefault();
                    document.getElementById("muteBtn").click();
                } else if (e.code === 'ArrowLeft') {
                    e.preventDefault();
                    const v = videos.find(item => item.id === activeId);
                    if (v && (v.type === 'image' || v.images)) {
                        prevImage();
                    } else {
                        skipTime(-appConfig.arrowKeySeek);
                    }
                } else if (e.code === 'ArrowRight') {
                    e.preventDefault();
                    const v = videos.find(item => item.id === activeId);
                    if (v && (v.type === 'image' || v.images)) {
                        nextImage();
                    } else {
                        skipTime(appConfig.arrowKeySeek);
                    }
                } else if (e.code === 'ArrowUp') {
                    e.preventDefault();
                    player.volume = Math.min(1, player.volume + 0.05);
                    updateVolumeBarUI(player.volume * 100);
                } else if (e.code === 'ArrowDown') {
                    e.preventDefault();
                    player.volume = Math.max(0, player.volume - 0.05);
                    updateVolumeBarUI(player.volume * 100);
                }
            });
        }

        function formatTime(seconds) {
            if (isNaN(seconds)) return "00:00";
            const h = Math.floor(seconds / 3600);
            const m = Math.floor((seconds % 3600) / 60);
            const s = Math.floor(seconds % 60);
            const mmss = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
            return h > 0 ? `${h}:${mmss}` : mmss;
        }

        function updateSeekBarUI(percent) {
            seekBar.value = percent;
            seekBar.style.setProperty('--seek-percent', percent + '%');
        }

        function updateVolumeBarUI(val) {
            volumeBar.value = val;
            volumeBar.style.setProperty('--volume-percent', val + '%');
            if (volumeLevelText) volumeLevelText.textContent = Math.round(val) + '%';
        }

        function hideControlsIfIdle() {
            const menu = document.getElementById('toolsMenu');
            if (menu && !menu.classList.contains('hidden')) {
                controlsTimeout = setTimeout(hideControlsIfIdle, 3000);
                return;
            }
            setControlsVisible(false);
        }

        function resetControlsTimeout() {
            const controls = document.getElementById("playerControls");
            if (!controls) return;
            if (controlsLocked) { setControlsVisible(false); return; }
            setControlsVisible(true);
            clearTimeout(controlsTimeout);
            if (!player.paused && appConfig.controlsHideDelay > 0) {
                controlsTimeout = setTimeout(hideControlsIfIdle, Math.max(appConfig.controlsHideDelay, 6) * 1000);
            }
        }

        let toastTimer = null;
        function showToast(msg, category = 'system') {
            if (notificationSettings[category] === false) return;

            const fsBox = document.getElementById('videoContainer');
            if (fsBox && fsBox.classList.contains('fs-active')) {
                let ft = document.getElementById('fsToast');
                if (!ft) {
                    ft = document.createElement('div');
                    ft.id = 'fsToast';
                    ft.style.cssText = 'position:absolute;left:50%;top:56px;transform:translateX(-50%);max-width:88%;z-index:60;background:rgba(0,0,0,0.85);border:1px solid rgba(255,255,255,0.25);color:#fff;font-size:12px;font-weight:700;padding:8px 14px;border-radius:999px;text-align:center;pointer-events:none;transition:opacity .2s;';
                    fsBox.appendChild(ft);
                }
                ft.textContent = msg;
                ft.style.opacity = '1';
                clearTimeout(ft._t);
                ft._t = setTimeout(() => { ft.style.opacity = '0'; }, 2500);
                return;
            }
            const toast = document.getElementById('toast');
            const toastMsg = document.getElementById('toastMsg');
            toastMsg.textContent = msg;

            toast.classList.remove('translate-y-10', 'opacity-0', 'pointer-events-none');
            toast.classList.add('translate-y-0', 'opacity-100');

            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('translate-y-10', 'opacity-0', 'pointer-events-none');
                toast.classList.remove('translate-y-0', 'opacity-100');
            }, 2500);
        }

// すべての変数・関数の定義が終わってから初期化する(config.jsが後から読み込むため、load済みの場合は即実行)
// ---- コピー防止: 画面の文字・画像を選べないようにして、コピー・切り取り・長押しメニュー・ドラッグ保存を止める ----
// 入力欄(ログイン・コメント)だけは、書いたり直したりできるように、そのままにする。スクリーンショットまでは止められません。
(function installCopyGuard() {
    if (window.__copyGuardInstalled) return;
    window.__copyGuardInstalled = true;
    const st = document.createElement('style');
    st.textContent = '*:not(input):not(textarea){-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}' +
        'input,textarea{-webkit-user-select:text!important;user-select:text!important}img,video{-webkit-user-drag:none}';
    document.head.appendChild(st);
    const editable = (t) => {
        const n = t && t.nodeType === 3 ? t.parentElement : t;
        return !!(n && n.closest && n.closest('input, textarea, [contenteditable="true"]'));
    };
    ['copy', 'cut', 'contextmenu', 'selectstart'].forEach((type) => {
        document.addEventListener(type, (e) => { if (!editable(e.target)) e.preventDefault(); }, true);
    });
    document.addEventListener('dragstart', (e) => {
        const n = e.target && e.target.nodeType === 3 ? e.target.parentElement : e.target;
        if (n && /^(IMG|VIDEO|A)$/.test(n.tagName)) e.preventDefault();
    }, true);
})();

// ---- プッシュ通知(ホーム画面に追加したアプリで、新しい動画のお知らせを受け取る) ----
// ・ホーム画面から開いた最初に「通知を許可しますか?」と聞く(許可の確認は、ボタンを押した時にしか出せない決まり)
// ・登録は、ログインしている間だけ。ログアウトすると登録を取り消す
// ・設定の「通知設定」→「新着動画のお知らせ」で、いつでもオン・オフできる
// ・うまくいかないときは、どこで止まったかを、画面に出す(開発者コンソールが見られなくても分かるように)
(function pushSetup() {
    const KEY_OFF = 'gvn_push_off', KEY_LATER = 'gvn_push_later';
    const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    const standalone = () => navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    const base = () => (typeof trackBase === 'function' ? trackBase() : '');
    const ls = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
        del(k) { try { localStorage.removeItem(k); } catch (e) {} }
    };
    const urlB64 = (s) => { const p = '='.repeat((4 - s.length % 4) % 4); const raw = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(raw, (c) => c.charCodeAt(0)); };
    const post = (path, body) => fetch(base() + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive: true });
    const short = (e) => String((e && ((e.name ? e.name + ': ' : '') + (e.message || ''))) || e || '').slice(0, 140);
    const withTimeout = (p, ms, msg) => new Promise((resolve, reject) => {
        const t = setTimeout(() => reject(new Error(msg)), ms);
        Promise.resolve(p).then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
    });
    let reg = null, synced = '', syncedAt = 0, failAt = 0, busy = false;

    // sw.js の登録。認証サーバーが眠っていると時間がかかるので、待つ時間に上限を付ける
    async function getReg() {
        if (reg) return reg;
        await withTimeout(navigator.serviceWorker.register('sw.js'), 25000, 'sw.js の登録が終わりません');
        reg = await withTimeout(navigator.serviceWorker.ready, 25000, 'sw.js が起動しません(認証サーバーの /sw-core.js を読み込めていないかもしれません)');
        return reg;
    }
    async function ensureSubscription() {
        const r = await getReg();
        let sub = await r.pushManager.getSubscription();
        if (sub) return sub;
        const b = base();
        if (!b) throw new Error('認証サーバーのURLが分かりません');
        const kr = await withTimeout(fetch(b + '/push/key'), 25000, '認証サーバーが応答しません');
        if (!kr.ok) throw new Error('通知の鍵を取得できません(HTTP ' + kr.status + ')');
        const k = await kr.json();
        if (!k || !k.publicKey) throw new Error('通知の鍵が空です');
        return await withTimeout(r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64(k.publicKey) }), 25000, '端末の登録が終わりません');
    }
    async function dropSubscription() {
        synced = '';
        try {
            const r = await getReg();
            const sub = await r.pushManager.getSubscription();
            if (!sub) return;
            try { await post('/push/unsubscribe', { endpoint: sub.endpoint }); } catch (e) {}
            await sub.unsubscribe();
        } catch (e) {}
    }

    // どこで止まっているかを調べる(sw.js・認証サーバー・通知の鍵)。log(1行)で経過を出す
    async function probe(log) {
        const b = base();
        const one = async (label, url, hint) => {
            try {
                const r = await withTimeout(fetch(url, { cache: 'no-store' }), 20000, '応答がありません(認証サーバーが眠っているかもしれません)');
                return label + ': ' + (r.ok ? 'OK' : 'エラー(HTTP ' + r.status + ')' + (hint || ''));
            } catch (e) { return label + ': つながりません(' + short(e) + ')'; }
        };
        const res = await Promise.all([
            one('このサイトの sw.js', 'sw.js', ' ← 各ページのフォルダに sw.js を置いてください'),
            b ? one('認証サーバーの /sw-core.js', b + '/sw-core.js', ' ← 認証サーバーを更新してください') : Promise.resolve('認証サーバー: URLが分かりません'),
            b ? one('認証サーバーの通知の鍵', b + '/push/key', ' ← 認証サーバーを更新してください') : Promise.resolve('')
        ]);
        res.filter(Boolean).forEach(log);
    }

    // 許可がおりたあと、登録までを進める。成功したら true
    async function enable(log) {
        await probe(log);
        try {
            const sub = await ensureSubscription();
            if (!sub) throw new Error('登録できませんでした');
            log('この端末の登録: OK');
            synced = '';
            return true;
        } catch (e) { log('この端末の登録: 失敗(' + short(e) + ')'); return false; }
    }

    // 10秒ごとに、登録の状態を確かめる(ログインしたら登録・ログアウトしたら取り消し)
    async function tick() {
        if (busy || Notification.permission !== 'granted' || ls.get(KEY_OFF) === '1') return;
        busy = true;
        try {
            const b = base();
            if (!b) return;
            const r = await getReg();
            const cred = typeof gateCredentials === 'function' ? gateCredentials() : null;
            const cur = await r.pushManager.getSubscription();
            if (!cred) {
                if (synced && cur) { try { await post('/push/unsubscribe', { endpoint: cur.endpoint }); } catch (e) {} }
                synced = '';
                return;
            }
            if (Date.now() - failAt < 300000) return;
            const sub = cur || await ensureSubscription();
            if (!sub) return;
            const key = sub.endpoint + '|' + (cred.token ? 'p' : 'd');
            if (synced === key && Date.now() - syncedAt < 6 * 3600 * 1000) return;
            const res = await post('/push/subscribe', Object.assign({ siteId: window.APP_UNIQUE_ID, endpoint: sub.endpoint }, cred));
            if (res.ok) { synced = key; syncedAt = Date.now(); } else failAt = Date.now();
        } catch (e) { failAt = Date.now(); } finally { busy = false; }
    }

    // 設定の「新着動画のお知らせ」スイッチ
    function diagTo(lines) {
        const d = document.getElementById('pushToggleDiag');
        if (!d) return;
        d.textContent = lines.join('\n');
        d.classList.toggle('hidden', !lines.length);
    }
    function refreshToggle(keepDiag) {
        const cb = document.getElementById('notif-push');
        const desc = document.getElementById('pushToggleDesc');
        if (!cb || !desc) return;
        if (!keepDiag) diagTo([]);
        if (!supported) { cb.checked = false; cb.disabled = true; desc.textContent = 'この端末は、通知に対応していません(iPhoneは iOS 16.4 以降が必要です)'; return; }
        if (!standalone()) { cb.checked = false; cb.disabled = true; desc.textContent = 'ホーム画面に追加して、アプリから開くと使えます'; return; }
        cb.disabled = false;
        if (Notification.permission === 'denied') { cb.checked = false; desc.textContent = '通知が許可されていません。iPhoneの「設定」アプリ → このアプリ → 通知 で許可してください'; return; }
        cb.checked = Notification.permission === 'granted' && ls.get(KEY_OFF) !== '1';
        desc.textContent = '新しい動画が追加されたときに、お知らせします';
    }
    async function onToggle(on) {
        const cb = document.getElementById('notif-push');
        const desc = document.getElementById('pushToggleDesc');
        const lines = [];
        const log = (m) => { lines.push(m); diagTo(lines); };
        try {
            if (!on) { ls.set(KEY_OFF, '1'); await dropSubscription(); refreshToggle(); return; }
            ls.del(KEY_OFF);
            let p = Notification.permission;
            if (p === 'default') p = await Notification.requestPermission();   // ボタンを押した直後に呼ぶ(決まり)
            if (desc) desc.textContent = '準備しています…(最初は少し時間がかかります)';
            log('通知の許可: ' + (p === 'granted' ? 'OK' : p === 'denied' ? '許可されませんでした' : 'まだ選ばれていません'));
            if (p !== 'granted') { refreshToggle(true); return; }
            const done = await enable(log);
            if (!done) { if (cb) cb.checked = false; if (desc) desc.textContent = '通知をオンにできませんでした。下の経過を、教えてください'; return; }
            tick();
            refreshToggle(true);
            setTimeout(() => diagTo([]), 6000);
        } catch (e) {
            log('エラー: ' + short(e));
            if (cb) cb.checked = false;
            if (desc) desc.textContent = '通知をオンにできませんでした。下の経過を、教えてください';
        }
    }
    window.refreshPushToggle = () => refreshToggle(false);
    window.togglePushNotifications = onToggle;

    if (!supported || !standalone()) return;

    // 最初に開いたとき: 通知を許可するか聞く
    function maybePrompt() {
        if (!featureOn('push')) return;
        if (Notification.permission !== 'default' || ls.get(KEY_OFF) === '1') return;
        const lastLater = Number(ls.get(KEY_LATER) || 0);
        if (lastLater && Date.now() - lastLater < 7 * 86400000) return;
        const wrap = document.createElement('div');
        wrap.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.8);';
        const card = document.createElement('div');
        card.className = 'bg-brandSurface border border-brandBorder rounded-2xl text-center';
        card.style.cssText = 'width:100%;max-width:340px;padding:24px;';
        const t = document.createElement('p');
        t.className = 'text-base font-black text-brandText';
        t.textContent = '通知をオンにしますか?';
        const d = document.createElement('p');
        d.className = 'text-xs text-brandMuted';
        d.style.cssText = 'margin:10px 0 18px;line-height:1.7;white-space:pre-wrap;';
        d.textContent = '新しい動画が追加されたときに、お知らせします。「許可しない」を選ぶと、7日後にもう一度お聞きします。あとから、設定の「通知設定」でも変えられます。';
        const ok = document.createElement('button');
        ok.type = 'button';
        ok.className = 'bg-brandAccent text-black font-black rounded-xl';
        ok.style.cssText = 'display:block;width:100%;padding:12px;font-size:14px;margin-bottom:8px;';
        ok.textContent = '通知を許可する';
        const laterBtn = document.createElement('button');
        laterBtn.type = 'button';
        laterBtn.className = 'text-brandMuted font-bold';
        laterBtn.style.cssText = 'display:block;width:100%;padding:10px;font-size:12px;';
        laterBtn.textContent = '許可しない';
        ok.addEventListener('click', async () => {
            ok.disabled = true;
            let p = 'default';
            try { p = await Notification.requestPermission(); } catch (e) {}   // ボタンを押した直後に呼ぶ(決まり)
            if (p === 'granted') {
                ls.del(KEY_OFF);
                t.textContent = '準備しています…';
                d.textContent = '最初は少し時間がかかります。';
                const lines = [];
                const okAll = await enable((m) => { lines.push(m); d.textContent = lines.join('\n'); });
                if (okAll) { wrap.remove(); tick(); return; }
                t.textContent = '通知をオンにできませんでした';
                ok.style.display = 'none';
                laterBtn.textContent = '閉じる';
                return;
            }
            if (p === 'default') ls.set(KEY_LATER, String(Date.now()));
            wrap.remove();
        });
        laterBtn.addEventListener('click', () => { ls.set(KEY_LATER, String(Date.now())); wrap.remove(); });
        card.append(t, d, ok, laterBtn);
        wrap.appendChild(card);
        document.body.appendChild(wrap);
    }

    const boot = () => {
        maybePrompt();                       // 開いた瞬間に、許可の確認を出す(sw.js の準備を待たない。失敗したときの理由は、画面に出る)
        getReg().catch(() => {}).then(tick);
        setInterval(tick, 10000);
        document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') tick(); });
    };
    if (document.readyState !== 'loading') boot(); else document.addEventListener('DOMContentLoaded', boot);
})();
// ---- ホーム画面アイコンの先読み ----
// 「ホーム画面に追加」するときに、アイコンの読み込みが遅いのは、認証サーバーが眠っているため。
// ページを開いたときに、先にアイコンを取りに行って、サーバーを起こしておく(端末にも覚えさせる)。
// ===== 機能のON/OFF(gvn-org-setting の featureConfig/{siteId}) =====
var featureOffCache = null;
var FEATURE_CSS = {
    comments: 'div:has(> #commentList)',
    reactions: 'div:has(> #reactionBar)',
    favorites: '#favoriteBtn,[onclick*="openFavoritesModal"]',
    watchLater: '#saveBtn,[onclick*="openSavesModal"]',
    share: 'button[onclick="shareVideo()"],#rangeBox',
    download: '#downloadBtn',
    stats: '#statsLine',
    related: '#relatedBox',
    random: '#randomBtn',
    history: '[onclick*="openHistoryModal"],div.h-11:has(#config-recordHistory)',
    autoNext: 'div.h-11:has(#config-autoNext)',
    longPress: '#speedIndicator',
    tools: '#toolsBtn,#toolsMenu,h3:has(+ div #sleepChipsS),div.mb-8:has(#sleepChipsS)',
    pip: '#pipBtn',
    airplay: '#airplayBtn',
    theater: '#theaterBtn',
    flyMarks: '#flyMarks',
    externalLinks: '#externalLinksContainer',
    push: '#pushToggleItem'
};
function featureCacheKey() { return 'feature_off_' + window.APP_UNIQUE_ID; }
function featureOff() {
    if (!featureOffCache) {
        try { featureOffCache = JSON.parse(localStorage.getItem(featureCacheKey()) || '[]'); } catch (e) {}
        if (!Array.isArray(featureOffCache)) featureOffCache = [];
    }
    return featureOffCache;
}
function featureOn(key) { return featureOff().indexOf(key) === -1; }
function applyFeatures() {
    let el = document.getElementById('featureStyle');
    if (!el) { el = document.createElement('style'); el.id = 'featureStyle'; document.head.appendChild(el); }
    // :has が使えない環境でも他の指定が無効にならないよう、1件ずつ書く
    el.textContent = featureOff().filter((k) => FEATURE_CSS[k])
        .map((k) => FEATURE_CSS[k].split(',').map((x) => x + '{display:none !important}').join('')).join('');
}
async function loadFeatures() {
    applyFeatures();
    try {
        const res = await fetch('https://firestore.googleapis.com/v1/projects/gvn-org-setting/databases/(default)/documents/featureConfig/' + encodeURIComponent(window.APP_UNIQUE_ID), { cache: 'no-store' });
        if (!res.ok && res.status !== 404) return; // 読めないときは前回の内容のまま
        const json = res.ok ? await res.json() : {};
        const list = (json.fields && json.fields.off && json.fields.off.arrayValue && json.fields.off.arrayValue.values) || [];
        featureOffCache = list.map((v) => v.stringValue).filter(Boolean);
        try { localStorage.setItem(featureCacheKey(), JSON.stringify(featureOffCache)); } catch (e) {}
        applyFeatures();
    } catch (e) {}
}

// 画像・サムネの長押し保存(「写真に追加」のメニュー)を出さない。ダウンロードボタンの機能とは別
(function blockImageSave() {
    try {
        const st = document.createElement('style');
        st.id = 'noImageSaveStyle';
        st.textContent = 'img,canvas,[style*="background-image"]{-webkit-touch-callout:none !important;-webkit-user-select:none !important;user-select:none !important;-webkit-user-drag:none !important}';
        document.head.appendChild(st);
        const isImg = (t) => t && t.closest && t.closest('img,canvas,[style*="background-image"]');
        document.addEventListener('contextmenu', (e) => { if (isImg(e.target)) e.preventDefault(); }, true);
        document.addEventListener('dragstart', (e) => { if (isImg(e.target)) e.preventDefault(); }, true);
    } catch (e) {}
})();

(function warmAppIcon() {
    if (navigator.standalone === true) return;   // すでにホーム画面から開いているときは、要らない
    setTimeout(() => {
        try {
            const b = typeof trackBase === 'function' ? trackBase() : '';
            if (b) fetch(b + '/app-icon/apple-touch-icon.png', { mode: 'no-cors', cache: 'force-cache' }).catch(() => {});
        } catch (e) {}
    }, 2500);
})();

if (document.readyState === 'complete') {
    initApp();
} else {
    window.addEventListener('load', initApp);
}
