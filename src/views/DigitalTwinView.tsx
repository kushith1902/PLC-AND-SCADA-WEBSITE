import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Activity } from 'lucide-react';
import { TelemetryData } from '../types/scada';

interface DigitalTwinViewProps {
  telemetry: TelemetryData;
}

export const DigitalTwinView: React.FC<DigitalTwinViewProps> = ({ telemetry }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'solid' | 'thermal' | 'vibration'>('solid');
  const [exploded, setExploded] = useState<boolean>(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. Scene & Camera Setup
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0F172A);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(25, 18, 30);
    camera.lookAt(0, 4, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);

    // 2. Lighting (Authentic Industrial Workshop Directional Lighting)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 1.2);
    dirLight1.position.set(20, 40, 20);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x94a3b8, 0.8);
    dirLight2.position.set(-20, -10, -20);
    scene.add(dirLight2);

    // Grid Floor
    const gridHelper = new THREE.GridHelper(60, 30, 0x0284c7, 0x334155);
    scene.add(gridHelper);

    // 3. 3D Model Meshes (Steam Turbine Assembly, Boiler, Generator)
    const plantGroup = new THREE.Group();

    // Turbine Casing
    const turbineMat = new THREE.MeshStandardMaterial({
      color: viewMode === 'thermal' ? 0xef4444 : viewMode === 'vibration' ? 0xa855f7 : 0x0284c7,
      metalness: 0.7,
      roughness: 0.3,
      wireframe: viewMode === 'vibration'
    });

    const turbineGeo = new THREE.CylinderGeometry(3, 4.5, 12, 32);
    const turbineMesh = new THREE.Mesh(turbineGeo, turbineMat);
    turbineMesh.rotation.z = Math.PI / 2;
    turbineMesh.position.set(0, 5, 0);
    plantGroup.add(turbineMesh);

    // Rotor Shaft
    const shaftGeo = new THREE.CylinderGeometry(0.8, 0.8, 20, 16);
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.9, roughness: 0.1 });
    const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
    shaftMesh.rotation.z = Math.PI / 2;
    shaftMesh.position.set(0, 5, 0);
    plantGroup.add(shaftMesh);

    // Generator Housing
    const genGeo = new THREE.BoxGeometry(6, 6, 8);
    const genMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, metalness: 0.5, roughness: 0.4 });
    const genMesh = new THREE.Mesh(genGeo, genMat);
    genMesh.position.set(12, 5, 0);
    plantGroup.add(genMesh);

    // Boiler Tower
    const boilerGeo = new THREE.BoxGeometry(8, 18, 8);
    const boilerMat = new THREE.MeshStandardMaterial({
      color: viewMode === 'thermal' ? 0xd97706 : 0x334155,
      metalness: 0.3,
      roughness: 0.7
    });
    const boilerMesh = new THREE.Mesh(boilerGeo, boilerMat);
    boilerMesh.position.set(-16, 9, 0);
    plantGroup.add(boilerMesh);

    scene.add(plantGroup);

    // 4. Animation Loop using performance.now() (Fixes THREE.Clock deprecation warning)
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) / 1000;

      // Shaft rotation if turbine is running
      if (!telemetry.turbine_trip) {
        shaftMesh.rotation.x = elapsedTime * 8;
      }

      // Vibration harmonic oscillation
      if (viewMode === 'vibration') {
        turbineMesh.position.y = 5 + Math.sin(elapsedTime * 40) * (telemetry.turbine_vibration * 0.05);
      } else {
        turbineMesh.position.y = 5;
      }

      // Exploded View offset
      const targetExplodeOffset = exploded ? 4 : 0;
      genMesh.position.x += (12 + targetExplodeOffset - genMesh.position.x) * 0.1;
      boilerMesh.position.x += (-16 - targetExplodeOffset - boilerMesh.position.x) * 0.1;

      // Slow orbit rotation
      plantGroup.rotation.y = elapsedTime * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [viewMode, exploded, telemetry.turbine_vibration, telemetry.turbine_trip]);

  return (
    <div className="space-y-6 pb-12">
      {/* Top Toolbar */}
      <div className="industrial-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center space-x-2">
            <Box className="w-5 h-5 text-sky-400" />
            <span>3D DIGITAL TWIN PLANT VISUALIZATION</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time WebGL Renderer | Synchronized Telemetry Shaders | Exploded View Diagnostic
          </p>
        </div>

        {/* View Mode & Exploded Controls */}
        <div className="flex items-center space-x-3">
          <div className="bg-slate-900 p-1 rounded-lg border border-slate-700 flex items-center space-x-1">
            <button
              onClick={() => setViewMode('solid')}
              className={`px-3 py-1 rounded text-xs font-bold transition ${
                viewMode === 'solid' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Standard 3D
            </button>
            <button
              onClick={() => setViewMode('thermal')}
              className={`px-3 py-1 rounded text-xs font-bold transition ${
                viewMode === 'thermal' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Thermal Heatmap
            </button>
            <button
              onClick={() => setViewMode('vibration')}
              className={`px-3 py-1 rounded text-xs font-bold transition ${
                viewMode === 'vibration' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Vibration Wireframe
            </button>
          </div>

          <button
            onClick={() => setExploded(!exploded)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
              exploded
                ? 'bg-purple-600 text-white border-purple-400'
                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            {exploded ? 'Collapse Assembly' : 'Exploded View'}
          </button>
        </div>
      </div>

      {/* Main 3D WebGL Canvas Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 industrial-card overflow-hidden relative min-h-[480px]">
          <div ref={mountRef} className="w-full h-[480px] cursor-grab active:cursor-grabbing" />
          
          {/* Overlay Diagnostics HUD */}
          <div className="absolute bottom-4 left-4 bg-slate-900/90 backdrop-blur-sm p-3 rounded-lg border border-slate-700 text-xs font-mono text-slate-300 space-y-1 shadow-lg">
            <p className="text-sky-400 font-bold">DIGITAL TWIN TELEMETRY HUD</p>
            <p>Turbine Speed: <span className="text-white font-bold">{telemetry.turbine_rpm} RPM</span></p>
            <p>Radial Vibration: <span className="text-purple-400 font-bold">{telemetry.turbine_vibration} mm/s</span></p>
            <p>Boiler Temperature: <span className="text-amber-400 font-bold">{telemetry.boiler_temp} °C</span></p>
          </div>
        </div>

        {/* Selected Asset Inspection Card */}
        <div className="industrial-card p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Activity className="w-4 h-4 text-sky-400" />
            <span>Digital Twin Inspector</span>
          </h3>

          <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-xs space-y-1.5">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Inspected Assembly</span>
            <p className="text-sm font-bold text-slate-100">Steam Turbine Assembly</p>
            <p className="text-slate-400 text-[11px]">Asset Code: <span className="text-sky-400 font-mono font-bold">TRB-01</span></p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Mesh Sync:</span>
              <span className="text-emerald-400 font-bold font-mono">0.5s Realtime</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Bearing Temperature:</span>
              <span className="text-amber-400 font-bold font-mono">{telemetry.turbine_bearing_temp} °C</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Radial Vibration:</span>
              <span className="text-purple-400 font-bold font-mono">{telemetry.turbine_vibration} mm/s</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-slate-800">
              <span className="text-slate-400">Predictive RUL:</span>
              <span className="text-sky-400 font-bold font-mono">1840 Hours</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-[11px] text-slate-300">
            <p className="font-bold text-sky-400">Student / Fresher Project Note</p>
            <p className="mt-1 text-slate-400">
              The 3D Digital Twin synchronizes WebGL mesh matrices with physical telemetry parameters for real-time visualization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
