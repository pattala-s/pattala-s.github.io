export type ProjectCategory =
  | "Robotic Manipulation"
  | "Autonomous Navigation"
  | "Computer Vision"
  | "Robot Learning"
  | "Control Systems"
  | "Sensor Fusion"
  | "Humanoid Robotics"
  | "Industrial Automation";

export type ProjectType =
  | "Personal"
  | "Academic"
  | "Research"
  | "Industry";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  type: ProjectType;
  description: string;
  technologies: string[];
  highlights: string[];
  challenges: string[];
  outcomes: string[];
  image: string;
  gallery: string[];
  github?: string;
  video?: string;
  featured: boolean;
}

export const projects: Project[] = [
  // ==========================================
  // 01. AUTONOMOUS BARTENDING ROBOT
  // ==========================================

  {
    id: "liquibot",

    title: "Liquibot",

    subtitle:
      "Autonomous Mobile Bartending Robot",

    category: "Robotic Manipulation",

    type: "Academic",

    description:
      "An autonomous mobile manipulation system combining a mecanum-wheeled mobile base, robotic arm, RGB-D perception, object detection, localization, and motion planning for beverage preparation.",

    technologies: [
      "ROS2",
      "Python",
      "C++",
      "YOLOv8",
      "OpenCV",
      "RTAB-Map",
      "MoveIt2",
      "A*",
      "ESP32",
      "RealSense D455",
      "ReactorX-200",
      "Inverse Kinematics",
    ],

    highlights: [
      "Integrated a 5-DOF ReactorX-200 robotic arm with an omnidirectional mecanum-wheeled mobile base.",

      "Developed an RGB-D perception pipeline for detecting and localizing color-coded cups.",

      "Created a custom dataset of more than 500 annotated images and trained a YOLOv8 object detection model.",

      "Integrated RTAB-Map for localization and occupancy-grid mapping.",

      "Implemented custom A* path planning with path smoothing.",

      "Integrated ESP32 motor control and encoder-based odometry.",

      "Developed a state-machine-based architecture for coordinating navigation and manipulation.",
    ],

    challenges: [
      "Monocular depth estimation was insufficiently accurate for precise manipulation.",

      "Wireless communication introduced variable latency and packet loss.",

      "Visual SLAM struggled in environments with limited visual features.",

      "The 5-DOF manipulator presented workspace and inverse kinematics limitations.",
    ],

    outcomes: [
      "Transitioned to RGB-D sensing for more reliable 3D object localization.",

      "Improved communication reliability using direct USB serial communication.",

      "Demonstrated integrated perception, navigation, and manipulation workflows.",

      "Identified manipulation limitations that required human intervention during the final demonstration.",
    ],

    image: "/images/projects/liquibot/5.png",
    gallery: [
      "/images/projects/liquibot/6.png",
      "/images/projects/liquibot/7.png",
      "/images/projects/liquibot/8.png",
      "/images/projects/liquibot/9.png",
      "/images/projects/liquibot/10.png",
      "/images/projects/liquibot/11.png",
    ],
    github: "https://github.com/pattala-s/Autonomous-Bartendar-Robotic-Arm-on-Chassise",

    featured: true,
  },

  // ==========================================
  // 02. DISASTER RESPONSE ROBOT
  // ==========================================

  {
    id: "disaster-response-robot",

    title: "Autonomous Disaster Response Robot",

    subtitle:
      "Exploration, Mapping and Victim Detection",

    category: "Autonomous Navigation",

    type: "Academic",

    description:
      "An autonomous reconnaissance robot designed to explore unknown environments, generate maps, and identify simulated victims using AprilTag detection.",

    technologies: [
      "ROS Noetic",
      "Python",
      "TurtleBot3",
      "LiDAR",
      "SLAM",
      "AprilTag",
      "Explore Lite",
      "A*",
      "TF2",
      "URDF",
      "Raspberry Pi",
    ],

    highlights: [
      "Integrated TurtleBot3 with LiDAR and camera-based perception.",

      "Implemented autonomous frontier-based exploration.",

      "Performed camera intrinsic calibration for AprilTag detection.",

      "Transformed detected victim poses from the camera frame into the global map frame.",

      "Recorded detected victim identifiers and spatial locations.",
    ],

    challenges: [
      "Accurate coordinate transformations between camera, robot, and map frames.",

      "Autonomous exploration in previously unknown environments.",

      "Reliable detection and localization of victim markers.",
    ],

    outcomes: [
      "Demonstrated autonomous environmental mapping and victim detection.",

      "Integrated exploration, localization, navigation, and perception into a unified robotic system.",
    ],

    image: "/images/projects/disaster-response-robot/1.jpg",
    gallery: [
      "/images/projects/disaster-response-robot/2.png",
      "/images/projects/disaster-response-robot/3.png",
      "/images/projects/disaster-response-robot/4.png",
    ],
    github: "https://github.com/pattala-s/Autonomous-Disaster-Response",

    featured: true,
  },

  // ==========================================
  // 03. THREE-LINK BIPED ROBOT
  // ==========================================

  {
    id: "three-link-biped",

    title: "Three-Link Biped Legged Robot",

    subtitle:
      "Gait Optimization and Feedback Control",

    category: "Control Systems",

    type: "Academic",

    description:
      "A legged robotics project focused on dynamic modeling, nonlinear trajectory optimization, and feedback control for stable and energy-efficient bipedal locomotion.",

    technologies: [
      "MATLAB",
      "Lagrangian Dynamics",
      "Trajectory Optimization",
      "Feedback Control",
      "Robot Kinematics",
      "Robot Dynamics",
    ],

    highlights: [
      "Developed a dynamic model of a three-link biped robot.",

      "Applied Lagrangian mechanics to formulate equations of motion.",

      "Implemented nonlinear trajectory optimization for gait generation.",

      "Evaluated feedback control for locomotion stability.",
    ],

    challenges: [
      "Generating dynamically feasible walking trajectories.",

      "Maintaining stability during locomotion.",

      "Balancing gait performance and energy consumption.",
    ],

    outcomes: [
      "Generated optimized bipedal walking trajectories.",

      "Evaluated locomotion stability and energy efficiency.",
    ],

    image: "/images/projects/three-link-biped/12.png",
    gallery: [],
    github: "https://github.com/pattala-s/Three-linked",

    featured: false,
  },

  // ==========================================
  // 04. COLLISION-AWARE PICK AND PLACE
  // ==========================================

  {
    id: "collision-aware-pick-and-place",

    title: "Collision-Aware Pick and Place",

    subtitle:
      "Robotic Manipulation and Motion Planning",

    category: "Robotic Manipulation",

    type: "Academic",

    description:
      "A robotic manipulation project integrating collision-aware motion planning, inverse kinematics, trajectory smoothing, and grasp-pose estimation for pick-and-place tasks in cluttered environments.",

    technologies: [
      "ROS2",
      "MoveIt2",
      "C++",
      "Python",
      "RRT",
      "Inverse Kinematics",
      "PointNet++",
      "Motion Planning",
      "RViz2",
    ],

    highlights: [
      "Developed motion-planning workflows for a robotic manipulator.",

      "Implemented inverse kinematics for target pose generation.",

      "Applied RRT-based planning and trajectory smoothing.",

      "Integrated grasp-pose estimation using point-cloud information.",

      "Evaluated collision-aware manipulation in cluttered scenes.",
    ],

    challenges: [
      "Finding collision-free trajectories in constrained workspaces.",

      "Generating feasible inverse kinematics solutions.",

      "Maintaining trajectory continuity and grasp feasibility.",
    ],

    outcomes: [
      "Developed an integrated robotic pick-and-place planning pipeline.",

      "Evaluated manipulation trajectories in simulation.",
    ],

    image: "",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 05. WOOD LOG MEASUREMENT
  // ==========================================

  {
    id: "wood-log-measurement",

    title: "Vision-Based Wood Log Measurement",

    subtitle:
      "Object Detection, Segmentation and Measurement",

    category: "Computer Vision",

    type: "Academic",

    description:
      "A computer vision system for detecting, counting, and estimating wood-log diameters using deep learning and image-processing techniques.",

    technologies: [
      "Python",
      "OpenCV",
      "Faster R-CNN",
      "Deep Learning",
      "Object Detection",
      "Image Processing",
    ],

    highlights: [
      "Developed a vision-based wood-log detection pipeline.",

      "Applied Faster R-CNN for object detection.",

      "Implemented image-processing workflows for counting and diameter estimation.",
    ],

    challenges: [
      "Detecting irregularly shaped and overlapping logs.",

      "Handling variations in appearance and image conditions.",

      "Obtaining reliable dimensional measurements.",
    ],

    outcomes: [
      "Demonstrated automated wood-log detection and counting.",

      "Evaluated vision-based diameter measurement.",
    ],

    image: "/images/projects/wood-log-measurement/18.png",
    gallery: [
      "/images/projects/wood-log-measurement/19.png",
      "/images/projects/wood-log-measurement/20.png",
    ],
    featured: false,
  },

  // ==========================================
  // 06. REINFORCEMENT LEARNING LOCOMOTION
  // ==========================================

  {
    id: "rl-humanoid-locomotion",

    title: "Reinforcement Learning for Humanoid Locomotion",

    subtitle:
      "Learning Stable Bipedal Walking Policies",

    category: "Robot Learning",

    type: "Academic",

    description:
      "A reinforcement learning project comparing PPO and SAC algorithms for learning stable bipedal locomotion in a simulated humanoid environment.",

    technologies: [
      "Python",
      "PyBullet",
      "PPO",
      "SAC",
      "Reinforcement Learning",
      "PyTorch",
      "Matplotlib",
    ],

    highlights: [
      "Trained PPO and SAC policies for simulated bipedal locomotion.",

      "Evaluated learned walking behavior and cumulative rewards.",

      "Applied phase-portrait analysis to assess gait stability.",

      "Compared policy performance across training configurations.",
    ],

    challenges: [
      "Learning stable locomotion behaviors.",

      "Reward design and training convergence.",

      "Evaluating gait quality beyond cumulative reward.",
    ],

    outcomes: [
      "Compared the locomotion behavior of PPO and SAC policies.",

      "Identified SAC as the more stable policy in the evaluated experiments.",
    ],

    image: "",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 07. SO-101 ROBOT LEARNING
  // ==========================================

  {
    id: "so101-imitation-learning",

    title: "SO-101 Robot Learning",

    subtitle:
      "Imitation Learning and Robotic Manipulation",

    category: "Robot Learning",

    type: "Personal",

    description:
      "A robotic manipulation project exploring demonstration collection, imitation learning, policy training, and simulation-to-hardware experimentation using the SO-101 robotic arm.",

    technologies: [
      "Python",
      "LeRobot",
      "PyTorch",
      "Isaac Sim",
      "ACT",
      "SmolVLA",
      "Behavioral Cloning",
      "Teleoperation",
    ],

    highlights: [
      "Developed a robotic manipulation experimentation workflow.",

      "Collected demonstrations using teleoperation.",

      "Trained and evaluated imitation learning policies.",

      "Explored ACT and SmolVLA approaches for manipulation tasks.",

      "Worked with simulation and physical robotic arm setups.",
    ],

    challenges: [
      "Collecting consistent and representative demonstrations.",

      "Handling variations in object position and robot behavior.",

      "Evaluating policy generalization and task success.",
    ],

    outcomes: [
      "Developed a reusable robot learning experimentation workflow.",

      "Evaluated learned manipulation policies for pick-and-place tasks.",
    ],

    image: "",
    gallery: [],
    github: "https://github.com/pattala-s/Robotic_Arm_SO101",

    featured: true,
  },

  // ==========================================
  // 08. EKF SENSOR FUSION
  // ==========================================

  {
    id: "ekf-sensor-fusion",

    title: "EKF-Based Outdoor Sensor Fusion",

    subtitle:
      "Robust GNSS and IMU Localization",

    category: "Sensor Fusion",

    type: "Academic",

    description:
      "An outdoor localization system combining GNSS and IMU measurements using an Extended Kalman Filter, with dead-reckoning fallback during GNSS outages.",

    technologies: [
      "ROS2",
      "Python",
      "C++",
      "EKF",
      "GNSS",
      "IMU",
      "Robot Localization",
      "Allan Variance",
      "Complementary Filter",
    ],

    highlights: [
      "Integrated GNSS and IMU measurement streams.",

      "Implemented Extended Kalman Filter-based state estimation.",

      "Performed IMU and magnetometer calibration.",

      "Evaluated localization during simulated GNSS outages.",

      "Implemented dead-reckoning fallback for unavailable GNSS measurements.",
    ],

    challenges: [
      "Sensor noise and IMU drift.",

      "GNSS signal interruptions.",

      "Covariance tuning and measurement consistency.",
    ],

    outcomes: [
      "Demonstrated fused outdoor localization.",

      "Evaluated state-estimation behavior during GNSS interruptions.",
    ],

    image: "/images/projects/ekf-sensor-fusion/13.png",
    gallery: [
      "/images/projects/ekf-sensor-fusion/14.png",
      "/images/projects/ekf-sensor-fusion/15.png",
      "/images/projects/ekf-sensor-fusion/16.jpg",
      "/images/projects/ekf-sensor-fusion/17.png",
    ],
    github: "https://github.com/pattala-s/EECE5554",

    featured: true,
  },

  // ==========================================
  // 09. MODEL PREDICTIVE CONTROL
  // ==========================================

  {
    id: "mpc-trajectory-tracking",

    title: "MPC-Based Trajectory Tracking",

    subtitle:
      "Predictive Control for Autonomous Vehicles",

    category: "Control Systems",

    type: "Personal",

    description:
      "A model predictive control implementation for vehicle lateral trajectory tracking under sensor noise and actuator constraints.",

    technologies: [
      "C++",
      "ROS2",
      "Model Predictive Control",
      "Optimization",
      "Vehicle Dynamics",
      "IMU",
    ],

    highlights: [
      "Implemented an MPC-based lateral control algorithm.",

      "Evaluated trajectory tracking under noisy sensor measurements.",

      "Incorporated actuator constraints into the control formulation.",

      "Analyzed cross-track error and tracking behavior.",
    ],

    challenges: [
      "Balancing tracking accuracy and control effort.",

      "Handling actuator limitations.",

      "Maintaining control performance under noisy measurements.",
    ],

    outcomes: [
      "Developed a predictive trajectory-tracking controller.",

      "Evaluated vehicle tracking performance under constrained conditions.",
    ],

    image: "",
    gallery: [],
    featured: false,
  },

  // ==========================================
  // 10. VISION-LANGUAGE-ACTION
  // ==========================================

  {
    id: "vla-manipulation",

    title: "Vision-Language-Action Manipulation",

    subtitle:
      "Language-Conditioned Robotic Pick and Place",

    category: "Robot Learning",

    type: "Personal",

    description:
      "A language-conditioned robotic manipulation pipeline exploring vision-language-action models for executing pick-and-place tasks in cluttered simulated environments.",

    technologies: [
      "Python",
      "PyTorch",
      "Isaac Sim",
      "OpenVLA-OFT",
      "LoRA",
      "Vision-Language Models",
      "Physical AI",
    ],

    highlights: [
      "Developed a language-conditioned manipulation pipeline in Isaac Sim.",

      "Applied LoRA fine-tuning to OpenVLA-OFT.",

      "Explored closed-loop robotic task execution.",

      "Incorporated collision, workspace, joint-limit, and velocity constraints.",
    ],

    challenges: [
      "Grounding language instructions in robotic actions.",

      "Handling cluttered manipulation environments.",

      "Maintaining safe and feasible robot motions.",
    ],

    outcomes: [
      "Developed a simulated language-conditioned manipulation workflow.",

      "Integrated motion constraints into policy execution.",
    ],

    image: "",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 11. AUTONOMOUS FIELD SPRAYING ROBOT
  // ==========================================

  {
    id: "autonomous-field-robot",

    title: "Autonomous Field Spraying Robot",

    subtitle:
      "Outdoor Navigation, Perception and Localization",

    category: "Autonomous Navigation",

    type: "Industry",

    description:
      "An autonomous outdoor robotic platform integrating precision GNSS localization, multimodal perception, autonomous navigation, and embedded systems for field spraying applications.",

    technologies: [
      "C++",
      "Python",
      "ROS2",
      "Nav2",
      "RTK GNSS",
      "Mosaic-X5",
      "EKF",
      "LiDAR",
      "Intel RealSense",
      "ESP32",
      "BMI270",
      "micro-ROS",
      "NVIDIA Jetson",
      "CANopen",
    ],

    highlights: [
      "Integrated RTK GNSS-based outdoor localization.",

      "Implemented GPS and IMU sensor fusion using EKF.",

      "Integrated stereo camera and 3D LiDAR perception.",

      "Applied voxel downsampling, RANSAC, and Euclidean clustering.",

      "Integrated A* global planning and DWB local planning using Nav2.",

      "Developed embedded sensor communication and CAN-based battery monitoring.",

      "Supported simulation validation and outdoor field trials.",
    ],

    challenges: [
      "GNSS interruptions and localization drift.",

      "Multisensor calibration and coordinate alignment.",

      "Real-time perception on embedded computing hardware.",

      "Reliable outdoor navigation and obstacle avoidance.",
    ],

    outcomes: [
      "Integrated an outdoor autonomous navigation stack.",

      "Validated localization, perception, and navigation through field testing.",

      "Developed embedded monitoring and diagnostic capabilities.",
    ],

    image: "",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 12. UNITREE G1 HUMANOID
  // ==========================================

  {
    id: "unitree-g1-humanoid",

    title: "Unitree G1 Humanoid Robotics",

    subtitle:
      "Simulation, State Estimation and Control",

    category: "Humanoid Robotics",

    type: "Research",

    description:
      "Humanoid robotics research focused on simulated upper-body manipulation, state estimation, trajectory control, and robotic telemetry analysis.",

    technologies: [
      "C++",
      "Python",
      "ROS2",
      "MuJoCo",
      "Unitree G1",
      "URDF",
      "EKF",
      "PID Control",
      "RViz2",
      "Matplotlib",
    ],

    highlights: [
      "Integrated the Unitree G1 robot description into MuJoCo simulation.",

      "Developed upper-body manipulation trajectories.",

      "Evaluated joint-space and Cartesian control approaches.",

      "Worked with IMU, joint encoder, and foot-contact measurements.",

      "Analyzed joint positions, torques, and end-effector tracking.",
    ],

    challenges: [
      "Accurate humanoid state estimation.",

      "Sensor synchronization and measurement consistency.",

      "Trajectory tracking and simulated robot dynamics.",
    ],

    outcomes: [
      "Developed a humanoid simulation and validation workflow.",

      "Evaluated upper-body manipulation and trajectory tracking performance.",
    ],

    image: "",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 13. HYBRID QUADRUPED ROBOT
  // ==========================================

  {
    id: "hybrid-quadruped",

    title: "Hybrid Quadruped Robot",

    subtitle:
      "Terrain-Aware Planning and Locomotion Control",

    category: "Autonomous Navigation",

    type: "Research",

    description:
      "A hybrid robotic locomotion research project combining terrain-aware path planning, walking and flying control strategies, and hardware-in-the-loop validation.",

    technologies: [
      "MATLAB",
      "Simulink",
      "Simscape",
      "A*",
      "PRM",
      "PID Control",
      "Bezier Trajectories",
      "Inverse Kinematics",
      "OptiTrack",
      "Speedgoat",
      "HIL",
    ],

    highlights: [
      "Developed terrain-aware planning using elevation and traversability information.",

      "Evaluated planning approaches using slope and roughness costs.",

      "Developed mode-specific locomotion controllers.",

      "Applied Bezier trajectories and inverse kinematics for walking.",

      "Worked with PID-based flight stabilization.",

      "Supported hardware-in-the-loop validation using Speedgoat.",
    ],

    challenges: [
      "Planning across uneven terrain.",

      "Selecting suitable locomotion modes.",

      "Maintaining control stability across different operating conditions.",

      "Aligning simulation behavior with experimental observations.",
    ],

    outcomes: [
      "Developed terrain-aware planning and control workflows.",

      "Evaluated hybrid locomotion through simulation and HIL experimentation.",
    ],

    image: "/images/projects/hybrid-quadruped/31.png",
    gallery: [],
    featured: true,
  },

  // ==========================================
  // 14. WEED CONTROL ROBOT
  // ==========================================

  {
    id: "weed-control-robot",

    title: "Weed Control Robot Using Computer Vision",

    subtitle: "Intelligent Agricultural Robotics and Precision Spraying",

    category: "Computer Vision",

    type: "Academic",

    description:
      "Developed an autonomous weed control robot that combines computer vision, embedded systems, and robotic automation to identify weeds and perform targeted herbicide spraying. The system uses R-CNN-based segmentation to distinguish weeds from crops, enabling precision agriculture while minimizing unnecessary herbicide application.",

    technologies: [
      "Python",
      "OpenCV",
      "R-CNN",
      "Computer Vision",
      "Image Segmentation",
      "Raspberry Pi",
      "Pi Camera",
      "GPIO Zero",
      "Embedded Systems",
      "Robot Navigation",
      "Motor Control",
      "Precision Agriculture",
    ],

    highlights: [
      "Integrated a Pi Camera with Raspberry Pi for real-time field image acquisition.",

      "Implemented computer vision processing using OpenCV to identify weeds in agricultural environments.",

      "Utilized an R-CNN model trained on weed segmentation data to distinguish weeds from crops.",

      "Implemented autonomous robot movement toward detected weed locations using the GPIO Zero library.",

      "Developed an automated spraying mechanism that activates the sprayer motor for four seconds upon reaching a detected weed.",

      "Integrated perception, navigation, and actuator control into an end-to-end agricultural robotics system.",
    ],

    challenges: [
      "Distinguishing weeds from crops using image segmentation.",

      "Integrating computer vision processing with embedded robotic hardware.",

      "Coordinating weed detection, robot movement, and targeted spraying.",

      "Minimizing unintended herbicide application to surrounding crops.",
    ],

    outcomes: [
      "Demonstrated automated weed detection and targeted herbicide spraying.",

      "Developed an integrated computer vision and embedded robotics pipeline.",

      "Demonstrated an alternative to indiscriminate herbicide spraying.",

      "Established a prototype supporting precision agriculture and sustainable weed management.",
    ],

    image: "/images/projects/weed-control-robot/21.jpg",
    gallery: [
      "/images/projects/weed-control-robot/22.jpg",
      "/images/projects/weed-control-robot/23.jpg",
    ],

    featured: true,
  },

  // ==========================================
  // 15. WHEELCHAIR-MOUNTED ROBOTIC ARM FOR QUADRIPLEGIC ASSISTANCE
  // ==========================================
  {
    id: "wheelchair-assistive-robot",
    title: "Wheelchair-Mounted Robotic Arm for Quadriplegic Assistance",
    subtitle: "Assistive Robotics, Kinematics and Human-Robot Interaction",
    category: "Robotic Manipulation",
    type: "Academic",
    description: "Designed and simulated a wheelchair-mounted Kinova Jaco robotic arm to support object retrieval for individuals with quadriplegia. The system combines forward and inverse kinematics, vision-based object localization, voice-command interaction and collision-aware motion planning.",
    technologies: [
      "MATLAB",
      "V-REP",
      "Kinova Jaco",
      "Forward Kinematics",
      "Inverse Kinematics",
      "Computer Vision",
      "Voice Commands",
      "Motion Planning",
      "Collision Avoidance",
      "Assistive Robotics"
    ],
    highlights: [
      "Modeled end-effector position and orientation from joint angles using forward kinematics.",
      "Derived inverse kinematics solutions for target positions and orientations, considering multiple joint configurations.",
      "Validated kinematic calculations using MATLAB and V-REP simulation.",
      "Integrated a vision and microphone-based interaction workflow for object selection and localization relative to the arm base.",
      "Developed collision-aware motion planning for object retrieval and return to a predefined configuration.",
      "Designed a compact home configuration for periods when the manipulator is not in use."
    ],
    challenges: [
      "Selecting feasible inverse kinematics configurations.",
      "Expressing detected object poses relative to the manipulator base frame.",
      "Avoiding obstacles and self-collisions in the simulated workspace.",
      "Coordinating voice commands, perception and manipulation for assistive use."
    ],
    outcomes: [
      "Developed and validated a simulated kinematic model of the wheelchair-mounted manipulator.",
      "Designed an integrated object selection and retrieval workflow.",
      "Demonstrated an assistive robotics concept focused on user independence and usability."
    ],
    image: "/images/projects/wheelchair-assistive-robot/25.gif",
    gallery: [
      "/images/projects/wheelchair-assistive-robot/26.gif",
    ],
    featured: true
  },

  // ==========================================
  // 16. REAL-TIME ROAD LANE DETECTION
  // ==========================================
  {
    id: "real-time-lane-detection",
    title: "Real-Time Road Lane Detection",
    subtitle: "OpenCV-Based Road Perception for Autonomous Driving",
    category: "Computer Vision",
    type: "Academic",
    description: "Developed a video-based road lane detection pipeline using OpenCV to identify and visualize lane boundaries through image preprocessing, edge detection, region-of-interest selection and lane fitting.",
    technologies: [
      "OpenCV",
      "Computer Vision",
      "Video Processing",
      "Grayscale Conversion",
      "Gaussian Blur",
      "Canny Edge Detection",
      "ROI Selection",
      "Contour Analysis",
      "Hough Transform",
      "Lane Fitting"
    ],
    highlights: [
      "Decoded video footage into individual frames for sequential image processing.",
      "Converted frames to grayscale and applied Gaussian blur to reduce image noise.",
      "Implemented Canny edge detection to highlight lane markings and road boundaries.",
      "Applied region-of-interest selection and contour analysis to isolate relevant road features.",
      "Calculated lane boundary coordinates and applied line or curve fitting techniques.",
      "Overlaid detected lane boundaries on video frames for real-time visualization."
    ],
    challenges: [
      "Suppressing image noise while preserving lane edges.",
      "Isolating relevant road features from unrelated image edges.",
      "Maintaining consistent lane visualization across sequential video frames."
    ],
    outcomes: [
      "Developed an end-to-end OpenCV lane detection pipeline.",
      "Demonstrated lane boundary detection and visualization on video footage.",
      "Established a road perception prototype relevant to autonomous driving and driver assistance research."
    ],
    image: "/images/projects/real-time-lane-detection/28.png",
    gallery: [
      "/images/projects/real-time-lane-detection/29.png",
      "/images/projects/real-time-lane-detection/30.png",
    ],
    github: "https://github.com/pattala-s/Real-time-road-lane-detection",

    featured: true
  },
];

// ==========================================
// REUSABLE PROJECT QUERIES
// ==========================================

export const featuredProjects = projects.filter(
  (project) => project.featured
);

export const projectCategories = [
  ...new Set(
    projects.map((project) => project.category)
  ),
];

export function getProjectById(id: string) {
  return projects.find(
    (project) => project.id === id
  );
}

export function getProjectsByCategory(
  category: ProjectCategory
) {
  return projects.filter(
    (project) => project.category === category
  );
}

export function getProjectsByType(
  type: ProjectType
) {
  return projects.filter(
    (project) => project.type === type
  );
}
