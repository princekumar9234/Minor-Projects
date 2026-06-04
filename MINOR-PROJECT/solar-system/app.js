// Initialize Lucide Icons
lucide.createIcons();

// Data: Solar System
const planetsData = [
  {
    name: "Sun",
    color: 0xfdb813,
    size: 12,
    distance: 0,
    speed: 0,
    desc: "The star at the center of our Solar System.",
    temp: "5,500°C",
    year: "N/A",
    type: "Star",
  },
  {
    name: "Mercury",
    color: 0xa5a5a5,
    size: 2,
    distance: 25,
    speed: 0.02,
    desc: "The smallest planet and closest to the Sun.",
    temp: "167°C",
    year: "88 Days",
    type: "Planet",
  },
  {
    name: "Venus",
    color: 0xe3bb76,
    size: 3.5,
    distance: 35,
    speed: 0.015,
    desc: "Spinning in the opposite direction to most planets.",
    temp: "464°C",
    year: "225 Days",
    type: "Planet",
  },
  {
    name: "Earth",
    color: 0x22a6f3,
    size: 3.8,
    distance: 50,
    speed: 0.01,
    desc: "Our home. The only place we know of with life.",
    temp: "15°C",
    year: "365 Days",
    type: "Planet",
  },
  {
    name: "Mars",
    color: 0xdd4124,
    size: 2.5,
    distance: 65,
    speed: 0.008,
    desc: "The Red Planet, home to the largest volcano.",
    temp: "-65°C",
    year: "687 Days",
    type: "Planet",
  },
  {
    name: "Jupiter",
    color: 0xd8ca9d,
    size: 9,
    distance: 90,
    speed: 0.004,
    desc: "A gas giant and the largest planet in the system.",
    temp: "-110°C",
    year: "12 Years",
    type: "Gas Giant",
  },
  {
    name: "Saturn",
    color: 0xa49b72,
    size: 7.5,
    distance: 120,
    speed: 0.003,
    desc: "Famous for its beautiful, complex ring system.",
    temp: "-140°C",
    year: "29 Years",
    type: "Gas Giant",
  },
  {
    name: "Uranus",
    color: 0xc6d3e3,
    size: 6,
    distance: 150,
    speed: 0.002,
    desc: "An ice giant that rotates on its side.",
    temp: "-195°C",
    year: "84 Years",
    type: "Ice Giant",
  },
  {
    name: "Neptune",
    color: 0x3f54ba,
    size: 5.8,
    distance: 180,
    speed: 0.001,
    desc: "The windiest planet, with supersonic winds.",
    temp: "-200°C",
    year: "165 Years",
    type: "Ice Giant",
  },
];

// Three.js Setup
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x020617, 0.002); // Deep space fog

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 60, 120);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.getElementById("canvas-container").appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // Soft white light
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 2, 300); // Sun light
scene.add(pointLight);

// Starfield
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 3000;
const posArray = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount * 3; i++) {
  posArray[i] = (Math.random() - 0.5) * 500;
}
starsGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
const starsMaterial = new THREE.PointsMaterial({
  size: 0.7,
  color: 0xffffff,
  transparent: true,
  opacity: 0.8,
});
const starMesh = new THREE.Points(starsGeometry, starsMaterial);
scene.add(starMesh);

// Planet Mesh Generation
const planetMeshes = [];
const orbitLines = [];

planetsData.forEach((planet, index) => {
  // Planet Body
  const geometry = new THREE.SphereGeometry(planet.size, 32, 32);
  let material;

  if (index === 0) {
    // Sun Material (Emissive)
    material = new THREE.MeshBasicMaterial({ color: planet.color });
    const glowGeo = new THREE.SphereGeometry(planet.size * 1.2, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: planet.color,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide,
    });
    const glowMesh = new THREE.Mesh(glowGeo, glowMat);
    scene.add(glowMesh);
  } else {
    // Standard Planet (Lambert for lighting interaction)
    material = new THREE.MeshLambertMaterial({ color: planet.color });

    // Orbit Path
    const orbitGeo = new THREE.RingGeometry(
      planet.distance - 0.2,
      planet.distance + 0.2,
      128
    );
    const orbitMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      opacity: 0.05,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const orbit = new THREE.Mesh(orbitGeo, orbitMat);
    orbit.rotation.x = Math.PI / 2;
    scene.add(orbit);
    orbitLines.push(orbit);
  }

  const mesh = new THREE.Mesh(geometry, material);
  mesh.userData = {
    ...planet,
    id: index,
    angle: Math.random() * Math.PI * 2,
  };

  // Special case for Saturn Ring
  if (planet.name === "Saturn") {
    const ringGeo = new THREE.RingGeometry(
      planet.size + 2,
      planet.size + 6,
      32
    );
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8d8668,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    mesh.add(ring);
  }

  scene.add(mesh);
  planetMeshes.push(mesh);
});

// Animation State
let isPaused = false;
let timeSpeed = 1;
let focusTarget = null;

// Setup UI
const planetListEl = document.getElementById("planet-list");

planetsData.forEach((planet, index) => {
  const btn = document.createElement("button");
  btn.className = `planet-nav-item glass-panel px-4 py-2 rounded-xl flex items-center gap-3 hover:bg-white/10 transition-all group min-w-[140px] border border-transparent`;
  btn.innerHTML = `
                <div class="w-3 h-3 rounded-full" style="background-color: #${planet.color.toString(
                  16
                )}"></div>
                <div class="text-left">
                    <div class="text-xs font-medium text-slate-200 group-hover:text-white">${
                      planet.name
                    }</div>
                    <div class="text-[10px] text-slate-400">${planet.type}</div>
                </div>
            `;
  btn.onclick = () => focusOnPlanet(index);
  planetListEl.appendChild(btn);
});

// Functions
function focusOnPlanet(index) {
  focusTarget = index;
  const planet = planetMeshes[index];
  const data = planetsData[index];

  // Update Active State in UI
  document.querySelectorAll(".planet-nav-item").forEach((el, i) => {
    if (i === index) el.classList.add("active", "border-white/20");
    else el.classList.remove("active", "border-white/20");
  });

  // Move Camera
  const offset = index === 0 ? 40 : 20; // Distance from planet
  const duration = 1.5;

  // If looking at sun, fixed position, else dynamic calculation in loop
  if (index === 0) {
    gsap.to(camera.position, {
      x: 0,
      y: 30,
      z: 60,
      duration: duration,
      onUpdate: () => camera.lookAt(0, 0, 0),
    });
  }

  // Show Info Panel
  const panel = document.getElementById("planet-panel");

  // Text Updates
  document.getElementById("panel-title").innerText = data.name;
  document.getElementById("panel-subtitle").innerText = data.type;
  document.getElementById("stat-temp").innerText = data.temp;
  document.getElementById("stat-orbit").innerText = data.year;
  document.getElementById("panel-fact").innerText = data.desc;

  // Animation slide in
  panel.classList.remove("translate-x-96", "opacity-0");
}

document.getElementById("close-panel").onclick = () => {
  focusTarget = null;
  document
    .getElementById("planet-panel")
    .classList.add("translate-x-96", "opacity-0");

  // Reset View
  gsap.to(camera.position, {
    x: 0,
    y: 60,
    z: 120,
    duration: 2,
    onUpdate: () => camera.lookAt(0, 0, 0),
  });

  document
    .querySelectorAll(".planet-nav-item")
    .forEach((el) => el.classList.remove("active", "border-white/20"));
};

// Time Controls
document.getElementById("toggle-pause").onclick = function () {
  isPaused = !isPaused;
  this.innerHTML = isPaused
    ? `<i data-lucide="play" class="w-4 h-4 fill-current"></i>`
    : `<i data-lucide="pause" class="w-4 h-4 fill-current"></i>`;
  lucide.createIcons();
};

document.getElementById("speed-up").onclick = () => {
  if (timeSpeed < 5) timeSpeed += 0.5;
  document.getElementById("speed-indicator").innerText = timeSpeed + "x";
};

document.getElementById("speed-down").onclick = () => {
  if (timeSpeed > 0.5) timeSpeed -= 0.5;
  document.getElementById("speed-indicator").innerText = timeSpeed + "x";
};

// Animation Loop
function animate() {
  requestAnimationFrame(animate);

  // Rotate Planets
  planetMeshes.forEach((mesh, index) => {
    // Self rotation
    mesh.rotation.y += 0.005;

    if (index > 0) {
      const data = mesh.userData;

      if (!isPaused) {
        data.angle += data.speed * timeSpeed;
      }

      const x = Math.cos(data.angle) * data.distance;
      const z = Math.sin(data.angle) * data.distance;
      mesh.position.set(x, 0, z);
    }
  });

  // Camera Tracking if Locked
  if (focusTarget !== null && focusTarget !== 0) {
    const targetMesh = planetMeshes[focusTarget];
    const targetOffset = 20; // Zoom distance

    // Smoothly follow the planet
    const idealX = targetMesh.position.x;
    const idealZ = targetMesh.position.z + targetOffset;
    const idealY = 10;

    // Simple linear interpolation (lerp) for smooth camera follow
    camera.position.x += (idealX - camera.position.x) * 0.05;
    camera.position.z += (idealZ - camera.position.z) * 0.05;
    camera.position.y += (idealY - camera.position.y) * 0.05;

    camera.lookAt(targetMesh.position);
  } else if (focusTarget === null) {
    // Idle rotation of entire system slightly
    scene.rotation.y += 0.0005;
  }

  renderer.render(scene, camera);
}

// Start
animate();

// Loading Screen Removal
window.onload = () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    loader.style.opacity = "0";
    setTimeout(() => loader.remove(), 1000);
  }, 1500);
};

// Handle Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
