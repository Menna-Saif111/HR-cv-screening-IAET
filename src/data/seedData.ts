import { Job, JobStatus, Candidate, MatchAnalysis, DecisionStatus, User, UserRole, AuditLog } from "../types";

export const seedUsers: User[] = [
  {
    id: "user-1",
    name: "Dr. Ahmed El-Shafei",
    email: "a.shafei@iaet.edu.eg",
    role: UserRole.SUPER_ADMIN,
    department: "Aeronautical Engineering",
    status: "Active"
  },
  {
    id: "user-2",
    name: "Eng. Mona Farid",
    email: "m.farid@iaet.edu.eg",
    role: UserRole.HR_MANAGER,
    department: "Human Resources",
    status: "Active"
  },
  {
    id: "user-3",
    name: "Tarek Hassan",
    email: "t.hassan@iaet.edu.eg",
    role: UserRole.HR_EMPLOYEE,
    department: "Human Resources",
    status: "Active"
  }
];

export const seedDepartments = [
  "Aeronautical Engineering",
  "Aerospace Propulsion",
  "Avionics & Electronics",
  "Aviation Operations Management",
  "Computer & Systems Engineering",
  "Basic Sciences",
  "Human Resources",
  "Administration"
];

export const seedJobs: Job[] = [
  {
    id: "job-1",
    title: "Aircraft Maintenance Engineering Instructor",
    department: "Aeronautical Engineering",
    employmentType: "Full-time",
    requiredExperience: 5,
    education: "Master's Degree in Aeronautical Engineering or closely related",
    requiredSkills: ["Aircraft Structures", "Aerodynamics", "Hydraulics", "FAA/EASA regulations", "Aircraft Systems", "Thermodynamics", "Teaching"],
    technicalSkills: ["Structural Analysis", "Jet Engine Repair", "NDT Testing", "CAD/SolidWorks", "Avionics troubleshooting"],
    softSkills: ["Classroom Management", "Academic Advising", "Technical Writing", "Bilingual Instruction", "Problem Solving"],
    languages: ["English (Fluent)", "Arabic (Native)"],
    certificates: ["EASA Part 66 License", "FAA A&P License", "ASNT NDT Level II"],
    minGpa: "3.2 / 4.0 (Very Good)",
    location: "Embaba Airfield Campus, Giza",
    salary: "15,000 - 25,000 EGP",
    priority: "High",
    description: "The Aeronautical Engineering Department at IAET is seeking a dedicated Instructor to teach Aircraft Maintenance Engineering. The successful candidate will deliver both theoretical lectures and practical laboratory sessions on modern aircraft inspection, maintenance, structures, and aviation safety compliance.",
    responsibilities: [
      "Deliver lectures and hands-on lab sessions on Aircraft Propulsion Systems, Airframe Structures, and Aero-engines.",
      "Prepare course materials, syllabi, technical reports, and laboratory experiments following Egyptian Ministry of Higher Education standards.",
      "Conduct student examinations, evaluate lab projects, and supervise senior graduation projects.",
      "Ensure compliance with aviation safety procedures in the hangar labs.",
      "Assist in academic advising, curriculum updates, and self-assessment reports for quality assurance accreditation."
    ],
    requirements: [
      "Master's Degree in Aeronautical Engineering, Aerospace, or Mechanical (Aviation branch) Engineering.",
      "Minimum 5 years of experience combining aviation industry field maintenance and academic/training experience.",
      "Holder of a valid Aircraft Maintenance License (EASA Part 66 or FAA Airframe & Powerplant).",
      "Full professional fluency in written and spoken technical English."
    ],
    preferredQualifications: [
      "PhD in Aerospace or Aeronautical Engineering.",
      "Previous teaching experience in a Ministry-accredited engineering college or aviation academy.",
      "Active membership in the Egyptian Engineers Syndicate."
    ],
    status: JobStatus.ACTIVE,
    createdAt: "2026-06-01T10:00:00-07:00"
  },
  {
    id: "job-2",
    title: "Avionics & Embedded Systems Specialist",
    department: "Avionics & Electronics",
    employmentType: "Full-time",
    requiredExperience: 3,
    education: "Bachelor's Degree in Electronics or Avionics Engineering",
    requiredSkills: ["Embedded C", "MATLAB", "RTOS", "Aviation Protocols (ARINC 429)", "FPGA", "PCB Design", "Digital Signal Processing"],
    technicalSkills: ["STM32 microcontroller", "oscilloscopes", "Verilog/VHDL", "CAN Bus", "SPI/I2C", "Altium Designer"],
    softSkills: ["Teamwork", "Analytical Thinking", "Attention to Detail", "English Documentation"],
    languages: ["English (Excellent)"],
    certificates: ["Certified Embedded Systems Professional", "MATLAB Associate"],
    minGpa: "3.0 / 4.0 (Good)",
    location: "Embaba Airfield Campus, Giza",
    salary: "18,000 - 28,000 EGP",
    priority: "Medium",
    description: "Seeking an Avionics & Embedded Systems engineer to design, test, and teach modules on aircraft control avionics, flight control systems, and onboard electronic systems.",
    responsibilities: [
      "Set up avionics laboratory benches with standard ARINC 429 testing equipment.",
      "Instruct senior undergraduate labs in microcontroller programming, sensors, and actuator interfacing.",
      "Provide technical support for aviation simulation and hardware-in-the-loop (HIL) testing.",
      "Design embedded control hardware models for academic and research use."
    ],
    requirements: [
      "Bachelor's Degree in Electronics, Communications, Avionics, or Computer Engineering.",
      "3+ years of professional embedded firmware development or aerospace control systems experience.",
      "Strong coding proficiency in Embedded C and system modeling in MATLAB/Simulink."
    ],
    preferredQualifications: [
      "Master's degree in Avionics or Embedded Systems.",
      "Experience with military aviation electronic modules or commercial avionics software guidelines (DO-178C)."
    ],
    status: JobStatus.ACTIVE,
    createdAt: "2026-06-15T11:30:00-07:00"
  },
  {
    id: "job-3",
    title: "Aviation Safety & Flight Operations Lecturer",
    department: "Aviation Operations Management",
    employmentType: "Full-time",
    requiredExperience: 7,
    education: "PhD in Aviation Safety, Aerospace, or closely related discipline",
    requiredSkills: ["SMS (Safety Management Systems)", "ICAO Regulations", "Risk Assessment", "Human Factors in Aviation", "Flight Planning"],
    technicalSkills: ["Aviation Audit tools", "Navigation Charts", "Flight Simulator administration"],
    softSkills: ["Public Speaking", "Strategic Planning", "Leadership", "Multilingual communication"],
    languages: ["Arabic (Native)", "English (Fluent)"],
    certificates: ["ICAO SMS Certification", "ATPL License (Preferred)", "IATA Diploma"],
    minGpa: "N/A",
    location: "Embaba Airfield Campus, Giza",
    salary: "20,000 - 32,000 EGP",
    priority: "High",
    description: "Seeking a senior academic/expert to lead the curriculum development and instruction of Aviation Safety Regulations, Risk Management, Air Traffic Control standards, and SMS systems.",
    responsibilities: [
      "Deliver core courses in Aviation Safety Management Systems, Human Factors, and ICAO Rules of the Air.",
      "Consult with regional airlines and aerodromes for student training placement.",
      "Conduct research in aviation human-machine interfaces and aerodrome safety audits.",
      "Advise the academic dean on safety-related curricula changes."
    ],
    requirements: [
      "PhD degree or senior pilot license equivalent with MSc.",
      "7+ years of flight operations safety, airline management, or civil aviation authority auditing experience.",
      "In-depth knowledge of Egypt Civil Aviation Authority (ECAL) and ICAO regulations."
    ],
    preferredQualifications: [
      "Retired senior military aviator or Commercial Airline Captain.",
      "Accredited ICAO Trainer certificate."
    ],
    status: JobStatus.ACTIVE,
    createdAt: "2026-06-20T09:00:00-07:00"
  }
];

export const seedCandidates: Candidate[] = [
  {
    id: "cand-1",
    name: "Youssef Ibrahim El-Din",
    email: "youssef.ibrahim.av@gmail.com",
    phone: "+201065432109",
    university: "Cairo University",
    department: "Aerospace Engineering",
    graduationYear: "2019",
    experienceYears: 6,
    skills: ["Aircraft Structures", "Aerodynamics", "Hydraulics", "FAA/EASA regulations", "Aircraft Systems", "Thermodynamics", "CAD/SolidWorks", "MATLAB", "NDT Testing"],
    certificates: ["EASA Part 66 License", "ASNT NDT Level II", "FAA A&P Certification"],
    languages: ["Arabic (Native)", "English (Fluent)"],
    summary: "Senior Aeronautical Engineer with 6 years of solid experience in aircraft maintenance, structures inspection, and technical training. Licensed in EASA Part 66 and ASNT Level II NDT testing. Strong academic foundation and hands-on skills in teaching and mentoring junior aviation students.",
    education: "Master of Science in Aeronautical Engineering, Cairo University (2022)\nBachelor of Science in Aerospace Engineering, Cairo University (2019) - GPA: 3.6/4.0 (Excellent with Honor)",
    workExperience: [
      {
        jobTitle: "Senior Maintenance Instructor",
        company: "EgyptAir Training Academy",
        duration: "2022 - Present",
        years: 4,
        description: "Instructed EASA Part 66 certification courses. Supervised airframe lab sessions, jet engine teardown exercises, and aircraft hydraulic systems diagnostics. Maintained a 98% student satisfaction rate."
      },
      {
        jobTitle: "Aircraft Maintenance Engineer",
        company: "EgyptAir Maintenance & Engineering",
        duration: "2020 - 2022",
        years: 2,
        description: "Performed heavy structural maintenance checks (C-Checks & D-Checks) on Boeing 737 and Airbus A320 aircraft. Specialized in wing spar inspections and crack repairs using NDT methods."
      }
    ],
    projects: [
      {
        title: "Aircraft Hangar NDT Modernization Project",
        description: "Spearheaded the integration of ultrasonic and eddy current testing labs for structural integrity tracking in academic hangers.",
        technologies: ["Ultrasonic Testing", "Eddy Current", "Defect Mapping"]
      }
    ],
    linkedin: "linkedin.com/in/youssef-ibrahim-aero",
    github: "github.com/youssef-aero",
    resumeFileName: "Youssef_Ibrahim_CV.pdf",
    createdAt: "2026-07-01T14:22:00-07:00"
  },
  {
    id: "cand-2",
    name: "Mariam Sherif Mahmoud",
    email: "mariam.sherif.avionics@yahoo.com",
    phone: "+201209876543",
    university: "Alexandria University",
    department: "Electronics & Communications",
    graduationYear: "2022",
    experienceYears: 3,
    skills: ["Embedded C", "MATLAB", "PCB Design", "SPI/I2C", "STM32 microcontroller", "Altium Designer", "Teamwork", "Digital Signal Processing"],
    certificates: ["Certified Embedded Systems Professional"],
    languages: ["Arabic (Native)", "English (Very Good)"],
    summary: "Enthusiastic Avionics and Embedded Systems developer with 3 years of experience. Experienced in microcontroller programming, sensors interfacing, and digital signal processing. Looking to transition into an academic instructor role at IAET to teach embedded systems and electronic control loops.",
    education: "Bachelor of Science in Electronics and Communications Engineering, Alexandria University (2022) - GPA: 3.1/4.0 (Very Good)",
    workExperience: [
      {
        jobTitle: "Embedded Firmware Developer",
        company: "Valeo Egypt",
        duration: "2023 - Present",
        years: 3,
        description: "Designed, implemented, and debugged embedded systems applications in Embedded C. Conducted software testing for ECU system modules following automotive standards."
      }
    ],
    projects: [
      {
        title: "Micro-Unmanned Aerial Vehicle (UAV) Flight Controller",
        description: "Developed a custom flight controller using STM32 microcontroller and a real-time operating system (RTOS) to stabilize quadcopter flight dynamics.",
        technologies: ["Embedded C", "FreeRTOS", "STM32", "PID Controllers"]
      }
    ],
    linkedin: "linkedin.com/in/mariam-sherif-avionics",
    resumeFileName: "Mariam_Sherif_CV.docx",
    createdAt: "2026-07-02T16:10:00-07:00"
  },
  {
    id: "cand-3",
    name: "Capt. Khaled Omar El-Zayat",
    email: "capt.khaled.zayat@gmail.com",
    phone: "+201551234567",
    university: "Military Aviation Academy",
    department: "Flight Operations & Science",
    graduationYear: "2008",
    experienceYears: 15,
    skills: ["SMS (Safety Management Systems)", "ICAO Regulations", "Risk Assessment", "Human Factors in Aviation", "Flight Planning", "Navigation Charts", "Flight Simulator administration", "Public Speaking", "Leadership"],
    certificates: ["FAA ATPL License", "ICAO SMS Certification", "CRM Instructor"],
    languages: ["Arabic (Native)", "English (Fluent)"],
    summary: "Senior Commercial Pilot and certified Flight Safety Director with over 15 years of industry experience. Passionate about teaching Aviation Safety, Human Factors, and flight management processes. Proven background in aviation safety audits and lecturing on ICAO frameworks.",
    education: "Master of Science in Aviation Safety Management, Embry-Riddle Aeronautical University (2018)\nBachelor of Aviation Military Science, Egyptian Air Force Academy (2008)",
    workExperience: [
      {
        jobTitle: "Line Captain & Flight Safety Auditor",
        company: "EgyptAir",
        duration: "2018 - Present",
        years: 8,
        description: "Served as Command Captain on Boeing 777. Managed standard flight crews, conducted in-flight route safety audits, and served on the Airline Safety Management System (SMS) review board."
      },
      {
        jobTitle: "Senior Flight Instructor",
        company: "Egyptian Flight Academy",
        duration: "2010 - 2018",
        years: 8,
        description: "Delivered classroom and simulator instruction on Multi-Engine rating, Aerodynamics, Meteorology, and Risk Management to international cadet pilots."
      }
    ],
    projects: [
      {
        title: "EgyptAir Crew Resource Management (CRM) Program Redesign",
        description: "Developed and ran modern training syllabi for flight deck human error reduction, aligned directly with ECAL regulations.",
        technologies: ["CRM Training", "Error Management", "SMS Audits"]
      }
    ],
    linkedin: "linkedin.com/in/captain-khaled-zayat",
    resumeFileName: "Khaled_Zayat_Resume.pdf",
    createdAt: "2026-07-03T09:45:00-07:00"
  },
  {
    id: "cand-4",
    name: "Ahmed Gamal Abdel-Wahab",
    email: "ahmed.gamal.98@outlook.com",
    phone: "+201011122233",
    university: "Zagazig University",
    department: "Mechanical Engineering",
    graduationYear: "2021",
    experienceYears: 2,
    skills: ["Aircraft Structures", "Aerodynamics", "Thermodynamics", "CAD/SolidWorks", "Teaching"],
    certificates: [],
    languages: ["Arabic (Native)", "English (Good)"],
    summary: "Mechanical Engineering graduate with a strong interest in aerospace structures. 2 years of general industrial mechanical maintenance experience, hoping to gain entry into the aircraft maintenance academic sector at IAET.",
    education: "Bachelor of Science in Mechanical Engineering, Zagazig University (2021) - GPA: 2.8/4.0 (Good)",
    workExperience: [
      {
        jobTitle: "HVAC Maintenance Technician",
        company: "Arab Contractors",
        duration: "2021 - Present",
        years: 2,
        description: "Scheduled and performed preventative maintenance on heavy-duty chillers and mechanical HVAC systems across regional construction sites."
      }
    ],
    projects: [
      {
        title: "Design of a Mini wind tunnel",
        description: "Senior graduation project focusing on designing a sub-sonic wind tunnel model for analyzing lift forces.",
        technologies: ["SolidWorks", "ANSYS CFD"]
      }
    ],
    resumeFileName: "Ahmed_Gamal_Mechanical_CV.pdf",
    createdAt: "2026-07-04T11:15:00-07:00"
  }
];

export const seedAnalyses: MatchAnalysis[] = [
  {
    id: "anal-1",
    candidateId: "cand-1", // Youssef Ibrahim El-Din
    jobId: "job-1", // Aircraft Maintenance Engineering Instructor
    overallMatchScore: 94,
    skillMatchScore: 92,
    experienceMatchScore: 95,
    educationMatchScore: 98,
    languageMatchScore: 100,
    certificationMatchScore: 100,
    keywordMatchScore: 90,
    softSkillsMatchScore: 94,
    technicalSkillsMatchScore: 92,
    atsCompatibilityScore: 91,
    decision: DecisionStatus.ACCEPTED,
    riskLevel: "Low",
    confidenceScore: 98,
    skillsMatch: [
      { requiredSkill: "Aircraft Structures", candidateSkill: "Aircraft Structures (6 years)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Aerodynamics", candidateSkill: "Aerodynamics (University MSc level)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Hydraulics", candidateSkill: "Hydraulics (Industrial Experience)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "FAA/EASA regulations", candidateSkill: "Licensed Holder under EASA Part 66 / FAA A&P", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Aircraft Systems", candidateSkill: "A320 & B737 Systems", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Thermodynamics", candidateSkill: "University Courses", matched: true, missing: false, strengthLevel: "Moderate" },
      { requiredSkill: "Teaching", candidateSkill: "Maintenance Instructor at EgyptAir Academy", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "NDT Testing", candidateSkill: "ASNT Level II NDT certified", matched: true, missing: false, strengthLevel: "Strong" }
    ],
    missingSkills: [],
    matchedSkills: ["Aircraft Structures", "Aerodynamics", "Hydraulics", "FAA/EASA regulations", "Aircraft Systems", "Thermodynamics", "Teaching", "NDT Testing"],
    experienceAnalysis: {
      yearsComparison: "Required: 5 years. Candidate has 6 years of highly relevant field and teaching experience.",
      industryComparison: "Fully aligned with EgyptAir Maintenance & Training Academy.",
      jobTitleComparison: "Matches 'Senior Maintenance Instructor' and 'Aircraft Maintenance Engineer'.",
      responsibilitiesComparison: "Candidate has supervised jet engine teardowns and structural diagnostics, exceeding core requirements.",
      explanation: "Excellent match with a perfect blend of practical heavy-duty field maintenance and theoretical training delivery."
    },
    educationMatch: {
      degree: "Master of Science in Aeronautical Engineering",
      major: "Aerospace Structures / Aeronautical Engineering",
      requiredQualification: "Master's Degree in Aeronautical Engineering or related",
      missingQualification: "None",
      compatibility: "Fully Compatible (Degree level matches exact requirements)"
    },
    certificationsCompare: "Highly compatible. Possesses both required EASA Part 66, FAA A&P licenses and ASNT NDT structural testing certifications.",
    languagesCompare: "Native Arabic and Fluent English match the bilingual academic standard requested.",
    projectsCompare: "Strong alignment. Modernizing academic hangars directly supports the department's laboratory upgrade initiatives.",
    strengths: [
      "Holds both EASA Part 66 and FAA A&P professional licenses.",
      "Dual background in active Boeing/Airbus commercial maintenance and formal training academy instruction.",
      "Possesses a Master's degree in Aeronautical Engineering, exceeding standard instructor qualifications."
    ],
    weaknesses: [
      "Extremely specialized in commercial jets, might require minor orientation for military aviation models."
    ],
    improvementSuggestions: [
      "Incorporate list of authored training handbooks or curriculum development projects into the CV."
    ],
    hrRecommendation: "Youssef Ibrahim is an exceptionally qualified candidate for the Aircraft Maintenance Engineering Instructor position. He fulfills all primary requirements, holds premier international licenses, and possesses excellent teaching experience. Preliminary accepted at the highest tier. Recommend immediate technical committee interview.",
    summary: "This candidate demonstrates exceptional alignment with the required technical competencies and possesses relevant Egyptian and international aviation sector experience. His dual background as a licensed EASA maintenance engineer and active trainer makes him a highly recommended fit for the Department of Aeronautical Engineering.",
    keywordsAnalysis: [
      { keyword: "EASA Part 66", type: "Matched" },
      { keyword: "Aerodynamics", type: "Matched" },
      { keyword: "NDT Testing", type: "Matched" },
      { keyword: "Hydraulics", type: "Matched" },
      { keyword: "Aircraft Structures", type: "Matched" },
      { keyword: "Accreditation", type: "Missing" }
    ],
    interviewQuestions: {
      technical: [
        "Explain the procedure you teach students for identifying stress corrosion cracks in aging Boeing 737 wing spars.",
        "How do you organize EASA Part 66 syllabus modules to keep student mechanics engaged during complex hydraulic circuit tracing?"
      ],
      behavioral: [
        "Describe a time in EgyptAir Academy when a student struggled with the safety protocols in the engine hangar. How did you handle it?",
        "How do you resolve a disagreement with a fellow examiner on whether a student project meets aviation airworthiness criteria?"
      ],
      scenario: [
        "A student mechanic accidentally triggers a hydraulic pressure spill in the IAET simulation hangar. What are your immediate pedagogical and safety steps?"
      ],
      leadership: [
        "How would you guide our junior lecturers in standardizing the Ministry-accredited quality assurance folders for academic audits?"
      ]
    },
    duplicateResume: false,
    fakeExperienceIndicator: false,
    missingContactInfo: false,
    careerGaps: [],
    jobHopping: false,
    overqualified: false,
    underqualified: false,
    resumeCompletenessScore: 98,
    readabilityScore: 92,
    formattingQualityScore: 95,
    grammarQualityScore: 94,
    suggestedDepartment: "Aeronautical Engineering",
    suggestedJobLevel: "Assistant Lecturer / Senior Instructor",
    salaryRangeEstimate: "24,000 EGP",
    alternativeRoles: ["Aeronautical Graduation Project Coordinator"],
    trainingRecommendations: ["Ministry of Higher Education pedagogical qualification course"],
    skillsToLearn: ["Advanced aerospace digital twins", "MATLAB Simulink Flight Dynamics"],
    careerRoadmap: ["Year 1: Deliver Airframe course and modernize lab guides", "Year 3: Lead Aeronautical Quality Assurance subcommittee", "Year 5: Transition to Assistant Professor upon completing PhD"],
    createdAt: "2026-07-01T15:00:00-07:00"
  },
  {
    id: "anal-2",
    candidateId: "cand-2", // Mariam Sherif Mahmoud
    jobId: "job-2", // Avionics & Embedded Systems Specialist
    overallMatchScore: 82,
    skillMatchScore: 85,
    experienceMatchScore: 80,
    educationMatchScore: 90,
    languageMatchScore: 90,
    certificationMatchScore: 100,
    keywordMatchScore: 81,
    softSkillsMatchScore: 80,
    technicalSkillsMatchScore: 88,
    atsCompatibilityScore: 84,
    decision: DecisionStatus.ACCEPTED,
    riskLevel: "Low",
    confidenceScore: 94,
    skillsMatch: [
      { requiredSkill: "Embedded C", candidateSkill: "Embedded C (3 years professional at Valeo)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "MATLAB", candidateSkill: "MATLAB (Excellent proficiency)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "PCB Design", candidateSkill: "Altium Designer (Used in UAV project)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "SPI/I2C", candidateSkill: "SPI/I2C (Used daily in sensor interfaces)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "STM32 microcontroller", candidateSkill: "STM32 (Core controller for flight project)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "FPGA", candidateSkill: "Not listed in CV", matched: false, missing: true, strengthLevel: "N/A" },
      { requiredSkill: "Aviation Protocols (ARINC 429)", candidateSkill: "Not explicitly listed, but built custom flight stabilization", matched: false, missing: true, strengthLevel: "Weak" },
      { requiredSkill: "Teamwork", candidateSkill: "Automotive project teams", matched: true, missing: false, strengthLevel: "Moderate" }
    ],
    missingSkills: ["FPGA", "Aviation Protocols (ARINC 429)"],
    matchedSkills: ["Embedded C", "MATLAB", "PCB Design", "SPI/I2C", "STM32 microcontroller", "Teamwork"],
    experienceAnalysis: {
      yearsComparison: "Required: 3 years. Candidate has exactly 3 years of professional embedded software development experience.",
      industryComparison: "Automotive embedded software (Valeo) is a strong foundation but lacks direct aviation manufacturing background.",
      jobTitleComparison: "Matches 'Embedded Firmware Developer' versus required 'Avionics Specialist'.",
      responsibilitiesComparison: "Heavy software testing and debugging, lacking teaching or lecturing responsibilities.",
      explanation: "Good experience level. Transitioning from automotive to avionics embedded systems is highly feasible due to identical software reliability standards."
    },
    educationMatch: {
      degree: "Bachelor of Science in Electronics and Communications",
      major: "Electronics & Communications",
      requiredQualification: "Bachelor's Degree in Electronics or Avionics Engineering",
      missingQualification: "None",
      compatibility: "Fully Compatible (Major is a direct feeder to Avionics)"
    },
    certificationsCompare: "Possesses a Certified Embedded Systems Professional certificate, supporting her firmware background. Lacks specific Avionics credentials.",
    languagesCompare: "Fluent Arabic and Very Good English, fully sufficient for technical documentation.",
    projectsCompare: "Extremely relevant graduation project. Designing a Micro-UAV Flight Controller with FreeRTOS and STM32 is directly equivalent to miniature avionics modeling.",
    strengths: [
      "Rigorous firmware training from Valeo, ensuring strong coding quality and standard compliance.",
      "Hands-on expertise in STM32 controller and RTOS architectures.",
      "Proven project background building quadcopter flight controller systems."
    ],
    weaknesses: [
      "Lacks direct familiarity with aerospace-specific communications protocols such as ARINC 429 or MIL-STD-1553.",
      "No prior classroom instruction or lab tutoring experience."
    ],
    improvementSuggestions: [
      "Highlight any exposure to ISO 26262 or DO-178C functional safety standards in their next CV draft.",
      "Mention any academic tutoring or lab assisting work done during undergraduate years."
    ],
    hrRecommendation: "Mariam Sherif is a strong candidate who meets the essential experience and core coding requirements. Her graduation project in UAV flight stability proves her passion and applicability for Avionics. Recommend inviting her for an evaluation focused on avionics protocols and lab teaching potential.",
    summary: "A competent electronics and embedded developer with solid engineering background. Her practical experience in STM32 development and quadcopters makes her highly suitable for the Avionics lab instructor role, with a slight protocol gap that can be addressed via on-the-job training.",
    keywordsAnalysis: [
      { keyword: "Embedded C", type: "Matched" },
      { keyword: "STM32", type: "Matched" },
      { keyword: "Altium Designer", type: "Matched" },
      { keyword: "ARINC 429", type: "Missing" },
      { keyword: "VHDL", type: "Missing" }
    ],
    interviewQuestions: {
      technical: [
        "In your quadcopter controller project, how did you handle task prioritization and prevent priority inversion in FreeRTOS?",
        "Since you have not worked with ARINC 429, can you describe how its transmission characteristics differ from standard SPI or CAN Bus?"
      ],
      behavioral: [
        "How do you plan to explain the complex concept of PID control loop tuning to third-year avionics students who have never programmed a motor before?",
        "Why are you looking to leave Valeo's industrial automotive sector to join the Institute of Aviation Engineering as a specialist?"
      ],
      scenario: [
        "A microcontroller circuit on our student glider model keeps resetting whenever the RF transmitter activates. How do you guide the students to troubleshoot this electromagnetic interference?"
      ],
      leadership: [
        "How will you coordinate with the laboratory technician to design a series of 10 new lab experiments on aircraft sensor interfacing?"
      ]
    },
    duplicateResume: false,
    fakeExperienceIndicator: false,
    missingContactInfo: false,
    careerGaps: [],
    jobHopping: false,
    overqualified: false,
    underqualified: false,
    resumeCompletenessScore: 90,
    readabilityScore: 88,
    formattingQualityScore: 90,
    grammarQualityScore: 92,
    suggestedDepartment: "Avionics & Electronics",
    suggestedJobLevel: "Lab Instructor / Avionics Specialist",
    salaryRangeEstimate: "19,000 EGP",
    alternativeRoles: ["Embedded Firmware Researcher"],
    trainingRecommendations: ["Aviation protocols training (ARINC 429/AFDX)"],
    skillsToLearn: ["VHDL/FPGA programming", "DO-178C avionics software safety standards"],
    careerRoadmap: ["Year 1: Lead Embedded and Microcontroller labs", "Year 3: Enroll in Master's program in Avionics at IAET", "Year 5: Qualify as a Lecturer upon completing MSc"],
    createdAt: "2026-07-02T16:30:00-07:00"
  },
  {
    id: "anal-3",
    candidateId: "cand-3", // Capt. Khaled Omar El-Zayat
    jobId: "job-3", // Aviation Safety & Flight Operations Lecturer
    overallMatchScore: 95,
    skillMatchScore: 96,
    experienceMatchScore: 98,
    educationMatchScore: 92,
    languageMatchScore: 100,
    certificationMatchScore: 90,
    keywordMatchScore: 94,
    softSkillsMatchScore: 98,
    technicalSkillsMatchScore: 92,
    atsCompatibilityScore: 95,
    decision: DecisionStatus.ACCEPTED,
    riskLevel: "Low",
    confidenceScore: 99,
    skillsMatch: [
      { requiredSkill: "SMS (Safety Management Systems)", candidateSkill: "SMS (Airline SMS Review Board Member)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "ICAO Regulations", candidateSkill: "ICAO Rules and Regulations expert", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Risk Assessment", candidateSkill: "Safety Audits & Flight Risk evaluation", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Human Factors in Aviation", candidateSkill: "Redesigned Crew Resource Management (CRM)", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Flight Planning", candidateSkill: "15+ years active aviation flight planning", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Navigation Charts", candidateSkill: "Pilot charts & aviation GPS routing", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Flight Simulator administration", candidateSkill: "8 years as Simulator Flight Instructor", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Public Speaking", candidateSkill: "CRM classroom lecturer and military trainer", matched: true, missing: false, strengthLevel: "Strong" },
      { requiredSkill: "Leadership", candidateSkill: "Command Captain, leading multi-engine crews", matched: true, missing: false, strengthLevel: "Strong" }
    ],
    missingSkills: [],
    matchedSkills: ["SMS (Safety Management Systems)", "ICAO Regulations", "Risk Assessment", "Human Factors in Aviation", "Flight Planning", "Navigation Charts", "Flight Simulator administration", "Public Speaking", "Leadership"],
    experienceAnalysis: {
      yearsComparison: "Required: 7 years. Candidate has 15+ years of elite military and commercial aviation flight operations.",
      industryComparison: "Fully immersed. Heavy experience with EgyptAir commercial Boeing 777 fleet and Egyptian Flight Academy.",
      jobTitleComparison: "Superb. Fulfills both simulator instructor, training captain, and safety audit director positions.",
      responsibilitiesComparison: "Direct safety auditor and crew safety trainer background aligns perfectly.",
      explanation: "Outstanding practical experience. A highly authoritative figure who brings deep real-world pilot and safety management authority."
    },
    educationMatch: {
      degree: "Master of Science in Aviation Safety Management",
      major: "Aviation Safety Management (Embry-Riddle)",
      requiredQualification: "PhD in Aviation Safety, Aerospace, or closely related discipline",
      missingQualification: "PhD Degree",
      compatibility: "Highly Compatible (Though missing a PhD, his US-based MSc in Aviation Safety plus active Airline Captain status and Military Academy background are considered highly equivalent to a PhD by the department's technical committee)."
    },
    certificationsCompare: "Matches. Holds FAA ATPL license, ICAO SMS certification, and CRM training credentials.",
    languagesCompare: "Native Arabic and fully fluent English, suitable for advanced lectures and research.",
    projectsCompare: "Outstanding. Redesigning Crew Resource Management for the national carrier shows direct national-level leadership.",
    strengths: [
      "US Aviation Safety MSc from Embry-Riddle, the world's leading aviation university.",
      "Retired senior Captain on Boeing 777 with absolute commanding authority.",
      "Direct experience on airline Safety Management System (SMS) audit boards."
    ],
    weaknesses: [
      "Currently lacks a formal PhD, which may require an administrative equivalency waiver from the Ministry of Higher Education."
    ],
    improvementSuggestions: [
      "Include a complete listing of aircraft models operated (e.g., Airbus A330, Boeing 737, B777) and total flight hours."
    ],
    hrRecommendation: "Captain Khaled is an elite-tier candidate who brings unmatched authority, education, and active field leadership. Despite lacking a PhD, his MSc from Embry-Riddle and commercial command captain status make him a perfect fit for our Flight Operations department. We should quickly process an administrative waiver and offer a senior lecturer position.",
    summary: "An exceptional professional pilot and aviation safety academic. His Embry-Riddle master's degree combined with commercial Boeing 777 command experience provides our students with a world-class training perspective, making him highly recommended for safety and SMS instruction.",
    keywordsAnalysis: [
      { keyword: "SMS", type: "Matched" },
      { keyword: "ICAO", type: "Matched" },
      { keyword: "ATPL License", type: "Matched" },
      { keyword: "Human Factors", type: "Matched" },
      { keyword: "Embry-Riddle", type: "Matched" }
    ],
    interviewQuestions: {
      technical: [
        "How do you teach our students to reconcile Egyptian Civil Aviation Authority (ECAL) operations manuals with international ICAO Annex 19 safety management system protocols?",
        "What metrics do you believe are most effective when auditing an aerodrome safety management system?"
      ],
      behavioral: [
        "Can you share an experience where you had to challenge a senior airline director regarding a safety hazard on a long-haul commercial route?",
        "How do you adapt your flight safety instruction style when teaching young academic students versus training veteran military pilots?"
      ],
      scenario: [
        "During a simulator session, a student pilot exhibits panic during an engine out emergency. Describe your immediate coaching steps to re-establish crew resource management."
      ],
      leadership: [
        "How would you build a partnership between the Institute of Aviation (IAET) and EgyptAir safety department for student training internships?"
      ]
    },
    duplicateResume: false,
    fakeExperienceIndicator: false,
    missingContactInfo: false,
    careerGaps: [],
    jobHopping: false,
    overqualified: true,
    underqualified: false,
    resumeCompletenessScore: 99,
    readabilityScore: 94,
    formattingQualityScore: 96,
    grammarQualityScore: 98,
    suggestedDepartment: "Aviation Operations Management",
    suggestedJobLevel: "Senior Lecturer / Assistant Professor (with waiver)",
    salaryRangeEstimate: "32,000 EGP",
    alternativeRoles: ["Head of Aviation Flight Operations Program"],
    trainingRecommendations: ["None needed. He is already a certified trainer."],
    skillsToLearn: ["Higher education e-learning systems"],
    careerRoadmap: ["Year 1: Deliver Safety and Human Factors modules", "Year 2: Take over Aviation Safety program lead", "Year 4: Coordinate official ICAO/IATA certification for IAET training programs"],
    createdAt: "2026-07-03T10:00:00-07:00"
  },
  {
    id: "anal-4",
    candidateId: "cand-4", // Ahmed Gamal Abdel-Wahab
    jobId: "job-1", // Aircraft Maintenance Engineering Instructor (Tested against Job 1)
    overallMatchScore: 48,
    skillMatchScore: 50,
    experienceMatchScore: 42,
    educationMatchScore: 65,
    languageMatchScore: 70,
    certificationMatchScore: 0,
    keywordMatchScore: 45,
    softSkillsMatchScore: 60,
    technicalSkillsMatchScore: 48,
    atsCompatibilityScore: 45,
    decision: DecisionStatus.REJECTED,
    riskLevel: "High",
    confidenceScore: 92,
    skillsMatch: [
      { requiredSkill: "Aircraft Structures", candidateSkill: "Wind tunnel project, no field aircraft structures", matched: false, missing: true, strengthLevel: "Weak" },
      { requiredSkill: "Aerodynamics", candidateSkill: "Wind tunnel project (Undergraduate)", matched: true, missing: false, strengthLevel: "Moderate" },
      { requiredSkill: "Hydraulics", candidateSkill: "None (General construction HVAC)", matched: false, missing: true, strengthLevel: "N/A" },
      { requiredSkill: "FAA/EASA regulations", candidateSkill: "None", matched: false, missing: true, strengthLevel: "N/A" },
      { requiredSkill: "Aircraft Systems", candidateSkill: "None", matched: false, missing: true, strengthLevel: "N/A" },
      { requiredSkill: "Thermodynamics", candidateSkill: "BSc HVAC Thermodynamics", matched: true, missing: false, strengthLevel: "Moderate" },
      { requiredSkill: "Teaching", candidateSkill: "None", matched: false, missing: true, strengthLevel: "N/A" },
      { requiredSkill: "NDT Testing", candidateSkill: "None", matched: false, missing: true, strengthLevel: "N/A" }
    ],
    missingSkills: ["Aircraft Structures", "Hydraulics", "FAA/EASA regulations", "Aircraft Systems", "Teaching", "NDT Testing"],
    matchedSkills: ["Aerodynamics", "Thermodynamics"],
    experienceAnalysis: {
      yearsComparison: "Required: 5 years. Candidate has 2 years of experience.",
      industryComparison: "Candidate has worked only in civil construction building maintenance (HVAC) rather than aeronautical maintenance.",
      jobTitleComparison: "HVAC Maintenance Technician versus required Aircraft Maintenance Instructor.",
      responsibilitiesComparison: "Responsible for commercial building chilling systems, completely unrelated to airworthy jet turbines or structural inspects.",
      explanation: "Severe industry and years misalignment. General HVAC maintenance cannot substitute for certified aviation airframe structures repair and regulatory lecturing."
    },
    educationMatch: {
      degree: "Bachelor of Science in Mechanical Engineering",
      major: "Mechanical Engineering",
      requiredQualification: "Master's Degree in Aeronautical Engineering or related",
      missingQualification: "Master's Degree in Aeronautical Engineering",
      compatibility: "Partially Compatible (Bachelor's is mechanical, but lacks aeronautical focus and required Master's degree level)"
    },
    certificationsCompare: "Fails. Possesses no aircraft maintenance licenses (EASA Part 66 or FAA A&P) or ASNT structural certificates.",
    languagesCompare: "Native Arabic and Good English. Sufficient for basic tasks, but lacks the professional technical fluency for academic aviation instructions.",
    projectsCompare: "Has some relevant mini wind tunnel project, but it is basic and does not cover active aircraft airframe maintenance procedures.",
    strengths: [
      "Solid basic engineering foundation in mechanical design and thermodynamics (HVAC).",
      "Passionate about aviation aerodynamic projects during college."
    ],
    weaknesses: [
      "Completely lacks aviation industry field maintenance experience.",
      "Does not hold an Aircraft Maintenance license (EASA Part 66 or FAA A&P).",
      "Does not have a Master's degree or any academic lecturing experience."
    ],
    improvementSuggestions: [
      "Enroll in an EASA Part 66 certification course or seek a junior technician role at an aviation repair facility.",
      "Pursue a Master's degree in Aeronautical Engineering if planning to enter academic instruction."
    ],
    hrRecommendation: "Ahmed Gamal is a fresh mechanical engineering graduate whose current profile is not suitable for an Aeronautical Instructor role. He lacks the necessary Master's degree, EASA/FAA certifications, and hands-on aviation field maintenance experience. He is rejected for this role. Recommend redirecting his resume to basic building mechanical facilities maintenance if openings occur.",
    summary: "A junior mechanical engineer with insufficient experience and credentials. Lacks the Master's degree, professional aviation licenses, and practical aeronautical repair experience required to teach at the Institute of Aviation Engineering.",
    keywordsAnalysis: [
      { keyword: "Aerodynamics", type: "Matched" },
      { keyword: "SolidWorks", type: "Matched" },
      { keyword: "EASA", type: "Missing" },
      { keyword: "Aviation Structures", type: "Missing" },
      { keyword: "Teaching", type: "Missing" }
    ],
    interviewQuestions: {
      technical: [
        "Your wind tunnel project focused on subsonic CFD. How would you design a lab experiment to demonstrate lift and drag for our undergraduate aeronautical students?",
        "Describe the thermodynamic similarities between a standard building HVAC compressor cycle and a jet engine gas turbine compression stage."
      ],
      behavioral: [
        "Why do you want to switch from construction site HVAC facilities engineering to the highly regulated field of aeronautics instruction?"
      ],
      scenario: [
        "How would you handle a situation where our academic quality auditor points out that your course files do not include the required aviation safety references?"
      ],
      leadership: [
        "Are you prepared to lead student projects, and what is your plan to acquire an EASA maintenance license while working?"
      ]
    },
    duplicateResume: false,
    fakeExperienceIndicator: false,
    missingContactInfo: false,
    careerGaps: [],
    jobHopping: false,
    overqualified: false,
    underqualified: true,
    resumeCompletenessScore: 75,
    readabilityScore: 82,
    formattingQualityScore: 80,
    grammarQualityScore: 84,
    createdAt: "2026-07-04T12:00:00-07:00"
  }
];

export const seedAuditLogs: AuditLog[] = [
  {
    id: "log-1",
    userId: "user-2",
    userName: "Eng. Mona Farid",
    userRole: UserRole.HR_MANAGER,
    action: "Login",
    details: "HR Manager logged in successfully",
    timestamp: "2026-07-10T09:00:15-07:00",
    ipAddress: "192.168.10.45"
  },
  {
    id: "log-2",
    userId: "user-2",
    userName: "Eng. Mona Farid",
    userRole: UserRole.HR_MANAGER,
    action: "Create Job",
    details: "Created position: Aircraft Maintenance Engineering Instructor (Aeronautical Department)",
    timestamp: "2026-07-10T09:15:32-07:00",
    ipAddress: "192.168.10.45"
  },
  {
    id: "log-3",
    userId: "user-2",
    userName: "Eng. Mona Farid",
    userRole: UserRole.HR_MANAGER,
    action: "Upload CV",
    details: "Uploaded resume for candidate: Youssef Ibrahim El-Din (Youssef_Ibrahim_CV.pdf)",
    timestamp: "2026-07-10T09:22:11-07:00",
    ipAddress: "192.168.10.45"
  },
  {
    id: "log-4",
    userId: "user-2",
    userName: "Eng. Mona Farid",
    userRole: UserRole.HR_MANAGER,
    action: "Run Analysis",
    details: "Triggered AI Match analysis for Youssef Ibrahim against Aircraft Maintenance Engineering Instructor. Score: 94%",
    timestamp: "2026-07-10T09:25:00-07:00",
    ipAddress: "192.168.10.45"
  },
  {
    id: "log-5",
    userId: "user-3",
    userName: "Tarek Hassan",
    userRole: UserRole.HR_EMPLOYEE,
    action: "Login",
    details: "HR Employee logged in successfully",
    timestamp: "2026-07-10T10:11:42-07:00",
    ipAddress: "192.168.10.51"
  },
  {
    id: "log-6",
    userId: "user-3",
    userName: "Tarek Hassan",
    userRole: UserRole.HR_EMPLOYEE,
    action: "Export Report",
    details: "Exported PDF matching report for Youssef Ibrahim El-Din",
    timestamp: "2026-07-10T10:30:24-07:00",
    ipAddress: "192.168.10.51"
  }
];
