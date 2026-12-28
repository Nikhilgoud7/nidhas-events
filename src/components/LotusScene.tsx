import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Float } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Create a single sculpted 3D lotus petal from a symmetrical Bezier curve.
 * Mirrors the graceful teardrop-arch petals in NIDHAS_Profile.pdf p.1.
 */
function createPetalGeometry(
  length: number,
  width: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(
    -width * 0.62,
    length * 0.28,
    -width * 0.56,
    length * 0.72,
    0,
    length,
  );
  shape.bezierCurveTo(
    width * 0.56,
    length * 0.72,
    width * 0.62,
    length * 0.28,
    0,
    0,
  );

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.55,
    bevelSize: width * 0.06,
    bevelSegments: 5,
    curveSegments: 28,
  });
  geo.translate(0, 0, -depth / 2);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Create the thin outer outline rim of each petal for high-craft gold filigree look.
 */
function createPetalOutlineGeometry(
  length: number,
  width: number,
  tubeRadius: number,
): THREE.TubeGeometry {
  const points: THREE.Vector3[] = [];
  const leftCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-width * 0.62, length * 0.28, 0),
    new THREE.Vector3(-width * 0.56, length * 0.72, 0),
    new THREE.Vector3(0, length, 0),
  );
  const rightCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(0, length, 0),
    new THREE.Vector3(width * 0.56, length * 0.72, 0),
    new THREE.Vector3(width * 0.62, length * 0.28, 0),
    new THREE.Vector3(0, 0, 0),
  );
  points.push(...leftCurve.getPoints(24), ...rightCurve.getPoints(24).slice(1));
  const path = new THREE.CatmullRomCurve3(points, true);
  return new THREE.TubeGeometry(path, 52, tubeRadius, 8, true);
}

interface MedallionProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
}

const GoldLotusMedallion: React.FC<MedallionProps> = ({
  pointerRef,
  scrollProgressRef,
  isMobile,
}) => {
  const medallionRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const innerDotsRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Sculpted geometries (memoized once, disposed on unmount)
  const geometries = useMemo(() => {
    const centerFill = createPetalGeometry(1.48, 0.58, 0.05);
    const centerRim = createPetalOutlineGeometry(1.49, 0.59, 0.032);

    const innerFill = createPetalGeometry(1.36, 0.52, 0.042);
    const innerRim = createPetalOutlineGeometry(1.37, 0.53, 0.029);

    const outerFill = createPetalGeometry(1.26, 0.5, 0.036);
    const outerRim = createPetalOutlineGeometry(1.27, 0.51, 0.027);

    // Gentle upward curved cradle arc beneath lotus (matches PDF emblem)
    const cradleCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.98, -0.78, 0.04),
      new THREE.Vector3(0, -1.06, 0.04),
      new THREE.Vector3(0.98, -0.78, 0.04),
    );
    const cradleGeo = new THREE.TubeGeometry(cradleCurve, 40, 0.042, 12, false);

    // Subtle floating golden dust motes
    const particleCount = isMobile ? 28 : 54;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.4 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = Math.sin(theta) * r * 0.85;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    return {
      centerFill,
      centerRim,
      innerFill,
      innerRim,
      outerFill,
      outerRim,
      cradleGeo,
      dustGeo,
    };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  // Populate the inner dashed/dotted ring with 56 precision gold spheres
  const dotCount = 56;
  useEffect(() => {
    if (!innerDotsRef.current) return;
    const dummy = new THREE.Object3D();
    const radius = 1.9;
    for (let i = 0; i < dotCount; i++) {
      const angle = (i / dotCount) * Math.PI * 2;
      dummy.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.03);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      innerDotsRef.current.setMatrixAt(i, dummy.matrix);
    }
    innerDotsRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  // Materials — warm burnished antique gold + translucent champagne enamel
  const goldSolid = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#C29E4F',
        metalness: 0.92,
        roughness: 0.24,
        clearcoat: 0.35,
        clearcoatRoughness: 0.22,
        reflectivity: 0.9,
      }),
    [],
  );

  const goldRimDark = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#A58237',
        metalness: 0.9,
        roughness: 0.32,
        clearcoat: 0.2,
      }),
    [],
  );

  const petalEnamel = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: '#E7D5A7',
        metalness: 0.42,
        roughness: 0.28,
        opacity: 0.88,
        transparent: true,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        sheen: 0.35,
        sheenColor: new THREE.Color('#FFF4D6'),
        envMapIntensity: 1.25,
      }),
    [],
  );

  const burgundyBacking = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#5B1533',
        metalness: 0.25,
        roughness: 0.65,
        transparent: true,
        opacity: 0.07,
        side: THREE.DoubleSide,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      goldSolid.dispose();
      goldRimDark.dispose();
      petalEnamel.dispose();
      burgundyBacking.dispose();
    };
  }, [goldSolid, goldRimDark, petalEnamel, burgundyBacking]);

  // Smooth slow sculptural rotation + pointer parallax + scroll choreography
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const scroll = scrollProgressRef.current;

    if (medallionRef.current) {
      // Gentle editorial breathing oscillation + subtle scroll-driven turn
      const targetRotY =
        Math.sin(t * 0.32) * 0.22 +
        pointerRef.current.x * 0.34 +
        scroll * Math.PI * 0.55;
      const targetRotX =
        Math.cos(t * 0.24) * 0.08 -
        pointerRef.current.y * 0.22 +
        scroll * 0.18;
      const targetZ = -scroll * 0.7;

      medallionRef.current.rotation.y = THREE.MathUtils.lerp(
        medallionRef.current.rotation.y,
        targetRotY,
        dt * 3.2,
      );
      medallionRef.current.rotation.x = THREE.MathUtils.lerp(
        medallionRef.current.rotation.x,
        targetRotX,
        dt * 3.2,
      );
      medallionRef.current.rotation.z = THREE.MathUtils.lerp(
        medallionRef.current.rotation.z,
        Math.sin(t * 0.18) * 0.035,
        dt * 2,
      );
      medallionRef.current.position.z = THREE.MathUtils.lerp(
        medallionRef.current.position.z,
        targetZ,
        dt * 3,
      );
    }

    if (haloRef.current) {
      haloRef.current.rotation.z = t * 0.04;
      haloRef.current.rotation.x = 0.22 + pointerRef.current.y * 0.08;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.z = -t * 0.02;
      particlesRef.current.rotation.y = pointerRef.current.x * 0.08;
    }
  });

  // Base origin of the lotus petals inside the medallion
  const lotusBaseY = -0.34;

  return (
    <group>
      {/* Subtle tilted architectural halo ring floating in background depth */}
      <mesh ref={haloRef} position={[0, 0, -0.75]} material={goldRimDark}>
        <torusGeometry args={[2.58, 0.012, 12, 96]} />
      </mesh>

      {/* Delicate floating warm gold dust */}
      <points ref={particlesRef} geometry={geometries.dustGeo}>
        <pointsMaterial
          color="#B59449"
          size={isMobile ? 0.032 : 0.028}
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <Float
        speed={1.35}
        rotationIntensity={0.08}
        floatIntensity={0.18}
        floatingRange={[-0.08, 0.08]}
      >
        <group ref={medallionRef}>
          {/* Subtle recessed warm-tinted coin backplane for architectural presence */}
          <mesh position={[0, 0, -0.09]} material={burgundyBacking}>
            <circleGeometry args={[2.08, 72]} />
          </mesh>

          {/* Outer primary sculpted burnished gold ring */}
          <mesh material={goldSolid}>
            <torusGeometry args={[2.16, 0.085, 28, 120]} />
          </mesh>

          {/* Outer delicate raised bevel rim accent */}
          <mesh position={[0, 0, 0.06]} material={goldRimDark}>
            <torusGeometry args={[2.16, 0.026, 16, 120]} />
          </mesh>
          <mesh position={[0, 0, -0.06]} material={goldRimDark}>
            <torusGeometry args={[2.16, 0.026, 16, 120]} />
          </mesh>

          {/* Inner concentric dotted/beaded ring (56 gold beads) */}
          <instancedMesh
            ref={innerDotsRef}
            args={[undefined, undefined, dotCount]}
            material={goldSolid}
          >
            <sphereGeometry args={[0.026, 12, 12]} />
          </instancedMesh>

          {/* Centered top jewel / bindi sphere */}
          <mesh position={[0, 1.56, 0.06]} material={goldSolid}>
            <sphereGeometry args={[0.092, 24, 24]} />
          </mesh>

          {/* Five-petal sculpted 3D lotus */}
          <group position={[0, lotusBaseY, 0.02]}>
            {/* Outer left petal */}
            <group rotation={[0, 0, 1.12]} position={[0, 0, -0.04]}>
              <mesh geometry={geometries.outerFill} material={petalEnamel} />
              <mesh geometry={geometries.outerRim} material={goldSolid} />
            </group>
            {/* Outer right petal */}
            <group rotation={[0, 0, -1.12]} position={[0, 0, -0.04]}>
              <mesh geometry={geometries.outerFill} material={petalEnamel} />
              <mesh geometry={geometries.outerRim} material={goldSolid} />
            </group>

            {/* Inner left petal */}
            <group rotation={[0, 0, 0.56]} position={[0, 0, 0.02]}>
              <mesh geometry={geometries.innerFill} material={petalEnamel} />
              <mesh geometry={geometries.innerRim} material={goldSolid} />
            </group>
            {/* Inner right petal */}
            <group rotation={[0, 0, -0.56]} position={[0, 0, 0.02]}>
              <mesh geometry={geometries.innerFill} material={petalEnamel} />
              <mesh geometry={geometries.innerRim} material={goldSolid} />
            </group>

            {/* Center upright petal */}
            <group position={[0, 0, 0.09]}>
              <mesh geometry={geometries.centerFill} material={petalEnamel} />
              <mesh geometry={geometries.centerRim} material={goldSolid} />
            </group>
          </group>

          {/* Gentle curved cradle arc beneath lotus */}
          <mesh geometry={geometries.cradleGeo} material={goldSolid} />
        </group>
      </Float>
    </group>
  );
};

interface LotusSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isMobile: boolean;
  onContextLost?: () => void;
  fallback: React.ReactNode;
}

export const LotusScene: React.FC<LotusSceneProps> = ({
  scrollProgressRef,
  isMobile,
  onContextLost,
  fallback,
}) => {
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.35] : [1, 1.8]}
      camera={{ position: [0, 0, 6.4], fov: 42, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      fallback={fallback}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          'webglcontextlost',
          (event) => {
            event.preventDefault();
            onContextLost?.();
          },
          false,
        );
      }}
      aria-label="Interactive 3D burnished gold lotus medallion emblem for NIDHAS Events"
      role="img"
    >
      {/* Warm architectural editorial lighting (zero neon, zero external HDR downloads) */}
      <ambientLight intensity={0.45} color="#FFF8EC" />
      <directionalLight
        position={[5, 6, 6]}
        intensity={2.4}
        color="#FFF3D6"
      />
      <directionalLight
        position={[-6, -2, 4]}
        intensity={0.95}
        color="#F0D4DE"
      />
      <pointLight position={[0, -4, 3]} intensity={1.1} color="#E6C575" distance={14} />

      {/* Procedural studio lightformers for authentic brushed gold reflections */}
      <Environment resolution={isMobile ? 128 : 256} frames={1}>
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#FFF3D1"
          position={[0, 5, 4]}
          rotation={[Math.PI / 3, 0, 0]}
          scale={12}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#F7EFE0"
          position={[7, 2, 3]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[10, 12, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#C9A24B"
          position={[-7, -1, 2]}
          rotation={[0, Math.PI / 2.4, 0]}
          scale={[8, 10, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#5B1533"
          position={[0, -6, -2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
      </Environment>

      <GoldLotusMedallion
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        isMobile={isMobile}
      />
    </Canvas>
  );
};
