/* ==========================================
   TEMP/CORE — CINEMATIC SCROLL SCENE
   Ring → burst → card helix → collapse
========================================== */

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger/+esm";

gsap.registerPlugin(ScrollTrigger);

const CONFIG = {
    palette: ["#ff2e2e", "#ff7a6b", "#ffc857", "#ffffff"],
    dustCount: 5000,
    columnCount: 4000,
    cardRadius: 8,
    cardOpacity: 0.95,
    cards: [
        ["100 °C", "WATER BOILS"],
        ["32 °F", "WATER FREEZES"],
        ["0 K", "ABSOLUTE ZERO"],
        ["37 °C", "HUMAN BODY"],
        ["−40°", "°C EQUALS °F"],
        ["5,500 °C", "SUN’S SURFACE"],
    ],
};

const TAU = Math.PI * 2;
const STEP = 1.25; // angle between cards
const DROP = 5; // height between cards
const { lerp, smoothstep } = THREE.MathUtils;
const palette = CONFIG.palette.map((hex) => new THREE.Color(hex));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// ---------- Setup ----------

const canvas = document.querySelector("#webgl");
if (!canvas) throw new Error("TEMP/CORE: no element with id 'webgl' was found.");

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0a0508, 0.02);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
camera.position.z = 18;

function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
}

window.addEventListener("resize", resize);
resize();

// Coloured light panels, so the glass has something to reflect
const studio = new THREE.Scene();

palette.forEach((color, i) => {
    const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 10),
        new THREE.MeshBasicMaterial({
            color: color.clone().multiplyScalar(4),
            side: THREE.DoubleSide,
        })
    );
    const angle = (i / palette.length) * TAU;
    panel.position.set(Math.cos(angle) * 8, i % 2 ? 4 : -3, Math.sin(angle) * 8);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
});

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(studio, 0.04).texture;
pmrem.dispose();


// ---------- Textures ----------

function radialTexture(solid) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#fff");
    g.addColorStop(solid, "#fff");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
}

function cardTexture([value, label], i) {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 480;
    const ctx = c.getContext("2d");

    ctx.beginPath();
    ctx.roundRect(4, 4, 760, 472, 36);
    ctx.clip();
    ctx.fillStyle = "#1a0a10";
    ctx.fillRect(0, 0, 768, 480);

    // Soft colour clouds
    for (let k = 0; k < 4; k++) {
        const x = Math.random() * 768;
        const y = Math.random() * 480;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 360);
        g.addColorStop(0, CONFIG.palette[(i + k) % 3] + "bb");
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 768, 480);
    }

    ctx.strokeStyle = "rgba(255,255,255,0.7)";
    ctx.lineWidth = 8;
    ctx.stroke();

    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    ctx.font = "700 130px 'Space Grotesk', Arial, sans-serif";
    ctx.fillText(value, 384, 260);
    ctx.font = "34px 'Space Mono', monospace";
    ctx.fillText(label, 384, 345);

    const texture = new THREE.CanvasTexture(c);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
}


// ---------- Objects ----------

const dot = radialTexture(0.4);

function createPoints(count, size, place) {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const point = new THREE.Vector3();

    for (let i = 0; i < count; i++) {
        place(point, i);
        point.toArray(positions, i * 3);
        palette[Math.floor(Math.random() * palette.length)].toArray(colors, i * 3);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    return new THREE.Points(geometry, new THREE.PointsMaterial({
        size,
        map: dot,
        vertexColors: true,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
    }));
}

// Dust cloud that bursts open
const dust = createPoints(CONFIG.dustCount, 0.12, (v) => {
    v.randomDirection().multiplyScalar(2 + Math.sqrt(Math.random()) * 9);
});

// Twisted, ribbed particle column
const column = createPoints(CONFIG.columnCount, 0.14, (v, i) => {
    const t = Math.random();
    const angle = t * TAU * 7 + (i % 3) * (TAU / 3) + Math.random() * 0.5;
    const radius = 1.4 + Math.sin(t * TAU * 18) * 0.6 + Math.random() * 0.4;
    v.set(Math.cos(angle) * radius, (t - 0.5) * 44, Math.sin(angle) * radius);
});

// Glass ring around the energy core
const ring = new THREE.Mesh(
    new THREE.TorusGeometry(3.4, 0.45, 48, 160),
    new THREE.MeshPhysicalMaterial({
        metalness: 1,
        roughness: 0.08,
        iridescence: 1,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    })
);

const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.6, 1),
    new THREE.MeshBasicMaterial({
        color: palette[0],
        wireframe: true,
        transparent: true,
        opacity: 0.6,
    })
);

const emblem = new THREE.Group();
emblem.add(ring, core);

const glow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: radialTexture(0),
    color: palette[0],
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
}));
glow.scale.setScalar(18);
glow.position.z = -2;

// Glass cards arranged in a helix
const gallery = new THREE.Group();
const cardGeometry = new THREE.PlaneGeometry(7.5, 4.7);

CONFIG.cards.forEach((data, i) => {
    const texture = cardTexture(data, i);
    const card = new THREE.Mesh(cardGeometry, new THREE.MeshPhysicalMaterial({
        map: texture,
        emissiveMap: texture,
        emissive: 0xffffff,
        emissiveIntensity: 0.7,
        color: 0x333333,
        roughness: 0.15,
        iridescence: 1,
        clearcoat: 1,
        transparent: true,
        opacity: CONFIG.cardOpacity,
        side: THREE.DoubleSide,
        depthWrite: false,
    }));

    card.position.set(
        Math.sin(i * STEP) * CONFIG.cardRadius,
        -i * DROP,
        Math.cos(i * STEP) * CONFIG.cardRadius
    );
    card.rotation.y = i * STEP;
    gallery.add(card);
});

scene.add(dust, column, emblem, glow, gallery);


// ---------- Input ----------

const view = {
    progress: 0,
    cards: 0
};

const section = document.querySelector("#gallery");

const galleryTrigger = section
    ? {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
    }
    : {
        start: 0,
        end: "max",
        scrub: 1.5
    };

// Main cinematic sequence
gsap.to(view, {
    progress: 1,
    ease: "none",
    scrollTrigger: galleryTrigger
});

// Floating card sequence
gsap.to(view, {
    cards: 1,
    ease: "none",
    scrollTrigger: galleryTrigger
});

const pointer = new THREE.Vector2();

window.addEventListener("pointermove", (event) => {
    if (reduceMotion) return;

    pointer.set(
        event.clientX / window.innerWidth - 0.5,
        0.5 - event.clientY / window.innerHeight
    );
});
// ---------- Render loop ----------

const clock = new THREE.Clock();
const last = CONFIG.cards.length - 1;

renderer.setAnimationLoop(() => {
    const time = reduceMotion ? 0 : clock.getElapsedTime();
    const p = view.progress;

    const burst = smoothstep(p, 0.02, 0.2);   // dust explodes outward
    const finale = smoothstep(p, 0.9, 1);     // collapse back to the ring
    const enter = smoothstep(view.cards, 0.05, 0.25);  // cards rise
    const travel = smoothstep(view.cards, 0.25, 0.75); // move through them
    const leave = smoothstep(view.cards, 0.75, 0.95);  // cards exit
    const hidden = 1 - enter + leave;

    dust.scale.setScalar(lerp(lerp(0.4, 2.2, burst), 0.4, finale));
    dust.rotation.set(time * 0.03, time * 0.06 + p * 3, 0);

    glow.material.opacity = 0.12 + Math.sin(burst * Math.PI) * 0.35 + finale * 0.2;

    // Ring sits around the hero orb, scrolls with the page, returns at the end
    const halfHeight = 18 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const heroX = camera.aspect > 1 ? halfHeight * camera.aspect * 0.42 : 0;
    const scrolled = (window.scrollY / window.innerHeight) * halfHeight * 2;

    emblem.position.set(
        heroX * (1 - finale),
        lerp(Math.min(scrolled - 2.5, 24), 0, finale),
        0
    );
    ring.rotation.set(Math.sin(time * 0.4) * 0.4, time * 0.5 + p * 8, 0);
    core.rotation.set(time * 0.3, time * 0.4, 0);

    column.position.y = travel * 8 - hidden * 48;
    column.rotation.y = time * 0.2 + p * 8;

    gallery.position.y = travel * DROP * last - hidden * 45;
    gallery.rotation.y = -travel * STEP * last;

    camera.position.x += (pointer.x * 3 - camera.position.x) * 0.05;
    camera.position.y += (pointer.y * 2 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
});