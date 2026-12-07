"use client";
/**
 * Scène 3D de la pizza signature (React Three Fiber).
 *
 * La pizza n'est pas un disque dessiné : chaque part est une vraie géométrie (dessus + croûte + tranches)
 * texturée avec une photographie culinaire vue du dessus, éclairée comme en studio (clé chaude, contre-jour braise).
 * Les parts peuvent s'écarter, une part se soulève avec des fils de mozzarella, la vapeur monte,
 * les ingrédients détourés flottent avec une profondeur de champ simulée.
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { sample, type StoryState } from "./story";

const SLICES = 8;
const R = 1.6; // rayon de la pizza (unités scène)
const H = 0.11; // épaisseur de la pâte
const TEX_RATIO = 0.4808; // rayon de la pizza / côté de la texture (mesuré par tools/process_assets.py)

type Props = {
  progress: MutableRefObject<number>;
  mobile: boolean;
  ingredients?: string[];
};

/* ---------- Textures ---------- */
function useLoaded(urls: string[]) {
  const [tex, setTex] = useState<(THREE.Texture | null)[]>(() => urls.map(() => null));
  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();
    urls.forEach((u, i) =>
      loader.load(
        u,
        (t) => {
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = 8;
          if (alive) setTex((prev) => prev.map((p, j) => (j === i ? t : p)));
        },
        undefined,
        () => {} // asset absent : on l'ignore (dégradation propre)
      )
    );
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urls.join("|")]);
  return tex;
}

/** Texture de vapeur générée (aucun fichier à charger). */
function makeSteamTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  for (let i = 0; i < 14; i++) {
    const x = 64 + (Math.random() - 0.5) * 50;
    const y = 64 + (Math.random() - 0.5) * 70;
    const r = 18 + Math.random() * 26;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, "rgba(255,255,255,0.22)");
    grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------- Une part de pizza ---------- */
function Slice({ index, map, bump, state, hero }: { index: number; map: THREE.Texture; bump: THREE.Texture | null; state: MutableRefObject<StoryState>; hero: boolean }) {
  const group = useRef<THREE.Group>(null);
  const len = (Math.PI * 2) / SLICES;
  const start = index * len;
  const mid = start + len / 2;
  const dir = useMemo(() => new THREE.Vector3(Math.cos(mid), 0, -Math.sin(mid)), [mid]);

  const top = useMemo(() => {
    const g = new THREE.CircleGeometry(R, 20, start, len);
    g.rotateX(-Math.PI / 2);
    g.translate(0, H, 0);
    // recentrer les UV pour que le disque de la pizza remplisse exactement la géométrie
    const uv = g.attributes.uv as THREE.BufferAttribute;
    const k = TEX_RATIO * 2;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * k, 0.5 + (uv.getY(i) - 0.5) * k);
    return g;
  }, [start, len]);

  const crust = useMemo(() => new THREE.CylinderGeometry(R * 0.97, R * 0.93, H, 18, 1, true, start + Math.PI / 2, len).translate(0, H / 2, 0), [start, len]);
  const bottom = useMemo(() => {
    const g = new THREE.CircleGeometry(R * 0.93, 18, start, len);
    g.rotateX(Math.PI / 2);
    return g;
  }, [start, len]);
  const cuts = useMemo(
    () =>
      [start, start + len].map((a) => {
        const g = new THREE.PlaneGeometry(R * 0.95, H);
        g.translate(R * 0.475, H / 2, 0);
        g.rotateY(a);
        return g;
      }),
    [start, len]
  );

  const topMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map, bumpMap: bump ?? undefined, bumpScale: 1.6, roughness: 0.55, metalness: 0, alphaTest: 0.45, transparent: false, side: THREE.DoubleSide }),
    [map, bump]
  );

  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    const s = state.current;
    const out = s.explode * (0.55 + (index % 2) * 0.12);
    const lift = hero ? s.lift : 0;
    const target = dir.clone().multiplyScalar(out + lift * 0.55);
    target.y = out * 0.25 * Math.sin(index * 1.7) + lift * 0.75;
    g.position.lerp(target, 1 - Math.exp(-dt * 6));
    // la part héroïne pivote sur sa croûte quand on la soulève
    const axis = new THREE.Vector3(-dir.z, 0, dir.x);
    const q = new THREE.Quaternion().setFromAxisAngle(axis, -lift * 0.32 + out * 0.15 * Math.cos(index));
    g.quaternion.slerp(q, 1 - Math.exp(-dt * 6));
  });

  return (
    <group ref={group}>
      <mesh geometry={top} material={topMat} castShadow receiveShadow />
      <mesh geometry={crust} castShadow>
        <meshStandardMaterial color="#c88a40" roughness={0.8} />
      </mesh>
      <mesh geometry={bottom}>
        <meshStandardMaterial color="#8a5a26" roughness={0.9} />
      </mesh>
      {cuts.map((c, i) => (
        <mesh key={i} geometry={c}>
          <meshStandardMaterial color="#f0c46a" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Fils de mozzarella entre la part soulevée et la pizza ---------- */
function CheesePull({ state }: { state: MutableRefObject<StoryState> }) {
  const len = (Math.PI * 2) / SLICES;
  const strands = useMemo(
    () => [-0.36, -0.22, -0.08, 0.05, 0.18, 0.31].map((o, i) => ({ a: len / 2 + o * len, r: 0.5 + ((i * 7) % 6) * 0.17, w: 0.018 + (i % 3) * 0.009, sag: 0.12 + (i % 2) * 0.1 })),
    [len]
  );
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const last = useRef(-1);
  const mat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#f5d98c", roughness: 0.3, emissive: "#4a2a00", emissiveIntensity: 0.35 }), []);
  useFrame(() => {
    const lift = state.current.lift;
    if (Math.abs(lift - last.current) < 0.004) return;
    last.current = lift;
    strands.forEach((s, i) => {
      const m = meshes.current[i];
      if (!m) return;
      m.visible = lift > 0.06;
      if (!m.visible) return;
      const d = new THREE.Vector3(Math.cos(s.a), 0, -Math.sin(s.a));
      const base = d.clone().multiplyScalar(s.r * 0.9).setY(H);
      const tip = d.clone().multiplyScalar(s.r + lift * 0.55).setY(H + lift * 0.75 - s.r * lift * 0.3);
      const mid = base.clone().lerp(tip, 0.5);
      mid.y -= s.sag * lift;
      const curve = new THREE.CatmullRomCurve3([base, base.clone().lerp(mid, 0.5), mid, mid.clone().lerp(tip, 0.5), tip]);
      m.geometry.dispose();
      m.geometry = new THREE.TubeGeometry(curve, 16, s.w * (1 - lift * 0.35), 6, false);
    });
  });
  return (
    <>
      {strands.map((_, i) => (
        <mesh key={i} ref={(el) => { meshes.current[i] = el; }} material={mat} visible={false}>
          <bufferGeometry />
        </mesh>
      ))}
    </>
  );
}

/* ---------- Ingrédients en suspension ---------- */
function Ingredients({ urls, state, mobile }: { urls: string[]; state: MutableRefObject<StoryState>; mobile: boolean }) {
  const tex = useLoaded(urls);
  const items = useMemo(() => {
    const n = mobile ? 7 : 14;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2 + (i % 3) * 0.4;
      return {
        t: i % Math.max(1, urls.length),
        a,
        r: 2.1 + (i % 4) * 0.45,
        y: 0.4 + ((i * 37) % 10) / 10 * 1.6,
        z: (i % 5) - 2,
        s: 0.32 + ((i * 13) % 7) / 18,
        spin: (i % 2 ? 1 : -1) * (0.2 + (i % 3) * 0.15),
        phase: i * 1.3,
        blur: i % 4 === 0, // plans proches = flous (profondeur de champ simulée)
      };
    });
  }, [urls.length, mobile]);
  const group = useRef<THREE.Group>(null);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera } = useThree();

  useFrame(({ clock }) => {
    const k = state.current.ingredients;
    const t = clock.elapsedTime;
    items.forEach((it, i) => {
      const m = refs.current[i];
      if (!m) return;
      const r = it.r * (0.35 + k * 0.65);
      m.position.set(Math.cos(it.a + t * 0.05) * r, it.y * k + Math.sin(t * 0.8 + it.phase) * 0.08 - (1 - k) * 0.4, -Math.sin(it.a + t * 0.05) * r * 0.7);
      m.quaternion.copy(camera.quaternion);
      m.rotateZ(t * it.spin * 0.4 + it.phase);
      const sc = it.s * Math.min(1, k * 1.4);
      m.scale.setScalar(Math.max(0.0001, sc));
      const mat = m.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.min(1, k * 1.6) * (it.blur ? 0.55 : 1);
    });
  });

  if (!tex.some(Boolean)) return null;
  return (
    <group ref={group}>
      {items.map((it, i) => {
        const tx = tex[it.t];
        if (!tx) return null;
        return (
          <mesh key={i} ref={(el) => { refs.current[i] = el; }} renderOrder={2}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial map={tx} transparent depthWrite={false} toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ---------- Vapeur ---------- */
function Steam({ state, count }: { state: MutableRefObject<StoryState>; count: number }) {
  const tex = useMemo(() => (typeof document !== "undefined" ? makeSteamTexture() : null), []);
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera } = useThree();
  const seeds = useMemo(() => Array.from({ length: count }, (_, i) => ({ x: (Math.random() - 0.5) * 2, z: (Math.random() - 0.5) * 1.6, o: i / count })), [count]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.18;
    seeds.forEach((s, i) => {
      const m = refs.current[i];
      if (!m) return;
      const life = (t + s.o) % 1;
      m.position.set(s.x * 0.6 + Math.sin(life * 6 + i) * 0.15, 0.2 + life * 1.8, s.z * 0.6);
      m.quaternion.copy(camera.quaternion);
      m.scale.setScalar(0.5 + life * 1.3);
      (m.material as THREE.MeshBasicMaterial).opacity = Math.sin(life * Math.PI) * 0.2 * state.current.steam;
    });
  });
  if (!tex) return null;
  return (
    <>
      {seeds.map((_, i) => (
        <mesh key={i} ref={(el) => { refs.current[i] = el; }} renderOrder={3}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      ))}
    </>
  );
}

/* ---------- Braises (scène du four) ---------- */
function Embers({ state, count }: { state: MutableRefObject<StoryState>; count: number }) {
  const pts = useRef<THREE.Points>(null);
  const { positions, speeds } = useMemo(() => {
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 9;
      p[i * 3 + 1] = Math.random() * 5 - 1.5;
      p[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      s[i] = 0.3 + Math.random() * 0.9;
    }
    return { positions: p, speeds: s };
  }, [count]);
  useFrame((_, dt) => {
    const g = pts.current;
    if (!g) return;
    const arr = g.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt * (0.4 + state.current.oven);
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * 2 + i) * dt * 0.1;
      if (arr[i * 3 + 1] > 3.5) arr[i * 3 + 1] = -1.5;
    }
    g.geometry.attributes.position.needsUpdate = true;
    (g.material as THREE.PointsMaterial).opacity = 0.25 + state.current.oven * 0.75;
  });
  return (
    <points ref={pts}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ff8a2a" size={0.045} sizeAttenuation transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

/* ---------- Mise en scène ---------- */
function Rig({ progress, mobile, ingredients }: Props) {
  const [map, bump] = useLoaded(["/assets/textures/pizza-top.webp", "/assets/textures/pizza-top-bump.webp"]);
  const state = useRef<StoryState>(sample(0, mobile));
  const pizza = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const key = useRef<THREE.SpotLight>(null);
  const rim = useRef<THREE.PointLight>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const intro = useRef(0);
  const steamGroup = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useEffect(() => {
    const on = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", on, { passive: true });
    return () => window.removeEventListener("pointermove", on);
  }, []);

  useFrame((_, dt) => {
    const target = sample(progress.current, mobile);
    const s = state.current;
    const k = 1 - Math.exp(-dt * 4);
    (Object.keys(target) as (keyof StoryState)[]).forEach((key) => (s[key] += (target[key] - s[key]) * k));

    // entrée : la pizza descend en tournant
    intro.current = Math.min(1, intro.current + dt / 1.8);
    const e = 1 - Math.pow(1 - intro.current, 3);

    camera.position.x += (pointer.current.x * 0.35 - camera.position.x) * k;
    camera.position.y += (s.camY - pointer.current.y * 0.2 - camera.position.y) * k;
    camera.position.z += (s.camZ - camera.position.z) * k;
    camera.lookAt(0, 0.2, 0);

    if (pizza.current) {
      pizza.current.position.set(s.x, s.y + (1 - e) * 2.5, 0);
      pizza.current.rotation.x = s.tilt - Math.PI / 2 + Math.PI / 2 * 0 + pointer.current.y * 0.08;
      pizza.current.rotation.z = -pointer.current.x * 0.08;
      pizza.current.scale.setScalar(s.scale * (0.6 + 0.4 * e));
    }
    if (steamGroup.current) steamGroup.current.position.set(s.x, s.y, 0);
    if (spin.current) spin.current.rotation.y += dt * (0.08 + (1 - e) * 2.5) * (1 - s.lift * 0.9);
    if (key.current) key.current.intensity = 60 + s.oven * 25;
    if (rim.current) {
      rim.current.intensity = 12 + s.oven * 70;
      rim.current.color.setHSL(0.06 + (1 - s.oven) * 0.02, 1, 0.55);
    }
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <spotLight ref={key} position={[3, 7, 4]} angle={0.5} penumbra={0.8} intensity={60} color="#ffe1b8" castShadow={!mobile} shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} />
      <pointLight ref={rim} position={[-3.5, 1.5, -3]} intensity={12} color="#ff6a13" distance={14} />
      <directionalLight position={[4, 2, -2]} intensity={0.6} color="#9fb7ff" />

      <group ref={pizza}>
        <group rotation-x={Math.PI / 2}>
          <group ref={spin}>
            {map &&
              Array.from({ length: SLICES }, (_, i) => <Slice key={i} index={i} map={map} bump={bump} state={state} hero={i === 0} />)}
            {map && !mobile && <CheesePull state={state} />}
          </group>
        </group>
      </group>

      {ingredients && ingredients.length > 0 && <Ingredients urls={ingredients} state={state} mobile={mobile} />}
      <group ref={steamGroup}><Steam state={state} count={mobile ? 5 : 10} /></group>
      <Embers state={state} count={mobile ? 60 : 160} />
      {!mobile && <ContactShadows position={[0, -1.25, 0]} opacity={0.55} scale={9} blur={2.6} far={3} color="#000" />}
    </>
  );
}

export default function PizzaScene(props: Props) {
  const [visible, setVisible] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={props.mobile ? [1, 1.4] : [1, 1.8]}
        shadows={!props.mobile}
        camera={{ position: [0, 2.2, 5.4], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-hidden="true"
      >
        <Suspense fallback={null}>
          <Rig {...props} />
        </Suspense>
      </Canvas>
    </div>
  );
}
