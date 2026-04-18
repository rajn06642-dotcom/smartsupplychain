import { Line, OrbitControls, Sphere } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  GitBranch,
  Globe,
  Shield,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import * as THREE from "three";

// ─── Geo constants ──────────────────────────────────────────────────────────
const NODES: { name: string; lat: number; lon: number; id: string }[] = [
  { id: "nyc", name: "New York", lat: 40.7, lon: -74.0 },
  { id: "lon", name: "London", lat: 51.5, lon: -0.1 },
  { id: "sha", name: "Shanghai", lat: 31.2, lon: 121.5 },
  { id: "dxb", name: "Dubai", lat: 25.2, lon: 55.3 },
  { id: "sin", name: "Singapore", lat: 1.3, lon: 103.8 },
  { id: "lag", name: "Lagos", lat: 6.5, lon: 3.4 },
  { id: "sao", name: "São Paulo", lat: -23.5, lon: -46.6 },
  { id: "mum", name: "Mumbai", lat: 19.1, lon: 72.9 },
];

const DISRUPTED_NODES = ["lon", "dxb", "lag"];
const OPTIMIZED_ROUTES: [string, string][] = [
  ["nyc", "sin"],
  ["nyc", "sha"],
  ["sao", "sin"],
];
const ROUTE_PAIRS: [string, string][] = [
  ["nyc", "lon"],
  ["lon", "sha"],
  ["sha", "sin"],
  ["sin", "mum"],
  ["mum", "dxb"],
  ["dxb", "lag"],
  ["lag", "sao"],
  ["sao", "nyc"],
];

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

function bezierArc(
  start: THREE.Vector3,
  end: THREE.Vector3,
  segments = 60,
): THREE.Vector3[] {
  const mid = start.clone().add(end).normalize().multiplyScalar(1.55);
  return new THREE.QuadraticBezierCurve3(start, mid, end).getPoints(segments);
}

// ─── Globe mesh ─────────────────────────────────────────────────────────────
function GlobeMesh({ scene }: { scene: number }) {
  const groupRef = useRef<THREE.Group>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  const particlePositions = useMemo(() => {
    const pos: number[] = [];
    // stable — no Math.random in render
    for (let i = 0; i < 400; i++) {
      const theta = (i / 400) * Math.PI * 2 + i * 0.618;
      const phi = Math.asin(-1 + (2 * i) / 400);
      const r = 1.42 + ((i * 7) % 13) * 0.01;
      pos.push(
        r * Math.cos(phi) * Math.cos(theta),
        r * Math.cos(phi) * Math.sin(theta),
        r * Math.sin(phi),
      );
    }
    return new Float32Array(pos);
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.1;
    if (particlesRef.current) particlesRef.current.rotation.y -= delta * 0.03;
  });

  const op = scene >= 1 ? 1 : 0;

  return (
    <group ref={groupRef}>
      {/* Core dark sphere */}
      <Sphere args={[1, 64, 64]}>
        <meshStandardMaterial
          color="#0d0d0d"
          roughness={0.85}
          metalness={0.05}
          transparent
          opacity={op}
        />
      </Sphere>

      {/* Wireframe overlay — platinum-white, very subtle */}
      <Sphere args={[1.01, 28, 28]}>
        <meshBasicMaterial
          color="#e8e8e8"
          wireframe
          transparent
          opacity={0.055}
        />
      </Sphere>

      {/* Thin atmosphere rim */}
      <Sphere args={[1.06, 28, 28]}>
        <meshBasicMaterial
          color="#cccccc"
          transparent
          opacity={0.025}
          side={THREE.BackSide}
        />
      </Sphere>

      {/* Particle belt — white dots */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#e8e8e8"
          size={0.007}
          transparent
          opacity={0.28}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

// ─── Node sphere ─────────────────────────────────────────────────────────────
function NodeSphere({
  node,
  scene,
  index,
}: { node: (typeof NODES)[0]; scene: number; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const isDisrupted = DISRUPTED_NODES.includes(node.id) && scene >= 3;
  const pos = latLonToVec3(node.lat, node.lon, 1.04);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current)
      meshRef.current.scale.setScalar(1 + Math.sin(t * 2 + index) * 0.14);
    if (ringRef.current && isDisrupted) {
      ringRef.current.scale.setScalar(1 + Math.sin(t * 3 + index) * 0.4);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.4 + Math.sin(t * 3) * 0.25;
    }
  });

  if (scene < 1) return null;

  // Disrupted: muted red. Normal: platinum-white.
  const color = isDisrupted ? "#cc4444" : "#e8e8e8";
  const emissive = isDisrupted ? "#882222" : "#aaaaaa";

  return (
    <group position={pos}>
      {isDisrupted && (
        <mesh ref={ringRef}>
          <ringGeometry args={[0.025, 0.04, 16]} />
          <meshBasicMaterial
            color="#cc4444"
            transparent
            opacity={0.45}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.016, 12, 12]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={0.9}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

// ─── Route line ──────────────────────────────────────────────────────────────
function RouteLine({
  from,
  to,
  color,
  animated,
  visible,
}: {
  from: string;
  to: string;
  color: string;
  animated: boolean;
  visible: boolean;
}) {
  const n1 = NODES.find((n) => n.id === from);
  const n2 = NODES.find((n) => n.id === to);
  const progressRef = useRef(0);
  const [points, setPoints] = useState<THREE.Vector3[]>([]);

  const allPoints = useMemo(() => {
    if (!n1 || !n2) return [];
    return bezierArc(
      latLonToVec3(n1.lat, n1.lon, 1.04),
      latLonToVec3(n2.lat, n2.lon, 1.04),
      80,
    );
  }, [n1, n2]);

  useFrame((_, delta) => {
    if (!animated || !visible || allPoints.length === 0) return;
    progressRef.current = Math.min(1, progressRef.current + delta * 0.5);
    setPoints(
      allPoints.slice(
        0,
        Math.max(2, Math.floor(progressRef.current * allPoints.length)),
      ),
    );
  });

  useEffect(() => {
    if (!animated) setPoints(allPoints);
    else {
      progressRef.current = 0;
      setPoints([]);
    }
  }, [animated, allPoints]);

  if (!visible || points.length < 2) return null;

  return (
    <Line
      points={points}
      color={color}
      lineWidth={1.2}
      transparent
      opacity={0.55}
    />
  );
}

// ─── Travel particle ─────────────────────────────────────────────────────────
function TravelParticle({
  from,
  to,
  visible,
  speed = 0.28,
}: {
  from: string;
  to: string;
  visible: boolean;
  speed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const tRef = useRef(0);
  const n1 = NODES.find((n) => n.id === from);
  const n2 = NODES.find((n) => n.id === to);

  const allPoints = useMemo(() => {
    if (!n1 || !n2) return [];
    return bezierArc(
      latLonToVec3(n1.lat, n1.lon, 1.04),
      latLonToVec3(n2.lat, n2.lon, 1.04),
      80,
    );
  }, [n1, n2]);

  useFrame((_, delta) => {
    if (!visible || allPoints.length === 0) return;
    tRef.current = (tRef.current + delta * speed) % 1;
    const pt = allPoints[Math.floor(tRef.current * (allPoints.length - 1))];
    if (meshRef.current && pt) meshRef.current.position.set(pt.x, pt.y, pt.z);
  });

  if (!visible) return null;
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.01, 6, 6]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#cccccc"
        emissiveIntensity={2}
        toneMapped={false}
      />
    </mesh>
  );
}

// ─── Camera rig ──────────────────────────────────────────────────────────────
function CameraRig({ scene }: { scene: number }) {
  const { camera } = useThree();
  const targetRef = useRef({ z: 3.5, y: 0 });

  useEffect(() => {
    if (scene === 5) targetRef.current = { z: 6, y: 1.5 };
    else if (scene >= 3) targetRef.current = { z: 3.0, y: 0 };
    else targetRef.current = { z: 3.5, y: 0 };
  }, [scene]);

  useFrame((_, delta) => {
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      targetRef.current.z,
      delta * 2,
    );
    camera.position.y = THREE.MathUtils.lerp(
      camera.position.y,
      targetRef.current.y,
      delta * 2,
    );
    camera.lookAt(0, 0, 0);
  });

  return null;
}

// ─── Globe scene canvas ──────────────────────────────────────────────────────
function GlobeScene({ scene }: { scene: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.8} />
        <directionalLight
          position={[5, 3, 5]}
          intensity={0.6}
          color="#ffffff"
        />
        <pointLight position={[-3, -3, -3]} intensity={0.3} color="#aaaaaa" />

        <CameraRig scene={scene} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />

        <GlobeMesh scene={scene} />
        {NODES.map((n, i) => (
          <NodeSphere key={n.id} node={n} scene={scene} index={i} />
        ))}

        {/* Route lines */}
        {ROUTE_PAIRS.map(([from, to]) => (
          <RouteLine
            key={`r-${from}-${to}`}
            from={from}
            to={to}
            color={
              scene >= 3 && DISRUPTED_NODES.some((d) => d === from || d === to)
                ? "#cc4444"
                : "#aaaaaa"
            }
            animated={scene === 2}
            visible={scene >= 2}
          />
        ))}

        {/* Travel particles */}
        {scene >= 2 &&
          ROUTE_PAIRS.map(([from, to]) => (
            <TravelParticle
              key={`tp-${from}-${to}`}
              from={from}
              to={to}
              visible
              speed={0.25}
            />
          ))}

        {/* AI optimized routes — platinum-white arcs */}
        {scene >= 4 &&
          OPTIMIZED_ROUTES.map(([from, to]) => (
            <RouteLine
              key={`opt-${from}-${to}`}
              from={from}
              to={to}
              color="#e8e8e8"
              animated={scene === 4}
              visible
            />
          ))}
      </Suspense>
    </Canvas>
  );
}

// ─── Scene metadata ──────────────────────────────────────────────────────────
const SCENE_LABELS = [
  {
    id: 1,
    num: "01",
    label: "GLOBAL OVERVIEW",
    desc: "Logistics network nodes active",
  },
  {
    id: 2,
    num: "02",
    label: "SHIPMENT FLOW",
    desc: "Live routes streaming globally",
  },
  {
    id: 3,
    num: "03",
    label: "DISRUPTION DETECTION",
    desc: "3 critical disruptions detected",
  },
  {
    id: 4,
    num: "04",
    label: "AI OPTIMIZATION",
    desc: "Alternate routes computed",
  },
  { id: 5, num: "05", label: "COMMAND CENTER", desc: "System ready" },
];

// ─── Dashboard preview (scene 5) ─────────────────────────────────────────────
const KPI_PREVIEW = [
  { label: "Active Shipments", value: "247", trend: "+12%" },
  { label: "On-Time Rate", value: "87.4%", trend: "+2.3%" },
  { label: "Active Alerts", value: "18", trend: "-4" },
  { label: "Optimized Routes", value: "34", trend: "+3" },
];

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      }}
      className="w-full max-w-xl mx-auto"
      data-ocid="home.dashboard_preview"
    >
      <div className="border border-white/10 rounded-sm bg-black/60 backdrop-blur-sm p-5">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-mono text-[10px] text-white/50 tracking-[0.15em] uppercase">
              Command Center — Live
            </span>
          </div>
          <span className="font-mono text-[10px] text-white/30">
            {new Date().toUTCString().slice(0, 25)}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/5 border border-white/5">
          {KPI_PREVIEW.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
              className="bg-black/80 p-4 text-center"
              data-ocid={`home.kpi_preview.${i + 1}`}
            >
              <div className="font-display font-bold text-2xl text-white">
                {kpi.value}
              </div>
              <div className="font-mono text-[9px] text-white/35 mt-1 tracking-[0.12em] uppercase truncate">
                {kpi.label}
              </div>
              <div className="font-mono text-[10px] text-white/50 mt-1">
                {kpi.trend}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4">
          <div className="h-px w-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "87%" }}
              transition={{ delay: 0.6, duration: 1.4, ease: "easeOut" }}
              className="h-full bg-white/30"
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="font-mono text-[9px] text-white/25 tracking-[0.12em] uppercase">
              Network Throughput
            </span>
            <span className="font-mono text-[9px] text-white/50">87%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Disruption overlay ───────────────────────────────────────────────────────
function DisruptionOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-2"
      data-ocid="home.disruption_overlay"
    >
      {DISRUPTED_NODES.map((id, i) => {
        const node = NODES.find((n) => n.id === id);
        return (
          <motion.div
            key={id}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.18, duration: 0.4 }}
            className="flex items-center gap-3 px-4 py-2.5 border border-[#cc4444]/25 bg-black/70 backdrop-blur-sm"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-[#cc4444] flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] text-[#cc4444] tracking-[0.12em] uppercase">
                {node?.name} — disrupted
              </div>
              <div className="font-mono text-[9px] text-white/30 mt-0.5">
                {i === 0
                  ? "Port delay · 4.2h avg"
                  : i === 1
                    ? "Traffic surge · Severity HIGH"
                    : "Weather alert · Storm"}
              </div>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-[#cc4444] animate-pulse ml-auto flex-shrink-0" />
          </motion.div>
        );
      })}
    </motion.div>
  );
}

// ─── AI optimization overlay ──────────────────────────────────────────────────
function AIOptimizationOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-2"
      data-ocid="home.ai_overlay"
    >
      <motion.div
        initial={{ y: -15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-2 px-4 py-2 border border-white/10 bg-black/70 backdrop-blur-sm mb-1"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
        <span className="font-mono text-[10px] text-white/60 tracking-[0.12em] uppercase">
          AI Route Optimizer — Active
        </span>
      </motion.div>

      {OPTIMIZED_ROUTES.map(([from, to], i) => {
        const n1 = NODES.find((n) => n.id === from);
        const n2 = NODES.find((n) => n.id === to);
        return (
          <motion.div
            key={`${from}-${to}`}
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.18 + i * 0.14, duration: 0.4 }}
            className="flex items-center gap-3 px-4 py-2.5 border border-white/10 bg-black/70 backdrop-blur-sm w-full max-w-xs"
          >
            <GitBranch className="w-3.5 h-3.5 text-white/50 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="font-mono text-[10px] text-white/70 tracking-[0.12em]">
                {n1?.name} → {n2?.name}
              </div>
              <div className="font-mono text-[9px] text-white/30 mt-0.5">
                -{[18, 24, 31][i]}% transit time
              </div>
            </div>
            <span className="font-mono text-[9px] text-white/40 tracking-[0.10em] uppercase flex-shrink-0">
              Optimized
            </span>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

// ─── Stats ───────────────────────────────────────────────────────────────────
const STATS = [
  {
    label: "Active Shipments",
    value: "247",
    unit: "",
    trend: "+12%",
    icon: <Activity className="w-4 h-4" />,
  },
  {
    label: "On-Time Delivery",
    value: "87.4",
    unit: "%",
    trend: "+2.3%",
    icon: <TrendingUp className="w-4 h-4" />,
  },
  {
    label: "Active Alerts",
    value: "18",
    unit: "",
    trend: "-4",
    icon: <AlertTriangle className="w-4 h-4" />,
  },
  {
    label: "Global Routes",
    value: "34",
    unit: "",
    trend: "+3",
    icon: <Globe className="w-4 h-4" />,
  },
];

// ─── Features ─────────────────────────────────────────────────────────────────
const FEATURES = [
  {
    title: "Real-Time Tracking",
    desc: "Monitor every shipment across 50+ global shipping lanes with millisecond-precision location data.",
    icon: <Activity className="w-5 h-5" />,
    href: "/dashboard",
    label: "Open Dashboard",
  },
  {
    title: "Disruption Alerts",
    desc: "AI-powered early warning detects weather, port delays, and strikes before they cascade into delivery failures.",
    icon: <AlertTriangle className="w-5 h-5" />,
    href: "/alerts",
    label: "View Alerts",
  },
  {
    title: "Analytics Engine",
    desc: "Deep insights into KPIs, regional performance, and disruption patterns across your entire logistics network.",
    icon: <BarChart3 className="w-5 h-5" />,
    href: "/analytics",
    label: "Explore Analytics",
  },
  {
    title: "Route Optimization",
    desc: "AI generates optimal alternate routes factoring cost, risk, and transit time in real time for every disruption.",
    icon: <GitBranch className="w-5 h-5" />,
    href: "/routes",
    label: "Optimize Routes",
  },
  {
    title: "Threat Intelligence",
    desc: "Classify disruptions by severity across Weather, Port, Traffic, Customs, and Equipment vectors in one unified view.",
    icon: <Shield className="w-5 h-5" />,
    href: "/alerts",
    label: "View Intelligence",
  },
  {
    title: "Performance KPIs",
    desc: "Track monthly on-time delivery rates, delay frequencies, and operational cost benchmarks at every network node.",
    icon: <TrendingUp className="w-5 h-5" />,
    href: "/analytics",
    label: "View KPIs",
  },
];

// ─── Architectural grid overlay ───────────────────────────────────────────────
const GridOverlay = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 w-full h-full pointer-events-none"
    style={{ opacity: 0.045 }}
  >
    <defs>
      <pattern
        id="arch-grid"
        width="60"
        height="60"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M 60 0 L 0 0 0 60"
          fill="none"
          stroke="#ffffff"
          strokeWidth="0.8"
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#arch-grid)" />
  </svg>
);

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [activeScene, setActiveScene] = useState(1);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { scrollYProgress } = useScroll();
  const globeScale = useTransform(scrollYProgress, [0.7, 0.85], [1, 0.6]);
  const globeOpacity = useTransform(scrollYProgress, [0.75, 0.9], [1, 0]);

  const setSectionRef = useCallback(
    (i: number) => (el: HTMLDivElement | null) => {
      sectionRefs.current[i] = el;
    },
    [],
  );

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    SCENE_LABELS.forEach((scene, i) => {
      const el = sectionRefs.current[i];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveScene(scene.id);
        },
        { threshold: 0.45 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => {
      for (const o of observers) o.disconnect();
    };
  }, []);

  const currentScene = SCENE_LABELS.find((s) => s.id === activeScene);

  return (
    <div className="relative" style={{ background: "#0f0f0f" }}>
      {/* ═══════════════ STICKY 3D GLOBE ═══════════════ */}
      <div
        className="sticky top-0 left-0 w-full h-screen z-10 pointer-events-none overflow-hidden"
        style={{ background: "#0f0f0f" }}
      >
        <GridOverlay />

        {/* Subtle vignette only — no colored radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, transparent 40%, #0f0f0f 100%)",
          }}
        />

        {/* Globe canvas */}
        <motion.div
          className="absolute inset-0"
          style={{ scale: globeScale, opacity: globeOpacity }}
        >
          <GlobeScene scene={activeScene} />
        </motion.div>

        {/* Scene indicator — top left */}
        <div className="absolute top-24 left-8 sm:left-12 z-20">
          <AnimatePresence mode="wait">
            {currentScene && (
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.3 }}
                data-ocid="home.scene_indicator"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1 h-1 rounded-full bg-white/40" />
                  <span className="font-mono text-[9px] text-white/30 tracking-[0.18em] uppercase">
                    {currentScene.num} / {SCENE_LABELS.length}
                  </span>
                </div>
                <div className="font-mono text-xs text-white/60 tracking-[0.15em] uppercase">
                  {currentScene.label}
                </div>
                <div className="font-mono text-[9px] text-white/25 mt-0.5 tracking-[0.12em]">
                  {currentScene.desc}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Scene nav dots — right */}
        <div className="absolute right-7 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-20">
          {SCENE_LABELS.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() =>
                sectionRefs.current[s.id - 1]?.scrollIntoView({
                  behavior: "smooth",
                  block: "center",
                })
              }
              data-ocid={`home.scene_dot.${s.id}`}
              aria-label={`Go to ${s.label}`}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                activeScene === s.id
                  ? "bg-white scale-150"
                  : "bg-white/20 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Contextual overlays — bottom */}
        <div className="absolute bottom-16 left-0 right-0 flex justify-center px-4 z-20 pointer-events-none">
          <AnimatePresence mode="wait">
            {activeScene === 3 && (
              <motion.div key="disruption" className="w-full max-w-sm">
                <DisruptionOverlay />
              </motion.div>
            )}
            {activeScene === 4 && (
              <motion.div key="ai-opt" className="w-full max-w-sm">
                <AIOptimizationOverlay />
              </motion.div>
            )}
            {activeScene === 5 && (
              <motion.div
                key="dashboard"
                className="w-full max-w-xl pointer-events-auto"
              >
                <DashboardPreview />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══════════════ SCROLL SECTIONS ═══════════════ */}
      <div className="relative z-20">
        {/* ─── Scene 1 — Hero ─────────────────────────────── */}
        <section
          ref={setSectionRef(0)}
          className="relative min-h-screen flex flex-col items-start justify-center px-8 sm:px-16 lg:px-24"
          data-ocid="home.scene1_section"
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
            }}
            className="max-w-3xl"
          >
            {/* Eyebrow label */}
            <div className="flex items-center gap-3 mb-10">
              <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
              <span className="font-mono text-[10px] text-white/40 tracking-[0.20em] uppercase">
                Live — 247 Shipments Tracked Globally
              </span>
            </div>

            {/* Headline */}
            <h1
              className="font-display font-bold uppercase leading-[0.92] text-white mb-8"
              style={{
                fontSize: "clamp(3rem, 8vw, 7rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Smart Supply
              <br />
              Chains
            </h1>

            {/* Subtitle */}
            <p className="font-mono text-[11px] text-white/35 tracking-[0.22em] uppercase mb-12">
              Intelligent Logistics&nbsp;&nbsp;/&nbsp;&nbsp;Dynamic
              Optimization&nbsp;&nbsp;/&nbsp;&nbsp;3D Visualization
            </p>

            {/* Single CTA */}
            <Link
              to="/dashboard"
              data-ocid="home.enter_platform_button"
              className="inline-block border border-white/25 text-white text-[11px] font-mono tracking-[0.18em] uppercase px-8 py-3.5 transition-all duration-200 hover:bg-white hover:text-black"
            >
              Enter Platform
            </Link>
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="absolute bottom-10 left-8 sm:left-16 flex flex-col items-start gap-2"
          >
            <span className="font-mono text-[9px] text-white/20 tracking-[0.20em] uppercase">
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/20 to-transparent" />
          </motion.div>
        </section>

        {/* ─── Scene 2 — Shipment Flow ─────────────────────── */}
        <section
          ref={setSectionRef(1)}
          className="relative min-h-screen flex flex-col items-start justify-center px-8 sm:px-16 lg:px-24"
          data-ocid="home.scene2_section"
        >
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="max-w-md"
          >
            <p className="font-mono text-[10px] text-white/30 tracking-[0.20em] uppercase mb-6">
              02 — Shipment Flow
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.95] mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Global Routes,
              <br />
              Live
            </h2>
            <p className="font-body text-sm text-white/35 leading-relaxed mb-8 max-w-sm">
              Real-time cargo streams connect 8 major global hubs — from New
              York to Shanghai, Dubai to Lagos. Every container tracked, every
              route mapped, every delay predicted.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {NODES.map((n) => (
                <span
                  key={n.id}
                  className="font-mono text-[9px] text-white/30 tracking-[0.15em] uppercase border border-white/8 px-2.5 py-1.5"
                >
                  {n.name}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ─── Scene 3 — Disruption Detection ──────────────── */}
        <section
          ref={setSectionRef(2)}
          className="relative min-h-screen flex flex-col items-end justify-center px-8 sm:px-16 lg:px-24"
          data-ocid="home.scene3_section"
        >
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="max-w-md text-right"
          >
            <p className="font-mono text-[10px] text-white/30 tracking-[0.20em] uppercase mb-6">
              03 — Disruption Detection
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.95] mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Disruptions
              <br />
              Detected
            </h2>
            <p className="font-body text-sm text-white/35 leading-relaxed mb-8 max-w-sm ml-auto">
              AI monitors real-time conditions across every node. Weather
              events, port strikes, and traffic surges are flagged in
              milliseconds — before cascading failures spread.
            </p>
            <div
              className="flex flex-col items-end gap-2"
              data-ocid="home.disruption_list"
            >
              {[
                { city: "London", type: "Port Delay", severity: "High" },
                { city: "Dubai", type: "Traffic Surge", severity: "Critical" },
                { city: "Lagos", type: "Weather Alert", severity: "High" },
              ].map((d, i) => (
                <div
                  key={d.city}
                  className="flex items-center gap-3 px-3 py-2 border border-[#cc4444]/20 bg-black/40"
                  data-ocid={`home.disruption_item.${i + 1}`}
                >
                  <span className="font-mono text-[9px] text-white/35 tracking-[0.12em]">
                    {d.city}
                  </span>
                  <span className="font-mono text-[9px] text-[#cc4444]/70 tracking-[0.12em] uppercase">
                    {d.type}
                  </span>
                  <span className="font-mono text-[9px] text-[#cc4444]/50 tracking-[0.10em] uppercase">
                    {d.severity}
                  </span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#cc4444]/60 animate-pulse" />
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ─── Scene 4 — AI Optimization ───────────────────── */}
        <section
          ref={setSectionRef(3)}
          className="relative min-h-screen flex flex-col items-start justify-center px-8 sm:px-16 lg:px-24"
          data-ocid="home.scene4_section"
        >
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.7 }}
            className="max-w-md"
          >
            <p className="font-mono text-[10px] text-white/30 tracking-[0.20em] uppercase mb-6">
              04 — AI Optimization
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.95] mb-6"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Routes
              <br />
              Recalculated
            </h2>
            <p className="font-body text-sm text-white/35 leading-relaxed mb-8 max-w-sm">
              When disruptions strike, the AI engine instantly calculates
              alternate paths — minimizing delay, cost, and risk across
              thousands of possible route combinations.
            </p>
            <div className="flex flex-col gap-2">
              {[
                {
                  route: "NYC → Singapore",
                  saving: "-18% transit time",
                  efficiency: "+22% cost efficiency",
                },
                {
                  route: "NYC → Shanghai",
                  saving: "-24% transit time",
                  efficiency: "+19% cost efficiency",
                },
                {
                  route: "São Paulo → Singapore",
                  saving: "-31% transit time",
                  efficiency: "+27% cost efficiency",
                },
              ].map((r, i) => (
                <motion.div
                  key={r.route}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.12, duration: 0.4 }}
                  className="flex items-center justify-between gap-6 px-4 py-3 border border-white/8 bg-black/30"
                  data-ocid={`home.optimized_route.${i + 1}`}
                >
                  <div>
                    <div className="font-mono text-[10px] text-white/60 tracking-[0.12em]">
                      {r.route}
                    </div>
                    <div className="font-mono text-[9px] text-white/25 mt-0.5">
                      {r.saving}
                    </div>
                  </div>
                  <span className="font-mono text-[9px] text-white/40 tracking-[0.10em] uppercase flex-shrink-0">
                    {r.efficiency}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ─── Scene 5 — Dashboard Transition ──────────────── */}
        <section
          ref={setSectionRef(4)}
          className="relative min-h-screen flex flex-col items-center justify-center px-4"
          data-ocid="home.scene5_section"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <p className="font-mono text-[10px] text-white/25 tracking-[0.20em] uppercase mb-8">
              05 — Command Center
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.92] mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Your Command
              <br />
              Center
            </h2>
            <p className="font-body text-sm text-white/35 max-w-sm mx-auto leading-relaxed mb-10">
              All intelligence converges into one unified dashboard — real-time,
              predictive, and always optimized.
            </p>
            <Link
              to="/dashboard"
              data-ocid="home.access_dashboard_button"
              className="inline-flex items-center gap-3 border border-white/25 text-white text-[11px] font-mono tracking-[0.18em] uppercase px-10 py-4 transition-all duration-200 hover:bg-white hover:text-black"
            >
              Access Dashboard
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </section>
      </div>

      {/* ═══════════════ STATS BAR ═══════════════ */}
      <section
        className="relative py-10 border-t border-b border-white/6 z-30"
        style={{ background: "#0f0f0f" }}
        data-ocid="home.stats_section"
      >
        <div className="max-w-6xl mx-auto px-8 sm:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-white/5">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex flex-col gap-1 px-8 py-6"
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display font-bold text-3xl text-white">
                    {stat.value}
                  </span>
                  <span className="font-mono text-sm text-white/30">
                    {stat.unit}
                  </span>
                  <span className="font-mono text-[10px] text-white/40 ml-1">
                    {stat.trend}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-white/20">{stat.icon}</span>
                  <p className="font-mono text-[9px] text-white/25 tracking-[0.14em] uppercase">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURES GRID ═══════════════ */}
      <section
        className="relative py-28 px-8 sm:px-12 lg:px-16 z-30"
        style={{ background: "#0a0a0a" }}
        data-ocid="home.features_section"
      >
        {/* Architectural grid for this section */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <GridOverlay />
        </div>

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <p className="font-mono text-[10px] text-white/25 tracking-[0.20em] uppercase mb-4">
              Capabilities
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.95]"
              style={{
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Command Your
              <br />
              Logistics Network
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                data-ocid={`home.feature_card.${i + 1}`}
                className="bg-[#0a0a0a]"
              >
                <Link
                  to={f.href}
                  className="group flex flex-col h-full p-7 border border-transparent hover:border-white/10 transition-all duration-300"
                  data-ocid={`home.feature_link.${i + 1}`}
                >
                  <div className="text-white/25 mb-5 transition-colors duration-200 group-hover:text-white/50">
                    {f.icon}
                  </div>
                  <h3 className="font-display font-bold text-base text-white uppercase tracking-[-0.01em] mb-3">
                    {f.title}
                  </h3>
                  <p className="font-body text-sm text-white/30 leading-relaxed flex-1">
                    {f.desc}
                  </p>
                  <div className="mt-6 flex items-center gap-2 font-mono text-[9px] text-white/20 group-hover:text-white/50 transition-colors tracking-[0.14em] uppercase">
                    <span>{f.label}</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA BANNER ═══════════════ */}
      <section
        className="relative py-28 px-8 overflow-hidden z-30 border-t border-white/5"
        style={{ background: "#0f0f0f" }}
        data-ocid="home.cta_section"
      >
        <div className="max-w-3xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="font-mono text-[10px] text-white/25 tracking-[0.20em] uppercase mb-8">
              Get Started
            </p>
            <h2
              className="font-display font-bold uppercase text-white leading-[0.92] mb-8"
              style={{
                fontSize: "clamp(2rem, 5vw, 4rem)",
                letterSpacing: "-0.02em",
              }}
            >
              Ready to Optimize
              <br />
              Your Supply Chain?
            </h2>
            <p className="font-body text-sm text-white/30 mb-10 max-w-md mx-auto leading-relaxed">
              Access real-time shipment tracking, predictive disruption alerts,
              and AI-generated route optimization — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/dashboard"
                data-ocid="home.cta_primary_button"
                className="inline-flex items-center gap-2 border border-white/30 text-white text-[11px] font-mono tracking-[0.18em] uppercase px-10 py-4 transition-all duration-200 hover:bg-white hover:text-black"
              >
                <Activity className="w-3.5 h-3.5" />
                Launch Command Center
              </Link>
              <Link
                to="/routes"
                data-ocid="home.cta_secondary_button"
                className="inline-flex items-center gap-2 border border-white/12 text-white/50 text-[11px] font-mono tracking-[0.18em] uppercase px-8 py-4 transition-all duration-200 hover:border-white/30 hover:text-white"
              >
                <GitBranch className="w-3.5 h-3.5" />
                Optimize Routes
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
