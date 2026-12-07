
const canvas = document.getElementById("three-canvas");

if (canvas && typeof THREE !== "undefined") {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // LIGHTS

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));

    const mainLight = new THREE.PointLight(0xffffff, 2.2);
    mainLight.position.set(3, 3, 5);
    scene.add(mainLight);

    const redLight = new THREE.PointLight(0xb34e5b, 3);
    redLight.position.set(-4, -2, 2);
    scene.add(redLight);

    const backLight = new THREE.PointLight(0xe6a4a4, 1.5);
    backLight.position.set(0, 3, -4);
    scene.add(backLight);

    // MAIN SPHERE

    const sphereGeometry = new THREE.SphereGeometry(1.35, 64, 64);

    const sphereMaterial = new THREE.MeshStandardMaterial({
        color: 0xb34e5b,
        metalness: 0.8,
        roughness: 0.16
    });

    const mainSphere = new THREE.Mesh(
        sphereGeometry,
        sphereMaterial
    );

    scene.add(mainSphere);

    // ORBITAL RINGS

    const ringMaterial = new THREE.MeshStandardMaterial({
        color: 0xe6a4a4,
        metalness: 0.9,
        roughness: 0.2
    });

    const ringOne = new THREE.Mesh(
        new THREE.TorusGeometry(1.8, 0.018, 16, 120),
        ringMaterial
    );

    ringOne.rotation.x = 1.1;
    ringOne.rotation.y = 0.3;
    scene.add(ringOne);

    const ringTwo = new THREE.Mesh(
        new THREE.TorusGeometry(2.1, 0.012, 16, 120),
        ringMaterial
    );

    ringTwo.rotation.x = 1.8;
    ringTwo.rotation.y = -0.5;
    scene.add(ringTwo);

    // FLOATING SPHERES

    const orbitingSpheres = [];

    for (let i = 0; i < 8; i++) {

        const smallGeometry = new THREE.SphereGeometry(0.055, 20, 20);

        const smallMaterial = new THREE.MeshStandardMaterial({
            color: 0xf8edef,
            metalness: 0.7,
            roughness: 0.2
        });

        const smallSphere = new THREE.Mesh(
            smallGeometry,
            smallMaterial
        );

        scene.add(smallSphere);

        orbitingSpheres.push({
            mesh: smallSphere,
            angle: (Math.PI * 2 / 8) * i,
            radius: 2.1
        });
    }

    // PARTICLES

    const particleGroup = new THREE.Group();
    scene.add(particleGroup);

    const particleMaterial = new THREE.MeshBasicMaterial({
        color: 0xe6a4a4
    });

    const particles = [];

    for (let i = 0; i < 70; i++) {

        const particleGeometry = new THREE.SphereGeometry(
            0.012 + Math.random() * 0.018,
            8,
            8
        );

        const particle = new THREE.Mesh(
            particleGeometry,
            particleMaterial
        );

        particle.position.set(
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 5
        );

        particleGroup.add(particle);
        particles.push(particle);
    }

    // MOUSE INTERACTION

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", function(event) {
        mouseX = (event.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (event.clientY / window.innerHeight - 0.5) * 0.5;
    });

    // RESIZE

    function resizeScene() {

        const width = canvas.clientWidth;
        const height = canvas.clientHeight;

        if (width === 0 || height === 0) return;

        renderer.setSize(width, height, false);

        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    }

    window.addEventListener("resize", resizeScene);
    resizeScene();

    // 3D ANIMATION

    const clock = new THREE.Clock();

    function animate() {

        requestAnimationFrame(animate);

        const elapsed = clock.getElapsedTime();

        mainSphere.rotation.y += 0.003;
        mainSphere.rotation.x += 0.0015;
        mainSphere.position.y = Math.sin(elapsed * 0.8) * 0.08;

        ringOne.rotation.z += 0.002;
        ringTwo.rotation.z -= 0.0015;

        orbitingSpheres.forEach(function(item, index) {

            const angle = item.angle + elapsed * 0.35;

            item.mesh.position.x = Math.cos(angle) * item.radius;
            item.mesh.position.z = Math.sin(angle) * item.radius;
            item.mesh.position.y =
                Math.sin(angle * 2 + index) * 0.25;
        });

        particles.forEach(function(particle) {

            particle.position.y += 0.002;

            if (particle.position.y > 4) {
                particle.position.y = -4;
            }
        });

        targetX += (mouseY - targetX) * 0.03;
        targetY += (mouseX - targetY) * 0.03;

        scene.rotation.x = targetX;
        scene.rotation.y = targetY;

        renderer.render(scene, camera);
    }

    animate();

} else if (canvas) {

    console.error("Three.js library could not be loaded.");

}

// SCROLL REVEAL

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        function(entries, observer) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }
            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function(element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function(element) {
        element.classList.add("show");
    });

}
