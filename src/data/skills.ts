
export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",

    title: "Programming Languages",

    description:
      "Software development and algorithm implementation.",

    icon: "code",

    color: "#7aa2f7",

    skills: [
      "C++",
      "Python",
      "C",
      "MATLAB",
      "Java",
      "Bash",
      "SQL",
    ],
  },

  {
    id: "robotics",

    title: "Robotics Frameworks",

    description:
      "Robotic software development and system integration.",

    icon: "bot",

    color: "#bb9af7",

    skills: [
      "ROS",
      "ROS2",
      "Nav2",
      "MoveIt2",
      "ros2_control",
      "micro-ROS",
      "RViz2",
      "URDF",
      "TF2",
      "DDS",
    ],
  },

  {
    id: "simulation",

    title: "Simulation and Digital Twins",

    description:
      "Robot modeling, simulation and validation.",

    icon: "box",

    color: "#7dcfff",

    skills: [
      "NVIDIA Isaac Sim",
      "MuJoCo",
      "Gazebo",
      "PyBullet",
      "MATLAB Simulink",
      "Simscape",
      "Speedgoat",
      "Hardware-in-the-Loop",
    ],
  },

  {
    id: "artificial-intelligence",

    title: "Artificial Intelligence and Robot Learning",

    description:
      "Learning-based perception and robotic manipulation.",

    icon: "brain",

    color: "#9ece6a",

    skills: [
      "PyTorch",
      "TensorFlow",
      "YOLOv8",
      "Faster R-CNN",
      "PointNet++",
      "LeRobot",
      "ACT",
      "SmolVLA",
      "OpenVLA-OFT",
      "PPO",
      "SAC",
      "Imitation Learning",
      "Reinforcement Learning",
    ],
  },

  {
    id: "perception",

    title: "Perception and Computer Vision",

    description:
      "Multimodal sensing and environmental understanding.",

    icon: "scan",

    color: "#e0af68",

    skills: [
      "OpenCV",
      "RGB-D Perception",
      "Stereo Vision",
      "Camera Calibration",
      "Object Detection",
      "Point Cloud Processing",
      "RANSAC",
      "ICP",
      "Voxel Downsampling",
      "Euclidean Clustering",
    ],
  },

  {
    id: "navigation",

    title: "Localization and Navigation",

    description:
      "Autonomous motion and robot state estimation.",

    icon: "navigation",

    color: "#7aa2f7",

    skills: [
      "SLAM",
      "RTAB-Map",
      "Cartographer",
      "AMCL",
      "Extended Kalman Filter",
      "Sensor Fusion",
      "Dead Reckoning",
      "A*",
      "DWB",
      "RRT",
      "PRM",
      "Occupancy Grids",
      "Costmaps",
    ],
  },

  {
    id: "control",

    title: "Control and Robot Dynamics",

    description:
      "Motion generation and feedback control.",

    icon: "activity",

    color: "#f7768e",

    skills: [
      "PID Control",
      "Model Predictive Control",
      "Forward Kinematics",
      "Inverse Kinematics",
      "Robot Dynamics",
      "Trajectory Optimization",
      "Trajectory Tracking",
      "Complementary Filtering",
      "Allan Variance",
    ],
  },

  {
    id: "embedded",

    title: "Embedded Systems and Hardware",

    description:
      "Hardware integration and edge computing.",

    icon: "cpu",

    color: "#bb9af7",

    skills: [
      "NVIDIA Jetson",
      "ESP32",
      "STM32",
      "Raspberry Pi",
      "Arduino",
      "IMU",
      "GNSS",
      "RTK GNSS",
      "LiDAR",
      "Intel RealSense",
      "Dynamixel",
      "Motor Encoders",
    ],
  },

  {
    id: "communication",

    title: "Communication Protocols",

    description:
      "Robotic device communication and networking.",

    icon: "network",

    color: "#7dcfff",

    skills: [
      "CAN",
      "CANopen",
      "I2C",
      "SPI",
      "UART",
      "TCP/IP",
      "UDP",
      "Ethernet",
      "GPIO",
      "Wi-Fi",
      "Serial Communication",
    ],
  },

  {
    id: "software",

    title: "Software Engineering",

    description:
      "Scalable software architecture and development.",

    icon: "terminal",

    color: "#9ece6a",

    skills: [
      "Spring Boot",
      "React",
      "REST APIs",
      "Object-Oriented Programming",
      "Design Patterns",
      "NumPy",
      "Pandas",
      "Eigen",
      "CMake",
    ],
  },

  {
    id: "devops",

    title: "Development and Testing",

    description:
      "Software reliability and engineering workflows.",

    icon: "git-branch",

    color: "#e0af68",

    skills: [
      "Linux",
      "Ubuntu",
      "Git",
      "GitHub",
      "Bitbucket",
      "Docker",
      "Jenkins",
      "CI/CD",
      "GoogleTest",
      "pytest",
      "JUnit",
      "SonarQube",
      "Jira",
      "Confluence",
      "Agile",
    ],
  },

  {
    id: "design-tools",

    title: "Engineering and Development Tools",

    description:
      "Mechanical design, prototyping and development.",

    icon: "wrench",

    color: "#f7768e",

    skills: [
      "VS Code",
      "Eclipse",
      "PlatformIO",
      "Jupyter",
      "Onshape",
      "SolidWorks",
      "Matplotlib",
    ],
  },
];

export const allSkills = [
  ...new Set(
    skillGroups.flatMap((group) => group.skills)
  ),
];
