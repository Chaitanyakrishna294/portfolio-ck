import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Low-poly folded paper plane morph vertices
const foldedVertices = [
  0, 0, 0.45,         // Nose (0)
  -0.35, 0.08, -0.3,  // Left Wing Tip (1)
  -0.04, -0.06, -0.3, // Left Keel Fold (2)
  
  0, 0, 0.45,         // Nose (0)
  0.04, -0.06, -0.3,  // Right Keel Fold (3)
  0.35, 0.08, -0.3,   // Right Wing Tip (4)
  
  0, 0, 0.45,         // Nose (0)
  -0.04, -0.06, -0.3, // Left Keel Fold (2)
  0, 0, -0.35,        // Tail Center Fold (5)
  
  0, 0, 0.45,         // Nose (0)
  0, 0, -0.35,        // Tail Center Fold (5)
  0.04, -0.06, -0.3,  // Right Keel Fold (3)
];

const flatVertices = [
  0, 0, 0.45,         // Nose (0)
  -0.45, 0, -0.3,     // Left Wing Tip (1)
  -0.12, 0, -0.3,     // Left Keel Fold (2)
  
  0, 0, 0.45,         // Nose (0)
  0.12, 0, -0.3,      // Right Keel Fold (3)
  0.45, 0, -0.3,      // Right Wing Tip (4)
  
  0, 0, 0.45,         // Nose (0)
  -0.12, 0, -0.3,     // Left Keel Fold (2)
  0, 0, -0.35,        // Tail Center Fold (5)
  
  0, 0, 0.45,         // Nose (0)
  0, 0, -0.35,        // Tail Center Fold (5)
  0.12, 0, -0.3,      // Right Keel Fold (3)
];

// Helper to interpolate between flat sheet and folded plane
function getInterpolatedVertices(progress: number) {
  const result = new Float32Array(foldedVertices.length);
  for (let i = 0; i < foldedVertices.length; i++) {
    result[i] = THREE.MathUtils.lerp(flatVertices[i], foldedVertices[i], progress);
  }
  return result;
}

// ────────────────────────────────────────────────────────
// NEW CONTINUOUS SCROLL TRAJECTORY SPLINE SYSTEM
// ────────────────────────────────────────────────────────
function getTargetPositionFromControllers(scroll: number, w: number, h: number) {
  if (scroll <= 0.15) {
    // Scene 1: Hero Takeoff (scroll 0.0 to 0.15)
    // Plane unfolds, rises from cloud layer, and positions near top-right heading
    const u = scroll / 0.15;
    const p0 = new THREE.Vector3(w * 0.28, h * 0.35, -1.5); // Behind cloud
    const p1 = new THREE.Vector3(w * 0.22, h * 0.4, 0.0);   // Takeoff rise
    const p2 = new THREE.Vector3(w * 0.22, h * 0.2, 0.0);   // Loop handover point
    
    const pos = new THREE.Vector3();
    pos.x = (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x;
    pos.y = (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y;
    pos.z = (1 - u) * (1 - u) * p0.z + 2 * (1 - u) * u * p1.z + u * u * p2.z;
    return pos;
  }
  else if (scroll <= 0.40) {
    // Scene 2: Loop-de-loop into About Section (scroll 0.15 to 0.40)
    // Perform a full 360 vertical loop, diving down, looping up, and leveling out left
    const u = (scroll - 0.15) / 0.25;
    const angle = u * Math.PI * 2;
    
    const x = w * 0.22 - u * w * 0.45 + Math.sin(angle) * w * 0.15;
    const y = h * 0.2 - u * h * 0.3 + (1 - Math.cos(angle)) * h * 0.35;
    const z = Math.sin(angle) * 0.2;
    return new THREE.Vector3(x, y, z);
  }
  else if (scroll <= 0.70) {
    // Scene 3: Weaving Slalom through Projects Section (scroll 0.40 to 0.70)
    // Weaves left & right above cards as a flying text highlighter, drafting vapor trail
    const u = (scroll - 0.40) / 0.30;
    
    const x = -w * 0.23 + u * w * 0.48 + Math.sin(u * Math.PI * 2) * w * 0.3;
    const y = -h * 0.1 - u * h * 0.15;
    const z = 0.1 + Math.sin(u * Math.PI * 2) * 0.15;
    return new THREE.Vector3(x, y, z);
  }
  else if (scroll <= 0.90) {
    // Scene 4: Technologies Spiral Corkscrew (scroll 0.70 to 0.90)
    // Corkscrew slide down-screen, spinning along its forward path to dodge cards
    const u = (scroll - 0.70) / 0.20;
    
    const x = w * 0.25 - u * w * 0.8 + Math.sin(u * Math.PI * 2) * w * 0.25;
    const y = -h * 0.25 - u * h * 0.05 + (Math.cos(u * Math.PI * 2) - 1) * h * 0.15;
    const z = -0.1 + Math.sin(u * Math.PI * 2) * 0.15;
    return new THREE.Vector3(x, y, z);
  }
  else {
    // Scene 5: Landing Approach Handover (scroll 0.90 to 1.0)
    // Handover smoothly into the start of the landing approach
    const u = (scroll - 0.90) / 0.10;
    const p0 = new THREE.Vector3(-w * 0.55, -h * 0.3, -0.1);
    const p1 = new THREE.Vector3(-w * 0.8, -h * 0.28, -0.3); // Landing start coordinate
    return p0.clone().lerp(p1, u);
  }
}

interface CharacterPlaneProps {
  scrollPercent: number;
  phase: 'TAKEOFF' | 'EXPLORE' | 'DISCOVER' | 'SHOWCASE' | 'LAND' | 'MESSAGE';
  setPhase: (phase: 'TAKEOFF' | 'EXPLORE' | 'DISCOVER' | 'SHOWCASE' | 'LAND' | 'MESSAGE') => void;
}

function CharacterPlane({ scrollPercent, phase, setPhase }: CharacterPlaneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const geomRef = useRef<THREE.BufferGeometry>(null);

  // Twin Vapor Trail Refs
  const leftTrailGeoRef = useRef<THREE.BufferGeometry>(null);
  const rightTrailGeoRef = useRef<THREE.BufferGeometry>(null);
  const leftHistory = useRef<THREE.Vector3[]>([]);
  const rightHistory = useRef<THREE.Vector3[]>([]);

  // Physics Steering parameters
  const velocity = useRef(new THREE.Vector3(0, 0, 0));
  const unfoldProgress = useRef(0);
  const takeoffTime = useRef(0);
  const lastScrollY = useRef(0);
  const lastInteractionTime = useRef(Date.now());
  const loopProgress = useRef(-1); // -1 means not looping
  const cursorTarget = useRef<THREE.Vector3 | null>(null);

  // Landing sequence animations (Hybrid timeline)
  const landingTime = useRef(0);
  const landingOffset = useRef(new THREE.Vector3(0, 0, 0));
  const messageSent = useRef(false);

  const { viewport } = useThree();
  const w = viewport.width;
  const h = viewport.height;

  // Setup dual vapor trail buffers
  const trailLength = 28;
  const { trailPositions, trailColors } = useMemo(() => {
    const pos = new Float32Array(trailLength * 3);
    const col = new Float32Array(trailLength * 4);
    for (let i = 0; i < trailLength; i++) {
      const alpha = Math.max(0, 0.22 * (1 - i / trailLength));
      col[i * 4] = 0.08;     // R
      col[i * 4 + 1] = 0.59; // G
      col[i * 4 + 2] = 0.96; // B
      col[i * 4 + 3] = alpha;// A
    }
    return { trailPositions: pos, trailColors: col };
  }, []);

  // Listen to global events for character interactivity
  useEffect(() => {
    const handleSendMessage = () => {
      setPhase('MESSAGE');
      takeoffTime.current = 0;
      messageSent.current = true;
    };
    
    const handleContactHover = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail && customEvent.detail.hovered) {
        cursorTarget.current = new THREE.Vector3(customEvent.detail.x * 1.5, customEvent.detail.y * 1.5, 0.5);
      } else {
        cursorTarget.current = null;
      }
    };

    window.addEventListener('portfolio-send-message', handleSendMessage);
    window.addEventListener('contact-hover', handleContactHover);
    return () => {
      window.removeEventListener('portfolio-send-message', handleSendMessage);
      window.removeEventListener('contact-hover', handleContactHover);
    };
  }, [setPhase]);

  // Set up double-click easter egg loop-de-loop
  useEffect(() => {
    const handleDoubleClick = () => {
      if (loopProgress.current === -1 && phase !== 'TAKEOFF' && phase !== 'MESSAGE') {
        loopProgress.current = 0;
      }
    };
    window.addEventListener('dblclick', handleDoubleClick);
    return () => window.removeEventListener('dblclick', handleDoubleClick);
  }, [phase]);

  useFrame((state, delta) => {
    if (!groupRef.current || !meshRef.current || !geomRef.current) return;

    const time = state.clock.getElapsedTime();
    const scrollPercentClamped = Math.min(0.96, scrollPercent);

    // Reset messageSent flag if user scrolls back up
    if (messageSent.current && scrollPercentClamped < 0.85) {
      messageSent.current = false;
      if (meshRef.current) {
        const mat = meshRef.current.material as THREE.MeshStandardMaterial;
        mat.opacity = 1;
      }
    }

    // Detect user scrolling to reset idle timer
    if (Math.abs(window.scrollY - lastScrollY.current) > 2) {
      lastInteractionTime.current = Date.now();
      lastScrollY.current = window.scrollY;
      if (phase === 'LAND' && scrollPercentClamped < 0.90) {
        setPhase('EXPLORE');
        landingTime.current = 0;
      }
    }

    // ────────────────────────────────────────────────────────
    // 1. STATE MACHINE & STEERING PHYSICS
    // ────────────────────────────────────────────────────────
    if (phase === 'TAKEOFF') {
      takeoffTime.current += delta;
      
      if (takeoffTime.current < 1.0) {
        // Step A: Sit on ground behind a cloud flat & vibrate slightly
        unfoldProgress.current = 0;
        const startPos = getTargetPositionFromControllers(0, w, h);
        groupRef.current.position.set(startPos.x, startPos.y, -1.5);
        groupRef.current.position.y += Math.sin(time * 60) * 0.005; // vibration
        groupRef.current.position.x += Math.cos(time * 50) * 0.003;
        groupRef.current.rotation.set(0, Math.PI / 6, 0);
      } 
      else if (takeoffTime.current < 2.0) {
        // Step B: Unfold wings smoothly & emerge
        const t = (takeoffTime.current - 1.0);
        unfoldProgress.current = THREE.MathUtils.lerp(0, 1, t);
        const startPos = getTargetPositionFromControllers(0, w, h);
        groupRef.current.position.set(
          startPos.x,
          startPos.y,
          THREE.MathUtils.lerp(-1.5, startPos.z, t)
        );
        groupRef.current.rotation.set(0, Math.PI / 6, 0);
      } 
      else if (takeoffTime.current < 3.2) {
        // Step C: Lift off, hover, and prepare launch
        const t = (takeoffTime.current - 2.0) / 1.2;
        unfoldProgress.current = 1;
        const startPos = getTargetPositionFromControllers(0, w, h);
        groupRef.current.position.copy(startPos);
        groupRef.current.position.y += Math.sin(t * Math.PI) * 0.25; // hop
        groupRef.current.rotation.set(-0.25, Math.PI / 6, 0);
      } 
      else {
        setPhase('EXPLORE');
        lastInteractionTime.current = Date.now();
      }

      // Update morph geometry vertices
      const posAttr = geomRef.current.attributes.position as THREE.BufferAttribute;
      const currentVerts = getInterpolatedVertices(unfoldProgress.current);
      posAttr.copyArray(currentVerts);
      posAttr.needsUpdate = true;
      geomRef.current.computeVertexNormals();
    }
    else if (phase === 'MESSAGE') {
      // SUCCESS SENT ANIMATION (Fly up off the envelope into the sky)
      takeoffTime.current += delta;
      unfoldProgress.current = 1;

      if (takeoffTime.current < 0.6) {
        const t = takeoffTime.current / 0.6;
        groupRef.current.position.y += Math.sin(t * Math.PI) * 0.05;
        groupRef.current.rotation.x = -0.15;
      } 
      else {
        const speed = Math.min(10, (takeoffTime.current - 0.6) * 5);
        groupRef.current.position.y += speed * delta;
        groupRef.current.position.z -= speed * delta * 0.5;
        groupRef.current.rotation.x = -0.4;
        groupRef.current.rotation.z += delta * 1.5;

        if (meshRef.current) {
          const mat = meshRef.current.material as THREE.MeshStandardMaterial;
          mat.transparent = true;
          mat.opacity = Math.max(0, 1 - (takeoffTime.current - 0.6) * 2);
        }
      }

      if (takeoffTime.current > 3.0) {
        setPhase('EXPLORE');
        if (meshRef.current) {
          const mat = meshRef.current.material as THREE.MeshStandardMaterial;
          mat.opacity = 0;
        }
        velocity.current.set(0, 0, 0);
      }
    }
    else {
      // ────────────────────────────────────────────────────────
      // CORE STEERING AGENT PHYSICS & CHRONOLOGICAL LANDING
      // ────────────────────────────────────────────────────────
      unfoldProgress.current = 1;

      if (scrollPercent >= 0.90) {
        setPhase('LAND');
      } else if (scrollPercent > 0.40 && scrollPercent < 0.70) {
        setPhase('SHOWCASE');
      } else {
        setPhase('EXPLORE');
      }

      const isLandedAndResting = phase === 'LAND' && landingTime.current > 4.8;

      if (!isLandedAndResting) {
        let targetPos = new THREE.Vector3();

        if (messageSent.current) {
          // If message is sent and takeoff finished, keep it off-screen and invisible
          targetPos.set(w * 1.6, h * 1.6, -6.0);
          if (meshRef.current) {
            const mat = meshRef.current.material as THREE.MeshStandardMaterial;
            mat.opacity = 0;
          }
        }
        else if (phase === 'LAND') {
          // ── HYBRID CHRONOLOGICAL LANDING PERFORMER ──
          landingTime.current += delta;
          const t = landingTime.current;

          if (t < 1.2) {
            // Phase 1: Graceful fly-by pass low over the envelope
            const u = t / 1.2;
            const p0 = new THREE.Vector3(-w * 0.8, -h * 0.28, -0.3);
            const p1 = new THREE.Vector3(w * 0.6, -h * 0.35, 0.3);
            targetPos.lerpVectors(p0, p1, u);
          }
          else if (t < 2.5) {
            // Phase 2: Turns/Banks and curves back
            const u = (t - 1.2) / 1.3;
            const p0 = new THREE.Vector3(w * 0.6, -h * 0.35, 0.3);
            const p1 = new THREE.Vector3(w * 0.7, -h * 0.28, 0.1);
            const p2 = new THREE.Vector3(-w * 0.4, -h * 0.32, 0.25);
            
            // Quadratic Bezier turn loop
            targetPos.x = (1 - u) * (1 - u) * p0.x + 2 * (1 - u) * u * p1.x + u * u * p2.x;
            targetPos.y = (1 - u) * (1 - u) * p0.y + 2 * (1 - u) * u * p1.y + u * u * p2.y;
            targetPos.z = (1 - u) * (1 - u) * p0.z + 2 * (1 - u) * u * p1.z + u * u * p2.z;
          }
          else if (t < 3.8) {
            // Phase 3: Glide in towards landing envelope spot
            const u = (t - 2.5) / 1.3;
            const p0 = new THREE.Vector3(-w * 0.4, -h * 0.32, 0.25);
            const p2 = new THREE.Vector3(w * 0.05, -h * 0.42, 0.35); // touchdown spot
            targetPos.lerpVectors(p0, p2, u);
          }
          else {
            // Phase 4: Touchdown Bounce, Slide, and Lock
            targetPos.set(w * 0.05, -h * 0.42, 0.35);
          }
        }
        else {
          targetPos = getTargetPositionFromControllers(scrollPercentClamped, w, h);
        }

        // Physics seek steering calculation
        const desired = targetPos.clone().sub(groupRef.current.position);
        const distance = desired.length();

        // Variable speed thresholds based on section choreography
        let maxSpeed = 0.095;
        let maxForce = 0.0065;
        const drag = 0.94;

        if (phase === 'LAND') {
          maxSpeed = 0.06; // slower landing glide
          maxForce = 0.0038;
        } else if (scrollPercent > 0.15 && scrollPercent <= 0.40) {
          maxSpeed = 0.125; // high-speed acceleration during loop-de-loop
          maxForce = 0.0095;
        }

        // Arrival slowing behavior
        if (distance < 0.3) {
          maxSpeed *= (distance / 0.3);
        }

        desired.normalize().multiplyScalar(maxSpeed);

        const steer = desired.sub(velocity.current);
        steer.clampLength(0, maxForce);

        velocity.current.add(steer);
        velocity.current.multiplyScalar(drag);
        velocity.current.clampLength(0, maxSpeed);

        groupRef.current.position.add(velocity.current);

        // Aerodynamic banking & explicit spinning rolls
        if (velocity.current.lengthSq() > 0.0001) {
          const lookAtTarget = groupRef.current.position.clone().add(velocity.current);
          groupRef.current.lookAt(lookAtTarget);

          const pitchAngle = -velocity.current.y * 2.5;
          let rollAngle = -velocity.current.x * 3.8;

          // EGG: Explicit corkscrew barrel spin during technologies transition
          if (scrollPercent > 0.70 && scrollPercent <= 0.90) {
            const u = (scrollPercent - 0.70) / 0.20;
            rollAngle += u * Math.PI * 2; // full 360-degree spin along path axis!
          }

          meshRef.current.rotation.set(pitchAngle, 0, rollAngle);
        }
      }

      // Apply touchdown offsets during phase 4 of landing
      if (phase === 'LAND' && landingTime.current >= 3.8 && landingTime.current < 4.8) {
        const bounceT = (landingTime.current - 3.8) / 1.0;
        const bounceHeight = Math.sin(bounceT * Math.PI) * 0.035 * (1 - bounceT); // decaying bounce
        landingOffset.current.set(0, bounceHeight, 0);
        groupRef.current.position.add(landingOffset.current);
        
        // Lerp rotation smoothly from touchdown heading to base rested rotation
        meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, 0.02, bounceT);
        meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, -0.14, bounceT);
        meshRef.current.rotation.z = THREE.MathUtils.lerp(meshRef.current.rotation.z, -0.06, bounceT);
      }

      // ────────────────────────────────────────────────────────
      // 2. IDLE BREATHING & EASTER EGGS
      // ────────────────────────────────────────────────────────
      if (isLandedAndResting) {
        const breathingCycle = Math.sin(time * 0.1) * 0.005; // tiny wingtip wiggles
        const breathingX = Math.cos(time * 0.08) * 0.003;
        
        meshRef.current.rotation.set(
          0.02 + breathingX,
          -0.14,
          -0.06 + breathingCycle
        );
      }
      else {
        // Gentle flight micro-drifts
        groupRef.current.position.y += Math.cos(time * 3.0) * 0.008;
        groupRef.current.position.x += Math.sin(time * 2.2) * 0.006;
      }

      // Look-at cursor tracking when hovered
      if (cursorTarget.current) {
        const lookDir = cursorTarget.current.clone().sub(groupRef.current.position).normalize();
        groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, lookDir.x * 0.5, 0.1);
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -lookDir.y * 0.5, 0.1);
      }

      // Loop-de-loop Double Click animation
      if (loopProgress.current !== -1) {
        loopProgress.current += delta * 1.5;
        if (loopProgress.current >= 1.0) {
          loopProgress.current = -1;
        } else {
          const loopAngle = loopProgress.current * Math.PI * 2;
          meshRef.current.rotation.x -= loopAngle;
          groupRef.current.position.y += Math.sin(loopProgress.current * Math.PI) * 0.3;
        }
      }
    }

    // ────────────────────────────────────────────────────────
    // 3. DUAL WINGTIP VAPOR TRAILS GENERATION
    // ────────────────────────────────────────────────────────
    if (leftTrailGeoRef.current && rightTrailGeoRef.current) {
      const leftTipLocal = new THREE.Vector3(-0.35, 0.08, -0.3);
      const rightTipLocal = new THREE.Vector3(0.35, 0.08, -0.3);
      
      const leftTipWorld = leftTipLocal.applyMatrix4(meshRef.current.matrixWorld);
      const rightTipWorld = rightTipLocal.applyMatrix4(meshRef.current.matrixWorld);

      leftHistory.current.unshift(leftTipWorld.clone());
      rightHistory.current.unshift(rightTipWorld.clone());

      if (leftHistory.current.length > trailLength) leftHistory.current.pop();
      if (rightHistory.current.length > trailLength) rightHistory.current.pop();

      const leftPosAttr = leftTrailGeoRef.current.attributes.position as THREE.BufferAttribute;
      const rightPosAttr = rightTrailGeoRef.current.attributes.position as THREE.BufferAttribute;
      const leftColAttr = leftTrailGeoRef.current.attributes.color as THREE.BufferAttribute;
      const rightColAttr = rightTrailGeoRef.current.attributes.color as THREE.BufferAttribute;

      for (let i = 0; i < trailLength; i++) {
        const lp = leftHistory.current[i] || leftTipWorld;
        const rp = rightHistory.current[i] || rightTipWorld;

        leftPosAttr.setXYZ(i, lp.x, lp.y, lp.z);
        rightPosAttr.setXYZ(i, rp.x, rp.y, rp.z);

        const baseAlpha = Math.max(0, 0.22 * (1 - i / trailLength));
        leftColAttr.setXYZW(i, 0.08, 0.59, 0.96, baseAlpha);
        rightColAttr.setXYZW(i, 0.08, 0.59, 0.96, baseAlpha);
      }

      leftPosAttr.needsUpdate = true;
      rightPosAttr.needsUpdate = true;
      leftColAttr.needsUpdate = true;
      rightColAttr.needsUpdate = true;
    }
  });

  return (
    <>
      <group ref={groupRef}>
        <mesh ref={meshRef}>
          <bufferGeometry ref={geomRef}>
            <bufferAttribute
              attach="attributes-position"
              array={new Float32Array(foldedVertices)}
              count={foldedVertices.length / 3}
              itemSize={3}
            />
          </bufferGeometry>
          <meshStandardMaterial 
            color="#DFFF49" // lime color token
            roughness={0.4}
            metalness={0.1}
            side={THREE.DoubleSide} 
            flatShading
          />
        </mesh>

        {/* Muted Blue engine stream flame */}
        <mesh position={[0, -0.015, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.018, 0.08, 4]} />
          <meshBasicMaterial color="#1697F6" opacity={0.25} transparent />
        </mesh>
      </group>

      {/* Twin Vapor Trail lines */}
      <line>
        <bufferGeometry ref={leftTrailGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            array={trailPositions}
            count={trailLength}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={trailColors}
            count={trailLength}
            itemSize={4}
          />
        </bufferGeometry>
        <lineBasicMaterial 
          vertexColors 
          transparent 
          blending={THREE.AdditiveBlending}
        />
      </line>

      <line>
        <bufferGeometry ref={rightTrailGeoRef}>
          <bufferAttribute
            attach="attributes-position"
            array={trailPositions}
            count={trailLength}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            array={trailColors}
            count={trailLength}
            itemSize={4}
          />
        </bufferGeometry>
        <lineBasicMaterial 
          vertexColors 
          transparent 
          blending={THREE.AdditiveBlending}
        />
      </line>
    </>
  );
}

interface SceneProps {
  scrollPercent: number;
  phase: 'TAKEOFF' | 'EXPLORE' | 'DISCOVER' | 'SHOWCASE' | 'LAND' | 'MESSAGE';
  setPhase: (phase: 'TAKEOFF' | 'EXPLORE' | 'DISCOVER' | 'SHOWCASE' | 'LAND' | 'MESSAGE') => void;
}

function Scene({ scrollPercent, phase, setPhase }: SceneProps) {
  return <CharacterPlane scrollPercent={scrollPercent} phase={phase} setPhase={setPhase} />;
}

export default function JourneyPlane() {
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [phase, setPhase] = useState<'TAKEOFF' | 'EXPLORE' | 'DISCOVER' | 'SHOWCASE' | 'LAND' | 'MESSAGE'>('TAKEOFF');

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setScrollPercent(pct);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Responsive: disable R3F plane rendering on mobile to prevent layout overlapping
  if (windowWidth < 768) return null;

  // Determine dynamic overlay z-index context (pops to foreground only during landing resting phases)
  const zIndexClass = (scrollPercent > 0.90 || phase === 'MESSAGE') ? 'z-[35]' : 'z-[20]';

  return (
    <div className={`fixed inset-0 ${zIndexClass} pointer-events-none w-full h-full`}>
      <Canvas
        camera={{ position: [0, 0, 4.2], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ pointerEvents: 'none' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 8, 4]} intensity={1.6} />
        <directionalLight position={[-4, -5, -2]} intensity={0.3} />
        <Scene scrollPercent={scrollPercent} phase={phase} setPhase={setPhase} />
      </Canvas>
    </div>
  );
}
