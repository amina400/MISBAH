


// ============================================
// MISBAH | ISLAMIC COMPANION
// Premium Digital Tasbih
// Auto Save + Progress + Daily History
// Individual Zikr History
// ============================================


// TODAY'S DATE

const dateElement = document.getElementById("date");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}


// ============================================
// ZIKR DATA
// ============================================

const zikrList = [
    "سُبْحَانَ اللَّهِ",
    "الْحَمْدُ لِلَّهِ",
    "اللَّهُ أَكْبَرُ",
    "أَسْتَغْفِرُ اللَّهَ",
    "لَا إِلَٰهَ إِلَّا اللَّهُ"
];


// ============================================
// DATE HELPERS
// ============================================

function getTodayKey() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function formatHistoryDate(dateKey) {
    if (dateKey === getTodayKey()) return "Today";

    const date = new Date(dateKey + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}


// ============================================
// DIGITAL TASBIH
// ============================================

function openTasbih() {

    const oldPage = document.getElementById("tasbihPage");

    if (oldPage) oldPage.remove();


    // LOAD SAVED DATA

    let count = Number(localStorage.getItem("misbahCount")) || 0;

    let target = Number(localStorage.getItem("misbahTarget") || 33);

    let savedDhikr =
        localStorage.getItem("misbahDhikr") ||
        zikrList[0];

    let totalCount = Number(localStorage.getItem("misbahTotal"));

    if (!Number.isFinite(totalCount)) {
        totalCount = count;
    }


    // DAILY HISTORY

    let history = {};

    try {
        history = JSON.parse(
            localStorage.getItem("misbahHistory") || "{}"
        );
    } catch (error) {
        history = {};
    }


    // INDIVIDUAL ZIKR TOTALS

    let zikrTotals = {};

    try {
        zikrTotals = JSON.parse(
            localStorage.getItem("misbahZikrTotals") || "{}"
        );
    } catch (error) {
        zikrTotals = {};
    }


    // INDIVIDUAL DAILY ZIKR HISTORY

    let zikrDailyHistory = {};

    try {
        zikrDailyHistory = JSON.parse(
            localStorage.getItem("misbahZikrDailyHistory") || "{}"
        );
    } catch (error) {
        zikrDailyHistory = {};
    }


    // Ensure every Zikr has a saved total

    zikrList.forEach(zikr => {
        if (!Number.isFinite(Number(zikrTotals[zikr]))) {
            zikrTotals[zikr] = 0;
        }
    });


    const today = getTodayKey();

    if (!history[today]) {
        history[today] = 0;
    }

    if (!zikrDailyHistory[today]) {
        zikrDailyHistory[today] = {};
    }


    // ============================================
    // SAVE ALL DATA
    // ============================================

    function saveAllData() {

        localStorage.setItem("misbahCount", count);
        localStorage.setItem("misbahTarget", target);
        localStorage.setItem("misbahTotal", totalCount);

        localStorage.setItem(
            "misbahHistory",
            JSON.stringify(history)
        );

        localStorage.setItem(
            "misbahZikrTotals",
            JSON.stringify(zikrTotals)
        );

        localStorage.setItem(
            "misbahZikrDailyHistory",
            JSON.stringify(zikrDailyHistory)
        );
    }


    // ============================================
    // CREATE TASBIH PAGE
    // ============================================

    const tasbihPage = document.createElement("div");

    tasbihPage.id = "tasbihPage";

    tasbihPage.style.cssText = `
        position:fixed;
        inset:0;
        z-index:9999;
        overflow-y:auto;
        background:linear-gradient(
            180deg,
            #fffefa 0%,
            #f8f4e9 55%,
            #f1ead9 100%
        );
        padding:22px 18px 45px;
        font-family:Arial,sans-serif;
        color:#222222;
        text-align:center;
        box-sizing:border-box;
    `;


    tasbihPage.innerHTML = `

        <button id="backHome" style="
            display:block;
            padding:11px 18px;
            border:1px solid #e5d5b0;
            border-radius:12px;
            background:#fffefa;
            color:#222222;
            font-weight:bold;
            cursor:pointer;
            margin-bottom:28px;
        ">← Back to Home</button>


        <div style="
            font-size:13px;
            letter-spacing:4px;
            color:#a17b35;
            font-weight:bold;
        ">MISBAH</div>


        <h1 style="
            font-size:27px;
            margin:10px 0 5px;
            color:#222222;
        ">Digital Tasbih</h1>


        <p style="
            color:#555555;
            font-size:13px;
            margin-bottom:25px;
        ">Remember Allah, always.</p>


        <!-- MAIN TASBIH CARD -->

        <div style="
            background:linear-gradient(145deg,#fffefa,#f8f1e2);
            border:1px solid #e5d5b0;
            border-radius:25px;
            padding:25px 17px;
            box-shadow:0 8px 25px rgba(168,138,74,.10);
        ">


            <select id="dhikrSelect" style="
                width:100%;
                padding:14px;
                border-radius:12px;
                border:1px solid #e5d5b0;
                background:#fffefa;
                color:#222222;
                font-size:15px;
                outline:none;
            ">

                <option value="سُبْحَانَ اللَّهِ">سُبْحَانَ اللَّهِ</option>

                <option value="الْحَمْدُ لِلَّهِ">الْحَمْدُ لِلَّهِ</option>

                <option value="اللَّهُ أَكْبَرُ">اللَّهُ أَكْبَرُ</option>

                <option value="أَسْتَغْفِرُ اللَّهَ">أَسْتَغْفِرُ اللَّهَ</option>

                <option value="لَا إِلَٰهَ إِلَّا اللَّهُ">لَا إِلَٰهَ إِلَّا اللَّهُ</option>

            </select>


            <div id="arabicDhikr" style="
                font-size:29px;
                margin:28px 0 20px;
                color:#222222;
                line-height:1.9;
            "></div>


            <div id="counter" style="
                font-size:65px;
                font-weight:bold;
                color:#222222;
                margin:10px 0 0;
            ">${count}</div>


            <p style="
                font-size:13px;
                color:#555555;
                margin:5px 0 15px;
            ">Your Zikr Count</p>


            <!-- PROGRESS RING -->

            <div style="
                width:155px;
                height:155px;
                margin:10px auto 22px;
                position:relative;
            ">

                <svg width="155" height="155" viewBox="0 0 120 120">

                    <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#e9dfc9"
                        stroke-width="8"
                    />

                    <circle
                        id="progressCircle"
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="#bd9853"
                        stroke-width="8"
                        stroke-linecap="round"
                        stroke-dasharray="326.73"
                        stroke-dashoffset="326.73"
                        transform="rotate(-90 60 60)"
                        style="transition:stroke-dashoffset .4s ease;"
                    />

                </svg>


                <div style="
                    position:absolute;
                    inset:0;
                    display:flex;
                    flex-direction:column;
                    justify-content:center;
                    align-items:center;
                ">

                    <div id="progressPercent" style="
                        font-size:27px;
                        font-weight:bold;
                        color:#222222;
                    ">0%</div>

                    <div style="
                        font-size:11px;
                        color:#555555;
                        margin-top:4px;
                    ">Completed</div>

                </div>

            </div>


            <!-- TAP BUTTON -->

            <button id="tapButton" style="
                width:145px;
                height:145px;
                border-radius:50%;
                border:5px solid #e5d5b0;
                background:linear-gradient(145deg,#fffefa,#eadbb9);
                color:#222222;
                font-size:25px;
                font-weight:bold;
                cursor:pointer;
                box-shadow:0 8px 20px rgba(168,138,74,.18);
                margin:5px 0 20px;
            ">TAP</button>


            <!-- TARGET -->

            <div style="margin-top:15px;">

                <label style="
                    font-size:13px;
                    color:#222222;
                    font-weight:bold;
                ">Set Target</label>

                <br><br>

                <select id="targetSelect" style="
                    padding:12px 22px;
                    border-radius:10px;
                    border:1px solid #e5d5b0;
                    background:#fffefa;
                    color:#222222;
                    font-size:14px;
                ">

                    <option value="33">33</option>
                    <option value="100">100</option>
                    <option value="0">No Target</option>

                </select>

            </div>


            <button id="resetButton" style="
                margin-top:24px;
                padding:12px 27px;
                border:1px solid #e5d5b0;
                border-radius:12px;
                background:#f1e8d5;
                color:#222222;
                font-weight:bold;
                cursor:pointer;
            ">↻ Reset Counter</button>


            <p id="tasbihMessage" style="
                margin-top:20px;
                font-size:13px;
                color:#444444;
            ">Your progress is automatically saved.</p>

        </div>


        <!-- DAILY SUMMARY -->

        <div style="
            margin-top:22px;
            padding:22px 15px;
            background:linear-gradient(145deg,#fffefa,#f8f1e2);
            border:1px solid #e5d5b0;
            border-radius:22px;
            box-shadow:0 6px 18px rgba(168,138,74,.09);
        ">

            <h2 style="
                font-size:19px;
                color:#222222;
                margin:0 0 18px;
            ">Zikr Summary</h2>


            <div style="
                display:grid;
                grid-template-columns:1fr 1fr;
                gap:12px;
            ">

                <div style="
                    padding:18px 8px;
                    background:#fffefa;
                    border:1px solid #e9dfc9;
                    border-radius:15px;
                ">

                    <div style="font-size:12px;color:#555555;">
                        Today's Zikr
                    </div>

                    <div id="todayCount" style="
                        font-size:27px;
                        font-weight:bold;
                        color:#222222;
                        margin-top:8px;
                    ">0</div>

                </div>


                <div style="
                    padding:18px 8px;
                    background:#fffefa;
                    border:1px solid #e9dfc9;
                    border-radius:15px;
                ">

                    <div style="font-size:12px;color:#555555;">
                        Total Zikr
                    </div>

                    <div id="totalCount" style="
                        font-size:27px;
                        font-weight:bold;
                        color:#222222;
                        margin-top:8px;
                    ">0</div>

                </div>

            </div>

        </div>


        <!-- DAILY HISTORY -->

        <div style="
            margin-top:22px;
            padding:22px 16px;
            background:linear-gradient(145deg,#fffefa,#f8f1e2);
            border:1px solid #e5d5b0;
            border-radius:22px;
            box-shadow:0 6px 18px rgba(168,138,74,.09);
            text-align:left;
        ">

            <h2 style="
                text-align:center;
                font-size:19px;
                color:#222222;
                margin:0 0 20px;
            ">Daily Zikr History</h2>

            <div id="historyList"></div>

        </div>


        <!-- INDIVIDUAL ZIKR HISTORY -->

        <div style="
            margin-top:22px;
            padding:22px 16px;
            background:linear-gradient(145deg,#fffefa,#f8f1e2);
            border:1px solid #e5d5b0;
            border-radius:22px;
            box-shadow:0 6px 18px rgba(168,138,74,.09);
            text-align:left;
        ">

            <h2 style="
                text-align:center;
                font-size:19px;
                color:#222222;
                margin:0 0 8px;
            ">Individual Zikr History</h2>

            <p style="
                text-align:center;
                font-size:12px;
                color:#555555;
                margin:0 0 20px;
            ">Your total count for each Zikr</p>

            <div id="individualHistory"></div>

        </div>


        <p style="
            font-size:11px;
            color:#555555;
            margin-top:25px;
        ">MISBAH • Your Islamic Companion</p>

    `;


    document.body.appendChild(tasbihPage);


    // ============================================
    // ELEMENT REFERENCES
    // ============================================

    const dhikrSelect = document.getElementById("dhikrSelect");
    const targetSelect = document.getElementById("targetSelect");

    const counter = document.getElementById("counter");
    const arabicDhikr = document.getElementById("arabicDhikr");

    const message = document.getElementById("tasbihMessage");

    const progressCircle = document.getElementById("progressCircle");
    const progressPercent = document.getElementById("progressPercent");

    const circumference = 326.73;


    // RESTORE SELECTIONS

    if ([...dhikrSelect.options].some(option => option.value === savedDhikr)) {
        dhikrSelect.value = savedDhikr;
    }

    if ([...targetSelect.options].some(option => Number(option.value) === target)) {
        targetSelect.value = String(target);
    } else {
        target = 33;
        localStorage.setItem("misbahTarget", target);
        targetSelect.value = "33";
    }

    arabicDhikr.textContent = dhikrSelect.value;


    // ============================================
    // SAVE ALL DATA
    // ============================================

    function saveAllData() {

        localStorage.setItem("misbahCount", count);
        localStorage.setItem("misbahTarget", target);
        localStorage.setItem("misbahTotal", totalCount);

        localStorage.setItem(
            "misbahHistory",
            JSON.stringify(history)
        );

        localStorage.setItem(
            "misbahZikrTotals",
            JSON.stringify(zikrTotals)
        );

        localStorage.setItem(
            "misbahZikrDailyHistory",
            JSON.stringify(zikrDailyHistory)
        );
    }


    // ============================================
    // DAILY HISTORY DISPLAY
    // ============================================

    function renderHistory() {

        const historyList = document.getElementById("historyList");

        const dates = Object.keys(history).sort().reverse();

        if (dates.length === 0) {

            historyList.innerHTML = `
                <p style="text-align:center;color:#555555;font-size:13px;">
                    Your Zikr history will appear here.
                </p>
            `;

            return;
        }

        historyList.innerHTML = dates.map(date => `

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                padding:14px 12px;
                margin-bottom:9px;
                background:#fffefa;
                border:1px solid #e9dfc9;
                border-radius:13px;
            ">

                <div style="
                    font-size:13px;
                    color:#222222;
                    font-weight:600;
                ">${formatHistoryDate(date)}</div>

                <div style="
                    font-size:14px;
                    font-weight:bold;
                    color:#222222;
                ">${Number(history[date]).toLocaleString()} Zikr</div>

            </div>

        `).join("");

    }


    // ============================================
    // INDIVIDUAL ZIKR HISTORY DISPLAY
    // ============================================

    function renderIndividualHistory() {

        const container = document.getElementById("individualHistory");

        container.innerHTML = zikrList.map(zikr => {

            const total = Number(zikrTotals[zikr] || 0);

            const todayZikr = Number(
                (zikrDailyHistory[getTodayKey()] || {})[zikr] || 0
            );

            return `

                <div style="
                    padding:15px 12px;
                    margin-bottom:11px;
                    background:#fffefa;
                    border:1px solid #e9dfc9;
                    border-radius:14px;
                ">

                    <div style="
                        font-size:20px;
                        text-align:center;
                        color:#222222;
                        line-height:1.8;
                        margin-bottom:10px;
                    ">${zikr}</div>

                    <div style="
                        display:flex;
                        justify-content:space-between;
                        align-items:center;
                        gap:8px;
                    ">

                        <div style="font-size:12px;color:#555555;">
                            Today: <strong style="color:#222222;">
                                ${todayZikr.toLocaleString()}
                            </strong>
                        </div>

                        <div style="font-size:12px;color:#555555;">
                            Total: <strong style="color:#222222;">
                                ${total.toLocaleString()}
                            </strong>
                        </div>

                    </div>

                </div>

            `;

        }).join("");

    }


    // ============================================
    // UPDATE COUNTERS
    // ============================================

    function updateCounter() {

        counter.textContent = count.toLocaleString();

        const todayCount = Number(
            history[getTodayKey()] || 0
        );

        document.getElementById("todayCount").textContent =
            todayCount.toLocaleString();

        document.getElementById("totalCount").textContent =
            totalCount.toLocaleString();


        let percentage = 0;

        if (target > 0) {
            percentage = Math.min((count / target) * 100, 100);
        }

        progressPercent.textContent = Math.round(percentage) + "%";

        const offset =
            circumference - (percentage / 100) * circumference;

        progressCircle.style.strokeDashoffset = offset;


        if (target === 0) {

            message.textContent = "Your progress is automatically saved.";

        } else if (count >= target) {

            message.textContent = "Alhamdulillah! Target completed. 🌙";

        } else {

            message.textContent =
                `${target - count} more to reach your target.`;

        }


        saveAllData();
        renderHistory();
        renderIndividualHistory();

    }


    // INITIAL DISPLAY

    updateCounter();


    // ============================================
    // TAP BUTTON
    // ============================================

    document.getElementById("tapButton").addEventListener("click", function () {

        count++;

        const currentDate = getTodayKey();

        const selectedDhikr = dhikrSelect.value;

        // Update daily total
        history[currentDate] = Number(history[currentDate] || 0) + 1;

        // Update overall total
        totalCount++;

        // Update individual lifetime total
        zikrTotals[selectedDhikr] =
            Number(zikrTotals[selectedDhikr] || 0) + 1;

        // Update individual daily total
        if (!zikrDailyHistory[currentDate]) {
            zikrDailyHistory[currentDate] = {};
        }

        zikrDailyHistory[currentDate][selectedDhikr] =
            Number(zikrDailyHistory[currentDate][selectedDhikr] || 0) + 1;

        updateCounter();

    });


    // ============================================
    // RESET COUNTER
    // History remains saved
    // ============================================

    document.getElementById("resetButton").addEventListener("click", function () {

        count = 0;

        updateCounter();

        message.textContent = "Counter reset successfully.";

    });


    // ============================================
    // CHANGE TARGET
    // ============================================

    targetSelect.addEventListener("change", function () {

        target = Number(this.value);

        updateCounter();

    });


    // ============================================
    // CHANGE DHIKR
    // ============================================

    dhikrSelect.addEventListener("change", function () {

        arabicDhikr.textContent = this.value;

        localStorage.setItem("misbahDhikr", this.value);

        updateCounter();

    });


    // ============================================
    // BACK TO HOME
    // ============================================

    document.getElementById("backHome").addEventListener("click", function () {

        tasbihPage.remove();

    });

}


// ============================================
// FEATURE CARD ACTIONS
// ============================================

document.querySelectorAll(".feature-card").forEach(card => {

    card.addEventListener("click", function () {

        const feature = this.dataset.feature;

        if (feature === "Tasbih") {

            openTasbih();

        } else if (feature === "Dua") {

            openDuaPage();

        } else if (feature === "Quran") {

            openQuranPage();

        } else {

            alert(feature + " feature is coming soon!");

        }

    });

});





// ============================================
// BOTTOM NAVIGATION
// ============================================

document.querySelectorAll(".nav-item").forEach(item => {

    item.addEventListener("click", function () {

        const label = this.querySelector("small")?.textContent.trim();

        if (label === "Quran") {
            openQuranPage();
            return;
        }

        document.querySelectorAll(".nav-item").forEach(nav => {
            nav.classList.remove("active");
        });

        this.classList.add("active");

        if (label === "Home") {
            closeQuranPage();
            return;
        }

        if (label && label !== "Home") {
            alert(label + " page is coming soon!");
        }

    });

});



// ============================================
// MISBAH | QURAN PAGE FUNCTIONS
// ============================================

function openQuranPage() {

    const page = document.getElementById("quranPage");

    if (!page) {
        alert("Quran page not found!");
        return;
    }

    // অন্য পেজ বন্ধ করা
    const otherPages = [
        "duaPage",
        "hadithPage",
        "qiblaPage",
        "namesPage"
    ];

    otherPages.forEach(id => {
        const otherPage = document.getElementById(id);
        if (otherPage) {
            otherPage.style.display = "none";
        }
    });

    // Quran Page দেখানো
    page.style.display = "block";

    // Continue Reading card
    const continueCard = page.querySelector(".quran-continue");
    if (continueCard && !continueCard.dataset.misbahContinueReady) {
        continueCard.dataset.misbahContinueReady = "yes";
        continueCard.style.cursor = "pointer";
        continueCard.addEventListener("click", continueQuranReading);
    }

    // Bookmarks card
    const menuCards = page.querySelectorAll(".quran-menu-card");
    menuCards.forEach(card => {
        const title = (card.innerText || "").toLowerCase();
        if (title.includes("bookmark") && !card.dataset.misbahBookmarkReady) {
            card.dataset.misbahBookmarkReady = "yes";
            card.onclick = openQuranBookmarks;
        }
    });

    // Daily Quran Goal card
    menuCards.forEach(card => {
        const title = (card.innerText || "").toLowerCase();
        if (title.includes("daily goal") && !card.dataset.misbahGoalReady) {
            card.dataset.misbahGoalReady = "yes";
            card.onclick = openMisbahDailyGoal;
        }
    });

    // Bottom Navigation লুকানো
    const bottomNav = document.querySelector(".bottom-nav");

    if (bottomNav) {
        bottomNav.style.display = "none";
    }

    // Quran Page-এর শুরুতে নিয়ে যাওয়া
    page.scrollTop = 0;

    // Home-এর অন্য পেজের active অবস্থা সরানো
    document.querySelectorAll(".nav-item").forEach(nav => {
        nav.classList.remove("active");
    });
}


// Quran Page বন্ধ করা
function closeQuranPage() {

    const page = document.getElementById("quranPage");

    if (page) {
        page.style.display = "none";
    }

    // Bottom Navigation আবার দেখানো
    const bottomNav = document.querySelector(".bottom-nav");

    if (bottomNav) {
        bottomNav.style.display = "flex";
    }

    // Home বাটন Active করা
    document.querySelectorAll(".nav-item").forEach(nav => {
        nav.classList.remove("active");
    });

    const homeButton = document.querySelector(
        '.nav-item[data-page="Home"]'
    );

    if (homeButton) {
        homeButton.classList.add("active");
    }
}





console.log("MISBAH App Loaded Successfully!");

// ============================================
// MISBAH - QIBLA COMPASS
// Location + Qibla Bearing + Device Compass
// ============================================

const qiblaPage = document.getElementById("qiblaPage");

const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

let qiblaBearing = null;
let compassHeading = null;


// Calculate Qibla direction

function calculateQibla(lat, lng) {

    const toRad = degree => degree * Math.PI / 180;
    const toDeg = radian => radian * 180 / Math.PI;

    const lat1 = toRad(lat);
    const lat2 = toRad(KAABA_LAT);
    const deltaLng = toRad(KAABA_LNG - lng);

    const y = Math.sin(deltaLng);

    const x =
        Math.cos(lat1) * Math.tan(lat2) -
        Math.sin(lat1) * Math.cos(deltaLng);

    let bearing = toDeg(Math.atan2(y, x));

    return (bearing + 360) % 360;
}


// Open Qibla page

function openQibla() {

    if (!qiblaPage) {
        alert("Qibla page could not be found.");
        return;
    }

    qiblaPage.style.display = "block";

    qiblaPage.style.position = "fixed";
    qiblaPage.style.inset = "0";
    qiblaPage.style.zIndex = "9998";
    qiblaPage.style.overflowY = "auto";
    qiblaPage.style.boxSizing = "border-box";

    document.querySelector(".bottom-nav").style.display = "none";

    getQiblaLocation();
}


// Back to Home

document.getElementById("qiblaBack")?.addEventListener("click", function () {

    qiblaPage.style.display = "none";

    document.querySelector(".bottom-nav").style.display = "flex";

});


// Get current location

function getQiblaLocation() {

    const locationText = document.getElementById("qiblaLocation");
    const statusText = document.getElementById("qiblaStatus");

    if (!navigator.geolocation) {

        statusText.textContent =
            "Your browser does not support location services.";

        return;
    }

    locationText.textContent = "Detecting location...";

    statusText.textContent =
        "Please allow location permission.";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            qiblaBearing = calculateQibla(lat, lng);

            locationText.textContent =
                lat.toFixed(4) + ", " + lng.toFixed(4);

            document.getElementById("qiblaDirection").textContent =
                Math.round(qiblaBearing) + "°";

            statusText.textContent =
                "Your Qibla direction has been calculated. Start the compass to use your device sensor.";

            updateCompassDisplay();

        },

        function (error) {

            locationText.textContent = "Location unavailable";

            if (error.code === 1) {
                statusText.textContent =
                    "Location permission denied. Please allow location access in your browser.";
            } else if (error.code === 2) {
                statusText.textContent =
                    "Your current location could not be detected.";
            } else {
                statusText.textContent =
                    "Location request timed out. Please try again.";
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }

    );

}


// Locate button

document.getElementById("qiblaLocate")?.addEventListener("click", function () {

    getQiblaLocation();

});


// Update compass

function updateCompassDisplay() {

    if (qiblaBearing === null) return;

    const compassCircle = document.getElementById("compassCircle");

    const compassDegree = document.getElementById("compassDegree");

    const needle = document.querySelector(".compass-needle");

    if (compassHeading === null) {

        compassCircle.style.transform = "rotate(0deg)";

        needle.style.transform =
            "rotate(" + qiblaBearing + "deg)";

        compassDegree.textContent =
            "Qibla " + Math.round(qiblaBearing) + "°";

        return;
    }

    compassCircle.style.transform =
        "rotate(" + (-compassHeading) + "deg)";

    needle.style.transform =
        "rotate(" + qiblaBearing + "deg)";

    compassDegree.textContent =
        "Qibla " + Math.round(qiblaBearing) + "°";

}


// Device compass sensor

function handleDeviceOrientation(event) {

    let heading = null;

    if (typeof event.webkitCompassHeading === "number") {

        heading = event.webkitCompassHeading;

    } else if (
        event.absolute === true &&
        typeof event.alpha === "number"
    ) {

        heading = (360 - event.alpha) % 360;

    } else {

        return;

    }

    compassHeading = heading;

    updateCompassDisplay();

    document.getElementById("qiblaStatus").textContent =
        "Compass is active. Turn your device to align with the Qibla.";
}


// Start compass

document.getElementById("startCompass")?.addEventListener("click", async function () {

    const statusText = document.getElementById("qiblaStatus");

    if (qiblaBearing === null) {

        statusText.textContent =
            "Please detect your location first.";

        getQiblaLocation();

        return;
    }

    if (!window.isSecureContext) {

        statusText.textContent =
            "Compass sensors require HTTPS or localhost. Open the app through a secure connection.";

        return;
    }

    if (
        typeof DeviceOrientationEvent !== "undefined" &&
        typeof DeviceOrientationEvent.requestPermission === "function"
    ) {

        try {

            const permission =
                await DeviceOrientationEvent.requestPermission();

            if (permission !== "granted") {

                statusText.textContent =
                    "Compass permission was not granted.";

                return;
            }

        } catch (error) {

            statusText.textContent =
                "Could not access compass permission.";

            return;
        }

    }

    if (typeof DeviceOrientationEvent === "undefined") {

        statusText.textContent =
            "This device does not support a compass sensor.";

        return;
    }

    window.addEventListener(
        "deviceorientationabsolute",
        handleDeviceOrientation
    );

    window.addEventListener(
        "deviceorientation",
        handleDeviceOrientation
    );

    statusText.textContent =
        "Waiting for compass sensor... Move your phone gently.";

});


// Intercept Qibla feature button before the old Coming Soon alert

document.addEventListener("click", function (event) {

    const card = event.target.closest(".feature-card");

    if (card && card.dataset.feature === "Qibla") {

        event.preventDefault();
        event.stopImmediatePropagation();

        openQibla();

    }

}, true);


document.querySelectorAll(".feature-card").forEach(card => {
    if (card.dataset.feature === "Qibla") {
        card.addEventListener("click", function () {
            const page = document.getElementById("qiblaPage");

            if (page) {
                page.style.display = "block";
                page.style.position = "fixed";
                page.style.inset = "0";
                page.style.zIndex = "99999";
                page.style.overflowY = "auto";
            } else {
                alert("Qibla HTML not found!");
            }
        });
    }
});

// ============================================
// MISBAH - 99 NAMES OF ALLAH
// Search + Bangla Meaning + Favorites
// Auto Save
// ============================================

const allahNames = [
["الرَّحْمَٰنُ","Ar-Rahman","The Most Merciful","পরম দয়ালু"],
["الرَّحِيمُ","Ar-Raheem","The Most Compassionate","অতি মেহেরবান"],
["الْمَلِكُ","Al-Malik","The King","সর্বময় অধিপতি"],
["الْقُدُّوسُ","Al-Quddus","The Most Holy","অতি পবিত্র"],
["السَّلَامُ","As-Salam","The Source of Peace","শান্তিদাতা"],
["الْمُؤْمِنُ","Al-Mu'min","The Giver of Faith","নিরাপত্তাদানকারী"],
["الْمُهَيْمِنُ","Al-Muhaymin","The Guardian","রক্ষক"],
["الْعَزِيزُ","Al-Aziz","The Almighty","পরাক্রমশালী"],
["الْجَبَّارُ","Al-Jabbar","The Compeller","মহাপ্রতাপশালী"],
["الْمُتَكَبِّرُ","Al-Mutakabbir","The Supreme","মহিমান্বিত"],
["الْخَالِقُ","Al-Khaliq","The Creator","সৃষ্টিকর্তা"],
["الْبَارِئُ","Al-Bari","The Originator","উদ্ভাবনকারী"],
["الْمُصَوِّرُ","Al-Musawwir","The Fashioner","আকৃতিদানকারী"],
["الْغَفَّارُ","Al-Ghaffar","The All-Forgiving","পরম ক্ষমাশীল"],
["الْقَهَّارُ","Al-Qahhar","The Subduer","মহাপরাক্রমশালী"],
["الْوَهَّابُ","Al-Wahhab","The Bestower","মহাদাতা"],
["الرَّزَّاقُ","Ar-Razzaq","The Provider","রিজিকদাতা"],
["الْفَتَّاحُ","Al-Fattah","The Opener","বিজয়দানকারী"],
["الْعَلِيمُ","Al-Alim","The All-Knowing","সর্বজ্ঞ"],
["الْقَابِضُ","Al-Qabid","The Withholder","সংকোচনকারী"],
["الْبَاسِطُ","Al-Basit","The Expander","প্রশস্তকারী"],
["الْخَافِضُ","Al-Khafid","The Abaser","অবনতকারী"],
["الرَّافِعُ","Ar-Rafi","The Exalter","উন্নতকারী"],
["الْمُعِزُّ","Al-Mu'izz","The Honorer","সম্মানদাতা"],
["الْمُذِلُّ","Al-Mudhill","The Humiliator","অপমানিতকারী"],
["السَّمِيعُ","As-Sami","The All-Hearing","সর্বশ্রোতা"],
["الْبَصِيرُ","Al-Basir","The All-Seeing","সর্বদ্রষ্টা"],
["الْحَكَمُ","Al-Hakam","The Judge","বিচারক"],
["الْعَدْلُ","Al-Adl","The Just","পরম ন্যায়বিচারক"],
["اللَّطِيفُ","Al-Latif","The Subtle One","সূক্ষ্মদর্শী ও কোমল"],
["الْخَبِيرُ","Al-Khabir","The All-Aware","সর্ববিষয়ে অবহিত"],
["الْحَلِيمُ","Al-Halim","The Forbearing","অত্যন্ত সহনশীল"],
["الْعَظِيمُ","Al-Azim","The Magnificent","মহামহিম"],
["الْغَفُورُ","Al-Ghafur","The Great Forgiver","অতিশয় ক্ষমাশীল"],
["الشَّكُورُ","Ash-Shakur","The Appreciative","গুণগ্রাহী"],
["الْعَلِيُّ","Al-Ali","The Most High","সর্বোচ্চ মর্যাদাবান"],
["الْكَبِيرُ","Al-Kabir","The Most Great","সুমহান"],
["الْحَفِيظُ","Al-Hafiz","The Preserver","সংরক্ষণকারী"],
["الْمُقِيتُ","Al-Muqit","The Sustainer","জীবিকাদানকারী"],
["الْحَسِيبُ","Al-Hasib","The Reckoner","হিসাব গ্রহণকারী"],
["الْجَلِيلُ","Al-Jalil","The Majestic","মহিমান্বিত"],
["الْكَرِيمُ","Al-Karim","The Generous","মহানুভব"],
["الرَّقِيبُ","Ar-Raqib","The Watchful","সতর্ক পর্যবেক্ষক"],
["الْمُجِيبُ","Al-Mujib","The Responsive","দোয়া কবুলকারী"],
["الْوَاسِعُ","Al-Wasi","The All-Encompassing","সর্বব্যাপী"],
["الْحَكِيمُ","Al-Hakim","The All-Wise","প্রজ্ঞাময়"],
["الْوَدُودُ","Al-Wadud","The Most Loving","পরম স্নেহশীল"],
["الْمَجِيدُ","Al-Majid","The Most Glorious","মহিমান্বিত"],
["الْبَاعِثُ","Al-Ba'ith","The Resurrector","পুনরুত্থানকারী"],
["الشَّهِيدُ","Ash-Shahid","The Witness","সর্বসাক্ষী"],
["الْحَقُّ","Al-Haqq","The Truth","পরম সত্য"],
["الْوَكِيلُ","Al-Wakil","The Trustee","কর্মবিধায়ক"],
["الْقَوِيُّ","Al-Qawiyy","The Most Strong","পরম শক্তিশালী"],
["الْمَتِينُ","Al-Matin","The Firm","সুদৃঢ়"],
["الْوَلِيُّ","Al-Waliyy","The Protecting Friend","অভিভাবক ও সাহায্যকারী"],
["الْحَمِيدُ","Al-Hamid","The Praiseworthy","প্রশংসার যোগ্য"],
["الْمُحْصِي","Al-Muhsi","The Enumerator","সবকিছুর গণনাকারী"],
["الْمُبْدِئُ","Al-Mubdi","The Originator","প্রথমবার সৃষ্টিকারী"],
["الْمُعِيدُ","Al-Muid","The Restorer","পুনরায় সৃষ্টিকারী"],
["الْمُحْيِي","Al-Muhyi","The Giver of Life","জীবনদাতা"],
["الْمُمِيتُ","Al-Mumit","The Giver of Death","মৃত্যুদাতা"],
["الْحَيُّ","Al-Hayy","The Ever-Living","চিরঞ্জীব"],
["الْقَيُّومُ","Al-Qayyum","The Self-Subsisting","চিরস্থায়ী ও সবকিছুর ধারক"],
["الْوَاجِدُ","Al-Wajid","The Finder","অভাবহীন"],
["الْمَاجِدُ","Al-Majid","The Noble","মহামর্যাদাবান"],
["الْوَاحِدُ","Al-Wahid","The One","এক ও অদ্বিতীয়"],
["الصَّمَدُ","As-Samad","The Eternal Refuge","অমুখাপেক্ষী"],
["الْقَادِرُ","Al-Qadir","The All-Powerful","সর্বশক্তিমান"],
["الْمُقْتَدِرُ","Al-Muqtadir","The Omnipotent","সর্বক্ষমতাবান"],
["الْمُقَدِّمُ","Al-Muqaddim","The Expediter","অগ্রসরকারী"],
["الْمُؤَخِّرُ","Al-Mu'akhkhir","The Delayer","পশ্চাৎকারী"],
["الْأَوَّلُ","Al-Awwal","The First","সর্বপ্রথম"],
["الْآخِرُ","Al-Akhir","The Last","সর্বশেষ"],
["الظَّاهِرُ","Az-Zahir","The Manifest","প্রকাশ্য"],
["الْبَاطِنُ","Al-Batin","The Hidden","গোপন"],
["الْوَالِي","Al-Wali","The Governor","সর্বময় শাসক"],
["الْمُتَعَالِي","Al-Muta'ali","The Most Exalted","সর্বোচ্চ মর্যাদার অধিকারী"],
["الْبَرُّ","Al-Barr","The Source of Goodness","পরম কল্যাণকারী"],
["التَّوَّابُ","At-Tawwab","The Accepter of Repentance","তওবা কবুলকারী"],
["الْمُنْتَقِمُ","Al-Muntaqim","The Avenger","প্রতিশোধ গ্রহণকারী"],
["الْعَفُوُّ","Al-Afuww","The Pardoner","পরম মার্জনাকারী"],
["الرَّؤُوفُ","Ar-Ra'uf","The Most Kind","অত্যন্ত স্নেহশীল"],
["مَالِكُ الْمُلْكِ","Malik-ul-Mulk","Owner of Sovereignty","সমগ্র রাজ্যের মালিক"],
["ذُو الْجَلَالِ وَالْإِكْرَامِ","Dhul-Jalali wal-Ikram","Lord of Majesty and Honor","মহিমা ও সম্মানের অধিকারী"],
["الْمُقْسِطُ","Al-Muqsit","The Equitable","ন্যায়বিচারক"],
["الْجَامِعُ","Al-Jami","The Gatherer","একত্রকারী"],
["الْغَنِيُّ","Al-Ghaniyy","The Self-Sufficient","অমুখাপেক্ষী"],
["الْمُغْنِي","Al-Mughni","The Enricher","সমৃদ্ধিদানকারী"],
["الْمَانِعُ","Al-Mani","The Preventer","নিবারণকারী"],
["الضَّارُّ","Ad-Darr","The Distresser","কষ্টের স্রষ্টা"],
["النَّافِعُ","An-Nafi","The Benefactor","উপকারকারী"],
["النُّورُ","An-Nur","The Light","আলো"],
["الْهَادِي","Al-Hadi","The Guide","পথপ্রদর্শক"],
["الْبَدِيعُ","Al-Badi","The Incomparable Originator","অতুলনীয় সৃষ্টিকর্তা"],
["الْبَاقِي","Al-Baqi","The Everlasting","চিরস্থায়ী"],
["الْوَارِثُ","Al-Warith","The Inheritor","সবকিছুর চূড়ান্ত মালিক"],
["الرَّشِيدُ","Ar-Rashid","The Guide to the Right Path","সঠিক পথপ্রদর্শক"],
["الصَّبُورُ","As-Sabur","The Patient","অসীম ধৈর্যশীল"]
];


// ============================================
// FAVORITE STORAGE
// ============================================

let favoriteNames = [];

try {
    favoriteNames = JSON.parse(
        localStorage.getItem("misbahFavoriteNames") || "[]"
    );
} catch (error) {
    favoriteNames = [];
}

let showingFavorites = false;


// ============================================
// OPEN 99 NAMES PAGE
// ============================================

function openNamesPage() {
    const page = document.getElementById("namesPage");

    if (!page) {
        alert("99 Names page HTML was not found.");
        return;
    }

    page.style.display = "block";

    document.querySelector(".bottom-nav")?.style &&
        (document.querySelector(".bottom-nav").style.display = "none");

    document.getElementById("namesSearch").value = "";
    showingFavorites = false;

    document.getElementById("allNamesBtn").classList.add("active");
    document.getElementById("favoriteNamesBtn").classList.remove("active");

    renderAllahNames();
}


// ============================================
// CLOSE PAGE
// ============================================

document.getElementById("namesBack")?.addEventListener("click", function () {
    document.getElementById("namesPage").style.display = "none";

    const bottomNav = document.querySelector(".bottom-nav");

    if (bottomNav) {
        bottomNav.style.display = "flex";
    }
});


// ============================================
// DISPLAY NAMES
// ============================================

function renderAllahNames() {
    const grid = document.getElementById("namesGrid");
    const search = document.getElementById("namesSearch").value
        .trim()
        .toLowerCase();

    let filteredNames = allahNames.map((name, index) => ({
        number: index + 1,
        arabic: name[0],
        pronunciation: name[1],
        english: name[2],
        bangla: name[3]
    }));

    if (showingFavorites) {
        filteredNames = filteredNames.filter(name =>
            favoriteNames.includes(name.number)
        );
    }

    if (search) {
        filteredNames = filteredNames.filter(name =>
            name.arabic.includes(search) ||
            name.pronunciation.toLowerCase().includes(search) ||
            name.english.toLowerCase().includes(search) ||
            name.bangla.includes(search) ||
            String(name.number) === search
        );
    }

    document.getElementById("namesCount").textContent =
        filteredNames.length + " Names Found";

    if (filteredNames.length === 0) {
        grid.innerHTML = `
            <div class="names-empty">
                No names found.
            </div>
        `;
        return;
    }

    grid.innerHTML = filteredNames.map(name => {
        const isFavorite = favoriteNames.includes(name.number);

        return `
            <div class="name-card">

                <button
                    class="name-favorite"
                    data-favorite="${name.number}"
                    aria-label="Toggle favorite"
                >${isFavorite ? "♥" : "♡"}</button>

                <div class="name-number">
                    ${String(name.number).padStart(2, "0")}
                </div>

                <div class="name-arabic" dir="rtl">
                    ${name.arabic}
                </div>

                <div class="name-transliteration">
                    ${name.pronunciation}
                </div>

                <div class="name-meaning">
                    ${name.english}
                    <br>
                    ${name.bangla}
                </div>

            </div>
        `;
    }).join("");
}


// ============================================
// SEARCH
// ============================================

document.getElementById("namesSearch")?.addEventListener(
    "input",
    renderAllahNames
);


// ============================================
// ALL NAMES TAB
// ============================================

document.getElementById("allNamesBtn")?.addEventListener("click", function () {
    showingFavorites = false;

    this.classList.add("active");
    document.getElementById("favoriteNamesBtn").classList.remove("active");

    renderAllahNames();
});


// ============================================
// FAVORITES TAB
// ============================================

document.getElementById("favoriteNamesBtn")?.addEventListener("click", function () {
    showingFavorites = true;

    this.classList.add("active");
    document.getElementById("allNamesBtn").classList.remove("active");

    renderAllahNames();
});


// ============================================
// FAVORITE BUTTON
// ============================================

document.getElementById("namesGrid")?.addEventListener("click", function (event) {
    const button = event.target.closest("[data-favorite]");

    if (!button) return;

    const number = Number(button.dataset.favorite);

    if (favoriteNames.includes(number)) {
        favoriteNames = favoriteNames.filter(item => item !== number);
    } else {
        favoriteNames.push(number);
    }

    localStorage.setItem(
        "misbahFavoriteNames",
        JSON.stringify(favoriteNames)
    );

    renderAllahNames();
});


// ============================================
// OPEN FROM HOME FEATURE CARD
// ============================================

document.addEventListener("click", function (event) {
    const card = event.target.closest(".feature-card");

    if (card && card.dataset.feature === "99 Names") {
        event.preventDefault();
        event.stopImmediatePropagation();

        openNamesPage();
    }
}, true);


// ============================================
// END OF 99 NAMES FEATURE
// ============================================

console.log("MISBAH 99 Names Feature Ready!");

/* =====================================
   MISBAH - HADITH FEATURE
===================================== */

const hadithPage = document.getElementById("hadithPage");
const hadithGrid = document.getElementById("hadithGrid");
const hadithSearch = document.getElementById("hadithSearch");

const hadithBack = document.getElementById("hadithBack");

let selectedHadithCategory = "All";

let favoriteHadiths = [];
try {
    favoriteHadiths = JSON.parse(
        localStorage.getItem("misbahFavoriteHadiths") || "[]"
    );
    if (!Array.isArray(favoriteHadiths)) favoriteHadiths = [];
} catch (error) {
    favoriteHadiths = [];
}

// Hadith collection
// Arabic text and Bengali translation are presented
// with source references for reading and learning.

const hadithData = [

{
    id: 1,
    narrator: "হযরত উমর ইবনুল খাত্তাব (রাঃ)",
    arabic: "عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى دُنْيَا يُصِيبُهَا أَوْ إِلَى امْرَأَةٍ يَنْكِحُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ",
    bangla: "হযরত উমর ইবনুল খাত্তাব (রাঃ) থেকে বর্ণিত, তিনি বলেন, আমি রাসূলুল্লাহ (সাঃ)-কে বলতে শুনেছি, নিশ্চয়ই সমস্ত কাজ নিয়তের ওপর নির্ভরশীল। প্রত্যেক ব্যক্তি তাই পাবে, যা সে নিয়ত করেছে। অতএব যার হিজরত হবে দুনিয়ার কোনো স্বার্থ অর্জনের জন্য অথবা কোনো নারীকে বিবাহ করার জন্য, তার হিজরত সে উদ্দেশ্যেই গণ্য হবে, যে উদ্দেশ্যে সে হিজরত করেছে।",
    reference: "সহিহ বুখারি, হাদিস ১"
},

{
    id: 2,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি ইলম অর্জনের জন্য কোনো পথে চলে, আল্লাহ তাআলা তার জন্য জান্নাতের পথ সহজ করে দেন।",
    reference: "সহিহ মুসলিম, হাদিস ২৬৯৯ (অংশ)"
},

{
    id: 3,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, দুটি বাক্য জিহ্বার জন্য খুব সহজ, আমলনামার পাল্লায় খুব ভারী এবং পরম দয়াময় আল্লাহর কাছে অত্যন্ত প্রিয়। তা হলো: সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযিম।",
    reference: "সহিহ বুখারি, হাদিস ৬৪০৬"
},

{
    id: 4,
    narrator: "হযরত আবদুল্লাহ ইবন আমর (রাঃ)",
    arabic: "عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللهُ عَنْهُ",
    bangla: "হযরত আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণিত, নবী করিম (সাঃ) বলেছেন, প্রকৃত মুসলিম সে, যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে। আর প্রকৃত মুহাজির সে, যে আল্লাহ যা নিষেধ করেছেন তা পরিত্যাগ করে।",
    reference: "সহিহ বুখারি, হাদিস ১০"
},

{
    id: 5,
    narrator: "হযরত আনাস ইবন মালিক (রাঃ)",
    arabic: "عَنْ أَنَسِ بْنِ مَالِكٍ رَضِيَ اللَّهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ قَالَ: لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    bangla: "হজরত আনাস ইবন মালিক (রা.) থেকে বর্ণিত। নবী করিম ﷺ বলেছেন, তোমাদের কেউ ততক্ষণ পর্যন্ত পূর্ণাঙ্গ মুমিন হতে পারবে না, যতক্ষণ না সে নিজের জন্য যা পছন্দ করে, তার মুসলিম ভাইয়ের জন্যও তা  পছন্দ করে।",
    reference: "সহিহ বুখারি, হাদিস ১৩"
},

{
    id: 6,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلَا يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন তার প্রতিবেশীকে কষ্ট না দেয়। যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন তার মেহমানকে সম্মান করে। আর যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে।",
    reference: "সহিহ বুখারি, হাদিস ৬০১৮"
},

{
    id: 7,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, কোনো ব্যক্তির ইসলামের সৌন্দর্যের একটি দিক হলো, অনর্থক ও অপ্রয়োজনীয় বিষয় পরিত্যাগ করা।",
    reference: "জামে তিরমিজি, হাদিস ২৩১৭ (দুর্বল)"
},

{
    id: 8,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَجُلًا قَالَ لِلنَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: أَوْصِنِي، قَالَ: لَا تَغْضَبْ، فَرَدَّدَ مِرَارًا، قَالَ: لَا تَغْضَبْ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, এক ব্যক্তি নবী করিম (সাঃ)-কে বলল, আমাকে উপদেশ দিন। তিনি বললেন, রাগ করো না। লোকটি কয়েকবার একই কথা বলার অনুরোধ করল। প্রতিবারই তিনি বললেন, রাগ করো না।",
    reference: "সহিহ বুখারি, হাদিস ৬১১৬"
},

{
    id: 9,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: كُلُّ سُلَامَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ، كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ تَعْدِلُ بَيْنَ اثْنَيْنِ صَدَقَةٌ، وَتُعِينُ الرَّجُلَ فِي دَابَّتِهِ فَتَحْمِلُهُ عَلَيْهَا أَوْ تَرْفَعُ لَهُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَبِكُلِّ خُطْوَةٍ تَمْشِيهَا إِلَى الصَّلَاةِ صَدَقَةٌ، وَتُمِيطُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, মানুষের শরীরের প্রতিটি জোড়ার জন্য প্রতিদিন সদকা করা কর্তব্য। দুই ব্যক্তির মধ্যে ন্যায়বিচার করা সদকা। কাউকে তার বাহনে উঠতে সাহায্য করা অথবা তার মালপত্র তুলে দিতে সাহায্য করা সদকা। ভালো কথা বলা সদকা। নামাজের উদ্দেশ্যে প্রতিটি পদক্ষেপ সদকা। আর রাস্তা থেকে কষ্টদায়ক বস্তু সরিয়ে ফেলাও সদকা।",
    reference: "সহিহ বুখারি, হাদিস ২৯৮৯ (অংশ)"
},

{
    id: 10,
    narrator: "হযরত আবু মালিক আল-আশআরি (রাঃ)",
    arabic: "عَنْ أَبِي مَالِكٍ الْأَشْعَرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الطُّهُورُ شَطْرُ الْإِيمَانِ، وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ أَوْ تَمْلَأُ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ",
    bangla: "হযরত আবু মালিক আল-আশআরি (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, পবিত্রতা ঈমানের অর্ধেক। আলহামদুলিল্লাহ আমলনামার পাল্লা পূর্ণ করে। আর সুবহানাল্লাহ ও আলহামদুলিল্লাহ আসমানসমূহ ও জমিনের মধ্যবর্তী স্থান পূর্ণ করে দেয়।",
    reference: "সহিহ মুসলিম, হাদিস ২২৩ (অংশ)"
},

{
    id: 11,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: مَنْ غَشَّنَا فَلَيْسَ مِنَّا",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি আমাদের সঙ্গে প্রতারণা করে, সে আমাদের দলভুক্ত নয়।",
    reference: "সহিহ মুসলিম, হাদিস ১০১"
},

{
    id: 12,
    narrator: "হযরত আবু মুসা আল-আশআরি (রাঃ)",
    arabic: "عَنْ أَبِي مُوسَى رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ، يَشُدُّ بَعْضُهُ بَعْضًا، وَشَبَّكَ بَيْنَ أَصَابِعِهِ",
    bangla: "হযরত আবু মুসা আল-আশআরি (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, একজন মুমিন অন্য মুমিনের জন্য একটি ভবনের মতো, যার এক অংশ অন্য অংশকে শক্তিশালী করে। এরপর তিনি নিজের এক হাতের আঙুল অন্য হাতের আঙুলের সঙ্গে জড়িয়ে দেখালেন।",
    reference: "সহিহ বুখারি, হাদিস ৪৮১"
},

{
    id: 13,
    narrator: "হযরত আয়িশা (রাঃ)",
    arabic: "عَنْ عَائِشَةَ رَضِيَ اللهُ عَنْهَا قَالَتْ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    bangla: "হযরত আয়িশা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, তোমাদের মধ্যে সেই ব্যক্তি সর্বোত্তম, যে তার পরিবারের কাছে সর্বোত্তম। আর আমি আমার পরিবারের কাছে তোমাদের মধ্যে সর্বোত্তম।",
    reference: "জামে তিরমিজি, হাদিস ৩৮৯৫"
},

{
    id: 14,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ لَا يَرْحَمُ لَا يُرْحَمُ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি অন্যের প্রতি দয়া করে না, তার প্রতিও দয়া করা হয় না।",
    reference: "সহিহ বুখারি, হাদিস ৫৯৯৭"
},

{
    id: 15,
    narrator: "হযরত আবু যর (রাঃ)",
    arabic: "عَنْ أَبِي ذَرٍّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ لِي رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: اتَّقِ اللهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ",
    bangla: "হযরত আবু যর (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) আমাকে বলেছেন, তুমি যেখানেই থাকো আল্লাহকে ভয় করো। কোনো মন্দ কাজ হয়ে গেলে তার পরপরই ভালো কাজ করো, যা মন্দ কাজটিকে মুছে দেবে। আর মানুষের সঙ্গে উত্তম চরিত্রের আচরণ করো।",
    reference: "জামে তিরমিজি, হাদিস ১৯৮৭"
},

{
    id: 16,
    narrator: "হযরত নুমান ইবন বশির (রাঃ)",
    arabic: "عَنْ النُّعْمَانِ بْنِ بَشِيرٍ رَضِيَ اللهُ عَنْهُمَا قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الدُّعَاءُ هُوَ الْعِبَادَةُ",
    bangla: "হযরত নুমান ইবন বশির (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, দোয়াই হলো ইবাদত।",
    reference: "জামে তিরমিজি, হাদিস ৩৩৭২"
},

{
    id: 17,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: لَا تَحَاسَدُوا، وَلَا تَنَاجَشُوا، وَلَا تَبَاغَضُوا، وَلَا تَدَابَرُوا، وَلَا يَبِعْ بَعْضُكُمْ عَلَى بَيْعِ بَعْضٍ، وَكُونُوا عِبَادَ اللهِ إِخْوَانًا",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ) বলেছেন, তোমরা একে অপরের প্রতি হিংসা করো না, কৃত্রিমভাবে দাম বাড়িয়ো না, পরস্পরের প্রতি বিদ্বেষ পোষণ করো না, একে অপরের থেকে মুখ ফিরিয়ে নিয়ো না এবং একে অপরের বেচাকেনার ওপর বেচাকেনা করো না। তোমরা আল্লাহর বান্দা হিসেবে পরস্পর ভাই ভাই হয়ে থাকো।",
    reference: "সহিহ মুসলিম, হাদিস ২৫৬৪"
},

{
    id: 18,
    narrator: "হযরত আবদুল্লাহ ইবন উমর (রাঃ)",
    arabic: "عَنِ ابْنِ عُمَرَ رَضِيَ اللهُ عَنْهُمَا أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ، وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللهُ فِي حَاجَتِهِ",
    bangla: "হযরত আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, একজন মুসলিম অন্য মুসলিমের ভাই। সে তার ওপর জুলুম করে না এবং তাকে অসহায় অবস্থায় ছেড়ে দেয় না। যে ব্যক্তি তার ভাইয়ের প্রয়োজন পূরণে সাহায্য করে, আল্লাহ তার প্রয়োজন পূরণে সাহায্য করেন।",
    reference: "সহিহ বুখারি, হাদিস ২৪৪২ (অংশ)"
},

{
    id: 19,
    narrator: "হযরত আয়িশা (রাঃ)",
    arabic: "عَنْ عَائِشَةَ رَضِيَ اللهُ عَنْهَا قَالَتْ: سُئِلَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: أَيُّ الْأَعْمَالِ أَحَبُّ إِلَى اللهِ؟ قَالَ: أَدْوَمُهَا وَإِنْ قَلَّ",
    bangla: "হযরত আয়িশা (রাঃ) থেকে বর্ণিত, তিনি বলেন, রাসূলুল্লাহ (সাঃ)-কে জিজ্ঞাসা করা হলো, আল্লাহর কাছে কোন আমল সবচেয়ে প্রিয়? তিনি বললেন, যে আমল নিয়মিত করা হয়, যদিও তা পরিমাণে কম হয়।",
    reference: "সহিহ বুখারি, হাদিস ৬৪৬৫"
},

{
    id: 20,
    narrator: "হযরত নাওয়াস ইবন সামআন (রাঃ)",
    arabic: "عَنْ النَّوَّاسِ بْنِ سَمْعَانَ الْأَنْصَارِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: سَأَلْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ عَنِ الْبِرِّ وَالْإِثْمِ، فَقَالَ: الْبِرُّ حُسْنُ الْخُلُقِ، وَالْإِثْمُ مَا حَاكَ فِي صَدْرِكَ وَكَرِهْتَ أَنْ يَطَّلِعَ عَلَيْهِ النَّاسُ",
    bangla: "হযরত নাওয়াস ইবন সামআন (রাঃ) থেকে বর্ণিত, তিনি বলেন, আমি রাসূলুল্লাহ (সাঃ)-কে নেকি ও পাপ সম্পর্কে জিজ্ঞাসা করলাম। তিনি বললেন, নেকি হলো উত্তম চরিত্র। আর পাপ হলো সেই বিষয়, যা তোমার মনে খটকা সৃষ্টি করে এবং তুমি চাও না যে মানুষ তা জেনে ফেলুক।",
    reference: "সহিহ মুসলিম, হাদিস ২৫৫৩ (অংশ)"
}
,

{
    id: 21,
    narrator: "হযরত উমর ইবনুল খাত্তাব (রাঃ)",
    arabic: "عَنْ عُمَرَ بْنِ الْخَطَّابِ رَضِيَ اللهُ عَنْهُ قَالَ: سَمِعْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ يَقُولُ: إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    bangla: "হযরত উমর ইবনুল খাত্তাব (রাঃ) থেকে বর্ণিত, তিনি বলেন, আমি রাসূলুল্লাহ (সাঃ)-কে বলতে শুনেছি, নিশ্চয়ই সকল আমল নিয়তের ওপর নির্ভরশীল।",
    reference: "সহিহ বুখারী, হাদিস ১"
},

{
    id: 22,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি ইলম শেখার জন্য কোনো পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।",
    reference: "সহিহ মুসলিম, হাদিস ২৬৯৯"
},

{
    id: 23,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللهِ وَبِحَمْدِهِ، سُبْحَانَ اللهِ الْعَظِيمِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, দুটি কালিমা জিহ্বায় হালকা, আমলনামার পাল্লায় ভারী এবং রহমানের কাছে প্রিয়। তা হলো: সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আযিম।",
    reference: "সহিহ বুখারী, হাদিস ৬৪০৬"
},

{
    id: 24,
    narrator: "হযরত আবদুল্লাহ ইবন আমর (রাঃ)",
    arabic: "عَنْ عَبْدِ اللهِ بْنِ عَمْرٍو رَضِيَ اللهُ عَنْهُمَا عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    bangla: "হযরত আবদুল্লাহ ইবন আমর (রাঃ) থেকে বর্ণিত, নবী করিম (সাঃ) বলেছেন, প্রকৃত মুসলিম সে, যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে।",
    reference: "সহিহ বুখারী, হাদিস ১০"
},

{
    id: 25,
    narrator: "হযরত আনাস ইবন মালিক (রাঃ)",
    arabic: "عَنْ أَنَسٍ رَضِيَ اللهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    bangla: "হযরত আনাস ইবন মালিক (রাঃ) থেকে বর্ণিত, নবী করিম (সাঃ) বলেছেন, তোমাদের কেউ প্রকৃত মুমিন হতে পারবে না, যতক্ষণ না সে তার ভাইয়ের জন্য তা-ই পছন্দ করে, যা নিজের জন্য পছন্দ করে।",
    reference: "সহিহ বুখারী, হাদিস ১৩"
},

{
    id: 26,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ كَانَ يُؤْمِنُ بِاللهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে।",
    reference: "সহিহ বুখারী, হাদিস ৬০১৮"
},

{
    id: 27,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, অনর্থক বিষয় ছেড়ে দেওয়াই মানুষের ইসলামের সৌন্দর্যের একটি অংশ।",
    reference: "জামে তিরমিজি, হাদিস ২৩১৭ (দুর্বল)"
},

{
    id: 28,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: لَا تَغْضَبْ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, এক ব্যক্তি রাসূলুল্লাহ (সাঃ)-কে উপদেশ দিতে বললে তিনি বলেন, রাগ করো না।",
    reference: "সহিহ বুখারী, হাদিস ৬১১৬"
},

{
    id: 29,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, ভালো কথা বলাও সদকা।",
    reference: "সহিহ বুখারী, হাদিস ২৯৮৯"
},

{
    id: 30,
    narrator: "হযরত আবু মালিক আল-আশআরি (রাঃ)",
    arabic: "عَنْ أَبِي مَالِكٍ الْأَشْعَرِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الطُّهُورُ شَطْرُ الْإِيمَانِ",
    bangla: "হযরত আবু মালিক আল-আশআরি (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, পবিত্রতা ঈমানের অর্ধেক।",
    reference: "সহিহ মুসলিম, হাদিস ২২৩"
},

{
    id: 31,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: مَنْ غَشَّنَا فَلَيْسَ مِنَّا",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, যে ব্যক্তি আমাদের সঙ্গে প্রতারণা করে, সে আমাদের দলভুক্ত নয়।",
    reference: "সহিহ মুসলিম, হাদিস ১০১"
},

{
    id: 32,
    narrator: "হযরত আবু মুসা আল-আশআরি (রাঃ)",
    arabic: "عَنْ أَبِي مُوسَى رَضِيَ اللهُ عَنْهُ عَنِ النَّبِيِّ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    bangla: "হযরত আবু মুসা আল-আশআরি (রাঃ) থেকে বর্ণিত, নবী করিম (সাঃ) বলেছেন, এক মুমিন অন্য মুমিনের জন্য প্রাচীরের মতো, যার এক অংশ অন্য অংশকে শক্ত করে।",
    reference: "সহিহ বুখারী, হাদিস ৪৮১"
},

{
    id: 33,
    narrator: "হযরত আয়িশা (রাঃ)",
    arabic: "عَنْ عَائِشَةَ رَضِيَ اللهُ عَنْهَا قَالَتْ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ، وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    bangla: "হযরত আয়িশা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, তোমাদের মধ্যে উত্তম সে, যে তার পরিবারের কাছে উত্তম। আর আমি আমার পরিবারের কাছে তোমাদের মধ্যে সর্বোত্তম।",
    reference: "জামে তিরমিজি, হাদিস ৩৮৯৫"
},

{
    id: 34,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: مَنْ لَا يَرْحَمْ لَا يُرْحَمْ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, যে দয়া করে না, তার প্রতি দয়া করা হয় না।",
    reference: "সহিহ বুখারী, হাদিস ৫৯৯৭"
},

{
    id: 35,
    narrator: "হযরত আবু যর (রাঃ)",
    arabic: "عَنْ أَبِي ذَرٍّ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ لِي رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: اتَّقِ اللهَ حَيْثُمَا كُنْتَ",
    bangla: "হযরত আবু যর (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, তুমি যেখানেই থাকো, আল্লাহকে ভয় করো।",
    reference: "জামে তিরমিজি, হাদিস ১৯৮৭"
},

{
    id: 36,
    narrator: "হযরত নুমান ইবন বশির (রাঃ)",
    arabic: "عَنِ النُّعْمَانِ بْنِ بَشِيرٍ رَضِيَ اللهُ عَنْهُمَا قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: الدُّعَاءُ هُوَ الْعِبَادَةُ",
    bangla: "হযরত নুমান ইবন বশির (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, দোয়াই হলো ইবাদত।",
    reference: "জামে তিরমিজি, হাদিস ৩৩৭২"
},

{
    id: 37,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: لَا تَحَاسَدُوا وَلَا تَبَاغَضُوا وَلَا تَدَابَرُوا",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, তোমরা একে অপরের প্রতি হিংসা করো না, বিদ্বেষ পোষণ করো না এবং মুখ ফিরিয়ে নিয়ো না।",
    reference: "সহিহ মুসলিম, হাদিস ২৫৬৪"
},

{
    id: 38,
    narrator: "হযরত আবদুল্লাহ ইবন উমর (রাঃ)",
    arabic: "عَنِ ابْنِ عُمَرَ رَضِيَ اللهُ عَنْهُمَا أَنَّ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ قَالَ: الْمُسْلِمُ أَخُو الْمُسْلِمِ",
    bangla: "হযরত আবদুল্লাহ ইবন উমর (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ) বলেছেন, মুসলমান মুসলমানের ভাই।",
    reference: "সহিহ বুখারী, হাদিস ২৪৪২"
},

{
    id: 39,
    narrator: "হযরত আয়িশা (রাঃ)",
    arabic: "عَنْ عَائِشَةَ رَضِيَ اللهُ عَنْهَا قَالَتْ: سُئِلَ رَسُولُ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ: أَيُّ الْأَعْمَالِ أَحَبُّ إِلَى اللهِ؟ قَالَ: أَدْوَمُهَا وَإِنْ قَلَّ",
    bangla: "হযরত আয়িশা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ (সাঃ)-কে জিজ্ঞাসা করা হলো, আল্লাহর কাছে সবচেয়ে প্রিয় আমল কোনটি? তিনি বললেন, যে আমল নিয়মিত করা হয়, যদিও তা অল্প হয়।",
    reference: "সহিহ বুখারী, হাদিস ৬৪৬৫"
},

{
    id: 40,
    narrator: "হযরত নাওয়াস ইবন সামআন (রাঃ)",
    arabic: "عَنِ النَّوَّاسِ بْنِ سَمْعَانَ الْأَنْصَارِيِّ رَضِيَ اللهُ عَنْهُ قَالَ: سَأَلْتُ رَسُولَ اللهِ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ عَنِ الْبِرِّ وَالْإِثْمِ، فَقَالَ: الْبِرُّ حُسْنُ الْخُلُقِ",
    bangla: "হযরত নাওয়াস ইবন সামআন (রাঃ) থেকে বর্ণিত, তিনি বলেন, আমি রাসূলুল্লাহ (সাঃ)-কে নেকি ও পাপ সম্পর্কে জিজ্ঞাসা করলাম। তিনি বললেন, নেকি হলো উত্তম চরিত্র।",
    reference: "সহিহ মুসলিম, হাদিস ২৫৫৩"
},
{
    id: 41,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلَّا غَلَبَهُ",
    bangla: "হযরত আবু হুরায়রা (রাঃ) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, নিশ্চয়ই দ্বীন সহজ। কেউ দ্বীনের ব্যাপারে কঠোরতা অবলম্বন করলে দ্বীন তার ওপর প্রবল হয়ে যাবে।",
    reference: "সহিহ বুখারি, হাদিস ৩৯"
},
{
    id: 42,
    narrator: "হযরত আবু হুরায়রা (রাঃ)",
    arabic: "عَنْ أَبِي هُرَيْرَةَ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: يَقُولُ اللَّهُ تَعَالَى: أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي، فَإِنْ ذَكَرَنِي فِي نَفْسِهِ ذَكَرْتُهُ فِي نَفْسِي، وَإِنْ ذَكَرَنِي فِي مَلَإٍ ذَكَرْتُهُ فِي مَلَإٍ خَيْرٍ مِنْهُمْ",
    bangla: "হযরত আবু হুরায়রা (রা.) থেকে বর্ণিত, নবী করিম ﷺ বলেছেন, আল্লাহ তাআলা বলেন, আমার বান্দা আমার সম্পর্কে যেমন ধারণা করে, আমি তার সঙ্গে তেমনই আচরণ করি। সে যখন আমাকে স্মরণ করে, আমি তার সঙ্গে থাকি। সে যদি আমাকে মনে মনে স্মরণ করে, আমিও তাকে আমার কাছে স্মরণ করি। আর সে যদি কোনো দলের মধ্যে আমাকে স্মরণ করে, আমি তাকে তার চেয়ে উত্তম দলের মধ্যে স্মরণ করি।",
reference: "সহিহ বুখারি, হাদিস ৭৪০৫"
},
{
id: 43,
narrator: "হযরত জারির ইবন আবদুল্লাহ (রা.)",
    arabic: "عَنْ جَرِيرِ بْنِ عَبْدِ اللَّهِ رَضِيَ اللَّهُ عَنْهُ قَالَ: قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: مَنْ لَا يَرْحَمِ النَّاسَ لَا يَرْحَمْهُ اللَّهُ",
    bangla: "হযরত জারির ইবন আবদুল্লাহ (রা.) থেকে বর্ণিত, রাসূলুল্লাহ ﷺ বলেছেন, যে ব্যক্তি মানুষের প্রতি দয়া করে না, আল্লাহও তার প্রতি দয়া করেন না।",
    reference: "সহিহ বুখারি, হাদিস ৭৩৭৬"
},
{
    id: 44,
    narrator: "উমর ইবনুল খাত্তাব (রা.)",
    arabic: "بَيْنَمَا نَحْنُ عِنْدَ رَسُولِ اللَّهِ صلى الله عليه وسلم ذَاتَ يَوْمٍ إِذْ طَلَعَ عَلَيْنَا رَجُلٌ شَدِيدُ بَيَاضِ الثِّيَابِ شَدِيدُ سَوَادِ الشَّعَرِ لاَ يُرَى عَلَيْهِ أَثَرُ السَّفَرِ وَلاَ يَعْرِفُهُ مِنَّا أَحَدٌ حَتَّى جَلَسَ إِلَى النَّبِيِّ صلى الله عليه وسلم فَأَسْنَدَ رُكْبَتَيْهِ إِلَى رُكْبَتَيْهِ وَوَضَعَ كَفَّيْهِ عَلَى فَخِذَيْهِ وَقَالَ يَا مُحَمَّدُ أَخْبِرْنِي عَنِ الإِسْلاَمِ فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم الإِسْلاَمُ أَنْ تَشْهَدَ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ وَتُقِيمَ الصَّلاَةَ وَتُؤْتِيَ الزَّكَاةَ وَتَصُومَ رَمَضَانَ وَتَحُجَّ الْبَيْتَ إِنِ اسْتَطَعْتَ إِلَيْهِ سَبِيلاً قَالَ صَدَقْتَ قَالَ فَأَخْبِرْنِي عَنِ الإِيمَانِ قَالَ أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ قَالَ صَدَقْتَ قَالَ فَأَخْبِرْنِي عَنِ الإِحْسَانِ قَالَ أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ قَالَ فَأَخْبِرْنِي عَنِ السَّاعَةِ قَالَ مَا الْمَسْئُولُ عَنْهَا بِأَعْلَمَ مِنَ السَّائِلِ قَالَ فَأَخْبِرْنِي عَنْ أَمَارَتِهَا قَالَ أَنْ تَلِدَ الأَمَةُ رَبَّتَهَا وَأَنْ تَرَى الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ ثُمَّ انْطَلَقَ فَلَبِثْتُ مَلِيًّا ثُمَّ قَالَ يَا عُمَرُ أَتَدْرِي مَنِ السَّائِلُ قُلْتُ اللَّهُ وَرَسُولُهُ أَعْلَمُ قَالَ فَإِنَّهُ جِبْرِيلُ أَتَاكُمْ يُعَلِّمُكُمْ دِينَكُمْ",
    bangla: "একদিন আমরা রাসুলুল্লাহ (সা.)-এর কাছে বসে ছিলাম। এমন সময় একজন লোক আমাদের সামনে উপস্থিত হলেন। তাঁর পোশাক ছিল অত্যন্ত সাদা এবং চুল ছিল অত্যন্ত কালো। তাঁর মধ্যে সফরের কোনো চিহ্ন দেখা যাচ্ছিল না এবং আমাদের কেউ তাঁকে চিনত না। তিনি নবী (সা.)-এর কাছে এসে বসলেন এবং তাঁর হাঁটুর সঙ্গে নিজের হাঁটু মিলিয়ে ও দুই হাত নিজের উরুর ওপর রেখে বললেন, হে মুহাম্মদ! আমাকে ইসলাম সম্পর্কে জানান। রাসুলুল্লাহ (সা.) বললেন, ইসলাম হলো—তুমি সাক্ষ্য দেবে যে আল্লাহ ছাড়া কোনো উপাস্য নেই এবং মুহাম্মদ আল্লাহর রাসুল; নামাজ প্রতিষ্ঠা করবে, জাকাত প্রদান করবে, রমজানের রোজা রাখবে এবং সামর্থ্য থাকলে বাইতুল্লাহর হজ করবে। লোকটি বললেন, আপনি সত্য বলেছেন। এরপর তিনি ঈমান সম্পর্কে জানতে চাইলে নবী (সা.) বললেন, ঈমান হলো—আল্লাহ, তাঁর ফেরেশতাগণ, কিতাবসমূহ, রাসুলগণ, আখিরাতের দিন এবং তাকদিরের ভালো-মন্দের ওপর বিশ্বাস স্থাপন করা। এরপর তিনি ইহসান সম্পর্কে জানতে চাইলে নবী (সা.) বললেন, তুমি এমনভাবে আল্লাহর ইবাদত করবে যেন তুমি তাঁকে দেখছ; আর যদি তাঁকে দেখতে না পাও, তবে বিশ্বাস রাখবে যে তিনি তোমাকে দেখছেন। এরপর কিয়ামত সম্পর্কে জানতে চাইলে নবী (সা.) বললেন, যাকে জিজ্ঞাসা করা হচ্ছে, সে প্রশ্নকারী অপেক্ষা বেশি জানে না। কিয়ামতের নিদর্শন সম্পর্কে জানতে চাইলে তিনি বললেন, দাসী তার মনিবকে জন্ম দেবে এবং তুমি দেখবে, খালি পা, বস্ত্রহীন ও দরিদ্র মেষপালকেরা উঁচু উঁচু ভবন নির্মাণে একে অপরের সঙ্গে প্রতিযোগিতা করছে। লোকটি চলে যাওয়ার পর নবী (সা.) আমাকে বললেন, হে উমর! তুমি কি জানো, প্রশ্নকারী কে ছিলেন? আমি বললাম, আল্লাহ ও তাঁর রাসুলই ভালো জানেন। তিনি বললেন, তিনি ছিলেন জিবরাইল (আ.)। তিনি তোমাদের দ্বীন শিক্ষা দিতে এসেছিলেন।",
    reference: "সহিহ মুসলিম, হাদিস: ৮ক"
},

{
    id: 45,
    narrator: "তামিম আদ-দারি (রা.)",
    arabic: "قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم الدِّينُ النَّصِيحَةُ قُلْنَا لِمَنْ قَالَ لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ",
    bangla: "রাসুলুল্লাহ (সা.) বলেছেন, দ্বীন হলো আন্তরিক কল্যাণকামিতা। আমরা জিজ্ঞাসা করলাম, কার প্রতি? তিনি বললেন, আল্লাহর প্রতি, তাঁর কিতাবের প্রতি, তাঁর রাসুলের প্রতি, মুসলিমদের নেতৃবৃন্দের প্রতি এবং সাধারণ মুসলিমদের প্রতি।",
    reference: "সহিহ মুসলিম, হাদিস: ৫৫ক"
},

{
    id: 46,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلاَ يُؤْذِ جَارَهُ وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    bangla: "রাসুলুল্লাহ (সা.) বলেছেন, যে ব্যক্তি আল্লাহ ও আখিরাতের দিনের প্রতি ঈমান রাখে, সে যেন তার প্রতিবেশীকে কষ্ট না দেয়। যে ব্যক্তি আল্লাহ ও আখিরাতের দিনের প্রতি ঈমান রাখে, সে যেন তার অতিথিকে সম্মান করে। আর যে ব্যক্তি আল্লাহ ও আখিরাতের দিনের প্রতি ঈমান রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে।",
    reference: "সহিহ বুখারি, হাদিস: ৬০১৮"
},

{
    id: 47,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "قَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ وَفِي كُلٍّ خَيْرٌ احْرِصْ عَلَى مَا يَنْفَعُكَ وَاسْتَعِنْ بِاللَّهِ وَلاَ تَعْجِزْ وَإِنْ أَصَابَكَ شَيْءٌ فَلاَ تَقُلْ لَوْ أَنِّي فَعَلْتُ كَانَ كَذَا وَكَذَا وَلَكِنْ قُلْ قَدَرُ اللَّهِ وَمَا شَاءَ فَعَلَ فَإِنَّ لَوْ تَفْتَحُ عَمَلَ الشَّيْطَانِ",
    bangla: "রাসুলুল্লাহ (সা.) বলেছেন, শক্তিশালী মুমিন দুর্বল মুমিনের চেয়ে উত্তম এবং আল্লাহর কাছে অধিক প্রিয়। তবে উভয়ের মধ্যেই কল্যাণ রয়েছে। যা তোমার উপকারে আসে, তা অর্জনের জন্য সচেষ্ট হও, আল্লাহর সাহায্য প্রার্থনা করো এবং কখনো অক্ষম হয়ে বসে থেকো না। যদি তোমার কোনো বিপদ ঘটে, তবে এ কথা বলো না যে, আমি যদি এমন করতাম, তাহলে এমন হতো। বরং বলো, আল্লাহর তাকদির নির্ধারিত ছিল এবং তিনি যা চেয়েছেন তাই করেছেন। কারণ 'যদি এমন করতাম' বলা শয়তানের কাজের দরজা খুলে দেয়।",
    reference: "সহিহ মুসলিম, হাদিস: ২৬৬৪"
},

{
    id: 48,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "قَالَ النَّبِيُّ صلى الله عليه وسلم سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ الإِمَامُ الْعَادِلُ وَشَابٌّ نَشَأَ فِي عِبَادَةِ رَبِّهِ وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ وَرَجُلاَنِ تَحَابَّا فِي اللَّهِ اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ وَرَجُلٌ طَلَبَتْهُ امْرَأَةٌ ذَاتُ مَنْصِبٍ وَجَمَالٍ فَقَالَ إِنِّي أَخَافُ اللَّهَ وَرَجُلٌ تَصَدَّقَ أَخْفَى حَتَّى لاَ تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ وَرَجُلٌ ذَكَرَ اللَّهَ خَالِيًا فَفَاضَتْ عَيْنَاهُ",
    bangla: "নবী করিম (সা.) বলেছেন, সাত শ্রেণির মানুষকে আল্লাহ সেদিন তাঁর বিশেষ ছায়ায় আশ্রয় দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তারা হলো—১. ন্যায়পরায়ণ শাসক। ২. সেই যুবক, যে তার প্রতিপালকের ইবাদতের মধ্য দিয়ে বেড়ে উঠেছে। ৩. সেই ব্যক্তি, যার হৃদয় মসজিদের সঙ্গে সম্পৃক্ত থাকে। ৪. এমন দুই ব্যক্তি, যারা কেবল আল্লাহর সন্তুষ্টির জন্য একে অপরকে ভালোবাসে; আল্লাহর জন্যই তারা একত্রিত হয় এবং আল্লাহর জন্যই পৃথক হয়। ৫. এমন ব্যক্তি, যাকে কোনো সম্ভ্রান্ত ও সুন্দরী নারী অবৈধ সম্পর্কের আহ্বান জানায়, কিন্তু সে বলে, আমি আল্লাহকে ভয় করি। ৬. এমন ব্যক্তি, যে এত গোপনে দান করে যে তার বাম হাতও জানতে পারে না তার ডান হাত কী দান করেছে। ৭. এমন ব্যক্তি, যে নির্জনে আল্লাহকে স্মরণ করে এবং তার চোখ অশ্রুতে ভরে যায়।",
    reference: "সহিহ বুখারি, হাদিস: ৬৬০"
},

 {
    id: 49,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلَا يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    bangla: "যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন তার প্রতিবেশীকে কষ্ট না দেয়। যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন তার অতিথিকে সম্মান করে। আর যে ব্যক্তি আল্লাহ ও শেষ দিনের প্রতি বিশ্বাস রাখে, সে যেন ভালো কথা বলে অথবা নীরব থাকে।",
    reference: "সহিহ বুখারি, হাদিস: ৬০১৮"
},

{
    id: 50,
    narrator: "আনাস ইবনু মালিক (রা.)",
    arabic: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ",
    bangla: "তোমাদের কেউ ততক্ষণ পর্যন্ত পূর্ণ মুমিন হতে পারবে না, যতক্ষণ না আমি তার কাছে তার পিতা, সন্তান এবং সকল মানুষের চেয়ে বেশি প্রিয় হই।",
    reference: "সহিহ বুখারি, হাদিস: ১৫"
},

{
    id: 51,
    narrator: "তামীম আদ-দারী (রা.)",
    arabic: "الدِّينُ النَّصِيحَةُ. قُلْنَا: لِمَنْ؟ قَالَ: لِلَّهِ وَلِكِتَابِهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ",
    bangla: "দ্বীন হলো কল্যাণকামিতা। আমরা জিজ্ঞেস করলাম, কার জন্য? তিনি বললেন, আল্লাহর জন্য, তাঁর কিতাবের জন্য, তাঁর রাসূলের জন্য, মুসলিমদের নেতৃবৃন্দের জন্য এবং সাধারণ মুসলিমদের জন্য।",
    reference: "সহিহ মুসলিম, হাদিস: ৫৫"
},

{
    id: 52,
    narrator: "আবদুল্লাহ ইবনু আমর (রা.)",
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ",
    bangla: "প্রকৃত মুসলিম সেই ব্যক্তি, যার জিহ্বা ও হাত থেকে অন্য মুসলিমরা নিরাপদ থাকে। আর প্রকৃত মুহাজির সেই ব্যক্তি, যে আল্লাহর নিষিদ্ধ কাজগুলো পরিত্যাগ করে।",
    reference: "সহিহ বুখারি, হাদিস: ১০"
},

{
    id: 53,
    narrator: "আয়িশা (রা.)",
    arabic: "يَا عَائِشَةُ إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ وَيُعْطِي عَلَى الرِّفْقِ مَا لَا يُعْطِي عَلَى الْعُنْفِ وَمَا لَا يُعْطِي عَلَى مَا سِوَاهُ",
    bangla: "হে আয়িশা! নিশ্চয়ই আল্লাহ কোমল। তিনি কোমলতা পছন্দ করেন। কোমলতার মাধ্যমে তিনি এমন কিছু দান করেন, যা কঠোরতার মাধ্যমে দান করেন না এবং অন্য কোনো কিছুর মাধ্যমেও দান করেন না।",
    reference: "সহিহ মুসলিম, হাদিস: ২৫৯৩"
},

{
    id: 54,
    narrator: "আবু যার (রা.)",
    arabic: "تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ، وَأَمْرُكَ بِالْمَعْرُوفِ وَنَهْيُكَ عَنِ الْمُنْكَرِ صَدَقَةٌ، وَإِرْشَادُكَ الرَّجُلَ فِي أَرْضِ الضَّلَالِ لَكَ صَدَقَةٌ، وَإِمَاطَتُكَ الْحَجَرَ وَالشَّوْكَةَ وَالْعَظْمَ عَنِ الطَّرِيقِ لَكَ صَدَقَةٌ",
    bangla: "তোমার ভাইয়ের মুখে হাসিমুখে তাকানোও তোমার জন্য সদকা। ভালো কাজের আদেশ দেওয়া এবং মন্দ কাজ থেকে নিষেধ করাও সদকা। পথহারা মানুষকে পথ দেখানোও সদকা। রাস্তা থেকে পাথর, কাঁটা ও হাড় সরিয়ে দেওয়াও সদকা।",
    reference: "জামে আত-তিরমিজি, হাদিস: ১৯৫৬ (হাসান)"
},

{
    id: 55,
    narrator: "আবদুল্লাহ ইবনু উমর (রা.)",
    arabic: "انْطَلَقَ ثَلاَثَةُ رَهْطٍ مِمَّنْ كَانَ قَبْلَكُمْ حَتَّى أَوَوُا الْمَبِيتَ إِلَى غَارٍ فَدَخَلُوهُ، فَانْحَدَرَتْ صَخْرَةٌ مِنَ الْجَبَلِ فَسَدَّتْ عَلَيْهِمُ الْغَارَ فَقَالُوا إِنَّهُ لاَ يُنْجِيكُمْ مِنْ هَذِهِ الصَّخْرَةِ إِلاَّ أَنْ تَدْعُوا اللَّهَ بِصَالِحِ أَعْمَالِكُمْ. فَقَالَ رَجُلٌ مِنْهُمُ اللَّهُمَّ كَانَ لِي أَبَوَانِ شَيْخَانِ كَبِيرَانِ، وَكُنْتُ لاَ أَغْبِقُ قَبْلَهُمَا أَهْلاً وَلاَ مَالاً، فَنَأَى بِي فِي طَلَبِ شَىْءٍ يَوْمًا، فَلَمْ أُرِحْ عَلَيْهِمَا حَتَّى نَامَا، فَحَلَبْتُ لَهُمَا غَبُوقَهُمَا فَوَجَدْتُهُمَا نَائِمَيْنِ وَكَرِهْتُ أَنْ أَغْبِقَ قَبْلَهُمَا أَهْلاً أَوْ مَالاً، فَلَبِثْتُ وَالْقَدَحُ عَلَى يَدَىَّ أَنْتَظِرُ اسْتِيقَاظَهُمَا حَتَّى بَرَقَ الْفَجْرُ، فَاسْتَيْقَظَا فَشَرِبَا غَبُوقَهُمَا، اللَّهُمَّ إِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَفَرِّجْ عَنَّا مَا نَحْنُ فِيهِ مِنْ هَذِهِ الصَّخْرَةِ، فَانْفَرَجَتْ شَيْئًا لاَ يَسْتَطِيعُونَ الْخُرُوجَ. وَقَالَ الآخَرُ اللَّهُمَّ كَانَتْ لِي بِنْتُ عَمٍّ كَانَتْ أَحَبَّ النَّاسِ إِلَىَّ، فَأَرَدْتُهَا عَنْ نَفْسِهَا، فَامْتَنَعَتْ مِنِّي حَتَّى أَلَمَّتْ بِهَا سَنَةٌ مِنَ السِّنِينَ، فَجَاءَتْنِي فَأَعْطَيْتُهَا عِشْرِينَ وَمِائَةَ دِينَارٍ عَلَى أَنْ تُخَلِّيَ بَيْنِي وَبَيْنَ نَفْسِهَا، فَفَعَلَتْ حَتَّى إِذَا قَدَرْتُ عَلَيْهَا قَالَتْ لاَ أُحِلُّ لَكَ أَنْ تَفُضَّ الْخَاتَمَ إِلاَّ بِحَقِّهِ، فَتَحَرَّجْتُ مِنَ الْوُقُوعِ عَلَيْهَا، فَانْصَرَفْتُ عَنْهَا وَهْىَ أَحَبُّ النَّاسِ إِلَىَّ وَتَرَكْتُ الذَّهَبَ الَّذِي أَعْطَيْتُهَا، اللَّهُمَّ إِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَافْرُجْ عَنَّا مَا نَحْنُ فِيهِ. فَانْفَرَجَتِ الصَّخْرَةُ، غَيْرَ أَنَّهُمْ لاَ يَسْتَطِيعُونَ الْخُرُوجَ مِنْهَا. وَقَالَ الثَّالِثُ اللَّهُمَّ إِنِّي اسْتَأْجَرْتُ أُجَرَاءَ فَأَعْطَيْتُهُمْ أَجْرَهُمْ، غَيْرَ رَجُلٍ وَاحِدٍ تَرَكَ الَّذِي لَهُ وَذَهَبَ فَثَمَّرْتُ أَجْرَهُ حَتَّى كَثُرَتْ مِنْهُ الأَمْوَالُ، فَجَاءَنِي بَعْدَ حِينٍ فَقَالَ يَا عَبْدَ اللَّهِ أَدِّ إِلَىَّ أَجْرِي. فَقُلْتُ لَهُ كُلُّ مَا تَرَى مِنْ أَجْرِكَ مِنَ الإِبِلِ وَالْبَقَرِ وَالْغَنَمِ وَالرَّقِيقِ. فَقَالَ يَا عَبْدَ اللَّهِ لاَ تَسْتَهْزِئْ بِي. فَقُلْتُ إِنِّي لاَ أَسْتَهْزِئُ بِكَ. فَأَخَذَهُ كُلَّهُ فَاسْتَاقَهُ فَلَمْ يَتْرُكْ مِنْهُ شَيْئًا، اللَّهُمَّ فَإِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَافْرُجْ عَنَّا مَا نَحْنُ فِيهِ، فَانْفَرَجَتِ الصَّخْرَةُ فَخَرَجُوا يَمْشُونَ",
    bangla: "তিন ব্যক্তি একটি গুহায় আশ্রয় নিলে পাহাড় থেকে পাথর গড়িয়ে এসে গুহার মুখ বন্ধ করে দেয়। তারা নিজেদের নেক আমলের উসিলা দিয়ে আল্লাহর কাছে দোয়া করে। প্রথম ব্যক্তি তার বৃদ্ধ মা-বাবার প্রতি সেবার কথা স্মরণ করে, দ্বিতীয় ব্যক্তি আল্লাহর ভয়ে হারাম কাজ থেকে বিরত থাকার কথা স্মরণ করে এবং তৃতীয় ব্যক্তি শ্রমিকের মজুরি আমানত হিসেবে সংরক্ষণ করে তার সম্পদ ফিরিয়ে দেওয়ার কথা স্মরণ করে। প্রত্যেকে আল্লাহর সন্তুষ্টির জন্য কাজটি করে থাকলে বিপদ দূর করার দোয়া করে। অবশেষে পাথর সম্পূর্ণ সরে যায় এবং তারা গুহা থেকে বের হয়ে আসে।",
    reference: "সহিহ বুখারি, হাদিস: ২২৭২"
},

{
    id: 56,
    narrator: "আবু সাঈদ আল-খুদরী (রা.)",
    arabic: "أَنَّ رَجُلاً قَتَلَ تِسْعَةً وَتِسْعِينَ نَفْسًا فَجَعَلَ يَسْأَلُ هَلْ لَهُ مِنْ تَوْبَةٍ فَأَتَى رَاهِبًا فَسَأَلَهُ فَقَالَ لَيْسَتْ لَكَ تَوْبَةٌ. فَقَتَلَ الرَّاهِبَ ثُمَّ جَعَلَ يَسْأَلُ ثُمَّ خَرَجَ مِنْ قَرْيَةٍ إِلَى قَرْيَةٍ فِيهَا قَوْمٌ صَالِحُونَ فَلَمَّا كَانَ فِي بَعْضِ الطَّرِيقِ أَدْرَكَهُ الْمَوْتُ فَنَأَى بِصَدْرِهِ ثُمَّ مَاتَ فَاخْتَصَمَتْ فِيهِ مَلاَئِكَةُ الرَّحْمَةِ وَمَلاَئِكَةُ الْعَذَابِ فَكَانَ إِلَى الْقَرْيَةِ الصَّالِحَةِ أَقْرَبَ مِنْهَا بِشِبْرٍ فَجُعِلَ مِنْ أَهْلِهَا",
    bangla: "এক ব্যক্তি নিরানব্বই জন মানুষকে হত্যা করার পর নিজের তওবা কবুল হবে কি না জানতে চাইল। এক সন্ন্যাসী তাকে তওবার সুযোগ নেই বললে সে তাকেও হত্যা করে এবং তার হত্যার সংখ্যা একশতে পৌঁছায়। পরে সে একজন জ্ঞানী আলেমের কাছে গেলে আলেম তাকে তওবার সুযোগ আছে বলে জানান এবং পাপের পরিবেশ ছেড়ে নেককার মানুষের এলাকায় চলে যেতে বলেন। সে সেই পথে রওনা হয়, কিন্তু পথেই তার মৃত্যু আসে। তখন রহমত ও শাস্তির ফেরেশতাদের মধ্যে তার ব্যাপারে মতবিরোধ হয়। আল্লাহর নির্দেশে দূরত্ব মাপা হলে দেখা যায়, সে নেককারদের গ্রামের দিকে এক বিঘত বেশি কাছে। ফলে তাকে রহমতের অন্তর্ভুক্ত করা হয়।",
    reference: "সহিহ মুসলিম, হাদিস: ২৭৬৬"
},

{
    id: 55,
    narrator: "উমর ইবনুল খাত্তাব (রা.)",
    arabic: "بَيْنَمَا نَحْنُ جُلُوسٌ عِنْدَ رَسُولِ اللَّهِ صلى الله عليه وسلم ذَاتَ يَوْمٍ إِذْ طَلَعَ عَلَيْنَا رَجُلٌ شَدِيدُ بَيَاضِ الثِّيَابِ، شَدِيدُ سَوَادِ الشَّعَرِ، لَا يُرَى عَلَيْهِ أَثَرُ السَّفَرِ، وَلَا يَعْرِفُهُ مِنَّا أَحَدٌ، حَتَّى جَلَسَ إِلَى النَّبِيِّ صلى الله عليه وسلم فَأَسْنَدَ رُكْبَتَيْهِ إِلَى رُكْبَتَيْهِ، وَوَضَعَ كَفَّيْهِ عَلَى فَخِذَيْهِ، وَقَالَ: يَا مُحَمَّدُ أَخْبِرْنِي عَنِ الْإِسْلَامِ. فَقَالَ رَسُولُ اللَّهِ صلى الله عليه وسلم: الْإِسْلَامُ أَنْ تَشْهَدَ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَتُقِيمَ الصَّلَاةَ، وَتُؤْتِيَ الزَّكَاةَ، وَتَصُومَ رَمَضَانَ، وَتَحُجَّ الْبَيْتَ إِنِ اسْتَطَعْتَ إِلَيْهِ سَبِيلًا. قَالَ: صَدَقْتَ. فَعَجِبْنَا لَهُ يَسْأَلُهُ وَيُصَدِّقُهُ. قَالَ: فَأَخْبِرْنِي عَنِ الْإِيمَانِ. قَالَ: أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ. قَالَ: صَدَقْتَ. قَالَ: فَأَخْبِرْنِي عَنِ الْإِحْسَانِ. قَالَ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ.",
    bangla: "একদিন আমরা রাসুলুল্লাহ (সা.)-এর কাছে বসে ছিলাম। এমন সময় একজন লোক আমাদের সামনে উপস্থিত হলেন। তাঁর পোশাক ছিল অত্যন্ত সাদা এবং চুল ছিল অত্যন্ত কালো। তাঁর মধ্যে সফরের কোনো চিহ্ন দেখা যাচ্ছিল না এবং আমাদের কেউ তাঁকে চিনত না। তিনি নবীজি (সা.)-এর কাছে বসে বললেন, হে মুহাম্মদ! আমাকে ইসলাম সম্পর্কে বলুন। রাসুলুল্লাহ (সা.) বললেন, ইসলাম হলো—তুমি সাক্ষ্য দেবে যে আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই এবং মুহাম্মদ (সা.) আল্লাহর রাসুল; সালাত প্রতিষ্ঠা করবে, যাকাত দেবে, রমজানের রোজা রাখবে এবং সামর্থ্য থাকলে হজ করবে। লোকটি বললেন, আপনি সত্য বলেছেন। এরপর তিনি ঈমান সম্পর্কে জানতে চাইলে নবীজি (সা.) বললেন, আল্লাহ, তাঁর ফেরেশতাগণ, কিতাবসমূহ, রাসুলগণ, আখিরাত এবং তাকদিরের ভালো-মন্দের প্রতি বিশ্বাস স্থাপন করাই ঈমান। এরপর ইহসান সম্পর্কে জিজ্ঞেস করলে তিনি বললেন, এমনভাবে আল্লাহর ইবাদত করবে যেন তুমি তাঁকে দেখছ; আর যদি তাঁকে দেখতে না পাও, তবে মনে রাখবে তিনি তোমাকে দেখছেন।",
    reference: "সহিহ মুসলিম, হাদিস: ৮"
},

{
    id: 56,
    narrator: "আবদুল্লাহ ইবনু উমর (রা.)",
    arabic: "انْطَلَقَ ثَلَاثَةُ رَهْطٍ مِمَّنْ كَانَ قَبْلَكُمْ حَتَّى أَوَوُا الْمَبِيتَ إِلَى غَارٍ، فَدَخَلُوهُ، فَانْحَدَرَتْ صَخْرَةٌ مِنَ الْجَبَلِ فَسَدَّتْ عَلَيْهِمُ الْغَارَ، فَقَالُوا: إِنَّهُ لَا يُنْجِيكُمْ مِنْ هَذِهِ الصَّخْرَةِ إِلَّا أَنْ تَدْعُوا اللَّهَ بِصَالِحِ أَعْمَالِكُمْ. فَقَالَ رَجُلٌ مِنْهُمْ: اللَّهُمَّ كَانَ لِي أَبَوَانِ شَيْخَانِ كَبِيرَانِ، وَكُنْتُ لَا أَغْبِقُ قَبْلَهُمَا أَهْلًا وَلَا مَالًا، فَنَأَى بِي طَلَبُ شَيْءٍ يَوْمًا فَلَمْ أَرِحْ عَلَيْهِمَا حَتَّى نَامَا، فَحَلَبْتُ لَهُمَا غَبُوقَهُمَا فَوَجَدْتُهُمَا نَائِمَيْنِ، فَكَرِهْتُ أَنْ أُوقِظَهُمَا وَأَنْ أَسْقِيَ قَبْلَهُمَا أَهْلًا أَوْ مَالًا، فَلَبِثْتُ وَالْقَدَحُ عَلَى يَدِي أَنْتَظِرُ اسْتِيقَاظَهُمَا حَتَّى بَرَقَ الْفَجْرُ، فَاسْتَيْقَظَا فَشَرِبَا غَبُوقَهُمَا. اللَّهُمَّ إِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَفَرِّجْ عَنَّا مَا نَحْنُ فِيهِ مِنْ هَذِهِ الصَّخْرَةِ.",
    bangla: "তোমাদের পূর্ববর্তী যুগের তিন ব্যক্তি একসঙ্গে সফরে বের হয়েছিল। রাত হলে তারা একটি গুহায় আশ্রয় নিল। হঠাৎ পাহাড় থেকে একটি বড় পাথর গড়িয়ে এসে গুহার মুখ বন্ধ করে দিল। তারা বলল, নিজেদের নেক আমলের কথা স্মরণ করে আল্লাহর কাছে দোয়া করা ছাড়া এই বিপদ থেকে মুক্তির কোনো উপায় নেই। তাদের একজন বলল, হে আল্লাহ! আমার বৃদ্ধ বাবা-মা ছিলেন। আমি তাঁদের আগে আমার পরিবার বা সম্পদের কাউকে রাতের দুধ পান করাতাম না। একদিন কাজের কারণে দেরি করে বাড়ি ফিরলাম। এসে দেখলাম তাঁরা ঘুমিয়ে পড়েছেন। আমি তাঁদের জন্য দুধ দোহন করলাম, কিন্তু তাঁদের ঘুম ভাঙাতে মন চাইল না। তাঁদের আগে পরিবারের কাউকে দুধ পান করাতেও পছন্দ করলাম না। তাই দুধের পাত্র হাতে নিয়ে তাঁদের জেগে ওঠার অপেক্ষায় দাঁড়িয়ে থাকলাম। এভাবে ভোর হয়ে গেল। তাঁরা জেগে উঠলে তাঁদের দুধ পান করালাম। হে আল্লাহ! যদি আমি শুধু আপনার সন্তুষ্টির জন্য এই কাজ করে থাকি, তবে আমাদের এই পাথরের বিপদ থেকে মুক্তি দিন।",
    reference: "সহিহ বুখারি, হাদিস: ২২৭২"
},

{
    id: 57,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "أَنَّ ثَلَاثَةً مِنْ بَنِي إِسْرَائِيلَ أَبْرَصَ وَأَقْرَعَ وَأَعْمَى، أَرَادَ اللَّهُ أَنْ يَبْتَلِيَهُمْ، فَبَعَثَ إِلَيْهِمْ مَلَكًا، فَأَتَى الْأَبْرَصَ فَقَالَ: أَيُّ شَيْءٍ أَحَبُّ إِلَيْكَ؟ قَالَ: لَوْنٌ حَسَنٌ وَجِلْدٌ حَسَنٌ، وَيَذْهَبُ عَنِّي الَّذِي قَدْ قَذِرَنِي النَّاسُ بِهِ. قَالَ: فَمَسَحَهُ فَذَهَبَ عَنْهُ قَذَرُهُ، وَأُعْطِيَ لَوْنًا حَسَنًا وَجِلْدًا حَسَنًا. قَالَ: فَأَيُّ الْمَالِ أَحَبُّ إِلَيْكَ؟ قَالَ: الْإِبِلُ. فَأُعْطِيَ نَاقَةً عُشَرَاءَ. ثُمَّ أَتَى الْأَقْرَعَ فَقَالَ: أَيُّ شَيْءٍ أَحَبُّ إِلَيْكَ؟ قَالَ: شَعَرٌ حَسَنٌ، وَيَذْهَبُ عَنِّي الَّذِي قَدْ قَذِرَنِي النَّاسُ بِهِ. فَمَسَحَهُ فَذَهَبَ عَنْهُ، وَأُعْطِيَ شَعَرًا حَسَنًا. قَالَ: فَأَيُّ الْمَالِ أَحَبُّ إِلَيْكَ؟ قَالَ: الْبَقَرُ. فَأُعْطِيَ بَقَرَةً حَامِلًا. ثُمَّ أَتَى الْأَعْمَى فَقَالَ: أَيُّ شَيْءٍ أَحَبُّ إِلَيْكَ؟ قَالَ: أَنْ يَرُدَّ اللَّهُ إِلَيَّ بَصَرِي فَأُبْصِرَ بِهِ النَّاسَ. فَمَسَحَهُ فَرَدَّ اللَّهُ إِلَيْهِ بَصَرَهُ. قَالَ: فَأَيُّ الْمَالِ أَحَبُّ إِلَيْكَ؟ قَالَ: الْغَنَمُ. فَأُعْطِيَ شَاةً وَالِدًا.",
    bangla: "বনি ইসরাঈলের তিন ব্যক্তি ছিল—একজন কুষ্ঠরোগী, একজন টাকমাথা এবং একজন অন্ধ। আল্লাহ তাদের পরীক্ষা করতে চাইলেন। তাই তাদের কাছে একজন ফেরেশতা পাঠালেন। ফেরেশতা প্রথমে কুষ্ঠরোগীর কাছে এসে জিজ্ঞেস করলেন, তোমার কাছে সবচেয়ে প্রিয় কী? সে বলল, সুন্দর রং ও সুন্দর ত্বক এবং মানুষের ঘৃণার কারণ হওয়া রোগটি দূর হয়ে যাওয়া। ফেরেশতা তাকে স্পর্শ করলেন এবং তার রোগ দূর হয়ে গেল। এরপর তাকে উট দেওয়া হলো। তারপর টাকমাথা ব্যক্তির কাছে গিয়ে একইভাবে জিজ্ঞেস করলেন। সে সুন্দর চুল চাইল এবং তার রোগ দূর হয়ে গেল। তাকে গরু দেওয়া হলো। এরপর অন্ধ ব্যক্তির কাছে গিয়ে জিজ্ঞেস করলেন, তোমার সবচেয়ে প্রিয় কী? সে বলল, আল্লাহ যেন আমার দৃষ্টিশক্তি ফিরিয়ে দেন, যাতে আমি মানুষকে দেখতে পারি। ফেরেশতা তাকে স্পর্শ করলেন এবং আল্লাহ তার দৃষ্টিশক্তি ফিরিয়ে দিলেন। তাকে একটি ছাগল দেওয়া হলো। পরে তাদের সম্পদ বৃদ্ধি পেল। এই হাদিসের পরবর্তী অংশে ফেরেশতা আবার তাঁদের পরীক্ষা করেন—তখন কৃতজ্ঞ অন্ধ ব্যক্তি আল্লাহর অনুগ্রহ স্বীকার করে, কিন্তু অন্য দুজন তা অস্বীকার করে।",
    reference: "সহিহ বুখারি, হাদিস: ৩৪৬৪"
},

{
    id: 58,
    narrator: "আবু সাঈদ আল-খুদরি (রা.)",
    arabic: "كَانَ فِيمَنْ كَانَ قَبْلَكُمْ رَجُلٌ قَتَلَ تِسْعَةً وَتِسْعِينَ نَفْسًا، فَسَأَلَ عَنْ أَعْلَمِ أَهْلِ الْأَرْضِ، فَدُلَّ عَلَى رَاهِبٍ، فَأَتَاهُ فَقَالَ: إِنَّهُ قَتَلَ تِسْعَةً وَتِسْعِينَ نَفْسًا، فَهَلْ لَهُ مِنْ تَوْبَةٍ؟ فَقَالَ: لَا. فَقَتَلَهُ فَكَمَّلَ بِهِ مِائَةً، ثُمَّ سَأَلَ عَنْ أَعْلَمِ أَهْلِ الْأَرْضِ، فَدُلَّ عَلَى رَجُلٍ عَالِمٍ، فَقَالَ: إِنَّهُ قَتَلَ مِائَةَ نَفْسٍ، فَهَلْ لَهُ مِنْ تَوْبَةٍ؟ فَقَالَ: نَعَمْ، وَمَنْ يَحُولُ بَيْنَهُ وَبَيْنَ التَّوْبَةِ؟ انْطَلِقْ إِلَى أَرْضِ كَذَا وَكَذَا، فَإِنَّ بِهَا أُنَاسًا يَعْبُدُونَ اللَّهَ فَاعْبُدِ اللَّهَ مَعَهُمْ، وَلَا تَرْجِعْ إِلَى أَرْضِكَ فَإِنَّهَا أَرْضُ سَوْءٍ. فَانْطَلَقَ حَتَّى إِذَا نَصَفَ الطَّرِيقَ أَتَاهُ الْمَوْتُ، فَاخْتَصَمَتْ فِيهِ مَلَائِكَةُ الرَّحْمَةِ وَمَلَائِكَةُ الْعَذَابِ.",
    bangla: "তোমাদের পূর্ববর্তী যুগে এক ব্যক্তি ছিল, যে নিরানব্বই জন মানুষকে হত্যা করেছিল। এরপর সে পৃথিবীর সবচেয়ে জ্ঞানী ব্যক্তি সম্পর্কে জানতে চাইল। তাকে একজন সন্ন্যাসীর কাছে পাঠানো হলো। সে গিয়ে বলল, আমি নিরানব্বই জনকে হত্যা করেছি। আমার কি তওবার সুযোগ আছে? সন্ন্যাসী বলল, না। তখন সে তাকেও হত্যা করে একশ জন পূর্ণ করল। এরপর সে আবার পৃথিবীর সবচেয়ে জ্ঞানী ব্যক্তির খোঁজ করল। তাকে একজন আলেমের কাছে পাঠানো হলো। সে বলল, আমি একশ জনকে হত্যা করেছি। আমার কি তওবার সুযোগ আছে? আলেম বললেন, হ্যাঁ। তোমার ও তওবার মাঝে বাধা দেওয়ার কে আছে? তুমি অমুক দেশে চলে যাও। সেখানে কিছু মানুষ আল্লাহর ইবাদত করে। তুমি তাদের সঙ্গে আল্লাহর ইবাদত করো এবং নিজের দেশে ফিরে যেয়ো না, কারণ সেটি খারাপ জায়গা। লোকটি রওনা হলো। অর্ধেক পথ যাওয়ার পর তার মৃত্যু এসে গেল। তখন রহমতের ফেরেশতা ও শাস্তির ফেরেশতারা তাকে নিয়ে মতবিরোধে জড়িয়ে পড়লেন। পরবর্তী অংশে আল্লাহর রহমতে তাকে ক্ষমা করা হয়।",
    reference: "সহিহ মুসলিম, হাদিস: ২৭৬৬"
},

{
    id: 59,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لَا ظِلَّ إِلَّا ظِلُّهُ: الْإِمَامُ الْعَادِلُ، وَشَابٌّ نَشَأَ فِي عِبَادَةِ اللَّهِ، وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ، وَرَجُلَانِ تَحَابَّا فِي اللَّهِ اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ، وَرَجُلٌ طَلَبَتْهُ امْرَأَةٌ ذَاتُ مَنْصِبٍ وَجَمَالٍ فَقَالَ: إِنِّي أَخَافُ اللَّهَ، وَرَجُلٌ تَصَدَّقَ أَخْفَى حَتَّى لَا تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ، وَرَجُلٌ ذَكَرَ اللَّهَ خَالِيًا فَفَاضَتْ عَيْنَاهُ.",
    bangla: "সাত শ্রেণির মানুষকে আল্লাহ তাঁর আরশের ছায়ায় আশ্রয় দেবেন, যেদিন তাঁর ছায়া ছাড়া আর কোনো ছায়া থাকবে না। তারা হলো—১. ন্যায়পরায়ণ শাসক। ২. যে যুবক আল্লাহর ইবাদতের মধ্য দিয়ে বেড়ে উঠেছে। ৩. যার হৃদয় মসজিদের সঙ্গে লেগে থাকে। ৪. যে দুই ব্যক্তি আল্লাহর সন্তুষ্টির জন্য একে অপরকে ভালোবাসে; আল্লাহর জন্যই একত্রিত হয় এবং আল্লাহর জন্যই পৃথক হয়। ৫. যে ব্যক্তিকে কোনো মর্যাদাবান ও সুন্দরী নারী পাপের দিকে আহ্বান করে, কিন্তু সে বলে, আমি আল্লাহকে ভয় করি। ৬. যে ব্যক্তি এত গোপনে দান করে যে তার বাম হাতও জানতে পারে না তার ডান হাত কী দান করেছে। ৭. যে নির্জনে আল্লাহকে স্মরণ করে এবং তার চোখ দিয়ে অশ্রু প্রবাহিত হয়।",
    reference: "সহিহ বুখারি, হাদিস: ৬৬০"
},

{
    id: 60,
    narrator: "আবদুল্লাহ ইবনু উমর (রা.)",
    arabic: "عُذِّبَتِ امْرَأَةٌ فِي هِرَّةٍ سَجَنَتْهَا حَتَّى مَاتَتْ، فَدَخَلَتْ فِيهَا النَّارَ، لَا هِيَ أَطْعَمَتْهَا وَسَقَتْهَا إِذْ حَبَسَتْهَا، وَلَا هِيَ تَرَكَتْهَا تَأْكُلُ مِنْ خَشَاشِ الْأَرْضِ.",
    bangla: "একজন নারী একটি বিড়ালের কারণে শাস্তি পেয়েছিল। সে বিড়ালটিকে আটকে রেখেছিল, ফলে বিড়ালটি মারা যায়। এ কারণে সে জাহান্নামে প্রবেশ করে। সে বিড়ালটিকে বন্দি করে রাখার সময় খাবার বা পানি দেয়নি, আবার তাকে ছেড়েও দেয়নি, যাতে সে নিজে মাটির পোকামাকড় ও অন্যান্য খাবার খেতে পারে।",
    reference: "সহিহ বুখারি, হাদিস: ৩৩১৮"
},

{
    id: 61,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "بَيْنَا رَجُلٌ بِطَرِيقٍ، اشْتَدَّ عَلَيْهِ الْعَطَشُ، فَوَجَدَ بِئْرًا فَنَزَلَ فِيهَا فَشَرِبَ، ثُمَّ خَرَجَ، فَإِذَا كَلْبٌ يَلْهَثُ يَأْكُلُ الثَّرَى مِنَ الْعَطَشِ، فَقَالَ الرَّجُلُ: لَقَدْ بَلَغَ هَذَا الْكَلْبَ مِنَ الْعَطَشِ مِثْلُ الَّذِي كَانَ بَلَغَ مِنِّي، فَنَزَلَ الْبِئْرَ فَمَلَأَ خُفَّهُ مَاءً، ثُمَّ أَمْسَكَهُ بِفِيهِ حَتَّى رَقِيَ، فَسَقَى الْكَلْبَ، فَشَكَرَ اللَّهُ لَهُ فَغَفَرَ لَهُ. قَالُوا: يَا رَسُولَ اللَّهِ، وَإِنَّ لَنَا فِي الْبَهَائِمِ أَجْرًا؟ فَقَالَ: فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ.",
    bangla: "এক ব্যক্তি পথ চলতে চলতে প্রচণ্ড পিপাসার্ত হয়ে পড়ল। সে একটি কূপ পেল, তাতে নেমে পানি পান করল। এরপর বের হয়ে দেখল, একটি কুকুর পিপাসায় হাঁপাচ্ছে এবং ভেজা মাটি চাটছে। লোকটি মনে মনে বলল, কুকুরটিরও আমার মতোই পিপাসা পেয়েছে। সে আবার কূপে নেমে নিজের চামড়ার মোজায় পানি ভরে মুখ দিয়ে ধরে উপরে উঠে এল এবং কুকুরটিকে পানি পান করাল। আল্লাহ তার এই কাজের কদর করলেন এবং তাকে ক্ষমা করে দিলেন। সাহাবিরা জিজ্ঞেস করলেন, হে আল্লাহর রাসুল! পশুপাখির সেবা করলেও কি আমাদের সওয়াব হবে? তিনি বললেন, প্রত্যেক জীবিত প্রাণীর সেবা করার মধ্যেই সওয়াব রয়েছে।",
    reference: "সহিহ বুখারি, হাদিস: ২৩৬৩"
},

{
    id: 62,
    narrator: "আবদুল্লাহ ইবনু উমর (রা.)",
    arabic: "أَلَا كُلُّكُمْ رَاعٍ، وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ، فَالْإِمَامُ الَّذِي عَلَى النَّاسِ رَاعٍ وَهُوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالرَّجُلُ رَاعٍ عَلَى أَهْلِ بَيْتِهِ وَهُوَ مَسْئُولٌ عَنْهُمْ، وَالْمَرْأَةُ رَاعِيَةٌ عَلَى بَيْتِ بَعْلِهَا وَوَلَدِهِ وَهِيَ مَسْئُولَةٌ عَنْهُمْ، وَالْعَبْدُ رَاعٍ عَلَى مَالِ سَيِّدِهِ وَهُوَ مَسْئُولٌ عَنْهُ، أَلَا فَكُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ.",
    bangla: "সাবধান! তোমাদের প্রত্যেকেই দায়িত্বশীল এবং প্রত্যেককে তার দায়িত্ব সম্পর্কে জিজ্ঞাসা করা হবে। শাসক জনগণের দায়িত্বশীল এবং তাকে তার জনগণ সম্পর্কে জবাবদিহি করতে হবে। পুরুষ তার পরিবারের দায়িত্বশীল এবং তাকে তার পরিবার সম্পর্কে জিজ্ঞাসা করা হবে। নারী তার স্বামীর ঘর ও সন্তানদের দায়িত্বশীল এবং তাকে তাদের সম্পর্কে জিজ্ঞাসা করা হবে। আর দাস তার মালিকের সম্পদের দায়িত্বশীল এবং তাকে সে সম্পর্কে জিজ্ঞাসা করা হবে। সুতরাং মনে রেখো, তোমাদের প্রত্যেকেই দায়িত্বশীল এবং প্রত্যেককে তার দায়িত্ব সম্পর্কে জিজ্ঞাসা করা হবে।",
    reference: "সহিহ বুখারি, হাদিস: ৮৯৩"
},

{
    id: 63,
    narrator: "সুহাইব (রা.)",
    arabic: "عَجَبًا لِأَمْرِ الْمُؤْمِنِ، إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ، وَلَيْسَ ذَاكَ لِأَحَدٍ إِلَّا لِلْمُؤْمِنِ، إِنْ أَصَابَتْهُ سَرَّاءُ شَكَرَ، فَكَانَ خَيْرًا لَهُ، وَإِنْ أَصَابَتْهُ ضَرَّاءُ صَبَرَ، فَكَانَ خَيْرًا لَهُ.",
    bangla: "মুমিনের বিষয়টি সত্যিই আশ্চর্যজনক! তার প্রতিটি অবস্থাই তার জন্য কল্যাণকর। আর এই বৈশিষ্ট্য মুমিন ছাড়া অন্য কারও জন্য নয়। তার জীবনে সুখ-সমৃদ্ধি এলে সে আল্লাহর শুকরিয়া আদায় করে, ফলে তা তার জন্য কল্যাণকর হয়। আর তার ওপর বিপদ-আপদ এলে সে ধৈর্য ধারণ করে, ফলে সেটিও তার জন্য কল্যাণকর হয়ে যায়।",
    reference: "সহিহ মুসলিম, হাদিস: ২৯৯৯"
},

{
    id: 64,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَمَنْ سَتَرَ مُسْلِمًا، سَتَرَهُ اللَّهُ فِي الدُّنْيَا وَالْآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ، وَمَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا، سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ.",
    bangla: "যে ব্যক্তি কোনো মুমিনের দুনিয়ার একটি কষ্ট দূর করে দেয়, আল্লাহ কিয়ামতের দিনের তার একটি কষ্ট দূর করে দেবেন। যে ব্যক্তি কোনো অভাবী ও ঋণগ্রস্ত মানুষের জন্য সহজ ব্যবস্থা করে দেয়, আল্লাহ দুনিয়া ও আখিরাতে তার জন্য সহজ ব্যবস্থা করে দেবেন। যে ব্যক্তি কোনো মুসলিমের দোষ গোপন রাখে, আল্লাহ দুনিয়া ও আখিরাতে তার দোষ গোপন রাখবেন। বান্দা যতক্ষণ তার ভাইয়ের সাহায্যে নিয়োজিত থাকে, আল্লাহ ততক্ষণ সেই বান্দার সাহায্যে থাকেন। আর যে ব্যক্তি জ্ঞান অর্জনের উদ্দেশ্যে কোনো পথে চলে, আল্লাহ তার জন্য জান্নাতের পথ সহজ করে দেন।",
    reference: "সহিহ মুসলিম, হাদিস: ২৬৯৯"
},

{
    id: 65,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "إِنَّ اللَّهَ قَالَ: مَنْ عَادَى لِي وَلِيًّا فَقَدْ آذَنْتُهُ بِالْحَرْبِ، وَمَا تَقَرَّبَ إِلَيَّ عَبْدِي بِشَيْءٍ أَحَبَّ إِلَيَّ مِمَّا افْتَرَضْتُ عَلَيْهِ، وَمَا يَزَالُ عَبْدِي يَتَقَرَّبُ إِلَيَّ بِالنَّوَافِلِ حَتَّى أُحِبَّهُ، فَإِذَا أَحْبَبْتُهُ كُنْتُ سَمْعَهُ الَّذِي يَسْمَعُ بِهِ، وَبَصَرَهُ الَّذِي يُبْصِرُ بِهِ، وَيَدَهُ الَّتِي يَبْطِشُ بِهَا، وَرِجْلَهُ الَّتِي يَمْشِي بِهَا، وَإِنْ سَأَلَنِي لَأُعْطِيَنَّهُ، وَلَئِنِ اسْتَعَاذَنِي لَأُعِيذَنَّهُ.",
    bangla: "আল্লাহ বলেন, যে ব্যক্তি আমার কোনো ওলির সঙ্গে শত্রুতা করবে, আমি তার বিরুদ্ধে যুদ্ধ ঘোষণা করব। আমার বান্দা যেসব কাজের মাধ্যমে আমার নৈকট্য লাভ করে, তার মধ্যে আমার কাছে সবচেয়ে প্রিয় হলো সেই কাজগুলো, যা আমি তার ওপর ফরজ করেছি। এরপর আমার বান্দা নফল ইবাদতের মাধ্যমে আমার নৈকট্য অর্জন করতে থাকে, একপর্যায়ে আমি তাকে ভালোবাসি। যখন আমি তাকে ভালোবাসি, তখন আমি তার শ্রবণশক্তি হয়ে যাই, যার দ্বারা সে শোনে; তার দৃষ্টিশক্তি হয়ে যাই, যার দ্বারা সে দেখে; তার হাত হয়ে যাই, যার দ্বারা সে ধরে; এবং তার পা হয়ে যাই, যার দ্বারা সে চলে। সে আমার কাছে কিছু চাইলে আমি তাকে তা দিই এবং আমার কাছে আশ্রয় চাইলে আমি তাকে আশ্রয় দিই।",
    reference: "সহিহ বুখারি, হাদিস: ৬৫০২"
},

{
    id: 66,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "اشْتَرَى رَجُلٌ مِنْ رَجُلٍ عَقَارًا لَهُ، فَوَجَدَ الرَّجُلُ الَّذِي اشْتَرَى الْعَقَارَ فِي عَقَارِهِ جَرَّةً فِيهَا ذَهَبٌ، فَقَالَ لَهُ الَّذِي اشْتَرَى الْعَقَارَ: خُذْ ذَهَبَكَ مِنِّي، إِنَّمَا اشْتَرَيْتُ مِنْكَ الْأَرْضَ، وَلَمْ أَبْتَعْ مِنْكَ الذَّهَبَ. وَقَالَ الَّذِي لَهُ الْأَرْضُ: إِنَّمَا بِعْتُكَ الْأَرْضَ وَمَا فِيهَا، فَتَحَاكَمَا إِلَى رَجُلٍ، فَقَالَ: أَلَكُمَا وَلَدٌ؟ قَالَ أَحَدُهُمَا: لِي غُلَامٌ، وَقَالَ الْآخَرُ: لِي جَارِيَةٌ، قَالَ: أَنْكِحُوا الْغُلَامَ الْجَارِيَةَ، وَأَنْفِقُوا عَلَى أَنْفُسِهِمَا مِنْهُ، وَتَصَدَّقَا.",
    bangla: "এক ব্যক্তি অন্য এক ব্যক্তির কাছ থেকে জমি কিনল। জমির মধ্যে সে একটি সোনাভর্তি কলস পেল। ক্রেতা জমির আগের মালিককে বলল, আপনার সোনা আপনি নিয়ে নিন। আমি আপনার কাছ থেকে শুধু জমি কিনেছি, সোনা কিনিনি। জমির মালিক বলল, আমি জমি এবং তার ভেতরে যা আছে সবই বিক্রি করেছি। এরপর তারা দুজন একজন বিচারকের কাছে গেল। বিচারক জিজ্ঞেস করলেন, তোমাদের কি সন্তান আছে? একজন বলল, আমার একটি ছেলে আছে। অন্যজন বলল, আমার একটি মেয়ে আছে। বিচারক বললেন, তোমাদের সন্তান দুজনের বিয়ে দিয়ে দাও এবং এই সম্পদ থেকে তাদের প্রয়োজন পূরণ করো। অবশিষ্ট সম্পদ সদকা করে দাও।",
    reference: "সহিহ বুখারি, হাদিস: ৩৪৭২"
},

{
    id: 67,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "جَعَلَ اللَّهُ الرَّحْمَةَ مِائَةَ جُزْءٍ، فَأَمْسَكَ عِنْدَهُ تِسْعَةً وَتِسْعِينَ جُزْءًا، وَأَنْزَلَ فِي الْأَرْضِ جُزْءًا وَاحِدًا، فَمِنْ ذَلِكَ الْجُزْءِ يَتَرَاحَمُ الْخَلْقُ، حَتَّى تَرْفَعَ الْفَرَسُ حَافِرَهَا عَنْ وَلَدِهَا خَشْيَةَ أَنْ تُصِيبَهُ.",
    bangla: "আল্লাহ রহমতকে একশ ভাগে বিভক্ত করেছেন। এর নিরানব্বই ভাগ তিনি নিজের কাছে রেখে দিয়েছেন এবং এক ভাগ পৃথিবীতে নাজিল করেছেন। এই এক ভাগ রহমতের কারণেই সৃষ্টিজগৎ একে অপরের প্রতি দয়া প্রদর্শন করে। এমনকি ঘোড়াও তার বাচ্চার ওপর থেকে পা তুলে রাখে, যেন তার বাচ্চা আঘাত না পায়।",
    reference: "সহিহ বুখারি, হাদিস: ৬০০০"
},

{
    id: 68,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ.",
    bangla: "প্রকৃত শক্তিশালী সে নয়, যে কুস্তিতে অন্যকে পরাজিত করতে পারে। বরং প্রকৃত শক্তিশালী সেই ব্যক্তি, যে রাগের সময় নিজেকে নিয়ন্ত্রণ করতে পারে।",
    reference: "সহিহ বুখারি, হাদিস: ৬১১৪"
},

{
    id: 69,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ، وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ.",
    bangla: "নিশ্চয়ই আল্লাহ তোমাদের চেহারা ও সম্পদের দিকে তাকান না। বরং তিনি তোমাদের অন্তর এবং আমলের দিকে তাকান।",
    reference: "সহিহ মুসলিম, হাদিস: ২৫৬৪"
},

{
    id: 70,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ.",
    bangla: "যে ব্যক্তি আল্লাহ ও আখিরাতের প্রতি বিশ্বাস রাখে, সে যেন ভালো কথা বলে অথবা চুপ থাকে। যে ব্যক্তি আল্লাহ ও আখিরাতের প্রতি বিশ্বাস রাখে, সে যেন তার প্রতিবেশীর সম্মান করে। আর যে ব্যক্তি আল্লাহ ও আখিরাতের প্রতি বিশ্বাস রাখে, সে যেন তার অতিথির সম্মান করে।",
    reference: "সহিহ বুখারি, হাদিস: ৬০১৮"
},

{
    id: 71,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ، وَلَا تَحَسَّسُوا، وَلَا تَجَسَّسُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَلَا تَبَاغَضُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا.",
    bangla: "তোমরা ধারণা-অনুমান থেকে বেঁচে থাকো। কারণ ধারণা সবচেয়ে মিথ্যা কথা। তোমরা অন্যের গোপন বিষয় অনুসন্ধান করো না, গুপ্তচরবৃত্তি করো না, একে অপরের প্রতি হিংসা করো না, সম্পর্ক ছিন্ন করো না এবং পরস্পরের প্রতি বিদ্বেষ পোষণ করো না। বরং আল্লাহর বান্দা হিসেবে পরস্পর ভাই ভাই হয়ে থাকো।",
    reference: "সহিহ বুখারি, হাদিস: ৬০৬৪"
},

{
    id: 72,
    narrator: "আনাস ইবনু মালিক (রা.)",
    arabic: "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا.",
    bangla: "তোমরা মানুষের জন্য সহজ করো, কঠিন করো না। সুসংবাদ দাও, মানুষকে বিমুখ করে দিও না।",
    reference: "সহিহ বুখারি, হাদিস: ৬৯"
},

{
    id: 73,
    narrator: "আবদুল্লাহ ইবনু মাসউদ (রা.)",
    arabic: "عَلَيْكُمْ بِالصِّدْقِ، فَإِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ، وَمَا يَزَالُ الرَّجُلُ يَصْدُقُ وَيَتَحَرَّى الصِّدْقَ حَتَّى يُكْتَبَ عِنْدَ اللَّهِ صِدِّيقًا، وَإِيَّاكُمْ وَالْكَذِبَ، فَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ.",
    bangla: "তোমরা সত্যবাদিতা অবলম্বন করো। কারণ সত্যবাদিতা নেকির পথে পরিচালিত করে এবং নেকি জান্নাতের পথে পরিচালিত করে। মানুষ সত্য বলতে থাকে এবং সত্যের অনুসন্ধান করতে থাকে, একসময় আল্লাহর কাছে তাকে সত্যবাদী হিসেবে লিখে দেওয়া হয়। আর তোমরা মিথ্যা থেকে বেঁচে থাকো। কারণ মিথ্যা পাপের পথে পরিচালিত করে এবং পাপ জাহান্নামের পথে পরিচালিত করে।",
    reference: "সহিহ মুসলিম, হাদিস: ২৬০৭"
},

{
    id: 74,
    narrator: "আবু হুরায়রা (রা.)",
    arabic: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ.",
    bangla: "যে ব্যক্তি কোনো মুমিনের দুনিয়ার একটি কষ্ট দূর করে দেয়, আল্লাহ কিয়ামতের দিনের তার একটি কষ্ট দূর করে দেবেন। যে ব্যক্তি কোনো অভাবগ্রস্ত মানুষের জন্য সহজ ব্যবস্থা করে দেয়, আল্লাহ দুনিয়া ও আখিরাতে তার জন্য সহজ ব্যবস্থা করে দেবেন। আর বান্দা যতক্ষণ তার ভাইয়ের সাহায্যে নিয়োজিত থাকে, আল্লাহ ততক্ষণ সেই বান্দার সাহায্যে থাকেন।",
    reference: "সহিহ মুসলিম, হাদিস: ২৬৯৯"
},



 ];
       
        

// ============================================
// MISBAH - HADITH PAGE FUNCTIONALITY
// ============================================

// Open Hadith Page
function openHadithPage() {
    const page = document.getElementById("hadithPage");

    if (!page) {
        alert("Hadith page HTML was not found!");
        return;
    }

    page.style.display = "block";
    page.style.position = "fixed";
    page.style.inset = "0";
    page.style.zIndex = "9999";
    page.style.overflowY = "auto";

    const bottomNav = document.querySelector(".bottom-nav");
    if (bottomNav) bottomNav.style.display = "none";

    renderHadiths();
}


// Display Hadiths
function renderHadiths() {
    const grid = document.getElementById("hadithGrid");
    const search = document.getElementById("hadithSearch");

    if (!grid) return;

    const query = search ? search.value.trim().toLowerCase() : "";

    const filtered = hadithData.filter(hadith => {
        return (
            hadith.arabic.includes(query) ||
            hadith.bangla.toLowerCase().includes(query) ||
            hadith.reference.toLowerCase().includes(query) ||
            (hadith.narrator || "").toLowerCase().includes(query)
        );
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <p style="text-align:center;padding:25px;color:#555;">
                No Hadith Found
            </p>
        `;
        return;
    }

    grid.innerHTML = filtered.map(hadith => {
        const isFavorite = favoriteHadiths.includes(hadith.id);

        return `
            <div class="hadith-card">

                <button
                    class="hadith-favorite"
                    data-hadith-favorite="${hadith.id}"
                >${isFavorite ? "♥" : "♡"}</button>

                <p class="hadith-number">
                    HADITH ${hadith.id}
                </p>

                <div class="hadith-narrator">
                    বর্ণনাকারী: ${hadith.narrator || "উল্লেখ নেই"}
                </div>

                <div class="hadith-arabic" dir="rtl">
                    ${hadith.arabic}
                </div>

                <div class="hadith-bangla">
                    ${hadith.bangla}
                </div>

                <div class="hadith-reference">
                    ${hadith.reference}
                </div>

                

            </div>
        `;
    }).join("");
}


// Search Hadith
document.getElementById("hadithSearch")?.addEventListener(
    "input",
    renderHadiths
);


// Favorite Hadith
document.getElementById("hadithGrid")?.addEventListener(
    "click",
    function(event) {
        const button = event.target.closest("[data-hadith-favorite]");

        if (!button) return;

        const id = Number(button.dataset.hadithFavorite);

        if (favoriteHadiths.includes(id)) {
            favoriteHadiths = favoriteHadiths.filter(item => item !== id);
        } else {
            favoriteHadiths.push(id);
        }

        localStorage.setItem(
            "misbahFavoriteHadiths",
            JSON.stringify(favoriteHadiths)
        );

        renderHadiths();
    }
);


// Back to Home
document.getElementById("hadithBack")?.addEventListener(
    "click",
    function() {
        document.getElementById("hadithPage").style.display = "none";

        const bottomNav = document.querySelector(".bottom-nav");
        if (bottomNav) bottomNav.style.display = "flex";
    }
);


// Open Hadith from Home Feature
document.addEventListener("click", function(event) {
    const card = event.target.closest(".feature-card");

    if (card && card.dataset.feature === "Hadith") {
        event.preventDefault();
        event.stopImmediatePropagation();

        openHadithPage();
    }
}, true);

console.log("MISBAH Hadith Feature Ready!");
document.querySelectorAll(".feature-card").forEach(card => {
    if (card.dataset.feature === "Hadith") {
        card.addEventListener("click", function(event) {
            event.preventDefault();
            event.stopImmediatePropagation();
            openHadithPage();
        }, true);
    }
});


// ============================================
// MISBAH | DUA PAGE FUNCTIONS
// ============================================

let currentDuaCategory = "সব";
let currentDuaAudio = null;
let currentDuaButton = null;


// OPEN DUA PAGE
function openDuaPage() {
    const page = document.getElementById("duaPage");

    if (!page) {
        alert("Dua page not found!");
        return;
    }

    page.style.display = "block";
    document.body.style.overflow = "hidden";

    currentDuaCategory = "সব";

    const searchInput = document.getElementById("duaSearch");
    if (searchInput) searchInput.value = "";

    document.querySelectorAll(".dua-category").forEach(btn => {
        btn.classList.remove("active");
    });

    const firstCategory = document.querySelector(".dua-category");
    if (firstCategory) firstCategory.classList.add("active");

    renderDuas();
}


// CLOSE DUA PAGE
function closeDuaPage() {
    const page = document.getElementById("duaPage");

    if (page) {
        page.style.display = "none";
    }

    document.body.style.overflow = "";

    if (currentDuaAudio) {
        currentDuaAudio.pause();
        currentDuaAudio.currentTime = 0;
        currentDuaAudio = null;
    }

    if (currentDuaButton) {
        currentDuaButton.innerHTML = "🔊 দোয়া শুনুন";
        currentDuaButton = null;
    }
}


// FILTER DUA
function filterDuas(category, button) {
    currentDuaCategory = category;

    document.querySelectorAll(".dua-category").forEach(btn => {
        btn.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    renderDuas();
}


// ============================================
// DUA COLLECTION
// ============================================


const duaData = [

    {
        category: "ঘুম",
        title: "ঘুমানোর দোয়া",
        arabic: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا",
        meaning: "হে আল্লাহ! আপনার নামেই আমি মৃত্যুবরণ করি এবং জীবিত হই।"
    },

    {
        category: "ঘুম",
        title: "ঘুম থেকে ওঠার দোয়া",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        meaning: "সকল প্রশংসা আল্লাহর জন্য, যিনি আমাদের মৃত্যুর পর জীবিত করেছেন এবং আমরা তাঁর দিকেই ফিরে যাব।",
        audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-001.mp3"
    },

    {
        category: "খাবার",
        title: "খাওয়ার আগে দোয়া",
        arabic: "بِسْمِ اللَّهِ",
        meaning: "আল্লাহর নামে শুরু করছি।",
        audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-178-1.mp3"
    },

    {
        category: "খাবার",
        title: "খাওয়ার পরে দোয়া",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        meaning: "সকল প্রশংসা আল্লাহর জন্য, যিনি আমাকে এই খাবার খাইয়েছেন এবং আমার কোনো শক্তি ও সামর্থ্য ছাড়াই তা রিজিক হিসেবে দিয়েছেন।",
        audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-180.mp3"
    },

    {
        category: "ঘর",
        title: "ঘর থেকে বের হওয়ার দোয়া",
        arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        meaning: "আল্লাহর নামে বের হচ্ছি। আল্লাহর ওপর ভরসা করলাম। আল্লাহর সাহায্য ছাড়া কোনো শক্তি ও সামর্থ্য নেই।",
         audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-016.mp3"
},

    {
        category: "ঘর",
        title: "ঘরে প্রবেশের দোয়া",
        arabic: "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        meaning: "আল্লাহর নামে আমরা প্রবেশ করলাম, আল্লাহর নামেই বের হলাম এবং আমাদের প্রতিপালক আল্লাহর ওপর ভরসা করলাম।",
          audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-018.mp3"
},
    

    {
        category: "সফর",
        title: "সফরের দোয়া",
        arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
        meaning: "পবিত্র সেই সত্তা, যিনি এই বাহনকে আমাদের অধীন করে দিয়েছেন। নিশ্চয়ই আমরা আমাদের প্রতিপালকের কাছেই ফিরে যাব।"
    },

    {
        category: "ক্ষমা",
        title: "ক্ষমা প্রার্থনার দোয়া",
        arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
        meaning: "হে আমার প্রতিপালক! আমাকে ক্ষমা করুন এবং আমার তওবা কবুল করুন। নিশ্চয়ই আপনি তওবা কবুলকারী, পরম দয়ালু।"
    },

    {
        category: "সকাল ও সন্ধ্যা",
        title: "দুনিয়া ও আখিরাতের কল্যাণের দোয়া",
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        meaning: "হে আমাদের প্রতিপালক! আমাদের দুনিয়াতে ও আখিরাতে কল্যাণ দিন এবং জাহান্নামের শাস্তি থেকে রক্ষা করুন।",
        audioUrl: "https://audio.opendua.org/hisn/v0.0.2/OD-235.mp3"
    },

    {
        category: "ক্ষমা",
        title: "ইলম বৃদ্ধির দোয়া",
        arabic: "رَبِّ زِدْنِي عِلْمًا",
        meaning: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।"
    }

];


// ============================================
// DISPLAY DUAS
// ============================================

function renderDuas() {
    const list = document.getElementById("duaList");
    const searchInput = document.getElementById("duaSearch");

    if (!list) return;

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : "";

    const filteredDuas = duaData.filter(dua => {

        const matchesCategory =
            currentDuaCategory === "সব" ||
            dua.category === currentDuaCategory;

        const searchableText = (
            dua.title + " " +
            dua.category + " " +
            dua.arabic + " " +
            dua.meaning
        ).toLowerCase();

        return matchesCategory &&
            searchableText.includes(searchText);
    });

    let html = `
        <p style="
            color:#80652f;
            font-size:13px;
            margin-bottom:10px;
        ">
            মোট ${filteredDuas.length}টি দোয়া
        </p>
    `;

    if (filteredDuas.length === 0) {
        list.innerHTML = html + `
            <p style="
                text-align:center;
                padding:25px;
                color:#777;
            ">
                কোনো দোয়া পাওয়া যায়নি।
            </p>
        `;
        return;
    }

    html += filteredDuas.map(dua => `

        <article style="
            background:#fffefa;
            border:1px solid #dfd2b5;
            border-radius:18px;
            padding:20px 17px;
            box-shadow:0 5px 15px rgba(120,95,45,0.06);
        ">

            <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                gap:10px;
                margin-bottom:18px;
            ">

                <h3 style="
                    font-size:16px;
                    color:#075b46;
                ">
                    ${dua.title}
                </h3>

                <span style="
                    background:#f0e6d1;
                    color:#80652f;
                    padding:6px 11px;
                    border-radius:20px;
                    font-size:11px;
                ">
                    ${dua.category}
                </span>

            </div>

            <p dir="rtl" lang="ar" style="
                font-family:'Amiri',serif;
                font-size:28px;
                line-height:2;
                text-align:right;
                color:#075b46;
                margin-bottom:16px;
            ">
                ${dua.arabic}
            </p>

            ${dua.audioUrl ? `
                <button
                    type="button"
                    class="dua-audio-button"
                    data-audio-url="${dua.audioUrl}"
                    style="
                        background:#075b46;
                        color:white;
                        border:none;
                        border-radius:25px;
                        padding:10px 18px;
                        font-size:13px;
                        cursor:pointer;
                        margin-bottom:15px;
                    "
                >
                    🔊 দোয়া শুনুন
                </button>
            ` : ""}

            <div style="
                background:#f8f4e9;
                border-radius:12px;
                padding:13px;
            ">

                <p style="
                    font-size:12px;
                    color:#9b7c3e;
                    margin-bottom:7px;
                ">
                    বাংলা অর্থ
                </p>

                <p style="
                    font-size:14px;
                    line-height:1.9;
                    color:#333;
                ">
                    ${dua.meaning}
                </p>

            </div>

        </article>

    `).join("");

    list.innerHTML = html;
}




// ============================================
// DUA AUDIO PLAYER
// ============================================

function playDuaAudio(url, button) {

    // Same button: pause or resume
    if (currentDuaAudio && currentDuaButton === button) {

        if (!currentDuaAudio.paused) {
            currentDuaAudio.pause();
            button.innerHTML = "🔊 দোয়া শুনুন";
            return;
        }

        currentDuaAudio.play()
            .then(() => {
                button.innerHTML = "⏸ থামান";
            })
            .catch(() => {
                button.innerHTML = "🔊 আবার চেষ্টা করুন";
            });

        return;
    }

    // Stop previous audio
    if (currentDuaAudio) {
        currentDuaAudio.pause();
        currentDuaAudio.currentTime = 0;
    }

    if (currentDuaButton) {
        currentDuaButton.innerHTML = "🔊 দোয়া শুনুন";
    }

    currentDuaAudio = new Audio(url);
    currentDuaButton = button;

    button.innerHTML = "⏳ লোড হচ্ছে...";

    currentDuaAudio.onended = function () {
        button.innerHTML = "🔊 আবার শুনুন";
    };

    currentDuaAudio.onerror = function () {
        button.innerHTML = "🔊 আবার চেষ্টা করুন";
        alert("অডিও চালানো যাচ্ছে না। ইন্টারনেট সংযোগ পরীক্ষা করো।");
    };

    currentDuaAudio.play()
        .then(() => {
            button.innerHTML = "⏸ থামান";
        })
        .catch(() => {
            button.innerHTML = "🔊 আবার চেষ্টা করুন";
        });
}


// AUDIO BUTTON CLICK
document.addEventListener("click", function(event) {

    const button = event.target.closest(".dua-audio-button");

    if (!button) return;

    const audioUrl = button.dataset.audioUrl;

    if (audioUrl) {
        playDuaAudio(audioUrl, button);
    }

});
// ======================================
// MISBAH | QURAN SURAH LIST
// ======================================

let misbahSurahData = [];

async function openSurahList() {

    const menu = document.querySelector(".quran-menu");
    const heading = document.querySelector(".quran-section-title");
    const welcome = document.querySelector(".quran-welcome");
    const continueBox = document.querySelector(".quran-continue");

    const section = document.getElementById("surahListSection");

    if (!section) return;

    if (menu) menu.style.display = "none";
    if (heading) heading.style.display = "none";
    if (welcome) welcome.style.display = "none";
    if (continueBox) continueBox.style.display = "none";

    section.style.display = "block";

    if (misbahSurahData.length > 0) {
        displaySurahs(misbahSurahData);
        return;
    }

    document.getElementById("surahList").innerHTML =
        "<p>সূরার তালিকা লোড হচ্ছে...</p>";

    try {

        const response = await fetch(
            "https://api.alquran.cloud/v1/surah"
        );

        if (!response.ok) {
            throw new Error("Network error");
        }

        const result = await response.json();

        if (result.code !== 200) {
            throw new Error("Data loading failed");
        }

        misbahSurahData = result.data;

        displaySurahs(misbahSurahData);

    } catch (error) {

        document.getElementById("surahList").innerHTML = `
            <p style="color:#b44;text-align:center;padding:20px;">
                সূরার তালিকা লোড করা যায়নি।
                ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করো।
            </p>

            <button onclick="openSurahList()">
                আবার চেষ্টা করো
            </button>
        `;

    }
}


// DISPLAY SURAH LIST

function displaySurahs(surahs) {

    const list = document.getElementById("surahList");

    if (!list) return;

    if (surahs.length === 0) {

        list.innerHTML =
            "<p style='text-align:center;'>কোনো সূরা পাওয়া যায়নি।</p>";

        return;
    }

    list.innerHTML = surahs.map(surah => `

        <div class="surah-item"
             onclick="selectSurah(${surah.number})">

            <div class="surah-number">
                ${surah.number}
            </div>

            <div class="surah-info">

                <strong>${surah.englishName}</strong>

                <small>
                    ${surah.name} · ${surah.numberOfAyahs} আয়াত
                </small>

            </div>

            <div class="surah-arabic-name">
                ${surah.name}
            </div>

        </div>

    `).join("");

}


// SEARCH SURAH

function filterSurahs() {

    const search = document
        .getElementById("surahSearch")
        .value
        .toLowerCase()
        .trim();

    const filtered = misbahSurahData.filter(surah => {

        return (
            surah.name.includes(search) ||
            surah.englishName.toLowerCase().includes(search) ||
            surah.englishNameTranslation.toLowerCase().includes(search) ||
            String(surah.number).includes(search)
        );

    });

    displaySurahs(filtered);

}


// SELECT SURAH

function selectSurah(number) {
    openQuranReader(number);
}


// CLOSE SURAH LIST

function closeSurahList() {

    const section = document.getElementById("surahListSection");

    if (section) section.style.display = "none";

    const menu = document.querySelector(".quran-menu");
    const heading = document.querySelector(".quran-section-title");
    const welcome = document.querySelector(".quran-welcome");
    const continueBox = document.querySelector(".quran-continue");

    if (menu) menu.style.display = "grid";
    if (heading) heading.style.display = "block";
    if (welcome) welcome.style.display = "block";
    if (continueBox) continueBox.style.display = "flex";

}

// ============================================
// MISBAH | QURAN READER
// Arabic + Muhiuddin Khan Bangla Translation
// Complete Surah Audio - Mishary Alafasy
// ============================================

let misbahCurrentSurahAudio = null;
let misbahReaderCache = {};

async function openQuranReader(surahNumber) {
    const surah = misbahSurahData.find(item => item.number === Number(surahNumber));
    if (!surah) {
        alert("সূরার তথ্য পাওয়া যায়নি। আবার সূরার তালিকা থেকে নির্বাচন করো।");
        return;
    }

    // Stop any previously playing surah audio.
    if (misbahCurrentSurahAudio) {
        misbahCurrentSurahAudio.pause();
        misbahCurrentSurahAudio = null;
    }

    let reader = document.getElementById("misbahQuranReader");
    if (!reader) {
        reader = document.createElement("section");
        reader.id = "misbahQuranReader";
        reader.style.cssText = `
            position:fixed;
            inset:0;
            z-index:100000;
            overflow-y:auto;
            box-sizing:border-box;
            padding:18px 15px 45px;
            background:linear-gradient(145deg,#fffefa,#f8f4e9,#f1ead9);
            color:#222;
            font-family:Arial,sans-serif;
        `;
        document.body.appendChild(reader);
    }

    reader.style.display = "block";
    reader.innerHTML = `
        <div style="max-width:760px;margin:0 auto;">
            <div style="display:flex;flex-wrap:wrap;gap:9px;margin-bottom:20px;">
                <button id="misbahReaderBack" type="button" style="
                    border:1px solid #dfc994;background:#fffefa;color:#075b46;
                    border-radius:12px;padding:10px 14px;font-size:13px;
                    font-weight:bold;cursor:pointer;">
                    ← সূরার তালিকা
                </button>
                <button id="misbahOpenBookmarks" type="button" style="
                    border:1px solid #dfc994;background:#f5efdf;color:#80652f;
                    border-radius:12px;padding:10px 14px;font-size:13px;
                    font-weight:bold;cursor:pointer;">
                    ☆ সংরক্ষিত আয়াত
                </button>
            </div>

            <div style="text-align:center;padding:22px 12px;margin-bottom:18px;
                background:linear-gradient(145deg,#fffefa,#f5efdf);
                border:1px solid #e5d3a8;border-radius:20px;">
                <p style="font-size:12px;letter-spacing:2px;color:#a98743;margin:0 0 9px;">
                    MISBAH • AL-QURAN
                </p>
                <h2 style="font-size:25px;color:#075b46;margin:0 0 7px;">
                    ${surah.englishName}
                </h2>
                <div dir="rtl" style="font-family:Amiri,serif;font-size:27px;color:#a98743;">
                    ${surah.name}
                </div>
                <p style="font-size:12px;color:#77705f;margin:9px 0 0;">
                    সূরা ${surah.number} · ${surah.numberOfAyahs} আয়াত · ${surah.revelationType === "Meccan" ? "মাক্কী" : "মাদানী"}
                </p>
            </div>

            <div style="padding:17px;background:#fffefa;border:1px solid #e8d9b5;
                border-radius:17px;margin-bottom:20px;">
                <div style="font-size:14px;font-weight:bold;color:#075b46;margin-bottom:10px;">
                    🔊 তিলাওয়াত — Mishary Rashid Alafasy
                </div>
                <audio id="misbahSurahAudio" controls preload="none"
                    style="width:100%;height:42px;">
                    <source src="https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/${surah.number}.mp3" type="audio/mpeg">
                    তোমার ব্রাউজার অডিও সমর্থন করে না।
                </audio>
                <p style="font-size:11px;line-height:1.6;color:#81765f;margin:9px 0 0;">
                    সম্পূর্ণ সূরার অডিও শুনতে Play চাপো। অডিও চালাতে ইন্টারনেট প্রয়োজন।
                </p>
            </div>

            <div id="misbahAyahContainer">
                <p style="text-align:center;padding:35px 10px;color:#80652f;">
                    আরবি আয়াত ও বাংলা অর্থ লোড হচ্ছে...
                </p>
            </div>
        </div>
    `;

    reader.querySelector("#misbahReaderBack").addEventListener("click", closeQuranReader);
    reader.querySelector("#misbahOpenBookmarks").addEventListener("click", openQuranBookmarks);

    const audio = reader.querySelector("#misbahSurahAudio");
    misbahCurrentSurahAudio = audio;
    audio.addEventListener("error", () => {
        const note = reader.querySelector("#misbahAudioError");
        if (note) note.textContent = "এই মুহূর্তে অডিও লোড করা যাচ্ছে না। ইন্টারনেট সংযোগ পরীক্ষা করো।";
    });

    const container = reader.querySelector("#misbahAyahContainer");

    try {
        let ayahs = misbahReaderCache[surah.number];

        if (!ayahs) {
            const response = await fetch(
                `https://api.alquran.cloud/v1/surah/${surah.number}/editions/quran-uthmani,bn.bengali`
            );

            if (!response.ok) throw new Error("Network response failed");

            const result = await response.json();

            if (result.code !== 200 || !Array.isArray(result.data) || result.data.length < 2) {
                throw new Error("Quran data unavailable");
            }

            const arabicEdition = result.data[0];
            const banglaEdition = result.data[1];

            if (!arabicEdition.ayahs || !banglaEdition.ayahs ||
                arabicEdition.ayahs.length !== banglaEdition.ayahs.length) {
                throw new Error("Ayah data mismatch");
            }

            ayahs = arabicEdition.ayahs.map((ayah, index) => ({
                number: ayah.numberInSurah,
                arabic: ayah.text,
                bangla: banglaEdition.ayahs[index].text
            }));

            misbahReaderCache[surah.number] = ayahs;
        }

        if (!document.getElementById("misbahQuranReader") ||
            document.getElementById("misbahQuranReader").style.display === "none") return;

        container.innerHTML = ayahs.map(ayah => {
            const saved = isQuranAyahBookmarked(surah.number, ayah.number);
            return `
            <article id="misbah-ayah-${ayah.number}" style="
                background:#fffefa;border:1px solid #e8d9b5;border-radius:17px;
                padding:19px 16px;margin-bottom:13px;
                box-shadow:0 4px 13px rgba(120,95,40,.05);">

                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;
                    margin-bottom:14px;">
                    <span style="width:31px;height:31px;display:flex;align-items:center;
                        justify-content:center;border-radius:50%;background:#f3ead6;
                        color:#9b7c3e;font-size:12px;font-weight:bold;">
                        ${ayah.number}
                    </span>
                    <button type="button" class="misbah-bookmark-btn"
                        data-surah="${surah.number}" data-ayah="${ayah.number}"
                        style="border:1px solid #e5d3a8;border-radius:20px;padding:7px 11px;
                        background:${saved ? '#f3ead6' : '#fffefa'};color:#96763a;cursor:pointer;font-size:12px;">
                        ${saved ? '★ সংরক্ষিত' : '☆ Bookmark'}
                    </button>
                </div>

                <p dir="rtl" lang="ar" style="
                    font-family:Amiri,serif;font-size:27px;line-height:2.05;
                    text-align:right;color:#222;margin:0 0 17px;">
                    ${ayah.arabic}
                </p>

                <div style="border-top:1px solid #eee5d2;padding-top:13px;">
                    <p style="font-size:11px;color:#a98743;font-weight:bold;margin:0 0 7px;">
                        বাংলা অর্থ — মুহিউদ্দীন খান
                    </p>
                    <p lang="bn" style="font-size:15px;line-height:1.95;color:#38342d;margin:0;">
                        ${ayah.bangla}
                    </p>
                </div>
                <button type="button" class="misbah-continue-from-ayah"
                    data-surah="${surah.number}" data-ayah="${ayah.number}"
                    style="margin-top:14px;border:0;border-radius:20px;padding:9px 13px;
                    background:#f5efdf;color:#80652f;font-size:12px;cursor:pointer;">
                    এখান থেকে পড়া চালিয়ে যান
                </button>
                <button type="button" class="misbah-mark-ayah-read"
                    data-surah="${surah.number}" data-ayah="${ayah.number}"
                    style="margin:14px 0 0 7px;border:1px solid #d9c28f;border-radius:20px;
                    padding:9px 13px;background:${isQuranAyahReadToday(surah.number, ayah.number) ? '#e8f0e8' : '#fffefa'};
                    color:${isQuranAyahReadToday(surah.number, ayah.number) ? '#356b45' : '#80652f'};font-size:12px;cursor:pointer;">
                    ${isQuranAyahReadToday(surah.number, ayah.number) ? '✓ আজ পড়া হয়েছে' : 'পড়া হয়েছে'}
                </button>
            </article>
        `;
        }).join("");

        container.querySelectorAll('.misbah-bookmark-btn').forEach(button => {
            button.addEventListener('click', () => {
                const sn = Number(button.dataset.surah);
                const an = Number(button.dataset.ayah);
                const ayah = ayahs.find(item => item.number === an);
                toggleQuranBookmark(sn, surah, ayah);
                const nowSaved = isQuranAyahBookmarked(sn, an);
                button.textContent = nowSaved ? '★ সংরক্ষিত' : '☆ Bookmark';
                button.style.background = nowSaved ? '#f3ead6' : '#fffefa';
            });
        });

        container.querySelectorAll('.misbah-continue-from-ayah').forEach(button => {
            button.addEventListener('click', () => {
                saveQuranContinue(Number(button.dataset.surah), Number(button.dataset.ayah));
                button.textContent = '✓ পড়ার জায়গা সংরক্ষিত';
            });
        });

        container.querySelectorAll('.misbah-mark-ayah-read').forEach(button => {
            button.addEventListener('click', () => {
                const sn = Number(button.dataset.surah);
                const an = Number(button.dataset.ayah);
                const added = markQuranAyahRead(sn, an);
                button.textContent = '✓ আজ পড়া হয়েছে';
                button.style.background = '#e8f0e8';
                button.style.color = '#356b45';
                if (added) {
                    const goalStatus = document.getElementById('misbahGoalQuickStatus');
                    if (goalStatus) goalStatus.textContent = getQuranTodayCount() + ' / ' + getQuranDailyTarget() + ' আয়াত';
                }
            });
        });

    } catch (error) {
        container.innerHTML = `
            <div style="text-align:center;padding:25px 15px;background:#fffefa;
                border:1px solid #e8d9b5;border-radius:16px;">
                <p style="color:#9a5548;font-size:14px;line-height:1.8;">
                    আয়াতগুলো লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করো।
                </p>
                <button type="button" id="misbahRetryReader" style="
                    border:0;border-radius:10px;background:#075b46;color:white;
                    padding:11px 18px;font-size:13px;cursor:pointer;">
                    আবার চেষ্টা করো
                </button>
            </div>
        `;
        const retry = container.querySelector("#misbahRetryReader");
        if (retry) retry.addEventListener("click", () => openQuranReader(surah.number));
    }
}

// ============================================
// MISBAH | QURAN BOOKMARK + CONTINUE READING
// ============================================

function getQuranBookmarks() {
    try { return JSON.parse(localStorage.getItem("misbahQuranBookmarks") || "[]"); }
    catch (e) { return []; }
}

function isQuranAyahBookmarked(surahNumber, ayahNumber) {
    return getQuranBookmarks().some(item =>
        Number(item.surahNumber) === Number(surahNumber) &&
        Number(item.ayahNumber) === Number(ayahNumber)
    );
}

function toggleQuranBookmark(surahNumber, surah, ayah) {
    let items = getQuranBookmarks();
    const exists = items.some(item => Number(item.surahNumber) === Number(surahNumber) && Number(item.ayahNumber) === Number(ayah.number));
    if (exists) {
        items = items.filter(item => !(Number(item.surahNumber) === Number(surahNumber) && Number(item.ayahNumber) === Number(ayah.number)));
    } else {
        items.push({
            surahNumber: Number(surahNumber),
            surahName: surah.englishName,
            surahArabic: surah.name,
            ayahNumber: Number(ayah.number),
            arabic: ayah.arabic,
            bangla: ayah.bangla
        });
    }
    localStorage.setItem("misbahQuranBookmarks", JSON.stringify(items));
}

function saveQuranContinue(surahNumber, ayahNumber) {
    localStorage.setItem("misbahQuranContinue", JSON.stringify({
        surahNumber: Number(surahNumber), ayahNumber: Number(ayahNumber)
    }));
}

function continueQuranReading() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem("misbahQuranContinue") || "null"); }
    catch (e) { saved = null; }
    if (!saved || !saved.surahNumber) {
        openSurahList();
        return;
    }
    openQuranReader(saved.surahNumber).then(() => {
        const target = document.getElementById(`misbah-ayah-${saved.ayahNumber || 1}`);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
}

function openQuranBookmarks() {
    const items = getQuranBookmarks();
    let reader = document.getElementById("misbahQuranReader");
    if (!reader) {
        reader = document.createElement("section");
        reader.id = "misbahQuranReader";
        reader.style.cssText = `position:fixed;inset:0;z-index:100000;overflow-y:auto;box-sizing:border-box;padding:18px 15px 45px;background:linear-gradient(145deg,#fffefa,#f8f4e9,#f1ead9);color:#222;font-family:Arial,sans-serif;`;
        document.body.appendChild(reader);
    }
    if (misbahCurrentSurahAudio) { misbahCurrentSurahAudio.pause(); misbahCurrentSurahAudio = null; }
    reader.style.display = "block";
    reader.innerHTML = `
        <div style="max-width:760px;margin:0 auto;">
            <button id="misbahBookmarksBack" type="button" style="border:1px solid #dfc994;background:#fffefa;color:#075b46;border-radius:12px;padding:10px 15px;cursor:pointer;margin-bottom:18px;">← ফিরে যাও</button>
            <h2 style="color:#075b46;margin:0 0 6px;">⭐ সংরক্ষিত আয়াত</h2>
            <p style="color:#81765f;font-size:13px;margin:0 0 18px;">তোমার Bookmark করা আয়াতগুলো এখানে থাকবে।</p>
            <div id="misbahBookmarkList">
                ${items.length ? items.map(item => `
                    <article style="background:#fffefa;border:1px solid #e8d9b5;border-radius:16px;padding:17px;margin-bottom:12px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;">
                            <strong style="color:#075b46;font-size:13px;">${item.surahName} · আয়াত ${item.ayahNumber}</strong>
                            <button type="button" class="misbah-remove-bookmark" data-surah="${item.surahNumber}" data-ayah="${item.ayahNumber}" style="border:0;background:#f5efdf;color:#96763a;border-radius:15px;padding:7px 10px;cursor:pointer;">সরান</button>
                        </div>
                        <p dir="rtl" style="font-family:Amiri,serif;font-size:25px;line-height:2;text-align:right;color:#222;">${item.arabic}</p>
                        <p style="font-size:14px;line-height:1.9;color:#38342d;border-top:1px solid #eee5d2;padding-top:10px;">${item.bangla}</p>
                        <button type="button" class="misbah-open-saved-ayah" data-surah="${item.surahNumber}" data-ayah="${item.ayahNumber}" style="border:0;background:#075b46;color:white;border-radius:18px;padding:9px 13px;cursor:pointer;font-size:12px;">আয়াতটি খুলুন</button>
                    </article>
                `).join("") : '<p style="background:#fffefa;padding:20px;border-radius:15px;color:#81765f;text-align:center;">এখনো কোনো আয়াত Bookmark করা হয়নি।</p>'}
            </div>
        </div>`;
    reader.querySelector('#misbahBookmarksBack').addEventListener('click', () => {
        const saved = JSON.parse(localStorage.getItem("misbahQuranContinue") || "null");
        if (saved && saved.surahNumber) openQuranReader(saved.surahNumber);
        else closeQuranReader();
    });
    reader.querySelectorAll('.misbah-remove-bookmark').forEach(button => button.addEventListener('click', () => {
        const sn = Number(button.dataset.surah), an = Number(button.dataset.ayah);
        const next = getQuranBookmarks().filter(item => !(Number(item.surahNumber) === sn && Number(item.ayahNumber) === an));
        localStorage.setItem("misbahQuranBookmarks", JSON.stringify(next));
        openQuranBookmarks();
    }));
    reader.querySelectorAll('.misbah-open-saved-ayah').forEach(button => button.addEventListener('click', () => {
        const sn = Number(button.dataset.surah), an = Number(button.dataset.ayah);
        saveQuranContinue(sn, an);
        openQuranReader(sn).then(() => {
            const target = document.getElementById(`misbah-ayah-${an}`);
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    }));
}

function closeQuranReader() {
    const reader = document.getElementById("misbahQuranReader");
    if (misbahCurrentSurahAudio) {
        misbahCurrentSurahAudio.pause();
        misbahCurrentSurahAudio.currentTime = 0;
        misbahCurrentSurahAudio = null;
    }
    if (reader) reader.style.display = "none";
}


// ============================================
// MISBAH | 30 JUZ FEATURE
// Arabic Quran + Muhiyuddin Khan Bangla Meaning
// ============================================

const misbahJuzNames = [
    "আলিফ-লাম-মীম",
    "সায়াকুল",
    "তিলকার রুসুল",
    "লান তানালু",
    "ওয়াল মুহসানাত",
    "লা ইউহিব্বুল্লাহ",
    "ওয়া ইযা সামিউ",
    "ওয়ালাও আন্নানা",
    "কালাল মালাউ",
    "ওয়া'লামু",
    "ইয়া'তাযিরুন",
    "ওয়া মা মিন দাব্বাহ",
    "ওয়া মা উবাররিউ",
    "রুবামা",
    "সুবহানাল্লাযি",
    "কাল আলাম",
    "ইকতারাবা",
    "কাদ আফলাহ",
    "ওয়া কালাল্লাযিনা",
    "আম্মান খালাক",
    "উতলু মা উহিয়া",
    "ওয়া মান ইয়াকনুত",
    "ওয়া লিয়া",
    "ফামান আযলাম",
    "ইলাইহি ইউরাদ্দু",
    "হা-মীম",
    "কালা ফামা খাতবুকুম",
    "কাদ সামিআল্লাহ",
    "তাবারাকাল্লাযি",
    "আম্মা"
];


// JUZ CARD CLICK ACTION

const juzCard = document.querySelectorAll(".quran-menu-card")[1];

if (juzCard) {
    juzCard.onclick = openMisbahJuzList;
}


// OPEN JUZ LIST

function openMisbahJuzList() {

    const quranPage = document.getElementById("quranPage");
    if (!quranPage) return;

    const oldSections = [
        ".quran-header",
        ".quran-welcome",
        ".quran-continue",
        ".quran-section-title",
        ".quran-menu",
        "#surahListSection"
    ];

    oldSections.forEach(selector => {
        const element = quranPage.querySelector(selector);
        if (element) element.style.display = "none";
    });

    let juzPage = document.getElementById("misbahJuzList");

    if (!juzPage) {
        juzPage = document.createElement("div");
        juzPage.id = "misbahJuzList";
        quranPage.appendChild(juzPage);
    }

    juzPage.style.display = "block";

    juzPage.innerHTML = `
        <div style="max-width:760px;margin:auto;">

            <button onclick="closeMisbahJuzList()"
                style="border:1px solid #dfc994;background:#fffefa;
                color:#075b46;border-radius:12px;padding:10px 16px;
                font-size:14px;cursor:pointer;margin-bottom:20px;">
                ← ফিরে যাও
            </button>

            <div style="text-align:center;padding:22px 12px;
                background:linear-gradient(145deg,#fffefa,#f5efdf);
                border:1px solid #e5d3a8;border-radius:20px;
                margin-bottom:20px;">

                <div style="font-size:35px;color:#a98743;">📚</div>
                <h2 style="color:#075b46;margin:8px 0;">
                    ৩০ পারা
                </h2>
                <p style="font-size:13px;color:#77705f;">
                    পবিত্র কুরআনের যেকোনো পারা নির্বাচন করো
                </p>
            </div>

            <div id="misbahJuzGrid"
                style="display:grid;grid-template-columns:
                repeat(2,minmax(0,1fr));gap:12px;">
                ${misbahJuzNames.map((name, index) => `
                    <button onclick="openMisbahJuz(${index + 1})"
                        style="background:#fffefa;border:1px solid #e8d9b5;
                        border-radius:15px;padding:17px 10px;
                        text-align:center;cursor:pointer;">

                        <div style="font-size:12px;color:#a98743;">
                            JUZ ${index + 1}
                        </div>

                        <strong style="display:block;color:#075b46;
                            font-size:15px;margin-top:7px;">
                            পারা ${index + 1}
                        </strong>

                        <small style="display:block;color:#85795f;
                            margin-top:5px;">
                            ${name}
                        </small>
                    </button>
                `).join("")}
            </div>
        </div>
    `;
}


// BACK TO QURAN HOME

function closeMisbahJuzList() {

    const juzPage = document.getElementById("misbahJuzList");
    if (juzPage) juzPage.style.display = "none";

    const quranPage = document.getElementById("quranPage");
    if (!quranPage) return;

    [
        ".quran-header",
        ".quran-welcome",
        ".quran-continue",
        ".quran-section-title",
        ".quran-menu"
    ].forEach(selector => {
        const element = quranPage.querySelector(selector);
        if (element) {
            element.style.display =
                selector === ".quran-menu" ? "grid" : "block";
        }
    });
}


// OPEN SELECTED JUZ


async function openMisbahJuz(juzNumber) {

    const juzPage = document.getElementById("misbahJuzList");

    if (!juzPage) {
        alert("Juz page not found!");
        return;
    }

    juzPage.innerHTML = `
        <div style="text-align:center;padding:60px 15px;color:#80652f;">
            <div style="font-size:28px;">📖</div>
            <p>পারা ${juzNumber} লোড হচ্ছে...</p>
        </div>
    `;

    try {

        // Load Arabic Quran and Bangla translation separately

        const [arabicResponse, banglaResponse] = await Promise.all([

            fetch(
                `https://api.alquran.cloud/v1/juz/${juzNumber}/quran-uthmani`
            ),

            fetch(
                `https://api.alquran.cloud/v1/juz/${juzNumber}/bn.bengali`
            )

        ]);

        if (!arabicResponse.ok || !banglaResponse.ok) {
            throw new Error("Network error");
        }

        const [arabicResult, banglaResult] = await Promise.all([

            arabicResponse.json(),
            banglaResponse.json()

        ]);

        if (
            arabicResult.code !== 200 ||
            banglaResult.code !== 200
        ) {
            throw new Error("Quran data unavailable");
        }

        const arabicAyahs = arabicResult.data.ayahs;
        const banglaAyahs = banglaResult.data.ayahs;

        if (
            !arabicAyahs ||
            !banglaAyahs ||
            arabicAyahs.length !== banglaAyahs.length
        ) {
            throw new Error("Ayah data mismatch");
        }

        let currentSurah = 0;
        let content = "";

        arabicAyahs.forEach((ayah, index) => {

            const surah = ayah.surah;

            // Show Surah heading

            if (surah.number !== currentSurah) {

                currentSurah = surah.number;

                content += `
                    <div style="text-align:center;padding:17px;
                        margin:22px 0 12px;background:#f5efdf;
                        border:1px solid #e5d3a8;border-radius:15px;">

                        <h3 style="color:#075b46;margin:0 0 6px;">
                            ${surah.englishName}
                        </h3>

                        <div dir="rtl" style="font-family:Amiri,serif;
                            font-size:25px;color:#a98743;">
                            ${surah.name}
                        </div>

                        <small style="color:#85795f;">
                            ${surah.englishNameTranslation}
                        </small>

                    </div>
                `;
            }

            // Ayah card

            content += `
                <article style="background:#fffefa;
                    border:1px solid #e8d9b5;border-radius:16px;
                    padding:18px 15px;margin-bottom:12px;">

                    <div style="font-size:12px;color:#a98743;
                        margin-bottom:13px;">
                        আয়াত ${ayah.numberInSurah}
                    </div>

                    <p dir="rtl" lang="ar"
                        style="font-family:Amiri,serif;
                        font-size:27px;line-height:2.05;
                        text-align:right;color:#222;margin:0 0 16px;">
                        ${ayah.text}
                    </p>

                    <div style="border-top:1px solid #eee5d2;
                        padding-top:12px;">

                        <p style="font-size:11px;color:#a98743;
                            font-weight:bold;margin:0 0 7px;">
                            বাংলা অর্থ — মুহিউদ্দীন খান
                        </p>

                        <p lang="bn" style="font-size:15px;
                            line-height:1.95;color:#38342d;margin:0;">
                            ${banglaAyahs[index].text}
                        </p>

                    </div>

                    <button type="button" class="misbah-juz-mark-read"
                        data-surah="${surah.number}" data-ayah="${ayah.numberInSurah}"
                        style="margin-top:13px;border:1px solid #d9c28f;border-radius:20px;
                        padding:9px 13px;background:${isQuranAyahReadToday(surah.number, ayah.numberInSurah) ? '#e8f0e8' : '#fffefa'};
                        color:${isQuranAyahReadToday(surah.number, ayah.numberInSurah) ? '#356b45' : '#80652f'};font-size:12px;cursor:pointer;">
                        ${isQuranAyahReadToday(surah.number, ayah.numberInSurah) ? '✓ আজ পড়া হয়েছে' : 'পড়া হয়েছে'}
                    </button>

                </article>
            `;

        });

        // Display complete Juz

        juzPage.innerHTML = `
            <div style="max-width:760px;margin:auto;">

                <button onclick="openMisbahJuzList()"
                    style="border:1px solid #dfc994;background:#fffefa;
                    color:#075b46;border-radius:12px;padding:10px 16px;
                    font-size:14px;cursor:pointer;margin-bottom:18px;">
                    ← ৩০ পারার তালিকায় ফিরে যাও
                </button>

                <div style="text-align:center;padding:20px;
                    background:linear-gradient(145deg,#fffefa,#f5efdf);
                    border:1px solid #e5d3a8;border-radius:18px;
                    margin-bottom:20px;">

                    <h2 style="color:#075b46;margin:0;">
                        পারা ${juzNumber}
                    </h2>

                    <p style="color:#85795f;font-size:12px;">
                        ${misbahJuzNames[juzNumber - 1]}
                    </p>

                </div>

                ${content}

                <button onclick="openMisbahJuzList()"
                    style="width:100%;padding:14px;background:#075b46;
                    color:white;border:0;border-radius:12px;
                    margin:15px 0;cursor:pointer;">
                    ← ৩০ পারার তালিকায় ফিরে যাও
                </button>

            </div>
        `;

        juzPage.querySelectorAll('.misbah-juz-mark-read').forEach(button => {
            button.addEventListener('click', () => {
                markQuranAyahRead(Number(button.dataset.surah), Number(button.dataset.ayah));
                button.textContent = '✓ আজ পড়া হয়েছে';
                button.style.background = '#e8f0e8';
                button.style.color = '#356b45';
            });
        });

        juzPage.scrollTop = 0;

    } catch (error) {

        console.error("MISBAH JUZ ERROR:", error);

        juzPage.innerHTML = `
            <div style="text-align:center;padding:35px 15px;">

                <p style="color:#a44;">
                    পারার আয়াত লোড করা যায়নি।
                    আবার চেষ্টা করো।
                </p>

                <button onclick="openMisbahJuz(${juzNumber})"
                    style="padding:11px 18px;background:#075b46;
                    color:white;border:0;border-radius:10px;">
                    আবার চেষ্টা করো
                </button>

                <button onclick="openMisbahJuzList()"
                    style="display:block;margin:15px auto;
                    border:0;background:none;color:#075b46;">
                    ← ফিরে যাও
                </button>

            </div>
        `;
    }
}



// ============================================
// MISBAH | DAILY QURAN GOAL
// Tracks unique ayahs marked as read each day.
// ============================================

function getQuranDailyTarget() {
    const value = Number(localStorage.getItem("misbahQuranDailyTarget"));
    return Number.isFinite(value) && value > 0 ? Math.min(Math.floor(value), 500) : 5;
}

function getQuranDailyHistory() {
    try {
        const value = JSON.parse(localStorage.getItem("misbahQuranDailyHistory") || "{}");
        return value && typeof value === "object" && !Array.isArray(value) ? value : {};
    } catch (error) { return {}; }
}

function getQuranTodayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function getQuranTodayCount() {
    const history = getQuranDailyHistory();
    const today = history[getQuranTodayKey()];
    return Array.isArray(today) ? today.length : 0;
}

function isQuranAyahReadToday(surahNumber, ayahNumber) {
    const history = getQuranDailyHistory();
    const today = history[getQuranTodayKey()];
    if (!Array.isArray(today)) return false;
    return today.includes(Number(surahNumber) + ":" + Number(ayahNumber));
}

function markQuranAyahRead(surahNumber, ayahNumber) {
    const history = getQuranDailyHistory();
    const todayKey = getQuranTodayKey();
    if (!Array.isArray(history[todayKey])) history[todayKey] = [];
    const key = Number(surahNumber) + ":" + Number(ayahNumber);
    if (history[todayKey].includes(key)) return false;
    history[todayKey].push(key);
    localStorage.setItem("misbahQuranDailyHistory", JSON.stringify(history));
    return true;
}

function openMisbahDailyGoal() {
    const quranPage = document.getElementById("quranPage");
    if (!quranPage) return;

    let page = document.getElementById("misbahDailyGoalPage");
    if (!page) {
        page = document.createElement("section");
        page.id = "misbahDailyGoalPage";
        page.style.cssText = "position:fixed;inset:0;z-index:100001;overflow-y:auto;box-sizing:border-box;padding:22px 16px 45px;background:linear-gradient(145deg,#fffefa,#f8f4e9,#f1ead9);font-family:Arial,sans-serif;color:#222;";
        document.body.appendChild(page);
    }

    const target = getQuranDailyTarget();
    const count = getQuranTodayCount();
    const percent = Math.min(100, Math.round((count / target) * 100));
    const history = getQuranDailyHistory();
    const pastDates = Object.keys(history).filter(date => date !== getQuranTodayKey()).sort().reverse().slice(0, 7);

    page.innerHTML = `
        <div style="max-width:650px;margin:0 auto;">
            <button id="misbahGoalBack" type="button" style="border:1px solid #dfc994;background:#fffefa;color:#075b46;border-radius:12px;padding:10px 15px;cursor:pointer;margin-bottom:20px;">← Quran-এ ফিরে যাও</button>
            <div style="text-align:center;padding:25px 18px;background:linear-gradient(145deg,#fffefa,#f5efdf);border:1px solid #e5d3a8;border-radius:21px;margin-bottom:18px;">
                <div style="font-size:38px;color:#a98743;">🎯</div>
                <h2 style="color:#075b46;margin:8px 0;">Daily Quran Goal</h2>
                <p style="color:#77705f;font-size:13px;margin:0;">প্রতিদিন কুরআন পড়ার ছোট্ট লক্ষ্য তৈরি করো</p>
            </div>
            <div style="background:#fffefa;border:1px solid #e8d9b5;border-radius:18px;padding:20px;margin-bottom:15px;">
                <label for="misbahDailyTargetInput" style="display:block;color:#075b46;font-weight:bold;margin-bottom:9px;">প্রতিদিন কতটি আয়াত পড়তে চাও?</label>
                <div style="display:flex;gap:9px;align-items:center;">
                    <input id="misbahDailyTargetInput" type="number" min="1" max="500" value="${target}" style="width:100%;box-sizing:border-box;padding:12px;border:1px solid #dfc994;border-radius:10px;background:#fffefa;font-size:16px;color:#222;">
                    <button id="misbahSaveDailyTarget" type="button" style="white-space:nowrap;border:0;border-radius:10px;background:#075b46;color:white;padding:12px 15px;cursor:pointer;">Save Goal</button>
                </div>
                <p id="misbahGoalMessage" style="font-size:12px;color:#81765f;margin:9px 0 0;">লক্ষ্য ১ থেকে ৫০০ আয়াতের মধ্যে রাখো।</p>
            </div>
            <div style="background:#fffefa;border:1px solid #e8d9b5;border-radius:18px;padding:22px 18px;margin-bottom:15px;text-align:center;">
                <p style="font-size:13px;color:#81765f;margin:0 0 8px;">আজকের অগ্রগতি</p>
                <div id="misbahGoalQuickStatus" style="font-size:28px;font-weight:bold;color:#075b46;">${count} / ${target} আয়াত</div>
                <div style="height:12px;background:#eee6d5;border-radius:20px;overflow:hidden;margin:17px 0 9px;">
                    <div id="misbahGoalProgressBar" style="height:100%;width:${percent}%;background:linear-gradient(90deg,#b89550,#d8bd7d);border-radius:20px;transition:width .25s;"></div>
                </div>
                <strong id="misbahGoalPercent" style="font-size:14px;color:#96763a;">${percent}% completed</strong>
                <p id="misbahGoalCongrats" style="font-size:13px;color:#356b45;margin:12px 0 0;">${count >= target ? 'আলহামদুলিল্লাহ! আজকের লক্ষ্য পূরণ হয়েছে।' : 'Reader থেকে আয়াত পড়ে “পড়া হয়েছে” চাপলে অগ্রগতি বাড়বে।'}</p>
            </div>
            <div style="background:#fffefa;border:1px solid #e8d9b5;border-radius:18px;padding:19px;">
                <h3 style="color:#075b46;font-size:16px;margin:0 0 13px;">সাম্প্রতিক দিনের হিসাব</h3>
                <div>${pastDates.length ? pastDates.map(date => { const n = Array.isArray(history[date]) ? history[date].length : 0; return `<div style="display:flex;justify-content:space-between;gap:10px;padding:11px 2px;border-bottom:1px solid #eee5d2;font-size:13px;"><span style="color:#555;">${date}</span><strong style="color:#80652f;">${n} আয়াত</strong></div>`; }).join('') : '<p style="font-size:13px;color:#81765f;text-align:center;">আগের দিনের হিসাব এখানে দেখা যাবে।</p>'}</div>
            </div>
        </div>
    `;

    page.querySelector("#misbahGoalBack").addEventListener("click", () => { page.style.display = "none"; });
    page.querySelector("#misbahSaveDailyTarget").addEventListener("click", () => {
        const input = page.querySelector("#misbahDailyTargetInput");
        const value = Math.floor(Number(input.value));
        const message = page.querySelector("#misbahGoalMessage");
        if (!Number.isFinite(value) || value < 1 || value > 500) {
            message.textContent = "১ থেকে ৫০০-এর মধ্যে একটি সংখ্যা দাও।";
            message.style.color = "#a44";
            return;
        }
        localStorage.setItem("misbahQuranDailyTarget", String(value));
        openMisbahDailyGoal();
    });
}
