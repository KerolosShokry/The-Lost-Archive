const output = document.getElementById('output');
const inputArea = document.getElementById('input-area');
const userInput = document.getElementById('user-input');

// رسائل الترحيب لشاشة الـ Booting الأولية
const messages = [
    "INITIALIZING ARCHAEOLOGICAL DATABASE...",
    "ESTABLISHING SECURE CONNECTION...",
    "WARNING: ENCRYPTED FILES DETECTED.",
    "SYSTEM READY."
];

// دالة فحص الذاكرة عند فتح الصفحة لمنع إعادة تسجيل الاسم
function checkSession() {
    const savedName = localStorage.getItem('agentName');
    
    if (savedName) {
        document.body.classList.add('bg-active');
        document.querySelector('.terminal-container').style.display = 'none';
        document.getElementById('menu-wrapper').style.display = 'flex';
    } else {
        typeMessage();
    }
}

let i = 0;
function typeMessage() {
    if (i < messages.length) {
        let p = document.createElement('p');
        p.textContent = "> " + messages[i];
        output.appendChild(p);
        i++;
        setTimeout(typeMessage, 400);
    } else {
        inputArea.style.display = 'block';
        userInput.focus();
    }
}

// التحكم في زر الـ Enter عند تسجيل الاسم والانتقال للمنيو
userInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        let name = userInput.value || "GUEST AGENT";
        
        // حفظ اسم الزائر في الذاكرة للـ Session فقط
        localStorage.setItem('agentName', name.toUpperCase());
        
        inputArea.style.display = 'none';
        
        let welcome = document.createElement('p');
        welcome.innerHTML = `<br>> ACCESS GRANTED...<br>> WELCOME, <strong>AGENT ${name.toUpperCase()}</strong>.`;
        output.appendChild(welcome);
        
        document.body.classList.add('bg-active');
        
        setTimeout(() => {
            document.querySelector('.terminal-container').style.display = 'none';
            document.getElementById('menu-wrapper').style.display = 'flex';
        }, 1500);
    }
});

// دالة التنقل الرئيسية بين الأقسام الأربعة
function navigate(section, element) {
    const content = document.getElementById('menu-content');
    
    document.querySelectorAll('.menu-btn').forEach(btn => btn.classList.remove('active'));
    if (element) {
        element.classList.add('active');
    } else {
        const targetBtn = document.querySelector(`button[onclick*="'${section}'"]`);
        if(targetBtn) targetBtn.classList.add('active');
    }

    if (section === 'home') {
        content.innerHTML = `
            <h2>> MAIN LOG</h2>
            <p>System status: NOMINAL.</p>
            <p>All database restoration modules are online.</p>
            <p>Ready to trace ruined Egyptian heritage.</p>
            <button onclick="localStorage.clear(); location.reload();" class="sub-btn" style="color: #ff3333; margin-top: 30px;">[!] LOGOUT / RESET TERMINAL</button>
        `;
    } 
    else if (section === 'archives') {
        content.innerHTML = `
            <h2>> LOST ARCHIVES DATABASE</h2>
            <p>Select a corrupted file to decrypt:</p>
            <div class="sub-menu">
                <button class="sub-btn" onclick="showArtifact('pharos')">[FILE_01]: Pharos Lighthouse</button>
                <button class="sub-btn" onclick="showArtifact('library')">[FILE_02]: Great Library</button>
                <button class="sub-btn" onclick="showArtifact('pyramid')">[FILE_03]: Pyramid of Radjedef</button>
            </div>
            <div id="artifact-details" style="margin-top: 20px; border-top: 1px dashed #18f417; padding-top: 15px;">
                <p class="blink-text">Awaiting file selection...</p>
            </div>
        `;
    }
    else if (section === 'map') {
        content.innerHTML = `
            <h2>> THE LOST MAP: EGYPT SECTOR</h2>
            <p>Scanning geographical anomalies...</p>
            <div class="radar-container">
                <div class="radar-grid"></div>
                <div class="radar-sweep"></div>
                <div class="map-marker" style="top: 20%; left: 30%;" onclick="showArtifact('pharos');">
                    <span class="marker-label">LOC_01: PHAROS</span>
                </div>
                <div class="map-marker" style="top: 32%; left: 38%;" onclick="showArtifact('library');">
                    <span class="marker-label">LOC_02: ALEX_LIB</span>
                </div>
                <div class="map-marker" style="top: 65%; left: 55%;" onclick="showArtifact('pyramid');">
                    <span class="marker-label">LOC_03: RADJEDEF_PYR</span>
                </div>
            </div>
            <p style="margin-top: 10px;">> Click on any blinking marker to access data files.</p>
        `;
    }
    // التعديل السحري هنا: تثبيت اسمك أنت رسمياً في الـ Dossier ومستحيل يتغير
    else if (section === 'status') {
        content.innerHTML = `
            <h2>> ADMIN DOSSIER: KEROLOS SHOKRY</h2>
            <p style="color: #fff; margin-bottom: 15px;">CLASS: CYBER-ARCHAEOLOGIST // SYSTEM LEVEL: 21</p>
            
            <div class="stats-container">
                <div class="stat-row">
                    <span class="stat-name">PC Build & Repair</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 80%;"></div></div>
                    <span class="stat-val">8.0/10</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">HTML5</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 95%;"></div></div>
                    <span class="stat-val">9.5/10</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">CSS3</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 90%;"></div></div>
                    <span class="stat-val">9.0/10</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">JavaScript</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 85%;"></div></div>
                    <span class="stat-val">8.5/10</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">Python Base</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 75%;"></div></div>
                    <span class="stat-val">7.5/10</span>
                </div>
                <div class="stat-row">
                    <span class="stat-name">C++ Base</span>
                    <div class="stat-bar"><div class="stat-fill" style="width: 70%;"></div></div>
                    <span class="stat-val">7.0/10</span>
                </div>
            </div>

            <div style="margin-top: 20px; border-top: 1px dashed #18f417; padding-top: 10px; font-size: 0.9rem; line-height: 1.4;">
                <p><strong>UNLOCKED SYSTEM PERKS:</strong></p>
                <p>> <span style="color:#fff;">[Scrapper & Fixer]</span>: Advanced capability in PC Building and Troubleshooting hardware anomalies.</p>
                <p>> <span style="color:#fff;">[Polyglot Coder]</span>: Formidable foundation in multiple coding logic structures (JS, Python, C++).</p>
                <p>> <span style="color:#fff;">[The Lost Archive Designer]</span>: High perception in crafting retro-futuristic dark UI layouts using HTML5 & CSS3.</p>
            </div>
        `;
    }
}

function showArtifact(key) {
    if (key === 'pharos') {
        window.location.href = 'pharos.html';
    } 
    else if (key === 'library') {
        window.location.href = 'library.html';
    } 
    else if (key === 'pyramid') {
        window.location.href = 'RADJEDEF.html';
    }
}

// تشغيل الفحص الذكي أول ما الصفحة تفتح
checkSession();