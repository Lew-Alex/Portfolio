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
// Projects and experience pages can set `heroVideo: { src, poster, caption }` to
// open on a video instead of a picture, and experience pages can set `tech` and
// `awardsLabel` to replace the job's tags and the "Recognition" label.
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
  headline: 'Robot learning & deployment · Autonomy · Embedded systems',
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
  focus: 'Robot learning · Sim-to-real · Perception & SLAM · Controls',
  tools: 'Python · C++ · PyTorch · Isaac Lab · MuJoCo · ROS 2 · Docker · ESP32',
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
    'I train robots to move in simulation and work on getting those skills onto real hardware. I also build the rest of the robot: perception, controls, electronics and mechanical design.',
    'At the University of Waterloo, I’m on WATonomous’s humanoid team, where I teach our robot to climb over boxes and control its arm, and help it map its surroundings. On the side, I’m building a robot dog and a table that plays air hockey.',
    'Before that, I spent four seasons on VEX Robotics Team 5225A, where I went from builder to head programmer and designer, writing the autonomous routines and designing the mechanisms they ran on.',
    'Outside of robotics, I race competitively as a skipper on a C420, with top 3 regatta finishes and an 11th-place finish at the C420 International Cork Regatta.',
  ],
}

// Skills: grouped the way a hiring reviewer scans them. TODO(Alex): trim or
// add as your experience changes; keep the groups to three or four.
export const skills = {
  'Robot learning': ['PPO', 'Imitation learning', 'Policy distillation', 'Domain randomization', 'PyTorch', 'Isaac Lab', 'MuJoCo'],
  'Autonomy & controls': ['ROS 2', 'SLAM', 'Sensor fusion', 'Odometry', 'Motion control', 'PID'],
  'Embedded & hardware': ['ESP32', 'Teensy', 'FreeRTOS', 'PCB design', 'CAD (Fusion 360)', '3D printing'],
  Software: ['Python', 'C++', 'C', 'Git', 'Docker', 'Slurm'],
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
    role: 'Reinforcement learning · Simulation',
    description: 'A dog-sized quadruped that learns to sprint, flip and catch. The goal is catching a frisbee with only onboard sensing.',
    image: '/images/robot-dog/poster-zora-run.jpg',
    heroVideo: {
      src: '/videos/robot-dog/zora-run.mp4',
      poster: '/images/robot-dog/poster-zora-run.jpg',
      caption: 'Standing start to about 12 m/s and back to a stop, in MuJoCo.',
    },
    tags: ['Reinforcement Learning', 'Quadruped', 'Isaac Lab', 'MuJoCo'],
    technologies: ['Isaac Lab', 'MuJoCo', 'PPO', 'Python', 'URDF', 'Slurm'],
    liveUrl: null,
    repoUrl: null,
    featured: true,
    meta: {
      timeline: 'Nov 2026–Present',
      status: 'In simulation',
      team: 'Team of 2',
      role: ['Simulation', 'Robot learning'],
    },
    recognitionLabel: 'Key results in simulation',
    recognition: [
      { title: '12.4 m/s sprint', note: 'Current 11.5 kg model, no falls' },
      { title: '500 of 500 backflips', note: 'Landed with randomized physics' },
      { title: '32 of 40 text instructions', note: 'Finding an object from camera and text' },
    ],
    sections: [
      {
        type: 'prose',
        title: 'Overview',
        paragraphs: [
          'We are designing the dog in CAD and training it in simulation before buying parts. I build the simulation models and train the policies; my teammate leads the mechanical design. Nothing is built yet, so every number here comes from simulation.',
        ],
      },
      {
        type: 'spec-grid',
        title: 'Finding the missing speed',
        intro: 'An 11 kg version was stuck below 8 m/s with the same motors as a faster model. Testing one change at a time showed why.',
        specs: [
          { label: 'Start', value: '7.8 m/s' },
          { label: 'Lighter, better-shaped legs', value: '9.8 m/s' },
          { label: 'Thighs no longer scraping a badly shaped collision box', value: '13.1 m/s' },
        ],
      },
      {
        type: 'prose',
        title: 'Backflips',
        wide: true,
        split: true,
        paragraphs: [
          'The policy copies a reference flip, then practises it with random weight, friction and pushes until it lands every time.',
          'I also check what each flip does to the motors and gears. A move that works in simulation but breaks a gearbox is no use on the real dog.',
        ],
        video: {
          src: '/videos/robot-dog/zora-backflip.mp4',
          poster: '/images/robot-dog/poster-zora-backflip.jpg',
          caption: 'One flip in Isaac Sim. The body reaches 0.96 m.',
        },
      },
      {
        type: 'prose',
        title: 'Catching',
        wide: true,
        split: true,
        paragraphs: [
          'The dog is given a point in the air and has to get its nose there on time, then keep running. The point stands in for a frisbee: tracking a real one with a camera comes later.',
        ],
        video: {
          src: '/videos/robot-dog/01_run_turn_catch.mp4',
          poster: '/images/robot-dog/poster-run-turn-catch.jpg',
          caption: 'An earlier model: run, turn, jump to the red ball and keep going. The jump uses a scripted assist.',
        },
      },
      {
        type: 'prose',
        title: 'Following instructions',
        wide: true,
        paragraphs: [
          'A small vision-language-action model reads an instruction like “go to the red box in the kitchen”, looks through the dog’s head camera and steers the walking policy. It learned by copying a scripted expert. Letting it drive and correcting its mistakes (DAgger) helped raise success from 19 to 32 out of 40.',
        ],
        images: [
          { src: '/images/robot-dog/vla-camera-frames.png', caption: 'What the model sees: the last few seconds from the head camera.' },
        ],
      },
      {
        type: 'callout',
        title: 'Next',
        paragraphs: [
          'Build one real leg, run a trained policy on it, and compare it with the simulation.',
        ],
      },
    ],
  },
  {
    slug: 'air-hockey-robot',
    title: 'Air Hockey Robot',
    year: '2026–Present',
    status: 'In progress',
    category: 'Robotics',
    role: 'Reinforcement learning · Perception · Hardware',
    description: 'A table that plays you back: a camera tracks the puck and a learned policy moves the mallet.',
    image: '/images/air-hockey/gantry-poster.jpg',
    heroVideo: {
      src: '/videos/air-hockey-gantry.mp4',
      poster: '/images/air-hockey/gantry-poster.jpg',
      caption: 'The powered gantry on the real table.',
    },
    tags: ['Reinforcement Learning', 'Computer Vision', 'Simulation', 'PCB Design'],
    technologies: ['PyTorch', 'MuJoCo', 'OpenCV', 'ESP32', 'KiCad', 'Fusion 360'],
    liveUrl: null,
    repoUrl: 'https://github.com/Lew-Alex/AirHockeyRobot',
    featured: true,
    meta: {
      timeline: 'Sep 2026–Present',
      status: 'In progress',
      team: 'Team of 3',
      role: ['Robot learning', 'Perception', 'Mechanical', 'Electronics'],
    },
    recognitionLabel: 'Where it stands',
    recognition: [
      { title: 'Policy plays in simulation', note: 'Outscores 4 of 5 scripted opponents' },
      { title: 'Puck tracking works', note: 'On video of the real table' },
      { title: 'Gantry is built and powered', note: 'Next: connect all three' },
    ],
    sections: [
      {
        type: 'spec-grid',
        title: 'How it works',
        intro: 'Each part runs on its own today. They are not connected yet.',
        specs: [
          { label: 'See', value: 'A camera finds the puck and works out where it is heading.' },
          { label: 'Decide', value: 'A learned policy picks the mallet’s speed and direction 15 times a second.' },
          { label: 'Move', value: 'An ESP32 drives two motors that pull the mallet along a belt gantry.' },
        ],
      },
      {
        type: 'prose',
        title: 'Learning to play',
        wide: true,
        split: true,
        paragraphs: [
          'I wrote the simulator and the PPO training code from scratch. The policy learns from full games against copies of itself and scripted opponents, plus drills for hard shots, attacking and pucks stuck behind the mallet.',
          'To prepare it for the real table, the simulator adds sensor noise, limits on how fast the mallet can move and optional camera delay. The best model came from a tournament between 156 saved versions.',
        ],
        video: {
          src: '/videos/air-hockey-simulation.mp4',
          poster: '/images/air-hockey/sim-poster.jpg',
          caption: 'An earlier policy (blue) defends a shot, then counters and scores.',
        },
      },
      {
        type: 'spec-grid',
        title: 'Results',
        intro: 'Goals for and against over 100 rounds per scripted opponent, in simulation with no camera delay.',
        specs: [
          { label: 'Wanderer', value: '99–1' },
          { label: 'Passive', value: '90–7' },
          { label: 'Goalie', value: '68–12' },
          { label: 'Attacker', value: '50–37' },
          { label: 'Chaser', value: '28–52, still loses' },
        ],
      },
      {
        type: 'prose',
        title: 'Straight from camera to motion',
        wide: true,
        split: true,
        paragraphs: [
          'I am also trying a single network that goes from camera images to mallet motion, with no separate puck tracker. It learns by copying the main policy inside a MuJoCo copy of the table built from our CAD.',
          'The camera image arrives late and some frames are dropped, as they would be in real life. It won 78–40 against a mix of scripted opponents.',
        ],
        video: {
          src: '/videos/air-hockey-camera-network.mp4',
          poster: '/images/air-hockey/camera-network-poster.jpg',
          caption: 'The camera network (blue) against the main policy (red).',
        },
      },
      {
        type: 'prose',
        title: 'Seeing the puck',
        wide: true,
        split: true,
        paragraphs: [
          'The tracker looks for a yellow marker on the puck by colour, size and roundness. A fast puck moves several centimetres between frames at 30 fps, so we moved to high-speed phone video.',
        ],
        video: {
          src: '/videos/air-hockey-tracking.mp4',
          poster: '/images/air-hockey/tracking-poster.jpg',
          caption: 'My tracker on the real table. The green ring is the detected puck.',
        },
      },
      {
        type: 'prose',
        title: 'The gantry',
        wide: true,
        split: true,
        paragraphs: [
          'The mallet rides on aluminium rails, pulled by belts and two 775 motors. I designed it in Fusion 360.',
          'I checked the frame with a beam model in Python. It is far stronger than it needs to be (safety factor of at least 17), so the thing to watch is stiffness: it sags 0.3 to 0.6 mm under an assumed 2 kg load.',
        ],
        video: {
          src: '/videos/air-hockey-carriage.mp4',
          poster: '/images/air-hockey/carriage-poster.jpg',
          caption: 'The mallet carriage sliding along its rail.',
        },
      },
      {
        type: 'prose',
        title: 'Electronics',
        wide: true,
        split: true,
        paragraphs: [
          'I designed a custom ESP32 board that connects the motor drivers, encoders, limit switches and emergency stop. It keeps the motors off while the ESP32 starts up.',
          'The board is defined in code, and my own checker caught a power wiring bug that the standard checks missed.',
        ],
        sideImage: {
          src: '/images/air-hockey/pcb-layers.png',
          alt: 'Breakout PCB layout showing both copper layers and four mounting holes.',
          caption: 'The 86 × 64 mm board layout.',
        },
      },
      {
        type: 'callout',
        title: 'Next',
        paragraphs: [
          'Connect tracking, policy and gantry, measure the real delay, and play the first game on the table.',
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
