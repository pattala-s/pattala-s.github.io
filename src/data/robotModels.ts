
export interface RobotModel {
  id: string;
  name: string;
  category: string;
  description: string;
  modelPath: string;
  color: string;
  scale: number;
  rotation: [number, number, number];
  position: [number, number, number];
}

export const robotModels: RobotModel[] = [
  {
    id: "autonomous-vehicle",
    name: "Autonomous Vehicle",
    category: "Autonomous Systems",
    description:
      "Perception, localization and autonomous navigation.",
    modelPath:
      "/models/vehicles/autonomous-vehicle.glb",
    color: "#7aa2f7",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
  {
    id: "humanoid",
    name: "Humanoid Robot",
    category: "Physical AI",
    description:
      "Humanoid robotics, state estimation and control.",
    modelPath:
      "/models/humanoids/humanoid.glb",
    color: "#bb9af7",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
  {
    id: "robotic-arm",
    name: "Robotic Manipulator",
    category: "Robotic Manipulation",
    description:
      "Kinematics, motion planning and trajectory control.",
    modelPath:
      "/models/manipulators/robotic-arm.glb",
    color: "#7dcfff",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
  {
    id: "quadruped",
    name: "Quadruped Robot",
    category: "Legged Robotics",
    description:
      "Terrain-aware planning and locomotion.",
    modelPath:
      "/models/quadrupeds/quadruped.glb",
    color: "#9ece6a",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
  {
    id: "dual-arm",
    name: "Dual-Arm Manipulation",
    category: "Robot Learning",
    description:
      "Teleoperation and coordinated manipulation.",
    modelPath:
      "/models/dual-arm/dual-arm.glb",
    color: "#e0af68",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
  {
    id: "manufacturing",
    name: "Manufacturing Automation",
    category: "Industrial Robotics",
    description:
      "Intelligent automation and industrial control.",
    modelPath:
      "/models/manufacturing/manufacturing-cell.glb",
    color: "#f7768e",
    scale: 1,
    rotation: [0, 0, 0],
    position: [0, 0, 0],
  },
];

export const MODEL_SWITCH_INTERVAL = 2000;
