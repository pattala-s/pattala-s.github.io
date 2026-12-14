
export interface Education {
  id: string;
  university: string;
  degree: string;
  specialization: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description: string;
  coursework: string[];
  activities: string[];
  logo: string;
  website: string;
}

export const education: Education[] = [
  {
    id: "northeastern-university",

    university: "Northeastern University",

    degree: "Master of Science in Robotics",

    specialization:
      "Electrical and Computer Engineering",

    location: "Boston, Massachusetts, USA",

    startDate: "Jan 2023",

    endDate: "May 2025",

    description:
      "Graduate education focused on intelligent robotic systems, autonomous navigation, perception, control, manipulation, and robot learning.",

    coursework: [
      "Robot Sensing and Navigation",
      "Mobile Robotics",
      "Legged Robotics",
      "Control Systems",
      "Advanced Computer Vision",
      "Assistive Robotics",
      "Reinforcement Learning",
      "Machine Learning",
      "Robot Kinematics and Dynamics",
    ],

    activities: [
      "Graduate Teaching Assistant",
      "Robotics Research Assistant",
      "Silicon Synapse Lab",
      "Robotics Software Development",
      "Autonomous Systems Research",
      "Hardware-in-the-Loop Simulation",
    ],

    logo: "/images/education/NEU.png",

    website: "https://www.northeastern.edu/",
  },

  {
    id: "cvr-college",

    university: "CVR College of Engineering",

    degree: "Bachelor of Engineering",

    specialization:
      "Electronics and Instrumentation Engineering",

    location: "Hyderabad, Telangana, India",

    startDate: "Jun 2017",

    endDate: "Jun 2021",

    description:
      "Undergraduate education in electronics, instrumentation, embedded systems, industrial automation, and control engineering.",

    coursework: [
      "Electronics",
      "Instrumentation",
      "Control Systems",
      "Embedded Systems",
      "Microcontrollers",
      "Industrial Automation",
      "Signal Processing",
      "Electrical Measurements",
    ],

    activities: [
      "Robotics Projects",
      "Embedded Systems Development",
      "Electronics Prototyping",
      "Engineering Design",
    ],

    logo: "/images/education/CVR.jpg",

    website: "https://cvr.ac.in/",
  },
];

export const highestEducation = education[0];
