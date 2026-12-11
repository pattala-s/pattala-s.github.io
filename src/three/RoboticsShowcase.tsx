
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

// ==========================================
// TOKYO NIGHT COLOR PALETTE
// ==========================================

const C = {
  metal: "#c0caf5",
  dark: "#24283b",
  joint: "#565f89",
  blue: "#7aa2f7",
  cyan: "#7dcfff",
  purple: "#bb9af7",
  green: "#9ece6a",
  orange: "#ff9e64",
};

// ==========================================
// SHOWCASE CONFIGURATION
// ==========================================

const MODELS = [
  {
    title: "Autonomous Vehicle",
    category: "AUTONOMOUS SYSTEMS",
    description: "Perception · Localization · Navigation",
  },
  {
    title: "Humanoid Robot",
    category: "HUMANOID ROBOTICS",
    description: "Kinematics · Control · Physical AI",
  },
  {
    title: "Robotic Manipulator",
    category: "ROBOTIC MANIPULATION",
    description: "Motion Planning · Control · Grasping",
  },
  {
    title: "Quadruped Robot",
    category: "LEGGED ROBOTICS",
    description: "Locomotion · Stability · Terrain Planning",
  },
  {
    title: "Dual-Arm Manipulation",
    category: "BIMANUAL ROBOTICS",
    description: "Teleoperation · Coordination · Robot Learning",
  },
  {
    title: "Manufacturing Automation",
    category: "INDUSTRIAL ROBOTICS",
    description: "Automation · Integration · Intelligent Systems",
  },
];

const SWITCH_INTERVAL = 2000;

// ==========================================
// REUSABLE MATERIALS AND GEOMETRY
// ==========================================

function Material({
  color = C.metal,
  glow = false,
}: {
  color?: string;
  glow?: boolean;
}) {
  return (
    <meshStandardMaterial
      color={color}
      metalness={0.65}
      roughness={0.32}
      emissive={glow ? color : "#000000"}
      emissiveIntensity={glow ? 2 : 0}
    />
  );
}

function Block({
  position = [0, 0, 0],
  size,
  color = C.metal,
  glow = false,
}: {
  position?: [number, number, number];
  size: [number, number, number];
  color?: string;
  glow?: boolean;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <Material color={color} glow={glow} />
    </mesh>
  );
}

function Joint({
  position = [0, 0, 0],
  radius = 0.15,
  color = C.joint,
}: {
  position?: [number, number, number];
  radius?: number;
  color?: string;
}) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 24, 24]} />
      <Material color={color} />
    </mesh>
  );
}

function Ring({
  radius,
  color = C.cyan,
}: {
  radius: number;
  color?: string;
}) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 80]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.65}
      />
    </mesh>
  );
}

// ==========================================
// 01 — AUTONOMOUS VEHICLE
// ==========================================

function AutonomousVehicle() {
  return (
    <group>
      {/* Vehicle chassis */}
      <Block
        position={[0, 0.55, 0]}
        size={[1.7, 0.48, 3.0]}
        color={C.metal}
      />

      {/* Lower body */}
      <Block
        position={[0, 0.31, 0]}
        size={[1.8, 0.2, 2.9]}
        color={C.dark}
      />

      {/* Cabin */}
      <Block
        position={[0, 1.03, -0.15]}
        size={[1.35, 0.55, 1.5]}
        color={C.dark}
      />

      {/* Roof */}
      <Block
        position={[0, 1.34, -0.15]}
        size={[1.4, 0.12, 1.55]}
        color={C.metal}
      />

      {/* Windshield */}
      <Block
        position={[0, 1.02, 0.62]}
        size={[1.2, 0.38, 0.04]}
        color={C.blue}
      />

      {/* Side windows */}
      {[-1, 1].map((side) => (
        <Block
          key={side}
          position={[side * 0.69, 1.04, -0.15]}
          size={[0.04, 0.35, 1.15]}
          color={C.blue}
        />
      ))}

      {/* Four wheels */}
      {[-1, 1].map((side) =>
        [-1, 1].map((end) => (
          <group
            key={`${side}-${end}`}
            position={[side * 0.93, 0.35, end * 1.0]}
            rotation={[0, 0, Math.PI / 2]}
          >
            <mesh>
              <cylinderGeometry args={[0.34, 0.34, 0.25, 32]} />
              <Material color="#11131c" />
            </mesh>

            <mesh position={[0, -side * 0.14, 0]}>
              <cylinderGeometry args={[0.19, 0.19, 0.04, 24]} />
              <Material color={C.joint} />
            </mesh>
          </group>
        ))
      )}

      {/* Front and rear lights */}
      {[-1, 1].map((side) => (
        <group key={side}>
          <Block
            position={[side * 0.56, 0.63, 1.52]}
            size={[0.38, 0.12, 0.04]}
            color={C.cyan}
            glow
          />

          <Block
            position={[side * 0.56, 0.63, -1.52]}
            size={[0.38, 0.1, 0.04]}
            color="#f7768e"
            glow
          />
        </group>
      ))}

      {/* Roof-mounted LiDAR */}
      <mesh position={[0, 1.53, 0]}>
        <cylinderGeometry args={[0.19, 0.23, 0.25, 32]} />
        <Material color={C.dark} />
      </mesh>

      <mesh position={[0, 1.59, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.055, 32]} />
        <Material color={C.cyan} glow />
      </mesh>

      {/* LiDAR scanning visualization */}
      <group position={[0, 1.6, 0]}>
        <Ring radius={0.65} />
        <Ring radius={1.1} color={C.blue} />
        <Ring radius={1.65} color={C.purple} />
      </group>
    </group>
  );
}

// ==========================================
// 02 — HUMANOID ROBOT
// ==========================================

function HumanoidRobot() {
  return (
    <group>
      {/* Pelvis */}
      <Block
        position={[0, 1.5, 0]}
        size={[0.65, 0.3, 0.4]}
        color={C.dark}
      />

      {/* Torso */}
      <Block
        position={[0, 2.1, 0]}
        size={[0.95, 0.85, 0.45]}
      />

      {/* Chest panel */}
      <Block
        position={[0, 2.15, 0.25]}
        size={[0.65, 0.5, 0.1]}
        color={C.dark}
      />

      <Joint
        position={[0, 2.15, 0.33]}
        radius={0.11}
        color={C.cyan}
      />

      {/* Neck */}
      <Joint position={[0, 2.65, 0]} radius={0.14} />

      {/* Head */}
      <mesh position={[0, 2.98, 0]}>
        <sphereGeometry args={[0.33, 32, 32]} />
        <Material />
      </mesh>

      {/* Facial visor */}
      <Block
        position={[0, 3.0, 0.27]}
        size={[0.48, 0.19, 0.13]}
        color={C.dark}
      />

      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Eyes */}
          <Block
            position={[side * 0.12, 3.02, 0.35]}
            size={[0.15, 0.045, 0.035]}
            color={C.cyan}
            glow
          />

          {/* Shoulder */}
          <Joint
            position={[side * 0.65, 2.4, 0]}
            radius={0.21}
          />

          {/* Upper arm */}
          <Block
            position={[side * 0.73, 2.05, 0]}
            size={[0.24, 0.55, 0.25]}
          />

          {/* Elbow */}
          <Joint
            position={[side * 0.73, 1.72, 0]}
            radius={0.14}
          />

          {/* Forearm */}
          <Block
            position={[side * 0.73, 1.42, 0]}
            size={[0.22, 0.45, 0.25]}
          />

          {/* Hand */}
          <Block
            position={[side * 0.73, 1.1, 0]}
            size={[0.19, 0.2, 0.18]}
            color={C.joint}
          />

          {/* Hip joint */}
          <Joint
            position={[side * 0.24, 1.32, 0]}
            radius={0.16}
          />

          {/* Thigh */}
          <Block
            position={[side * 0.24, 1.0, 0]}
            size={[0.3, 0.55, 0.32]}
          />

          {/* Knee */}
          <Joint
            position={[side * 0.24, 0.67, 0]}
            radius={0.15}
          />

          {/* Shin */}
          <Block
            position={[side * 0.24, 0.38, 0]}
            size={[0.25, 0.48, 0.27]}
          />

          {/* Foot */}
          <Block
            position={[side * 0.24, 0.09, 0.13]}
            size={[0.3, 0.18, 0.52]}
            color={C.dark}
          />
        </group>
      ))}
    </group>
  );
}

// ==========================================
// 03 — INDUSTRIAL ROBOTIC ARM
// ==========================================

function IndustrialArm({
  color = C.blue,
}: {
  color?: string;
}) {
  return (
    <group>
      {/* Fixed base */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.45, 0.55, 0.24, 40]} />
        <Material color={C.dark} />
      </mesh>

      {/* Rotating base */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.32, 0.4, 0.3, 32]} />
        <Material color={color} />
      </mesh>

      {/* Shoulder assembly */}
      <group position={[0, 0.65, 0]} rotation={[0, 0, -0.35]}>
        <Joint radius={0.25} color={C.joint} />

        <Block
          position={[0, 0.57, 0]}
          size={[0.32, 1.15, 0.35]}
          color={color}
        />

        <Block
          position={[0, 0.57, 0.19]}
          size={[0.06, 0.85, 0.025]}
          color={C.cyan}
          glow
        />

        {/* Elbow assembly */}
        <group
          position={[0, 1.15, 0]}
          rotation={[0, 0, -1.2]}
        >
          <Joint radius={0.22} />

          <Block
            position={[0, 0.45, 0]}
            size={[0.26, 0.9, 0.28]}
            color={color}
          />

          <group
            position={[0, 0.9, 0]}
            rotation={[0, 0, -0.6]}
          >
            <Joint radius={0.15} />

            <Block
              position={[0, 0.17, 0]}
              size={[0.3, 0.2, 0.24]}
              color={C.dark}
            />

            {/* Parallel gripper */}
            {[-1, 1].map((side) => (
              <Block
                key={side}
                position={[side * 0.12, 0.38, 0]}
                size={[0.07, 0.28, 0.14]}
                color={C.metal}
              />
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}

// ==========================================
// 04 — QUADRUPED ROBOT
// ==========================================

function QuadrupedRobot() {
  return (
    <group>
      {/* Main body */}
      <Block
        position={[0, 1.1, 0]}
        size={[0.85, 0.45, 1.7]}
        color={C.metal}
      />

      {/* Upper body panel */}
      <Block
        position={[0, 1.37, 0]}
        size={[0.65, 0.1, 1.3]}
        color={C.dark}
      />

      {/* Front sensor assembly */}
      <Block
        position={[0, 1.1, 0.95]}
        size={[0.55, 0.35, 0.3]}
        color={C.dark}
      />

      {[-1, 1].map((side) => (
        <Joint
          key={side}
          position={[side * 0.16, 1.12, 1.12]}
          radius={0.075}
          color={C.cyan}
        />
      ))}

      {/* Four articulated legs */}
      {[-1, 1].map((side) =>
        [-1, 1].map((end) => (
          <group
            key={`${side}-${end}`}
            position={[side * 0.48, 1.05, end * 0.62]}
          >
            <Joint radius={0.17} />

            <group rotation={[end * 0.45, 0, side * 0.12]}>
              <Block
                position={[0, -0.27, 0]}
                size={[0.19, 0.55, 0.2]}
                color={C.blue}
              />

              <group
                position={[0, -0.55, 0]}
                rotation={[-end * 0.85, 0, 0]}
              >
                <Joint radius={0.12} />

                <Block
                  position={[0, -0.23, 0]}
                  size={[0.13, 0.46, 0.15]}
                  color={C.metal}
                />

                <Joint
                  position={[0, -0.48, 0]}
                  radius={0.1}
                  color={C.dark}
                />
              </group>
            </group>
          </group>
        ))
      )}

      {/* Side status strips */}
      {[-1, 1].map((side) => (
        <Block
          key={side}
          position={[side * 0.435, 1.15, 0]}
          size={[0.025, 0.07, 1.1]}
          color={C.cyan}
          glow
        />
      ))}
    </group>
  );
}

// ==========================================
// 05 — DUAL-ARM MANIPULATION
// ==========================================

function DualArmSystem() {
  return (
    <group>
      {/* Workstation */}
      <Block
        position={[0, 0.2, 0]}
        size={[3.4, 0.35, 1.8]}
        color={C.dark}
      />

      {/* Left manipulator */}
      <group position={[-1.1, 0.38, 0]} scale={0.8}>
        <IndustrialArm color={C.blue} />
      </group>

      {/* Right manipulator */}
      <group
        position={[1.1, 0.38, 0]}
        rotation={[0, Math.PI, 0]}
        scale={0.8}
      >
        <IndustrialArm color={C.purple} />
      </group>

      {/* Shared manipulation workspace */}
      <Block
        position={[0, 0.48, 0.2]}
        size={[0.6, 0.2, 0.6]}
        color={C.joint}
      />

      {/* Object being manipulated */}
      <Block
        position={[0, 0.78, 0.2]}
        size={[0.4, 0.4, 0.4]}
        color={C.cyan}
        glow
      />

      {/* Workspace boundary */}
      <group position={[0, 0.4, 0]}>
        <Ring radius={0.65} color={C.purple} />
      </group>
    </group>
  );
}

// ==========================================
// 06 — MANUFACTURING AUTOMATION
// ==========================================

function ManufacturingCell() {
  return (
    <group>
      {/* Factory cell platform */}
      <Block
        position={[0, 0.1, 0]}
        size={[3.6, 0.2, 2.8]}
        color={C.dark}
      />

      {/* Conveyor structure */}
      <Block
        position={[0, 0.4, 0.75]}
        size={[3.2, 0.4, 0.8]}
        color={C.joint}
      />

      {/* Conveyor rollers */}
      {Array.from({ length: 12 }, (_, i) => (
        <mesh
          key={i}
          position={[-1.45 + i * 0.26, 0.65, 0.75]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.105, 0.105, 0.72, 16]} />
          <Material color={C.metal} />
        </mesh>
      ))}

      {/* Parts on conveyor */}
      {[-1, 0, 1].map((x) => (
        <Block
          key={x}
          position={[x, 0.87, 0.75]}
          size={[0.35, 0.25, 0.35]}
          color={C.orange}
        />
      ))}

      {/* Industrial robots */}
      <group position={[-1.05, 0.2, -0.65]} scale={0.75}>
        <IndustrialArm color={C.orange} />
      </group>

      <group
        position={[1.05, 0.2, -0.65]}
        rotation={[0, Math.PI, 0]}
        scale={0.75}
      >
        <IndustrialArm color={C.blue} />
      </group>

      {/* Automation control cabinet */}
      <Block
        position={[0, 0.65, -1.05]}
        size={[0.5, 0.9, 0.45]}
        color={C.joint}
      />

      {/* HMI screen */}
      <Block
        position={[0, 0.85, -0.81]}
        size={[0.32, 0.22, 0.025]}
        color={C.cyan}
        glow
      />

      {/* Safety cell corner posts */}
      {[-1, 1].map((side) =>
        [-1, 1].map((end) => (
          <Block
            key={`${side}-${end}`}
            position={[side * 1.7, 0.75, end * 1.3]}
            size={[0.08, 1.3, 0.08]}
            color={C.orange}
          />
        ))
      )}
    </group>
  );
}

// ==========================================
// HOLOGRAPHIC DISPLAY PLATFORM
// ==========================================

function DisplayPlatform() {
  return (
    <group position={[0, -0.04, 0]}>
      <mesh position={[0, -0.09, 0]}>
        <cylinderGeometry args={[2.15, 2.2, 0.12, 80]} />
        <Material color={C.dark} />
      </mesh>

      <Ring radius={2.15} color={C.cyan} />
      <Ring radius={1.95} color={C.blue} />
      <Ring radius={1.8} color={C.purple} />

      {Array.from({ length: 36 }, (_, i) => {
        const angle = (i / 36) * Math.PI * 2;

        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * 2.03,
              0,
              Math.sin(angle) * 2.03,
            ]}
            rotation={[0, -angle, 0]}
          >
            <boxGeometry args={[0.07, 0.015, 0.025]} />
            <meshBasicMaterial color={C.cyan} />
          </mesh>
        );
      })}
    </group>
  );
}

// ==========================================
// MODEL TRANSITION AND ROTATION
// ==========================================

function AnimatedModel({
  children,
  active,
  paused,
  reducedMotion,
}: {
  children: ReactNode;
  active: boolean;
  paused: boolean;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const target = active ? 1 : 0;

    const scale = reducedMotion
      ? target
      : THREE.MathUtils.damp(
          ref.current.scale.x,
          target,
          12,
          delta
        );

    ref.current.scale.setScalar(scale);
    ref.current.visible = scale > 0.005;

    if (active && !paused && !reducedMotion) {
      ref.current.rotation.y += delta * 0.45;
    }
  });

  return (
    <group
      ref={ref}
      scale={active ? 1 : 0}
      visible={active}
    >
      {children}
    </group>
  );
}

// ==========================================
// COMPLETE 3D SCENE
// ==========================================

function ShowcaseScene({
  activeIndex,
  paused,
  reducedMotion,
}: {
  activeIndex: number;
  paused: boolean;
  reducedMotion: boolean;
}) {
  const modelComponents = [
    <AutonomousVehicle />,
    <HumanoidRobot />,
    <IndustrialArm />,
    <QuadrupedRobot />,
    <DualArmSystem />,
    <ManufacturingCell />,
  ];

  return (
    <>
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[4, 6, 5]}
        intensity={3}
        color="#ffffff"
      />

      <pointLight
        position={[-4, 3, 2]}
        intensity={30}
        color={C.purple}
      />

      <pointLight
        position={[4, 2, 3]}
        intensity={25}
        color={C.cyan}
      />

      <pointLight
        position={[0, 4, -4]}
        intensity={20}
        color={C.blue}
      />

      <DisplayPlatform />

      {modelComponents.map((model, index) => (
        <AnimatedModel
          key={index}
          active={activeIndex === index}
          paused={paused}
          reducedMotion={reducedMotion}
        >
          {model}
        </AnimatedModel>
      ))}

      <OrbitControls
        target={[0, 1.1, 0]}
        enablePan={false}
        enableZoom={false}
        enableDamping={!reducedMotion}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2.1}
      />
    </>
  );
}

// ==========================================
// MAIN SHOWCASE COMPONENT
// ==========================================

export default function RoboticsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Respect operating-system motion preferences.
  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const update = () => setReducedMotion(media.matches);

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  // Automatically switch models every two seconds.
  useEffect(() => {
    if (paused || reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveIndex(
        (previous) => (previous + 1) % MODELS.length
      );
    }, SWITCH_INTERVAL);

    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, reducedMotion]);

  const activeModel = MODELS[activeIndex];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Dynamic model information */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "15px",
          fontFamily: "JetBrains Mono, monospace",
        }}
      >
        <div
          style={{
            color: C.cyan,
            fontSize: "10px",
            letterSpacing: "2px",
          }}
        >
          {activeModel.category}
        </div>

        <h3
          style={{
            color: "#ffffff",
            fontSize: "21px",
            marginTop: "8px",
            fontWeight: 600,
          }}
        >
          {activeModel.title}
        </h3>
      </div>

      {/* Actual WebGL rendering */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: "relative",
        }}
        aria-hidden="true"
      >
        <Canvas
          camera={{
            position: [5, 3.6, 6],
            fov: 42,
          }}
          dpr={[1, 1.5]}
          gl={{
            alpha: true,
            antialias: true,
          }}
          fallback={
            <div style={{ padding: 20, textAlign: "center" }}>
              3D rendering requires WebGL support.
            </div>
          }
        >
          <ShowcaseScene
            activeIndex={activeIndex}
            paused={paused}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>

      {/* Model description */}
      <div
        style={{
          textAlign: "center",
          color: "#a9b1d6",
          fontSize: "11px",
          padding: "8px",
          fontFamily: "JetBrains Mono, monospace",
        }}
      >
        {activeModel.description}
      </div>

      {/* Navigation controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
          padding: "12px 0",
        }}
      >
        {MODELS.map((model, index) => (
          <button
            key={model.title}
            type="button"
            title={model.title}
            aria-label={`Show ${model.title}`}
            aria-pressed={index === activeIndex}
            onClick={() => setActiveIndex(index)}
            style={{
              width: index === activeIndex ? "24px" : "9px",
              height: "9px",
              borderRadius: "10px",
              border: "none",
              background:
                index === activeIndex ? C.cyan : C.joint,
              cursor: "pointer",
              transition: reducedMotion
                ? "none"
                : "all 0.3s ease",
            }}
          />
        ))}

        <button
          type="button"
          disabled={reducedMotion}
          onClick={() => setPaused((previous) => !previous)}
          style={{
            marginLeft: "8px",
            border: `1px solid ${C.joint}`,
            borderRadius: "5px",
            padding: "5px 9px",
            color: C.cyan,
            fontSize: "10px",
            fontFamily: "JetBrains Mono, monospace",
            cursor: reducedMotion ? "default" : "pointer",
          }}
        >
          {reducedMotion
            ? "MANUAL MODE"
            : paused
              ? "▶ PLAY"
              : "Ⅱ PAUSE"}
        </button>
      </div>
    </div>
  );
}
