// All site content lives here. Sources: Funmilola I. Fagbola's CV and LinkedIn profile.
window.SITE = {
  // Author names that get bolded in publication lists (her name appears in several forms)
  me: ["F. I. Fagbola", "Funmilola I. Egbetola", "I. F. Egbetola", "Fagbola, F.I."],

  links: [
    { label: "Email", icon: "mail", href: "mailto:fi.fagbola@gmail.com", primary: true },
    { label: "Google Scholar", icon: "scholar", href: "https://scholar.google.com/citations?user=zjyUijgAAAAJ&hl=en" },
    { label: "ORCID", icon: "orcid", href: "https://orcid.org/0000-0003-1250-1382" },
    { label: "GitHub", icon: "github", href: "https://github.com/funmilola09" },
    { label: "Medium", icon: "medium", href: "https://medium.com/@fi.fagbola" },
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/dr-funmilola-fagbola-462481172/" },
    { label: "TryHackMe", icon: "thm", href: "https://tryhackme.com/p/Funmilola09" }
    // Add { label: "CV (PDF)", href: "cv.pdf" } once you place the file next to index.html
  ],

  interests: [
    { title: "Securing LLMs against adversarial attacks", text: "Defences against prompt injection, adversarial prompting and jailbreaking, so that AI systems stay secure and trustworthy under attack." },
    { title: "Poisoned data and machine unlearning", text: "Using machine unlearning to remove the impact of poisoned or harmful training data while keeping model performance and alignment." },
    { title: "Agentic AI security and AI forensics", text: "Threat modelling, monitoring and investigation of autonomous agents and their infrastructure, including the digital evidence their interactions leave behind." },
    { title: "Digital forensics, incident response and IoT security", text: "Machine learning for intrusion detection and post-incident analysis, building on my Ph.D. forensic readiness model for networks with shadow IoT devices." }
  ],

  experience: [
    { date: "Sep 2026 – present", title: "Lecturer in Computer Science (Cybersecurity)",
      org: "Department of Computer Science, University of Hull · Full-time, hybrid",
      points: [
        "Research: lead original research in AI, LLM and systems security aimed at peer-reviewed, top-tier cybersecurity venues and the UK Research Excellence Framework (REF).",
        "Funding: prepare competitive grant applications to UKRI (including EPSRC), industry partners and government bodies.",
        "Supervision: recruit, mentor and supervise PhD students and postdoctoral researchers, and guide BSc and MSc dissertations and practical security projects.",
        "Impact: work with industry, policymakers and wider audiences to turn research into practical security solutions.",
        "Teaching: design and deliver Trustworthy Computing and Cloud Computing and Security, with lectures, seminars and hands-on labs; set and mark coursework and exams; act as an Academic Personal Tutor.",
        "Leadership: take on departmental roles such as Module Leader, help keep programmes aligned with NCSC and BCS accreditation, and contribute to committees, open days and interdisciplinary research groups."
      ] },
    { date: "Jun 2023 – present", title: "Lecturer",
      org: "Global Banking School, Leeds · Contract",
      points: [
        "Deliver and manage Level 4 and 5 undergraduate modules in cloud security, applied cryptography, networking, big data visualisation, web development and AWS.",
        "Build industry-aligned materials and practical labs with AWS (IAM, KMS, EC2, S3, CloudWatch), Python and Tableau, so students get hands-on experience of real infrastructure and security controls.",
        "Lead module planning, delivery, assessment and curriculum improvement, and provide academic mentoring that supports engagement, retention and progression."
      ] },
    { date: "Jun 2025 – Jun 2026", title: "Teaching Fellow, Centre of Excellence in Data Science, AI and Modelling (DAIM)",
      org: "University of Hull · Full-time, hybrid",
      points: [
        "Designed and delivered postgraduate teaching in artificial intelligence, cybersecurity, digital forensics and data science.",
        "Led the Understanding AI module, setting the teaching procedures, assessment standards and learning resources used across the teaching team.",
        "Delivered modules with an 85% overall pass rate and 92% student satisfaction.",
        "Supervised MSc research projects, with 95% completed within the 12-week project cycle.",
        "Raised student engagement to 92% through improved digital resources on the virtual learning environment.",
        "Used student feedback, performance data and mid-module reviews to refine delivery, materials and assessment."
      ],
      more: [
        "LLM privacy and policy violations, evaluated with RETURN, ULMR and NPO machine unlearning techniques.",
        "Explainable generative AI for automated financial fraud forensics.",
        "Shadow AI in HR recruitment: detecting bias and governance risks with machine learning.",
        "A multimodal-agent chatbot for crime reporting.",
        "Interpretable deep learning for cryptographic algorithm identification."
      ] },
    { date: "May 2023 – present", title: "Lead Instructor, Web Design and Development (voluntary)",
      org: "Young Star Coders, United Kingdom",
      points: ["Teach HTML, CSS and databases to young learners and develop course materials."] },
    { date: "Jul 2020 – Dec 2022", title: "Assistant Lecturer and Mentor, Software Engineering Projects",
      org: "University of Pretoria, South Africa · Full-time, hybrid",
      points: [
        "Mentored about 150 final-year students in 30 teams of five through the full software development lifecycle, from requirements to deployment and user acceptance testing, using Agile methods.",
        "Built version control, CI/CD, software testing and collaborative workflows into project work to prepare students for industry.",
        "Gave personal feedback and learning support, and streamlined assessment and grade management with Excel and Tableau reporting."
      ] },
    { date: "Sep 2014 – Oct 2019", title: "IT Instructor",
      org: "UNITeS Cisco Networking Academy, Lagos, Nigeria",
      points: [
        "Taught BYoD, Microsoft Office, Scratch programming and IT Essentials, with lab support and personal tutoring for learners of all abilities.",
        "Launched a new academy branch that grew 85% in two years, and mentored a struggling academy to 50% growth.",
        "Led a 15-member team delivering ICT skills and career seminars for girls and women across Nigeria.",
        "Served on the Curriculum Development Committee and led the instructor team."
      ] },
    { date: "Jul 2012 – Apr 2014", title: "CCNA Trainer",
      org: "Prudence Computers & Professional Certification Training Provider, Nigeria",
      points: ["Trained candidates in routing, switching, TCP/IP and network security, and ran hands-on labs."] },
    { date: "Jul 2011 – Jun 2012", title: "System Analyst, Nigeria Mobile Police Force (NYSC)",
      org: "National Youth Service Corps, Kebbi, Nigeria",
      points: ["Evaluated new technologies, ran risk and cost–benefit analysis for infrastructure upgrades and supported deployment."] }
  ],

  education: [
    { date: "2020 – 2023", title: "Ph.D., Computer Science", org: "University of Pretoria, South Africa",
      points: ["Thesis: IoT Forensic Readiness Model for Networks with Shadow IoT devices"] },
    { date: "2013 – 2017", title: "M.Sc., Computer Science (with Distinction)", org: "Ladoke Akintola University of Technology, Nigeria",
      points: ["Thesis: Development of a Swarm-Optimized K-Means Algorithm for Clustering Real World Datasets"] },
    { date: "2005 – 2010", title: "B.Tech., Computer Science (4.33 / 5.0)", org: "Ladoke Akintola University of Technology, Nigeria",
      points: ["Thesis: Face Recognition using Principal Component Analysis Algorithm on White and Black Images"] }
  ],

  // type: "conference" | "journal" | "preprint". Optional: pdf, code, doi (full URL)
  publications: [
    { year: 2026, type: "journal", venue: "Engineering Headway, vol. 37, pp. 113–134",
      title: "Empirical Data from the Case Study on the State of the Art of Cybercrime in Nigeria",
      authors: ["A. D. Afolabi", "O. D. Oyeleke", "O. Daniel", "F. I. Fagbola", "L. T. Ikonne", "E. K. Adediji"],
      doi: "https://doi.org/10.4028/p-4gizbf" },
    { year: 2023, type: "journal", venue: "IEEE Sensors Journal, 23(2), pp. 877–888",
      title: "Smart Face Masks for COVID-19 Pandemic Management: A Concise Review of Emerging Architectures, Challenges and Future Research Directions",
      authors: ["T. M. Fagbola", "F. I. Fagbola", "O. J. Aroba", "R. Doshi", "K. K. Hiran", "S. C. Thakur"],
      doi: "https://doi.org/10.1109/JSEN.2022.3225067" },
    { year: 2022, type: "journal", venue: "Applied Sciences (MDPI), 12, 730",
      title: "Smart Digital Forensic Readiness Model for Shadow IoT Devices",
      authors: ["F. I. Fagbola", "H. S. Venter"],
      doi: "https://doi.org/10.3390/app12020730" },
    { year: 2018, type: "journal", venue: "International Journal of Advanced Computer Science and Applications, 9(5), pp. 105–115",
      title: "Development of Mobile-Interfaced Machine Learning-based Predictive Models for Improving Students' Performance in Programming Courses",
      authors: ["T. Fagbola", "I. Adeyanju", "A. Oloyede", "O. Obe", "O. Olaniyan", "B. Omodunbi", "Funmilola I. Egbetola"] },
    { year: 2018, type: "journal", venue: "International Journal of Trend in Research and Development, 5(3)",
      title: "Development of a Hybrid Clustered K-Means and Modified Genetic Algorithm in 'R' for Solving Bi-Objective Resource Allocation Problems",
      authors: ["O. C. Akinwale", "S. Adeyemi", "A. O. Olubisi", "T. M. Fagbola", "J. A. Akinpelu", "Funmilola I. Egbetola", "A. Oloyede", "O. Ogundepo"] },
    { year: 2018, type: "journal", venue: "World Journal of Engineering Research and Technology, 4(3), pp. 137–148",
      title: "Development of a Hybrid PSO-SVM-Based Offline Optical Character Recognition System",
      authors: ["O. C. Akinwale", "A. O. Olubisi", "S. Adeyemi", "O. M. Alade", "J. A. Akinpelu", "Funmilola I. Egbetola"] },
    { year: 2018, type: "journal", venue: "International Journal of Electronics Communication and Computer Engineering, 9(3)",
      title: "An Exploratory Survey of Emerging Cybercrime Attacks and Counter-Detection Approaches",
      authors: ["C. Oyeleye", "T. M. Fagbola", "J. A. Akinpelu", "A. Oloyede", "Funmilola I. Egbetola", "O. Olaniyan"] },
    { year: 2018, type: "journal", venue: "World Journal of Engineering Research and Technology, 4(4), pp. 494–513",
      title: "An Exploratory Study of Robotics and its Implication to the Knowledge-based Society",
      authors: ["C. Oyeleye", "Funmilola I. Egbetola", "J. A. Akinpelu", "A. Oloyede", "S. A. Adeyeye"] },
    { year: 2018, type: "journal", venue: "Annals, Computer Science Series, Tibiscus University of Timisoara, 16(1)",
      title: "eHAMs: A Unified Model-based Integrated Healthcare Services Management System for Low and Middle Income Economies",
      authors: ["T. M. Fagbola", "Funmilola I. Egbetola", "J. Emuoyibofarhe", "O. M. Olaniyan", "A. Oloyede", "J. A. Akinpelu"] },
    { year: 2016, type: "journal", venue: "Computing, Information Systems, Development Informatics & Allied Research Journal, 7(1), pp. 59–73",
      title: "Swarm-Optimized K-Means Algorithm for Clustering Real World Datasets",
      authors: ["A. A. Adigun", "I. F. Egbetola", "O. A. Oke", "O. D. Fenwa"] }
  ],

  talks: [
    { date: "Mar 2023", title: "Digital Forensic Readiness Framework for Shadow IoT Devices in Vehicle-to-Everything Communication Networks",
      org: "Women in Forensics Computing Workshop / DFRWS Europe (talk)" },
    { date: "May 2022", title: "Poster presentation", org: "ACM Africa Women in Computing Conference (AfricaCWIC 2022). Won Best Poster Award." }
  ],

  awards: [
    { date: "Mar 2024", title: "Women in Forensics Computing Workshop Travel Grant" },
    { date: "Mar 2023", title: "Women in Forensics Computing Workshop Travel Grant" },
    { date: "May 2022", title: "Best Poster Award, ACM Africa Women in Computing Conference (AfricaCWIC 2022)" },
    { date: "2020 – 2023", title: "University of Pretoria Commonwealth Ph.D. Scholarship" },
    { date: "Feb 2020", title: "Deep Learning IndabaX South Africa Summer School grant" },
    { date: "Nov 2019", title: "ACM/SIGIR AFIRM 2020 Summer School grant, University of Cape Town" },
    { date: "Jul 2019", title: "L'Oréal-UNESCO for Women in Science Sub-Saharan Africa Young Talent Award" },
    { date: "May 2019", title: "Google EMEA Women Techmakers Award" },
    { date: "Mar 2019", title: "Deep Learning IndabaX South Africa Summer School grant, UKZN" },
    { date: "Nov 2018", title: "ACM/SIGIR AFIRM 2019 Summer School grant, University of Cape Town" },
    { date: "Oct 2018", title: "ACM FAT* 2019 Conference Scholarship Award ($1,600), Atlanta, USA" },
    { date: "Sep 2018", title: "eScience 2018 Philips Grant (£2,000), Amsterdam" }
  ],

  certs: [
    { date: "Jul 2026", title: "AI Security Certificate · TryHackMe (valid to Jul 2029)" },
    { date: "Jun 2026", title: "Certified LLM Security Professional (CLLMSP) · Red Team Leaders" },
    { date: "May 2026", title: "Certified in Cybersecurity (CC) · ISC2 (valid to May 2029)" },
    { date: "Feb 2026", title: "Fellow of the Higher Education Academy (FHEA) · Advance HE" },
    { date: "Mar 2025", title: "ISO/IEC 27001:2022 Information Security Management System (ISMS) Foundation · LinkedIn" },
    { date: "Mar 2023", title: "Cyber Security Industrial Training · Brainnest" },
    { date: "Mar 2023", title: "Data and SQL · Code First Girls" },
    { date: "Mar 2023", title: "Data Fundamentals · IBM" },
    { date: "Aug 2020", title: "CCNA: Enterprise Networking, Security and Automation · Cisco" },
    { date: "Aug 2020", title: "CCNA Security · Cisco" },
    { date: "Nov 2019", title: "CCNA Cybersecurity Operations · Cisco" },
    { date: "Oct 2018", title: "IT Essentials · Cisco Networking Academy" },
    { date: "Aug 2018", title: "Cybersecurity Essentials · Cisco Networking Academy" },
    { date: "Jun 2018", title: "Introduction to Cybersecurity · Cisco Networking Academy" },
    { date: "May 2018", title: "Introduction to IoT · Cisco Networking Academy" },
    { date: "Feb 2013", title: "Cisco Certified Network Associate (CCNA) · Cisco (2013–2016)" }
  ],

  memberships: [
    { date: "2019", title: "For Women in Science Alumnae" },
    { date: "2019 – present", title: "Google Women Techmakers Scholar (EMEA) and Fellow" },
    { date: "2017", title: "National Information Women in Information Technology" }
  ],

  skills: [
    { title: "Data science and AI", text: "Machine learning and deep learning, anomaly detection, prompt engineering, IBM Watson Studio, Tableau." },
    { title: "AI and LLM security", text: "Prompt injection and jailbreak testing, AI and agentic threat modelling, RAG security and data poisoning, AI supply chain security." },
    { title: "Security operations and networking", text: "Alert triage, SIEM investigation with Splunk, log analysis, incident response, threat hunting, EDR, network traffic analysis, web application security, LAN and WAN design." },
    { title: "Digital forensics", text: "Evidence acquisition, disk and file system analysis (NTFS, FAT32, EXT), file carving and recovery, AI forensics, report writing." },
    { title: "Programming, cloud and systems", text: "C, C++, Python, HTML and MySQL. AWS (IAM, KMS, EC2, S3, CloudTrail, CloudWatch), VMware, and Windows and Linux administration." },
    { title: "Teaching and leadership", text: "Module leadership, curriculum development, supervision of MSc and undergraduate projects, classes of 100+ students." }
  ],

  news: [
    { date: "Jan 2027", title: "Finished 2026 in the top 5% globally on TryHackMe: 100 rooms, Gold league and 12 badges." },
    { date: "Sep 2026", title: "Started as Lecturer in Computer Science (Cybersecurity) at the University of Hull." },
    { date: "Jul 2026", title: "Earned the TryHackMe AI Security Certificate." },
    { date: "Jun 2026", title: "Earned the Certified LLM Security Professional (CLLMSP) certification." },
    { date: "May 2026", title: "Earned the ISC2 Certified in Cybersecurity (CC) certification." },
    { date: "Mar 2026", title: "Paper on cybercrime in Nigeria published in Engineering Headway, vol. 37." },
    { date: "Feb 2026", title: "Became a Fellow of the Higher Education Academy (FHEA)." },
    { date: "Jun 2025", title: "Joined the University of Hull as Teaching Fellow in the DAIM centre." }
  ],

  phd: {
    title: "IoT Forensic Readiness Model for Networks with Shadow IoT Devices",
    text: "Ph.D. thesis, University of Pretoria (2020–2023), funded by a Commonwealth Ph.D. Scholarship. Related outputs: the Applied Sciences paper \"Smart Digital Forensic Readiness Model for Shadow IoT Devices\" (2022) and a talk at the Women in Forensics Computing Workshop / DFRWS Europe (2023)."
  },

  supervised: [
    "LLM violation of privacy and policies: a realistic evaluation using RETURN, ULMR and NPO unlearning techniques",
    "Bridging evidence gaps: explainable generative AI for automated financial fraud forensics",
    "Shadow AI in HR recruitment: detecting bias and governance risks using machine learning",
    "Development of a multimodal-agent chatbot for crime reporting",
    "Interpretable deep learning for cryptographic algorithm identification using multi-view ciphertext representations"
  ],

  teachingStats: [
    { value: "85%", label: "pass rate, MSc AI and Data Science (Hull)" },
    { value: "92%", label: "student satisfaction, module evaluation (Hull)" },
    { value: "95%", label: "of MSc projects finished within 12 weeks" },
    { value: "92%", label: "student engagement with online resources (Hull)" },
    { value: "15", label: "MSc projects supervised (Hull)" },
    { value: "150", label: "final-year students mentored in 30 teams (Pretoria)" },
    { value: "100+", label: "students in the largest cohorts taught" }
  ],

  modules: [
    { date: "2026 – present", title: "University of Hull, Department of Computer Science", org: "Lecturer in Computer Science (Cybersecurity) · Trustworthy Computing · Cloud Computing and Security",
      points: [
        "Modules: Trustworthy Computing; Cloud Computing and Security.",
        "Lectures, seminars and hands-on practical labs on BSc and MSc programmes.",
        "Coursework and exam assessment with timely feedback, and Academic Personal Tutor support.",
        "Supervision of BSc and MSc dissertations and practical security projects."
      ] },
    { date: "2025 – 2026", title: "University of Hull, DAIM centre", org: "Understanding AI (module leader) · MSc Artificial Intelligence and Data Science",
      points: ["Postgraduate teaching in AI, cybersecurity, digital forensics and data science."] },
    { date: "2023 – present", title: "Global Banking School, Leeds", org: "Level 4 and 5: cloud security · applied cryptography · networking · big data visualisation · web development · AWS",
      points: [
        "Cloud security: shared responsibility model, IAM, security groups, encrypting data at rest with AWS KMS.",
        "Cryptography: securing network connections, PKI, symmetric, asymmetric and hybrid cryptosystems.",
        "Networking: VPC and subnetting, remote access, firewalls and DMZ, AWS core infrastructure."
      ] },
    { date: "2020 – 2022", title: "University of Pretoria", org: "Final-year software engineering projects",
      points: ["Agile delivery, version control, CI/CD and software testing for 30 student teams."] },
    { date: "2012 – 2019", title: "Cisco Networking Academy and CCNA training, Nigeria", org: "IT Essentials · BYoD · Scratch programming · CCNA routing, switching and security", points: [] }
  ],

  approach: [
    "Hands-on labs in the cloud and on real network tooling, so students practise what they study.",
    "Formative feedback during the module and a mid-module review that feeds back into design.",
    "Course resources on the virtual learning environment, which reached 92% active student engagement.",
    "Inclusive delivery for mixed backgrounds, including students with special needs, in person and online."
  ],

  outreach: [
    { date: "May 2023 – present", title: "Lead Instructor, Young Star Coders (voluntary)", org: "United Kingdom",
      points: ["Teach web design and development and mentor young learners."] },
    { date: "Apr 2014 – Mar 2015", title: "Coordinator, annual Girls in ICT Day", org: "Unites Cisco Network Academy, Lagos",
      points: ["Organised large-scale events promoting digital inclusion for girls and led a team of 15 running IT career seminars."] },
    { date: "2014 – 2019", title: "Organiser, CISCO Club at Queen's College and Open Day ICT Competition", org: "Lagos and Oyo State, Nigeria",
      points: ["Ran a computer assemblage, Scratch programming and graphics competition at the Nigerian Navy Secondary School, Iresa-Apa."] },
    { date: "2014 – 2019", title: "Member, Curriculum Development Committee", org: "Unites Cisco Network Academy, Lagos", points: [] },
    { date: "2019 –", title: "Alumna, L'Oréal-UNESCO For Women in Science, and Google Women Techmakers Fellow", org: "", points: [] }
  ],

  writing: [
    { date: "Jul 2026", title: "Client-Server Basics", org: "TryHackMe walkthrough", href: "https://medium.com/@fi.fagbola/client-server-basics-1887d89c5f34" },
    { date: "Jul 2026", title: "GPT Is Now Available in Excel and Google Sheets (Yes, Even on the Free Plan!)", org: "Spreadsheets and AI", href: "https://medium.com/@fi.fagbola/gpt-is-now-available-in-excel-and-google-sheets-yes-even-on-the-free-plan-3103bf9bdbb6" },
    { date: "Jul 2026", title: "Lockdown", org: "TryHackMe walkthrough · AI security", href: "https://medium.com/@fi.fagbola/lockdown-12d0764261bb" },
    { date: "Jun 2026", title: "M365 Copilot Information Disclosure Vulnerability", org: "LLM security", href: "https://medium.com/@fi.fagbola/m365-copilot-information-disclosure-vulnerability-4449bc3ebe93" },
    { date: "Jun 2026", title: "Defending the Frontier: A Guide to Securing LLM-based Applications", org: "LLM security · DevSecOps", href: "https://medium.com/@fi.fagbola/defending-the-frontier-a-guide-to-securing-llm-based-applications-2577446bf202" },
    { date: "May 2026", title: "TryHackMe walkthrough: Dead End (memory dump forensics)", org: "Digital forensics", href: "https://medium.com/@fi.fagbola/an-in-depth-analysis-of-specific-endpoints-is-reserved-for-those-youre-certain-to-have-been-43d006f9aad7" },
    { date: "May 2026", title: "After a Data Breach Incident: What Users Need to Know", org: "Data breach", href: "https://medium.com/@fi.fagbola/after-a-data-breach-incident-what-users-need-to-know-036c55ecb432" },
    { date: "May 2026", title: "A Practical Defense-in-Depth Strategy for AI Systems", org: "AI security", href: "https://medium.com/@fi.fagbola/a-practical-defense-in-depth-strategy-for-ai-systems-e37a93b5552c" },
    { date: "May 2026", title: "LLM Security: Understanding the Hidden Risks Behind AI's Power", org: "AI security", href: "https://medium.com/@fi.fagbola/llm-security-understanding-the-hidden-risks-behind-ais-power-2abfc4a5601d" },
    { date: "Apr 2026", title: "A Cybersecurity Degree Is Not Enough: Here's What Actually Gets You Hired", org: "Careers in cybersecurity", href: "https://medium.com/@fi.fagbola/a-cybersecurity-degree-is-not-enough-heres-what-actually-gets-you-hired-6467a89cdb5a" }
  ],

  // Hands-on cybersecurity practice (shown on the Experience page)
  practice: {
    title: "TryHackMe 2026",
    profile: "https://tryhackme.com/p/Funmilola09",
    stats: [
      { value: "Top 5%", label: "global ranking" },
      { value: "100", label: "rooms completed" },
      { value: "1,898", label: "training events" },
      { value: "Gold", label: "highest league" },
      { value: "12", label: "badges" }
    ],
    areas: [
      { title: "AI security and agentic AI · 30 rooms", text: "Prompt injection, jailbreaking, prompt defence, AI and agentic threat modelling, RAG security, AI system reconnaissance, securing AI systems and AI forensics." },
      { title: "Security operations", text: "SOC L1 alert triage and reporting, Splunk, introduction to EDR, log analysis, incident response, threat hunting and network traffic analysis." },
      { title: "Digital forensics", text: "NTFS, FAT32 and EXT analysis, evidence acquisition, mobile acquisition and file carving." },
      { title: "Windows and Linux security · 20 rooms each", text: "Windows and Linux command line, PowerShell and scenario rooms such as Warzone 1, Stolen Mount and Infinity Shell." },
      { title: "Offensive, application and cloud security", text: "Web application security, reconnaissance and enumeration, privilege escalation and cloud security fundamentals." }
    ]
  },

  // Hobbies and interests shown under "Outside work". The section stays hidden while this is empty.
  // Example: ["Reading", "Cooking", "Travel"]
  leisure: []
};
