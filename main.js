import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';

import brickColor from './assets/Bricks104_2K-PNG/Bricks104_2K-PNG_Color.png';
import brickRoughness from './assets/Bricks104_2K-PNG/Bricks104_2K-PNG_Roughness.png';
import brickNormal from './assets/Bricks104_2K-PNG/Bricks104_2K-PNG_NormalGL.png';

import pavingColor from './assets/PavingStones150_2K-PNG/PavingStones150_2K-PNG_Color.png';
import pavingRoughness from './assets/PavingStones150_2K-PNG/PavingStones150_2K-PNG_Roughness.png';
import pavingNormal from './assets/PavingStones150_2K-PNG/PavingStones150_2K-PNG_NormalGL.png';

import metal053Color from './assets/Metal053C_2K-PNG/Metal053C_2K-PNG_Color.png';
import metal053Roughness from './assets/Metal053C_2K-PNG/Metal053C_2K-PNG_Roughness.png';
import metal053Normal from './assets/Metal053C_2K-PNG/Metal053C_2K-PNG_NormalGL.png';
import metal053Metalness from './assets/Metal053C_2K-PNG/Metal053C_2K-PNG_Metalness.png';

import metal055Color from './assets/Metal055C_2K-PNG/Metal055C_2K-PNG_Color.png';
import metal055Roughness from './assets/Metal055C_2K-PNG/Metal055C_2K-PNG_Roughness.png';
import metal055Normal from './assets/Metal055C_2K-PNG/Metal055C_2K-PNG_NormalGL.png';
import metal055Metalness from './assets/Metal055C_2K-PNG/Metal055C_2K-PNG_Metalness.png';

import metal056Color from './assets/Metal056B_2K-PNG/Metal056B_2K-PNG_Color.png';
import metal056Roughness from './assets/Metal056B_2K-PNG/Metal056B_2K-PNG_Roughness.png';
import metal056Normal from './assets/Metal056B_2K-PNG/Metal056B_2K-PNG_NormalGL.png';
import metal056Metalness from './assets/Metal056B_2K-PNG/Metal056B_2K-PNG_Metalness.png';

import pp016C from './assets/PaintedPlaster016_2K-PNG/PaintedPlaster016_2K-PNG_Color.png';
import pp016R from './assets/PaintedPlaster016_2K-PNG/PaintedPlaster016_2K-PNG_Roughness.png';
import pp016N from './assets/PaintedPlaster016_2K-PNG/PaintedPlaster016_2K-PNG_NormalGL.png';

import b093C from './assets/Bricks093_2K-PNG/Bricks093_2K-PNG_Color.png';
import b093R from './assets/Bricks093_2K-PNG/Bricks093_2K-PNG_Roughness.png';
import b093N from './assets/Bricks093_2K-PNG/Bricks093_2K-PNG_NormalGL.png';

import p006C from './assets/Plaster006_2K-PNG/Plaster006_2K-PNG_Color.png';
import p006R from './assets/Plaster006_2K-PNG/Plaster006_2K-PNG_Roughness.png';
import p006N from './assets/Plaster006_2K-PNG/Plaster006_2K-PNG_NormalGL.png';

import b096C from './assets/Bricks096_2K-PNG/Bricks096_2K-PNG_Color.png';
import b096R from './assets/Bricks096_2K-PNG/Bricks096_2K-PNG_Roughness.png';
import b096N from './assets/Bricks096_2K-PNG/Bricks096_2K-PNG_NormalGL.png';

import p023aC from './assets/Planks023A_2K-PNG/Planks023A_2K-PNG_Color.png';
import p023aR from './assets/Planks023A_2K-PNG/Planks023A_2K-PNG_Roughness.png';
import p023aN from './assets/Planks023A_2K-PNG/Planks023A_2K-PNG_NormalGL.png';

import wf043C from './assets/WoodFloor043_2K-PNG/WoodFloor043_2K-PNG_Color.png';
import wf043R from './assets/WoodFloor043_2K-PNG/WoodFloor043_2K-PNG_Roughness.png';
import wf043N from './assets/WoodFloor043_2K-PNG/WoodFloor043_2K-PNG_NormalGL.png';

import dp008C from './assets/DiamondPlate008C_2K-PNG/DiamondPlate008C_2K-PNG_Color.png';
import dp008R from './assets/DiamondPlate008C_2K-PNG/DiamondPlate008C_2K-PNG_Roughness.png';
import dp008N from './assets/DiamondPlate008C_2K-PNG/DiamondPlate008C_2K-PNG_NormalGL.png';
import dp008M from './assets/DiamondPlate008C_2K-PNG/DiamondPlate008C_2K-PNG_Metalness.png';

import skyTexture from './assets/DaySkyHDRI059A_2K/DaySkyHDRI059A_2K_TONEMAPPED.jpg';
import philModel from './assets/PhilAnimation.glb?url';

let phil;
let philMixer;
let currentPhilAction;
let cameraMode = 'firstperson'; // 'firstperson' or 'thirdperson'

// --- CONFIGURATION ---
const MAP_SIZE = 100;
const PLAYER_SPEED = 7;
const PLAYER_HEIGHT = 1.3;

// --- SCENE SETUP ---
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xaaccff, 0.005);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, PLAYER_HEIGHT, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
document.body.appendChild(renderer.domElement);

// --- SKYBOX (Equirectangular) ---
const textureLoader = new THREE.TextureLoader();
textureLoader.load(skyTexture, (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.background = texture;
    scene.environment = texture; // Automatic environmental reflections for PBR!
});

// --- LIGHTING ---
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xfff0dd, 2.0); // Warm sunlight
dirLight.position.set(40, 60, -40); // Standard diagonal sun position matching the HDRI
dirLight.castShadow = true;
dirLight.shadow.camera.left = -70;
dirLight.shadow.camera.right = 70;
dirLight.shadow.camera.top = 70;
dirLight.shadow.camera.bottom = -70;
dirLight.shadow.mapSize.width = 2048;
dirLight.shadow.mapSize.height = 2048;
scene.add(dirLight);

// --- FLOOR ---
const floorGeometry = new THREE.PlaneGeometry(MAP_SIZE, MAP_SIZE);

const pColor = textureLoader.load(pavingColor);
const pRoughness = textureLoader.load(pavingRoughness);
const pNormal = textureLoader.load(pavingNormal);

pColor.wrapS = THREE.RepeatWrapping;
pColor.wrapT = THREE.RepeatWrapping;
pColor.repeat.set(30, 30);
pColor.colorSpace = THREE.SRGBColorSpace;

pRoughness.wrapS = THREE.RepeatWrapping;
pRoughness.wrapT = THREE.RepeatWrapping;
pRoughness.repeat.set(30, 30);

pNormal.wrapS = THREE.RepeatWrapping;
pNormal.wrapT = THREE.RepeatWrapping;
pNormal.repeat.set(30, 30);

const floorMaterial = new THREE.MeshStandardMaterial({ 
    map: pColor,
    roughnessMap: pRoughness,
    normalMap: pNormal,
    roughness: 1.0,
    metalness: 0.1
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.02; // Lower slightly to prevent Z-fighting with container floors
floor.receiveShadow = true;
scene.add(floor);

import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// --- MATERIALS ---
const bColor = textureLoader.load(brickColor);
const bRoughness = textureLoader.load(brickRoughness);
const bNormal = textureLoader.load(brickNormal);

// Fix texture tiling for walls with dynamic UVs
bColor.wrapS = THREE.RepeatWrapping;
bColor.wrapT = THREE.RepeatWrapping;
bColor.repeat.set(1, 1);
bColor.colorSpace = THREE.SRGBColorSpace;

bRoughness.wrapS = THREE.RepeatWrapping;
bRoughness.wrapT = THREE.RepeatWrapping;
bRoughness.repeat.set(1, 1);

bNormal.wrapS = THREE.RepeatWrapping;
bNormal.wrapT = THREE.RepeatWrapping;
bNormal.repeat.set(1, 1);

const brickMaterial = new THREE.MeshStandardMaterial({
    map: bColor,
    roughnessMap: bRoughness,
    normalMap: bNormal,
    roughness: 1.0,
    metalness: 0.0,
    side: THREE.DoubleSide
});

function createMetalMaterial(colorImg, roughnessImg, normalImg, metalnessImg) {
    const c = textureLoader.load(colorImg);
    const r = textureLoader.load(roughnessImg);
    const n = textureLoader.load(normalImg);
    const m = textureLoader.load(metalnessImg);

    [c, r, n, m].forEach(tex => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(1, 1);
    });
    c.colorSpace = THREE.SRGBColorSpace;

    return new THREE.MeshStandardMaterial({
        map: c,
        roughnessMap: r,
        normalMap: n,
        metalnessMap: m,
        side: THREE.DoubleSide
    });
}

const metal053Material = createMetalMaterial(metal053Color, metal053Roughness, metal053Normal, metal053Metalness);
const metal055Material = createMetalMaterial(metal055Color, metal055Roughness, metal055Normal, metal055Metalness);
const metal056Material = createMetalMaterial(metal056Color, metal056Roughness, metal056Normal, metal056Metalness);
const matDiamondPlate = createMetalMaterial(dp008C, dp008R, dp008N, dp008M);

function createBasicMaterial(colorImg, roughnessImg, normalImg) {
    const c = textureLoader.load(colorImg);
    const r = textureLoader.load(roughnessImg);
    const n = textureLoader.load(normalImg);

    [c, r, n].forEach(tex => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(1, 1);
    });
    c.colorSpace = THREE.SRGBColorSpace;

    return new THREE.MeshStandardMaterial({
        map: c,
        roughnessMap: r,
        normalMap: n,
        side: THREE.DoubleSide
    });
}

const matCube007 = createBasicMaterial(pp016C, pp016R, pp016N);
const matCube008 = createBasicMaterial(b093C, b093R, b093N);
const matCube003 = createBasicMaterial(p006C, p006R, p006N);
const matCube006 = createBasicMaterial(b096C, b096R, b096N);
const matPlanks = createBasicMaterial(p023aC, p023aR, p023aN);
const matWoodFloor = createBasicMaterial(wf043C, wf043R, wf043N);

const wallMaterial = new THREE.MeshStandardMaterial({ 
    color: 0xcccccc, 
    roughness: 0.8,
    metalness: 0.1,
    side: THREE.DoubleSide
});

const containerMaterial1 = new THREE.MeshStandardMaterial({ 
    color: 0xcc5544, 
    roughness: 0.4,
    metalness: 0.5,
    side: THREE.DoubleSide
});

const containerMaterial2 = new THREE.MeshStandardMaterial({ 
    color: 0x4477aa, 
    roughness: 0.4,
    metalness: 0.5,
    side: THREE.DoubleSide
});

// --- MAP GENERATION (Loading GLB) ---
const loader = new GLTFLoader();
const collidableObjects = [];

loader.load(philModel, (gltf) => {
    // Remove old Phil instances if they exist to prevent duplicates in Vite HMR
    const oldPhil = scene.getObjectByName('playerPhil');
    if (oldPhil) {
        scene.remove(oldPhil);
    }

    phil = gltf.scene;
    phil.name = 'playerPhil';
    phil.position.set(0, 0, 0);

    // Automatically normalize height of Phil to exactly 1.8 meters!
    phil.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(phil);
    const size = new THREE.Vector3();
    box.getSize(size);
    const height = size.y;

    console.log('Original Phil size:', size);
    if (height > 0) {
        const desiredHeight = 1.8;
        const scaleFactor = desiredHeight / height;
        phil.scale.set(scaleFactor, scaleFactor, scaleFactor);
        console.log('Rescaled Phil by factor:', scaleFactor);
    } else {
        phil.scale.set(1.5, 1.5, 1.5);
    }

    phil.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
            child.frustumCulled = false;
        }
    });
    phil.visible = false; // Hide by default in first person mode
    scene.add(phil);
});

loader.load(
    '/UTS-Grafis-Assets-3.glb',
    (gltf) => {
        const model = gltf.scene;
        scene.add(model);
        
        // Automatically compute the center and lowest point and align it perfectly
        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const center = new THREE.Vector3();
        box.getCenter(center);
        
        // Set model center to exactly X=0, Z=0 and bottom to Y=0
        model.position.set(-center.x, -box.min.y, -center.z);
        model.updateMatrixWorld(true);
        
        let containerCounter = 0;
        model.traverse((child) => {
            if (child.isMesh) {
                child.castShadow = true;
                child.receiveShadow = true;
                
                console.log('MESH NAME DETECTED:', child.name);
                const n = child.name;
                const isMatch = (baseName) => n === baseName || n === baseName.replace('.', '') || n === baseName.replace('.', '_');

                const applyUVs = (mesh, scale) => {
                    if (mesh.geometry && mesh.geometry.attributes.position) {
                        if (!mesh.geometry.attributes.normal) {
                            mesh.geometry.computeVertexNormals();
                        }
                        const pos = mesh.geometry.attributes.position;
                        const norm = mesh.geometry.attributes.normal;
                        const uvs = [];
                        const vWorld = new THREE.Vector3();
                        const nWorld = new THREE.Vector3();
                        const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
                        
                        for (let i = 0; i < pos.count; i++) {
                            vWorld.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
                            nWorld.fromBufferAttribute(norm, i).applyNormalMatrix(normalMatrix).normalize();
                            
                            const nx = Math.abs(nWorld.x);
                            const ny = Math.abs(nWorld.y);
                            const nz = Math.abs(nWorld.z);
                            
                            if (nx >= ny && nx >= nz) {
                                uvs.push(vWorld.z * scale, vWorld.y * scale);
                            } else if (nz >= ny && nz >= nx) {
                                uvs.push(vWorld.x * scale, vWorld.y * scale);
                            } else {
                                uvs.push(vWorld.x * scale, vWorld.z * scale);
                            }
                        }
                        mesh.geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
                        mesh.geometry.attributes.uv.needsUpdate = true;
                    }
                };

                if (n === 'Cube.19' || n === 'Cube.20' || n === 'Cube.21' || n === 'Cube.22' ||
                    n === 'Cube019' || n === 'Cube020' || n === 'Cube021' || n === 'Cube022' ||
                    n === 'Cube_19' || n === 'Cube_20' || n === 'Cube_21' || n === 'Cube_22') {
                    applyUVs(child, 0.35);
                    child.material = brickMaterial;
                } else if (isMatch('Cube.001') || isMatch('Cube.002') || isMatch('Cube.004')) {
                    applyUVs(child, 0.25);
                    child.material = metal055Material;
                } else if (isMatch('Cube.005') || isMatch('Cube.009') || isMatch('Cube.010')) {
                    applyUVs(child, 0.25);
                    child.material = metal056Material;
                } else if (isMatch('Cube.011') || isMatch('Cube')) {
                    applyUVs(child, 0.25);
                    child.material = metal053Material;
                } else if (isMatch('Cube.003')) {
                    applyUVs(child, 0.25);
                    child.material = matCube003;
                } else if (isMatch('Cube.006')) {
                    applyUVs(child, 0.25);
                    child.material = matCube006;
                } else if (isMatch('Cube.007')) {
                    applyUVs(child, 0.25);
                    child.material = matCube007;
                } else if (isMatch('Cube.008')) {
                    applyUVs(child, 0.25);
                    child.material = matCube008;
                } else if (isMatch('Cylinder') || isMatch('Cylinder.003')) {
                    applyUVs(child, 0.5);
                    child.material = matWoodFloor;
                } else if (isMatch('Cylinder.001') || isMatch('Cylinder.002')) {
                    applyUVs(child, 0.5);
                    child.material = matPlanks;
                } else if (isMatch('Cube.017') || isMatch('Cube.018') || isMatch('Cube.016') || isMatch('Cube.015') || 
                           isMatch('Cube.014') || isMatch('Cube.12') || isMatch('Cube.012') || isMatch('Cube.013')) {
                    applyUVs(child, 0.5);
                    child.material = matDiamondPlate;
                } else if (n.toLowerCase().includes('tembok') || n.toLowerCase().includes('wall')) {
                    child.material = wallMaterial;
                } else {
                    // Alternate between container colors
                    child.material = containerCounter % 2 === 0 ? containerMaterial1 : containerMaterial2;
                    containerCounter++;
                }
                child.material.side = THREE.DoubleSide;
                
                // Add to collidable objects for collision detection
                collidableObjects.push(child);
            }
        });
        
        console.log('Model loaded successfully!');
    },
    (xhr) => {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    },
    (error) => {
        console.error('An error happened while loading the model', error);
    }
);



// --- CONTROLS ---
const controls = new PointerLockControls(camera, document.body);
const instructions = document.getElementById('instructions');

instructions.addEventListener('click', () => {
    controls.lock();
});

controls.addEventListener('lock', () => {
    instructions.style.display = 'none';
    document.getElementById('ui').classList.remove('paused');
});

controls.addEventListener('unlock', () => {
    instructions.style.display = 'flex';
    document.getElementById('ui').classList.add('paused');
});

// Movement Logic
let moveForward = false;
let moveBackward = false;
let moveLeft = false;
let moveRight = false;
let canJump = false;
let isSprinting = false;
let playerY = PLAYER_HEIGHT;

let bobTime = 0;
const BOB_FREQ = 12;
const BOB_AMP = 0.04;

const velocity = new THREE.Vector3();
const direction = new THREE.Vector3();

const onKeyDown = (event) => {
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW': moveForward = true; break;
        case 'ArrowLeft':
        case 'KeyA': moveLeft = true; break;
        case 'ArrowDown':
        case 'KeyS': moveBackward = true; break;
        case 'ArrowRight':
        case 'KeyD': moveRight = true; break;
        case 'ShiftLeft':
        case 'ShiftRight': isSprinting = true; break;
        case 'Enter':
        case 'Space':
            if (canJump === true) {
                velocity.y += 6.5;
                canJump = false;
            }
            break;
        case 'KeyC':
            cameraMode = cameraMode === 'firstperson' ? 'thirdperson' : 'firstperson';
            if (phil) {
                phil.visible = cameraMode === 'thirdperson';
            }
            break;
    }
};

const onKeyUp = (event) => {
    switch (event.code) {
        case 'ArrowUp':
        case 'KeyW': moveForward = false; break;
        case 'ArrowLeft':
        case 'KeyA': moveLeft = false; break;
        case 'ArrowDown':
        case 'KeyS': moveBackward = false; break;
        case 'ArrowRight':
        case 'KeyD': moveRight = false; break;
        case 'ShiftLeft':
        case 'ShiftRight': isSprinting = false; break;
    }
};

document.addEventListener('keydown', onKeyDown);
document.addEventListener('keyup', onKeyUp);
document.addEventListener('mousedown', (event) => {
    if (controls.isLocked && event.button === 0) {
        if (canJump === true) {
            velocity.y += 6.5;
            canJump = false;
        }
    }
});

// --- ANIMATION LOOP ---
let prevTime = performance.now();
function animate() {
    requestAnimationFrame(animate);

    const time = performance.now();
    const delta = Math.min((time - prevTime) / 1000, 0.1);

    if (philMixer) philMixer.update(delta);

    if (controls.isLocked) {
        // Friction and gravity
        velocity.x -= velocity.x * 10.0 * delta;
        velocity.z -= velocity.z * 10.0 * delta;
        velocity.y -= 20.0 * delta;

        direction.z = Number(moveForward) - Number(moveBackward);
        direction.x = Number(moveRight) - Number(moveLeft);
        direction.normalize();

        const currentSpeed = isSprinting ? 7.0 : 3.0;

        if (moveForward || moveBackward) velocity.z -= direction.z * currentSpeed * 15.0 * delta;
        if (moveLeft || moveRight) velocity.x -= direction.x * currentSpeed * 15.0 * delta;

        // Collision helper: Casts 8 rays radially to check penetration depth
        const getCollisionDepth = (targetPos) => {
            if (collidableObjects.length === 0) return 0;
            const rayOrigin = targetPos.clone();
            rayOrigin.y = playerY - 0.7; // ~0.6m above ground
            
            let maxPenetration = 0;
            const dirs = [
                new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
                new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1),
                new THREE.Vector3(0.707, 0, 0.707), new THREE.Vector3(-0.707, 0, 0.707),
                new THREE.Vector3(0.707, 0, -0.707), new THREE.Vector3(-0.707, 0, -0.707)
            ];
            
            for (const dir of dirs) {
                const ray = new THREE.Raycaster(rayOrigin, dir, 0, 0.35);
                const hits = ray.intersectObjects(collidableObjects, true);
                if (hits.length > 0) {
                    maxPenetration = Math.max(maxPenetration, 0.35 - hits[0].distance);
                }
            }
            return maxPenetration;
        };

        // --- Move Left/Right with sliding collision ---
        const originalPos = camera.position.clone();
        const origDepthX = getCollisionDepth(camera.position);
        controls.moveRight(-velocity.x * delta);
        const newDepthX = getCollisionDepth(camera.position);
        // Only block if we are penetrating deeper into a wall
        if (newDepthX > 0 && newDepthX > origDepthX) {
            camera.position.copy(originalPos);
            velocity.x = 0; 
        }

        // --- Move Forward/Backward with sliding collision ---
        const afterRightPos = camera.position.clone();
        const origDepthZ = getCollisionDepth(camera.position);
        controls.moveForward(-velocity.z * delta);
        const newDepthZ = getCollisionDepth(camera.position);
        if (newDepthZ > 0 && newDepthZ > origDepthZ) {
            camera.position.copy(afterRightPos);
            velocity.z = 0; 
        }

        // --- Vertical collision (Up & Down) ---
        let targetFloor = PLAYER_HEIGHT;
        if (collidableObjects.length > 0) {
            // 1. Upward collision (Ceiling check)
            if (velocity.y > 0) {
                // Ray from head upwards
                const rayUp = new THREE.Raycaster(new THREE.Vector3(camera.position.x, playerY, camera.position.z), new THREE.Vector3(0, 1, 0), 0, 0.2);
                if (rayUp.intersectObjects(collidableObjects, true).length > 0) {
                    velocity.y = 0; // Hit head, stop moving up
                }
            }

            // 2. Downward collision for floor/objects
            // Cast ray from head position downwards. This prevents falling through roofs if feet haven't fully cleared them.
            const rayDown = new THREE.Raycaster(new THREE.Vector3(camera.position.x, playerY, camera.position.z), new THREE.Vector3(0, -1, 0), 0, 10);
            const intersectsDown = rayDown.intersectObjects(collidableObjects, true);
            
            // Find the first surface that isn't too steep (normal.y > 0)
            for (let i = 0; i < intersectsDown.length; i++) {
                const hit = intersectsDown[i];
                // Approximate check for floor surface
                if (hit.face && hit.face.normal.y > 0.1) {
                    targetFloor = hit.point.y + PLAYER_HEIGHT;
                    break;
                } else if (!hit.face) {
                    targetFloor = hit.point.y + PLAYER_HEIGHT;
                    break;
                }
            }
        }

        // Apply jump/gravity to base player height
        playerY += velocity.y * delta;

        if (playerY <= targetFloor) {
            velocity.y = Math.max(0, velocity.y); // Stop falling
            playerY = targetFloor;
            canJump = true;
        }

        camera.position.y = playerY;

        // Head Bobbing effect when walking
        const isMoving = moveForward || moveBackward || moveLeft || moveRight;
        if (isMoving && canJump) {
            bobTime += delta * BOB_FREQ;
            camera.position.y += Math.sin(bobTime) * BOB_AMP;
        } else {
            bobTime = 0;
        }
    }

    const isMoving = moveForward || moveBackward || moveLeft || moveRight;

    if (phil) {
        // Force correct visibility based on cameraMode
        phil.visible = cameraMode === 'thirdperson';

        // Sync Phil's position with camera's current X, Z, and Y is floor height
        phil.position.set(camera.position.x, playerY - PLAYER_HEIGHT, camera.position.z);
        
        // Face Phil in the direction camera is looking on horizontal plane
        const dir = new THREE.Vector3();
        camera.getWorldDirection(dir);
        const angle = Math.atan2(dir.x, dir.z);
        phil.rotation.y = angle;
    }

    let originalCamPos = new THREE.Vector3();
    let originalCamQuat = new THREE.Quaternion();

    if (cameraMode === 'thirdperson' && phil) {
        originalCamPos.copy(camera.position);
        originalCamQuat.copy(camera.quaternion);

        // Position camera behind Phil
        const dir = new THREE.Vector3();
        camera.getWorldDirection(dir);
        camera.position.sub(dir.multiplyScalar(3.5));
        camera.position.y += 1.0; // Higher up to avoid floor clipping
    }

    prevTime = time;

    // --- Dual Render Viewports ---
    const width = window.innerWidth;
    const height = window.innerHeight;

    // 1. Render main camera
    renderer.setViewport(0, 0, width, height);
    renderer.setScissor(0, 0, width, height);
    renderer.setScissorTest(true);
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.render(scene, camera);

    if (cameraMode === 'thirdperson' && phil) {
        camera.position.copy(originalCamPos);
        camera.quaternion.copy(originalCamQuat);
    }

    renderer.setScissorTest(false);
}

animate();

// Resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
