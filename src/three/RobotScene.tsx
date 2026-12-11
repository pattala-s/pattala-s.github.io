
import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Grid } from "@react-three/drei";
import * as THREE from "three";

type JointAngles = {
  base: number;
  shoulder: number;
  elbow: number;
};

type RobotArmProps = {
  automatic: boolean;
  angles: JointAngles;
  onTelemetry: (angles: JointAngles) => void;
};

const initialAngles: JointAngles = {
  base: 0,
  shoulder: 15,
  elbow: -45,
};

function RobotArm({
  automatic,
  angles,
  onTelemetry,
}: RobotArmProps) {
  const baseRef = useRef<THREE.Group>(null);
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);

  const telemetryTimer = useRef(0);

  useFrame(({ clock }, delta) => {
    const time = clock.getElapsedTime();

    const target = automatic
      ? {
          base: Math.sin(time * 0.4) * 40,
          shoulder: Math.sin(time * 0.8) * 30,
          elbow: -45 + Math.sin(time * 0.9) * 25,
        }
      : angles;

    if (
      !baseRef.current ||
      !shoulderRef.current ||
      !elbowRef.current
    ) {
      return;
    }

    baseRef.current.rotation.y = THREE.MathUtils.damp(
      baseRef.current.rotation.y,
      THREE.MathUtils.degToRad(target.base),
      5,
      delta
    );

    shoulderRef.current.rotation.z = THREE.MathUtils.damp(
      shoulderRef.current.rotation.z,
      THREE.MathUtils.degToRad(target.shoulder),
      5,
      delta
    );

    elbowRef.current.rotation.z = THREE.MathUtils.damp(
      elbowRef.current.rotation.z,
      THREE.MathUtils.degToRad(target.elbow),
      5,
      delta
    );

    // Update UI telemetry at approximately 10 Hz.
    telemetryTimer.current += delta;

    if (telemetryTimer.current >= 0.1) {
      onTelemetry({
        base: THREE.MathUtils.radToDeg(
          baseRef.current.rotation.y
        ),
        shoulder: THREE.MathUtils.radToDeg(
          shoulderRef.current.rotation.z
        ),
        elbow: THREE.MathUtils.radToDeg(
          elbowRef.current.rotation.z
        ),
      });

      telemetryTimer.current = 0;
    }
  });

  return (
    <group>

      {/* Stationary base platform */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.8, 0.9, 0.3, 64]} />
        <meshStandardMaterial
          color="#414868"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Rotating base */}
      <group ref={baseRef} position={[0, 0.3, 0]}>

        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.55, 0.65, 0.3, 64]} />
          <meshStandardMaterial
            color="#a9b1d6"
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>

        {/* Illuminated base ring */}
        <mesh
          position={[0, 0.3, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[0.48, 0.035, 16, 64]} />
          <meshStandardMaterial
            color="#7dcfff"
            emissive="#7dcfff"
            emissiveIntensity={2}
          />
        </mesh>

        {/* Shoulder joint */}
        <group
          ref={shoulderRef}
          position={[0, 0.45, 0]}
        >
          <mesh>
            <sphereGeometry args={[0.28, 32, 32]} />
            <meshStandardMaterial
              color="#7aa2f7"
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>

          {/* Upper arm */}
          <mesh position={[0, 0.65, 0]}>
            <boxGeometry args={[0.32, 1.3, 0.32]} />
            <meshStandardMaterial
              color="#c0caf5"
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>

          {/* Upper arm illumination */}
          <mesh position={[0, 0.65, 0.17]}>
            <boxGeometry args={[0.06, 0.95, 0.02]} />
            <meshStandardMaterial
              color="#7dcfff"
              emissive="#7dcfff"
              emissiveIntensity={1.5}
            />
          </mesh>

          {/* Elbow joint */}
          <group
            ref={elbowRef}
            position={[0, 1.3, 0]}
          >
            <mesh>
              <sphereGeometry args={[0.23, 32, 32]} />
              <meshStandardMaterial
                color="#bb9af7"
                metalness={0.7}
                roughness={0.2}
              />
            </mesh>

            {/* Forearm */}
            <mesh position={[0, 0.5, 0]}>
              <boxGeometry args={[0.25, 1, 0.25]} />
              <meshStandardMaterial
                color="#a9b1d6"
                metalness={0.75}
                roughness={0.25}
              />
            </mesh>

            {/* Forearm illumination */}
            <mesh position={[0, 0.5, 0.135]}>
              <boxGeometry args={[0.05, 0.7, 0.02]} />
              <meshStandardMaterial
                color="#bb9af7"
                emissive="#bb9af7"
                emissiveIntensity={1.5}
              />
            </mesh>

            {/* Wrist and gripper */}
            <group position={[0, 1, 0]}>
              <mesh>
                <sphereGeometry args={[0.15, 24, 24]} />
                <meshStandardMaterial
                  color="#7aa2f7"
                  metalness={0.7}
                  roughness={0.2}
                />
              </mesh>

              <mesh position={[0, 0.15, 0]}>
                <boxGeometry args={[0.35, 0.12, 0.2]} />
                <meshStandardMaterial color="#565f89" />
              </mesh>

              {/* Gripper fingers */}
              {[-1, 1].map((side) => (
                <mesh
                  key={side}
                  position={[side * 0.14, 0.32, 0]}
                >
                  <boxGeometry args={[0.07, 0.3, 0.12]} />
                  <meshStandardMaterial
                    color="#7dcfff"
                    metalness={0.6}
                    roughness={0.3}
                  />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

export default function RobotScene() {
  const [automatic, setAutomatic] = useState(true);

  const [angles, setAngles] =
    useState<JointAngles>(initialAngles);

  const [telemetry, setTelemetry] =
    useState<JointAngles>(initialAngles);

  const joints = [
    {
      key: "base",
      label: "J1 — Base",
      min: -180,
      max: 180,
    },
    {
      key: "shoulder",
      label: "J2 — Shoulder",
      min: -60,
      max: 60,
    },
    {
      key: "elbow",
      label: "J3 — Elbow",
      min: -120,
      max: 30,
    },
  ] as const;

  return (
    <div
      style={{
        background: "#0b0d17",
        borderRadius: "16px",
        overflow: "hidden",
      }}
    >
      {/* 3D rendering viewport */}
      <div style={{ width: "100%", height: "500px" }}>
        <Canvas
          camera={{
            position: [4, 3, 5],
            fov: 45,
          }}
          dpr={[1, 1.5]}
        >
          <color
            attach="background"
            args={["#0b0d17"]}
          />

          <ambientLight intensity={0.8} />

          <directionalLight
            position={[5, 5, 5]}
            intensity={3}
            color="#7aa2f7"
          />

          <pointLight
            position={[-3, 3, -3]}
            intensity={20}
            color="#bb9af7"
          />

          <pointLight
            position={[3, 2, 3]}
            intensity={15}
            color="#7dcfff"
          />

          <RobotArm
            automatic={automatic}
            angles={angles}
            onTelemetry={setTelemetry}
          />

          <Grid
            args={[10, 10]}
            cellSize={0.5}
            cellThickness={0.5}
            cellColor="#414868"
            sectionSize={2}
            sectionThickness={1}
            sectionColor="#7aa2f7"
            fadeDistance={15}
            infiniteGrid
          />

          <OrbitControls
            target={[0, 1.5, 0]}
            enablePan={false}
            enableDamping
            minDistance={3}
            maxDistance={10}
            maxPolarAngle={Math.PI / 2}
          />
        </Canvas>
      </div>

      {/* Robot control panel */}
      <div
        style={{
          padding: "24px",
          background: "#1a1b26",
          borderTop: "1px solid #414868",
          fontFamily: "JetBrains Mono, monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <span
            style={{
              color: "#9ece6a",
              fontSize: "12px",
            }}
          >
            ● ROBOT ONLINE
          </span>

          <button
            onClick={() => {
              if (automatic) {
                setAngles(telemetry);
              }

              setAutomatic(!automatic);
            }}
            style={{
              background: automatic
                ? "#7aa2f7"
                : "#bb9af7",
              color: "#0b0d17",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: 600,
            }}
          >
            {automatic
              ? "MODE: AUTOMATIC"
              : "MODE: MANUAL"}
          </button>
        </div>

        {/* Joint telemetry and controls */}
        {joints.map((joint) => (
          <div
            key={joint.key}
            style={{ marginBottom: "20px" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
                fontSize: "13px",
              }}
            >
              <label
                htmlFor={joint.key}
                style={{ color: "#c0caf5" }}
              >
                {joint.label}
              </label>

              <span style={{ color: "#7dcfff" }}>
                {telemetry[joint.key].toFixed(1)}°
              </span>
            </div>

            <input
              id={joint.key}
              type="range"
              min={joint.min}
              max={joint.max}
              step={1}
              value={
                automatic
                  ? telemetry[joint.key]
                  : angles[joint.key]
              }
              disabled={automatic}
              onChange={(event) => {
                setAngles((previous) => ({
                  ...previous,
                  [joint.key]: Number(event.target.value),
                }));
              }}
              style={{
                width: "100%",
                accentColor: "#7aa2f7",
                cursor: automatic
                  ? "not-allowed"
                  : "pointer",
              }}
            />
          </div>
        ))}

        <button
          onClick={() => {
            setAutomatic(false);
            setAngles(initialAngles);
          }}
          style={{
            border: "1px solid #7aa2f7",
            color: "#7aa2f7",
            padding: "10px 18px",
            borderRadius: "8px",
            fontSize: "12px",
            cursor: "pointer",
          }}
        >
          RESET JOINTS
        </button>
      </div>
    </div>
  );
}
