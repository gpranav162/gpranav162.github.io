// ─────────────────────────────────────────────────────────────────────────────
// Everything on the site that is not a project page lives in this file.
// Edit the text here; the pages pick it up automatically.
// Project pages live in content/projects/*.md
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Pranav Ganesh Ram',
  shortName: 'Pranav',
  url: 'https://gpranav162.github.io',
  title: 'Pranav Ganesh Ram · Robotics',
  description:
    'MS Robotics student at the University of Michigan working on legged locomotion, learning-based control, and sim-to-real transfer. Looking for Summer 2027 internships.',
  tagline: 'I build robots end to end: the board, the firmware, the estimator, and the policy.',
  intro:
    'MS Robotics at the University of Michigan. Before this, I trained a quadruped to walk blind at IISc, benchmarked five LiDAR odometry methods on a low-cost spinning rangefinder, and flew five drones in formation.',
  email: 'pranavgr@umich.edu',
  links: {
    github: 'https://github.com/gpranav162',
    linkedin: 'https://www.linkedin.com/in/pranav-ganesh-ram',
    scholar: '', // add a Google Scholar link once the paper is indexed
    resume: '/resume.pdf',
  },
}

// "Now" panel on the home page. Keep it honest and update it monthly.
export const now = {
  updated: '2026-11-25',
  items: [
    { label: 'Studying', text: 'MS Robotics, University of Michigan (2026 to 2028)' },
    { label: 'Looking for', text: 'Summer 2027 internships in legged locomotion, control, and sim-to-real' },
    { label: 'Building', text: 'BotLab for ROB 550: SLAM and autonomous exploration on a differential-drive robot' },
    { label: 'Taking', text: 'ROB 501 (Mathematics for Robotics) and ROB 550 (Robotic Systems Lab)' },
  ],
}

export const researchInterests = [
  'Legged locomotion',
  'Model-based control',
  'Learning-based control',
  'Sim-to-real transfer',
  'Rehabilitation robotics',
  'Autonomous systems',
]

export type Experience = {
  when: string
  org: string
  lab?: string
  role: string
  place: string
  advisor?: string
  summary: string
  project?: string // slug of the related project page
}

export const experience: Experience[] = [
  {
    when: '2026 to now',
    org: 'University of Michigan',
    role: 'MS in Robotics',
    place: 'Ann Arbor, MI',
    summary: 'Coursework in robot mathematics and a full-stack robotics systems lab (ArmLab, BotLab).',
    project: 'armlab',
  },
  {
    when: 'May to Oct 2025',
    org: 'University of Michigan',
    lab: 'Neurobionics Lab',
    role: 'Robotics Research Intern',
    place: 'Remote',
    advisor: 'Prof. Elliott Rouse',
    summary:
      'Simulation tooling for the Open-Source Leg: a CAD-to-musculoskeletal-to-MuJoCo pipeline, a restructured OSL CAD model, and a signal-generator module.',
    project: 'opensim2mujoco',
  },
  {
    when: 'May to Jul 2025',
    org: 'IIT Madras',
    lab: 'Autonomous Vehicles Lab',
    role: 'Perception Research Intern',
    place: 'Chennai, India',
    advisor: 'Prof. P.V. Manivannan',
    summary: 'Calibration pipeline and a five-way scan-matching odometry benchmark on a low-cost rotating 2D LiDAR. First-author paper.',
    project: 'lidar-odometry',
  },
  {
    when: 'May to Jul 2024',
    org: 'IISc Bangalore',
    lab: 'Robert Bosch Centre for Cyber-Physical Systems',
    role: 'Robotics & Controls Intern',
    place: 'Bangalore, India',
    advisor: 'Prof. Shishir Kolathaya',
    summary: 'Implemented DreamWaQ, a blind RL locomotion policy, and deployed it on a 12-DoF quadruped with ROS2.',
    project: 'quadruped-rl',
  },
  {
    when: 'Dec 2023 to Jan 2024',
    org: 'Thryv Mobility',
    role: 'Mechatronics Engineering Intern',
    place: 'Chennai, India',
    summary: 'A wrist-worn tap-to-brake interface for a power-assist wheelchair, running at about 15 µA when idle.',
    project: 'tap-to-brake',
  },
  {
    when: '2022 to 2026',
    org: 'NIT Tiruchirappalli',
    role: 'B.Tech (Hons) Production Engineering, minor in EEE',
    place: 'Trichy, India',
    summary: 'Gold Medalist. CGPA 9.82/10, ranked first in the department three years running.',
  },
]

export type Publication = {
  title: string
  authors: string
  venue: string
  status: string
  takeaway: string
  links: { label: string; href: string }[]
  project?: string
}

export const publications: Publication[] = [
  {
    title: 'Implementation and Analysis of 2D LiDAR Odometry via Scan Matching Techniques',
    authors: 'Pranav G., P.V. Manivannan',
    venue: 'ICAARS 2025 · Springer LNICST',
    status: 'To appear, Feb 2027',
    takeaway:
      'On a low-cost rotating LiDAR, feature-based ICP and NDT give most of the accuracy of an exhaustive grid search at a third to half of its runtime.',
    links: [{ label: 'Preprint (PDF)', href: '/papers/lidar-odometry-preprint.pdf' }],
    project: 'lidar-odometry',
  },
]

export const honors = [
  {
    title: 'Gold Medalist, NIT Trichy',
    when: '2022 to 2026',
    text: 'Ranked first in the department for three consecutive years, and first of 1,000+ students university-wide in first year.',
  },
  {
    title: 'Outstanding UG Final Year Project',
    when: '2026',
    text: 'Top 10% of department projects, for the cognitive supply-chain twin.',
  },
  {
    title: 'Top 5, Robofest 4.0 Gujarat',
    when: '2024',
    text: 'Swarm Robotics category, out of 115+ teams nationally.',
  },
  {
    title: '2nd Prize, TransfiNITTe Hackathon',
    when: '2023',
    text: 'A warehouse robot using vision-based localisation and RFID.',
  },
]

export const leadership = [
  {
    title: 'Head, Robotics and Machine Intelligence (RMI)',
    org: 'NIT Trichy',
    when: '2023 to 2026',
    text: 'Ran the technical projects and competition teams of the official robotics club. Taught hands-on workshops to 150+ students on robot mechanics and to 100+ school students on robotics basics.',
  },
  {
    title: 'Research Ambassador',
    org: 'Springer Nature India',
    when: '2025 to 2026',
    text: 'Organised campus events on open-access publishing and open science.',
  },
]

// Each skill can point at the project that proves it.
export const skills: { group: string; items: { name: string; project?: string }[] }[] = [
  {
    group: 'Control & learning',
    items: [
      { name: 'Deep RL (PPO)', project: 'quadruped-rl' },
      { name: 'Sim-to-real', project: 'quadruped-rl' },
      { name: 'PID / gain scheduling', project: 'tap-to-brake' },
      { name: 'Kinematics (DH, PoE, IK)', project: 'armlab' },
    ],
  },
  {
    group: 'Estimation & perception',
    items: [
      { name: 'EKF sensor fusion', project: 'drone-swarm' },
      { name: 'Scan matching (ICP, NDT)', project: 'lidar-odometry' },
      { name: 'Camera calibration, PnP', project: 'armlab' },
      { name: 'OpenCV' },
    ],
  },
  {
    group: 'Simulation',
    items: [
      { name: 'Isaac Gym', project: 'quadruped-rl' },
      { name: 'MuJoCo', project: 'opensim2mujoco' },
      { name: 'OpenSim', project: 'opensim2mujoco' },
      { name: 'Gazebo', project: 'drone-swarm' },
      { name: 'Simulink', project: 'tap-to-brake' },
    ],
  },
  {
    group: 'Embedded & hardware',
    items: [
      { name: 'ESP32 / ESP-IDF', project: 'tap-to-brake' },
      { name: 'PCB design (EasyEDA)', project: 'tap-to-brake' },
      { name: 'Pixhawk / ArduPilot', project: 'sentry-drone' },
      { name: 'Raspberry Pi' },
      { name: 'IMUs, LiDAR' },
    ],
  },
  {
    group: 'Software',
    items: [
      { name: 'Python' },
      { name: 'C / C++' },
      { name: 'ROS2', project: 'quadruped-rl' },
      { name: 'PyTorch', project: 'quadruped-rl' },
      { name: 'MATLAB' },
      { name: 'Git' },
    ],
  },
  {
    group: 'CAD',
    items: [
      { name: 'Onshape', project: 'opensim2mujoco' },
      { name: 'SolidWorks' },
      { name: 'Creo' },
      { name: 'Fusion 360' },
    ],
  },
]

// About page. Replace the placeholder paragraph with something true and specific.
export const about = {
  paragraphs: [
    "I'm a first-year MS Robotics student at the University of Michigan. The part of robotics I like most is where the math meets the motor: a policy that was perfect in simulation meets a gearbox with backlash, or an EKF meets a GPS having a bad day.",
    'I studied Production Engineering at NIT Trichy, with a minor in Electrical and Electronics because I kept wanting to know what was inside the boxes I was designing. Most of my real education happened in the RMI robotics club, which I later led. We built drones that flew in formation, a drone that never had to land, and plenty of drones that crashed in between.',
    'Since then I have worked in four very different places: a wheelchair startup in Chennai, a legged-robotics lab at IISc, a perception lab at IIT Madras, and the Neurobionics Lab at Michigan. The thread through all of it is getting controllers and estimators to survive contact with real hardware. Going forward, I want to work on control policies for dynamic machines: quadrupeds, humanoids, prostheses, and autonomous vehicles.',
  ],
  // Leave empty to hide. Example: "I cook a mean sambar and a terrible pizza."
  personal: [] as string[],
}
