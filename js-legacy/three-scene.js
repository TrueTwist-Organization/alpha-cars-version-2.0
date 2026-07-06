// VELOCITY - Advanced WebGL Experience & Cinematic Scrollytelling

document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById('webgl-canvas');
    if (!canvas) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020202, 0.02);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(10, 4, 15);

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: false,
        antialias: true,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;

    // 2. Post-Processing (Bloom)
    const renderScene = new THREE.RenderPass(scene, camera);
    const bloomPass = new THREE.UnrealBloomPass(
        new THREE.Vector2(window.innerWidth, window.innerHeight),
        0.3, // Reduced strength to fix blown-out white areas
        0.5, // radius
        0.85 // threshold
    );

    const composer = new THREE.EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    // 3. Lighting (Cinematic)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 3);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    const rimLight = new THREE.SpotLight(0x00E5FF, 10, 50, Math.PI/4, 0.5, 2);
    rimLight.position.set(-10, 5, -10);
    rimLight.lookAt(0,0,0);
    scene.add(rimLight);
    
    // Grid Helper Floor
    const gridHelper = new THREE.GridHelper(100, 100, 0x222222, 0x111111);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // 4. Load Real Car Model (GLTF)
    const carGroup = new THREE.Group();
    scene.add(carGroup);
    
    let carMeshes = [];
    let paintMaterials = []; // To allow color changing

    const loadingManager = new THREE.LoadingManager();
    loadingManager.onLoad = () => {
        console.log("Car model loaded successfully!");
        setupGSAPTimeline(); // Setup animations after loading
    };

    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.4.3/');

    const loader = new THREE.GLTFLoader(loadingManager);
    loader.setDRACOLoader(dracoLoader);

    loader.load(
        'models/car.glb',
        (gltf) => {
            const model = gltf.scene;
            
            // Calculate overall center of the car
            const box = new THREE.Box3().setFromObject(model);
            const carCenter = box.getCenter(new THREE.Vector3());
            const size = box.getSize(new THREE.Vector3());
            
            // Normalize scale and position
            const maxDim = Math.max(size.x, size.y, size.z);
            const scale = 5.0 / maxDim; // Target size
            model.scale.set(scale, scale, scale);
            
            // Re-calculate after scaling
            box.setFromObject(model);
            box.getCenter(carCenter);
            model.position.sub(carCenter); // Center model at origin
            model.position.y += (box.max.y - box.min.y) / 2; // Sit on floor

            carGroup.add(model);

            // Traverse and setup explosion vectors
            model.traverse((child) => {
                if (child.isMesh) {
                    // Collect for animation
                    carMeshes.push(child);
                    
                    // Identify car body paint to allow color changes
                    if (child.material.name.toLowerCase().includes('body') || child.material.name.toLowerCase().includes('paint')) {
                        paintMaterials.push(child.material);
                    }

                    // Enhance materials
                    if (child.material) {
                        child.material.envMapIntensity = 0.5; // Reduced from 2.0 to prevent glowing
                    }

                    // Calculate explosion target relative to car center
                    const meshBox = new THREE.Box3().setFromObject(child);
                    const meshCenter = meshBox.getCenter(new THREE.Vector3());
                    
                    // Direction outward from the car's absolute center
                    const dir = new THREE.Vector3(meshCenter.x, 0, meshCenter.z).normalize();
                    const name = child.name.toLowerCase();
                    const matName = child.material ? child.material.name.toLowerCase() : "";
                    const target = child.position.clone();
                    
                    if (name.includes('engine') || name.includes('motor') || matName.includes('engine')) {
                        // Pop engine UP and forward to highlight it
                        target.y += 2.0;
                        target.z -= 1.0;
                    } else if (name.includes('seat') || name.includes('dash') || name.includes('interior') || name.includes('wheel') || matName.includes('interior') || matName.includes('seat')) {
                        // Keep interior and wheels slightly more intact
                        target.add(dir.multiplyScalar(0.5));
                        target.y += meshCenter.y * 0.2;
                    } else {
                        // Standard body panels push far away
                        target.add(dir.multiplyScalar(2.0));
                        target.y += meshCenter.y * 0.5;
                    }
                    
                    child.userData.origPos = child.position.clone();
                    child.userData.targetPos = target;
                }
            });
        },
        undefined,
        (error) => {
            console.error('Error loading car model:', error);
            // Fallback: Create a box if it fails to load
            const fallback = new THREE.Mesh(new THREE.BoxGeometry(4,1,2), new THREE.MeshStandardMaterial({color: 0xff0000}));
            carGroup.add(fallback);
            setupGSAPTimeline();
        }
    );

    // 5. Environments
    const tunnelGroup = new THREE.Group();
    tunnelGroup.visible = false;
    scene.add(tunnelGroup);
    
    const lineGeo = new THREE.BoxGeometry(20, 0.1, 0.1);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x00E5FF, transparent: true, opacity: 0.5 });
    const lines = [];
    for(let i=0; i<100; i++) {
        const line = new THREE.Mesh(lineGeo, lineMat);
        line.position.set((Math.random() - 0.5) * 200, Math.random() * 20, (Math.random() - 0.5) * 40);
        tunnelGroup.add(line);
        lines.push(line);
    }

    // 6. GSAP ScrollTrigger Master Timeline
    gsap.registerPlugin(ScrollTrigger);

    let tl; // Master timeline

    function setupGSAPTimeline() {
        tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#smooth-wrapper",
                start: "top top",
                end: "bottom bottom",
                scrub: 1
            }
        });

        // S1 to S2: Zoom into Showroom
        tl.to(camera.position, { x: 5, y: 1.5, z: 6, ease: "power2.inOut" }, 0);

        // S3: Exploded View (Scatter all meshes)
        carMeshes.forEach((mesh) => {
            tl.to(mesh.position, {
                x: mesh.userData.targetPos.x,
                y: mesh.userData.targetPos.y,
                z: mesh.userData.targetPos.z,
                ease: "power2.inOut"
            }, 0.2);
        });

        // S4: Components Focus (Camera moves around exploded parts)
        // Focus on Engine (popped up and forward)
        tl.to(camera.position, { x: 3, y: 3, z: -2, ease: "power1.inOut" }, 0.3);
        // Focus on Interior (center)
        tl.to(camera.position, { x: -3, y: 2, z: 2, ease: "power1.inOut" }, 0.4);
        // Focus on Chassis / General
        tl.to(camera.position, { x: -6, y: 1.5, z: -4, ease: "power1.inOut" }, 0.5);

        // S5: Reassembly
        tl.to(camera.position, { x: 5, y: 2, z: -6, ease: "power2.inOut" }, 0.7);
        carMeshes.forEach((mesh) => {
            tl.to(mesh.position, {
                x: mesh.userData.origPos.x,
                y: mesh.userData.origPos.y,
                z: mesh.userData.origPos.z,
                ease: "power2.inOut"
            }, 0.7);
        });

        // S8: Interior View (Dive in)
        tl.to(camera.position, { x: 0, y: 0.8, z: 0.2, ease: "power2.inOut" }, 0.85);
        tl.to(camera.rotation, { y: Math.PI/2 }, 0.85); 

        // S10: Tunnel Scene
        tl.to(camera.position, { x: -6, y: 1.5, z: 5, ease: "power2.inOut" }, 0.95);
        tl.to(camera.rotation, { y: -Math.PI/6 }, 0.95);
        
        ScrollTrigger.create({
            trigger: "#s10-tunnel",
            start: "top bottom",
            onEnter: () => {
                tunnelGroup.visible = true;
                gridHelper.visible = false;
            },
            onLeaveBack: () => {
                tunnelGroup.visible = false;
                gridHelper.visible = true;
            }
        });
    }

    // 7. Interactive UI Logic
    const colorBtns = document.querySelectorAll('.color-btn');
    colorBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const hex = parseInt(btn.dataset.color);
            paintMaterials.forEach(mat => {
                gsap.to(mat.color, {
                    r: (hex >> 16 & 255) / 255,
                    g: (hex >> 8 & 255) / 255,
                    b: (hex & 255) / 255,
                    duration: 0.5
                });
            });
        });
    });

    // 8. Render Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const time = clock.getElapsedTime();

        // Idle floating animation
        if (!tunnelGroup.visible) {
            carGroup.position.y = Math.sin(time) * 0.02;
        } else {
            carGroup.position.y = 0;
            // Tunnel speed animation
            lines.forEach(line => {
                line.position.x -= 2; 
                if(line.position.x < -100) line.position.x = 100;
            });
            // Simulate wheel spin (if we could isolate them, we'd rotate them here)
        }

        // Keep camera looking at car unless in interior view or timeline is undefined
        if (tl && (tl.progress() < 0.8 || tl.progress() > 0.9)) {
            camera.lookAt(carGroup.position);
        } else if (!tl) {
            camera.lookAt(0,0,0);
        }

        composer.render();
    }
    
    // Start idle animation of camera for Hero section before scroll
    gsap.to(camera.position, { x: 12, z: 12, duration: 20, repeat: -1, yoyo: true, ease: "sine.inOut" });

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        composer.setSize(window.innerWidth, window.innerHeight);
    });
});
