import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  GraduationCap,
  Briefcase,
  Bot,
  ShieldAlert,
  Award,
  MapPin,
  Zap,
  CheckCircle2,
  Globe
} from 'lucide-react';
import { soundFX } from '../utils/sound';

export default function HeroThreeD() {
  const mountRef = useRef(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeNodeId, setActiveNodeId] = useState('education');
  const [isHovered, setIsHovered] = useState(false);

  // Aravinth's Verified Resume Highlights
  const nodes = [
    {
      id: 'education',
      shortLabel: 'CGPA 8.0',
      icon: GraduationCap,
      category: 'ACADEMICS',
      title: 'B.E. Computer Science & Engg',
      highlight: 'CGPA: 8.0 / 10 Strong Academic Standing',
      subtitle: 'Sree Sowdambika College of Engineering (2022–2026)',
      keyPoints: ['Core CS Fundamentals', 'OOP & Data Structures', 'Final Year Cohort'],
      color: 'from-cyan-500 to-blue-600',
      pillColor: 'border-cyan-500/40 text-cyan-300 bg-cyan-950/70',
      glow: 'rgba(6, 182, 212, 0.4)',
      orbitRadiusX: 185,
      orbitRadiusZ: 115,
      phaseOffset: 0,
    },
    {
      id: 'internship',
      shortLabel: 'MERN Intern',
      icon: Briefcase,
      category: 'INTERNSHIP',
      title: 'MERN Stack Developer Intern',
      highlight: 'Live Production Client Applications',
      subtitle: 'Innodha Technologies, Madurai (Sep–Nov 2026)',
      keyPoints: ['Responsive React Components', 'RESTful API Integration', 'MongoDB & Express'],
      color: 'from-emerald-500 to-teal-600',
      pillColor: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/70',
      glow: 'rgba(16, 185, 129, 0.4)',
      orbitRadiusX: 175,
      orbitRadiusZ: 110,
      phaseOffset: (Math.PI * 2) / 6,
    },
    {
      id: 'project-ai',
      shortLabel: 'iSafety AI',
      icon: Bot,
      category: 'PROJECT 01',
      title: 'iSafety Enterprise Platform',
      highlight: 'Gemini AI + Node.js + Flutter',
      subtitle: 'Permit-to-work automation & risk mitigation',
      keyPoints: ['Dynamic Hazard Analysis', 'Multi-tier Approvals', 'PostgreSQL Audit Store'],
      color: 'from-blue-500 to-indigo-600',
      pillColor: 'border-blue-500/40 text-blue-300 bg-blue-950/70',
      glow: 'rgba(59, 130, 246, 0.4)',
      orbitRadiusX: 190,
      orbitRadiusZ: 120,
      phaseOffset: (Math.PI * 4) / 6,
    },
    {
      id: 'project-iot',
      shortLabel: 'Accident Alert',
      icon: ShieldAlert,
      category: 'PROJECT 02',
      title: 'Smart Accident Detection System',
      highlight: 'Accelerometer + Gyroscope + GPS',
      subtitle: 'Instant emergency location email alerts',
      keyPoints: ['Real-time Collision Detection', 'GPS Coordinate Dispatch', 'Android & Java Core'],
      color: 'from-violet-500 to-purple-600',
      pillColor: 'border-violet-500/40 text-violet-300 bg-violet-950/70',
      glow: 'rgba(168, 85, 247, 0.4)',
      orbitRadiusX: 170,
      orbitRadiusZ: 105,
      phaseOffset: (Math.PI * 6) / 6,
    },
    {
      id: 'certifications',
      shortLabel: 'Full Stack Java',
      icon: Award,
      category: 'CREDENTIALS',
      title: 'Java Full Stack Certified',
      highlight: 'Besant Tech + ADJP (Grade A)',
      subtitle: 'Comprehensive Core/Adv Java, Spring Boot & React',
      keyPoints: ['NPTEL Web Technology (12-Wk)', 'ADJP Grade A Distinction', 'REST API Architecture'],
      color: 'from-amber-500 to-orange-600',
      pillColor: 'border-amber-500/40 text-amber-300 bg-amber-950/70',
      glow: 'rgba(245, 158, 11, 0.4)',
      orbitRadiusX: 195,
      orbitRadiusZ: 125,
      phaseOffset: (Math.PI * 8) / 6,
    },
    {
      id: 'location',
      shortLabel: 'Madurai, India',
      icon: MapPin,
      category: 'BASE LOCATION',
      title: 'Associate Software Developer',
      highlight: 'Madurai, Tamil Nadu, India',
      subtitle: 'Available for Remote & On-Site Opportunities',
      keyPoints: ['Immediate Joining Availability', 'Open to Relocation', 'Production-Ready MERN'],
      color: 'from-rose-500 to-pink-600',
      pillColor: 'border-rose-500/40 text-rose-300 bg-rose-950/70',
      glow: 'rgba(244, 63, 94, 0.4)',
      orbitRadiusX: 180,
      orbitRadiusZ: 112,
      phaseOffset: (Math.PI * 10) / 6,
    },
  ];

  const activeNode = nodes.find((n) => n.id === activeNodeId) || nodes[0];
  const ActiveIcon = activeNode.icon;

  // Orbit rotation loop
  useEffect(() => {
    let animId;
    let lastTime = performance.now();

    const loop = (currentTime) => {
      const dt = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      const speed = isHovered ? 0.12 : 0.35;
      setRotationAngle((prev) => (prev + dt * speed) % (Math.PI * 2));

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isHovered]);

  // Photorealistic NASA Blue Marble 3D Earth
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 450;
    const height = mount.clientHeight || 450;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, -0.15, 4.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Master Earth Group positioned slightly downward for upper HUD clearance
    const earthGroup = new THREE.Group();
    earthGroup.position.y = -0.52;
    // Earth's natural 23.4° axial tilt
    earthGroup.rotation.z = (23.4 * Math.PI) / 180;
    scene.add(earthGroup);

    // ==========================================
    // 2. AUTHENTIC NASA SATELLITE TEXTURES
    // ==========================================
    const textureLoader = new THREE.TextureLoader();
    
    // NASA Blue Marble Day Texture (Oceans, Continents, Ice, Vegetation)
    const dayMap = textureLoader.load('/earth_day.jpg');
    // Topographic mountain normal relief map
    const normalMap = textureLoader.load('/earth_normal.jpg');
    // Ocean specular reflectivity map
    const specularMap = textureLoader.load('/earth_specular.jpg');
    // Authentic NASA cloud map
    const cloudsMap = textureLoader.load('/earth_clouds.png');

    const earthRadius = 0.96;

    // Real Earth Mesh with high geometric resolution (64 segments)
    const earthGeo = new THREE.SphereGeometry(earthRadius, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: dayMap,
      normalMap: normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: specularMap,
      roughness: 0.65,
      metalness: 0.15,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // ==========================================
    // 3. REAL DRAPED CLOUD DECK (ATMOSPHERIC PARALLAX)
    // ==========================================
    const cloudsGeo = new THREE.SphereGeometry(earthRadius * 1.015, 64, 64);
    const cloudsMat = new THREE.MeshStandardMaterial({
      map: cloudsMap,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const cloudsMesh = new THREE.Mesh(cloudsGeo, cloudsMat);
    earthGroup.add(cloudsMesh);

    // ==========================================
    // 4. REAL ATMOSPHERIC RAYLEIGH LIMB GLOW
    // ==========================================
    const atmoGeo = new THREE.SphereGeometry(earthRadius * 1.07, 48, 48);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    earthGroup.add(atmoMesh);

    // Outer soft blue halo
    const haloGeo = new THREE.SphereGeometry(earthRadius * 1.18, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x0ea5e9,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.1,
      blending: THREE.AdditiveBlending,
    });
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    earthGroup.add(haloMesh);

    // ==========================================
    // 5. NATURAL SUNLIGHT & SOFT ILLUMINATION
    // ==========================================
    // Primary Sunlight shining from top-right
    const sunLight = new THREE.DirectionalLight(0xfff8eb, 2.8);
    sunLight.position.set(5, 3, 4);
    scene.add(sunLight);

    // Gentle bluish back-fill light for realistic Earth dark-side visibility
    const spaceFillLight = new THREE.DirectionalLight(0x0284c7, 0.7);
    spaceFillLight.position.set(-5, -2, -3);
    scene.add(spaceFillLight);

    const ambientLight = new THREE.AmbientLight(0x1e293b, 1.0);
    scene.add(ambientLight);

    // Subtle orbital ring
    const orbitRingGeo = new THREE.TorusGeometry(1.65, 0.005, 16, 80);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.25,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2.7;
    earthGroup.add(orbitRing);

    // ==========================================
    // 6. REAL-TIME ROTATION
    // ==========================================
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Earth rotation bringing continents into natural view
      earthMesh.rotation.y = elapsed * 0.16;
      // Clouds drift at their own atmospheric speed
      cloudsMesh.rotation.y = elapsed * 0.20;

      orbitRing.rotation.z = elapsed * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudsGeo.dispose();
      cloudsMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      dayMap.dispose();
      normalMap.dispose();
      specularMap.dispose();
      cloudsMap.dispose();
    };
  }, []);

  return (
    <div 
      className="relative w-full h-[520px] sm:h-[580px] lg:h-[640px] flex flex-col items-center justify-between select-none py-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >

      {/* 
        ========================================================================
        1. DEDICATED HOLOGRAPHIC DETAIL VIEWPORT (Projected into the upper space!)
        Clean, sharp, and perfectly readable in the starry open space.
        ========================================================================
      */}
      <div className="relative z-30 w-full max-w-[340px] sm:max-w-[370px] pt-1">
        <div 
          className="glass-panel-glow p-4 sm:p-5 rounded-3xl border border-cyan-400/60 bg-[#030712]/92 backdrop-blur-2xl text-left shadow-[0_0_35px_rgba(6,182,212,0.25)] transition-all duration-300 relative group"
        >
          {/* Subtle Corner Brackets for Clean High-Tech HUD Feel */}
          <span className="absolute top-2 left-2 w-2 h-2 border-t-2 border-l-2 border-cyan-400 opacity-80" />
          <span className="absolute top-2 right-2 w-2 h-2 border-t-2 border-r-2 border-cyan-400 opacity-80" />
          <span className="absolute bottom-2 left-2 w-2 h-2 border-b-2 border-l-2 border-cyan-400 opacity-80" />
          <span className="absolute bottom-2 right-2 w-2 h-2 border-b-2 border-r-2 border-cyan-400 opacity-80" />

          {/* Top category header */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-widest">
                {activeNode.category}
              </span>
            </div>
            <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${activeNode.color} p-[1px]`}>
              <div className="w-full h-full bg-[#030712] rounded-[7px] flex items-center justify-center">
                <ActiveIcon className="w-3.5 h-3.5 text-cyan-300" />
              </div>
            </div>
          </div>

          {/* Title */}
          <h4 className="text-sm sm:text-base font-bold text-white mt-2 leading-tight">
            {activeNode.title}
          </h4>

          {/* Highlight */}
          <div className="text-xs sm:text-sm font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400 mt-1">
            {activeNode.highlight}
          </div>

          {/* Subtitle */}
          <p className="text-[11px] text-slate-300 mt-1 leading-snug">
            {activeNode.subtitle}
          </p>

          {/* Key Bullet Points from Resume */}
          <ul className="mt-2.5 pt-2 border-t border-white/10 space-y-1">
            {activeNode.keyPoints.map((pt, i) => (
              <li key={i} className="flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono text-slate-300">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          {/* Bottom active telemetry status */}
          <div className="mt-2.5 pt-1.5 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-cyan-400" />
              NASA SATELLITE EARTH
            </span>
            <span className="text-cyan-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              ACTIVE
            </span>
          </div>
        </div>

        {/* Energy Projection Line down to Earth */}
        <div className="w-0.5 h-6 mx-auto bg-gradient-to-b from-cyan-400/60 to-transparent" />
      </div>

      {/* 
        ========================================================================
        2. REAL PHOTOREALISTIC NASA BLUE MARBLE EARTH GLOBE
        Sitting right below the upper viewport with real mountains, oceans & clouds!
        ========================================================================
      */}
      <div className="relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
        {/* Three.js 3D Earth Canvas */}
        <div ref={mountRef} className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center" />

        {/* 
          ========================================================================
          3. SCATTERED ORBITING COMPACT RESUME NODES
          Hovering any of these projects its full details into the upper space above!
          ========================================================================
        */}
        {nodes.map((node) => {
          const angle = rotationAngle + node.phaseOffset;

          // 3D elliptical orbit coordinates around Earth
          const x = Math.cos(angle) * node.orbitRadiusX;
          const z = Math.sin(angle) * node.orbitRadiusZ;
          const y = Math.sin(angle) * 32 - 15;

          // Depth scaling
          const depthNorm = (z + node.orbitRadiusZ) / (node.orbitRadiusZ * 2);
          const scale = 0.82 + depthNorm * 0.25;
          const opacity = 0.45 + depthNorm * 0.55;
          const zIndex = Math.round(depthNorm * 25);

          const isNodeActive = activeNodeId === node.id;
          const NodeIcon = node.icon;

          return (
            <div
              key={node.id}
              onClick={() => {
                soundFX.playClick();
                setActiveNodeId(node.id);
              }}
              onMouseEnter={() => {
                soundFX.playHover();
                setActiveNodeId(node.id);
              }}
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z}px) scale(${isNodeActive ? 1.15 : scale})`,
                opacity: isNodeActive ? 1 : opacity,
                zIndex: isNodeActive ? 40 : zIndex,
              }}
              className="absolute transition-transform duration-150 cursor-pointer"
            >
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-mono transition-all backdrop-blur-md ${
                  node.pillColor
                } ${
                  isNodeActive
                    ? 'border-cyan-400 text-white bg-cyan-500/25 shadow-[0_0_20px_#00f0ff] scale-110 font-bold'
                    : 'hover:border-cyan-400 hover:text-white hover:scale-105'
                }`}
              >
                <div className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isNodeActive ? 'bg-cyan-300' : 'bg-cyan-500'}`} />
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${isNodeActive ? 'bg-cyan-300' : 'bg-cyan-400'}`} />
                </div>
                <NodeIcon className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">{node.shortLabel}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Orbit Helper Pill */}
      <div className="text-center pointer-events-none pt-1">
        <span className="text-[10px] font-mono text-slate-400 glass-panel px-3.5 py-1 rounded-full border border-white/10">
          🌍 REAL NASA EARTH // HOVER ANY NODE TO PROJECT DETAILS
        </span>
      </div>

    </div>
  );
}
