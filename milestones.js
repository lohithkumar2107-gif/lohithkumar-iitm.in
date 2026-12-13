/* =====================================================================
   MILESTONES — edit this file to update the Achievements cards,
   the Journey timeline and the Highlights strip.

   Adding photos later:
     1. Put the image files in  assets/milestones/
     2. List them in that entry's  images: [ ... ]  array, e.g.
          images: ['assets/milestones/ignite-stage.jpg',
                   'assets/milestones/ignite-certificate.jpg']
        The first image shows on the card; every image opens in the
        lightbox from the "View certificate / photos" button.
   Entries in each section are shown newest first (sorted by `sort`).
   ===================================================================== */
window.MILESTONES = {
  about: {
    name: 'Lohith Kumar R',
    degree: 'B.E. Electronics & Communication Engineering (Data Science)',
    school: 'Sathyabama Institute of Science and Technology, Chennai',
    interests: ['Chip Design', 'RISC-V', 'VLSI', 'Embedded Systems', 'AI / ML', 'Rocketry', 'STEM Outreach'],
    openTo: 'Open to internships'
  },

  highlights: [
    { big: '1st', label: 'Place · IGNITE 2026 Project Expo', link: 'm-ignite' },
    { big: 'Top 10', label: 'of 300+ teams · FINBEHAVIOUR Hackathon', link: 'm-finbehaviour' },
    { big: 'AIU', label: 'Certificate of Excellence', link: 'm-aiu' },
    { big: 'IITM', label: 'IIT Madras Rocketry Project', link: 'm-rocket-rd' }
  ],

  sections: [
    {
      id: 'projects-research',
      title: 'Projects & Research',
      jp: '研究と開発',
      items: [
        {
          id: 'm-flight-computer',
          title: 'Rocket Flight Computer',
          subtitle: '“From sketches to launch-ready”',
          org: 'IIT Madras · Electrical Sciences Block',
          date: 'Dec 2025', sort: '2025-12',
          desc: 'I designed and prototyped an onboard flight computer for a rocket — an Arduino Nano reading an MPU6050 IMU and a barometric sensor, logging to SD, recording video on an ESP32-CAM and triggering deployment through a relay.',
          tags: ['Embedded Systems', 'Arduino', 'ESP32', 'Sensors', 'Data Logging'],
          images: []
        },
        {
          id: 'm-rocket-rd',
          title: 'Project Trainee — National-Level Rocket R&D',
          org: 'IIT Madras / Falling Apple STEM Lab, Adyar',
          date: 'Oct 2025', sort: '2025-10',
          desc: 'Selected as a first-year student, I was one of a 5-member team representing Falling Apple at a national rocketry competition (4–5 Oct 2025): launch to 1 km with a 1 kg payload and recover every part after apogee. Mentored by Dr. T. S. Natarajan.',
          tags: ['Rocketry', 'Aerospace', 'Teamwork'],
          images: []
        }
      ]
    },
    {
      id: 'awards',
      title: 'Awards & Achievements',
      jp: '受賞歴',
      items: [
        {
          id: 'm-finbehaviour',
          title: 'Top 10 of 300+ Teams — FINBEHAVIOUR Hackathon 2026',
          org: 'Finnmin at Shiv Nadar University, Chennai · with GUVI & HCL',
          date: 'Aug 2026', sort: '2026-08-08',
          desc: 'We cleared Round 1 on 8 Aug 2026 and qualified for Round 2, working across financial literacy, behaviour, digital safety and sustainable finance. The panel praised our research, solution approach, prototype and presentation.',
          tags: ['Hackathon', 'FinTech', 'Prototype'],
          images: []
        },
        {
          id: 'm-aiu',
          title: 'Certificate of Excellence — AIU',
          org: 'Association of Indian Universities · hosted by Sathyabama',
          date: 'Mar 2026', sort: '2026-03-14',
          desc: 'Awarded for outstanding leadership and dedication as Student Coordinator of “Kalai Saaral”, the 39th AIU Inter-University National Youth Festival 2025–26, held 10–14 March 2026.',
          tags: ['Leadership', 'Event Management'],
          images: ['assets/achievements/aiu-handover.jpg', 'assets/achievements/aiu-certificate.jpg']
        },
        {
          id: 'm-ignite',
          title: '1st Place — Project Expo, IGNITE 2026',
          org: 'Dept. of Science & Humanities and SJIIF, St. Joseph College of Engineering, Sriperumbudur',
          date: 'Mar 2026', sort: '2026-03-01',
          desc: 'My project took first place at the IGNITE 2026 Project Expo, recognised for innovation and project excellence.',
          tags: ['Project Expo', 'Winner'],
          images: ['assets/achievements/project-expo.jpg']
        }
      ]
    },
    {
      id: 'events-training',
      title: 'Events, Symposiums & Training',
      jp: '学びの場',
      items: [
        {
          id: 'm-dirv',
          title: '3rd Digital India RISC-V (DIR-V) Symposium 2026',
          org: 'Dept. of CSE and Dept. of Data Science & AI, IIT Madras',
          date: '1–2 Aug 2026', sort: '2026-08-01',
          desc: '“Every AI model runs on a chip. Until this August, I’d never really asked who designs them.” Two days at DIR-V started my interest in chip design and RISC-V.',
          tags: ['RISC-V', 'Semiconductors', 'Chip Design'],
          images: ['assets/achievements/riscv-symposium.jpg']
        },
        {
          id: 'm-3dp',
          title: '3D Printing & Additive Manufacturing',
          subtitle: '4-day intensive program',
          org: 'Indian Institute of Technology Madras',
          date: 'Jun 2026', sort: '2026-06',
          desc: 'I completed a 4-day hands-on intensive on 3D printing and additive manufacturing, from design to finished print.',
          tags: ['3D Printing', 'Additive Manufacturing', 'Hands-on'],
          images: []
        }
      ]
    },
    {
      id: 'certifications',
      title: 'Certifications',
      jp: '資格',
      items: [
        {
          id: 'm-guvi',
          title: 'Build & Deploy AI Apps with Google Studio',
          subtitle: 'Multilingual AI Speech App Development',
          org: 'GUVI',
          date: '2026', sort: '2026-00',
          desc: 'I built and deployed a multilingual AI speech app using Google AI Studio.',
          tags: ['AI', 'Google AI Studio', 'Speech Apps'],
          images: ['assets/achievements/ai-app.jpg']
        }
      ]
    },
    {
      id: 'outreach',
      title: 'Teaching & STEM Outreach',
      jp: '教える',
      items: [
        {
          id: 'm-cstf-workshop',
          title: 'Hands-on Workshop — CSTF, IIT Madras',
          org: 'Central Skill Training and Fabrication Facility, IIT Madras',
          date: '21 Nov 2026', sort: '2026-11-21',
          desc: 'I ran a hands-on workshop for school students from Class 6 to 12.',
          tags: ['STEM Outreach', 'Workshop', 'Mentoring'],
          images: ['assets/achievements/cstf-workshop.jpg']
        },
        {
          id: 'm-mssrf',
          title: 'Hands-on Science Workshop — MSSRF',
          org: 'M. S. Swaminathan Research Foundation, Taramani, Chennai',
          date: '17 Nov 2026', sort: '2026-11-17',
          desc: 'I presented and ran hands-on science activities for government school students.',
          tags: ['STEM Outreach', 'Teaching', 'Public Speaking'],
          images: ['assets/achievements/mssrf.jpg']
        }
      ]
    }
  ]
};
