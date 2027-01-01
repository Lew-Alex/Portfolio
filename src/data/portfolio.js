// Every component reads from this file. Text in here is the site's copy:
// components only decide how it is laid out.
//
// Media item shape (carousels, galleries, blocks):
//   { type: 'image' | 'video', src: '/path', caption: 'Optional caption' }
//
// Detail-page sections are composed from typed blocks, rendered in order:
//   { type: 'prose',      title, paragraphs: [String] }
//   { type: 'spec-grid',  title, intro?, specs: [{ label, value }] }
//   { type: 'figure-grid', title, intro?, images: [{ src, caption }] }
//   { type: 'video',      title, video: { src, caption } }
//   { type: 'stats',      title, intro?, stats: [{ value, label, note? }] }
//   { type: 'gallery',    title, items: [{ type: 'image'|'video', src, caption }] }
//   { type: 'callout',    title, text }
//
// TODO(Alex): items marked TODO are the ones only you can fill in.

import {
  wroPhotos,
  wroCad,
  wroVideos,
  highStakesCad,
  highStakesVideos,
  overUnderPhotos,
  overUnderVideos,
  pushBackPhotos,
  pushBackCad,
  pushBackVideos,
} from './media'

/* ---------------------------------------------------------------------------
   Photo captions
   The photo lists in media.js are generated from the image folder, so captions
   belong here, keyed by filename. Anything without a line simply shows its
   index number in the gallery.
   --------------------------------------------------------------------------- */
function withCaptions(items, captions = {}) {
  return items.map((item) => ({
    ...item,
    caption: captions[item.src.split('/').pop()] || item.caption || '',
  }))
}

// TODO(Alex): one line per photo, keyed by filename.
const highStakesCadCaptions = {
  // 'hs-cad-01.jpg': 'X-drive module',
}

export const profile = {
  name: 'Alex Lewandowski',
  // Hero eyebrow: location · availability
  location: 'Ontario, Canada', // TODO(Alex): narrow to your city if you want
  availability: 'Available for Fall 2027 internships',
  role: 'Mechatronics Engineering @ University of Waterloo',
  // One line under the name: what you are, not what you want
  headline: 'Robotics · Embedded systems · Mechanical design',
  tagline: 'Seeking a Fall 2027 internship.',
  email: 'alexlewandowski08@gmail.com',
  resumeUrl: '/resume.pdf',
  avatar: '/images/avatar.jpg',
  // Portrait beside the name in the opening block.
  portrait: '/images/avatar.jpg',
  portraitCaption: '',

  // Hero photograph: off by default so the page opens on the type. Point this
  // at any wide image in public/ (e.g. '/images/high-stakes/hs-03.jpg') and a
  // captioned photo appears between the intro and the spec rows.
  heroImage: null,
  heroCaption: '',

  // Intro paragraphs, shown beside the hero buttons. Empty for now: the page
  // opens on the name, the role line and the buttons.
  intro: [],

  // Hero spec rows. Delete a row (or leave it empty) and it disappears.
  focus: 'Robot perception & SLAM · Controls · Embedded systems · Mechanical design',
  tools: 'C++ · Python · ROS 2 · Docker · Fusion 360 · ESP32 / Teensy · 3D printing',
  now: null, // TODO(Alex): what are you building right now? e.g. 'Building a custom robot vacuum'

  socials: [
    { label: 'GitHub', href: 'https://github.com/Lew-Alex', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/alex-lewandowski/', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:alexlewandowski08@gmail.com', icon: 'mail' },
  ],
}

// Contact section copy. Everything here is optional: with all three null the
// section runs heading → email → links and nothing else.
export const contact = {
  title: 'Get in touch',
  lead: null,
  statement: null,
}

export const about = {
  title: 'About',
  lead: null,
  // Soft backdrop behind the About section. Set to null to remove it.
  bgImage: '/images/about-bg.jpg',
  paragraphs: [
    "I'm a student focused on robotics, including mechanical design, embedded electronics, and control systems. I like building things that move and solving hard hardware problems.",
    'At the University of Waterloo, I’m on WATonomous’s humanoid team, where I work on perception and machine learning, helping our robot map its surroundings, keep track of where it is, and learn to move its arm.',
    'Before that, I spent four seasons on VEX Robotics Team 5225A, where I went from builder to head programmer and designer, writing the autonomous routines and designing the mechanisms they ran on.',
    'Outside of robotics, I race competitively as a skipper on a C420, with top 3 regatta finishes and an 11th-place finish at the C420 International Cork Regatta.',
  ],
}

// Skills: grouped the way a hiring reviewer scans them. TODO(Alex): trim or
// add as your experience changes; keep the groups to three or four.
export const skills = {
  Mechanical: ['CAD (Fusion 360, Onshape)', '3D printing', 'Mechanism design'],
  'Controls & estimation': ['Motion control', 'PID', 'Sensor fusion', 'Odometry'],
  Embedded: ['C/C++', 'FreeRTOS', 'ESP32', 'Teensy', 'Motor control', 'I2C & UART', 'PCB design'],
  Software: ['C++', 'Python', 'ROS 2', 'MuJoCo', 'Git', 'Docker'],
}

export const experience = [
  {
    role: 'Humanoid Perception & Learning Team Member',
    company: 'WATonomous, University of Waterloo',
    image: '/images/pioneer-humanoid-full.webp',
    imageAlt: 'The Pioneer humanoid standing on its support frame in the WATonomous workshop.',
    imagePortrait: true,
    companyUrl: 'https://github.com/WATonomous/pioneer_humanoid',
    dates: 'Sep 2026 – Present',
    location: 'Waterloo, ON',
    tags: ['Isaac Lab', 'MuJoCo', 'PPO', 'ROS 2', 'GTSAM / iSAM2', 'Python', 'Docker'],
    bullets: [
      'Trained a whole-body policy that climbs over boxes up to 0.89 m, with 84% success from standing in simulation.',
      'Raised the arm policy from 50% to 82% success at a 1 mm, 0.2° tolerance in simulation.',
      'Built SLAM backend and evaluation tools, and turned phone videos of rooms into physics scenes for the robot.',
    ],
    // Three pages: perception, arm control, whole-body learning.
    details: {
      slug: 'watonomous',
      label: 'Perception · SLAM & reconstruction',
      year: '2026–Present',
      description: 'Helping Pioneer work out where it is, and rebuilding real rooms it can be tested in.',
      image: '/images/watonomous-slam-map.png',
      heroCaption: 'Point-cloud map and estimated camera path (red) from one SLAM run.',
      repoUrl: 'https://github.com/WATonomous/pioneer_humanoid',
      tech: ['ROS 2', 'GTSAM / iSAM2', 'RTAB-Map', 'EVO', 'MuJoCo', 'C++', 'Python', 'Docker'],
      awardsLabel: 'Highlights',
      awards: [
        'Pose-graph SLAM backend (GTSAM and iSAM2)',
        'Repeatable SLAM benchmarks (RTAB-Map, EVO and Docker)',
        'Phone video to physics room (MuJoCo)',
      ],
      sections: [
        {
          type: 'prose',
          title: 'SLAM backend',
          wide: true,
          split: true,
          paragraphs: [
            'The backend takes keyframes and visual odometry, then uses loop closures to correct drift each time the robot recognises a place it has been.',
            'One wrong loop closure can bend the whole map. I fed it deliberately wrong ones, from 3 cm to 0.5 m off, and compared noise models that reduce their pull on the path.',
          ],
          sideImage: {
            src: '/images/loop_robustness_translation.png',
            alt: 'Path error against the size of a false loop closure for Gaussian, Huber and Cauchy noise models.',
            caption: 'Path error as a false loop closure gets worse, for three noise models.',
          },
        },
        {
          type: 'spec-grid',
          title: 'Testing SLAM fairly',
          specs: [
            { label: 'Data', value: 'Public TUM RGB-D sets and our own RealSense D455 recordings' },
            { label: 'Pipeline', value: 'Dockerized: convert the bag, run RTAB-Map, export the path, score it with EVO' },
            { label: 'Debugging', value: 'Transforms, timestamps, depth alignment and lost odometry across ROS 2 versions' },
          ],
        },
        {
          type: 'prose',
          title: 'Phone video to a physics room',
          wide: true,
          split: true,
          paragraphs: [
            'A phone video becomes a MuJoCo room with solid walls and furniture that moves when pushed, so Pioneer can be tested in a copy of a real space.',
            'The 3D scan comes from a teammate’s open-source tool (Allen Abraham’s 3D-reconstruction-by-iphone). I built the step from scan to physics room: straight walls, collision shapes, object weights, and a guide that lets a coding agent rebuild the furniture as clean parts.',
          ],
          video: {
            src: '/videos/reconstruction-room.mp4',
            poster: '/images/reconstruction-room-poster.jpg',
            caption: 'Pioneer in a room rebuilt from phone video. Its legs are animated here; no walking policy is running.',
          },
        },
        {
          type: 'prose',
          title: 'Navigation',
          wide: true,
          split: true,
          paragraphs: [
            'A C++ navigation stack in ROS 2 for a simulated wheeled robot. LiDAR fills a cost map, A* plans a route around obstacles, and Pure Pursuit follows it.',
          ],
          links: [
            { label: 'Navigation code · GitHub', href: 'https://github.com/Lew-Alex/Watonomous_Nav_ROS2' },
          ],
          video: {
            src: '/videos/watonomous-navigation.mp4',
            poster: '/images/watonomous-navigation.jpg',
            caption: 'The navigation stack running in simulation.',
          },
        },
      ],
    },
    seasons: [
      {
        slug: 'watonomous-rl',
        label: 'PolicyIK · Learned arm control',
        year: '2026–Present',
        description: 'A neural network that moves Pioneer’s 7-joint arm to a target pose, in place of a traditional solver.',
        image: '/images/policyik/demo-poster.jpg',
        heroVideo: {
          src: '/videos/policyik-c60-demo.mp4',
          poster: '/images/policyik/demo-poster.jpg',
          caption: 'Five goals in simulation, picked for looking clean. The arm moves faster here than the real one is allowed to.',
        },
        repoUrl: 'https://github.com/WATonomous/pioneer_humanoid/tree/InverseKinematics_RL',
        tech: ['PPO', 'Stable-Baselines3', 'MuJoCo', 'Python'],
        awardsLabel: 'Key results',
        awards: [
          { title: '50% → 82% success', note: 'Within 1 mm and 0.2° on 300 random goals' },
          { title: '0.26 mm median error', note: 'Final tool position' },
          { title: '93% away from joint limits', note: 'Up from 65%' },
        ],
        sections: [
          {
            type: 'prose',
            title: 'How it works',
            wide: true,
            split: true,
            paragraphs: [
              'The policy gets a goal pose for the gripper and outputs small joint movements 30 times a second until it arrives. Steps shrink near the goal so the last correction is fine.',
              'It is our version of the PolicyIK paper (Liu et al.), rebuilt for Pioneer’s arm and trained with PPO in MuJoCo. The environment and first baseline are the team’s shared work; the improvements below are mine.',
            ],
            sideImage: {
              src: '/images/policyik/fig5_reach_sequence.png',
              alt: 'The arm reaching a goal pose in four steps.',
              caption: 'Reaching one goal. Red is the target, cyan is the tool.',
            },
          },
          {
            type: 'prose',
            title: 'What made it better',
            wide: true,
            split: true,
            paragraphs: [
              'With the paper’s settings, training stalled about 10 mm from the goal. The random exploration was so large that each step could knock the arm about 10 mm off.',
              'Starting with less randomness got past that, reaching 73% success in under a third of the training time the old policy took to reach 55%. More training and averaged weights took it to 82%.',
            ],
            sideImage: {
              src: '/images/policyik/fig2_error_vs_time.png',
              alt: 'Tool-position error over an episode for the old policy, the new policy and the stalled run.',
              caption: 'Error while reaching. The new policy (C60) gets within 1 mm about 1.6 s sooner than the old one (v8).',
            },
          },
          {
            type: 'prose',
            title: 'Getting it ready for the real arm',
            wide: true,
            split: true,
            paragraphs: [
              'The real arm is limited to 90° per second, and this policy goes faster than that. Capping its speed drops success to 66%, or 82% if it also gets more time, so it still knows where to go but runs out of time.',
              'The next version is trained with the speed limit built in. Most remaining misses are goals close to a joint limit. All results are from simulation, with one training run per setup.',
            ],
            sideImage: {
              src: '/images/policyik/fig4_joint_speed_vs_cap.png',
              alt: 'Joint speed of the old and new policy against the real arm’s speed limit.',
              caption: 'Joint speed against the real arm’s limit.',
            },
          },
        ],
      },
      {
        slug: 'box-vault',
        label: 'Robot learning · Box vault',
        year: '2026–Present',
        description: 'A whole-body policy that walks Pioneer up to a box, climbs over it and carries on.',
        image: '/images/box-vault/poster.jpg',
        heroVideo: {
          src: '/videos/box-vault-demo.mp4',
          poster: '/images/box-vault/poster.jpg',
          caption: 'Three box heights in Isaac Sim. A walking policy brings the robot to each box and takes over again after landing. Self-collision is off in this demo.',
        },
        repoUrl: 'https://github.com/WATonomous/pioneer_humanoid/tree/alex/box-vault',
        tech: ['Isaac Lab', 'PPO', 'Motion retargeting', 'Policy distillation', 'Slurm', 'Python'],
        awardsLabel: 'Key results',
        awards: [
          { title: '84% success from standing', note: 'With random physics, pushes and sensor noise' },
          { title: 'Boxes up to 0.89 m', note: 'From 0.35 m, about waist height at the top end' },
          { title: 'No motion clip needed', note: 'It runs on its own balance, joints and the box position' },
        ],
        sections: [
          {
            type: 'spec-grid',
            title: 'How it was trained',
            intro: 'Each step removes something a real robot would not have.',
            specs: [
              { label: '1 · Copy a human', value: 'Human motion capture is fitted to Pioneer’s body, and a teacher policy learns to follow it.' },
              { label: '2 · Drop the clip', value: 'A student learns the same moves while seeing only its own body and the box.' },
              { label: '3 · Toughen it up', value: 'More PPO with pushes, sensor noise and errors in where the box is.' },
              { label: '4 · Start from standing', value: 'The starting pose shifts from mid-stride to standing as it improves, so a walking policy can hand over to it.' },
            ],
          },
          {
            type: 'spec-grid',
            title: 'How it handles trouble',
            intro: 'Step 3 policy, starting mid-stride, 3,500 attempts per test in simulation.',
            specs: [
              { label: 'Clean run', value: '96% get over' },
              { label: 'Noise and pushes', value: '93%' },
              { label: 'Box position off by up to 8 cm', value: '93%' },
              { label: 'Box depths it never trained on', value: '84%' },
            ],
          },
          {
            type: 'callout',
            title: 'Before the real robot',
            paragraphs: ['This is simulation only. Three things stand between it and hardware:'],
            items: [
              'Motor load: the elbows, wrists and ankles hit their peak torque. An 80% torque version works but copes badly with delay.',
              'A second simulator: in a rough MuJoCo copy it does not get over the 0.89 m box yet.',
              'Sensing: a real robot has to measure where the box is and how big it is.',
            ],
          },
        ],
      },
    ],
  },
  {
    role: 'Head Programmer, Designer & Strategist',
    company: 'VEX Robotics Team 5225A, The PiLons',
    companyUrl: '',
    dates: 'Jun 2022 – Jun 2026',
    location: 'Oakville, ON',
    image: '/images/high-stakes-robot.png',
    tags: ['C++', 'PID Control', 'Odometry', 'Fusion 360'],
    awardsSummary:
      'Design Award (2025 VEX Worlds) · Excellence Award (2025 Ontario Provincials) · Think Award (2024 & 2026 VEX Worlds)',
    bullets: [
      'Built an odometry system fusing gyroscope, encoder wheel, and distance-sensor data to track robot position to ±0.02 m',
      'Designed closed-loop PID and feedforward velocity controllers to drive real-time autonomous motion algorithms',
      'Applied kinematics and inverse kinematics to control robotic arm positioning for precise game-element manipulation',
      'Developed state machines to coordinate subsystem behavior across autonomous and driver-controlled phases',
    ],
    seasons: [
      {
        slug: 'over-under',
        label: '2023–2024 · Over Under',
        year: '2023–2024',
        description: 'Main programmer and mechanical designer on our Worlds-qualifying entry.',
        image: '/images/over-under-robot.jpg',
        // Main image in the hero band: 7th photo in the season's gallery.
        heroImage: '/images/over-under/ou-07.jpg',
        repoUrl: 'https://github.com/Lew-Alex/5225A-2023-2024',
        tags: ['C++', 'PID Control', 'Odometry'],
        awards: [
          'Think Award (2024 VEX Worlds)',
          '8th of 10,000+ teams in Autonomous Skills at Worlds',
          'Design Award (2024 Ontario Provincials)',
        ],
        // Season pages use the same block types as projects. Section 1 is always
        // the overview, and it runs the full column width.
        sections: [
          {
            type: 'prose',
            title: 'Overview',
            items: [
              "Served as main programmer and a core mechanical designer, owning the robot's codebase and contributing to key chassis and subsystem design decisions.",
              'Designed closed-loop PID and feedforward velocity controllers, tuning gains to reduce settling time and overshoot during autonomous motion.',
              'Filtered noisy distance sensor readings to correct accumulated drift in the odometry system, improving position accuracy over longer autonomous runs.',
            ],
          },
          {
            type: 'gallery',
            title: 'Photos',
            items: overUnderPhotos,
          },
          {
            type: 'gallery',
            title: 'Video',
            items: [
              { type: 'video', src: '/videos/over-under-1.mp4', caption: 'Driving and scoring on a mobile goal' },
              ...overUnderVideos,
            ],
          },
        ],
      },
      {
        slug: 'high-stakes',
        label: '2024–2025 · High Stakes',
        year: '2024–2025',
        description: 'Head programmer, designer, and strategist for our most decorated season.',
        // Standout season: renders a star in the experience list, puts the
        // season first there, and shows the star on the season page.
        // `bestLabel` is the hover/accessible text, not visible wording.
        best: true,
        bestLabel: 'Standout season',
        image: '/images/high-stakes-robot.png',
        repoUrl: 'https://github.com/Lew-Alex/5225A-2024-2025/tree/X-Drive',
        tags: ['C++', 'X-Drive', 'PTO', 'Odometry'],
        awards: [
          'Design Award (2025 VEX Worlds)',
          'Excellence Award (2025 Ontario Provincials, First Place)',
          '4th of 10,000+ teams in Autonomous Skills at Worlds',
        ],
        sections: [
          {
            type: 'prose',
            title: 'Overview',
            paragraphs: [
              "As head programmer, designer and strategist I owned the robot's codebase, but the work that mattered most happened between the CAD and the field: deciding which mechanisms were worth the weight, and which ones would break under a Worlds schedule.",
              'The robot hung four feet in the air as an endgame, on a base almost nobody else hung with: an X-drive with a power take-off that reused the drive motors to lift the robot.',
            ],
            items: [
              "Served as head programmer, designer, and strategist for one of the team's most important seasons, leading the robot codebase, contributing to mechanical design decisions, and shaping match strategy.",
              'Implemented two-wheel odometry fused with distance sensor data for accurate robot localization.',
              'Designed velocity controllers and PID-based motion algorithms for the X-drive to maximize speed during autonomous movement.',
              'Ran the autonomous routine as a macro during driver skills runs, improving consistency over manual control.',
              'Built an SD card logging system for debugging, along with state machines to coordinate every subsystem on the robot.',
              "Served as a core mechanical designer and builder, helping develop the team's only Tier 3 hang built on an X-drive base that season.",
              'Engineered a power take-off (PTO) system that repurposed the X-drive motors to power the hanging mechanism, an approach no other X-drive team had implemented that season.',
            ],
          },
          {
            // TODO(Alex): draft copy in both columns, written to be replaced.
            type: 'columns',
            title: 'Robot highlights',
            columns: [
              {
                title: 'Tier 3 hang',
                text: 'The robot hung from the Tier 3 bar at roughly four feet, on an X-drive base that no other team hung with that season.',
                contribution:
                  'I helped design and build the hang mechanism, and engineered the power take-off that drove it: the X-drive motors were repurposed to lift the robot instead of spinning the wheels.',
                videos: [
                  { type: 'video', src: '/videos/high-stakes-2.mp4', caption: 'Tier 3 hang' },
                  ...highStakesVideos,
                ],
              },
              {
                title: 'Autonomous Skills',
                text: 'Autonomous Skills is scored on the autonomous period alone. The team finished 4th of 10,000+ teams at Worlds.',
                contribution:
                  'I wrote the autonomous routines: two-wheel odometry fused with distance sensor data, PID velocity control for the X-drive, and a macro that replayed the routine during driver skills runs.',
                videos: [
                  {
                    type: 'video',
                    src: '/videos/high-stakes-1.mp4',
                    caption: 'Autonomous Skills: 4th at VEX Worlds',
                  },
                ],
              },
            ],
          },
          // The sections from here to "Code" are condensed from the team's
          // 2024-25 engineering notebook; the figures are cropped from it.
          {
            type: 'prose',
            title: 'Why an X-drive',
            wide: true,
            split: true,
            paragraphs: [
              'We picked the drivebase with a weighted decision matrix, counting autonomous ability and maneuverability most. The X-drive scored 36.5, ahead of the H-drive (32.5), square (31), mecanum (29.5) and drop-center (24) drives.',
              'The catch is that an X-drive is very sensitive to how its weight sits on the four wheels. We laid it out at about 18 × 16.5 inches, leaving room for a mobile goal at one end and a ring mechanism at the other.',
            ],
            sideImage: {
              src: '/images/high-stakes/nb-xdrive-layout.webp',
              alt: 'Top-down CAD layout of the X-drive with a mobile goal at one end and a ring at the other.',
              caption: 'The first X-drive layout, with a mobile goal and a ring for scale.',
            },
          },
          {
            type: 'prose',
            title: 'Reworking the base for the hang',
            wide: true,
            split: true,
            paragraphs: [
              'Deciding on a Tier 3 hang meant a heavier robot, so the drivebase went through more versions to make room for it:',
            ],
            items: [
              'Tried gearing down from 400 to 300 rpm. It was slower across the field (3.61 s against 2.80 s) and strafed worse, so we went back.',
              'Tried half-channels to save weight, then judged them too weak for everything the robot had to do.',
              'Moved the wheels back one inch, which opened up just enough space for a winch inside the drive.',
            ],
            sideImage: {
              src: '/images/high-stakes/nb-xdrive-module-cad.webp',
              alt: 'CAD views of an X-drive wheel pod with an omni wheel between two angled plates.',
              caption: 'CAD of an X-drive wheel pod.',
            },
          },
          {
            type: 'prose',
            title: 'How the Tier 3 hang works',
            wide: true,
            split: true,
            paragraphs: [
              'A piston-latched gear connects the two back drive pods to a capstan winch on each side, so the drive motors do the lifting: 33 W in total. Each winch runs one string to pull its linear slide up and another to pull it down.',
              'A pivoting hook at the top of each slide pulls the robot up a tier, passive hooks catch it, and the slides reach for the next rung. We climbed the outside of the corner, which is much harder for an opponent to defend than the inside.',
            ],
            sideImage: {
              src: '/images/high-stakes/nb-winch-built.webp',
              alt: 'Two views of the compact geared winch built into a drive pod.',
              caption: 'The winch, packed into an X-drive pod.',
            },
          },
          {
            type: 'spec-grid',
            title: 'Testing the hang',
            intro: 'Team tests recorded in the notebook.',
            specs: [
              { label: 'First winch', value: 'Two 11 W motors lifted 9 lb at 9.6 in/s' },
              { label: 'Motor and spool', value: 'Swapping one motor for a 5.5 W cost little; a 1.5 in spool clearly beat a 1 in one' },
              { label: 'Latch', value: 'Held up to 12 lb of opposing force' },
              { label: 'Full hang', value: 'After a hook redesign, 5 of 5 climbs succeeded (16.5–18.1 s) with a temporary test spool' },
              { label: 'Hooks', value: 'Sharpened to bite into the rung, with plastic on top so they could slide sideways and self-align' },
            ],
          },
          {
            type: 'prose',
            title: 'Odometry',
            wide: true,
            split: true,
            paragraphs: [
              'Two unpowered tracking wheels, one forward and one sideways, plus the IMU give the robot’s position. Every 10 ms the motion is modelled as an arc and added to the running position.',
              'We tuned the wheel diameter, offset and alignment, then drove a 15-second sample autonomous path at full speed. The tracked position finished only 0.75 inches from where the robot really was.',
            ],
            sideImage: {
              src: '/images/high-stakes/nb-odometry-arc.webp',
              alt: 'Geometry diagram of the arc model used to compute the change in position.',
              caption: 'The arc model behind each 10 ms update.',
            },
          },
          {
            // Written from the X-Drive branch of 5225A-2024-2025 (52 commits, all
            // mine). Claims here are things the code does; match results are on
            // the page above, not here.
            type: 'prose',
            title: 'Code',
            paragraphs: [
              'The robot code is about 7,000 lines of C++ on PROS for the V5 Brain, built on my own libraries rather than a motion-control package: PID, timers, tasks, a logger, and a state machine. The drivetrain, intake and lift each run as their own state machine, so a motion or mechanism can be interrupted cleanly when a new command comes in.',
            ],
          },
          {
            type: 'spec-grid',
            title: 'What the code does',
            specs: [
              { label: 'State machines', value: 'One generic Machine class over std::variant, with a state type per behaviour (drive: idle, move to target, move along line, follow path; lift: idle, redirect, reset, bottom stake, top stake, score, move to position). Changing state interrupts the running state, runs its transition handler under a mutex, and logs the change.' },
              { label: 'Odometry', value: 'A 10 ms task combines two tracking wheels with the gyro heading using the arc (chord) model, so the pose stays accurate through turns. It also tracks the changing effective radius of an omni wheel as it rolls.' },
              { label: 'Position resets', value: 'A pair of distance sensors average readings over a short window and correct for the robot angle, and corner resets refuse any reset that would jump the pose farther than a set limit, so a bad reading cannot teleport the robot.' },
              { label: 'Motion', value: 'A velocity controller for the X-drive. Distance and heading error become a target velocity, which goes through feedforward plus per-axis PID (strafe, forward, turn), with power scaled to stay inside 127. Moves end on position error, overshoot, stalled velocity, or a timeout, with selectable braking.' },
              { label: 'Autonomous', value: 'Red and blue routines (positive, negative, SAWP, elimination and qualification variants) chosen from a menu on the Brain screen, with the choice saved to the SD card, plus skills split into four parts. Driver skills can run the autonomous skills routine as a macro.' },
            ],
          },
          {
            type: 'prose',
            title: 'Logging and debugging tools',
            wide: true,
            split: true,
            sideImage: {
              src: '/images/high-stakes/log-visualizer-path.webp',
              alt: 'A logged autonomous skills run drawn as a red path over the High Stakes field.',
              caption: 'The visualizer drawing the path from one logged skills run (about 7,400 logged poses) over the field.',
            },
            paragraphs: [
              'Tuning meant reading what the robot actually did, so I built tools for it. The logger queues messages and writes them to numbered files on the SD card in batches (it warns on the controller if no card is inserted), and can also stream them over a radio link live. Three small tools read those logs:',
            ],
            items: [
              'radio_gui: a browser dashboard that draws the live robot pose over an image of the field and plots chosen variables with Chart.js while the robot runs.',
              'visualizer: a Flask app where I upload a match log and see the path the robot drove, drawn from the logged X/Y poses.',
              'scripts: Python utilities that filter a log down to the motions in it and total up the distance travelled between motion starts.',
            ],
            links: [
              { label: 'Robot code (X-Drive branch)', href: 'https://github.com/Lew-Alex/5225A-2024-2025/tree/X-Drive' },
            ],
          },
          {
            type: 'gallery',
            title: 'CAD',
            intro: 'Screenshots of the X-drive and hang assembly.',
            items: withCaptions(highStakesCad, highStakesCadCaptions),
          },
          {
            // TODO(Alex): placeholder build log. Dates and captions are stand-ins
            // written to be replaced. Each group is { when, items: [{ src,
            // caption }] }; add, delete or reorder groups and images freely.
            type: 'timeline',
            title: 'Build progression',
            intro: 'How the robot changed from the first sketch to the last match.',
            groups: [
              {
                when: 'Sep 2024',
                items: [
                  { type: 'video', src: '/videos/high-stakes-6.mp4', caption: 'First video of robot intaking.' },
                  { type: 'video', src: '/videos/high-stakes-5.mp4', caption: 'First autonomous routine.' },
                ],
              },
              {
                when: 'Oct 2024',
                items: [
                  { type: 'video', src: '/videos/high-stakes-7.mp4', caption: 'Mobile Goal Aligner' },
                  { type: 'video', src: '/videos/high-stakes-8.mp4', caption: 'Autonomous Progress' },
                  { src: '/images/high-stakes/hs-19.jpg', caption: 'Lift designing + build' },
                ],
              },
              {
                when: 'Nov 2024',
                items: [
                  { type: 'video', src: '/videos/high-stakes-10.mp4', w: 1152, h: 648, caption: 'Full Autonomous Routine' },
                  // Replaced the earlier second clip with IMG_7305.MOV (16s, 1080p).
                  // Kept the caption that was on that slot; change it if it no longer fits.
                  { type: 'video', src: '/videos/high-stakes-12.mp4', w: 1152, h: 648, caption: 'Part of Autonomous Skills' },
                ],
              },
              {
                when: 'Dec 2024',
                note: 'Competition on December 14th',
                items: [
                  { type: 'video', src: '/videos/high-stakes-13.mp4', w: 1152, h: 648, caption: '62 Point skills (World Record at the time)' },
                ],
              },
              {
                when: 'Jan 2025',
                items: [
                  { src: '/images/high-stakes/hs-20.jpg', caption: 'Start of rebuild' },
                ],
              },
              {
                when: 'Feb 2025',
                items: [
                  { type: 'video', src: '/videos/high-stakes-14.mp4', w: 1080, h: 1920, caption: 'Tier 3 High Hang Winch PTO Design' },
                  { src: '/images/high-stakes/hs-21.jpg', caption: 'Getting ready for provincials' },
                ],
              },
            ],
          },
        ],
      },
      {
        slug: 'push-back',
        label: '2025–2026 · Push Back',
        year: '2025–2026',
        description: "Head programmer, owning the robot's codebase for autonomous and driver control.",
        image: '/images/push-back/pb-10.jpg',
        // Big image at the top of the season page (falls back to `image` if omitted)
        heroImage: '/images/push-back/pb-10.jpg',
        repoUrl: '',
        tags: ['C++', 'PID Control', 'Odometry'],
        awards: [
          'Think Award (2026 VEX Worlds)',
          'Innovate Award (2026 Ontario Provincials)',
          '12th of 10,000+ teams in Skills',
        ],
        sections: [
          {
            type: 'prose',
            title: 'Overview',
            items: [
              "Served as main programmer, owning the robot's codebase for autonomous and driver control.",
              'Designed closed-loop PID and feedforward velocity controllers, tuning gains to reduce settling time and overshoot during autonomous motion.',
              'Filtered noisy distance sensor readings to correct accumulated drift in the odometry system, improving position accuracy over longer autonomous runs.',
            ],
          },
          {
            type: 'gallery',
            title: 'Photos',
            items: [
              ...pushBackPhotos,
              // Moved here from the High Stakes page: the photo is from Push Back.
              { type: 'image', src: '/images/push-back-robot.jpg', caption: 'Workbench between matches' },
            ],
          },
          {
            type: 'gallery',
            title: 'CAD',
            items: pushBackCad,
          },
          {
            type: 'gallery',
            title: 'Video',
            items: [
              { type: 'video', src: '/videos/push-back-2.mp4' },
              ...pushBackVideos,
            ],
          },
        ],
      },
    ],
  },
]

export const projects = [
  {
    slug: 'robot-dog',
    title: 'Robot Dog',
    year: '2026–Present',
    status: 'In progress',
    category: 'Robotics',
    role: 'Reinforcement learning · Simulation · Mechanical sizing',
    description: 'A dog-sized quadruped meant to run, jump and eventually track and catch a frisbee with onboard sensing.',
    heroCaption: 'The spine dog at an 8 m/s command in MuJoCo. Simulation only: nothing has been built.',
    image: '/images/robot-dog/poster-run-turn-catch.jpg',
    heroImage: '/images/robot-dog/poster-bound-8ms.jpg',
    details: [
      'A personal research and design project. The goal is a dog-sized quadruped that can run, jump and eventually track and catch a frisbee using only onboard sensing and compute. It is at the research and design stage: nothing is built or purchased yet, and every number so far is a starting assumption until it is measured.',
      'The first stage is a MuJoCo leg-sizing study, used to choose motors, gearing and leg lengths before buying hardware. It looks at a 30 cm jump, the torque needed for a trot, and the effect of a parallel knee spring, and it includes a first planar bounding model with and without a spine.',
    ],
    highlights: [
      'Built a parametric single-leg MuJoCo model and a motor torque-speed model to check whether a candidate motor, gear ratio and leg geometry can hit a 30 cm jump.',
      'Computed the joint loads over a single-leg trot cycle to compare against the motor limits.',
      'Started a planar bounding model that compares a rigid torso with a spine, using a periodic-orbit solver. It is simplified (symmetric legs, no balance control) and its results are exploratory.',
    ],
    tags: ['Quadruped', 'Reinforcement Learning', 'Simulation', 'Motor Sizing'],
    technologies: ['Python', 'MuJoCo', 'Stable-Baselines3 (PPO)', 'SciPy'],
    liveUrl: null,
    repoUrl: null,
    featured: false,
    meta: {
      timeline: '2026–Present',
      status: 'In progress',
      role: ['Research', 'Reinforcement learning', 'Simulation', 'Motor and leg sizing'],
    },
    recognitionLabel: 'Key results',
    recognition: [
      {
        title: '54 of 56 checks passed',
        note: 'Full test suite on the packaged walking models, all in simulation.',
      },
      {
        title: '7 of 7 catch scenarios',
        note: 'Nose within 10 cm of a target in space, from standing to a 3 m/s run, with no falls. It still needs a scripted jump assist.',
      },
      {
        title: '6.67 m/s spine dog',
        note: 'Held at an 8 m/s command in the last run. One run, with no control experiment behind the gain.',
      },
    ],
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        wide: true,
        split: true,
        paragraphs: [
          'Zora is a research-and-design project for a dog-sized quadruped that runs, jumps and eventually tracks and catches a frisbee on onboard sensing. Nothing has been built or purchased: every result on this page is a MuJoCo simulation result, and the robot’s masses, inertias and motor curves are assumptions until they are measured.',
          'So far the work covers sizing motors and legs with physics studies, two 3D robot models (a 12-joint dog and a 13-joint dog with a spine hinge), walking and “catch” policies trained with reinforcement learning, a test suite that stresses them, and an attempt to push the spine dog from about 4 m/s to 7–8 m/s.',
        ],
        video: {
          src: '/videos/robot-dog/01_run_turn_catch.mp4',
          poster: '/images/robot-dog/poster-run-turn-catch.jpg',
          caption: 'Run at 3 m/s, turn 30°, jump-catch a target (the red ball), keep running. The nose ends 7.4 cm from the target at 3.06 m/s. Played at 0.6× real time.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Results so far',
        intro: 'All simulation, from single deterministic trials unless noted. “Measured” means a script in the repo produced it; nothing here has run on hardware.',
        specs: [
          { label: 'Top walking speed (policy v7)', value: '4.99 m/s held at a 5 m/s command' },
          { label: 'Accelerate and brake', value: '0 to 4.5 m/s in 1.3 s, stopped in 2.5 s, no falls' },
          { label: 'Run, turn, keep going', value: 'Turned +43.8° in 1.3 s at 3 m/s, never below 2.9 m/s' },
          { label: 'Sideways shove at 2 m/s', value: 'Survived the largest push tested: 200 N, 1.7× body weight' },
          { label: 'Catch policy', value: '7 of 7 scenarios within 10 cm of the target, no falls' },
          { label: 'Full test suite', value: '54 of 56 checks passed on the packaged models' },
          { label: 'Spine dog (13 kg)', value: '6.2–6.3 m/s held at a 7 m/s command; 6.67 m/s at 8 m/s in the last run (one run each)' },
        ],
      },
      {
        type: 'prose',
        title: 'The robot models and the sizing studies',
        wide: true,
        split: true,
        paragraphs: [
          'Both MuJoCo models are generated from a parameters file, so every dimension has one source. The first has 12 joints (abduction, hip pitch and knee on each leg) and about 12 kg of guessed mass. The second adds a pitch hinge in the middle of the torso for 13 joints and a 13 kg target mass, with leg dimensions taken from a Fusion 360 side-view sketch. Anything the sketch cannot show, such as body width and spine range, is marked as a guess in the code.',
          'Before any RL, four single-leg physics studies sized the motors: a 1:1 gearing reached a 37 cm jump, so no belt is needed for about 30 cm; a bound asked for more peak torque per motor than a trot at the same speed (about 75 N m versus 19 N m at the front knee at 4 m/s); and a planar spine model found no gain over a rigid back (0.89× best case, against the 1.5× I was hoping for).',
          'Every joint uses one RobStride RS02 motor model (17 N m peak, 42.9 rad/s no-load, datasheet numbers I have not verified), with a torque-speed limit applied at every physics step and an external belt ratio per joint.',
        ],
        sideImage: {
          src: '/images/robot-dog/09_torque_speed.webp',
          alt: 'Torque-speed limit for each joint of the quadruped, falling linearly to zero at the motor no-load speed.',
          caption: 'The torque-speed limit applied to each joint. The straight-line curve is an assumption from datasheet peak and no-load numbers.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Simulation and control stack',
        specs: [
          { label: 'Physics', value: 'MuJoCo, 2 ms timestep' },
          { label: 'Control loop', value: 'Policy at 50 Hz; a PD controller (kp 80, kd 2) at every physics step' },
          { label: 'Action', value: 'Joint target = standing pose + 0.2 × action, so the policy only asks for offsets around standing' },
          { label: 'Observation', value: '51 numbers for the spine dog: gyro, gravity direction, body velocity, joint positions and velocities, previous action, and the command' },
          { label: 'Episode', value: '20 s; ends if the body tilts past about 45° or the torso drops below 0.22 m' },
          { label: 'Randomisation', value: 'Random shoves, body mass, friction, motor gain, start pose and sensor noise during training; none in evaluation' },
        ],
      },
      {
        type: 'prose',
        title: 'How the policy is trained',
        wide: true,
        split: true,
        paragraphs: [
          'The dog is an agent in a loop: it sees an observation, outputs an action, the simulator advances 20 ms, and a reward comes back. There is no demonstration data and no hand-written gait; walking, turning and catching emerge from the reward and the physics.',
          'I train with Proximal Policy Optimization (Stable-Baselines3). Each iteration collects 12,288 steps from parallel simulators, scores each action against what a value network expected (Generalised Advantage Estimation), then updates the policy with a clipped objective so no single update can move it too far from the data it was collected with. The learning rate adapts to keep the update size near a target, and a curriculum raises the top speed command as the dog improves, from 0.5 m/s in 0.25 m/s steps.',
        ],
        sideImage: {
          src: '/images/robot-dog/11_ppo_loop.webp',
          alt: 'Diagram of one control tick of the reinforcement learning loop between the policy and the simulator.',
          caption: 'One control tick of the training loop.',
        },
      },
      {
        type: 'prose',
        title: 'Reward design',
        wide: true,
        split: true,
        paragraphs: [
          'Most of the engineering time went into the reward, and it changed in four steps, each fixing a diagnosed problem:',
        ],
        items: [
          'v1 copied the walking dog’s reward and “walked” with a fast buzz: about 8.7 steps per foot per second, 0.07 s in the air, motors pinned at their peak torque. The reward could not tell a buzz from a stride.',
          'v2 added an air-time reward, a cycle penalty, and much larger torque and action-rate penalties.',
          'v3 scaled the tracking tolerance and the minimum cycle time with the command, because the curriculum had stalled around 4.5 m/s: the tracking gate demanded an error under 0.35 m/s at any speed, and the cycle cap forbade the step rate needed above 5 m/s.',
          'v4 faded the torque and action-rate penalties at high speeds, since running at 6 to 8 m/s needs a hard push-off and those penalties were written to stop a slow-speed buzz.',
        ],
        sideImage: {
          src: '/images/robot-dog/03_ppo_health_bound_v8.webp',
          alt: 'Six training-health plots for a 20M-step run: mean reward, action std, approximate KL, learning rate, explained variance and clip fraction.',
          caption: 'Training health for the 20M-step bound_v8 run: exploration noise falls, KL stays near its target, and the critic explains about 85–90% of return variance.',
        },
      },
      {
        type: 'prose',
        title: 'Locomotion results',
        wide: true,
        split: true,
        paragraphs: [
          'The 12-joint walker (policy v7) was trained for 10M steps on forward, sideways and turn commands, then run through a test suite of agility, acceleration, push, terrain, catch and limits checks. It passed 54 of 56. The two failures and the limits are part of the result: hills at level 0.5 and above failed, stairs above level 0.25 failed, slopes up to 10° were cleared but 15° fell, and a jump from a 1 m/s start missed its threshold by 9 cm.',
          'The thresholds were first guesses I set before looking at results, and each check is one deterministic trial.',
        ],
        sideImage: {
          src: '/images/robot-dog/08_test_suite.webp',
          alt: 'Summary chart of the test-suite results for the packaged models.',
          caption: 'Test-suite results for the packaged models (54 of 56 checks passed, run 2026-11-23).',
        },
      },
      {
        type: 'gallery',
        title: 'Walking clips',
        intro: 'Real-time clips from the repo’s own tests.',
        items: [
          { type: 'video', src: '/videos/robot-dog/08_agility_turn.mp4', w: 960, h: 540, caption: 'Agility test: cruise at 3 m/s, turn 45° while moving. Turned +43.8° in 1.34 s, slowest point 2.90 m/s.' },
          { type: 'video', src: '/videos/robot-dog/09_accel_brake.mp4', w: 960, h: 540, caption: 'Accel test: 0 to 5 m/s, hold, brake. 4.5 m/s in 1.28 s, stopped in 2.52 s. It was never trained to brake from 5 m/s on purpose.' },
          { type: 'video', src: '/videos/robot-dog/10_push_recovery.mp4', w: 960, h: 540, caption: 'Push test: a 100 N shove while walking at 2 m/s. It survived every push tested while walking, up to 200 N.' },
        ],
      },
      {
        type: 'prose',
        title: 'The catch policy',
        wide: true,
        split: true,
        paragraphs: [
          'The dog is standing, walking or running. At a random moment it is given a target point in space and a time T, and its nose must be at that point T seconds later. The policy starts from the walker’s weights, with 12 extra inputs about the target, time left, base height and stride phase, and a curriculum widens the target height, the allowed T and the start speed together.',
          'An honest finding: the jump needs about 0.4 rad of leg extension, but PPO’s exploration noise on the walking policy is about 0.1 rad, so random exploration almost never discovers a jump. I added a scripted 0.1 s leg-extension assist, timed to the stride. The policy chooses when and how to use it, but it has not learned to jump without it.',
        ],
        sideImage: {
          src: '/images/robot-dog/05_catch_training.webp',
          alt: 'Catch training curves showing the curriculum level climbing while the average score stays near 0.3.',
          caption: 'Catch training: the curriculum level climbs from 0.3 to about 0.93 while the score stays near 0.3, because targets get harder as the dog improves.',
        },
      },
      {
        type: 'gallery',
        title: 'Catch clips',
        intro: 'The packaged catch policy, played at 0.6× real time. All seven scenarios: no falls and the nose within 10 cm of the target. Distances vary slightly from run to run, so treat single numbers as indicative.',
        items: [
          { type: 'video', src: '/videos/robot-dog/02_stand_catch.mp4', w: 960, h: 540, caption: 'Standing, target 15 cm up: nose 1.6 cm away. A lunge, not a jump.' },
          { type: 'video', src: '/videos/robot-dog/03_stand_high_catch.mp4', w: 960, h: 540, caption: 'Standing, target 25 cm up: 4.9 cm, left the ground.' },
          { type: 'video', src: '/videos/robot-dog/04_walk_catch.mp4', w: 960, h: 540, caption: 'Walking at 1 m/s, catch, keep walking: 8.9 cm, barely inside the limit.' },
          { type: 'video', src: '/videos/robot-dog/05_run_catch.mp4', w: 960, h: 540, caption: 'Running at 2 m/s, catch, keep running: 6.9 cm, then 2.02 m/s.' },
          { type: 'video', src: '/videos/robot-dog/06_repeat_catch.mp4', w: 960, h: 540, caption: 'Three catches in a row: 2.0, 1.7 and 2.2 cm.' },
          { type: 'video', src: '/videos/robot-dog/07_hills_catch.mp4', w: 960, h: 540, caption: 'Standing on hilly ground: 1.1 cm.' },
        ],
      },
      {
        type: 'prose',
        title: 'The spine dog: pushing toward 7–8 m/s',
        wide: true,
        split: true,
        paragraphs: [
          'Early runs used an 18 kg body with belts on every joint, and 4.2 m/s was the ceiling. I rebuilt it for a 7–8 m/s goal: bare motors on the hips and abductions, 13 kg total, 1.5:1 knees and a 2:1 spine. A sweep of three PD gain settings picked 80/2, and the reward went through v2 to v4 because the curriculum stalled for specific, diagnosable reasons.',
          'Per-joint torque and gait diagnostics showed the motors were not the limit at 5 m/s and below, but at 6 to 7 m/s the knees and spine began saturating, and the gait there is a running gait with all four feet off the ground about 60% of the time.',
        ],
        sideImage: {
          src: '/images/robot-dog/01_spine_curriculum.webp',
          alt: 'Curriculum climb for each spine-dog training run.',
          caption: 'Curriculum climb per run: the top command speed each run reached over training.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Held speed by run (m/s, flat ground, no falls)',
        intro: 'Last 5 s of a 20 s episode, no randomisation. At an 8 m/s command, v4 to v7 all dropped to about 3 m/s (a slow gait, not a fall).',
        specs: [
          { label: 'v3', value: '4.55 at a 5 m/s command, 2.76 at 6; collapses above 5' },
          { label: 'v4', value: '4.75 at 5, 5.35 at 6, 5.70 at 7; relaxed effort penalties at high speed' },
          { label: 'v6', value: '4.98 at 5, 5.76 at 6, 6.28 at 7; further reward tuning stopped helping' },
          { label: 'v7 (spine freed)', value: '4.85 at 5, 5.66 at 6, 6.28 at 7; wider spine range' },
          { label: 'bound_v8', value: '4.95 at 5, 5.72 at 6, 6.25 at 7, 6.67 at 8; bounding reward, 20M steps' },
        ],
      },
      {
        type: 'prose',
        title: 'Does the spine do anything?',
        wide: true,
        split: true,
        paragraphs: [
          'In v6 the spine barely moved (standard deviation 0.03 rad of a ±0.6 rad range), and freezing it changed nothing. Freeing it in v7 did nothing for speed either. A spine pays off in a bound or gallop, but the dog trots on diagonal pairs and the reward never asked for anything else.',
          'So I added an opt-in term that pays for the front pair and the rear pair landing together, relaxed the body-tilt penalties, reopened the exploration noise, and trained 20M steps from v7 on a second computer. The dog never bounded: the pairs landed together only about 10% of the time on the ground. But at an 8 m/s command it held 6.65–6.67 m/s with no fall, where v4 to v7 had dropped to about 3.',
        ],
        video: {
          src: '/videos/robot-dog/14_spine_bound_8ms.mp4',
          poster: '/images/robot-dog/poster-bound-8ms.jpg',
          caption: 'bound_v8 at an 8 m/s command, half speed, side view. The yellow ball is the spine joint.',
        },
      },
      {
        type: 'spec-grid',
        title: 'What the spine actually does',
        intro: 'Held speed (m/s) for the final model with the spine moving normally, frozen at its own average action, or locked straight at action 0.',
        specs: [
          { label: '6 m/s command', value: 'Normal 5.72 · frozen 5.71 · locked 5.51' },
          { label: '7 m/s command', value: 'Normal 6.23 · frozen 6.24 · locked 2.44' },
          { label: '8 m/s command', value: 'Normal 6.65 · frozen 6.65 · locked 2.12' },
        ],
      },
      {
        type: 'prose',
        title: 'What the spine experiments show',
        wide: true,
        split: true,
        paragraphs: [
          'Freezing the spine at its average bend costs nothing, so its back-and-forth motion adds no speed. Locking it straight costs a lot at high speed: the dog collapses to about 2 m/s. At 6 to 8 m/s this body uses its spine as a fixed, speed-dependent posture, not as a flexing hinge.',
          'What it does not show: that the bound reward caused the speed gain. I did not run a same-length control without it, so the gain could come from the reward, the relaxed body penalties, the extra 20M steps, or luck, from a single run with one seed. Whether a fixed bent frame would do as well, and anything on hardware, is untested.',
        ],
        sideImage: {
          src: '/images/robot-dog/07_spine_use.webp',
          alt: 'Held speed with the spine normal, frozen at its average, and locked straight at 6, 7 and 8 m/s commands.',
          caption: 'Held speed with the spine normal, frozen at its average, and locked straight.',
        },
      },
      {
        type: 'gallery',
        title: 'Spine clips',
        intro: 'Side views from the spine-dog policies, at half speed. The title bar in each clip shows the spine angle.',
        items: [
          { type: 'video', src: '/videos/robot-dog/12_spine_bound_2ms.mp4', w: 960, h: 540, caption: 'bound_v8 at a 2 m/s command.' },
          { type: 'video', src: '/videos/robot-dog/13_spine_bound_6ms.mp4', w: 960, h: 540, caption: 'bound_v8 at a 6 m/s command.' },
          { type: 'video', src: '/videos/robot-dog/15_spine_bound_8ms_locked_straight.mp4', w: 960, h: 540, caption: 'The same model at 8 m/s with the spine locked at action 0: it crouches along at about 2 m/s.' },
          { type: 'video', src: '/videos/robot-dog/11_spine_v7_6ms.mp4', w: 960, h: 540, caption: 'The v7 policy, spine freed, at a 6 m/s command.' },
        ],
      },
      {
        type: 'prose',
        title: 'Lessons',
        wide: true,
        paragraphs: [
          'Reward shaping is most of the work. Most iteration went into diagnosing why a curriculum stalled, not into changing the algorithm.',
          'Exploration noise sets what is discoverable: the catch jump needed 0.4 rad of leg motion with 0.1 rad of noise.',
          'Check that a reward term measures what you meant. My first bounding term scored the existing trot at 64% because flight counted as synchronised, and I only found it by measuring the old policy against the new term before training.',
          'Probes can be wrong too. My first frozen-spine probe suggested the spine’s motion mattered; freezing at the policy’s own average action showed no loss at all, so what matters is the posture, not the motion.',
        ],
      },
      {
        type: 'callout',
        title: 'Limits and what I am not claiming',
        text: 'Everything is simulation: no hardware exists, and masses, inertias, belt efficiency, motor curves and the spine range are assumptions. Test thresholds were first guesses and each check is a single trial; training curves are single runs. The catch policy needs the scripted assist at run time, and “catching” means a sphere on the nose reaching a point in space (nothing grips and no frisbee is simulated). The spine dog’s speed gain has no control experiment behind it.',
      },
    ],
  },
  {
    slug: 'air-hockey-robot',
    title: 'Air Hockey Robot',
    year: '2026–Present',
    status: 'In progress',
    category: 'Robotics',
    role: 'Reinforcement learning · Perception · Electronics · Mechanical design',
    description: 'A robotic air-hockey table: a camera tracks the puck, and a policy trained in simulation decides where the mallet should go.',
    heroCaption: 'The powered gantry prototype mounted on the air hockey table.',
    image: '/images/air-hockey/gantry-poster.jpg',
    heroImage: '/images/air-hockey/gantry-poster.jpg',
    tags: ['Reinforcement Learning', 'Computer Vision', 'PCB Design', 'Simulation'],
    technologies: ['Python', 'PyTorch', 'Pygame', 'OpenCV', 'KiCad', 'Fusion 360', 'ESP32'],
    liveUrl: null,
    repoUrl: 'https://github.com/Lew-Alex/AirHockeyRobot',
    featured: false,
    meta: {
      timeline: '2026–Present',
      status: 'In progress',
      role: ['Reinforcement learning', 'Perception', 'PCB design', 'Mechanical design'],
    },
    recognitionLabel: 'Where it stands',
    recognition: [
      {
        title: 'Trained in simulation',
        note: 'A PPO agent trained from scratch scored more than it conceded against all four scripted opponents over 100 rounds each.',
      },
      {
        title: 'Puck tracking works on video',
        note: 'A webcam colour tracker follows the puck, with a latency test.',
      },
      {
        title: 'Gantry prototype is powered',
        note: 'The gantry is on the table and has been powered. No policy controls it yet, and the breakout PCB is designed but not ordered.',
      },
    ],
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        wide: true,
        split: true,
        paragraphs: [
          'A personal robotics project: a robotic air-hockey table in which a camera tracks the puck, a policy trained in simulation decides where the mallet should go, and an ESP32 is planned to drive two brushed DC motors.',
          'The software side runs today. I wrote a Pygame air-hockey simulator and a PPO agent from scratch that beats scripted opponents in simulation, a webcam puck tracker, and a latency test for the camera. The hardware is earlier: I designed a breakout PCB that has not been ordered, and I have a powered rail-and-belt gantry prototype on the table. No policy has controlled a real mallet yet.',
        ],
        video: {
          src: '/videos/air-hockey-gantry.mp4',
          poster: '/images/air-hockey/gantry-poster.jpg',
          caption: 'The powered gantry prototype mounted on the table.',
        },
      },
      {
        type: 'prose',
        title: 'How it works',
        wide: true,
        split: true,
        paragraphs: [
          'The planned data flow is: camera frames, puck detection, table coordinates, a filter, the policy, then a velocity command sent over serial to the ESP32. The ESP32 turns that into PWM and direction signals for the motor drivers, and encoders report the mallet position back.',
          'The Mac is meant to run perception and the policy, which decides 15 times a second and outputs a desired mallet velocity. The ESP32 only handles the low-level motor interface. The filter and the serial protocol between the Mac and the ESP32 are not written yet.',
          'The diagram marks what exists today and what is still planned.',
        ],
        sideImage: {
          src: '/images/air-hockey/system-flow.svg',
          alt: 'System flow: camera, puck tracking, filter, policy, ESP32, motor drivers and motors, with each stage marked built or planned.',
          caption: 'System flow. Solid boxes exist today; dashed boxes are planned.',
        },
      },
      {
        type: 'prose',
        title: 'Simulation and learning',
        wide: true,
        split: true,
        paragraphs: [
          'The simulator is a Pygame table scaled to a real 54 inch air-hockey table. It models puck drag, wall bounces, mallet-to-puck collisions that pass on the mallet’s velocity, a puck speed cap, and a limit on mallet acceleration. The policy never sees perfect state: I add Gaussian noise to the observed puck position and velocity to stand in for camera error.',
          'The policy sees 12 normalized values: the puck and mallet positions and velocities, plus where the puck is predicted to cross two lines on the robot’s side, computed by unfolding its wall bounces. It outputs a desired mallet velocity. There are full-game, defense and offense modes and six scripted opponents (passive, wanderer, chaser, attacker, idle, and a mix), with speeds that are my own picks, not measurements.',
          'The reward pays for goals, shots toward the goal and approaching the puck, and penalizes conceding, hitting backwards and wasted movement. I wrote the PPO trainer by hand rather than using a library: actor and critic networks, generalized advantage estimation, the clipped loss, gradient clipping and checkpoint resume. It checks that recomputed log-probabilities match the stored ones before each update.',
        ],
        video: {
          src: '/videos/air-hockey-simulation.mp4',
          poster: '/images/air-hockey/sim-poster.jpg',
          caption: 'The trained policy (blue, top) defends a shot from the scripted chaser (red), then counters and scores. One round picked from several; the full results are in the Results section.',
        },
        links: [
          { label: 'Simulator · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/src/AI_SIm/simulation.py' },
          { label: 'PPO trainer · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/src/AI_SIm/ppo_trainer.py' },
        ],
      },
      {
        type: 'prose',
        title: 'Results and experiments',
        wide: true,
        split: true,
        paragraphs: [
          'I scored each policy by goals scored and conceded over 100 rounds per scripted opponent, with no exploration noise. The best policy, with the puck capped at about 1.7 m/s, went 61 to 3 against the passive opponent, 92 to 3 against the wanderer, 33 to 13 against the chaser and 36 to 22 against the attacker. Each configuration was trained once, so differences of around ten goals are within noise.',
          'I ran these experiments with an evaluation trainer and parameter sweeps. Scoring by goals instead of by reward changed which ideas held up: two plausible guesses, that the movement penalty makes the robot do nothing and that scaling rewards down helps the critic, were tested and disproved. Shots looked slow because the simulator capped the puck at 0.85 m/s, so I made the cap a setting and raised it. Longer training from there turned two losing matchups into wins, as the chart shows.',
          'A much faster puck (about 3 m/s) and five times more drag both made the game harder, and the training runs I tried did not recover all of the loss. These policies are not validated on hardware, and I have not measured the real table’s puck speed.',
        ],
        sideImage: {
          src: '/images/air-hockey/training-results.png',
          alt: 'Bar chart of goals scored and conceded per 100 rounds against the chaser and attacker, before and after longer training.',
          caption: 'Goals per 100 rounds, before and after longer training (puck capped at about 1.7 m/s). One training run each.',
        },
      },
      {
        type: 'prose',
        title: 'Perception',
        wide: true,
        split: true,
        paragraphs: [
          'My first tracker is a webcam prototype: it crops to the table, converts to HSV, thresholds a yellow marker on top of the puck (the puck is red on a red-ish table), cleans the mask with morphology, filters regions by area and circularity, and tracks the centroid. Sliders tune the mask and a key records synchronized color and mask frames. Five unit tests pass.',
          'I also wrote a camera latency test that shows a source clock next to the received frame and stamps frames with the Mac’s clock, so the camera-to-Mac delay can be read from a screen recording. I have not recorded a latency result, so I do not quote one.',
          'A fast puck moves several centimetres between frames at 30 fps, which is why the camera side moved to high-frame-rate phone capture. I wrote the first version of that capture app, and ran my tracker on a phone recording of the real table, shown here. I have not measured end-to-end latency or tracking rate, and the filter with bounce handling and latency compensation is a proposal, not implemented.',
        ],
        video: {
          src: '/videos/air-hockey-tracking.mp4',
          poster: '/images/air-hockey/tracking-poster.jpg',
          caption: 'My yellow-marker puck tracker on a phone recording of the real table. The green ring marks the detected puck.',
        },
        links: [
          { label: 'Webcam tracker · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/src/perception/prototype/puck_tracker.py' },
          { label: 'Perception notes · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/docs/perception.md' },
        ],
      },
      {
        type: 'prose',
        title: 'Mechanical design',
        wide: true,
        split: true,
        paragraphs: [
          'The mallet moves on a rail-and-belt gantry. The carriage rides on black aluminium extrusion rails and is pulled by belts that run the length of the table to idler blocks at the far end, with 3D-printed and plate parts built around the rail. I designed the gantry in Fusion 360.',
          'The prototype is on the table now and has been powered up.',
          'Two brushed 775 motors (8200 rpm) drive the gantry. A first bench test on a power supply ran slower than I wanted, and I have not found the cause yet.',
        ],
        video: {
          src: '/videos/air-hockey-carriage.mp4',
          caption: 'The mallet carriage sliding along the rail.',
        },
        images: [
          { src: '/images/air-hockey/gantry-2.jpg', caption: 'The blue carriage on the rail, with the belt clamped to it.' },
          { src: '/images/air-hockey/gantry-3.jpg', caption: 'Belt path from the carriage along the rail to the idler block at the end.' },
          { src: '/images/air-hockey/gantry-1.jpg', caption: 'A white end plate bolted to the extrusion at the table edge.' },
        ],
      },
      // TODO(Alex): add the Fusion 360 CAD renders and mechanical design videos to the
      // 'Mechanical design' section above: more entries in `images`, or a `sideImage`.
      {
        // From AirHockey_FEA_Portfolio (report dated 2026-12-01). Every load,
        // material and support condition in the report is an assumption, and
        // the sections below say so.
        type: 'prose',
        title: 'Structural analysis',
        wide: true,
        split: true,
        paragraphs: [
          'Before committing to the gantry I ran first-pass FEA on the CAD, to check strength and, more importantly, stiffness. The model is the Fusion 360 assembly exported as a STEP file: 147 solid bodies and about 1.5 m across. Everything is assumed 6063-T5 aluminium (145 MPa yield), and the loads are placeholders: 2 kg at the carriage and 50 N hits. These are order-of-magnitude checks, not a design sign-off.',
          'The gantry (two 800 mm rails and a 20×20 cross beam) is too slender to mesh sensibly with solids, so I wrote a beam-element model in Python with NumPy and checked it against hand calculations. The result: strength is not the limit. Peak bending stress is under 10 MPa, a safety factor of 17 to 36. Stiffness is. The carriage sags 0.3 to 0.6 mm and the first mode sits around 21 to 31 Hz, which could matter for mallet precision and servo tuning.',
        ],
        video: {
          src: '/videos/air-hockey-fea-gantry-sag.mp4',
          poster: '/images/air-hockey/fea-gantry-sag-poster.jpg',
          caption: 'Python beam-element FEA: gantry sag under gravity and a 2 kg carriage, rail ends pinned. The sag is exaggerated about 118× (the true carriage drop is 0.61 mm).',
        },
      },
      {
        type: 'spec-grid',
        title: 'Gantry results',
        intro: 'Carriage movement from the beam model, with the rail ends pinned or fully fixed as the two bounds. How the rail ends are really bolted is the biggest unknown: it changes sag and first frequency by about 2×.',
        specs: [
          { label: 'Gravity + 2 kg', value: '0.61 mm sag pinned, 0.28 mm fixed' },
          { label: '50 N hit along X', value: '0.31 mm pinned, 0.28 mm fixed' },
          { label: '50 N hit along Y', value: '0.56 mm pinned, 0.16 mm fixed' },
          { label: 'First mode', value: 'About 21 Hz pinned, 31 Hz fixed (lumped-mass estimate)' },
          { label: 'Peak bending stress', value: 'Under 10 MPa, a safety factor of 17 to 36 on yield' },
          { label: 'Hand check', value: 'Cross beam alone, simply supported: 0.32 mm sag and about 28 Hz, in line with the model' },
        ],
      },
      {
        type: 'prose',
        title: 'Mounts and brackets',
        wide: true,
        split: true,
        paragraphs: [
          'I also checked two kinds of bracket under a 50 N load. A solid FEA of the rail bracket in Python (Gmsh and scikit-fem, about 46,000 quadratic tetrahedra) gave under 1 µm of movement and 0.4 MPa. A SolidWorks Simulation study of the motor corner mount, with its large bolted wing face fixed, gave 0.5 µm and 0.48 MPa, a safety factor over 300.',
          'A second SolidWorks run fixed only a small face on the thin curved wing instead. That gave 0.19 mm and 27 MPa, still a safety factor of about 5 but a very different picture. Nothing about the CAD changed between the two, only the assumed support, which is why the real bolt layout matters more than the mesh.',
        ],
        sideImage: {
          src: '/images/air-hockey/fea-solidworks-displacement.webp',
          alt: 'SolidWorks Simulation displacement plot of the motor corner mount under a 50 N load, with the largest movement at the top of the housing.',
          caption: 'SolidWorks Simulation displacement of the motor corner mount, fixed at one small wing face (deformation scale 137×, peak 0.19 mm).',
        },
      },
      {
        type: 'gallery',
        title: 'Analysis clips',
        intro: 'Two come from my own Python models and one from SolidWorks. Displacements are exaggerated in all of them so they are visible.',
        items: [
          { type: 'video', src: '/videos/air-hockey-fea-gantry-mode1.mp4', w: 990, h: 616, caption: 'Python modal estimate: first mode shape of the gantry, about 21 Hz with the rail ends pinned.' },
          { type: 'video', src: '/videos/air-hockey-fea-bracket-stress.mp4', w: 880, h: 660, caption: 'Python solid FEA: von Mises stress in the rail bracket under 50 N. Displacement exaggerated about 10,000× (the true maximum is 0.49 µm).' },
          { type: 'video', src: '/videos/air-hockey-fea-solidworks-mount.mp4', w: 1584, h: 872, caption: 'SolidWorks Simulation: static stress of the motor corner mount, slowed 8×.' },
        ],
      },
      {
        type: 'callout',
        title: 'What these results do and do not show',
        text: 'Material, loads and supports are all assumed, and the STEP file carries geometry only: no bolts, contacts or real loads. The analyses are linear static, with no impact, fatigue or buckling, and the bracket results have no mesh-convergence check. The two bracket studies are different parts, so they support each other but do not validate the Python solver against SolidWorks. Next: decide how the rail ends are mounted and rerun with that condition, add real mallet and puck loads, and check the first mode against the servo bandwidth. The cheapest likely improvements are rigid rail-end clamps, a mid-span rail support, or a stiffer profile.',
      },
      {
        type: 'prose',
        title: 'Electronics',
        wide: true,
        split: true,
        paragraphs: [
          'I designed an 86 × 64 mm, 2-layer breakout board for a Freenove ESP32 WROOM board, which plugs into two sockets and is powered over USB. It has connectors for two motor encoders, two motor outputs (PWM and direction), four limit switches, an e-stop sense input and a spare header. Series resistors and pull-downs hold the motor drivers at a defined input while the ESP32 boots.',
          'The board is defined in code, then checked with KiCad’s design-rule check and an independent net checker. That checker found a real bug the other checks missed: a helper had replaced a shared net’s pins on each call, so ground and the 3.3 V and 5 V rails each ended up on a single pin while the check reported the board clean. The board has not been ordered, assembled or tested, and I am also considering skipping it for a first prototype.',
        ],
        sideImage: {
          src: '/images/air-hockey/pcb-layers.png',
          alt: 'Breakout PCB layout showing both copper layers and four mounting holes.',
          caption: 'Breakout PCB layout: both copper layers and mounting holes.',
        },
        links: [
          { label: 'PCB generator · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/src/test_pcb/board.py' },
          { label: 'PCB notes · GitHub', href: 'https://github.com/Lew-Alex/AirHockeyRobot/blob/main/docs/pcb.md' },
        ],
      },
      {
        type: 'callout',
        title: 'Status and next steps',
        paragraphs: [
          'Simulation and perception prototypes run. The gantry prototype is built and powered; the electronics are designed but not built. Not done yet: ESP32 firmware, the serial protocol, the tracking filter, a measurement of the real puck speed, and any test of the policy on the physical table.',
        ],
        items: [
          'Measure the real puck speed and mallet limits, then retrain the policy for them',
          'Write the tracking filter with bounce handling and latency compensation',
          'Settle the motor driver, power supply and controller board, then write the firmware',
        ],
      },
    ],
  },
  {
    slug: 'wro-robot',
    title: 'WRO Robot',
    year: '2025–2026',
    status: 'Completed',
    category: 'Competitive Robotics',
    role: 'Mechanical design · Embedded programming · Motion control',
    description: 'Autonomous robot built for the World Robot Olympiad.',
    // TODO(Alex): this captioned the photograph it used to show ("The RoboMission
    // robot: ESP32 and Teensy 4.1 split between localization and sensing."), which
    // does not describe a CAD view, so it is hidden. Add a line for the render.
    heroCaption: '',
    details: [
      'Built for the World Robot Olympiad RoboMission challenge. An ESP32 runs driving, odometry and the mechanisms as FreeRTOS tasks, and a Teensy 4.1 reads the IMU and streams heading to it over a COBS-framed UART link.',
    ],
    highlights: [
      'Wrote the ESP32 firmware in C on ESP-IDF: motor, encoder, servo and pneumatic drivers, odometry, and motion control.',
      'Tracked position from a tracking wheel and IMU heading in a 10 ms FreeRTOS task, correcting drift against the field walls.',
      'Built path following with a look-ahead point, heading control and wheel velocity feedback.',
      'Wrote an on-board camera pipeline that classifies the colours of the game blocks.',
      'Wrote a 200-particle Monte Carlo localization filter and tested it in simulation.',
    ],
    image: '/images/wro-robot-1.jpg',
    // Main image in the hero band: the second CAD view.
    heroImage: '/images/wro/cad/wro-cad-02.jpg',
    media: [
      { type: 'video', src: '/videos/wro-robot-1.mp4', caption: 'Navigating the RoboMission course' },
      { type: 'image', src: '/images/wro-robot-2.jpg', caption: 'Early build, wired up' },
      { type: 'image', src: '/images/wro-robot-3.jpg', caption: 'Pneumatics and control board' },
    ],
    tags: ['Robotics', 'Autonomous Systems', 'ESP32', 'Odometry & Motion Algorithms'],
    technologies: [
      'C',
      'C++',
      'ESP-IDF',
      'FreeRTOS',
      'ESP32',
      'Teensy 4.1',
      'BNO085 IMU',
      'Quadrature encoders',
      'UART + COBS',
      'I2C',
      'Pneumatics',
      'Python',
      'Autodesk Fusion 360',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Lew-Alex/WRO-PiThons-2026',
    // 3D model viewer: off for now. The model moved out of public/ so a 34 MB
    // file stops shipping in the deploy. To bring it back:
    //   mv ~/Documents/Github/portfolio-assets-offline/robot.glb public/models/
    //   then set cadUrl: '/models/robot.glb'
    cadUrl: null,
    featured: true,
    meta: {
      timeline: '2025–2026',
      status: 'Completed',
      team: 'PiThons',
      role: ['Mechanical design', 'Embedded programming (ESP32 / Teensy 4.1)', 'Odometry & motion control'],
    },
    recognition: [
      {
        year: '2026',
        title: 'Qualified: California Invitational Open',
        context: 'World Robot Olympiad, after Nationals',
        note: 'The only robot in the field to use pneumatics and custom-designed electronics.',
      },
    ],
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        paragraphs: [
          'Built for the World Robot Olympiad RoboMission challenge, where the robot has to run the whole course on its own. It drives on two motors and handles the game pieces with three pneumatic grabbers, a servo lift and a rear arm.',
          'The work is split across two boards. An ESP32 runs the robot: driving, position tracking, the mechanisms and the run itself. A Teensy 4.1 does one job, reading the IMU and streaming heading to the ESP32.',
        ],
      },
      {
        type: 'spec-grid',
        title: 'Electronics',
        intro: 'Off-the-shelf parts, custom integration.',
        specs: [
          { label: 'Main controller', value: 'ESP32, firmware in C on ESP-IDF and FreeRTOS' },
          { label: 'IMU coprocessor', value: 'Teensy 4.1 reading a BNO085 over I2C' },
          { label: 'Link between boards', value: 'UART at 921,600 baud with COBS framing' },
          { label: 'Drive', value: 'Two DC motors with quadrature encoders, 5 kHz PWM' },
          { label: 'Position sensing', value: '38.5 mm tracking wheel, 16,384 counts per revolution' },
          { label: 'Mechanisms', value: 'Three pneumatic grabbers, servo lift and rear arm' },
          { label: 'Vision', value: 'Separate ESP32 camera module' },
          { label: 'Chassis', value: 'CAD-designed, 3D printed' },
        ],
      },
      {
        type: 'prose',
        title: 'Sensor drivers and communication',
        wide: true,
        split: true,
        sideImage: {
          src: '/images/wro/wro-18.jpg',
          alt: 'Top of the robot showing the ESP32 and Teensy 4.1 boards and their wiring.',
          caption: 'ESP32 on the left, Teensy 4.1 on the right.',
        },
        paragraphs: [
          'Everything the robot knows about its motion comes from drivers written for this build:',
        ],
        items: [
          'Heading: the Teensy requests rotation vectors from the IMU every 5 ms, converts the quaternion to yaw, and unwraps it so turning past 180° does not jump.',
          'Packets: yaw and the start button are packed into a small binary struct and COBS encoded, so a zero byte always marks the end of a frame and the ESP32 can resynchronize after a bad one.',
          'Encoders: GPIO interrupts on both edges of both channels decode the quadrature signal, with one reusable driver for all three encoders.',
          'Outputs: hardware PWM for the motors and servos, with servos stepped gradually where a sudden move would disturb a game piece.',
        ],
      },
      {
        type: 'prose',
        title: 'Odometry',
        wide: true,
        split: true,
        sideImage: {
          src: '/images/wro/wro-21.jpg',
          alt: 'Tracking wheel with a rotary encoder mounted in the 3D printed chassis.',
          caption: 'The tracking wheel and its encoder.',
        },
        paragraphs: [
          'A dedicated FreeRTOS task updates the robot’s position every 10 ms. It takes the distance rolled by the tracking wheel and the change in IMU heading, treats the motion as a short arc, corrects for the wheel sitting off the centre of rotation, and rotates the result into field coordinates.',
          'The pose is protected by a mutex, so the motion code always reads a consistent x, y and heading. Odometry drifts over a long run, so at several points the robot drives into a field wall and resets that coordinate to the known value.',
        ],
      },
      {
        type: 'prose',
        title: 'Motion control',
        wide: true,
        split: true,
        video: {
          src: '/videos/wro-robot-5.mp4',
          poster: '/images/wro/competition-run-poster.jpg',
          caption: 'A full run at competition',
        },
        paragraphs: [
          'The autonomous route is written as a series of straight lines and turns in field coordinates:',
        ],
        items: [
          'Line following: the robot projects its position onto the target line and steers toward a point a set distance ahead, so it curves back onto the path when it is off.',
          'Speed: set from the distance remaining and clamped between a minimum and maximum, then corrected with feedforward plus feedback on each wheel’s measured velocity.',
          'Turns: PD control on heading, always taking the shorter direction.',
          'Stopping: every move has a timeout so a blocked robot carries on, and ends with a short active brake that holds the wheels where they stopped.',
          'A reusable PID controller with an integral limit, dead zone and reset when the error changes sign.',
        ],
      },
      {
        type: 'prose',
        title: 'Camera vision',
        wide: true,
        paragraphs: [
          'I also wrote a pipeline that reads the block colours with an ESP32 camera, without a vision library. The competition code in the repository uses the button input instead.',
        ],
        items: [
          'Captures a 640 × 480 frame and thresholds it to black and white.',
          'Finds each block with a flood fill and filters out regions of the wrong size.',
          'Averages the colour at the centre of each region and picks the closest of blue, yellow, green or white.',
          'Sorts the results into a 3 × 4 grid and sends it over UART when asked.',
        ],
      },
      {
        type: 'prose',
        title: 'Particle filter localization',
        wide: true,
        split: true,
        video: {
          src: '/videos/wro-particle-filter.mp4',
          poster: '/images/wro/particle-filter-poster.jpg',
          caption: 'Simulation: true path (black), filter estimate (red), odometry alone (orange) and particles (purple).',
        },
        paragraphs: [
          'To correct drift without relying on walls, I added Monte Carlo localization to our C++ code, using a map of the competition field. I tested it in simulation:',
        ],
        items: [
          '200 particles, each moved by the odometry reading plus random noise.',
          'Each particle is scored by comparing two simulated floor light sensors with what the field map says it should see there.',
          'The position estimate is the weighted average, and the 50 weakest particles are replaced each step.',
          'In the simulated run shown, the filter averaged 7 mm of position error, against 59 mm for odometry alone.',
        ],
      },
      {
        type: 'figure-grid',
        title: 'Build',
        images: [
          { src: '/images/wro-robot-2.jpg', caption: 'Early build, wired up' },
          { src: '/images/wro-robot-3.jpg', caption: 'Pneumatics and control board' },
        ],
      },
      {
        type: 'gallery',
        title: 'CAD',
        intro: 'Screenshots of the assembly as designed.',
        items: wroCad,
      },
      {
        // One section, two carousels: photos on the left, video on the right.
        // Equal-width columns plus a shared frame ratio means the two frames
        // come out exactly the same height.
        type: 'media-split',
        title: 'Photos and video',
        leftTitle: 'Photos',
        photos: wroPhotos,
        rightTitle: 'Video',
        videos: wroVideos,
      },
    ],
  },
  {
    slug: 'differential-swerve-drive',
    title: 'Differential Swerve Drive System',
    year: '2025',
    status: 'Completed',
    category: 'Mechanical Design',
    role: 'Design · Gear train analysis · Control software',
    description: 'Custom swerve drive drivetrain using differential gearing for independent wheel steering and drive.',
    heroCaption: 'A single differential swerve module: two motors driving and steering through one planetary train.',
    details: [
      'A custom differential swerve drivetrain built for VEX V5. Each wheel module uses two motors so it can drive and steer at the same time, with the difference in motor speed causing the wheel to swivel. Went through two design iterations, from a single working module to a full four wheel chassis.',
    ],
    highlights: [
      'Used two 84:64 ring gears and a pair of 40:20 bevel gears to build a planetary gear system for each module, so both motors work together to drive and steer the wheel.',
      'Built a custom thrust bearing out of ten 4.5mm steel balls held equidistant in a 3D printed bearing cage, since no standard bearing fit the size needed for the module.',
      'Calculated gear ratios in Fusion 360 to hit a 6.5 ft/s target speed. Tested with slow motion video and measured the finished module at about 6.2 ft/s, close to the goal.',
      'Ran gear skip and stall tests under load along with basic structural tests, which showed the C-channels bending since they were only supported at the top. Fixed this in the second iteration with 3D printed triangle braces.',
      'Added a VEX EDR quadrature encoder to each module for closed loop feedback, replacing the default open loop VEX code.',
      'Wrote a custom vector class to handle Cartesian and polar coordinates, rotation, and scaling, used to turn joystick input into a target speed and angle for each module.',
      'Tested heat set insert hole sizes and built a soldering iron adapter to install them properly before finalizing the gear and bearing designs.',
      'Finished the chassis with two swerve modules and two omni wheel casters, mounting the V5 brain, radio, and battery to make a complete four wheel robot.',
    ],
    image: '/images/swerve-2.jpg',
    heroImage: '/images/swerve-2.jpg',
    media: [
      { type: 'video', src: '/videos/swerve-1.mp4', caption: 'Module testing' },
      { type: 'video', src: '/videos/swerve-2.mp4', caption: 'Full chassis driving' },
      { type: 'image', src: '/images/swerve-1.jpg', caption: '' },
      { type: 'image', src: '/images/swerve-2.jpg', caption: '' },
      { type: 'image', src: '/images/swerve-3.jpg', caption: '' },
    ],
    tags: ['CAD', 'Mechanical Design', 'Mathematical Modeling', 'Control Algorithms'],
    technologies: [
      'Autodesk Fusion 360',
      'VEX V5',
      'Planetary gear trains',
      'Custom thrust bearing',
      'VEX EDR quadrature encoders',
      'Closed-loop control',
      '3D printing',
      'C++',
    ],
    liveUrl: null,
    repoUrl: 'https://github.com/Lew-Alex/Differential-Swerve-Drive/tree/main/src',
    featured: true,
    meta: {
      timeline: '2025',
      status: 'Completed',
      role: ['Gear train design & analysis', 'CAD / 3D printing', 'Testing (stall, gear skip, speed)', 'Control software'],
    },
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        paragraphs: [
          'A custom differential swerve drivetrain built for VEX V5. Each wheel module uses two motors so it can drive and steer at the same time, with the difference in motor speed causing the wheel to swivel.',
          'It went through two design iterations, from a single working module to a full four-wheel chassis, and most of the second iteration came from what the first one broke.',
        ],
        wide: true,
        split: true,
        sideImage: {
          src: '/images/swerve-cad/chassis-render.webp',
          alt: 'Fusion 360 render of the four-wheel differential swerve chassis from above, with two swerve modules, two omni wheel casters, the V5 brain in the centre, and C-channel rails around the frame.',
          caption: 'The full chassis in Fusion 360: two swerve modules, two omni casters, and the V5 brain in the middle.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Design',
        intro: 'Everything below the shaft was designed and printed from scratch.',
        specs: [
          { label: 'Gear train', value: '2 × 84:64 ring gears + 40:20 bevel pair per module' },
          { label: 'Thrust bearing', value: 'Custom: ten 4.5 mm steel balls in a printed cage' },
          { label: 'Feedback', value: 'VEX EDR quadrature encoder per module' },
          { label: 'Chassis', value: '2 swerve modules + 2 omni casters' },
          { label: 'Target speed', value: '6.5 ft/s (measured ≈6.2 ft/s)' },
        ],
      },
      {
        type: 'prose',
        title: 'Inside a module',
        wide: true,
        split: true,
        paragraphs: [
          'Each module uses two 84:64 ring gears and a pair of 40:20 bevel gears as a planetary train, driven by two motors. The difference in motor speed swivels the wheel, so one module can drive and steer at the same time.',
          'The section view shows how the gear train, bevel pair and wheel fit together in a single module.',
        ],
        sideImage: {
          src: '/images/swerve-cad/module-section.webp',
          alt: 'Cross-section of a differential swerve module in Fusion 360, with each part hatched in a different colour.',
          caption: 'Cross-section of a module, with each part hatched in its own colour.',
        },
      },
      {
        type: 'figure-grid',
        title: 'Module views',
        images: [
          { src: '/images/swerve-cad/module-render.webp', caption: 'Shaded view of a module: the two motors, ring gear and wheel.' },
          { src: '/images/swerve-cad/module-lines.webp', caption: 'The same view as an outline drawing.' },
        ],
      },
      {
        type: 'figure-grid',
        title: 'Top view and chassis outline',
        images: [
          { src: '/images/swerve-cad/module-top.webp', caption: 'Top view of a module: the ring gear with its two driving pinions.' },
          { src: '/images/swerve-cad/chassis-lines.webp', caption: 'Outline drawing of the full chassis.' },
        ],
      },
      {
        type: 'prose',
        title: 'Testing & failures',
        paragraphs: [
          'Gear skip and stall tests under load showed the C-channels bending, since they were only supported at the top. The second iteration fixed that with 3D printed triangle braces, and the same test cycle pushed the module to its measured speed.',
          'Heat set inserts were the other quiet failure mode: hole sizes were tested and a soldering iron adapter built before the gear and bearing designs were finalized.',
        ],
      },
      {
        type: 'gallery',
        title: 'Gallery',
        // w/h are the sizes the browser displays (EXIF rotation applied), so the
        // columns reserve the right box before each file loads.
        items: [
          { type: 'video', src: '/videos/swerve-1.mp4', w: 1080, h: 1920, caption: 'Module testing' },
          { type: 'video', src: '/videos/swerve-2.mp4', w: 1080, h: 1920, caption: 'Full chassis driving' },
          { type: 'image', src: '/images/swerve-1.jpg', w: 3024, h: 4032, caption: 'Module, gear train' },
          { type: 'image', src: '/images/swerve-2.jpg', w: 4032, h: 3024, caption: 'Assembled module' },
          { type: 'image', src: '/images/swerve-3.jpg', w: 4284, h: 5712, caption: 'Chassis' },
        ],
      },
    ],
  },
  {
    slug: 'robotic-hand',
    title: 'Robotic Hand',
    year: '2024',
    status: 'Completed',
    category: 'Robotics',
    role: 'Design · Fabrication · Firmware',
    description: 'A five-fingered robotic hand with a rotating wrist and elbow, driven entirely from the forearm.',
    heroCaption: 'Eleven servos, no external wiring. The hand, wrist and forearm as a single assembly.',
    details: [
      "This robotic hand grips a 250g+ spherical object using five actuating fingers, a rotating wrist, and an elbow, mimicking the dexterity of a human arm with no external wiring. Each finger uses a string push-pull mechanism driven by MG90S servos in the forearm, routed through full-length slits instead of holes to cut friction, with elastic tension pulling fingers back to a neutral position. The wrist rotates through a small drive gear turning a ring gear seated in a 45mm bearing, while two MG996R servos handle wrist flexion and elbow motion. Eleven servos in total were controlled from a Raspberry Pi Pico running bare-metal C against the Pico SDK, using structs and enums to mimic object-oriented behavior while manually configuring PWM slices and channels for each one. Iterated through several finger and forearm CAD revisions to fix string binding and print sag before finishing a fully assembled hand, wrist, and forearm.",
    ],
    highlights: [
      'Designed a string push-pull finger mechanism with full-length slits instead of circular holes, eliminating the excess friction that stalled earlier prototypes and letting the string self-align during motion.',
      'Used elastic tension to return each finger to a neutral position, removing the need for a second dedicated actuator per finger.',
      'Added a vertical joint to each finger by pulling its two control strings asymmetrically, giving fingers a horizontal tilt in addition to curling.',
      'Geared wrist rotation through a small drive gear turning a ring gear mounted on a 45mm bearing, keeping rotation within a ±45° range while routing string through a printed string router to avoid tangling.',
      'Programmed all 11 servos on a Raspberry Pi Pico in bare-metal C using the Pico SDK, manually configuring PWM slices and channels and using structs and enums in place of classes.',
      'Diagnosed a current-limited power delivery issue where actuating more than 4 fingers at once caused servos to stall, tracing it to thin breadboard wiring.',
      'Fixed print-sag-induced tolerance loss in the forearm with a custom printed gasket to restore clamping force after long prints deformed the housing.',
      'Iterated finger and hand CAD through a decision matrix scoring each concept on ease of construction, functionality, efficiency, and reliability before settling on the final design.',
    ],
    image: '/images/robotic-hand-1.jpg',
    heroImage: '/images/robotic-hand-1.jpg',
    media: [
      { type: 'image', src: '/images/robotic-hand-1.jpg', caption: '' },
      { type: 'image', src: '/images/robotic-hand-2.jpg', caption: '' },
    ],
    tags: ['Robotics', '3D Printing', 'Embedded'],
    technologies: [
      'Raspberry Pi Pico (bare-metal C)',
      'Pico SDK',
      'MG90S / MG996R servos',
      'PWM',
      'String push-pull actuation',
      'Autodesk Fusion 360',
      '3D printing',
    ],
    liveUrl: null,
    repoUrl: null,
    featured: true,
    meta: {
      timeline: '2024',
      status: 'Completed',
      role: ['Mechanical design', 'Fabrication & assembly', 'Firmware (bare-metal C)'],
    },
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        paragraphs: [
          'A robotic hand that grips a 250 g+ spherical object using five actuating fingers, a rotating wrist and an elbow, mimicking the dexterity of a human arm with no external wiring.',
          'Each finger is driven by a string push-pull mechanism from MG90S servos in the forearm, with elastic tension returning fingers to neutral. The wrist rotates through a drive gear turning a ring gear seated in a 45 mm bearing, and two MG996R servos handle wrist flexion and elbow motion.',
        ],
      },
      {
        type: 'prose',
        title: 'Firmware',
        paragraphs: [
          'Eleven servos run from a Raspberry Pi Pico in bare-metal C against the Pico SDK: PWM slices and channels configured by hand, with structs and enums standing in for classes.',
        ],
      },
      {
        type: 'callout',
        title: 'Diagnosed under load',
        text: 'Actuating more than four fingers at once stalled the servos. The cause was current-limited power delivery through thin breadboard wiring, not the servo sizing. Found by measuring rather than guessing.',
      },
      {
        type: 'figure-grid',
        title: 'Build',
        images: [
          { src: '/images/robotic-hand-1.jpg', caption: 'Assembled hand, wrist and forearm' },
          { src: '/images/robotic-hand-2.jpg', caption: 'Finger mechanism and string routing' },
        ],
      },
    ],
  },
  {
    slug: 'sailing-compass',
    title: 'Sailing Electronic Compass',
    // TODO(Alex): this says 2024, but the GitHub repo and Fusion 360 file are
    // dated 2025 (Jul to Oct). Change `year` and `meta.timeline` if it is 2025.
    year: '2024',
    status: 'Completed',
    category: 'Electronics',
    role: 'Electronics · Embedded firmware · Enclosure design',
    description: 'A battery-powered electronic compass for sailing: a 9-axis motion sensor, an Arduino and a 16×2 display in a 3D-printed case.',
    heroCaption: 'The finished unit: heading and tilt on a 16×2 LCD in a 3D-printed case.',
    details: [
      'A standalone electronic compass I built to help with my sailing. It reads an ICM-20948 motion sensor over I2C, works out a heading and a tilt angle from the accelerometer and magnetometer, and shows both on a 16×2 display.',
      'It went from a breadboard prototype on a printed stand to a wired unit in a 3D-printed case designed in Fusion 360.',
    ],
    highlights: [
      'Read the ICM-20948 accelerometer and magnetometer over I2C at 400 kHz and turned them into a 0 to 360° heading and a tilt angle.',
      'Averaged 100 readings per update to steady the display.',
      'Built and wired the unit into a 3D-printed case with a window for the display.',
    ],
    image: '/images/compass-2.jpg',
    heroImage: '/images/compass/front-enclosure.jpg',
    tags: ['Electronics', 'Embedded Systems', 'Sensors', 'CAD'],
    technologies: ['Arduino (C++)', 'ICM-20948 IMU', 'I2C', '16×2 LCD', 'Fusion 360', '3D printing'],
    liveUrl: null,
    repoUrl: 'https://github.com/Lew-Alex/sailing_compass',
    featured: true,
    meta: {
      timeline: '2024',
      status: 'Completed',
      role: ['Electronics', 'Firmware', 'Enclosure design'],
    },
    recognitionLabel: 'At a glance',
    recognition: [
      {
        title: '9-axis IMU over I2C',
        note: 'A SparkFun ICM-20948 on a 400 kHz bus. The compass uses its accelerometer and magnetometer.',
      },
      {
        title: 'Heading and tilt on a 16×2 LCD',
        note: 'Each update averages 100 readings, and a full readout streams over the serial port.',
      },
      {
        title: 'Breadboard to printed case',
        note: 'Prototyped on a breadboard, then wired into a 3D-printed case designed in Fusion 360.',
      },
    ],
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        wide: true,
        split: true,
        paragraphs: [
          'I race a C420 as skipper, and I wanted a heading readout I could build and understand end to end instead of buying one. The compass reads an ICM-20948 motion sensor, works out a heading and a tilt angle, and shows both on a 16×2 display. It runs from a battery, so it works away from a computer.',
          'The project covered the whole chain: wiring the sensor and display, writing the firmware that turns raw sensor readings into angles, and designing a case to hold it all.',
        ],
        video: {
          src: '/videos/compass-1-web.mp4',
          poster: '/images/compass/video-1-poster.jpg',
          caption: 'The breadboard prototype on its 3D-printed stand, showing heading and tilt as it is turned.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Hardware and firmware',
        specs: [
          { label: 'Sensor', value: 'SparkFun ICM-20948, a 9-axis IMU. Only the accelerometer and magnetometer are used.' },
          { label: 'Controller', value: 'An Arduino board running C++, using the Wire and LiquidCrystal libraries.' },
          { label: 'Sensor bus', value: 'I2C at 400 kHz.' },
          { label: 'Display', value: '16×2 character LCD, driven in 4-bit parallel mode.' },
          { label: 'Update rate', value: 'One averaged reading per update: 100 samples, 5 ms apart, so at least 0.5 s.' },
          { label: 'Serial log', value: 'Pitch, roll, yaw and acceleration at 115200 baud, for debugging.' },
          { label: 'Case', value: '3D-printed, designed in Fusion 360, with a window for the display.' },
          { label: 'Power', value: 'A battery, so the unit runs without a computer attached.' },
        ],
      },
      {
        type: 'prose',
        title: 'How it works',
        wide: true,
        split: true,
        paragraphs: [
          'The firmware is a single Arduino sketch. On start-up it keeps retrying the sensor and shows the status on the display, so a loose wire shows up as a message instead of a blank screen. Then it loops over the steps in the diagram.',
        ],
        items: [
          'The sensor’s axes are remapped in code so they match how the board sits in the case.',
          'The accelerometer gives the direction of gravity, and from that a pitch and a tilt angle.',
          'The magnetometer’s two horizontal axes give a heading with atan2, wrapped to 0 to 360°.',
          'It takes 100 readings 5 ms apart and displays the average, which steadies the numbers.',
          'The display shows heading and tilt, and the serial port gets a full readout for tuning.',
        ],
        sideImage: {
          src: '/images/compass/system-flow.svg',
          alt: 'Block diagram: ICM-20948 IMU over I2C, Arduino firmware, LCD and serial output, and a dashed box listing what is not in this version.',
          caption: 'Data flow. The dashed box lists what this version does not do yet.',
        },
      },
      {
        type: 'prose',
        title: 'From breadboard to a case',
        wide: true,
        split: true,
        paragraphs: [
          'The first version was loose wires on a breadboard with the display sitting on a small printed stand, enough to get the sensor, display and firmware working together.',
          'The second version moved everything into a 3D-printed case designed in Fusion 360, with the display behind a window and the battery inside. The photo shows the wiring before the lid went on.',
        ],
        sideImage: {
          src: '/images/compass/inside-enclosure.jpg',
          alt: 'Top-down view inside the open 3D-printed case, showing the display, jumper wiring and battery leads.',
          caption: 'Inside the case: display module, jumper wiring and battery leads.',
        },
      },
      {
        type: 'gallery',
        title: 'Gallery',
        items: [
          { type: 'image', src: '/images/compass/breadboard-stand.jpg', w: 1080, h: 1920, caption: 'First version: breadboard prototype on a printed stand.' },
          { type: 'image', src: '/images/compass/enclosure-v1.jpg', w: 1080, h: 1920, caption: 'In the printed case, with the display window glued in.' },
          { type: 'image', src: '/images/compass/front-enclosure.jpg', w: 1600, h: 853, caption: 'The finished unit from the front.' },
          { type: 'video', src: '/videos/compass-2-web.mp4', w: 720, h: 1280, caption: 'The unit powered on in its case.' },
        ],
      },
      {
        // TODO(Alex): add accuracy numbers or an on-water test here if you have them.
        type: 'callout',
        title: 'Limits and what is next',
        text: 'In the version in the repository the heading comes straight from the magnetometer axes after a fixed remap, so it is not tilt-compensated and will drift when the unit is tilted. There is no magnetometer calibration or magnetic declination correction, averaging angles directly goes wrong near north (359° and 1° average to 180°), and no accuracy measurement or on-water test is recorded. The obvious next steps are tilt compensation using the accelerometer, a circular average, a calibration routine, and a comparison against a reference compass.',
      },
      {
        type: 'prose',
        title: 'Source',
        paragraphs: [
          'The firmware, the Fusion 360 design and photos are in the project repository on GitHub.',
        ],
        links: [
          { label: 'github.com/Lew-Alex/sailing_compass', href: 'https://github.com/Lew-Alex/sailing_compass' },
        ],
      },
    ],
  },
]
