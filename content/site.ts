// ─────────────────────────────────────────────────────────────────────────────
// Everything on the site that is not a project write-up lives in this file.
// Project pages live in content/projects/*.md
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: 'Pranav Ganesh Ram',
  shortName: 'Pranav',
  url: 'https://gpranav162.github.io',
  title: 'Pranav Ganesh Ram · Robotics',
  description:
    'MS Robotics student at the University of Michigan working on legged locomotion, learning-based control, and sim-to-real transfer. Looking for Summer 2027 internships.',
  email: 'pranavgr@umich.edu',
  links: {
    github: 'https://github.com/gpranav162',
    linkedin: 'https://www.linkedin.com/in/pranav-ganesh-ram',
    resume: '/resume.pdf',
  },
}

// The big headline card on the home page (the "Ballbot Always Wins" slot).
// Alternatives if you want to swap:
//   "Every robot falls. Mine learn to get back up."
//   "Simulation is a promise. Hardware is the proof."
export const catchphrase = {
  title: 'Gravity always wins… until the controller learns.',
  line: 'I build robots from the circuit board to the control policy, let the real world test them, and learn from every fall, chasing machines that move as naturally as living things do.',
}

export const hello =
  "Hello there! I'm Pranav, a first-year MS Robotics student at the University of Michigan. I've trained a quadruped to walk blind, flown five drones in formation, and benchmarked LiDAR odometry on a sensor that spins on a servo. Next, I want to work on control policies for machines that walk, balance, and assist people."

// "Now" panel on the home page. Update it monthly; `updated` shows as the stamp date.
export const now = {
  updated: '2026-11',
  lookingFor: 'Open to Summer 2027 internships',
  items: [
    { icon: 'wrench', label: 'Building', text: 'BotLab for ROB 550: SLAM and autonomous exploration' },
    { icon: 'book', label: 'Taking', text: 'ROB 501 Math for Robotics · ROB 550 Robotic Systems Lab' },
    { icon: 'target', label: 'Chasing', text: 'Legged locomotion, learning-based control, sim-to-real' },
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

export const about = {
  paragraphs: [
    'I studied Production Engineering at NIT Trichy, with a minor in Electrical and Electronics because I kept wanting to know what was inside the boxes I was designing. I graduated as the department’s gold medalist, but most of my real education happened in the RMI robotics club, which I later led.',
    'Since then I’ve worked in four very different places: a wheelchair startup in Chennai, a legged-robotics lab at IISc, a perception lab at IIT Madras, and the Neurobionics Lab at Michigan. The thread through all of it is getting controllers and estimators to survive contact with real hardware. Next, I want to build control policies for dynamic machines: quadrupeds, humanoids, prostheses, and autonomous vehicles.',
  ],
  // Leave empty to hide. Example: "I cook a mean sambar and a terrible pizza."
  personal: [] as string[],
}

// About page panels. `media` is the image name in public/media/about/ (any extension);
// until you add one, a comic-style placeholder is drawn instead.
export type Panel = { title: string; text: string; href: string; media: string; glyph: string }

export const journey: Panel[] = [
  { title: 'MS Robotics @ University of Michigan', text: 'Robot mathematics and a full-stack robotics systems lab (ArmLab, BotLab). 2026 to 2028.', href: 'https://robotics.umich.edu/', media: 'umich', glyph: 'M' },
  { title: 'Research Intern @ Neurobionics Lab', text: 'Simulation tooling for the Open-Source Leg: CAD to musculoskeletal model to MuJoCo. Remote, May to Oct 2025.', href: 'https://opensourceleg.org/', media: 'osl', glyph: 'OSL' },
  { title: 'Perception Intern @ IIT Madras', text: 'Calibrated a rotating LiDAR and benchmarked five scan-matching odometry methods. May to Jul 2025.', href: 'https://www.iitm.ac.in/academics/departments/department-of-mechanical-engineering', media: 'iitm', glyph: 'IITM' },
  { title: 'Robotics & Controls Intern @ IISc', text: 'Trained the DreamWaQ locomotion policy and deployed it on a 12-DoF quadruped. May to Jul 2024.', href: 'https://www.stochlab.com/', media: 'iisc', glyph: 'IISc' },
  { title: 'Mechatronics Intern @ Thryv Mobility', text: 'A tap-to-brake wearable for power-assist wheelchairs, idling at about 15 µA. Dec 2023 to Jan 2024.', href: 'https://www.thryvmobility.com/', media: 'thryv', glyph: 'µA' },
  { title: 'CGPA 9.82/10 @ NIT Trichy', text: 'B.Tech (Hons) in Production Engineering, minor in Electrical & Electronics. Gold Medalist. 2022 to 2026.', href: 'https://www.nitt.edu/home/academics/departments/prod/', media: 'nitt', glyph: 'NITT' },
]

export const positions: Panel[] = [
  { title: 'Head @ Robotics and Machine Intelligence (RMI)', text: 'Ran the technical projects and competition teams of NIT Trichy’s robotics club, and taught workshops to 150+ students and 100+ school kids. 2023 to 2026.', href: 'https://rmi.nitt.edu/', media: 'rmi', glyph: 'RMI' },
  { title: 'Research Ambassador @ Springer Nature', text: 'Organised campus events on open-access publishing and open science. 2025 to 2026.', href: 'https://www.springernature.com/gp/open-science', media: 'springer', glyph: 'OA' },
]

// "Trophy case" on the About page. The gold medal is mentioned elsewhere, so it isn't repeated here.
export const trophies = [
  { title: 'K.C. Mahindra Scholarship for Post Graduate Studies Abroad', when: '2026' },
  { title: 'International Society of Automation (ISA) Scholarship', when: '2026' },
  { title: 'Outstanding UG Final Year Project, top 10% of the department', when: '2026' },
  { title: 'Top 5 of 115+ teams, Robofest 4.0 Gujarat (Swarm Robotics)', when: '2024' },
  { title: '2nd Prize, TransfiNITTe hardware hackathon, NIT Trichy', when: '2023' },
]

export const skills: { group: string; items: string }[] = [
  { group: 'Control & learning', items: 'Deep RL (PPO), sim-to-real, PID and gain scheduling, kinematics (DH, PoE, IK)' },
  { group: 'Estimation & perception', items: 'EKF sensor fusion, ICP and NDT scan matching, camera calibration, OpenCV' },
  { group: 'Simulation & software', items: 'Isaac Gym, MuJoCo, OpenSim, Gazebo, ROS2, Python, C/C++, PyTorch, MATLAB/Simulink' },
  { group: 'Hardware & CAD', items: 'ESP32, Pixhawk/ArduPilot, Raspberry Pi, IMUs, LiDAR, PCB design (EasyEDA), Onshape, SolidWorks' },
]

// Publications page. Add new papers to the top of this list.
export type Publication = {
  slug: string
  title: string
  authors: { name: string; me?: boolean }[]
  venue: string
  series?: string
  year: string
  status: string
  summary: string
  findings: string[]
  keywords: string[]
  links: { label: string; href: string }[]
  project?: string
  bibtex: string
}

export const publications: Publication[] = [
  {
    slug: 'lidar-odometry-icaars-2025',
    title: 'Implementation and Analysis of 2D LiDAR Odometry via Scan Matching Techniques',
    authors: [{ name: 'Pranav G.', me: true }, { name: 'P.V. Manivannan' }],
    venue: 'International Conference on Advancements in Automation, Robotics and Sensing (ICAARS 2025)',
    series: 'Springer LNICST',
    year: '2025',
    status: 'Accepted · to appear Feb 2027',
    summary:
      'A real-world benchmark of five scan-matching odometry methods (ICP, multi-feature ICP, NDT, line-feature matching, and grid branch-and-bound) on a low-cost rotating single-beam LiDAR, comparing trajectory accuracy and runtime against a millimetre-accurate ground-truth path.',
    findings: [
      'Plain ICP is the fastest (about 30 to 50 ms per scan) but drifts the most (up to 0.12 m RMSE).',
      'Grid branch-and-bound is the most accurate (0.07 m RMSE) and the slowest (about 200 to 270 ms per scan), so it suits periodic relocalisation better than odometry.',
      'NDT and multi-feature ICP strike the balance (0.08 to 0.09 m RMSE at moderate cost), which makes them the practical choice for resource-constrained robots.',
    ],
    keywords: ['LiDAR odometry', 'Scan matching', 'ICP', 'NDT', 'Feature-based matching', 'Branch-and-bound'],
    links: [{ label: 'Preprint (PDF)', href: '/papers/lidar-odometry-preprint.pdf' }],
    project: 'lidar-odometry',
    bibtex: `@inproceedings{pranav2025lidar,
  title     = {Implementation and Analysis of 2D LiDAR Odometry via Scan Matching Techniques},
  author    = {G., Pranav and Manivannan, P. V.},
  booktitle = {International Conference on Advancements in Automation, Robotics and Sensing (ICAARS 2025)},
  series    = {Lecture Notes of the Institute for Computer Sciences, Social Informatics and Telecommunications Engineering},
  publisher = {Springer},
  year      = {2025},
  note      = {To appear}
}`,
  },
]
