// All site content lives here. Source: Funmilola I. Fagbola's CV.
window.SITE = {
  // Author names that get bolded in publication lists (her name appears in several forms)
  me: ["F. I. Fagbola", "Funmilola I. Egbetola", "I. F. Egbetola", "Fagbola, F.I."],

  links: [
    { label: "Email", href: "mailto:fi.fagbola@gmail.com", primary: true },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?user=zjyUijgAAAAJ&hl=en" },
    { label: "ORCID", href: "https://orcid.org/0000-0003-1250-1382" },
    { label: "GitHub", href: "https://github.com/funmilola09" },
    { label: "Medium", href: "https://medium.com/@fi.fagbola" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dr-funmilola-fagbola-462481172/" }
    // Add { label: "CV (PDF)", href: "cv.pdf" } once you place the file next to index.html
  ],

  interests: [
    { title: "Security for AI systems", text: "Using AI-driven techniques to identify vulnerabilities in AI systems and designing mitigation strategies." },
    { title: "ML and deep learning for intrusion detection and forensics", text: "Intelligent models for cyber threat detection, response and post-incident analysis." },
    { title: "Security of wireless sensor, IoT and social networks", text: "Secure communication, data integrity and privacy-preserving mechanisms in connected environments." }
  ],

  experience: [
    { date: "Jun 2025 – May 2026", title: "Teaching Fellow, Centre of Excellence in Data Science, AI and Modelling (DAIM)",
      org: "University of Hull, United Kingdom",
      points: [
        "Taught AI, cybersecurity and data science on the MSc in Artificial Intelligence and Data Science, with an 85% pass rate.",
        "Module leader for Understanding AI; led the teaching team and reached a 92% student satisfaction rate (MEQ).",
        "Supervised MSc research in AI for cybersecurity and digital forensics; 95% of projects finished within the 12-week window."
      ],
      more: [
        "Supervised projects: LLM violation of privacy and policies (RETURN, ULMR and NPO unlearning).",
        "Supervised projects: explainable generative AI for automated financial fraud forensics.",
        "Supervised projects: shadow AI in HR recruitment, detecting bias and governance risks with machine learning.",
        "Supervised projects: a multimodal-agent chatbot for crime reporting.",
        "Supervised projects: interpretable deep learning for cryptographic algorithm identification."
      ] },
    { date: "Jun 2023 – present", title: "Lecturer, Digital Technologies (Pearson), hourly paid",
      org: "Global Banking School, United Kingdom",
      points: [
        "Teach security, applied security in the cloud, applied cryptography in the cloud, networking and networking in the cloud.",
        "Plan, deliver and assess modules, lead units, act as personal tutor and take part in peer observation."
      ] },
    { date: "May 2023 – present", title: "Lead Instructor, Web Design and Development (voluntary)",
      org: "Young Star Coders, United Kingdom",
      points: ["Teach HTML, CSS and databases to young learners and develop course materials."] },
    { date: "Jul 2020 – Dec 2022", title: "Assistant Lecturer, Software Engineering",
      org: "University of Pretoria, South Africa",
      points: [
        "Supervised student projects, including 30 Level 6 Software Engineering projects, and marked assessments with personal feedback.",
        "Collaborated on programme development and curriculum changes."
      ] },
    { date: "Aug 2014 – Dec 2019", title: "Cisco Programmes Instructor",
      org: "Unites Cisco Network Academy, Nigeria",
      points: [
        "Taught IT Essentials and related courses, led the instructor team and moderated curriculum updates.",
        "Started a branch academy that grew 85% in two years.",
        "Organised the annual Girls in ICT Day and led a team of 15 running IT career seminars for girls and women."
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
    { date: "Jul 2026", title: "TryHackMe AI Security Path" },
    { date: "Jun 2026", title: "Certified LLM Security Professional (CLLMSP)" },
    { date: "Apr 2026", title: "ISC2 Certified in Cybersecurity (CC)" },
    { date: "Feb 2026", title: "AdvanceHE Fellow (FHEA)" },
    { date: "Mar 2025", title: "ISO/IEC 27001:2022 Information Security Management Systems (ISMS) Foundation" },
    { date: "Mar 2023", title: "Cyber Security Industrial Training; Data and SQL; IBM Skill Build: Data Fundamentals" },
    { date: "Aug 2020", title: "CCNAv7: Enterprise Networking, Security and Automation; CCNA Security" },
    { date: "2018 – 2019", title: "IT Essentials; CCNA Cybersecurity Operations; Cisco Cybersecurity Essentials; Introduction to Cybersecurity; Introduction to IoT" },
    { date: "Feb 2013", title: "Cisco Certified Network Associate (CCNA)" }
  ],

  memberships: [
    { date: "2019", title: "For Women in Science Alumnae" },
    { date: "2019", title: "Google Women Techmakers Fellow" },
    { date: "2017", title: "National Information Women in Information Technology" }
  ],

  skills: [
    { title: "Programming and development", text: "C, C++, Python, HTML, MySQL." },
    { title: "Data science and AI", text: "Machine learning and deep learning, anomaly detection, prompt engineering, IBM Watson Studio, Tableau." },
    { title: "Cybersecurity and networking", text: "Vulnerability assessment, threat detection, SIEM and log analysis, incident response, web application security testing, LAN and WAN design, CTF." },
    { title: "Digital forensics", text: "Acquisition, analysis, file carving and recovery, report writing." },
    { title: "Cloud and systems", text: "AWS (IAM, KMS, CloudTrail, CloudWatch, S3 encryption), VMware, Windows and Linux administration." },
    { title: "Teaching and leadership", text: "Module leadership, curriculum development, supervision of MSc and undergraduate projects, classes of 100+ students." }
  ],

  news: [
    { date: "Jul 2026", title: "Completed the TryHackMe AI Security Path." },
    { date: "Jun 2026", title: "Earned the Certified LLM Security Professional (CLLMSP) certification." },
    { date: "Apr 2026", title: "Earned the ISC2 Certified in Cybersecurity (CC) certification." },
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
    { value: "15", label: "MSc projects supervised (Hull)" },
    { value: "30", label: "Level 6 software engineering projects (Pretoria)" },
    { value: "100+", label: "students in the largest cohorts taught" }
  ],

  modules: [
    { date: "2023 – present", title: "Global Banking School (Pearson programmes)", org: "Security · Applied security in the cloud · Applied cryptography in the cloud · Networking · Networking in the cloud",
      points: [
        "Cloud security: shared responsibility model, IAM, security groups, encrypting data at rest with AWS KMS.",
        "Cryptography: securing network connections, PKI, symmetric, asymmetric and hybrid cryptosystems.",
        "Networking: VPC and subnetting, remote access, firewalls and DMZ, AWS core infrastructure."
      ] },
    { date: "2025 – 2026", title: "University of Hull", org: "Understanding AI (module leader) · MSc Artificial Intelligence and Data Science",
      points: ["Advanced topics in AI, cybersecurity and data science."] },
    { date: "2020 – 2022", title: "University of Pretoria", org: "Software Engineering", points: [] },
    { date: "2012 – 2019", title: "Cisco Networking Academy and CCNA training, Nigeria", org: "IT Essentials · CCNA routing, switching and security", points: [] }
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

  // Hobbies and interests shown under "Outside work". The section stays hidden while this is empty.
  // Example: ["Reading", "Cooking", "Travel"]
  leisure: []
};
