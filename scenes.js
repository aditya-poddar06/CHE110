/* ═══════════════════════════════════════════════════════════════
   3D SECTION SCENES — Interactive Pollution Storytelling
   Dark, subtle backdrop scenes that blend behind content
   ═══════════════════════════════════════════════════════════════ */

function initSectionScenes() {
    if (typeof THREE === 'undefined') return;

    let mx = 0, my = 0;
    document.addEventListener('mousemove', e => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function createSectionScene(canvasId, sectionId, buildFn) {
        const canvas = document.getElementById(canvasId);
        const section = document.getElementById(sectionId);
        if (!canvas || !section) return;

        // Force inline styles so it NEVER disrupts flex layout
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.zIndex = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.opacity = '0.5'; // Increased visibility for 3D scenes

        const w = section.offsetWidth;
        const h = section.offsetHeight;

        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);

        const ctx = { scene, camera, renderer, canvas, section, time: 0, active: false };
        const updateFn = buildFn(ctx);

        let animId = null;
        function animate() {
            if (!ctx.active) { animId = null; return; }
            animId = requestAnimationFrame(animate);
            ctx.time += 0.016;
            if (updateFn) updateFn(ctx.time, mx, my);
            renderer.render(scene, camera);
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                ctx.active = entry.isIntersecting;
                if (ctx.active && !animId) animate();
            });
        }, { threshold: 0.05 });
        observer.observe(section);

        window.addEventListener('resize', () => {
            const nw = section.offsetWidth;
            const nh = section.offsetHeight;
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
        });
    }

    // ══════════════════════════════════════════════════════════
    // Scene 1: FLOATING POLLUTANT MOLECULES (Ch01)
    // Dark, eerie molecules drifting — subtle glow
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-molecules', 'invisible-killer', (ctx) => {
        ctx.camera.position.set(0, 0, 10);
        ctx.scene.add(new THREE.AmbientLight(0x111122, 0.4));
        const dL = new THREE.DirectionalLight(0x334466, 0.3);
        dL.position.set(3, 5, 4);
        ctx.scene.add(dL);

        const molecules = [];
        const colors = [0x1a7a0a, 0x991111, 0x996600, 0x224488, 0x993311, 0x661188];

        for (let i = 0; i < 30; i++) {
            const group = new THREE.Group();
            const c = colors[i % colors.length];

            group.add(new THREE.Mesh(
                new THREE.SphereGeometry(0.1 + Math.random() * 0.12, 10, 10),
                new THREE.MeshPhongMaterial({ color: c, transparent: true, opacity: 0.4, emissive: c, emissiveIntensity: 0.15 })
            ));

            const n = 1 + Math.floor(Math.random() * 3);
            for (let j = 0; j < n; j++) {
                const dist = 0.18 + Math.random() * 0.12;
                const ang = (j / n) * Math.PI * 2;
                const atom = new THREE.Mesh(
                    new THREE.SphereGeometry(0.04 + Math.random() * 0.04, 6, 6),
                    new THREE.MeshPhongMaterial({ color: c, transparent: true, opacity: 0.35 })
                );
                atom.position.set(Math.cos(ang) * dist, Math.sin(ang) * dist, 0);
                group.add(atom);

                const bond = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.008, 0.008, dist, 3),
                    new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.15 })
                );
                bond.position.set(Math.cos(ang) * dist / 2, Math.sin(ang) * dist / 2, 0);
                bond.rotation.z = ang - Math.PI / 2;
                group.add(bond);
            }

            group.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 8);
            group.userData = {
                speed: 0.15 + Math.random() * 0.35,
                rotSpeed: 0.3 + Math.random() * 1.5,
                offset: Math.random() * Math.PI * 2,
                baseY: group.position.y,
            };
            ctx.scene.add(group);
            molecules.push(group);
        }

        return (time, mx, my) => {
            molecules.forEach(m => {
                m.rotation.x += m.userData.rotSpeed * 0.003;
                m.rotation.y += m.userData.rotSpeed * 0.005;
                m.position.y = m.userData.baseY + Math.sin(time * m.userData.speed + m.userData.offset) * 0.4;
                m.position.x += Math.sin(time * 0.2 + m.userData.offset) * 0.001;
            });
            ctx.camera.position.x += (mx * 0.4 - ctx.camera.position.x) * 0.02;
            ctx.camera.position.y += (-my * 0.2 - ctx.camera.position.y) * 0.02;
            ctx.camera.lookAt(0, 0, 0);
        };
    });

    // ══════════════════════════════════════════════════════════
    // Scene 2: DARK FACTORY COMPLEX (Ch02)
    // Industrial silhouettes with dim smoke
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-factory', 'global-data', (ctx) => {
        ctx.camera.position.set(0, 2, 10);
        ctx.scene.add(new THREE.AmbientLight(0x0a0a11, 0.5));
        const sun = new THREE.DirectionalLight(0x331100, 0.3);
        sun.position.set(-3, 5, 5);
        ctx.scene.add(sun);

        // Dark ground
        const gnd = new THREE.Mesh(new THREE.PlaneGeometry(30, 15), new THREE.MeshPhongMaterial({ color: 0x080808 }));
        gnd.rotation.x = -Math.PI / 2; gnd.position.y = -1; ctx.scene.add(gnd);

        // Dark factory buildings (silhouettes)
        [
            { x: -4, w: 2.5, h: 2.5, d: 3, c: 0x111118 },
            { x: -1, w: 3, h: 3, d: 3.5, c: 0x0e0e14 },
            { x: 2.5, w: 2, h: 2, d: 2.5, c: 0x131320 },
            { x: 5, w: 2.5, h: 3.5, d: 3, c: 0x0f0f16 },
        ].forEach(b => {
            const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), new THREE.MeshPhongMaterial({ color: b.c }));
            mesh.position.set(b.x, b.h / 2 - 1, 0);
            ctx.scene.add(mesh);

            // Dim orange windows
            for (let wy = 0; wy < 3; wy++) {
                for (let wx = 0; wx < 3; wx++) {
                    const win = new THREE.Mesh(
                        new THREE.PlaneGeometry(0.15, 0.2),
                        new THREE.MeshBasicMaterial({ color: 0x553311, transparent: true, opacity: 0.2 + Math.random() * 0.2 })
                    );
                    win.position.set(b.x - b.w / 2 + 0.5 + wx * 0.6, wy * 0.5 - 0.3, b.d / 2 + 0.01);
                    ctx.scene.add(win);
                }
            }
        });

        // Dark chimneys + dim smoke
        const smokes = [];
        [{ x: -3.5, h: 5 }, { x: -1, h: 6 }, { x: 0.5, h: 4.5 }, { x: 3, h: 5.5 }, { x: 5.5, h: 7 }].forEach(ch => {
            const chimney = new THREE.Mesh(
                new THREE.CylinderGeometry(0.12, 0.18, ch.h, 6),
                new THREE.MeshPhongMaterial({ color: 0x1a1a1a })
            );
            chimney.position.set(ch.x, ch.h / 2 - 1, 0);
            ctx.scene.add(chimney);

            // Dim red tip
            const tip = new THREE.Mesh(
                new THREE.CylinderGeometry(0.14, 0.14, 0.1, 6),
                new THREE.MeshBasicMaterial({ color: 0x661100, transparent: true, opacity: 0.4 })
            );
            tip.position.set(ch.x, ch.h - 1.05, 0);
            ctx.scene.add(tip);

            // Dark smoke particles
            for (let i = 0; i < 15; i++) {
                const smoke = new THREE.Mesh(
                    new THREE.SphereGeometry(0.06 + Math.random() * 0.15, 5, 5),
                    new THREE.MeshBasicMaterial({ color: 0x222222, transparent: true, opacity: 0 })
                );
                smoke.position.set(ch.x, ch.h - 1, 0);
                ctx.scene.add(smoke);
                smokes.push({
                    mesh: smoke, mat: smoke.material,
                    ox: ch.x, oy: ch.h - 1,
                    life: Math.random(), spd: 0.4 + Math.random() * 0.6,
                    dx: (Math.random() - 0.5) * 0.2,
                });
            }
        });

        return (time, mx, my) => {
            smokes.forEach(s => {
                s.life += s.spd * 0.006;
                if (s.life > 1) { s.life = 0; s.dx = (Math.random() - 0.5) * 0.2; }
                s.mesh.position.x = s.ox + s.life * s.dx * 3 + Math.sin(time + s.ox) * 0.08;
                s.mesh.position.y = s.oy + s.life * 2.5;
                s.mesh.position.z = Math.sin(time * 0.3 + s.ox) * 0.2;
                const sc = 1 + s.life * 4;
                s.mesh.scale.set(sc, sc, sc);
                s.mat.opacity = s.life < 0.1 ? s.life * 2 : 0.2 * (1 - s.life);
            });
            ctx.camera.position.x += (mx * 1 - ctx.camera.position.x) * 0.015;
            ctx.camera.position.y += (2 - my * 0.3 - ctx.camera.position.y) * 0.015;
            ctx.camera.lookAt(0, 1.5, 0);
        };
    });

    // ══════════════════════════════════════════════════════════
    // Scene 3: DARK TRAFFIC JAM (Ch03)
    // Shadowy vehicles with faint exhaust
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-traffic', 'india-crisis', (ctx) => {
        ctx.camera.position.set(0, 3, 9);
        ctx.scene.add(new THREE.AmbientLight(0x110808, 0.5));
        const light = new THREE.DirectionalLight(0x442200, 0.3);
        light.position.set(5, 8, 5);
        ctx.scene.add(light);

        // Dark road
        const road = new THREE.Mesh(new THREE.PlaneGeometry(25, 5), new THREE.MeshPhongMaterial({ color: 0x0a0a0a }));
        road.rotation.x = -Math.PI / 2; road.position.y = -0.5; ctx.scene.add(road);

        // Dim road markings
        for (let i = -10; i < 10; i += 1.5) {
            const mark = new THREE.Mesh(
                new THREE.PlaneGeometry(0.5, 0.06),
                new THREE.MeshBasicMaterial({ color: 0x444400, transparent: true, opacity: 0.3 })
            );
            mark.rotation.x = -Math.PI / 2; mark.position.set(i, -0.49, 0); ctx.scene.add(mark);
        }

        const vehicles = [];
        const exhaust = [];
        const darkCarColors = [0x330000, 0x001133, 0x332200, 0x0a1a0a, 0x1a1a1a, 0x331100, 0x110033, 0x220011];

        function makeCar(x, z, color, type) {
            const g = new THREE.Group();
            if (type === 'truck') {
                g.add(new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 0.7), new THREE.MeshPhongMaterial({ color })));
                const cargo = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.65), new THREE.MeshPhongMaterial({ color: 0x111111 }));
                cargo.position.set(-0.3, 0.5, 0); g.add(cargo);
            } else if (type === 'auto') {
                g.add(new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.5), new THREE.MeshPhongMaterial({ color: 0x0a2a0a })));
                const roof = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.15, 0.48), new THREE.MeshPhongMaterial({ color: 0x082008 }));
                roof.position.y = 0.35; g.add(roof);
            } else {
                g.add(new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.3, 0.5), new THREE.MeshPhongMaterial({ color })));
                const cab = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.45), new THREE.MeshPhongMaterial({ color: 0x050510, transparent: true, opacity: 0.6 }));
                cab.position.y = 0.25; g.add(cab);
            }
            for (const wx of [-0.3, 0.3]) {
                for (const wz of [-0.25, 0.25]) {
                    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 6), new THREE.MeshPhongMaterial({ color: 0x050505 }));
                    wh.rotation.x = Math.PI / 2; wh.position.set(wx, -0.2, wz); g.add(wh);
                }
            }
            // Dim headlights
            const hl = new THREE.Mesh(new THREE.SphereGeometry(0.025, 4, 4), new THREE.MeshBasicMaterial({ color: 0x554422 }));
            hl.position.set(0.42, 0.05, 0.15); g.add(hl);
            const hl2 = hl.clone(); hl2.position.z = -0.15; g.add(hl2);
            // Dim taillights
            const tl = new THREE.Mesh(new THREE.SphereGeometry(0.02, 4, 4), new THREE.MeshBasicMaterial({ color: 0x440000 }));
            tl.position.set(-0.42, 0.05, 0.15); g.add(tl);
            const tl2 = tl.clone(); tl2.position.z = -0.15; g.add(tl2);

            g.position.set(x, 0, z); ctx.scene.add(g);
            return g;
        }

        for (let row = 0; row < 3; row++) {
            const z = (row - 1) * 1.5;
            for (let col = 0; col < 8; col++) {
                const x = (col - 3.5) * 1.6 + (Math.random() - 0.5) * 0.3;
                const types = ['car', 'car', 'car', 'truck', 'auto'];
                const type = types[Math.floor(Math.random() * types.length)];
                const color = darkCarColors[Math.floor(Math.random() * darkCarColors.length)];
                const car = makeCar(x, z, color, type);
                vehicles.push({ mesh: car, baseX: x, off: Math.random() * Math.PI * 2 });

                for (let p = 0; p < 4; p++) {
                    const em = new THREE.Mesh(
                        new THREE.SphereGeometry(0.03 + Math.random() * 0.05, 4, 4),
                        new THREE.MeshBasicMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0 })
                    );
                    em.position.set(x - 0.5, -0.1, z); ctx.scene.add(em);
                    exhaust.push({
                        mesh: em, mat: em.material,
                        ox: x - 0.5, oy: -0.1, oz: z,
                        life: Math.random(), spd: 0.2 + Math.random() * 0.3,
                    });
                }
            }
        }

        return (time, mx, my) => {
            vehicles.forEach(v => {
                v.mesh.position.x = v.baseX + Math.sin(time * 8 + v.off) * 0.008;
                v.mesh.position.y = Math.sin(time * 6 + v.off) * 0.003;
            });
            exhaust.forEach(e => {
                e.life += e.spd * 0.008;
                if (e.life > 1) e.life = 0;
                e.mesh.position.x = e.ox - e.life * 1.2;
                e.mesh.position.y = e.oy + e.life * 0.6;
                e.mesh.position.z = e.oz + Math.sin(time + e.ox) * 0.08;
                const sc = 1 + e.life * 3;
                e.mesh.scale.set(sc, sc, sc);
                e.mat.opacity = e.life < 0.1 ? e.life * 1.5 : 0.15 * (1 - e.life);
            });
            ctx.camera.position.x += (mx * 0.8 - ctx.camera.position.x) * 0.015;
            ctx.camera.position.y += (3 - my * 0.3 - ctx.camera.position.y) * 0.015;
            ctx.camera.lookAt(0, 0.5, 0);
        };
    });

    // ══════════════════════════════════════════════════════════
    // Scene 4: REALISTIC LUNGS WITH TOXIC PARTICLES (Ch04)
    // Organic, breathing fleshy lobes with deep red/burgundy tones
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-lungs', 'human-impact', (ctx) => {
        ctx.camera.position.set(0, -0.5, 5);
        ctx.scene.add(new THREE.AmbientLight(0x221111, 0.6));
        
        const coreLight = new THREE.PointLight(0xff4444, 1.2, 10);
        coreLight.position.set(0, 0, 2);
        ctx.scene.add(coreLight);
        
        const rimLight = new THREE.DirectionalLight(0x44eeff, 0.4);
        rimLight.position.set(-5, 3, -3);
        ctx.scene.add(rimLight);

        const lungGroup = new THREE.Group();
        ctx.scene.add(lungGroup);

        // Trachea — fleshy dark red tube
        const trachea = new THREE.Mesh(
            new THREE.CylinderGeometry(0.12, 0.15, 1.8, 16),
            new THREE.MeshPhongMaterial({ 
                color: 0x5a1a1a, 
                emissive: 0x1a0505, 
                shininess: 40,
                specular: 0x552222 
            })
        );
        trachea.position.y = 1.6; 
        lungGroup.add(trachea);

        // Fleshy Lung Material (Sub-surface scattering feel)
        const fleshyMat = new THREE.MeshPhongMaterial({ 
            color: 0x7a1111,         // Deep healthy red
            emissive: 0x220000,      // Inner glow
            specular: 0x884444,      // Wet/organic shine
            shininess: 60,           // Glossy surface
            transparent: true, 
            opacity: 0.85
        });

        // Left Lobe
        const leftLobe = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), fleshyMat);
        leftLobe.scale.set(0.75, 1.2, 0.6); 
        leftLobe.position.set(-0.85, 0, 0); 
        // Deform slightly for organic shape
        const lPos = leftLobe.geometry.attributes.position;
        for (let i = 0; i < lPos.count; i++) {
            let y = lPos.getY(i);
            if (y > 0) lPos.setX(i, lPos.getX(i) * (1 - y * 0.3)); // Taper top
        }
        leftLobe.geometry.computeVertexNormals();
        lungGroup.add(leftLobe);

        // Right Lobe
        const rightLobe = leftLobe.clone();
        rightLobe.position.set(0.85, 0, 0); 
        const rPos = rightLobe.geometry.attributes.position;
        for (let i = 0; i < rPos.count; i++) {
            rPos.setX(i, -rPos.getX(i)); // Mirror deformation
        }
        rightLobe.geometry.computeVertexNormals();
        lungGroup.add(rightLobe);

        // Internal bronchial branches (darker, semi-visible through flesh)
        function createBranch(x, y, angle, depth, parent) {
            if (depth > 4) return;
            const len = 0.8 / (depth * 0.5 + 1);
            const radius = 0.06 / (depth * 0.4 + 1);
            const branch = new THREE.Mesh(
                new THREE.CylinderGeometry(radius * 0.7, radius, len, 8),
                new THREE.MeshPhongMaterial({
                    color: 0x2a0000,
                    emissive: 0x0a0000,
                    transparent: true,
                    opacity: 0.6
                })
            );
            branch.rotation.z = angle;
            branch.position.set(x + Math.sin(angle) * len / 2, y - Math.cos(angle) * len / 2, 0.1);
            parent.add(branch);

            const endX = x + Math.sin(angle) * len;
            const endY = y - Math.cos(angle) * len;
            createBranch(endX, endY, angle + 0.4 + Math.random() * 0.2, depth + 1, parent);
            createBranch(endX, endY, angle - 0.4 - Math.random() * 0.2, depth + 1, parent);
        }

        createBranch(-0.15, 0.8, 0.6, 0, lungGroup);
        createBranch(0.15, 0.8, -0.6, 0, lungGroup);

        // Toxic particles — menacing dark grey/black chunks
        const toxicParticles = [];
        for (let i = 0; i < 40; i++) {
            const pMesh = new THREE.Mesh(
                new THREE.DodecahedronGeometry(0.03 + Math.random() * 0.04), // Jagged look
                new THREE.MeshPhongMaterial({ 
                    color: 0x111111, 
                    emissive: 0x050505,
                    shininess: 10 
                })
            );
            ctx.scene.add(pMesh);
            toxicParticles.push({
                mesh: pMesh,
                life: Math.random(), 
                spd: 0.1 + Math.random() * 0.2,
                tx: (Math.random() - 0.5) * 1.5, 
                ty: -0.5 + Math.random() * 1.5,
            });
        }

        return (time, mx, my) => {
            // Realistic breathing rhythm: quick inhale, slow exhale
            const breatheCycle = (time * 1.5) % (Math.PI * 2);
            const expansion = Math.sin(breatheCycle) > 0 
                ? Math.sin(breatheCycle) * 0.08      // Inhale
                : Math.sin(breatheCycle) * 0.03;     // Exhale
                
            lungGroup.scale.set(1 + expansion, 1 + expansion * 1.2, 1 + expansion);
            lungGroup.rotation.y += (mx * 0.3 - lungGroup.rotation.y) * 0.05;
            lungGroup.rotation.x = -my * 0.1;

            // Toxic particles flowing down the trachea into lungs
            toxicParticles.forEach(tp => {
                tp.life += tp.spd * 0.005;
                if (tp.life > 1) { 
                    tp.life = 0; 
                    tp.tx = (Math.random() - 0.5) * 1.2; 
                    tp.ty = -0.5 + Math.random() * 1.5; 
                }
                const t = tp.life;
                
                // Funnel down trachea, then spread into lungs
                if (t < 0.3) {
                    tp.mesh.position.x = (Math.random() - 0.5) * 0.15;
                    tp.mesh.position.y = 2.5 - (t / 0.3) * 1.5;
                } else {
                    const spread = (t - 0.3) / 0.7;
                    tp.mesh.position.x += (tp.tx - tp.mesh.position.x) * 0.05;
                    tp.mesh.position.y += (tp.ty - tp.mesh.position.y) * 0.05;
                }
                
                tp.mesh.position.z = Math.sin(time * 2 + tp.tx * 10) * 0.2 + 0.3;
                tp.mesh.rotation.x += 0.05;
                tp.mesh.rotation.y += 0.05;
                tp.mesh.material.opacity = t < 0.1 ? t * 10 : (t > 0.8 ? (1 - t) * 5 : 1);
            });

            ctx.camera.position.x += (mx * 0.4 - ctx.camera.position.x) * 0.05;
            ctx.camera.lookAt(0, 0.5, 0);
        };
    });

    // ══════════════════════════════════════════════════════════
    // Scene 5: DARK INDUSTRIAL CITYSCAPE (Ch05)
    // Ominous smokestacks in darkness
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-industry', 'causes', (ctx) => {
        ctx.camera.position.set(0, 3, 12);
        ctx.scene.add(new THREE.AmbientLight(0x0a0805, 0.4));
        const warm = new THREE.DirectionalLight(0x331100, 0.25);
        warm.position.set(-5, 8, 3); ctx.scene.add(warm);

        const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), new THREE.MeshPhongMaterial({ color: 0x060605 }));
        ground.rotation.x = -Math.PI / 2; ground.position.y = -1; ctx.scene.add(ground);

        // Dark cooling towers
        for (let i = 0; i < 3; i++) {
            const tower = new THREE.Mesh(
                new THREE.CylinderGeometry(0.6, 0.9, 3, 10),
                new THREE.MeshPhongMaterial({ color: 0x151515 })
            );
            tower.position.set(-6 + i * 2.5, 0.5, -3); ctx.scene.add(tower);
        }

        // Smokestacks + dark buildings
        const smokeParticles = [];
        [
            { x: -8, h: 5, z: 0 }, { x: -5, h: 7, z: -1 }, { x: -2, h: 4, z: 1 },
            { x: 1, h: 6, z: -2 }, { x: 4, h: 5.5, z: 0 }, { x: 7, h: 8, z: -1 }, { x: 9, h: 4.5, z: 1 },
        ].forEach(sp => {
            const stack = new THREE.Mesh(
                new THREE.CylinderGeometry(0.1, 0.16, sp.h, 6),
                new THREE.MeshPhongMaterial({ color: 0x1a1a1a })
            );
            stack.position.set(sp.x, sp.h / 2 - 1, sp.z); ctx.scene.add(stack);

            const bw = 0.8 + Math.random() * 1.2, bh = 0.8 + Math.random() * 1.5;
            const base = new THREE.Mesh(
                new THREE.BoxGeometry(bw, bh, bw),
                new THREE.MeshPhongMaterial({ color: 0x0e0e12 })
            );
            base.position.set(sp.x, bh / 2 - 1, sp.z); ctx.scene.add(base);

            for (let j = 0; j < 12; j++) {
                const sm = new THREE.Mesh(
                    new THREE.SphereGeometry(0.08 + Math.random() * 0.12, 4, 4),
                    new THREE.MeshBasicMaterial({ color: 0x181816, transparent: true, opacity: 0 })
                );
                sm.position.set(sp.x, sp.h - 1, sp.z); ctx.scene.add(sm);
                smokeParticles.push({
                    mesh: sm, mat: sm.material,
                    ox: sp.x, oy: sp.h - 1, oz: sp.z,
                    life: Math.random(), spd: 0.25 + Math.random() * 0.4,
                    dx: (Math.random() - 0.5) * 0.3,
                });
            }
        });

        // Dark crane
        const crane = new THREE.Group();
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 6, 4), new THREE.MeshPhongMaterial({ color: 0x332200 }));
        pole.position.y = 2; crane.add(pole);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(4, 0.08, 0.08), new THREE.MeshPhongMaterial({ color: 0x332200 }));
        arm.position.set(1, 5, 0); crane.add(arm);
        crane.position.set(6, -1, 3); ctx.scene.add(crane);

        return (time, mx, my) => {
            smokeParticles.forEach(s => {
                s.life += s.spd * 0.005;
                if (s.life > 1) { s.life = 0; s.dx = (Math.random() - 0.5) * 0.3; }
                s.mesh.position.x = s.ox + s.life * s.dx * 3 + Math.sin(time * 0.4 + s.ox) * 0.1;
                s.mesh.position.y = s.oy + s.life * 3.5;
                s.mesh.position.z = s.oz + Math.sin(time * 0.2 + s.oz) * 0.15;
                const sc = 1 + s.life * 5;
                s.mesh.scale.set(sc, sc, sc);
                s.mat.opacity = s.life < 0.08 ? s.life / 0.08 * 0.15 : 0.15 * (1 - s.life);
            });
            crane.rotation.y = Math.sin(time * 0.15) * 0.2;
            ctx.camera.position.x += (mx * 1.5 - ctx.camera.position.x) * 0.015;
            ctx.camera.position.y += (3 - my * 0.3 - ctx.camera.position.y) * 0.015;
            ctx.camera.lookAt(0, 2, 0);
        };
    });

    // ══════════════════════════════════════════════════════════
    // Scene 6: CLEAN ENERGY — WIND TURBINES & SOLAR (Ch06)
    // Dark but with green/blue accents
    // ══════════════════════════════════════════════════════════
    createSectionScene('scene-clean', 'solutions', (ctx) => {
        ctx.camera.position.set(0, 3, 10);
        ctx.scene.add(new THREE.AmbientLight(0x081208, 0.5));
        const sunLight = new THREE.DirectionalLight(0x334433, 0.4);
        sunLight.position.set(5, 10, 5); ctx.scene.add(sunLight);

        // Dark green ground
        const ground = new THREE.Mesh(
            new THREE.PlaneGeometry(30, 15),
            new THREE.MeshPhongMaterial({ color: 0x0a1a0a })
        );
        ground.rotation.x = -Math.PI / 2; ground.position.y = -1; ctx.scene.add(ground);

        // Wind turbines — white/grey, subtle
        const turbines = [];
        [{ x: -6, z: -2 }, { x: -3, z: 0 }, { x: 0, z: -3 }, { x: 3, z: -1 }, { x: 7, z: -2 }].forEach(tp => {
            const turbGroup = new THREE.Group();
            const pole = new THREE.Mesh(
                new THREE.CylinderGeometry(0.05, 0.08, 5, 6),
                new THREE.MeshPhongMaterial({ color: 0x444444 })
            );
            pole.position.y = 1.5; turbGroup.add(pole);

            const hub = new THREE.Mesh(
                new THREE.SphereGeometry(0.12, 6, 6),
                new THREE.MeshPhongMaterial({ color: 0x555555 })
            );
            hub.position.y = 4; turbGroup.add(hub);

            const bladeGroup = new THREE.Group();
            bladeGroup.position.y = 4;
            for (let b = 0; b < 3; b++) {
                const blade = new THREE.Mesh(
                    new THREE.BoxGeometry(0.05, 1.8, 0.015),
                    new THREE.MeshPhongMaterial({ color: 0x666666 })
                );
                blade.position.y = 0.9;
                const pivot = new THREE.Group();
                pivot.add(blade);
                pivot.rotation.z = (b / 3) * Math.PI * 2;
                bladeGroup.add(pivot);
            }
            turbGroup.add(bladeGroup);
            turbGroup.position.set(tp.x, -1, tp.z);
            ctx.scene.add(turbGroup);
            turbines.push({ blades: bladeGroup, speed: 0.8 + Math.random() * 1.2 });
        });

        // Dark solar panels
        const panels = [];
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 4; col++) {
                const pg = new THREE.Group();
                pg.add(new THREE.Mesh(
                    new THREE.BoxGeometry(0.7, 0.4, 0.02),
                    new THREE.MeshPhongMaterial({ color: 0x0a0a33, emissive: 0x030311, shininess: 60 })
                ));
                for (let g = 0; g < 3; g++) {
                    const line = new THREE.Mesh(
                        new THREE.BoxGeometry(0.68, 0.003, 0.025),
                        new THREE.MeshBasicMaterial({ color: 0x111133 })
                    );
                    line.position.y = -0.15 + g * 0.12;
                    pg.add(line);
                }
                const support = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 3), new THREE.MeshPhongMaterial({ color: 0x333333 }));
                support.position.y = -0.3; pg.add(support);
                pg.position.set(-4 + col * 1.2, 0.3, 2 + row * 0.8);
                pg.rotation.x = -0.4;
                ctx.scene.add(pg); panels.push(pg);
            }
        }

        // Dark electric bus with green accent
        const bus = new THREE.Group();
        bus.add(new THREE.Mesh(new THREE.BoxGeometry(2, 0.7, 0.7), new THREE.MeshPhongMaterial({ color: 0x0a2a0a })));
        const bw = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 0.72), new THREE.MeshPhongMaterial({ color: 0x050d05, transparent: true, opacity: 0.6 }));
        bw.position.y = 0.25; bus.add(bw);
        for (const bx of [-0.6, 0.6]) {
            for (const bz of [-0.35, 0.35]) {
                const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), new THREE.MeshPhongMaterial({ color: 0x0a0a0a }));
                wh.rotation.x = Math.PI / 2; wh.position.set(bx, -0.3, bz); bus.add(wh);
            }
        }
        bus.position.set(-10, -0.35, 4); ctx.scene.add(bus);

        // Subtle green particles
        const leaves = [];
        for (let i = 0; i < 15; i++) {
            const lf = new THREE.Mesh(
                new THREE.SphereGeometry(0.02, 3, 3),
                new THREE.MeshBasicMaterial({ color: 0x1a4a1a, transparent: true, opacity: 0.3 })
            );
            lf.position.set((Math.random() - 0.5) * 15, Math.random() * 6, (Math.random() - 0.5) * 8);
            ctx.scene.add(lf);
            leaves.push({ mesh: lf, baseY: lf.position.y, spd: 0.2 + Math.random() * 0.4, off: Math.random() * Math.PI * 2 });
        }

        return (time, mx, my) => {
            turbines.forEach(t => { t.blades.rotation.z += t.speed * 0.025; });
            bus.position.x += 0.025;
            if (bus.position.x > 15) bus.position.x = -15;
            leaves.forEach(l => {
                l.mesh.position.y = l.baseY + Math.sin(time * l.spd + l.off) * 0.4;
                l.mesh.position.x += Math.sin(time * 0.15 + l.off) * 0.002;
            });
            panels.forEach((p, i) => { p.rotation.x = -0.4 + Math.sin(time * 0.4 + i * 0.3) * 0.015; });
            ctx.camera.position.x += (mx * 1.2 - ctx.camera.position.x) * 0.015;
            ctx.camera.position.y += (3 - my * 0.3 - ctx.camera.position.y) * 0.015;
            ctx.camera.lookAt(0, 1, 0);
        };
    });
}
