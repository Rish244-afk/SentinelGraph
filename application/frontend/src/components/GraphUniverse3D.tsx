import React, { useEffect, useRef, useState, useMemo } from "react";
import * as THREE from "three";
import { api, Graph3DData, PackageDetail } from "../services/api";
import {
  Search,
  RotateCcw,
  ShieldAlert,
  GitFork,
  Info,
  Table,
  Globe,
  ArrowRight,
  ArrowLeft,
  Sliders,
  X,
  Layers,
  Zap,
} from "lucide-react";

interface GraphUniverse3DProps {
  initialPackage?: string | null;
  onClearInitialPackage?: () => void;
}

// Deterministic seed generator from string
function hashStringToUnit(str: string, seed: number = 0): number {
  let hash = seed;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return ((hash & 0x7fffffff) % 10000) / 10000;
}

export const GraphUniverse3D: React.FC<GraphUniverse3DProps> = ({
  initialPackage,
  onClearInitialPackage,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [graphData, setGraphData] = useState<Graph3DData | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"runtime_induced" | "all">("runtime_induced");
  const [nodeLimit, setNodeLimit] = useState<number>(400);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(initialPackage || null);
  const [packageDetail, setPackageDetail] = useState<PackageDetail | null>(null);
  const [is2DFallback, setIs2DFallback] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<{ name: string; in_deg: number; pr: number; is_pos: boolean } | null>(null);
  const [highlightFilter, setHighlightFilter] = useState<"all" | "dependencies" | "dependents">("all");

  // Load Graph Data
  useEffect(() => {
    setLoading(true);
    api.get3DGraphData(viewMode, nodeLimit, selectedPackage || undefined)
      .then((data) => {
        setGraphData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Graph fetch failed:", err);
        setLoading(false);
      });
  }, [viewMode, nodeLimit, selectedPackage]);

  // Load Package Details when selected
  useEffect(() => {
    if (selectedPackage) {
      api.getPackageDetail(selectedPackage)
        .then((detail) => setPackageDetail(detail))
        .catch(() => setPackageDetail(null));
    } else {
      setPackageDetail(null);
    }
  }, [selectedPackage]);

  // Search autocomplete handler
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (q.trim().length > 1) {
      api.searchPackages(q)
        .then((res) => setSearchResults(res.results))
        .catch(() => setSearchResults([]));
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectPackage = (name: string) => {
    setSelectedPackage(name);
    setSearchQuery("");
    setSearchResults([]);
    setHighlightFilter("all");
    if (onClearInitialPackage) onClearInitialPackage();
  };

  // Three.js Deterministic 3D Force-Directed Simulation & WebGL Scene
  useEffect(() => {
    if (is2DFallback || !graphData || !mountRef.current) return;

    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene, Camera & Sculptural Lighting Setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080C);
    scene.fog = new THREE.FogExp2(0x07080C, 0.0014);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 2500);
    camera.position.set(0, 0, 420);

    // Sculptural lighting inspired by high-end 3D art direction (Ref 3)
    const ambientLight = new THREE.AmbientLight(0x202433, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(200, 350, 400);
    scene.add(keyLight);

    const limeRimLight = new THREE.DirectionalLight(0xd4ff32, 1.4); // Acid lime rim
    limeRimLight.position.set(-350, -250, -250);
    scene.add(limeRimLight);

    const violetFillLight = new THREE.DirectionalLight(0x8b5cf6, 1.2); // Violet fill
    violetFillLight.position.set(100, -300, 200);
    scene.add(violetFillLight);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // 2. Deterministic Initial Node Layout
    const nodes = graphData.nodes;
    const links = graphData.links;
    const nodeMap = new Map<string, { x: number; y: number; z: number; node: any; scale: number }>();

    // Sets of direct dependencies (out) and dependents (in) for selected node
    const directDependencies = new Set<string>();
    const directDependents = new Set<string>();
    if (selectedPackage) {
      links.forEach((l) => {
        if (l.source === selectedPackage) directDependencies.add(l.target);
        if (l.target === selectedPackage) directDependents.add(l.source);
      });
    }

    // Deterministic spherical shell placement based on centrality
    const totalNodes = nodes.length;
    nodes.forEach((n, idx) => {
      // In-degree hierarchy: high centrality near core (r=60-150), leaves on outer shells (r=180-320)
      const rankNorm = idx / Math.max(1, totalNodes - 1);
      const baseRadius = 60 + rankNorm * 260;
      
      const u1 = hashStringToUnit(n.id, 1);
      const u2 = hashStringToUnit(n.id, 2);
      const phi = Math.acos(2 * u1 - 1);
      const theta = 2 * Math.PI * u2;

      let baseScale = Math.max(2.2, Math.min(8.5, 1.8 + Math.log(n.in_degree + 1) * 2.2));
      if (n.is_positive) baseScale = 8.0;
      if (n.id === selectedPackage) baseScale = 11.0;

      nodeMap.set(n.id, {
        x: baseRadius * Math.sin(phi) * Math.cos(theta),
        y: baseRadius * Math.sin(phi) * Math.sin(theta),
        z: baseRadius * Math.cos(phi),
        node: n,
        scale: baseScale,
      });
    });

    // 3. Deterministic Relaxation Steps (25 iterations)
    const nodeArr = Array.from(nodeMap.values());
    for (let iter = 0; iter < 25; iter++) {
      // Repulsion between close neighbors
      for (let i = 0; i < nodeArr.length; i++) {
        const step = Math.min(nodeArr.length, i + 20);
        for (let j = i + 1; j < step; j++) {
          const a = nodeArr[i];
          const b = nodeArr[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dz = b.z - a.z;
          const distSq = dx * dx + dy * dy + dz * dz + 80;
          const force = 180 / distSq;
          const dist = Math.sqrt(distSq);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          const fz = (dz / dist) * force;
          a.x -= fx; a.y -= fy; a.z -= fz;
          b.x += fx; b.y += fy; b.z += fz;
        }
      }
      // Link Attraction
      links.forEach((l) => {
        const u = nodeMap.get(l.source);
        const v = nodeMap.get(l.target);
        if (u && v) {
          const dx = v.x - u.x;
          const dy = v.y - u.y;
          const dz = v.z - u.z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.1;
          const force = (dist - 45) * 0.04;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          const fz = (dz / dist) * force;
          u.x += fx; u.y += fy; u.z += fz;
          v.x -= fx; v.y -= fy; v.z -= fz;
        }
      });
    }

    // 4. Create Node Meshes & Sculptural Material Palette
    const sphereGeo = new THREE.SphereGeometry(1, 16, 16);
    const nodeMeshes: THREE.Mesh[] = [];

    // Tactile Standard Materials with physical specular highlights (Ref 3)
    const matThreat = new THREE.MeshStandardMaterial({
      color: 0xFF1A75,
      roughness: 0.22,
      metalness: 0.12,
      emissive: 0x550022,
    }); // Vivid Magenta: Verified Positive
    const matHub = new THREE.MeshStandardMaterial({
      color: 0xD4FF32,
      roughness: 0.25,
      metalness: 0.18,
    }); // Electric Acid Lime: High Centrality Backbone
    const matDepOut = new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      roughness: 0.30,
      metalness: 0.10,
    }); // Sky Blue: Outgoing Dependency
    const matDepIn = new THREE.MeshStandardMaterial({
      color: 0xC084FC,
      roughness: 0.30,
      metalness: 0.10,
    }); // Lavender: Incoming Dependent
    const matNormal = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.45,
      metalness: 0.20,
    }); // Polished Slate Graphite
    const matDim = new THREE.MeshStandardMaterial({
      color: 0x141722,
      roughness: 0.85,
      transparent: true,
      opacity: 0.25,
    });

    nodeMap.forEach((entry, id) => {
      let mat = matNormal;

      // Filter handling
      const isSelected = id === selectedPackage;
      const isDep = directDependencies.has(id);
      const isIn = directDependents.has(id);

      if (selectedPackage) {
        if (isSelected) {
          mat = new THREE.MeshStandardMaterial({
            color: 0xD4FF32,
            roughness: 0.15,
            metalness: 0.25,
            emissive: 0x334400,
          });
        } else if (highlightFilter === "dependencies") {
          mat = isDep ? matDepOut : matDim;
        } else if (highlightFilter === "dependents") {
          mat = isIn ? matDepIn : matDim;
        } else {
          // Highlight both
          if (isDep) mat = matDepOut;
          else if (isIn) mat = matDepIn;
          else if (entry.node.is_positive) mat = matThreat;
          else mat = matDim;
        }
      } else {
        if (entry.node.is_positive) mat = matThreat;
        else if (entry.node.in_degree >= 18) mat = matHub;
        else mat = matNormal;
      }

      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(entry.x, entry.y, entry.z);
      mesh.scale.set(entry.scale, entry.scale, entry.scale);
      mesh.userData = { id, name: entry.node.name, node: entry.node };
      scene.add(mesh);
      nodeMeshes.push(mesh);

      // Sculptural Orbital Torus Ring on Selected Node (Ref 3)
      if (isSelected) {
        const torusGeo = new THREE.TorusGeometry(entry.scale * 1.5, 0.35, 12, 36);
        const torusMat = new THREE.MeshStandardMaterial({
          color: 0xD4FF32,
          emissive: 0x334400,
          roughness: 0.15,
          metalness: 0.30,
        });
        const torusMesh = new THREE.Mesh(torusGeo, torusMat);
        torusMesh.position.set(entry.x, entry.y, entry.z);
        torusMesh.rotation.x = Math.PI / 3;
        scene.add(torusMesh);
      }
    });

    // 5. Create Subtle Directional Edges
    const linePositions: number[] = [];
    const lineColors: number[] = [];
    const colNormal = new THREE.Color(0x181F30);
    const colLime = new THREE.Color(0xD4FF32);
    const colMagenta = new THREE.Color(0xFF1A75);
    const colDim = new THREE.Color(0x0A0D15);

    links.forEach((l) => {
      const u = nodeMap.get(l.source);
      const v = nodeMap.get(l.target);
      if (u && v) {
        linePositions.push(u.x, u.y, u.z);
        linePositions.push(v.x, v.y, v.z);

        let c = colNormal;
        if (selectedPackage) {
          if (l.source === selectedPackage) {
            c = colLime; // Outgoing: A relies on B
          } else if (l.target === selectedPackage) {
            c = colMagenta; // Incoming: B relies on A
          } else {
            c = colDim;
          }
        }
        lineColors.push(c.r, c.g, c.b);
        lineColors.push(c.r, c.g, c.b);
      }
    });

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    lineGeo.setAttribute("color", new THREE.Float32BufferAttribute(lineColors, 3));
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: selectedPackage ? 0.70 : 0.25 });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lineSegments);

    // 6. Interaction Controls (Orbit Drag, Zoom, Raycasting)
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotX = 0;
    let rotY = 0;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }

      if (isDragging) {
        const dx = e.clientX - prevMouse.x;
        const dy = e.clientY - prevMouse.y;
        rotY += dx * 0.004;
        rotX += dy * 0.004;
        prevMouse = { x: e.clientX, y: e.clientY };
      }

      // Check node hover
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);
      if (intersects.length > 0) {
        const hovered = intersects[0].object.userData.node;
        setHoveredNode({
          name: hovered.name,
          in_deg: hovered.in_degree,
          pr: hovered.pagerank,
          is_pos: hovered.is_positive,
        });
        container.style.cursor = "pointer";
      } else {
        setHoveredNode(null);
        container.style.cursor = "grab";
      }
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      }
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshes);
      if (intersects.length > 0) {
        const clickedName = intersects[0].object.userData.name;
        setSelectedPackage(clickedName);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      camera.position.z = Math.max(70, Math.min(1200, camera.position.z + e.deltaY * 0.45));
    };

    container.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    container.addEventListener("click", onClick);
    container.addEventListener("wheel", onWheel, { passive: false });

    // Dynamic resize handling via ResizeObserver and window listener
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    // Smooth animation loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) {
        rotY += 0.0008; // very gentle orbit
      }
      scene.rotation.y = rotY;
      scene.rotation.x = rotX;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      container.removeEventListener("click", onClick);
      container.removeEventListener("wheel", onWheel);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [graphData, is2DFallback, selectedPackage, highlightFilter]);

  return (
    <div className="space-y-4 animate-fadeIn pb-8">
      {/* Top Controls Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#D4FF32]" />
            SCULPTURAL TOPOLOGY UNIVERSE // 3D
          </h2>
          <p className="text-xs text-slate-400">
            Deterministic force-directed topological simulation • {graphData?.rendered_nodes_count || 0} nodes rendered
          </p>
        </div>

        {/* View & Density Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* View Mode Toggle */}
          <div className="bg-[#0B0D14] border border-white/10 rounded-lg p-0.5 flex text-xs">
            <button
              onClick={() => setViewMode("runtime_induced")}
              className={`px-2.5 py-1 rounded font-mono transition-colors ${
                viewMode === "runtime_induced" ? "bg-[#D4FF32]/20 text-[#D4FF32] font-semibold" : "text-slate-400 hover:text-white"
              }`}
            >
              Runtime (2,223 Edges)
            </button>
            <button
              onClick={() => setViewMode("all")}
              className={`px-2.5 py-1 rounded font-mono transition-colors ${
                viewMode === "all" ? "bg-[#D4FF32]/20 text-[#D4FF32] font-semibold" : "text-slate-400 hover:text-white"
              }`}
            >
              All Declarations (14,328 Edges)
            </button>
          </div>

          {/* Node Density */}
          <select
            value={nodeLimit}
            onChange={(e) => setNodeLimit(Number(e.target.value))}
            className="bg-[#0B0D14] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-slate-300 font-mono focus:outline-none focus:border-[#D4FF32]"
          >
            <option value={200}>200 Hubs</option>
            <option value={400}>400 Nodes (Optimal)</option>
            <option value={800}>800 Nodes</option>
            <option value={1000}>1,000 Canonical</option>
          </select>

          {/* 2D Fallback Toggle */}
          <button
            onClick={() => setIs2DFallback(!is2DFallback)}
            className="btn-secondary text-xs px-2.5 py-1 flex items-center gap-1.5"
          >
            <Table className="w-3.5 h-3.5 text-slate-400" />
            {is2DFallback ? "3D Universe" : "2D Table Mode"}
          </button>
        </div>
      </div>

      {/* Main Graph Layout: Full available viewport width & responsive height */}
      <div className="flex flex-col lg:flex-row gap-5 items-stretch w-full">
        {/* Left: Canvas (flex-1 min-w-0 to use all available width) */}
        <div className="flex-1 min-w-0 relative glass-panel overflow-hidden flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px]">
          {/* Floating Search & Legend Bar */}
          <div className="absolute top-3 left-3 right-3 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pointer-events-none">
            {/* Search Input with Autocomplete */}
            <div className="relative pointer-events-auto w-full sm:w-72">
              <div className="flex items-center bg-[#07080C]/90 backdrop-blur-md border border-white/10 rounded-xl px-3 py-1.5 shadow-xl">
                <Search className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Search package (e.g. hoek, chalk)..."
                  value={searchQuery}
                  onChange={handleSearchChange}
                  className="bg-transparent border-none text-xs text-white placeholder-slate-500 focus:outline-none w-full font-mono"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-slate-500 hover:text-slate-300">
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Autocomplete Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-[#0B0D14] border border-white/10 rounded-xl max-h-52 overflow-y-auto shadow-2xl z-30">
                  {searchResults.map((pkg) => (
                    <div
                      key={pkg}
                      onClick={() => handleSelectPackage(pkg)}
                      className="px-3 py-2 text-xs font-mono text-slate-300 hover:bg-[#D4FF32]/20 hover:text-[#D4FF32] cursor-pointer border-b border-white/5 flex items-center justify-between"
                    >
                      <span>{pkg}</span>
                      <ArrowRight className="w-3 h-3 opacity-50" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Legend Overlay */}
            <div className="pointer-events-auto bg-[#07080C]/90 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300 flex items-center gap-3 shadow-xl">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#FF1A75]" /> Verified Vuln (6)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#D4FF32]" /> Structural Hub (≥18)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#475569]" /> Standard Package
              </span>
            </div>
          </div>

          {/* Interactive Highlight Control Pills (When node selected) */}
          {selectedPackage && !is2DFallback && (
            <div className="absolute top-14 left-3 z-10 flex items-center gap-1.5 bg-[#07080C]/90 backdrop-blur-md border border-white/10 p-1 rounded-lg text-[10px] font-mono shadow-xl">
              <span className="text-slate-400 px-1.5">Highlight:</span>
              <button
                onClick={() => setHighlightFilter("all")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  highlightFilter === "all" ? "bg-[#D4FF32]/20 text-[#D4FF32] font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                All Neighbors
              </button>
              <button
                onClick={() => setHighlightFilter("dependencies")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  highlightFilter === "dependencies" ? "bg-sky-500/20 text-sky-300 font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                Dependencies (Out)
              </button>
              <button
                onClick={() => setHighlightFilter("dependents")}
                className={`px-2 py-0.5 rounded transition-colors ${
                  highlightFilter === "dependents" ? "bg-[#FF1A75]/20 text-[#FF4D94] font-bold" : "text-slate-400 hover:text-white"
                }`}
              >
                Dependents (In)
              </button>
            </div>
          )}

          {/* Hover Tooltip Card */}
          {hoveredNode && (
            <div className="absolute bottom-12 left-4 z-20 pointer-events-none bg-[#090E1A]/95 backdrop-blur-md border border-cyan-500/40 p-2.5 rounded-xl text-xs font-mono shadow-2xl space-y-1 animate-fadeIn">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-sm">{hoveredNode.name}</span>
                {hoveredNode.is_pos && <span className="badge badge-threat text-[9px]">VULNERABLE</span>}
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-3">
                <span>In-Degree: <strong className="text-slate-200">{hoveredNode.in_deg}</strong></span>
                <span>PageRank: <strong className="text-cyan-400">{hoveredNode.pr.toFixed(5)}</strong></span>
              </div>
            </div>
          )}

          {/* 3D WebGL Canvas or 2D Tabular Fallback */}
          {is2DFallback ? (
            <div className="flex-1 overflow-auto p-4">
              <div className="text-xs font-mono text-slate-400 mb-2">
                2D Tabular Subgraph View • Showing top nodes and metrics
              </div>
              <table className="cyber-table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Status</th>
                    <th>In-Degree</th>
                    <th>Out-Degree</th>
                    <th>PageRank</th>
                    <th>Transitive Reach</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {graphData?.nodes.slice(0, 50).map((n) => (
                    <tr key={n.id} className={n.id === selectedPackage ? "bg-cyan-500/10" : ""}>
                      <td className="font-mono font-medium text-white">{n.name}</td>
                      <td>
                        <span className={`badge ${n.is_positive ? "badge-threat" : "badge-neutral"}`}>
                          {n.status}
                        </span>
                      </td>
                      <td className="font-mono text-slate-300">{n.in_degree}</td>
                      <td className="font-mono text-slate-300">{n.out_degree}</td>
                      <td className="font-mono text-slate-400">{n.pagerank.toFixed(5)}</td>
                      <td className="font-mono text-slate-300">{n.downstream_reach}</td>
                      <td>
                        <button
                          onClick={() => handleSelectPackage(n.id)}
                          className="text-[11px] font-mono text-cyan-400 hover:underline"
                        >
                          Inspect →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div ref={mountRef} className="flex-1 w-full h-full cursor-grab active:cursor-grabbing" />
          )}

          {/* Canvas Bottom Legend Bar */}
          <div className="bg-[#080D18] border-t border-white/5 px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
            <span>
              Orientation: <strong className="text-cyan-400">A -&gt; B</strong> denotes: Package A declares dependency on Package B.
            </span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-slate-500">Drag to rotate • Wheel to zoom • Click node to inspect</span>
              {selectedPackage && (
                <button
                  onClick={() => {
                    setSelectedPackage(null);
                    setHighlightFilter("all");
                  }}
                  className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-semibold"
                >
                  <RotateCcw className="w-3 h-3" /> Clear Selection
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right: Selected Node Intelligence Side Panel (bounded width) */}
        <div className="w-full lg:w-80 xl:w-96 2xl:w-[420px] shrink-0 glass-panel p-4 flex flex-col h-[650px] lg:h-[calc(100vh-230px)] min-h-[580px] max-h-[880px] overflow-y-auto space-y-4">
          <div className="border-b border-white/10 pb-2.5 flex items-center justify-between">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-cyan-400" />
              Node Intelligence
            </h3>
            {selectedPackage && (
              <span className="text-[10px] font-mono text-cyan-400 font-semibold uppercase">Active Node</span>
            )}
          </div>

          {packageDetail ? (
            <div className="space-y-4 text-xs">
              {/* Package Header Card */}
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="font-bold text-white text-base font-mono break-all">
                    {packageDetail.package_name}
                  </span>
                  <span
                    className={`badge shrink-0 ${
                      packageDetail.status === "MATCHED_VULNERABILITY" ? "badge-threat" : "badge-neutral"
                    }`}
                  >
                    {packageDetail.status}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-2">
                  <span>v{packageDetail.version}</span>
                  {packageDetail.is_scoped && <span className="text-violet-400">[Scoped]</span>}
                </div>
              </div>

              {/* Matched Advisories Spotlight (if positive) */}
              {packageDetail.advisories.length > 0 && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                  <div className="flex items-center gap-1.5 text-rose-300 font-mono font-bold text-[11px]">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                    MATCHED OSV ADVISORY
                  </div>
                  {packageDetail.advisories.map((adv) => (
                    <div key={adv.advisory_id} className="text-[11px] space-y-1">
                      <div className="font-mono font-bold text-rose-200">{adv.advisory_id}</div>
                      <div className="text-slate-200 leading-tight">{adv.summary}</div>
                      <div className="text-[10px] text-slate-400 font-mono">Aliases: {adv.aliases || "None"}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Centrality Metrics 2x2 Grid */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono font-semibold text-cyan-400 uppercase tracking-wide">
                  Topological Centrality
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="text-slate-400 text-[10px]">In-Degree (N_in)</div>
                    <div className="text-white text-sm font-bold mt-0.5">{packageDetail.metrics.in_degree_runtime}</div>
                    <div className="text-[9px] text-slate-500">Direct dependents</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="text-slate-400 text-[10px]">Out-Degree (N_out)</div>
                    <div className="text-white text-sm font-bold mt-0.5">{packageDetail.metrics.out_degree_runtime}</div>
                    <div className="text-[9px] text-slate-500">Declared deps</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="text-slate-400 text-[10px]">PageRank</div>
                    <div className="text-cyan-400 text-sm font-bold mt-0.5">{packageDetail.metrics.pagerank_runtime.toFixed(5)}</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/[0.02] border border-white/5">
                    <div className="text-slate-400 text-[10px]">Downstream Reach</div>
                    <div className="text-violet-400 text-sm font-bold mt-0.5">{packageDetail.metrics.downstream_reach_count}</div>
                  </div>
                </div>
              </div>

              {/* Multi-Model Prioritization Ranks */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono font-semibold text-violet-400 uppercase tracking-wide">
                  Model Prioritization Scores
                </div>
                <div className="space-y-1 font-mono text-[11px] bg-white/[0.01] p-2.5 rounded-lg border border-white/5">
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-slate-400">M1 (Vuln Severity):</span>
                    <span className="text-white font-bold">{packageDetail.scores.m1_score.toFixed(3)} (Rank #{packageDetail.scores.m1_rank})</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-slate-400">M5 (Graph Composite):</span>
                    <span className="text-white font-bold">{packageDetail.scores.m5_score.toFixed(3)} (Rank #{packageDetail.scores.m5_rank})</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/5">
                    <span className="text-slate-400">M6 (Gated Multiplier):</span>
                    <span className="text-white font-bold">{packageDetail.scores.m6_score.toFixed(3)} (Rank #{packageDetail.scores.m6_rank})</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">M7 (Additive Hybrid):</span>
                    <span className="text-cyan-400 font-bold">{packageDetail.scores.m7_score.toFixed(3)} (Rank #{packageDetail.scores.m7_rank})</span>
                  </div>
                </div>
              </div>

              {/* Direct Dependencies (Out-Edges) */}
              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <div className="text-[11px] font-mono text-cyan-400 font-semibold flex items-center justify-between">
                  <span>Declared Dependencies ({packageDetail.dependencies_count}):</span>
                  <span className="text-[10px] text-slate-500">Out-Edges</span>
                </div>
                <div className="max-h-24 overflow-y-auto space-y-1">
                  {packageDetail.dependencies.slice(0, 15).map((dep) => (
                    <div
                      key={dep}
                      onClick={() => handleSelectPackage(dep)}
                      className="px-2 py-1 rounded bg-white/[0.02] hover:bg-cyan-500/10 text-slate-300 hover:text-cyan-300 font-mono text-[10px] cursor-pointer flex items-center justify-between"
                    >
                      <span>→ {dep}</span>
                    </div>
                  ))}
                  {packageDetail.dependencies.length === 0 && (
                    <div className="text-[10px] text-slate-500 italic">No dependencies declared in runtime view.</div>
                  )}
                </div>
              </div>

              {/* Direct Dependents (In-Edges) */}
              <div className="space-y-1.5 pt-2 border-t border-white/5">
                <div className="text-[11px] font-mono text-violet-400 font-semibold flex items-center justify-between">
                  <span>Direct Dependents ({packageDetail.dependents_count}):</span>
                  <span className="text-[10px] text-slate-500">In-Edges</span>
                </div>
                <div className="max-h-24 overflow-y-auto space-y-1">
                  {packageDetail.dependents.slice(0, 15).map((dep) => (
                    <div
                      key={dep}
                      onClick={() => handleSelectPackage(dep)}
                      className="px-2 py-1 rounded bg-white/[0.02] hover:bg-violet-500/10 text-slate-300 hover:text-violet-300 font-mono text-[10px] cursor-pointer flex items-center justify-between"
                    >
                      <span>← {dep}</span>
                    </div>
                  ))}
                  {packageDetail.dependents.length === 0 && (
                    <div className="text-[10px] text-slate-500 italic">No direct dependents in runtime view.</div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 text-slate-500">
              <GitFork className="w-10 h-10 text-slate-600 mb-3" />
              <p className="text-xs font-mono">No package selected.</p>
              <p className="text-[11px] text-slate-600 mt-1">
                Click any sphere in the 3D scene or search a package to view complete supply chain intelligence.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
