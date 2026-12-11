
export interface Experience {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experience: Experience[] = [
  {
    id: "google-deepmind",

    company: "Google DeepMind (via HCL)",

    role: "Robotics Engineer",

    location: "Boston, Massachusetts, USA",

    startDate: "Apr 2026",

    endDate: "Present",

    category: "Industry",

    summary:
      "Robotics software development, teleoperation systems, hardware integration, and robot learning experimentation across multiple robotic platforms.",

    highlights: [
      "Developed and integrated ROS2 software for robotic teleoperation systems across different robotic platforms.",

      "Worked with leader-follower and Marionette-based teleoperation systems for robotic manipulation.",

      "Implemented software workflows for robot control, operator interaction, data collection, and system evaluation.",

      "Performed camera intrinsic and extrinsic calibration, robot alignment, and joint calibration.",

      "Supported robotic system commissioning, sensor integration, debugging, and acceptance testing.",

      "Contributed to robotic demonstration collection and learning policy evaluation.",

      "Designed mechanical fixtures, camera mounts, and robotic integration components.",
    ],

    technologies: [
      "C++",
      "Python",
      "ROS2",
      "FANUC",
      "Dynamixel",
      "Teleoperation",
      "Camera Calibration",
      "Robot Learning",
      "Linux",
      "Onshape",
      "Git",
    ],
  },

  {
    id: "experiential-robotics",

    company: "Institute for Experiential Robotics",

    role: "Robotics Research Assistant",

    location: "Boston, Massachusetts, USA",

    startDate: "Apr 2025",

    endDate: "Apr 2026",

    category: "Research",

    summary:
      "Humanoid robotics research focused on simulation, upper-body manipulation, control, and trajectory evaluation.",

    highlights: [
      "Worked with the Unitree G1 humanoid robot in MuJoCo simulation.",

      "Integrated robot descriptions and developed upper-body manipulation trajectories.",

      "Implemented and evaluated joint-space and Cartesian control approaches.",

      "Analyzed commanded and actual joint positions, joint torques, and end-effector accuracy.",

      "Worked with ROS2 telemetry and visualization for robotic state evaluation.",
    ],

    technologies: [
      "C++",
      "Python",
      "ROS2",
      "MuJoCo",
      "Unitree G1",
      "URDF",
      "PID Control",
      "RViz2",
      "Matplotlib",
    ],
  },

  {
    id: "graco",

    company: "Graco Inc.",

    role: "Robotics Engineer Intern",

    location: "Rogers, Minnesota, USA",

    startDate: "May 2024",

    endDate: "Dec 2024",

    category: "Industry",

    summary:
      "Developed autonomous navigation, localization, perception, and embedded software for an outdoor field spraying robotic platform.",

    highlights: [
      "Integrated RTK GNSS and IMU sensors for outdoor robot localization.",

      "Implemented EKF-based sensor fusion and evaluated dead-reckoning behavior during GNSS outages.",

      "Integrated stereo cameras and 3D LiDAR for obstacle detection and environmental perception.",

      "Implemented point cloud processing using voxel downsampling, RANSAC, and Euclidean clustering.",

      "Developed autonomous navigation workflows using ROS2 Nav2, A* global planning, and DWB local planning.",

      "Integrated ESP32-based IMU communication using micro-ROS.",

      "Implemented CAN-based battery monitoring and diagnostic software.",

      "Performed field testing, sensor calibration, and robotic system integration.",
    ],

    technologies: [
      "C++",
      "Python",
      "ROS2",
      "Nav2",
      "RTK GNSS",
      "EKF",
      "LiDAR",
      "Intel RealSense",
      "OpenCV",
      "ESP32",
      "micro-ROS",
      "NVIDIA Jetson",
      "CANopen",
      "Linux",
    ],
  },

  {
    id: "northeastern-teaching",

    company: "Northeastern University",

    role: "Graduate Teaching Assistant",

    location: "Boston, Massachusetts, USA",

    startDate: "Sep 2023",

    endDate: "May 2024",

    category: "Teaching",

    summary:
      "Supported graduate-level robotics education in robot sensing, navigation, localization, and sensor integration.",

    highlights: [
      "Mentored more than 50 graduate students in robotics laboratory assignments.",

      "Supported IMU, GNSS, LiDAR, and camera integration experiments.",

      "Guided students through sensor calibration, localization, mapping, and navigation algorithms.",

      "Assisted with debugging robotics software and experimental hardware.",
    ],

    technologies: [
      "Python",
      "C++",
      "ROS",
      "ROS2",
      "GNSS",
      "IMU",
      "LiDAR",
      "Sensor Fusion",
      "Localization",
    ],
  },

  {
    id: "silicon-synapse",

    company: "Silicon Synapse Lab",

    role: "Research Assistant",

    location: "Boston, Massachusetts, USA",

    startDate: "May 2023",

    endDate: "Sep 2024",

    category: "Research",

    summary:
      "Robotics research involving terrain-aware planning, legged locomotion, control systems, and simulation.",

    highlights: [
      "Developed terrain-aware path planning approaches using slope and roughness information.",

      "Worked with A* and probabilistic roadmap planning algorithms.",

      "Developed control approaches for robotic locomotion and experimental platforms.",

      "Worked with MATLAB, Simulink, and Simscape for modeling and simulation.",

      "Supported hardware-in-the-loop experimentation using Speedgoat.",
    ],

    technologies: [
      "MATLAB",
      "Simulink",
      "Simscape",
      "Python",
      "A*",
      "PRM",
      "PID Control",
      "Legged Robotics",
      "Speedgoat",
      "HIL",
    ],
  },

  {
    id: "accenture-ford",

    company: "Accenture — Ford Motor Company",

    role: "Application Development Associate",

    location: "India",

    startDate: "Jun 2021",

    endDate: "Jan 2023",

    category: "Software Engineering",

    summary:
      "Software development for automotive vehicle feature configuration and validation applications.",

    highlights: [
      "Developed backend REST APIs using Java and Spring Boot.",

      "Implemented service-layer validation logic for vehicle feature compatibility.",

      "Developed SQL queries for configuration data processing and validation.",

      "Worked with React-based application interfaces.",

      "Implemented automated test cases using JUnit and supported code quality validation using SonarQube.",

      "Collaborated within an Agile software development environment.",
    ],

    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "REST APIs",
      "SQL",
      "JUnit",
      "SonarQube",
      "Git",
      "Agile",
      "Jira",
    ],
  },

  {
    id: "experis",

    company: "Experis Services",

    role: "Robotics Engineer",

    location: "India",

    startDate: "Jul 2019",

    endDate: "Oct 2020",

    category: "Industry",

    summary:
      "Robotics software development involving autonomous navigation, computer vision, localization, and sensor fusion.",

    highlights: [
      "Developed perception software using C++ and computer vision techniques.",

      "Worked with stereo camera calibration and depth-based perception.",

      "Implemented sensor fusion approaches using depth, IMU, and encoder measurements.",

      "Integrated localization, mapping, and autonomous navigation algorithms.",

      "Worked with SLAM, Cartographer, AMCL, and path planning techniques.",
    ],

    technologies: [
      "C++",
      "Python",
      "ROS",
      "OpenCV",
      "EKF",
      "SLAM",
      "Cartographer",
      "AMCL",
      "A*",
      "Computer Vision",
    ],
  },
];
