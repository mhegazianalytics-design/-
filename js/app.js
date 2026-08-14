// Earthquake Tracker Logic - Africa & Mediterranean
// Minimalist Luxury Dark Aesthetic + Bilingual Support

const CONFIG = {
    USGS_API: 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson',
    REGION: {
        minLat: -40,
        maxLat: 45,
        minLon: -20,
        maxLon: 60
    },
    MAP_CENTER: [20, 20],
    MAP_ZOOM: 3
};

const TRANSLATIONS = {
    ar: {
        logo: 'الراصد | AL-RASED',
        'logo-tagline': 'لرصد الزلازل في الوقت الفعلي',
        'panel-title': 'نشاط الزلازل الحالي',
        loading: 'جاري تحميل البيانات...',
        no_data: 'لا يوجد نشاط زلزالي حالياً',
        mag: 'بمقياس',
        lang_btn: 'EN',
        'status-active': 'الوضع : نشط',
        'status-alert': 'الوضع : تحذير!',
        depth: 'العمق',
        km: 'كم',
        coord: 'الإحداثيات',
        country: 'الدوله',
        affected: 'الدول المتضرره',
        time_label: 'توقيت حدوث الزلزال',
        mag_label: 'قوته على مقياس ريختر',
        'footer-source': 'تكامل البيانات: برنامج USGS لمخاطر الزلازل',
        'footer-leaflet': 'أدوات الخرائط: Leaflet | خرائط من Carto، تحت رخصة CC BY 3.0. البيانات من OpenStreetMap، تحت رخصة ODbL.',
        'footer-disclaimer': 'إخلاء مسؤولية: هذا الموقع يعتمد على بيانات آلية لأغراض إعلامية وتثقيفية فقط. لا يجب الاعتماد عليه كبديل للإنذارات الرسمية الصادرة عن الجهات الحكومية المختصة. المطورون غير مسؤولين عن أي أضرار أو قرارات تُتخذ بناءً على هذه البيانات.',
        'footer-dev': 'تطوير وبرمجة',
        'footer-rights': 'جميع الحقوق محفوظة © ٢٠٢٦ الراصد',
        'sec-vision-title': 'الرؤية الاستراتيجية',
        'v1-title': 'الرصد الوقائي',
        'v1-desc': 'تطوير أنظمة رصد ذكية تعتمد على معالجة البيانات اللحظية لدعم اتخاذ القرار وتأمين المنشآت الحيوية.',
        'v2-title': 'الإنذار المبكر',
        'v2-desc': 'سرعة نقل المعلومة لتحقيق أقصى درجات السلامة العامة والحد من المخاطر قبل وقوعها.',
        'v3-title': 'التحليل الهندسي',
        'v3-desc': 'تمثيل بياني متقدم لمناطق التأثير لدراسة سلوك الطاقة الزلزالية وتفاعلها مع المحيط الجغرافي.',
        'sec-tech-title': 'التكنولوجيا المستخدمة',
        'tech-usgs': 'مصدر البيانات العالمي المعتمد لرصد النشاط الزلزالي في الوقت الفعلي.',
        'tech-leaflet': 'خرائط تفاعلية متقدمة توفر تجربة مستخدم سلسلة ودقيقة.',
        'seo-faq-title': 'الأسئلة الشائعة والنشاط الزلزالي الإقليمي',
        'seo-p1': 'يعد رصد الزلازل في الوقت الفعلي أمراً حيوياً لسلامة سكان منطقة البحر الأبيض المتوسط وأفريقيا. يوفر "الراصد" بيانات دقيقة مستقاة من USGS لضمان حصول الجميع على إنذار مبكر دقيق.',
        'seo-p2': 'تاريخ النشاط الزلزالي في شمال أفريقيا والمنطقة العربية يتطلب وجود أدوات تحليل هندسي متقدمة مثل مناطق التأثير التي نوفرها لدراسة سلوك الطاقة الزلزالية وتفاعل القشرة الأرضية.',
        'meta-title': 'الراصد | AL-RASED - رصد الزلازل في أفريقيا والمتوسط',
        'meta-desc': 'منصة حية لرصد الزلازل في الوقت الفعلي. نظام إنذار مبكر متقدم، تحليل مناطق التأثير، وبيانات دقيقة لمنطقة البحر المتوسط وأفريقيا.',
        z1_name: 'منطقة الدمار الشامل',
        z1_desc: 'انهيار للمباني وضرر هيكلي كبير',
        z2_name: 'منطقة ضرر شديد',
        z2_desc: 'تصدع الجدران وسقوط الأجسام الثقيلة',
        z3_name: 'منطقة اهتزاز قوي',
        z3_desc: 'تحرك الأثاث وسقوط الأواني من الرفوف',
        z4_name: 'منطقة اهتزاز خفيف',
        z4_desc: 'يشعر به الأفراد في الأدوار العليا'
    },
    en: {
        logo: 'AL-RASED | الراصد',
        'logo-tagline': 'Real-Time Earthquake Monitoring',
        'panel-title': 'Current Earthquake Activity',
        loading: 'Loading live data...',
        no_data: 'No activity detected',
        mag: 'Magnitude',
        lang_btn: 'AR',
        'status-active': 'ACTIVE',
        'status-alert': 'EARLY WARNING!',
        depth: 'Depth',
        km: 'km',
        coord: 'Coordinates',
        country: 'Country',
        affected: 'Affected Areas',
        time_label: 'Time',
        mag_label: 'Richter Magnitude',
        'footer-source': 'Data Integrity: USGS Earthquake Hazards Program',
        'footer-leaflet': 'Mapping: Leaflet | Map tiles by Carto, under CC BY 3.0. Data by OpenStreetMap, under ODbL.',
        'footer-disclaimer': 'Disclaimer: This website relies on automated data for informational and educational purposes only. It should not be relied upon as a substitute for official warnings issued by competent government agencies. The developers are not responsible for any damages or decisions made based on this data.',
        'footer-dev': 'Designed & Developed by',
        'footer-rights': 'All Rights Reserved © 2026 Al-Rased',
        'sec-vision-title': 'STRATEGIC VISION',
        'v1-title': 'PROACTIVE MONITORING',
        'v1-desc': 'Developing smart monitoring systems based on real-time data to support decision-making and secure vital facilities.',
        'v2-title': 'EARLY WARNING',
        'v2-desc': 'Rapid information transfer to achieve maximum public safety and limit risks before they occur.',
        'v3-title': 'ENGINEERING ANALYSIS',
        'v3-desc': 'Advanced graphic representation of impact zones to study seismic energy behavior and geographical interaction.',
        'sec-tech-title': 'CORE TECHNOLOGY',
        'tech-usgs': 'The world-standard data source for real-time seismic activity monitoring.',
        'tech-leaflet': 'Advanced interactive maps providing a smooth and accurate user experience.',
        'seo-faq-title': 'Regional Seismic Activity & FAQ',
        'seo-p1': 'Real-time earthquake monitoring is vital for the safety of the Mediterranean and Africa regions. AL-RASED provides accurate USGS data to ensure everyone has a reliable early warning.',
        'seo-p2': 'The history of seismic activity in North Africa and the Arab region requires advanced engineering analysis tools like our impact zones to study seismic behavior.',
        'meta-title': 'AL-RASED | الراصد - Africa & Med Earthquake Tracker',
        'meta-desc': 'Real-time earthquake monitoring platform. Advanced early warning system, impact zone analysis, and precise data for Africa and the Mediterranean.',
        z1_name: 'Extreme Impact Zone',
        z1_desc: 'Collapse of buildings and major structural damage',
        z2_name: 'Severe Damage Zone',
        z2_desc: 'Cracking of walls and falling of heavy objects',
        z3_name: 'Moderate Shaking Zone',
        z3_desc: 'Furniture moves and items fall from shelves',
        z4_name: 'Light Shaking Zone',
        z4_desc: 'Felt by people in upper floors'
    }
};

const ICONS = {
    z1: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 7l9-4 9 4v14H3V7zm3 14V11m6 10v-6m6 6v-8"/></svg>`,
    z2: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l8 4.5V15L12 19.5 4 15V7.5L12 3zM12 3v16.5m-8-12l8 4.5 8-4.5"/></svg>`,
    z3: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 13h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zm0-4h10M6 5h12m-9 0v4"/></svg>`,
    z4: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2m-3.4-6.6l1.4 1.4m-14.8 10.4l1.4 1.4m0-11.8l-1.4 1.4m14.8 10.4l-1.4 1.4"/></svg>`
};

const LOCATION_MAP = {
    // Directions
    "North of": "شمال", "South of": "جنوب", "East of": "شرق", "West of": "غرب",
    "Northwest of": "شمال غرب", "Northeast of": "شمال شرق", "Southwest of": "جنوب غرب", "Southeast of": "جنوب شرق",
    "NW": "شمال غرب", "NE": "شمال شرق", "SW": "جنوب غرب", "SE": "جنوب شرق",
    " N ": " شمال ", " S ": " جنوب ", " E ": " شرق ", " W ": " غرب ",
    "km": "كم", "of": "من", "region": "منطقة", "off the coast of": "قبالة سواحل",

    // Countries (Regional Focus)
    "Egypt": "مصر", "Turkey": "تركيا", "Italy": "إيطاليا", "Greece": "اليونان",
    "Spain": "إسبانيا", "Morocco": "المغرب", "Algeria": "الجزائر", "Tunisia": "تونس",
    "Libya": "ليبيا", "Syria": "سوريا", "Lebanon": "لبنان", "Jordan": "الأردن",
    "Israel": "فلسطين", "Cyprus": "قبرص", "Malta": "مالطا", "Albania": "ألبانيا",
    "Croatia": "كرواتيا", "Bosnia and Herzegovina": "البوسنة والهرسك", "Montenegro": "الجبل الأسود",
    "Tanzania": "تنزانيا", "South Africa": "جنوب أفريقيا", "Ethiopia": "إثيوبيا",
    "Kenya": "كينيا", "Uganda": "أوغندا", "DR Congo": "الكونغو الديمقراطية", "Sudan": "السودان",
    "Mediterranean Sea": "البحر الأبيض المتوسط", "Red Sea": "البحر الأحمر"
};

function translateLocation(text) {
    if (currentLang === 'en') return text;
    let translated = text;
    Object.keys(LOCATION_MAP).forEach(eng => {
        const regex = new RegExp(eng, 'gi');
        translated = translated.replace(regex, LOCATION_MAP[eng]);
    });
    return translated;
}

let currentLang = 'ar';
let map, threeScene, threeCamera, threeRenderer;
let markers = [];
let currentBuffer = null;

// Language Switcher
function toggleLanguage() {
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    updateLanguage(newLang);
}

function updateMetaTags(lang) {
    document.title = TRANSLATIONS[lang]['meta-title'];
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
        descMeta.setAttribute('content', TRANSLATIONS[lang]['meta-desc']);
    }
}

function updateLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    const langBtn = document.getElementById('lang-btn');
    langBtn.textContent = TRANSLATIONS[lang].lang_btn;

    updateMetaTags(lang);
    fetchQuakes();
}

function updateUIStrings() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[currentLang][key]) {
            el.textContent = TRANSLATIONS[currentLang][key];
        }
    });
}

// Initialize Map
function initMap() {
    map = L.map('map', {
        zoomControl: false,
        attributionControl: false
    }).setView(CONFIG.MAP_CENTER, CONFIG.MAP_ZOOM);

    // Premium Dark Tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);
}

// Three.js Backdrop (Subtle Grid)
function initThree() {
    const canvas = document.getElementById('three-bg');
    threeScene = new THREE.Scene();
    threeCamera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    threeRenderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    threeRenderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const geometry = new THREE.PlaneGeometry(50, 50, 20, 20);
    const material = new THREE.MeshBasicMaterial({
        color: 0x334155,
        wireframe: true,
        transparent: true,
        opacity: 0.05
    });
    const grid = new THREE.Mesh(geometry, material);
    grid.rotation.x = -Math.PI / 2.5;
    threeScene.add(grid);

    threeCamera.position.z = 10;
    threeCamera.position.y = 5;

    function animate() {
        requestAnimationFrame(animate);
        grid.position.z += 0.005;
        if (grid.position.z > 5) grid.position.z = 0;
        threeRenderer.render(threeScene, threeCamera);
    }
    animate();
}

// Fetch and Filter
async function fetchQuakes() {
    try {
        const response = await fetch(CONFIG.USGS_API);
        const data = await response.json();

        const filtered = data.features.filter(f => {
            const [lon, lat] = f.geometry.coordinates;
            return lat >= CONFIG.REGION.minLat && lat <= CONFIG.REGION.maxLat &&
                lon >= CONFIG.REGION.minLon && lon <= CONFIG.REGION.maxLon;
        });

        renderQuakes(filtered);
        updateStatus(filtered);
    } catch (err) {
        console.error('Data error:', err);
    }
}

function updateStatus(quakes) {
    const statusEl = document.getElementById('early-warning-status');
    const pulseEl = document.querySelector('.pulse-icon');
    const hasDanger = quakes.some(q => q.properties.mag >= 5.0);

    if (hasDanger) {
        statusEl.textContent = TRANSLATIONS[currentLang]['status-alert'];
        statusEl.style.color = '#EF4444';
        pulseEl.style.background = '#EF4444';
        pulseEl.style.boxShadow = '0 0 15px #EF4444';
    } else {
        statusEl.textContent = TRANSLATIONS[currentLang]['status-active'];
        statusEl.style.color = '';
        pulseEl.style.background = '#10B981';
        pulseEl.style.boxShadow = '0 0 10px #10B981';
    }
}

function getMagClass(mag) {
    if (mag < 3) return 'low';
    if (mag < 5) return 'mid';
    return 'high';
}

function getMagColor(mag) {
    if (mag < 3) return '#9CA3AF';
    if (mag < 5) return '#F59E0B';
    return '#EF4444';
}

function drawImpactZone(lat, lon, mag, place, depth, time) {
    if (currentBuffer) map.removeLayer(currentBuffer);

    // Balanced radius for clear visibility without being exaggerated
    const baseRadius = Math.pow(10, (mag - 1.5) / 1.5) * 2500;
    const magColor = getMagColor(mag);
    const t = TRANSLATIONS[currentLang];
    const levels = [
        { r: 0.25, opacity: 0.45, weight: 2.5, color: '#EF4444', id: 'z1', zone: 'zone-extreme' },
        { r: 0.5, opacity: 0.25, weight: 1.5, color: '#F59E0B', id: 'z2', zone: 'zone-severe' },
        { r: 0.8, opacity: 0.15, weight: 1, color: '#FCD34D', id: 'z3', zone: 'zone-moderate' },
        { r: 1.2, opacity: 0.08, weight: 1, color: '#9CA3AF', id: 'z4', zone: 'zone-light' }
    ];

    currentBuffer = L.layerGroup().addTo(map);

    let outerCircle = null;
    levels.forEach(level => {
        const circle = L.circle([lat, lon], {
            radius: baseRadius * level.r,
            fillColor: level.color,
            color: level.color,
            weight: level.weight,
            opacity: level.opacity * 2,
            fillOpacity: level.opacity,
            dashArray: level.r > 1 ? '5, 10' : null,
            interactive: true
        }).addTo(currentBuffer);

        if (level.r === 1.2) outerCircle = circle;

        // Zone info popup on each circle
        const popupZoneContent = `
            <div style="font-family: 'Tajawal', 'Space Grotesk', sans-serif; text-align: center;">
                <div style="color:${level.color}; margin-bottom: 8px; display: flex; justify-content: center;">${ICONS[level.id]}</div>
                <strong style="font-size: 0.9rem; color: ${level.color}; display: block;">${t[level.id + '_name']}</strong>
                <hr style="border:0; border-top:1px solid var(--glass-border); margin: 8px 0;">
                <span style="font-size: 0.7rem; color: var(--metallic); opacity: 0.8;">${t[level.id + '_desc']}</span>
            </div>
        `;

        circle.bindPopup(popupZoneContent, {
            autoPan: false,
            offset: [0, -5],
            maxWidth: 200,
            className: 'dark-popup'
        });
    });

    // Epicenter detail popup (opens automatically at the center)
    const translatedPlace = translateLocation(place || '');
    const timeStr = time ? new Date(time).toLocaleTimeString(currentLang) : '';
    const epicenterPopup = L.popup({
        autoPan: false,
        offset: [0, 0],
        maxWidth: 220,
        className: 'dark-popup',
        closeOnClick: false
    })
        .setLatLng([lat, lon])
        .setContent(`
        <div style="font-family: 'Tajawal', 'Space Grotesk', sans-serif; text-align: center;">
            <strong style="font-size: 1.2rem; color: ${magColor}">${mag.toFixed(1)} ${t.mag}</strong><br>
            <span style="font-size: 0.8rem; color: var(--metallic);">${translatedPlace}</span>
            <hr style="border:0; border-top:1px solid var(--glass-border); margin: 8px 0;">
            <span style="font-size: 0.7rem; color: var(--metallic); opacity: 0.8;">
                ${t.depth}: ${(depth || 0).toFixed(1)}${t.km}<br>
                ${t.coord}: ${lat.toFixed(2)}, ${lon.toFixed(2)}
            </span>
        </div>
    `);

    currentBuffer.addLayer(L.layerGroup([epicenterPopup]));

    // Fit map to show all impact zones with padding for side panel
    if (outerCircle) {
        map.flyToBounds(outerCircle.getBounds().pad(0.2), {
            duration: 1.5,
            paddingBottomRight: [0, 250]
        });
    } else {
        map.flyTo([lat, lon], 7, { duration: 1.5 });
    }

    // Open epicenter popup after fly animation
    setTimeout(() => {
        epicenterPopup.openOn(map);
    }, 1600);
}

function renderQuakes(quakes) {
    const list = document.getElementById('quake-list');
    list.innerHTML = '';

    markers.forEach(m => map.removeLayer(m));
    markers = [];

    if (quakes.length === 0) {
        list.innerHTML = `<p class="loc">${TRANSLATIONS[currentLang].no_data}</p>`;
        return;
    }

    quakes.sort((a, b) => b.properties.mag - a.properties.mag).slice(0, 15).forEach(q => {
        const { mag, place, time } = q.properties;
        const [lon, lat, depth] = q.geometry.coordinates;
        const magClass = getMagClass(mag);
        const magColor = getMagColor(mag);
        const translatedPlace = translateLocation(place);

        let countryStr = translatedPlace;
        let affectedStr = translatedPlace;
        if (translatedPlace.includes(',')) {
            const parts = translatedPlace.split(',');
            countryStr = parts[parts.length - 1].trim();
            affectedStr = parts.slice(0, parts.length - 1).join(',').trim();
        } else if (translatedPlace.includes(' - ')) {
            const parts = translatedPlace.split(' - ');
            countryStr = parts[parts.length - 1].trim();
            affectedStr = parts.slice(0, parts.length - 1).join(' - ').trim();
        }

        const t = TRANSLATIONS[currentLang];
        const timeStr = new Date(time).toLocaleTimeString(currentLang);

        const card = document.createElement('div');
        card.className = 'quake-card';
        card.innerHTML = `
            <div class="mag ${magClass}">${mag.toFixed(1)}</div>
            <div class="details" style="display: flex; flex-direction: column; gap: 4px;">
                <div class="loc" style="text-transform: none; line-height: 1.4;">
                    1- ${t.country} : <span style="color: var(--text-silver);">${countryStr}</span>
                </div>
                <div class="loc" style="text-transform: none; line-height: 1.4;">
                    2- ${t.affected} : <span style="color: var(--text-silver);">${affectedStr}</span>
                </div>
                <div class="meta" style="font-size: 0.6rem; color: var(--metallic); margin-top: 2px; opacity: 0.7;">
                    3- ${t.depth}: ${depth.toFixed(1)}${t.km} | ${t.time_label} : ${timeStr} | ${t.mag_label} : ${mag.toFixed(1)}
                </div>
            </div>
        `;

        card.onclick = () => {
            drawImpactZone(lat, lon, mag, place, depth, time);
        };

        list.appendChild(card);

        const marker = L.circleMarker([lat, lon], {
            radius: Math.max(mag * 2.5, 4),
            fillColor: magColor,
            color: magColor,
            weight: 1.5,
            opacity: 0.9,
            fillOpacity: 0.2
        }).addTo(map);

        const popupContent = `
            <div style="font-family: 'Tajawal', 'Space Grotesk', sans-serif;">
                <strong style="font-size: 1.1rem; color: ${magColor}">${mag.toFixed(1)} ${TRANSLATIONS[currentLang].mag}</strong><br>
                <span style="font-size: 0.8rem; color: var(--metallic);">${translatedPlace}</span>
                <hr style="border:0; border-top:1px solid var(--glass-border); margin: 8px 0;">
                <span style="font-size: 0.7rem; color: var(--metallic); opacity: 0.8;">
                    ${TRANSLATIONS[currentLang].depth}: ${depth.toFixed(1)}${TRANSLATIONS[currentLang].km}<br>
                    ${TRANSLATIONS[currentLang].coord}: ${lat.toFixed(2)}, ${lon.toFixed(2)}
                </span>
            </div>
        `;

        marker.bindPopup(popupContent, {
            autoPan: false,
            offset: [0, -5],
            maxWidth: 220,
            className: 'dark-popup'
        });
        marker.on('click', () => drawImpactZone(lat, lon, mag, place, depth, time));
        markers.push(marker);
    });
}

window.addEventListener('load', () => {
    initMap();
    initThree();

    // URL Language Detection
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && (langParam === 'ar' || langParam === 'en')) {
        currentLang = langParam;
    }

    updateLanguage(currentLang);
    fetchQuakes();

    document.getElementById('lang-btn').onclick = toggleLanguage;
    setInterval(fetchQuakes, 30000);
});
