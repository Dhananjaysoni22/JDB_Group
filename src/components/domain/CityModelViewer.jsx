import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export function CityModelViewer({ modelUrl = '/project.glb', stats }) {
  const containerRef = useRef(null);
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const defaultViewRef = useRef(null);

  const [status, setStatus] = useState('loading');
  const [progress, setProgress] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let disposed = false;
    let animationId = 0;
    let renderer = null;
    let controls = null;
    let dracoLoader = null;
    let pmremGenerator = null;
    let roomEnv = null;
    let envRT = null;
    let resizeObserver = null;
    const scene = new THREE.Scene();

    const init = () => {
      const width = container.clientWidth || 560;
      const height = container.clientHeight || 460;

      try {
        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
      } catch {
        Promise.resolve().then(() => {
          if (!disposed) setStatus('error');
        });
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(5.2, 3.6, 5.8);
      cameraRef.current = camera;

      // Studio Reflections for Specular & Glass Materials
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      roomEnv = new RoomEnvironment();
      envRT = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;

      // Warm Royal Heritage Architectural Lighting
      const hemiLight = new THREE.HemisphereLight(0xfffaf3, 0xd9cfc3, 0.9);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff7ec, 1.85);
      keyLight.position.set(7, 12, 8);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 35;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xfde8e8, 0.45);
      fillLight.position.set(-7, 5, -8);
      scene.add(fillLight);

      // Soft Shadow Catcher Ground
      const shadowGround = new THREE.Mesh(
        new THREE.CircleGeometry(6, 48),
        new THREE.ShadowMaterial({ opacity: 0.14 })
      );
      shadowGround.rotation.x = -Math.PI / 2;
      shadowGround.receiveShadow = true;
      scene.add(shadowGround);

      // Orbit Controls
      controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.85;
      controls.minPolarAngle = 0.25;
      controls.maxPolarAngle = Math.PI / 2 - 0.05;
      controlsRef.current = controls;

      // Self-Hosted Draco Decoder + GLTF Loader
      dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('/draco/');

      const gltfLoader = new GLTFLoader();
      gltfLoader.setDRACOLoader(dracoLoader);

      gltfLoader.load(
        modelUrl,
        (gltf) => {
          if (disposed) return;

          const model = gltf.scene;
          const initialBox = new THREE.Box3().setFromObject(model);
          const initialSize = new THREE.Vector3();
          initialBox.getSize(initialSize);

          const maxDim = Math.max(initialSize.x, initialSize.y, initialSize.z) || 1;
          const scaleFactor = 4.2 / maxDim;
          model.scale.setScalar(scaleFactor);

          // Re-measure after scaling so model sits grounded at (0, 0, 0)
          model.updateMatrixWorld(true);
          const scaledBox = new THREE.Box3().setFromObject(model);
          const scaledCenter = new THREE.Vector3();
          const scaledSize = new THREE.Vector3();
          scaledBox.getCenter(scaledCenter);
          scaledBox.getSize(scaledSize);

          model.position.set(
            -scaledCenter.x,
            -scaledBox.min.y,
            -scaledCenter.z
          );

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });

          scene.add(model);

          // Frame 3/4 Isometric Architectural View
          const boundingSphere = new THREE.Sphere();
          new THREE.Box3().setFromObject(model).getBoundingSphere(boundingSphere);
          const fovRad = THREE.MathUtils.degToRad(camera.fov);
          const fitDist = (boundingSphere.radius / Math.sin(fovRad / 2)) * 1.05;

          const target = new THREE.Vector3(0, scaledSize.y * 0.38, 0);
          const camPos = new THREE.Vector3(
            fitDist * 0.72,
            fitDist * 0.46 + scaledSize.y * 0.2,
            fitDist * 0.76
          );

          camera.position.copy(camPos);
          controls.target.copy(target);
          controls.minDistance = fitDist * 0.5;
          controls.maxDistance = fitDist * 2.1;
          controls.update();

          defaultViewRef.current = {
            position: camPos.clone(),
            target: target.clone(),
          };

          setProgress(100);
          setStatus('ready');
        },
        (xhr) => {
          if (disposed) return;
          if (xhr.lengthComputable && xhr.total > 0) {
            const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
            setProgress(pct);
          }
        },
        () => {
          if (!disposed) setStatus('error');
        }
      );

      // Resize Handler
      resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (!entry || !renderer || !camera) return;
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      const animate = () => {
        if (disposed) return;
        animationId = requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };
      animate();
    };

    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      resizeObserver?.disconnect();
      controls?.dispose();
      dracoLoader?.dispose();
      envRT?.dispose();
      roomEnv?.dispose();
      pmremGenerator?.dispose();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const materials = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          materials.forEach((mat) => {
            Object.values(mat).forEach((val) => {
              if (val && typeof val === 'object' && val.isTexture) {
                val.dispose();
              }
            });
            mat.dispose();
          });
        }
      });

      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [modelUrl]);

  const handleToggleRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    if (controlsRef.current) {
      controlsRef.current.autoRotate = next;
    }
  };

  const handleResetView = () => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    const defaults = defaultViewRef.current;
    if (!camera || !controls || !defaults) return;

    camera.position.copy(defaults.position);
    controls.target.copy(defaults.target);
    controls.update();
  };

  const totalText = stats ? String(stats.total).padStart(2, '0') : '08';

  return (
    <div className="p-2.5 bg-white border border-[#9B1B1B]/30 rounded-[1.5rem] shadow-xl">
      <div className="relative overflow-hidden rounded-[1.1rem] h-[420px] sm:h-[465px] bg-[radial-gradient(circle_at_50%_38%,#FBF9F6_0%,#EFE7DD_100%)]">
        {/* Three.js Canvas Mount */}
        <div
          ref={containerRef}
          className={`w-full h-full ${
            status === 'ready' ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
          aria-label="Interactive 3D Jaipur Architectural City Model"
        />

        {/* Top-Left Badge */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex flex-wrap items-center gap-2">
          <span className="px-3.5 py-1 rounded-full bg-[#9B1B1B] text-white text-[10px] font-bold uppercase tracking-[0.16em] shadow-xs">
            3D Masterplan · Jaipur
          </span>
        </div>

        {/* Top-Right Dynamic Portfolio Pill */}
        <div className="pointer-events-none absolute top-3.5 right-3.5 z-10 hidden sm:flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-xs border border-[#E6DFD7] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1615] shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-[#9B1B1B]" />
          <span>{totalText} Landmarks · 100% Track Record</span>
        </div>

        {/* Loading Overlay */}
        {status === 'loading' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FBF9F6]/90 backdrop-blur-xs px-6 text-center">
            <div className="w-12 h-12 rounded-full border border-[#9B1B1B]/25 bg-white shadow-sm flex items-center justify-center mb-4">
              <span className="w-3 h-3 border-2 border-[#9B1B1B] rotate-45 animate-spin" />
            </div>
            <p className="theme-display italic text-2xl font-semibold text-[#1A1615]">
              Loading 3D Showcase
            </p>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#574F4D] mt-1">
              {progress > 0 ? `${progress}% Loaded` : 'Preparing Geometry...'}
            </p>
            <div className="w-44 h-1 rounded-full bg-[#E6DFD7] overflow-hidden mt-3">
              <div
                className="h-full bg-[#9B1B1B] transition-all duration-200"
                style={{ width: `${Math.max(12, progress)}%` }}
              />
            </div>
          </div>
        )}

        {/* Fallback Error Overlay */}
        {status === 'error' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FBF9F6] px-6 text-center space-y-2">
            <span className="px-3 py-1 rounded-full bg-[#FDF2F2] border border-[#9B1B1B]/20 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9B1B1B]">
              3D Preview Unavailable
            </span>
            <p className="theme-display text-2xl font-semibold text-[#1A1615]">
              Interactive WebGL View Could Not Start
            </p>
            <p className="text-xs text-[#574F4D] max-w-xs">
              Explore our complete sold and featured Jaipur developments directly below.
            </p>
          </div>
        )}

        {/* Bottom Overlay HUD: Interaction Hint + Camera Controls */}
        {status === 'ready' && (
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-3">
            <span className="px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-xs border border-[#E6DFD7] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#574F4D] shadow-xs">
              Drag to Rotate · Scroll to Zoom
            </span>

            <div className="pointer-events-auto flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleRotate}
                aria-label={autoRotate ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
                title={autoRotate ? 'Pause Rotation' : 'Auto-Rotate'}
                className="px-3 py-1.5 rounded-full bg-white/90 hover:bg-white border border-[#E6DFD7] hover:border-[#9B1B1B] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1A1615] hover:text-[#9B1B1B] shadow-xs transition-colors cursor-pointer"
              >
                {autoRotate ? 'Pause' : 'Rotate'}
              </button>
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset 3D Camera View"
                title="Reset View"
                className="px-3 py-1.5 rounded-full bg-[#9B1B1B] hover:bg-[#7A1414] text-white text-[10px] font-semibold uppercase tracking-[0.14em] shadow-xs transition-colors cursor-pointer"
              >
                Reset ↺
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
