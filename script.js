/* ═══════════════════════════════════════════════════════════════
   THE AIR WE BREATHE — INTERACTIVE ENGINE
   Three.js Globe | GSAP Scroll | Chart.js | Certificate Gen
   ═══════════════════════════════════════════════════════════════ */

// ── Wait for DOM ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initFloatingParticles();
    initGlobe();
    initTimelineAnimation();
    initScrollAnimations();
    initCounters();
    initCityBars();
    initCauseBars();
    initCharts();
    initAQI();
    initCertificate();
    // 3D Section Scenes
    initSectionScenes();
});

// ═══════════════════════════════════════════════════════════════
// 1. HERO PARTICLES
// ═══════════════════════════════════════════════════════════════
function initParticles() {
    const field = document.getElementById('particle-field');
    if (!field) return;
    const count = window.innerWidth < 768 ? 25 : 50;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (8 + Math.random() * 15) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        p.style.width = p.style.height = (1 + Math.random() * 3) + 'px';
        p.style.opacity = 0.05 + Math.random() * 0.15;
        field.appendChild(p);
    }
}

// ═══════════════════════════════════════════════════════════════
// 2. FLOATING PARTICLES (Section BG)
// ═══════════════════════════════════════════════════════════════
function initFloatingParticles() {
    const container = document.getElementById('floating-particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const fp = document.createElement('div');
        fp.classList.add('fp');
        const size = 4 + Math.random() * 20;
        fp.style.width = fp.style.height = size + 'px';
        fp.style.left = Math.random() * 100 + '%';
        fp.style.top = Math.random() * 100 + '%';
        fp.style.animationDuration = (6 + Math.random() * 10) + 's';
        fp.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(fp);
    }
}

// ═══════════════════════════════════════════════════════════════
// 2b. TIMELINE ANIMATION — Past / Present / Future
// ═══════════════════════════════════════════════════════════════
function initTimelineAnimation() {
    const canvas = document.getElementById('timeline-canvas');
    const section = document.getElementById('timeline-animation');
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    let W, H;

    function resize() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // -- Animated elements state --
    const birds = [];
    for (let i = 0; i < 8; i++) {
        birds.push({
            x: Math.random() * 1.2 - 0.1,
            y: 0.1 + Math.random() * 0.25,
            speed: 0.0003 + Math.random() * 0.0004,
            wingPhase: Math.random() * Math.PI * 2,
            size: 8 + Math.random() * 6,
        });
    }

    const smokeParticles = [];
    for (let i = 0; i < 50; i++) {
        smokeParticles.push({
            x: 0, y: 0,
            chimneyIndex: Math.floor(Math.random() * 5),
            life: Math.random(),
            speed: 0.003 + Math.random() * 0.005,
            drift: (Math.random() - 0.5) * 0.002,
            size: 3 + Math.random() * 8,
        });
    }

    const dustParticles = [];
    for (let i = 0; i < 60; i++) {
        dustParticles.push({
            x: Math.random(),
            y: Math.random(),
            speed: 0.001 + Math.random() * 0.003,
            size: 1 + Math.random() * 3,
            opacity: 0.2 + Math.random() * 0.5,
        });
    }

    // Chimney positions (proportional)
    const chimneys = [
        { x: 0.15, baseY: 0.55, height: 0.2 },
        { x: 0.32, baseY: 0.52, height: 0.25 },
        { x: 0.55, baseY: 0.54, height: 0.22 },
        { x: 0.72, baseY: 0.50, height: 0.28 },
        { x: 0.88, baseY: 0.53, height: 0.24 },
    ];

    let time = 0;
    let scrollProgress = 0;
    let currentEra = 0;

    // DOM elements
    const overlays = [
        document.getElementById('era-past'),
        document.getElementById('era-present'),
        document.getElementById('era-future'),
    ];
    const dots = document.querySelectorAll('.era-dot');
    const progressFill = document.getElementById('timeline-progress-fill');

    // -- Scroll tracking --
    function updateScroll() {
        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight - window.innerHeight;
        const scrolled = -rect.top;
        scrollProgress = Math.max(0, Math.min(1, scrolled / sectionHeight));

        // Determine current era
        let newEra;
        if (scrollProgress < 0.33) newEra = 0;
        else if (scrollProgress < 0.66) newEra = 1;
        else newEra = 2;

        if (newEra !== currentEra) {
            currentEra = newEra;
            // Update overlays
            overlays.forEach((o, i) => {
                if (i === currentEra) o.classList.add('active');
                else o.classList.remove('active');
            });
            // Update dots
            dots.forEach((d, i) => {
                if (i === currentEra) d.classList.add('active');
                else d.classList.remove('active');
            });
        }

        // Progress bar
        if (progressFill) {
            progressFill.style.width = (scrollProgress * 100) + '%';
        }
    }

    window.addEventListener('scroll', updateScroll, { passive: true });

    // ============================
    //  SCENE DRAWING FUNCTIONS
    // ============================

    function drawPastScene(alpha) {
        if (alpha <= 0) return;
        ctx.globalAlpha = alpha;

        // Sky gradient — beautiful clear blue
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
        skyGrad.addColorStop(0, '#1a6dd4');
        skyGrad.addColorStop(0.4, '#4da6ff');
        skyGrad.addColorStop(0.7, '#87ceeb');
        skyGrad.addColorStop(1, '#c8e6f5');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H * 0.65);

        // Sun
        const sunX = W * 0.78, sunY = H * 0.15;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 120);
        sunGlow.addColorStop(0, 'rgba(255, 230, 100, 0.9)');
        sunGlow.addColorStop(0.3, 'rgba(255, 200, 50, 0.4)');
        sunGlow.addColorStop(1, 'rgba(255, 200, 50, 0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(sunX - 150, sunY - 150, 300, 300);
        ctx.beginPath();
        ctx.arc(sunX, sunY, 35, 0, Math.PI * 2);
        ctx.fillStyle = '#ffe566';
        ctx.fill();

        // Distant mountains
        ctx.fillStyle = '#3a8855';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.55);
        for (let x = 0; x <= W; x += 3) {
            const y = H * 0.55 - Math.sin(x * 0.003) * 50 - Math.sin(x * 0.007 + 1) * 30 - Math.sin(x * 0.015) * 15;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H);
        ctx.closePath(); ctx.fill();

        // Rolling hills
        ctx.fillStyle = '#2e7d32';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.62);
        for (let x = 0; x <= W; x += 2) {
            const y = H * 0.62 - Math.sin(x * 0.004 + 0.5) * 35 - Math.sin(x * 0.01) * 15;
            ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H);
        ctx.closePath(); ctx.fill();

        // Ground / grass
        const groundGrad = ctx.createLinearGradient(0, H * 0.65, 0, H);
        groundGrad.addColorStop(0, '#1b5e20');
        groundGrad.addColorStop(1, '#0d3a10');
        ctx.fillStyle = groundGrad;
        ctx.fillRect(0, H * 0.65, W, H * 0.35);

        // River
        ctx.strokeStyle = 'rgba(100, 180, 255, 0.7)';
        ctx.lineWidth = 14;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.78);
        ctx.bezierCurveTo(W * 0.2, H * 0.74, W * 0.4, H * 0.82, W * 0.55, H * 0.76);
        ctx.bezierCurveTo(W * 0.7, H * 0.70, W * 0.85, H * 0.78, W, H * 0.73);
        ctx.stroke();
        // River highlight
        ctx.strokeStyle = 'rgba(150, 210, 255, 0.4)';
        ctx.lineWidth = 5;
        ctx.stroke();

        // Trees
        function drawTree(tx, ty, size) {
            // Trunk
            ctx.fillStyle = '#4a3520';
            ctx.fillRect(tx - size * 0.08, ty - size * 0.3, size * 0.16, size * 0.4);
            // Canopy layers
            const greens = ['#1b5e20', '#2e7d32', '#388e3c'];
            for (let layer = 0; layer < 3; layer++) {
                ctx.fillStyle = greens[layer];
                ctx.beginPath();
                ctx.arc(tx + (layer - 1) * size * 0.12, ty - size * 0.3 - layer * size * 0.15, size * (0.35 - layer * 0.05), 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const trees = [
            { x: 0.08, y: 0.7, s: 55 }, { x: 0.18, y: 0.72, s: 45 }, { x: 0.28, y: 0.68, s: 60 },
            { x: 0.42, y: 0.73, s: 50 }, { x: 0.6, y: 0.69, s: 58 }, { x: 0.7, y: 0.74, s: 42 },
            { x: 0.82, y: 0.71, s: 52 }, { x: 0.92, y: 0.73, s: 48 }, { x: 0.52, y: 0.67, s: 62 },
        ];
        trees.forEach(t => drawTree(t.x * W, t.y * H, t.s));

        // Flowers on the ground
        const flowerColors = ['#ff6b6b', '#ffd93d', '#6bcbff', '#ff9ff3', '#ffffff'];
        for (let i = 0; i < 25; i++) {
            const fx = (0.05 + Math.random() * 0.9) * W;
            const fy = (0.75 + Math.random() * 0.15) * H;
            ctx.beginPath();
            ctx.arc(fx, fy, 2 + Math.random() * 3, 0, Math.PI * 2);
            ctx.fillStyle = flowerColors[i % flowerColors.length];
            ctx.fill();
        }

        // Animated birds
        birds.forEach(b => {
            const bx = b.x * W;
            const by = b.y * H;
            const wing = Math.sin(time * 6 + b.wingPhase) * b.size * 0.7;
            ctx.strokeStyle = '#1a1a1a';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(bx - b.size, by + Math.abs(wing));
            ctx.quadraticCurveTo(bx - b.size * 0.5, by - wing, bx, by);
            ctx.quadraticCurveTo(bx + b.size * 0.5, by - wing, bx + b.size, by + Math.abs(wing));
            ctx.stroke();
        });

        // Clouds
        function drawCloud(cx, cy, w) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.3, 0, Math.PI * 2);
            ctx.arc(cx + w * 0.25, cy - w * 0.1, w * 0.25, 0, Math.PI * 2);
            ctx.arc(cx + w * 0.5, cy, w * 0.28, 0, Math.PI * 2);
            ctx.arc(cx + w * 0.2, cy + w * 0.05, w * 0.22, 0, Math.PI * 2);
            ctx.fill();
        }
        drawCloud(W * 0.15 + Math.sin(time * 0.3) * 15, H * 0.12, 70);
        drawCloud(W * 0.5 + Math.sin(time * 0.2 + 2) * 20, H * 0.08, 90);
        drawCloud(W * 0.75 + Math.sin(time * 0.25 + 4) * 12, H * 0.2, 60);

        ctx.globalAlpha = 1;
    }

    function drawPresentScene(alpha) {
        if (alpha <= 0) return;
        ctx.globalAlpha = alpha;

        // Smoggy sky gradient
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.6);
        skyGrad.addColorStop(0, '#4a4535');
        skyGrad.addColorStop(0.3, '#6b6050');
        skyGrad.addColorStop(0.6, '#8a7d6b');
        skyGrad.addColorStop(1, '#a09580');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Hazy sun (barely visible)
        const sunX = W * 0.65, sunY = H * 0.2;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 100);
        sunGlow.addColorStop(0, 'rgba(255, 200, 100, 0.35)');
        sunGlow.addColorStop(0.5, 'rgba(255, 180, 80, 0.1)');
        sunGlow.addColorStop(1, 'rgba(255, 180, 80, 0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(sunX - 120, sunY - 120, 240, 240);
        ctx.beginPath();
        ctx.arc(sunX, sunY, 25, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 210, 120, 0.5)';
        ctx.fill();

        // Ground — dirty grey-brown
        const gndGrad = ctx.createLinearGradient(0, H * 0.6, 0, H);
        gndGrad.addColorStop(0, '#3d3a35');
        gndGrad.addColorStop(1, '#1a1918');
        ctx.fillStyle = gndGrad;
        ctx.fillRect(0, H * 0.6, W, H * 0.4);

        // Road
        ctx.fillStyle = '#222';
        ctx.fillRect(0, H * 0.72, W, H * 0.12);
        // Road markings
        ctx.setLineDash([20, 15]);
        ctx.strokeStyle = '#554400';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, H * 0.78);
        ctx.lineTo(W, H * 0.78);
        ctx.stroke();
        ctx.setLineDash([]);

        // Factory buildings silhouettes
        const factoryColor = '#1a1a1a';
        // Factory 1
        ctx.fillStyle = factoryColor;
        ctx.fillRect(W * 0.05, H * 0.35, W * 0.12, H * 0.25);
        ctx.fillRect(W * 0.07, H * 0.2, W * 0.02, H * 0.15);
        // Factory 2
        ctx.fillRect(W * 0.22, H * 0.30, W * 0.15, H * 0.30);
        ctx.fillRect(W * 0.27, H * 0.12, W * 0.025, H * 0.18);
        ctx.fillRect(W * 0.30, H * 0.15, W * 0.02, H * 0.15);
        // Factory 3
        ctx.fillRect(W * 0.50, H * 0.33, W * 0.13, H * 0.27);
        ctx.fillRect(W * 0.54, H * 0.15, W * 0.022, H * 0.18);
        // Factory 4
        ctx.fillRect(W * 0.70, H * 0.28, W * 0.14, H * 0.32);
        ctx.fillRect(W * 0.74, H * 0.08, W * 0.025, H * 0.20);
        ctx.fillRect(W * 0.78, H * 0.11, W * 0.02, H * 0.17);
        // Factory 5
        ctx.fillRect(W * 0.88, H * 0.32, W * 0.12, H * 0.28);
        ctx.fillRect(W * 0.92, H * 0.14, W * 0.022, H * 0.18);

        // Factory windows (dim orange glow)
        [
            { x: 0.06, y: 0.40 }, { x: 0.06, y: 0.47 }, { x: 0.12, y: 0.40 }, { x: 0.12, y: 0.47 },
            { x: 0.24, y: 0.35 }, { x: 0.24, y: 0.42 }, { x: 0.30, y: 0.35 }, { x: 0.30, y: 0.42 }, { x: 0.33, y: 0.35 },
            { x: 0.52, y: 0.38 }, { x: 0.52, y: 0.45 }, { x: 0.58, y: 0.38 }, { x: 0.58, y: 0.45 },
            { x: 0.72, y: 0.33 }, { x: 0.72, y: 0.40 }, { x: 0.72, y: 0.47 }, { x: 0.78, y: 0.33 }, { x: 0.78, y: 0.40 },
            { x: 0.90, y: 0.37 }, { x: 0.90, y: 0.44 }, { x: 0.95, y: 0.37 },
        ].forEach(w => {
            ctx.fillStyle = `rgba(255, 150, 50, ${0.15 + Math.random() * 0.2})`;
            ctx.fillRect(w.x * W, w.y * H, 8, 10);
        });

        // Vehicles on road
        const carColors = ['#333', '#444', '#2a2a2a', '#555', '#3a2a1a'];
        for (let i = 0; i < 12; i++) {
            const cx = ((i / 12) + Math.sin(time * 0.5 + i) * 0.01) * W;
            const cy = H * 0.74 + (i % 2) * H * 0.04;
            ctx.fillStyle = carColors[i % carColors.length];
            ctx.fillRect(cx, cy, 30, 14);
            ctx.fillStyle = '#111';
            ctx.fillRect(cx + 6, cy - 8, 16, 10);
            // Headlights
            ctx.fillStyle = 'rgba(255, 220, 100, 0.6)';
            ctx.beginPath();
            ctx.arc(cx + 30, cy + 5, 2, 0, Math.PI * 2);
            ctx.fill();
            // Taillights
            ctx.fillStyle = 'rgba(255, 50, 50, 0.5)';
            ctx.beginPath();
            ctx.arc(cx, cy + 5, 2, 0, Math.PI * 2);
            ctx.fill();
        }

        // People with masks (silhouettes)
        function drawPerson(px, py, hasKid) {
            ctx.fillStyle = '#1a1a1a';
            // Body
            ctx.fillRect(px - 4, py - 20, 8, 18);
            // Head
            ctx.beginPath();
            ctx.arc(px, py - 25, 5, 0, Math.PI * 2);
            ctx.fill();
            // Mask
            ctx.fillStyle = 'rgba(200, 200, 200, 0.5)';
            ctx.fillRect(px - 4, py - 27, 8, 4);
            if (hasKid) {
                // Smaller person
                ctx.fillStyle = '#1a1a1a';
                ctx.fillRect(px + 10, py - 14, 6, 12);
                ctx.beginPath();
                ctx.arc(px + 13, py - 18, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(200, 200, 200, 0.5)';
                ctx.fillRect(px + 10, py - 20, 6, 3);
            }
        }
        drawPerson(W * 0.2, H * 0.71, true);
        drawPerson(W * 0.4, H * 0.70, false);
        drawPerson(W * 0.62, H * 0.71, false);
        drawPerson(W * 0.85, H * 0.70, true);

        // Smoke from chimneys
        const chimneyTops = [
            { x: W * 0.08, y: H * 0.20 },
            { x: W * 0.28, y: H * 0.12 },
            { x: W * 0.31, y: H * 0.15 },
            { x: W * 0.55, y: H * 0.15 },
            { x: W * 0.75, y: H * 0.08 },
            { x: W * 0.79, y: H * 0.11 },
            { x: W * 0.93, y: H * 0.14 },
        ];

        smokeParticles.forEach(sp => {
            const chIdx = sp.chimneyIndex % chimneyTops.length;
            const ch = chimneyTops[chIdx];

            sp.life += sp.speed;
            if (sp.life > 1) {
                sp.life = 0;
                sp.drift = (Math.random() - 0.5) * 0.003;
            }

            const px = ch.x + sp.life * sp.drift * W * 2 + Math.sin(time * 2 + chIdx) * 8;
            const py = ch.y - sp.life * H * 0.25;
            const sz = sp.size + sp.life * 20;
            const op = sp.life < 0.1 ? sp.life * 3 : 0.3 * (1 - sp.life);

            ctx.beginPath();
            ctx.arc(px, py, sz, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(80, 75, 65, ${op})`;
            ctx.fill();
        });

        // Smog haze overlay
        const hazeGrad = ctx.createLinearGradient(0, 0, 0, H * 0.5);
        hazeGrad.addColorStop(0, 'rgba(120, 110, 90, 0.35)');
        hazeGrad.addColorStop(1, 'rgba(120, 110, 90, 0)');
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, W, H * 0.5);

        ctx.globalAlpha = 1;
    }

    function drawFutureScene(alpha) {
        if (alpha <= 0) return;
        ctx.globalAlpha = alpha;

        // Apocalyptic sky
        const skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.65);
        skyGrad.addColorStop(0, '#1a0505');
        skyGrad.addColorStop(0.3, '#4a1515');
        skyGrad.addColorStop(0.5, '#6b2020');
        skyGrad.addColorStop(0.7, '#8a3030');
        skyGrad.addColorStop(1, '#5a2a1a');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, H);

        // Dim dying sun
        const sunX = W * 0.5, sunY = H * 0.25;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 80);
        sunGlow.addColorStop(0, 'rgba(200, 80, 30, 0.4)');
        sunGlow.addColorStop(0.6, 'rgba(180, 50, 20, 0.1)');
        sunGlow.addColorStop(1, 'rgba(180, 50, 20, 0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(sunX - 100, sunY - 100, 200, 200);
        ctx.beginPath();
        ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200, 80, 30, 0.5)';
        ctx.fill();

        // Cracked earth ground
        const gndGrad = ctx.createLinearGradient(0, H * 0.62, 0, H);
        gndGrad.addColorStop(0, '#3a2a15');
        gndGrad.addColorStop(0.5, '#2a1a0a');
        gndGrad.addColorStop(1, '#1a0d05');
        ctx.fillStyle = gndGrad;
        ctx.fillRect(0, H * 0.62, W, H * 0.38);

        // Cracks in the earth
        ctx.strokeStyle = 'rgba(90, 60, 30, 0.5)';
        ctx.lineWidth = 1.5;
        function drawCrack(sx, sy, depth) {
            if (depth > 5) return;
            const len = 20 + Math.random() * 40;
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
            const ex = sx + Math.cos(angle) * len;
            const ey = sy + Math.sin(angle) * len;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(ex, ey);
            ctx.stroke();
            if (Math.random() > 0.3) drawCrack(ex, ey, depth + 1);
            if (Math.random() > 0.6) drawCrack(ex, ey, depth + 1);
        }
        for (let i = 0; i < 15; i++) {
            drawCrack(Math.random() * W, H * 0.65 + Math.random() * H * 0.3, 0);
        }

        // Dead trees
        function drawDeadTree(tx, ty, size) {
            ctx.strokeStyle = '#2a1a10';
            ctx.lineWidth = size * 0.06;
            ctx.lineCap = 'round';
            // Trunk
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx + size * 0.02, ty - size * 0.5);
            ctx.stroke();
            // Branches (bare, no leaves)
            function drawBranch(bx, by, angle, len, depth) {
                if (depth > 4 || len < 3) return;
                const ex = bx + Math.cos(angle) * len;
                const ey = by + Math.sin(angle) * len;
                ctx.lineWidth = Math.max(0.5, size * 0.04 / (depth + 1));
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(ex, ey);
                ctx.stroke();
                drawBranch(ex, ey, angle - 0.4 - Math.random() * 0.3, len * 0.7, depth + 1);
                drawBranch(ex, ey, angle + 0.4 + Math.random() * 0.3, len * 0.7, depth + 1);
            }
            const topX = tx + size * 0.02;
            const topY = ty - size * 0.5;
            drawBranch(topX, topY, -Math.PI / 2 - 0.4, size * 0.3, 0);
            drawBranch(topX, topY, -Math.PI / 2 + 0.4, size * 0.3, 0);
            drawBranch(topX, topY - size * 0.1, -Math.PI / 2 - 0.6, size * 0.2, 1);
        }
        drawDeadTree(W * 0.12, H * 0.68, 120);
        drawDeadTree(W * 0.35, H * 0.65, 140);
        drawDeadTree(W * 0.58, H * 0.70, 100);
        drawDeadTree(W * 0.78, H * 0.66, 130);
        drawDeadTree(W * 0.92, H * 0.69, 110);

        // Dried river bed
        ctx.strokeStyle = 'rgba(60, 40, 20, 0.5)';
        ctx.lineWidth = 18;
        ctx.setLineDash([8, 12]);
        ctx.beginPath();
        ctx.moveTo(0, H * 0.82);
        ctx.bezierCurveTo(W * 0.2, H * 0.78, W * 0.4, H * 0.85, W * 0.55, H * 0.80);
        ctx.bezierCurveTo(W * 0.7, H * 0.75, W * 0.85, H * 0.82, W, H * 0.78);
        ctx.stroke();
        ctx.setLineDash([]);

        // Collapsed/ruined buildings in background
        ctx.fillStyle = '#1a0d0d';
        ctx.fillRect(W * 0.2, H * 0.45, W * 0.06, H * 0.17);
        // Crumbling top
        ctx.beginPath();
        ctx.moveTo(W * 0.2, H * 0.45);
        ctx.lineTo(W * 0.22, H * 0.42);
        ctx.lineTo(W * 0.24, H * 0.46);
        ctx.lineTo(W * 0.26, H * 0.45);
        ctx.fill();

        ctx.fillRect(W * 0.65, H * 0.42, W * 0.08, H * 0.2);
        ctx.beginPath();
        ctx.moveTo(W * 0.65, H * 0.42);
        ctx.lineTo(W * 0.67, H * 0.38);
        ctx.lineTo(W * 0.70, H * 0.43);
        ctx.lineTo(W * 0.73, H * 0.42);
        ctx.fill();

        // Temperature gauge icon
        const gx = W * 0.88, gy = H * 0.45;
        ctx.strokeStyle = 'rgba(255, 50, 50, 0.5)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(gx, gy + 22, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 50, 50, 0.6)';
        ctx.fill();
        ctx.fillRect(gx - 3, gy - 20, 6, 40);
        ctx.fillStyle = '#1a0505';
        ctx.fillRect(gx - 2, gy - 18, 4, 20);

        // Dust storm particles
        dustParticles.forEach(dp => {
            dp.x += dp.speed;
            dp.y += Math.sin(time * 3 + dp.x * 10) * 0.0005;
            if (dp.x > 1.1) { dp.x = -0.1; dp.y = Math.random(); }

            const dx = dp.x * W;
            const dy = dp.y * H;
            ctx.beginPath();
            ctx.arc(dx, dy, dp.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(180, 120, 60, ${dp.opacity * 0.5})`;
            ctx.fill();
        });

        // Red haze overlay
        const hazeGrad = ctx.createLinearGradient(0, 0, 0, H);
        hazeGrad.addColorStop(0, 'rgba(100, 20, 10, 0.25)');
        hazeGrad.addColorStop(0.5, 'rgba(80, 15, 5, 0.1)');
        hazeGrad.addColorStop(1, 'rgba(60, 10, 0, 0.2)');
        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, W, H);

        ctx.globalAlpha = 1;
    }

    // ============================
    //  ANIMATION LOOP
    // ============================
    let isVisible = false;
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { isVisible = e.isIntersecting; });
    }, { threshold: 0.01 });
    sectionObserver.observe(section);

    function animate() {
        requestAnimationFrame(animate);
        if (!isVisible) return;

        time += 0.016;

        // Update bird positions
        birds.forEach(b => {
            b.x += b.speed;
            if (b.x > 1.15) { b.x = -0.15; b.y = 0.08 + Math.random() * 0.25; }
        });

        // Clear canvas
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, W, H);

        // Calculate scene blend alphas based on scroll progress
        // Each era occupies ~33% of scroll. Cross-fade in the transition zones.
        const fadeZone = 0.08; // 8% of total scroll for transitions

        let pastAlpha = 0, presentAlpha = 0, futureAlpha = 0;

        if (scrollProgress < 0.33 - fadeZone) {
            pastAlpha = 1;
        } else if (scrollProgress < 0.33 + fadeZone) {
            const t = (scrollProgress - (0.33 - fadeZone)) / (fadeZone * 2);
            pastAlpha = 1 - t;
            presentAlpha = t;
        } else if (scrollProgress < 0.66 - fadeZone) {
            presentAlpha = 1;
        } else if (scrollProgress < 0.66 + fadeZone) {
            const t = (scrollProgress - (0.66 - fadeZone)) / (fadeZone * 2);
            presentAlpha = 1 - t;
            futureAlpha = t;
        } else {
            futureAlpha = 1;
        }

        // Draw scenes in order
        drawPastScene(pastAlpha);
        drawPresentScene(presentAlpha);
        drawFutureScene(futureAlpha);

        // Vignette overlay
        const vigGrad = ctx.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.75);
        vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
        vigGrad.addColorStop(1, 'rgba(0,0,0,0.5)');
        ctx.fillStyle = vigGrad;
        ctx.fillRect(0, 0, W, H);
    }

    animate();
    updateScroll(); // Initial state
}

// ═══════════════════════════════════════════════════════════════
// 3. THREE.JS 3D EARTH GLOBE (Textured)
// ═══════════════════════════════════════════════════════════════
function initGlobe() {
    const canvas = document.getElementById('globe-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // ── Procedural fallback texture ──
    function createEarthTexture() {
        const c = document.createElement('canvas');
        c.width = 2048; c.height = 1024;
        const ctx = c.getContext('2d');
        const oceanGrad = ctx.createLinearGradient(0, 0, 0, c.height);
        oceanGrad.addColorStop(0, '#0a2a4a');
        oceanGrad.addColorStop(0.5, '#0c3a5c');
        oceanGrad.addColorStop(1, '#0a2a4a');
        ctx.fillStyle = oceanGrad;
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.fillStyle = '#1a5c2a';
        const continents = [
            [[480,180],[520,160],[600,150],[680,180],[700,220],[720,300],[680,360],[620,380],[560,350],[500,320],[460,280],[440,220]],
            [[560,400],[600,380],[640,420],[660,480],[650,560],[620,640],[580,680],[540,660],[520,600],[520,520],[530,460]],
            [[920,160],[980,140],[1040,150],[1080,180],[1060,220],[1020,240],[960,230],[920,200]],
            [[920,280],[980,260],[1040,280],[1080,340],[1100,420],[1080,520],[1040,580],[980,600],[940,560],[920,480],[910,400],[900,340]],
            [[1100,120],[1200,100],[1340,110],[1460,140],[1540,180],[1560,240],[1520,300],[1440,320],[1360,280],[1280,260],[1200,220],[1120,200],[1080,160]],
            [[1260,300],[1300,280],[1340,300],[1340,380],[1300,420],[1260,400],[1240,340]],
            [[1460,480],[1540,460],[1600,480],[1620,540],[1580,580],[1500,580],[1460,540]],
            [[680,80],[740,60],[780,80],[780,140],[740,160],[680,140]],
        ];
        continents.forEach(pts => {
            ctx.fillStyle = '#1a5c2a';
            ctx.beginPath();
            ctx.moveTo(pts[0][0], pts[0][1]);
            for (let i = 1; i < pts.length; i++) {
                const prev = pts[i-1], curr = pts[i];
                const cpX = (prev[0] + curr[0]) / 2 + (Math.random()-0.5)*30;
                const cpY = (prev[1] + curr[1]) / 2 + (Math.random()-0.5)*20;
                ctx.quadraticCurveTo(cpX, cpY, curr[0], curr[1]);
            }
            ctx.closePath(); ctx.fill();
            ctx.fillStyle = 'rgba(60, 40, 20, 0.3)';
            pts.forEach(p => {
                ctx.beginPath();
                ctx.arc(p[0] + (Math.random()-0.5)*40, p[1] + (Math.random()-0.5)*30, 15 + Math.random()*25, 0, Math.PI*2);
                ctx.fill();
            });
        });
        ctx.fillStyle = 'rgba(200, 220, 240, 0.5)';
        ctx.fillRect(0, 0, c.width, 50);
        ctx.fillRect(0, c.height - 50, c.width, 50);
        for (let i = 0; i < 3000; i++) {
            ctx.fillStyle = `rgba(255,255,255,${Math.random()*0.04})`;
            ctx.beginPath();
            ctx.arc(Math.random()*c.width, Math.random()*c.height, 2+Math.random()*8, 0, Math.PI*2);
            ctx.fill();
        }
        return new THREE.CanvasTexture(c);
    }

    // ── Load real NASA Earth texture with procedural fallback ──
    const fallbackTexture = createEarthTexture();
    const textureLoader = new THREE.TextureLoader();

    const globeGeo = new THREE.SphereGeometry(1.5, 64, 64);
    const globeMat = new THREE.MeshPhongMaterial({
        map: fallbackTexture,
        bumpScale: 0.05,
        specular: new THREE.Color(0x333333),
        shininess: 15,
    });
    const globe = new THREE.Mesh(globeGeo, globeMat);
    scene.add(globe);

    // Load NASA Blue Marble texture (public domain, high-res)
    textureLoader.load(
        'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Blue_Marble_2002.png/1280px-Blue_Marble_2002.png',
        (texture) => {
            globeMat.map = texture;
            globeMat.needsUpdate = true;
        },
        undefined,
        () => { /* fallback already set */ }
    );

    // ── Atmosphere glow (outer shell) ──
    const atmosGeo = new THREE.SphereGeometry(1.58, 64, 64);
    const atmosMat = new THREE.MeshBasicMaterial({
        color: 0x4488ff,
        transparent: true,
        opacity: 0.08,
        side: THREE.BackSide
    });
    scene.add(new THREE.Mesh(atmosGeo, atmosMat));

    // Second atmosphere layer (pollution tint)
    const atmos2Geo = new THREE.SphereGeometry(1.65, 40, 40);
    const atmos2Mat = new THREE.MeshBasicMaterial({
        color: 0x39ff14,
        transparent: true,
        opacity: 0.02,
        side: THREE.BackSide
    });
    scene.add(new THREE.Mesh(atmos2Geo, atmos2Mat));

    // ── Bright Starfield around the Globe ──
    const nearStarCount = 500;
    const nearStarGeo = new THREE.BufferGeometry();
    const nearStarPositions = new Float32Array(nearStarCount * 3);
    for (let i = 0; i < nearStarCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 3 + Math.random() * 15;
        nearStarPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        nearStarPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        nearStarPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    nearStarGeo.setAttribute('position', new THREE.BufferAttribute(nearStarPositions, 3));
    const nearStarMat = new THREE.PointsMaterial({
        color: 0xffffff, size: 0.05, transparent: true, opacity: 0.95, sizeAttenuation: true,
    });
    scene.add(new THREE.Points(nearStarGeo, nearStarMat));

    // Extra bright large stars (closer, bigger)
    const bigStarCount = 40;
    const bigStarGeo = new THREE.BufferGeometry();
    const bigStarPositions = new Float32Array(bigStarCount * 3);
    for (let i = 0; i < bigStarCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 2.5 + Math.random() * 10;
        bigStarPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        bigStarPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        bigStarPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    bigStarGeo.setAttribute('position', new THREE.BufferAttribute(bigStarPositions, 3));
    const bigStarMat = new THREE.PointsMaterial({
        color: 0xffffee, size: 0.12, transparent: true, opacity: 1.0, sizeAttenuation: true,
    });
    scene.add(new THREE.Points(bigStarGeo, bigStarMat));

    // ── Helper: lat/lon → 3D position ──
    function latLonToPos(lat, lon, r) {
        const phi = (90 - lat) * (Math.PI / 180);
        const theta = (lon + 180) * (Math.PI / 180);
        return new THREE.Vector3(
            -(r) * Math.sin(phi) * Math.cos(theta),
            (r) * Math.cos(phi),
            (r) * Math.sin(phi) * Math.sin(theta)
        );
    }

    // ── Pollution hotspots ──
    const hotspots = [
        { lat: 28.6, lon: 77.2, color: 0xff4444, size: 0.07, name: 'Delhi' },
        { lat: 19.0, lon: 72.8, color: 0xff6644, size: 0.05, name: 'Mumbai' },
        { lat: 39.9, lon: 116.4, color: 0xff4444, size: 0.07, name: 'Beijing' },
        { lat: 31.2, lon: 121.4, color: 0xff6644, size: 0.05, name: 'Shanghai' },
        { lat: 24.8, lon: 46.7, color: 0xff8844, size: 0.04, name: 'Riyadh' },
        { lat: 30.0, lon: 31.2, color: 0xff8844, size: 0.04, name: 'Cairo' },
        { lat: 6.5, lon: 3.3, color: 0xff6644, size: 0.05, name: 'Lagos' },
        { lat: 23.8, lon: 90.4, color: 0xff4444, size: 0.06, name: 'Dhaka' },
        { lat: 25.2, lon: 55.3, color: 0xff8844, size: 0.04, name: 'Dubai' },
        { lat: 25.3, lon: 85.1, color: 0xff4444, size: 0.05, name: 'Patna' },
    ];

    const hotspotMeshes = [];
    hotspots.forEach(h => {
        const pos = latLonToPos(h.lat, h.lon, 1.52);

        // Hotspot sphere
        const geo = new THREE.SphereGeometry(h.size, 16, 16);
        const mat = new THREE.MeshBasicMaterial({ color: h.color, transparent: true, opacity: 0.7 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.copy(pos);
        globe.add(mesh);
        hotspotMeshes.push({ mesh, mat, baseOpacity: 0.7 });

        // Pulsing ring
        const ringGeo = new THREE.RingGeometry(h.size * 1.3, h.size * 2, 32);
        const ringMat = new THREE.MeshBasicMaterial({ color: h.color, transparent: true, opacity: 0.15, side: THREE.DoubleSide });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(pos);
        ring.lookAt(0, 0, 0);
        globe.add(ring);
    });

    // ══════════════════════════════════════════════════════════
    // 3D CHIMNEYS WITH SMOKE AT POLLUTION HOTSPOTS
    // ══════════════════════════════════════════════════════════
    const chimneyHotspots = [
        { lat: 28.6, lon: 77.2, name: 'Delhi' },
        { lat: 39.9, lon: 116.4, name: 'Beijing' },
        { lat: 19.0, lon: 72.8, name: 'Mumbai' },
        { lat: 6.5,  lon: 3.3,  name: 'Lagos' },
        { lat: 23.8, lon: 90.4, name: 'Dhaka' },
        { lat: 30.0, lon: 31.2, name: 'Cairo' },
    ];

    const chimneyGroup = new THREE.Group();
    globe.add(chimneyGroup);

    const smokeParticles = []; // track all smoke particles for animation

    chimneyHotspots.forEach(ch => {
        const surfacePos = latLonToPos(ch.lat, ch.lon, 1.52);
        const direction = surfacePos.clone().normalize();

        // Chimney body (cylinder)
        const chimneyHeight = 0.12;
        const chimneyGeo = new THREE.CylinderGeometry(0.012, 0.018, chimneyHeight, 8);
        const chimneyMat = new THREE.MeshPhongMaterial({
            color: 0x333333,
            emissive: 0x111111,
            shininess: 30,
        });
        const chimney = new THREE.Mesh(chimneyGeo, chimneyMat);

        // Position chimney on surface, orient outward
        const chimneyPos = surfacePos.clone().add(direction.clone().multiplyScalar(chimneyHeight / 2));
        chimney.position.copy(chimneyPos);
        chimney.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);
        chimneyGroup.add(chimney);

        // Chimney top ring (red glow)
        const topRingGeo = new THREE.TorusGeometry(0.015, 0.004, 8, 16);
        const topRingMat = new THREE.MeshBasicMaterial({ color: 0xff4400, transparent: true, opacity: 0.6 });
        const topRing = new THREE.Mesh(topRingGeo, topRingMat);
        const topPos = surfacePos.clone().add(direction.clone().multiplyScalar(chimneyHeight));
        topRing.position.copy(topPos);
        topRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), direction);
        chimneyGroup.add(topRing);

        // Smoke particle system for this chimney
        const smokeCount = 25;
        for (let i = 0; i < smokeCount; i++) {
            const smokeGeo = new THREE.SphereGeometry(0.008 + Math.random() * 0.012, 6, 6);
            const smokeMat = new THREE.MeshBasicMaterial({
                color: 0x888888,
                transparent: true,
                opacity: 0,
            });
            const smoke = new THREE.Mesh(smokeGeo, smokeMat);
            smoke.position.copy(topPos);
            chimneyGroup.add(smoke);

            smokeParticles.push({
                mesh: smoke,
                mat: smokeMat,
                origin: topPos.clone(),
                direction: direction.clone(),
                life: Math.random(), // 0-1 lifecycle progress
                speed: 0.003 + Math.random() * 0.004,
                drift: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.002,
                    (Math.random() - 0.5) * 0.002,
                    (Math.random() - 0.5) * 0.002
                ),
                maxLife: 0.8 + Math.random() * 0.4,
            });
        }
    });

    // ══════════════════════════════════════════════════════════
    // 3D MOVING VEHICLES ON THE GLOBE
    // ══════════════════════════════════════════════════════════
    const vehicles = [];
    const vehicleConfigs = [
        { lat: 28.6, speed: 0.4, color: 0xff6644, orbitRadius: 1.56, startAngle: 0 },
        { lat: 39.9, speed: 0.3, color: 0xffaa00, orbitRadius: 1.56, startAngle: Math.PI * 0.5 },
        { lat: 10.0, speed: 0.55, color: 0xff4444, orbitRadius: 1.56, startAngle: Math.PI },
        { lat: -20.0, speed: 0.35, color: 0xff8844, orbitRadius: 1.56, startAngle: Math.PI * 1.5 },
        { lat: 50.0, speed: 0.25, color: 0xcccccc, orbitRadius: 1.56, startAngle: Math.PI * 0.3 },
    ];

    vehicleConfigs.forEach(vc => {
        // Vehicle body (simple box)
        const bodyGeo = new THREE.BoxGeometry(0.04, 0.015, 0.02);
        const bodyMat = new THREE.MeshPhongMaterial({ color: vc.color, emissive: vc.color, emissiveIntensity: 0.3 });
        const body = new THREE.Mesh(bodyGeo, bodyMat);

        // Vehicle cabin (small box on top)
        const cabinGeo = new THREE.BoxGeometry(0.02, 0.012, 0.018);
        const cabinMat = new THREE.MeshPhongMaterial({ color: 0x222222, transparent: true, opacity: 0.8 });
        const cabin = new THREE.Mesh(cabinGeo, cabinMat);
        cabin.position.y = 0.012;
        cabin.position.x = -0.005;

        const vehicleGroup = new THREE.Group();
        vehicleGroup.add(body);
        vehicleGroup.add(cabin);

        // Headlights (tiny glowing spheres)
        const headlightGeo = new THREE.SphereGeometry(0.004, 6, 6);
        const headlightMat = new THREE.MeshBasicMaterial({ color: 0xffffcc });
        const hl1 = new THREE.Mesh(headlightGeo, headlightMat);
        hl1.position.set(0.022, 0.003, 0.007);
        const hl2 = new THREE.Mesh(headlightGeo, headlightMat.clone());
        hl2.position.set(0.022, 0.003, -0.007);
        vehicleGroup.add(hl1, hl2);

        globe.add(vehicleGroup);

        // Exhaust trail particles
        const exhaustParticles = [];
        for (let i = 0; i < 8; i++) {
            const exGeo = new THREE.SphereGeometry(0.004, 4, 4);
            const exMat = new THREE.MeshBasicMaterial({ color: 0x555555, transparent: true, opacity: 0 });
            const exMesh = new THREE.Mesh(exGeo, exMat);
            globe.add(exMesh);
            exhaustParticles.push({ mesh: exMesh, mat: exMat, life: i / 8 });
        }

        vehicles.push({
            group: vehicleGroup,
            lat: vc.lat,
            speed: vc.speed,
            orbitRadius: vc.orbitRadius,
            angle: vc.startAngle,
            exhaust: exhaustParticles,
        });
    });

    // ── Lighting ──
    const ambientLight = new THREE.AmbientLight(0x334466, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x4488ff, 0.3);
    rimLight.position.set(-5, -2, -5);
    scene.add(rimLight);

    // ── Star field background ──
    const starVertices = [];
    for (let i = 0; i < 2000; i++) {
        starVertices.push(
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100,
            (Math.random() - 0.5) * 100
        );
    }
    const distantStarGeo = new THREE.BufferGeometry();
    distantStarGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
    const distantStarMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.15, transparent: true, opacity: 0.9 });
    scene.add(new THREE.Points(distantStarGeo, distantStarMat));

    // ── Mouse tracking ──
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // ── Animation loop ──
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);
        time += 0.005;

        const targetRotY = time * 0.3 + mouseX * 0.5;
        const targetRotX = mouseY * 0.3;
        globe.rotation.y += (targetRotY - globe.rotation.y) * 0.02;
        globe.rotation.x += (targetRotX - globe.rotation.x) * 0.02;

        // Pulse hotspots
        hotspotMeshes.forEach((h, i) => {
            h.mat.opacity = h.baseOpacity + Math.sin(time * 3 + i) * 0.2;
        });

        // ── Animate smoke particles ──
        smokeParticles.forEach(sp => {
            sp.life += sp.speed * 0.5;
            if (sp.life > sp.maxLife) {
                // Reset particle
                sp.life = 0;
                sp.mesh.position.copy(sp.origin);
                sp.drift.set(
                    (Math.random() - 0.5) * 0.002,
                    (Math.random() - 0.5) * 0.002,
                    (Math.random() - 0.5) * 0.002
                );
            }
            const t = sp.life / sp.maxLife;
            // Move outward + drift
            const moveDir = sp.direction.clone().multiplyScalar(sp.speed).add(sp.drift);
            sp.mesh.position.add(moveDir);
            // Scale up as it rises
            const scale = 1 + t * 3;
            sp.mesh.scale.set(scale, scale, scale);
            // Fade: appear, then fade out
            if (t < 0.15) {
                sp.mat.opacity = t / 0.15 * 0.35;
            } else {
                sp.mat.opacity = 0.35 * (1 - (t - 0.15) / 0.85);
            }
        });

        // ── Animate vehicles ──
        vehicles.forEach(v => {
            v.angle += v.speed * 0.008;
            const phi = (90 - v.lat) * (Math.PI / 180);
            const theta = v.angle;
            const r = v.orbitRadius;

            const x = -(r) * Math.sin(phi) * Math.cos(theta);
            const y = (r) * Math.cos(phi);
            const z = (r) * Math.sin(phi) * Math.sin(theta);

            v.group.position.set(x, y, z);

            // Orient vehicle: look along tangent, up = away from center
            const surfaceNormal = new THREE.Vector3(x, y, z).normalize();
            const nextTheta = v.angle + 0.01;
            const nx = -(r) * Math.sin(phi) * Math.cos(nextTheta);
            const nz = (r) * Math.sin(phi) * Math.sin(nextTheta);
            const tangent = new THREE.Vector3(nx - x, 0, nz - z).normalize();

            const lookTarget = v.group.position.clone().add(tangent);
            v.group.lookAt(lookTarget);
            // Tilt to match globe curvature (align up to surface normal)
            const upAxis = new THREE.Vector3(0, 1, 0);
            const q = new THREE.Quaternion().setFromUnitVectors(upAxis, surfaceNormal);
            v.group.quaternion.premultiply(q);

            // Animate exhaust
            v.exhaust.forEach((ex, i) => {
                ex.life += 0.02;
                if (ex.life > 1) ex.life = 0;
                const ePhi = (90 - v.lat) * (Math.PI / 180);
                const eTheta = v.angle - (i + 1) * 0.015;
                const eR = v.orbitRadius + 0.005;
                ex.mesh.position.set(
                    -(eR) * Math.sin(ePhi) * Math.cos(eTheta),
                    (eR) * Math.cos(ePhi),
                    (eR) * Math.sin(ePhi) * Math.sin(eTheta)
                );
                ex.mat.opacity = Math.max(0, 0.3 - ex.life * 0.35);
                const s = 0.5 + ex.life * 1.5;
                ex.mesh.scale.set(s, s, s);
            });
        });

        renderer.render(scene, camera);
    }
    animate();

    // Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ═══════════════════════════════════════════════════════════════
// 4. GSAP SCROLL ANIMATIONS
// ═══════════════════════════════════════════════════════════════
function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    // Reveal text elements
    document.querySelectorAll('.reveal-text').forEach(el => {
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Reveal cards with staggered delay
    document.querySelectorAll('.reveal-card').forEach(el => {
        const delay = parseFloat(el.dataset.delay) || 0;
        gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: delay,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Parallax on section labels
    document.querySelectorAll('.section-label').forEach(el => {
        gsap.to(el, {
            x: 30,
            scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════
// 5. ANIMATED COUNTERS
// ═══════════════════════════════════════════════════════════════
function initCounters() {
    const counters = document.querySelectorAll('.counter-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const start = performance.now();
    const isFloat = target % 1 !== 0;

    function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = target * eased;
        
        if (isFloat) {
            el.textContent = current.toFixed(2) + suffix;
        } else {
            el.textContent = Math.floor(current) + suffix;
        }

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            if (isFloat) {
                el.textContent = target.toFixed(2) + suffix;
            } else {
                el.textContent = target + suffix;
            }
        }
    }
    requestAnimationFrame(update);
}

// ═══════════════════════════════════════════════════════════════
// 6. CITY POLLUTION BARS
// ═══════════════════════════════════════════════════════════════
function initCityBars() {
    const cards = document.querySelectorAll('.city-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.3 });
    cards.forEach(c => observer.observe(c));
}

// ═══════════════════════════════════════════════════════════════
// 7. CAUSE CONTRIBUTION BARS
// ═══════════════════════════════════════════════════════════════
function initCauseBars() {
    const cards = document.querySelectorAll('.cause-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.3 });
    cards.forEach(c => observer.observe(c));
}

// ═══════════════════════════════════════════════════════════════
// 8. CHART.JS VISUALIZATIONS
// ═══════════════════════════════════════════════════════════════
function initCharts() {
    if (typeof Chart === 'undefined') return;

    // Global defaults
    Chart.defaults.color = '#a0a0b0';
    Chart.defaults.borderColor = 'rgba(255,255,255,0.05)';
    Chart.defaults.font.family = "'Inter', 'Outfit', sans-serif";

    // ── Global PM2.5 Chart ──
    const globalCtx = document.getElementById('globalChart');
    if (globalCtx) {
        let globalChartInstance = null;
        const globalObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !globalChartInstance) {
                    globalChartInstance = new Chart(globalCtx, {
                        type: 'bar',
                        data: {
                            labels: ['India', 'Bangladesh', 'Pakistan', 'Mongolia', 'Afghanistan', 'China', 'USA', 'UK', 'WHO Limit'],
                            datasets: [{
                                label: 'Annual Mean PM2.5 (µg/m³)',
                                data: [50.4, 65.8, 44.6, 38.1, 37.2, 32.6, 8.6, 9.2, 5],
                                backgroundColor: [
                                    'rgba(255, 68, 68, 0.8)',
                                    'rgba(255, 68, 68, 0.7)',
                                    'rgba(255, 100, 68, 0.7)',
                                    'rgba(255, 136, 68, 0.6)',
                                    'rgba(255, 136, 68, 0.6)',
                                    'rgba(255, 170, 0, 0.6)',
                                    'rgba(57, 255, 20, 0.4)',
                                    'rgba(57, 255, 20, 0.4)',
                                    'rgba(57, 255, 20, 0.8)'
                                ],
                                borderColor: [
                                    '#ff4444', '#ff4444', '#ff6444', '#ff8844',
                                    '#ff8844', '#ffaa00', '#39ff14', '#39ff14', '#39ff14'
                                ],
                                borderWidth: 1,
                                borderRadius: 6,
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: true,
                            animation: { duration: 1800, easing: 'easeOutQuart' },
                            plugins: {
                                legend: { display: false },
                                tooltip: {
                                    backgroundColor: 'rgba(15,15,21,0.95)',
                                    titleFont: { weight: '600' },
                                    padding: 12,
                                    cornerRadius: 8,
                                    borderColor: 'rgba(255,255,255,0.08)',
                                    borderWidth: 1
                                }
                            },
                            scales: {
                                y: {
                                    beginAtZero: true,
                                    grid: { color: 'rgba(255,255,255,0.03)' },
                                    ticks: { font: { size: 11 } }
                                },
                                x: {
                                    grid: { display: false },
                                    ticks: { font: { size: 11 } }
                                }
                            }
                        }
                    });
                }
            });
        }, { threshold: 0.3 });
        globalObserver.observe(globalCtx);
    }

    // ── India Deaths Chart ──
    const indiaCtx = document.getElementById('indiaChart');
    if (indiaCtx) {
        let indiaChartInstance = null;
        const indiaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !indiaChartInstance) {
                    indiaChartInstance = new Chart(indiaCtx, {
                        type: 'doughnut',
                        data: {
                            labels: ['India', 'China', 'Rest of Asia', 'Africa', 'Europe', 'Americas', 'Others'],
                            datasets: [{
                                data: [1670, 1240, 1100, 1100, 800, 600, 490],
                                backgroundColor: [
                                    'rgba(255, 68, 68, 0.85)',
                                    'rgba(255, 100, 68, 0.7)',
                                    'rgba(255, 170, 0, 0.6)',
                                    'rgba(255, 136, 68, 0.6)',
                                    'rgba(100, 150, 255, 0.5)',
                                    'rgba(57, 255, 20, 0.5)',
                                    'rgba(150, 150, 180, 0.4)'
                                ],
                                borderColor: '#0f0f15',
                                borderWidth: 3,
                                hoverOffset: 12
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: true,
                            animation: { duration: 2000, easing: 'easeOutQuart', animateRotate: true },
                            cutout: '55%',
                            plugins: {
                                legend: {
                                    position: 'bottom',
                                    labels: {
                                        padding: 16,
                                        usePointStyle: true,
                                        pointStyleWidth: 12,
                                        font: { size: 12 }
                                    }
                                },
                                tooltip: {
                                    backgroundColor: 'rgba(15,15,21,0.95)',
                                    padding: 12,
                                    cornerRadius: 8,
                                    borderColor: 'rgba(255,255,255,0.08)',
                                    borderWidth: 1,
                                    callbacks: {
                                        label: function(ctx) {
                                            return ctx.label + ': ~' + ctx.parsed + 'K deaths/year';
                                        }
                                    }
                                }
                            }
                        }
                    });
                }
            });
        }, { threshold: 0.3 });
        indiaObserver.observe(indiaCtx);
    }
}

// ═══════════════════════════════════════════════════════════════
// 9. CERTIFICATE GENERATION
// ═══════════════════════════════════════════════════════════════
function initCertificate() {
    const form = document.getElementById('cert-form');
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const confirmDownloadBtn = document.getElementById('confirm-download-btn');
    const cancelDownloadBtn = document.getElementById('cancel-download-btn');
    const formContainer = document.getElementById('cert-form-container');
    const achievement = document.getElementById('cert-achievement');
    const preview = document.getElementById('cert-preview');
    const passwordModal = document.getElementById('cert-password-modal');
    const passwordError = document.getElementById('password-error');

    let storedHash = '';
    let certName = '';
    let certEmail = '';

    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        certName = document.getElementById('cert-name').value.trim();
        certEmail = document.getElementById('cert-email').value.trim();
        const password = document.getElementById('cert-password').value;

        if (!certName || !certEmail || !password) return;

        // Hash password
        storedHash = await hashPassword(password);

        // Show loading
        generateBtn.classList.add('loading');

        // Simulate generation time
        await sleep(1500);

        // Hide form, show achievement
        formContainer.classList.add('hidden');
        achievement.classList.remove('hidden');

        // After achievement animation, show certificate
        await sleep(2500);
        achievement.classList.add('hidden');
        preview.classList.remove('hidden');

        // Draw certificate
        drawCertificate(certName);
    });

    // Download button → show password modal
    downloadBtn.addEventListener('click', () => {
        passwordModal.classList.remove('hidden');
        passwordError.classList.add('hidden');
        document.getElementById('cert-reenter-password').value = '';
        document.getElementById('cert-reenter-password').focus();
    });

    // Confirm download
    confirmDownloadBtn.addEventListener('click', async () => {
        const rePassword = document.getElementById('cert-reenter-password').value;
        const reHash = await hashPassword(rePassword);

        if (reHash === storedHash) {
            passwordModal.classList.add('hidden');
            downloadCertificate();
        } else {
            passwordError.classList.remove('hidden');
        }
    });

    // Cancel download
    cancelDownloadBtn.addEventListener('click', () => {
        passwordModal.classList.add('hidden');
    });

    // Enter key in password modal
    document.getElementById('cert-reenter-password').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            confirmDownloadBtn.click();
        }
    });
}

// ── Draw Certificate on Canvas ─────────────────────────────────
function drawCertificate(name) {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#0c0c14');
    bgGrad.addColorStop(0.5, '#12101a');
    bgGrad.addColorStop(1, '#0c0c14');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Border
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.3)';
    ctx.lineWidth = 3;
    ctx.strokeRect(30, 30, W - 60, H - 60);

    // Inner border
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(45, 45, W - 90, H - 90);

    // Corner accents
    const cornerSize = 40;
    ctx.strokeStyle = '#39ff14';
    ctx.lineWidth = 2;
    // Top-left
    ctx.beginPath(); ctx.moveTo(30, 70); ctx.lineTo(30, 30); ctx.lineTo(70, 30); ctx.stroke();
    // Top-right
    ctx.beginPath(); ctx.moveTo(W - 70, 30); ctx.lineTo(W - 30, 30); ctx.lineTo(W - 30, 70); ctx.stroke();
    // Bottom-left
    ctx.beginPath(); ctx.moveTo(30, H - 70); ctx.lineTo(30, H - 30); ctx.lineTo(70, H - 30); ctx.stroke();
    // Bottom-right
    ctx.beginPath(); ctx.moveTo(W - 70, H - 30); ctx.lineTo(W - 30, H - 30); ctx.lineTo(W - 30, H - 70); ctx.stroke();

    // Decorative line
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(100, 200);
    ctx.lineTo(W - 100, 200);
    ctx.stroke();

    // Icon
    ctx.font = '60px serif';
    ctx.textAlign = 'center';
    ctx.fillText('🌍', W / 2, 160);

    // Title
    ctx.font = '700 16px Inter, sans-serif';
    ctx.fillStyle = 'rgba(57, 255, 20, 0.7)';
    ctx.letterSpacing = '6px';
    ctx.textAlign = 'center';
    ctx.fillText('CERTIFICATE OF AWARENESS', W / 2, 240);

    // Subtitle
    ctx.font = '300 28px Outfit, Inter, sans-serif';
    ctx.fillStyle = '#e8e8e8';
    ctx.fillText('Air Pollution & Its Effects on Urban Populations', W / 2, 290);

    // Divider
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.moveTo(300, 320);
    ctx.lineTo(W - 300, 320);
    ctx.stroke();

    // "This certifies that"
    ctx.font = '300 18px Inter, sans-serif';
    ctx.fillStyle = '#a0a0b0';
    ctx.fillText('This is to certify that', W / 2, 370);

    // Name
    ctx.font = '800 42px Outfit, Inter, sans-serif';
    ctx.fillStyle = '#39ff14';
    ctx.fillText(name, W / 2, 430);

    // Name underline
    const nameWidth = ctx.measureText(name).width;
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(W / 2 - nameWidth / 2 - 20, 445);
    ctx.lineTo(W / 2 + nameWidth / 2 + 20, 445);
    ctx.stroke();

    // Description
    ctx.font = '400 16px Inter, sans-serif';
    ctx.fillStyle = '#a0a0b0';
    ctx.fillText('has demonstrated awareness and understanding of', W / 2, 490);
    ctx.fillText('the global air pollution crisis and its impact on human health.', W / 2, 515);

    // Date
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Bottom section
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.beginPath();
    ctx.moveTo(100, 590);
    ctx.lineTo(W - 100, 590);
    ctx.stroke();

    // Date label
    ctx.font = '300 13px Inter, sans-serif';
    ctx.fillStyle = '#666680';
    ctx.textAlign = 'left';
    ctx.fillText('DATE OF ISSUE', 120, 640);
    ctx.font = '500 16px Inter, sans-serif';
    ctx.fillStyle = '#e8e8e8';
    ctx.fillText(dateStr, 120, 665);

    // ID
    const certId = 'CERT-AP-' + now.getFullYear() + '-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    ctx.font = '300 13px Inter, sans-serif';
    ctx.fillStyle = '#666680';
    ctx.textAlign = 'right';
    ctx.fillText('CERTIFICATE ID', W - 120, 640);
    ctx.font = '500 14px Inter, sans-serif';
    ctx.fillStyle = '#e8e8e8';
    ctx.fillText(certId, W - 120, 665);

    // Project credit
    ctx.font = '600 14px Inter, sans-serif';
    ctx.fillStyle = '#666680';
    ctx.textAlign = 'center';
    ctx.fillText('The Air We Breathe — CHE110 Project', W / 2, 640);

    // Signature line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(W / 2 - 80, 690);
    ctx.lineTo(W / 2 + 80, 690);
    ctx.stroke();
    ctx.font = '300 12px Inter, sans-serif';
    ctx.fillStyle = '#555';
    ctx.fillText('Authorized', W / 2, 710);

    // Bottom branding
    ctx.font = '400 11px Inter, sans-serif';
    ctx.fillStyle = '#333';
    ctx.fillText('Data sourced from WHO, IQAir & IHME Global Burden of Disease Study', W / 2, 780);
}

// ── Download Certificate ───────────────────────────────────────
function downloadCertificate() {
    const canvas = document.getElementById('cert-canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'Air_Pollution_Awareness_Certificate.png';
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
}

// ── Password Hashing (SHA-256) ─────────────────────────────────
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// ── Utility: Sleep ─────────────────────────────────────────────
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ═══════════════════════════════════════════════════════════════
// 10. REAL-TIME AQI API INTEGRATION (Open-Meteo — No API Key Required)
// ═══════════════════════════════════════════════════════════════

function initAQI() {
    const input = document.getElementById('aqi-city-input');
    const searchBtn = document.getElementById('aqi-search-btn');
    const quickBtns = document.querySelectorAll('.quick-city-btn');

    if (!input || !searchBtn) return;

    searchBtn.addEventListener('click', () => {
        const city = input.value.trim();
        if (city) fetchAQI(city);
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const city = input.value.trim();
            if (city) fetchAQI(city);
        }
    });

    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const city = btn.dataset.city;
            input.value = city;
            fetchAQI(city);
        });
    });
}

async function fetchAQI(city) {
    const loading = document.getElementById('aqi-loading');
    const error = document.getElementById('aqi-error');
    const result = document.getElementById('aqi-result');

    loading.classList.remove('hidden');
    error.classList.add('hidden');
    result.classList.add('hidden');

    try {
        // Step 1: Geocode city name to coordinates using Open-Meteo Geocoding API
        const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            loading.classList.add('hidden');
            error.textContent = `Could not find "${city}". Try a different city name or check spelling.`;
            error.classList.remove('hidden');
            return;
        }

        const loc = geoData.results[0];
        const cityDisplay = `${loc.name}, ${loc.country}`;

        // Step 2: Fetch real-time air quality data
        const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${loc.latitude}&longitude=${loc.longitude}&current=us_aqi,pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,sulphur_dioxide,ozone&timezone=auto`;
        const aqiResponse = await fetch(aqiUrl);
        const aqiData = await aqiResponse.json();

        loading.classList.add('hidden');

        if (!aqiData.current) {
            error.textContent = `Air quality data unavailable for "${city}". Try another city.`;
            error.classList.remove('hidden');
            return;
        }

        displayAQIResult(aqiData, cityDisplay);
    } catch (err) {
        loading.classList.add('hidden');
        error.textContent = 'Network error. Please check your connection and try again.';
        error.classList.remove('hidden');
    }
}

function displayAQIResult(data, cityDisplay) {
    const result = document.getElementById('aqi-result');
    const cityName = document.getElementById('aqi-result-city');
    const timestamp = document.getElementById('aqi-result-time');
    const gaugeValue = document.getElementById('aqi-gauge-value');
    const gaugeCircle = document.getElementById('aqi-gauge-circle');
    const levelEl = document.getElementById('aqi-level');
    const levelDesc = document.getElementById('aqi-level-desc');
    const pollutantGrid = document.getElementById('aqi-pollutant-grid');

    const current = data.current;
    const aqi = current.us_aqi;
    const time = current.time ? current.time.replace('T', ' ') : new Date().toLocaleString();

    // City & time
    cityName.textContent = cityDisplay;
    timestamp.textContent = `Last updated: ${time}`;

    // AQI level info
    const level = getAQILevel(aqi);
    gaugeValue.textContent = aqi;
    gaugeValue.style.color = level.color;

    // Animate gauge ring
    const circumference = 534;
    const maxAQI = 500;
    const pct = Math.min(aqi / maxAQI, 1);
    gaugeCircle.style.strokeDashoffset = circumference - (circumference * pct);
    gaugeCircle.style.stroke = level.color;

    // Level badge
    levelEl.textContent = level.label;
    levelEl.style.color = level.color;
    levelEl.style.background = level.bg;
    levelDesc.textContent = level.desc;

    // Pollutants
    pollutantGrid.innerHTML = '';
    const pollutants = [
        { key: 'pm2_5', label: 'PM2.5', unit: 'μg/m³' },
        { key: 'pm10', label: 'PM10', unit: 'μg/m³' },
        { key: 'ozone', label: 'O₃', unit: 'μg/m³' },
        { key: 'nitrogen_dioxide', label: 'NO₂', unit: 'μg/m³' },
        { key: 'sulphur_dioxide', label: 'SO₂', unit: 'μg/m³' },
        { key: 'carbon_monoxide', label: 'CO', unit: 'μg/m³' },
    ];

    pollutants.forEach(p => {
        const val = current[p.key];
        if (val !== undefined && val !== null) {
            const item = document.createElement('div');
            item.className = 'aqi-pollutant-item';
            item.innerHTML = `
                <div class="aqi-pollutant-name">${p.label}</div>
                <div class="aqi-pollutant-value">${Math.round(val * 10) / 10}</div>
            `;
            pollutantGrid.appendChild(item);
        }
    });

    result.classList.remove('hidden');
}

function getAQILevel(aqi) {
    if (aqi <= 50) return { label: 'Good', color: '#39ff14', bg: 'rgba(57,255,20,0.15)', desc: 'Air quality is satisfactory. Little or no health risk.' };
    if (aqi <= 100) return { label: 'Moderate', color: '#ffdd00', bg: 'rgba(255,221,0,0.15)', desc: 'Acceptable quality. Some pollutants may concern very sensitive people.' };
    if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: '#ff8800', bg: 'rgba(255,136,0,0.15)', desc: 'Sensitive groups may experience health effects. General public is less likely to be affected.' };
    if (aqi <= 200) return { label: 'Unhealthy', color: '#ff4444', bg: 'rgba(255,68,68,0.15)', desc: 'Everyone may begin to experience health effects. Sensitive groups may experience more serious effects.' };
    if (aqi <= 300) return { label: 'Very Unhealthy', color: '#cc00ff', bg: 'rgba(204,0,255,0.15)', desc: 'Health alert: everyone may experience more serious health effects.' };
    return { label: 'Hazardous', color: '#990033', bg: 'rgba(153,0,51,0.2)', desc: 'Health emergency. The entire population is at risk.' };
}

