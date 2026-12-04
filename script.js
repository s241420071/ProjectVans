
const GAMBAR_1_SK8HI = 'images/sk8hi.png';
const GAMBAR_2_OLDSKOOL = 'images/old.png';

let selectedPart = 'quarter';
let activeTab = 'color';

let customShoeState = {
    vamp: '#ffffff',
    quarter: '#ffffff',
    stripe: '#c8102e',
    laces: '#000000',
    binding: '#000000',
    foxing: '#ffffff',
    sole: '#d97706',
    tongue: '#ffffff'
};

let customPatterns = {
    vamp: false,
    quarter: true,
    stripe: false
};

function openProductModal(type) {
    const modal = document.getElementById('product-modal');
    const modalContent = document.getElementById('modal-content');

    modal.classList.remove('hidden');

    if (type === 'oldskool') {
        modalContent.innerHTML = `
            <div class="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div class="bg-black/50 rounded-2xl p-4 border border-neutral-800">
                    <img src="${GAMBAR_2_OLDSKOOL}" class="w-full h-auto rounded-xl object-cover" alt="Vans Old Skool">
                </div>

                <div class="space-y-4">
                    <span class="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">Low Cut Classic</span>
                    <h3 class="text-2xl font-black text-white">Vans Old Skool</h3>
                    <p class="text-xs text-neutral-300 leading-relaxed">
                        Kasut skate klasik ikonik dengan jalur Sidestripe khas Vans. Mempunyai pelapik kanvas dan kulit tahan lasak serta tapak luar Waffle getah yang mantap.
                    </p>
                    <div class="text-lg font-bold text-red-500">RM 279.00</div>

                    <div class="flex flex-wrap gap-2">
                        <button onclick="alert('Terima kasih! Produk telah dipilih.')" class="vans-red text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-red-700 transition">
                            Beli Sekarang
                        </button>
                        <button onclick="closeProductModal(); openProductModal('customs');" class="bg-neutral-800 text-neutral-200 font-semibold px-4 py-2 rounded-xl text-xs hover:bg-neutral-700 transition">
                            Customize Warna
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else if (type === 'sk8hi') {
        modalContent.innerHTML = `
            <div class="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div class="bg-black/50 rounded-2xl p-4 border border-neutral-800">
                    <img src="${GAMBAR_1_SK8HI}" class="w-full h-auto rounded-xl object-cover" alt="Vans Sk8-Hi">
                </div>

                <div class="space-y-4">
                    <span class="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">High Cut Legend</span>
                    <h3 class="text-2xl font-black text-white">Vans Sk8-Hi</h3>
                    <p class="text-xs text-neutral-300 leading-relaxed">
                        Kasut reka bentuk bercelah tinggi yang memberikan sokongan padu pada buku lali dengan kolar berspan dan gaya street-culture sebenar.
                    </p>
                    <div class="text-lg font-bold text-red-500">RM 329.00</div>

                    <button onclick="alert('Terima kasih! Produk telah dipilih.')" class="vans-red text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-red-700 transition">
                        Beli Sekarang
                    </button>
                </div>
            </div>
        `;
    } else if (type === 'customs') {
        renderCustomizerInterface();
    }
}

function closeProductModal() {
    document.getElementById('product-modal').classList.add('hidden');
}

function renderCustomizerInterface() {
    const modalContent = document.getElementById('modal-content');

    modalContent.innerHTML = `
        <div class="flex flex-col lg:flex-row min-h-[580px] bg-[#121212]">

            <div class="lg:w-7/12 p-6 flex flex-col justify-between bg-gradient-to-b from-[#18181b] to-[#0d0d0d] relative border-b lg:border-b-0 lg:border-r border-neutral-800">

                <div class="flex items-center justify-between">
                    <div>
                        <div class="flex items-center gap-2">
                            <span class="vans-red text-white font-vans text-xs px-2 py-0.5 rounded">CUSTOMS</span>
                            <h3 class="text-lg font-black text-white uppercase tracking-wide">Custom Old Skool</h3>
                        </div>
                        <p class="text-[11px] text-neutral-400 mt-0.5">RM 350.00 &bull; Replicate Your Unique Style</p>
                    </div>

                    <button onclick="resetCustomColors()" class="text-xs text-neutral-400 hover:text-white bg-neutral-800/80 px-3 py-1.5 rounded-lg border border-neutral-700 transition flex items-center gap-1.5">
                        <i class="fa-solid fa-rotate-left"></i>
                        Reset
                    </button>
                </div>

                <div class="relative w-full aspect-[16/10] my-4 flex items-center justify-center bg-neutral-950/60 rounded-2xl border border-neutral-800/80 p-4 shadow-inner overflow-hidden">

                    <svg id="custom-shoe-svg" class="w-full h-full max-h-[340px]" viewBox="0 0 800 450" fill="none" xmlns="http://www.w3.org/2000/svg">

                        <defs>
                            <pattern id="checker-pattern" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                                <rect width="24" height="24" fill="#ffffff"/>
                                <rect width="12" height="12" fill="#000000"/>
                                <rect x="12" y="12" width="12" height="12" fill="#000000"/>
                            </pattern>

                            <filter id="shoe-shadow">
                                <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#000000" flood-opacity="0.65"/>
                            </filter>
                        </defs>

                        <g filter="url(#shoe-shadow)">

                            <path id="part-sole" d="M 90 350 C 130 355, 660 352, 700 325 C 708 320, 708 285, 698 275 C 670 270, 100 270, 90 278 C 82 288, 82 342, 90 350 Z" fill="${customShoeState.sole}" stroke="#111" stroke-width="4" onclick="selectShoePart('sole')" style="cursor:pointer"/>

                            <path id="part-foxing" d="M 90 342 C 130 346, 660 344, 698 320 C 704 315, 704 282, 695 275 C 670 270, 100 270, 90 278 C 84 286, 84 336, 90 342 Z" fill="${customShoeState.foxing}" stroke="#18181b" stroke-width="3" onclick="selectShoePart('foxing')" style="cursor:pointer"/>

                            <path d="M 90 286 C 130 286, 660 284, 698 278" stroke="#18181b" stroke-width="3.5"/>

                            <path id="part-quarter" d="M 220 220 C 260 200, 480 100, 495 95 C 510 90, 520 108, 510 130 C 480 155, 450 175, 435 188 C 520 188, 640 155, 675 155 C 695 170, 700 220, 695 275 C 610 275, 230 275, 220 278 Z" fill="${customPatterns.quarter ? 'url(#checker-pattern)' : customShoeState.quarter}" stroke="#111" stroke-width="4" onclick="selectShoePart('quarter')" style="cursor:pointer"/>

                            <path id="part-vamp" d="M 90 278 C 110 260, 240 220, 260 210 C 245 238, 205 275, 195 278 Z" fill="${customPatterns.vamp ? 'url(#checker-pattern)' : customShoeState.vamp}" stroke="#111" stroke-width="4" onclick="selectShoePart('vamp')" style="cursor:pointer"/>

                            <path d="M 605 275 C 612 200, 660 162, 675 155 C 695 170, 700 220, 695 275 Z" fill="${customShoeState.vamp}" stroke="#111" stroke-width="3.5"/>

                            <path id="part-stripe" d="M 260 210 C 300 198, 390 185, 460 210 C 520 228, 600 220, 675 155 C 665 175, 590 248, 480 242 C 400 238, 310 242, 260 210 Z" fill="${customPatterns.stripe ? 'url(#checker-pattern)' : customShoeState.stripe}" stroke="#111" stroke-width="3.5" onclick="selectShoePart('stripe')" style="cursor:pointer"/>

                            <path d="M 260 210 L 495 95 C 508 90, 518 105, 508 128 L 280 238 Z" fill="${customShoeState.vamp}" stroke="#111" stroke-width="3.5"/>

                            <path id="part-binding" d="M 490 85 C 500 68, 522 75, 515 95" fill="${customShoeState.binding}" stroke="#111" stroke-width="3" onclick="selectShoePart('binding')" style="cursor:pointer"/>

                            <g id="part-laces" onclick="selectShoePart('laces')" style="cursor:pointer">
                                <path d="M 270 210 C 282 198, 305 186, 312 196 M 300 190 C 312 178, 335 166, 342 176 M 330 170 C 342 158, 365 146, 372 156 M 360 150 C 372 138, 395 126, 402 136 M 390 130 C 402 118, 425 106, 432 116 M 420 110 C 432 98, 455 86, 462 96 M 450 90 C 462 78, 485 68, 492 78" stroke="${customShoeState.laces}" stroke-width="11" stroke-linecap="round"/>

                                <path d="M 270 210 C 282 198, 305 186, 312 196 M 300 190 C 312 178, 335 166, 342 176 M 330 170 C 342 158, 365 146, 372 156 M 360 150 C 372 138, 395 126, 402 136 M 390 130 C 402 118, 425 106, 432 116 M 420 110 C 432 98, 455 86, 462 96 M 450 90 C 462 78, 485 68, 492 78" stroke="#111113" stroke-width="2" stroke-linecap="round"/>

                                <circle cx="276" cy="206" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="306" cy="186" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="336" cy="166" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="366" cy="146" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="396" cy="126" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="426" cy="106" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                                <circle cx="456" cy="86" r="5.5" fill="#e5e7eb" stroke="#111" stroke-width="2"/>
                            </g>
                        </g>
                    </svg>
                </div>

                <div class="flex items-center justify-between text-xs text-neutral-400 pt-2 border-t border-neutral-800">
                    <span class="flex items-center gap-1.5">
                        <i class="fa-solid fa-hand-pointer text-red-500"></i>
                        Klik bahagian kasut untuk menukar warna
                    </span>
                    <span class="font-bold text-neutral-200">
                        Bahagian Aktif:
                        <span id="active-part-name" class="text-red-500 uppercase">Quarter</span>
                    </span>
                </div>
            </div>

            <div class="lg:w-5/12 p-6 flex flex-col justify-between bg-[#141414] custom-scrollbar overflow-y-auto">
                <div class="space-y-5">

                    <div class="flex border-b border-neutral-800">
                        <button id="nav-tab-color" onclick="switchCustomTab('color')" class="pb-3 px-4 font-bold text-xs tracking-wider border-b-2 border-red-600 text-white flex items-center gap-2">
                            <i class="fa-solid fa-palette text-red-500"></i>
                            COLOR
                        </button>

                        <button id="nav-tab-material" onclick="switchCustomTab('material')" class="pb-3 px-4 font-bold text-xs tracking-wider text-neutral-400 border-b-2 border-transparent flex items-center gap-2">
                            <i class="fa-solid fa-layer-group"></i>
                            MATERIAL
                        </button>
                    </div>

                    <div class="space-y-1.5">
                        <label class="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">Bahagian Kasut</label>

                        <div class="relative">
                            <select id="part-select-dropdown" onchange="selectShoePart(this.value)" class="w-full bg-neutral-900 text-white font-bold text-xs rounded-xl px-4 py-3 border border-neutral-700 appearance-none focus:outline-none focus:border-red-600 cursor-pointer">
                                <option value="vamp">Vamp (Front Suede)</option>
                                <option value="quarter" selected>Quarter (Side Canvas)</option>
                                <option value="stripe">Sidestripe (Jazz Stripe)</option>
                                <option value="laces">Laces (Tali Kasut)</option>
                                <option value="binding">Binding / Collar Trim</option>
                                <option value="foxing">Foxing / Midsole Rubber</option>
                                <option value="sole">Outsole Bottom</option>
                            </select>

                            <i class="fa-solid fa-chevron-down absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 text-xs pointer-events-none"></i>
                        </div>
                    </div>

                    <div id="custom-panel-content" class="space-y-4">
                        <div class="flex items-center justify-between">
                            <span class="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">Palette & Corak Ikonik</span>
                            <span id="selected-color-name" class="text-xs font-bold text-red-500">Checkerboard Black/White</span>
                        </div>

                        <div class="grid grid-cols-4 sm:grid-cols-5 gap-3 pt-1">
                            <button onclick="applyPatternTile('checker')" class="aspect-square rounded-xl border-2 border-red-600 p-0.5" title="Classic Checkerboard">
                                <div class="w-full h-full rounded-lg vans-checkerboard overflow-hidden flex items-end justify-end p-1">
                                    <i class="fa-solid fa-circle-check text-red-600 text-xs bg-white rounded-full"></i>
                                </div>
                            </button>

                            <button onclick="applyColorTile('#000000','True Black')" class="aspect-square rounded-xl bg-[#000000] border-2 border-neutral-700 hover:border-red-500" title="True Black"></button>
                            <button onclick="applyColorTile('#ffffff','True White')" class="aspect-square rounded-xl bg-[#ffffff] border-2 border-neutral-700 hover:border-red-500" title="True White"></button>
                            <button onclick="applyColorTile('#c8102e','Vans Racing Red')" class="aspect-square rounded-xl bg-[#c8102e] border-2 border-neutral-700 hover:border-red-500" title="Vans Racing Red"></button>
                            <button onclick="applyColorTile('#1e3a8a','Navy Blue')" class="aspect-square rounded-xl bg-[#1e3a8a] border-2 border-neutral-700 hover:border-red-500" title="Navy Blue"></button>
                            <button onclick="applyColorTile('#065f46','Forest Green')" class="aspect-square rounded-xl bg-[#065f46] border-2 border-neutral-700 hover:border-red-500" title="Forest Green"></button>
                            <button onclick="applyColorTile('#d97706','Mustard Gold')" class="aspect-square rounded-xl bg-[#d97706] border-2 border-neutral-700 hover:border-red-500" title="Mustard Gold"></button>
                            <button onclick="applyColorTile('#6d28d9','Electric Purple')" class="aspect-square rounded-xl bg-[#6d28d9] border-2 border-neutral-700 hover:border-red-500" title="Electric Purple"></button>
                            <button onclick="applyColorTile('#db2777','Hot Pink')" class="aspect-square rounded-xl bg-[#db2777] border-2 border-neutral-700 hover:border-red-500" title="Hot Pink"></button>
                            <button onclick="applyColorTile('#4b5563','Cool Grey')" class="aspect-square rounded-xl bg-[#4b5563] border-2 border-neutral-700 hover:border-red-500" title="Cool Grey"></button>
                        </div>

                        <div class="bg-neutral-900/80 p-3.5 rounded-xl border border-neutral-800 space-y-2 mt-4">
                            <span class="text-[11px] font-bold text-neutral-300 block">Pilihan Bahan</span>

                            <div class="grid grid-cols-2 gap-2 text-xs">
                                <button onclick="applyMaterial('Heavy Canvas')" id="material-canvas" class="bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-semibold py-2 px-3 rounded-lg text-left flex items-center justify-between">
                                    <span>Heavy Canvas</span>
                                    <i class="fa-solid fa-check text-red-500 text-xs"></i>
                                </button>

                                <button onclick="applyMaterial('Suede Leather')" id="material-suede" class="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 font-semibold py-2 px-3 rounded-lg text-left">
                                    <span>Suede Leather</span>
                                </button>
                            </div>

                            <p id="material-selected" class="text-[10px] text-neutral-500">Material dipilih: Heavy Canvas</p>
                        </div>
                    </div>
                </div>

                <div class="pt-6 border-t border-neutral-800 space-y-3 mt-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <span class="text-[10px] text-neutral-400 block uppercase font-bold">Jumlah Keseluruhan</span>
                            <span class="text-xl font-black text-white">RM 350.00</span>
                        </div>

                        <span class="text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 border border-emerald-800/80 px-2.5 py-1 rounded-full">
                            <i class="fa-solid fa-truck-fast mr-1"></i>
                            Penghantaran Percuma
                        </span>
                    </div>

                    <button onclick="addToCart()" class="w-full vans-red hover:bg-red-700 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-red-900/40">
                        <i class="fa-solid fa-cart-shopping"></i>
                        <span>TAMBAH KE TROLI</span>
                    </button>
                </div>
            </div>
        </div>
    `;

    selectShoePart('quarter');
}

function switchCustomTab(tab) {
    activeTab = tab;

    const tabColor = document.getElementById('nav-tab-color');
    const tabMat = document.getElementById('nav-tab-material');

    if (tab === 'color') {
        tabColor.className = 'pb-3 px-4 font-bold text-xs tracking-wider border-b-2 border-red-600 text-white flex items-center gap-2';
        tabMat.className = 'pb-3 px-4 font-bold text-xs tracking-wider text-neutral-400 border-b-2 border-transparent flex items-center gap-2';
    } else {
        tabMat.className = 'pb-3 px-4 font-bold text-xs tracking-wider border-b-2 border-red-600 text-white flex items-center gap-2';
        tabColor.className = 'pb-3 px-4 font-bold text-xs tracking-wider text-neutral-400 border-b-2 border-transparent flex items-center gap-2';
    }
}

function selectShoePart(part) {
    selectedPart = part;

    const dropdown = document.getElementById('part-select-dropdown');
    if (dropdown) dropdown.value = part;

    const nameDisplay = document.getElementById('active-part-name');
    if (nameDisplay) nameDisplay.innerText = part;

    const colorName = document.getElementById('selected-color-name');

    if (colorName) {
        if (customPatterns[part]) {
            colorName.innerText = 'Checkerboard Black/White';
        } else {
            colorName.innerText = customShoeState[part] || 'Selected';
        }
    }
}

function applyColorTile(hex, colorName) {
    customShoeState[selectedPart] = hex;
    customPatterns[selectedPart] = false;

    const el = document.getElementById(`part-${selectedPart}`);

    if (el) {
        if (selectedPart === 'laces') {
            el.querySelectorAll('path').forEach(path => {
                path.setAttribute('stroke', hex);
            });
        } else {
            el.setAttribute('fill', hex);
        }
    }

    const nameEl = document.getElementById('selected-color-name');
    if (nameEl) nameEl.innerText = colorName;
}

function applyPatternTile(patternType) {
    if (!['vamp', 'quarter', 'stripe'].includes(selectedPart)) {
        alert('Corak Checkerboard hanya tersedia untuk bahagian Vamp, Quarter dan Sidestripe.');
        return;
    }

    customPatterns[selectedPart] = true;

    const el = document.getElementById(`part-${selectedPart}`);

    if (el) {
        el.setAttribute('fill', 'url(#checker-pattern)');
    }

    const nameEl = document.getElementById('selected-color-name');
    if (nameEl) nameEl.innerText = 'Checkerboard Black/White';
}

function applyMaterial(material) {
    const canvasBtn = document.getElementById('material-canvas');
    const suedeBtn = document.getElementById('material-suede');
    const selectedText = document.getElementById('material-selected');

    if (material === 'Heavy Canvas') {
        canvasBtn.className = 'bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-semibold py-2 px-3 rounded-lg text-left flex items-center justify-between';
        canvasBtn.innerHTML = '<span>Heavy Canvas</span><i class="fa-solid fa-check text-red-500 text-xs"></i>';

        suedeBtn.className = 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 font-semibold py-2 px-3 rounded-lg text-left';
        suedeBtn.innerHTML = '<span>Suede Leather</span>';
    } else {
        suedeBtn.className = 'bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-semibold py-2 px-3 rounded-lg text-left flex items-center justify-between';
        suedeBtn.innerHTML = '<span>Suede Leather</span><i class="fa-solid fa-check text-red-500 text-xs"></i>';

        canvasBtn.className = 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 font-semibold py-2 px-3 rounded-lg text-left';
        canvasBtn.innerHTML = '<span>Heavy Canvas</span>';
    }

    selectedText.innerText = 'Material dipilih: ' + material;
}

function resetCustomColors() {
    customShoeState = {
        vamp: '#ffffff',
        quarter: '#ffffff',
        stripe: '#c8102e',
        laces: '#000000',
        binding: '#000000',
        foxing: '#ffffff',
        sole: '#d97706',
        tongue: '#ffffff'
    };

    customPatterns = {
        vamp: false,
        quarter: true,
        stripe: false
    };

    renderCustomizerInterface();
}

function addToCart() {
    alert(
        'Terima kasih!\n\n' +
        'Custom Old Skool telah ditambah ke troli.\n\n' +
        'Harga: RM 350.00'
    );

    closeProductModal();
}

document.getElementById('product-modal').addEventListener('click', function(event) {
    if (event.target === this) {
        closeProductModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeProductModal();
    }
});

const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = document.getElementById('musicIcon');
const musicStatus = document.getElementById('musicStatus');
const muteToggle = document.getElementById('muteToggle');
const muteIcon = document.getElementById('muteIcon');
const musicVolume = document.getElementById('musicVolume');

bgMusic.volume = 0.35;

function updateMusicButton() {
    if (bgMusic.paused) {
        musicIcon.className = 'fa-solid fa-play';
        musicStatus.innerText = 'Tekan untuk mainkan';
        musicToggle.classList.remove('music-playing');
    } else {
        musicIcon.className = 'fa-solid fa-pause';
        musicStatus.innerText = 'Now Playing';
        musicToggle.classList.add('music-playing');
    }
}

musicToggle.addEventListener('click', async function() {
    if (bgMusic.paused) {
        try {
            await bgMusic.play();
        } catch (error) {
            musicStatus.innerText = 'Fail muzik tidak dijumpai';
            console.error('Audio playback error:', error);
        }
    } else {
        bgMusic.pause();
    }

    updateMusicButton();
});

muteToggle.addEventListener('click', function() {
    bgMusic.muted = !bgMusic.muted;

    muteIcon.className = bgMusic.muted
        ? 'fa-solid fa-volume-xmark'
        : 'fa-solid fa-volume-high';
});

musicVolume.addEventListener('input', function() {
    bgMusic.volume = Number(this.value);
    bgMusic.muted = bgMusic.volume === 0;

    muteIcon.className = bgMusic.muted
        ? 'fa-solid fa-volume-xmark'
        : 'fa-solid fa-volume-high';
});

bgMusic.addEventListener('play', updateMusicButton);
bgMusic.addEventListener('pause', updateMusicButton);

bgMusic.addEventListener('error', function() {
    musicStatus.innerText = 'Fail muzik tidak dijumpai';
    updateMusicButton();
});

window.addEventListener('load', async function() {
    try {
        await bgMusic.play();
    } catch (error) {
        musicStatus.innerText = 'Tekan Play untuk muzik';
        updateMusicButton();
    }
});
