// Quiz data for all modules
const MODULES_DATA = {
  module1: {
    id: 1,
    title: "Welcome & Project Overview",
    subtitle: "Understanding BCG, the engagement model, and your setup",
    video: "videos/step1.mp4",
    passMark: 80,
    questions: [
      {
        id: "m1q1",
        type: "quiz",
        text: "BCG India GSD project operates under which engagement model?",
        options: [
          "Only staff augmentation",
          "Staff augmentation, managed service, or hybrid model",
          "Only managed service",
          "Fixed-price project model"
        ],
        correct: 1,
        explanation: "BCG India GSD is based on multiple models — staff augmentation, managed service, or hybrid — where Nagarro resources work out of BCG India and Nagarro premises."
      },
      {
        id: "m1q2",
        type: "quiz",
        text: "For BCG-specific tasks, which laptop must you use?",
        options: [
          "Personal laptop",
          "Nagarro laptop",
          "BCG laptop",
          "Any available laptop"
        ],
        correct: 2,
        explanation: "Nagarro resources are expected to use BCG laptops for BCG-specific tasks and Nagarro laptops for any Nagarro-specific task."
      },
      {
        id: "m1q3",
        type: "quiz",
        text: "Where is the BCG India GSD client office located?",
        options: [
          "Noida Sector 62",
          "DLF CyberHub, Phase III, Gurgaon",
          "Cyber City, Bengaluru",
          "Connaught Place, New Delhi"
        ],
        correct: 1,
        explanation: "The BCG India GSD office is at The Boston Consulting Group, 17th Floor, Building 10C, DLF CyberHub, Phase III, Gurgaon, Haryana 122 002."
      },
      {
        id: "m1q4",
        type: "quiz",
        text: "What is the Nagarro distribution group email for the BCG GSD team?",
        options: [
          "gsd.bcg@nagarro.com",
          "bcg.india@nagarro.com",
          "bcg.gsd@nagarro.com",
          "nagarro.bcg@gsd.com"
        ],
        correct: 2,
        explanation: "DG BCG GSD (bcg.gsd@nagarro.com) is the Nagarro distribution group for the team. Ensure your PCEO adds you post onboarding."
      },
      {
        id: "m1q5",
        type: "quiz",
        text: "How long does it typically take to receive your BCG laptop after project confirmation?",
        options: [
          "Same week",
          "1 week",
          "Roughly 2 weeks",
          "1 month"
        ],
        correct: 2,
        explanation: "Once confirmed to the project, it takes roughly 2 weeks to get your BCG laptop ready (with BCG ID) and shipped to your address (if outside NCR)."
      },
      {
        id: "m1q6",
        type: "quiz",
        text: "Where can you find the details of Nagarro colleagues with similar skills already working at BCG?",
        options: [
          "LinkedIn",
          'Teams Channel (BCG India GSD) – "BCG Resource Sheet"',
          "Nagarro intranet",
          "Email the PMO directly"
        ],
        correct: 1,
        explanation: 'Details of folks with similar skills who are working at BCG from Nagarro are shared in Teams Channel (BCG India GSD) – "BCG Resource Sheet".'
      }
    ]
  },

  module2: {
    id: 2,
    title: "Who's Who & Org Structure",
    subtitle: "Nagarro & BCG org hierarchy, escalation paths, and roles",
    video: "videos/step2.mp4",
    passMark: 80,
    questions: [
      {
        id: "m2q1",
        type: "quiz",
        text: "Who is the primary team member for coordination and operational activities?",
        options: ["PCEO", "Chapter Lead", "PMO", "Delivery Manager"],
        correct: 2,
        explanation: "PMO is the primary team member for any coordination and operation activity. For growth or concerns, reach out to your respective OG."
      },
      {
        id: "m2q2",
        type: "quiz",
        text: "For any growth, concern, or escalation within Nagarro, you should reach out to your:",
        options: ["PMO", "PCEO", "OG (Offering Group)", "Squad Lead"],
        correct: 2,
        explanation: "For any growth or concern, reach out to your respective OG (Offering Group). PMO handles day-to-day coordination and operations."
      },
      {
        id: "m2q3",
        type: "quiz",
        text: "Who should add you to the BCG India GSD Teams channel post onboarding?",
        options: ["PMO", "OG", "Your PCEO", "HR"],
        correct: 2,
        explanation: "BCG India GSD is the team's channel for collaboration. Make sure you are added by your PCEO post onboarding, else reach out to ensure you receive regular updates."
      },
      {
        id: "m2q4",
        type: "quiz",
        text: "What should you do when there is a change in your supervisor, squad, or asset at the customer side?",
        options: [
          "Update your LinkedIn profile",
          "Send an email to BCG HR",
          "Communicate the change to your OG & PMO at Nagarro for corresponding tracking",
          "No action needed — it updates automatically"
        ],
        correct: 2,
        explanation: "Any change in your supervisor, squad, or asset at the customer side should be communicated to your OG & PMO at Nagarro side for corresponding changes and tracking."
      },
      {
        id: "m2q5",
        type: "quiz",
        text: "Which team channel should you check regularly for updates while working on a BCG laptop?",
        options: [
          "Personal mobile WhatsApp",
          "Nagarro Outlook & Teams configured on mobile devices",
          "BCG Slack only",
          "Weekly digest emails"
        ],
        correct: 1,
        explanation: "As most resources work on BCG laptops, it is suggested to use Nagarro Outlook & Teams configured on mobile devices, checking daily without fail."
      },
      {
        id: "m2s1",
        type: "scenario",
        label: "Scenario 1",
        text: "You have a VDI setup issue that is blocking your daily work. What is the correct approach?",
        options: [
          "Email BCG IT directly without informing anyone at Nagarro",
          "Raise an IT ticket via BCG service desk AND email the VDI contacts, keeping your PMO in loop",
          "Ask a colleague to share their credentials temporarily",
          "Wait for the issue to resolve on its own"
        ],
        correct: 1,
        explanation: "For VDI issues, raise a ticket via IT >> Software Installation in the service desk, email the designated VDI contacts (Yelisetty.KranthiKumar@bcg.com, Yadav.Yashpal@bcg.com), and keep your PMO in the loop."
      },
      {
        id: "m2s2",
        type: "scenario",
        label: "Scenario 2",
        text: "You've been on the project 2 months and want to discuss your career growth and next steps. Who is the right person to approach first?",
        options: [
          "Your PCEO at BCG",
          "BCG Chapter Lead",
          "Your OG (Offering Group) at Nagarro",
          "Your PMO"
        ],
        correct: 2,
        explanation: "For growth discussions, your OG (Offering Group) at Nagarro is the right person. PMO handles operational activities; OG handles career-level discussions. Continue to stay in touch with your OG at regular intervals."
      }
    ]
  },

  module3: {
    id: 3,
    title: "Ways of Working & Tools",
    subtitle: "Agile practices, Slack, Jira, timesheets, and communication norms",
    video: "videos/step3.mp4",
    passMark: 80,
    questions: [
      {
        id: "m3q1",
        type: "quiz",
        text: "BCG follows which agile model for project delivery?",
        options: ["Monthly sprints", "Bi-weekly sprints", "Weekly sprints", "Quarterly planning cycles"],
        correct: 2,
        explanation: "BCG follows an agile model comprising weekly sprints. Each team member is expected to work as a self-managed individual contributor."
      },
      {
        id: "m3q2",
        type: "quiz",
        text: "What is BCG's primary tool for communication and collaboration?",
        options: ["Microsoft Teams", "Email", "WhatsApp", "Slack"],
        correct: 3,
        explanation: "BCG uses Slack for communication & collaboration, with an expectation of complete transparency on status — not waiting for formal ceremonies."
      },
      {
        id: "m3q3",
        type: "quiz",
        text: "Where do Nagarro resources log their daily timesheets?",
        options: ["BCG project portal", "one.nagarro.com", "Ginger app", "SAP Concur"],
        correct: 1,
        explanation: "Each resource is expected to fill timesheets in https://one.nagarro.com/ on a daily basis against their respective assigned task."
      },
      {
        id: "m3q4",
        type: "quiz",
        text: "How many hours should a full-day timesheet entry show?",
        options: ["7 hours", "8 hours", "9 hours", "10 hours"],
        correct: 1,
        explanation: "For a full day, it should be straight 8 hours. Do not fill more than 8 hours of billable task for a single day."
      },
      {
        id: "m3q5",
        type: "quiz",
        text: "When should you fill your timesheet?",
        options: [
          "Weekly on Friday for the full week",
          "Every Monday for the previous week",
          "Daily",
          "Monthly by the last working day"
        ],
        correct: 2,
        explanation: "Timesheets should be filled on a daily basis. Not doing so can impact leave deductions. Also, do not fill timesheets in advance for next weeks or months — this will lead to rejection by the PMO."
      },
      {
        id: "m3q6",
        type: "quiz",
        text: "What task type should you log when working on client (BCG) billable activities?",
        options: ["Non-billable task", "Internal task", "Billable task", "Leave"],
        correct: 2,
        explanation: "When you work on the customer side, your effort should be logged in the Billable task. Non-billable tasks are for when you are working on non-client activities."
      },
      {
        id: "m3q7",
        type: "quiz",
        text: "What Ginger command is used to add a timesheet task?",
        options: [
          "#task --add",
          "#timesheet --addtask",
          "#ginger --timesheet",
          "#add --timesheet"
        ],
        correct: 1,
        explanation: "Use #timesheet --addtask in Ginger and hit enter to get started. You'll need your Work Package ID, Bill code, and Work Item name."
      },
      {
        id: "m3q8",
        type: "quiz",
        text: "What is mandatory in ALL video meetings?",
        options: [
          "Sharing your screen",
          "Turning on your video",
          "Using BCG email to join",
          "Recording the meeting"
        ],
        correct: 1,
        explanation: "It is mandatory to turn on your video in all meetings. There should be no excuses for keeping your camera off."
      },
      {
        id: "m3s1",
        type: "scenario",
        label: "Scenario 1",
        text: "It's the last week of the month and your PMO asks you to fill in the coming week's timesheets in advance to help close the month's billing. What do you do?",
        options: [
          "Fill it in advance as the PMO has requested it",
          "Politely decline — filling timesheets in advance is not allowed and leads to rejection",
          "Fill it and mark it as a pre-approved exception",
          "Escalate to your OG to approve this exception"
        ],
        correct: 1,
        explanation: "Do not fill timesheets in advance for next week(s) or month(s). Having this will result in rejection by the PMO. This rule applies even if requested by someone."
      },
      {
        id: "m3s2",
        type: "scenario",
        label: "Scenario 2",
        text: "During WFH, you have a personal emergency and will be unexpectedly unavailable for 2 hours mid-day. What is the right action?",
        options: [
          "Simply go offline — explain to your manager the next day",
          "Send a quick WhatsApp to one colleague",
          "Proactively communicate your unavailability to your project colleagues through the appropriate channel",
          "Apply for a half-day leave retroactively"
        ],
        correct: 2,
        explanation: "In case of unavailability during WFH due to any personal issue, ensure it is well communicated to your colleagues in the project to avoid miscommunication or missing important conversations/meetings."
      }
    ]
  },

  module4: {
    id: 4,
    title: "Compliance, Security & Asset Management",
    subtitle: "Data security, NDA obligations, BCG laptop rules, and compliance deadlines",
    video: "videos/step4.mp4",
    passMark: 80,
    questions: [
      {
        id: "m4q1",
        type: "quiz",
        text: "What happens if you miss a compliance training deadline (e.g., Security, Cultural, POSH)?",
        options: [
          "A formal warning email is sent",
          "Escalation and inactivation of critical business applications",
          "Salary deduction for that month",
          "No consequences the first time"
        ],
        correct: 1,
        explanation: "Any compliance training (Security, Cultural, Sexual Harassment etc.) in BCG and Nagarro should be completed within the due date. Inability to do so leads to escalation and inactivation of critical business applications, hampering daily deliverables."
      },
      {
        id: "m4q2",
        type: "quiz",
        text: "BCG project artifacts are strictly confidential. Which of the following is acceptable?",
        options: [
          "Copy them to your personal email for backup",
          "Store on a personal SharePoint drive",
          "Push to a personal GitHub repository",
          "None of the above — they must not be copied, transferred, or used for personal/public use"
        ],
        correct: 3,
        explanation: "BCG laptops are for official tasks and all project artefacts are strictly confidential. They should not be copied, transferred, or used for personal usage or public repositories (personal mail, SharePoint drive, GitHub, etc.). Any breach can lead to serious implications."
      },
      {
        id: "m4q3",
        type: "quiz",
        text: "For logical access to any application, environment, or server, what is required?",
        options: [
          "Verbal approval from your team lead",
          "Formal approval through the customer-defined process",
          "Self-registration in the system",
          "No approval needed for read-only access"
        ],
        correct: 1,
        explanation: "Any logical access to any application, environment, or server should be judicial and through formal approval. Any write/update/read/delete permission should be handled with due care, following the customer-defined process."
      },
      {
        id: "m4q4",
        type: "quiz",
        text: "When sending files via BCG mailbox, what method is preferred for security compliance?",
        options: [
          "Email attachments",
          "OneDrive link",
          "WeTransfer",
          "USB drive handover"
        ],
        correct: 1,
        explanation: "Using BCG mailbox recommends sending OneDrive links instead of attachments, due to security compliance. Follow this during daily communication."
      },
      {
        id: "m4q5",
        type: "quiz",
        text: "To keep your OS updated and avoid laptop replacement, what should you do?",
        options: [
          "Update only when IT sends a reminder",
          "Update the BCG laptop only — Nagarro laptop is self-managed",
          "Regularly connect to VPN and keep both BCG and Nagarro system windows updated",
          "Update once a month is sufficient"
        ],
        correct: 2,
        explanation: "Take due diligence to keep your systems (both BCG and Nagarro assets) Windows updated regularly and continue connecting VPN to avoid missing important security updates. Neglecting this can lead to laptop replacement after multiple reminders from IT teams."
      },
      {
        id: "m4q6",
        type: "quiz",
        text: "For using open-source software in a BCG project, what approval is required?",
        options: [
          "No approval needed for well-known open-source tools",
          "Approval from your OG at Nagarro",
          "Prior approval from the customer technical owner",
          "A public community review of the software"
        ],
        correct: 2,
        explanation: "For any open-source software used, take prior approval from the customer technical owner. This is important for both offshore and onshore projects, and is required by Nagarro Security/Legal team as a process."
      },
      {
        id: "m4q7",
        type: "quiz",
        text: "What must be done with sensitive data once its objective is fulfilled?",
        options: [
          "Archive it on a personal drive",
          "Keep it — it may be needed again",
          "Dispose it from all systems and inform stakeholders",
          "Delete only from the shared server"
        ],
        correct: 2,
        explanation: "In case sensitive information is necessary, take due care of managing it after prior approval. Once the objective of sensitive information is finished, dispose it from all systems and inform the stakeholders."
      },
      {
        id: "m4q8",
        type: "quiz",
        text: "What must you report to your PMO once you receive your BCG laptop?",
        options: [
          "The laptop delivery date",
          "The laptop serial number and Hostname/Computer Name",
          "A photo of the packaging",
          "Confirmation via Ginger"
        ],
        correct: 1,
        explanation: "Inform your PMO of the laptop serial number and Hostname/Computer Name once you receive the laptop. Also check the state of the asset (no breakage, functioning keyboard, etc.) and communicate any issues immediately."
      },
      {
        id: "m4s1",
        type: "scenario",
        label: "Scenario 1 – Gray Area",
        text: "You discover a critical production bug at 11 PM that requires access to a server you don't currently have credentials for. The fix is urgent. What is the correct course of action?",
        options: [
          "Find any means to access the server — a critical production bug justifies it",
          "Use a colleague's credentials temporarily with their verbal permission",
          "Request formal emergency access through proper channels, even for urgent issues",
          "Wait until morning — production bugs can wait"
        ],
        correct: 2,
        explanation: "Any logical access should be through formal approval. Even in urgent situations, circumventing the access approval process — including using others' credentials — is a serious security violation. Request emergency access through the proper channel and escalate urgency through your PMO."
      },
      {
        id: "m4s2",
        type: "scenario",
        label: "Scenario 2 – Gray Area",
        text: "A BCG stakeholder asks you to share project data with an external vendor via your personal email to speed things up. What do you do?",
        options: [
          "Do it immediately — a BCG stakeholder's request takes priority",
          "Politely decline and suggest using official, approved secure channels",
          "Forward from your BCG email instead of personal email",
          "Share the data but password-protect the file first"
        ],
        correct: 1,
        explanation: "Project artefacts are strictly confidential and must not be transferred via personal channels. Even if requested by a BCG stakeholder, politely decline and suggest using the official, secure method. Escalate internally if the stakeholder insists, as any breach can lead to serious implications."
      }
    ]
  },

  module5: {
    id: 5,
    title: "Leave, Reimbursements & Essentials",
    subtitle: "Leave approval chain, Ginger, SAP Concur, and Work Package IDs",
    video: "videos/step5.mp4",
    passMark: 80,
    questions: [
      {
        id: "m5q1",
        type: "quiz",
        text: "How do you access the Nagarro holiday calendar?",
        options: [
          "Nagarro HR portal",
          "Chat with Ginger (app) to get the calendar",
          "Ask your PMO to send it",
          "BCG Teams channel announcements"
        ],
        correct: 1,
        explanation: "Each employee is expected to adhere to the Nagarro holiday calendar. The calendar can be received by chatting with Ginger (the app)."
      },
      {
        id: "m5q2",
        type: "quiz",
        text: "If Nagarro has a holiday but BCG office is open and you are expected to work, what should you do?",
        options: [
          "Take the Nagarro holiday off",
          "Work from BCG office and log billable timesheet",
          "Work from Nagarro premises and log a non-billable timesheet",
          "Claim a comp-off automatically"
        ],
        correct: 2,
        explanation: "If there is a holiday in the client office and Nagarro office is working, they are expected to work out of Nagarro premises. In that case, timesheet should be filled with a non-billable task."
      },
      {
        id: "m5q3",
        type: "quiz",
        text: "For planned or unplanned leaves of 2 or fewer in a month, who must be informed via email?",
        options: [
          "OG only",
          "PCEO only",
          "PMO & PCEO",
          "PMO, PCEO & DM"
        ],
        correct: 2,
        explanation: "Any planned or unplanned leave should be informed to PMO & PCEO (when leaves are ≤2 for the month) via email on Nagarro mail IDs. Missing this communication will be considered disapproval."
      },
      {
        id: "m5q4",
        type: "quiz",
        text: "For leaves greater than 2 in a month, who additionally needs to be informed?",
        options: [
          "Only the PMO",
          "PMO & PCEO only",
          "PMO, PCEO & DM (Delivery Manager)",
          "The Delivery Manager only"
        ],
        correct: 2,
        explanation: "For leaves > 2 in a month, the DM (Delivery Manager) must also be included along with PMO and PCEO. Only post internal approval should the leave be communicated to the customer for approval."
      },
      {
        id: "m5q5",
        type: "quiz",
        text: "Which platform is used for meal reimbursements and Non-CTC expense claims?",
        options: [
          "Nagarro HR portal",
          "SAP Concur (concursolutions.com)",
          "Ginger app expense module",
          "BCG expense portal"
        ],
        correct: 1,
        explanation: "Claim your expenses for Non-CTC reimbursement via SAP Concur at https://www.concursolutions.com/. For reimbursement queries, raise a Ginger ticket under Expense Settlement >> Reimbursement queries."
      },
      {
        id: "m5q6",
        type: "quiz",
        text: "What is the default Work Package ID for the BCG India GSD project?",
        options: [
          "C100164800015158.1.1 (Career Development)",
          "C100164800010935.1.1 (BCG GSD India Other)",
          "C100164800012369.1.2 (BCG India GSD Default)",
          "C100164800010857.1.1 (BCG SAM)"
        ],
        correct: 2,
        explanation: "The default Work Package ID for BCG India GSD is C100164800012369.1.2. Other Work Package IDs exist for Career Development Project, BCG GSD India Other, and BCG SAM."
      },
      {
        id: "m5q7",
        type: "quiz",
        text: "What Ginger command lets you view all timesheets logged in the past 7 days?",
        options: [
          "#timesheet --view",
          "#timesheet --show",
          "#ginger --mytimesheets",
          "#show --timesheets"
        ],
        correct: 1,
        explanation: "Use #timesheet --show to view all timesheets logged by you in the past 7 days, via Ginger or directly in One ERP. Use #timesheet --delete to remove any incorrectly submitted timesheet."
      }
    ]
  },

  module6: {
    id: 6,
    title: "Action Checklist — Final Gate",
    subtitle: "Complete all actions to receive your Engagement Clearance Certificate",
    video: null,
    passMark: 100,
    checklist: [
      {
        id: "cl1",
        label: "NDA Signed & Submitted",
        description: "I have read the NDA shared by PMO, signed it, and returned the signed copy to my PMO."
      },
      {
        id: "cl2",
        label: "Background Verification Documents Submitted",
        description: "I have submitted all required background verification documents promptly to the verification team."
      },
      {
        id: "cl3",
        label: "Ginger App Set Up",
        description: "I have set up the Ginger app and verified it works for holiday calendar, timesheet commands, and ticket raising."
      },
      {
        id: "cl4",
        label: "Timesheet Task Added in one.nagarro.com",
        description: "I have added my timesheet task using #timesheet --addtask in Ginger and confirmed my Work Package ID with my PMO."
      },
      {
        id: "cl5",
        label: "BCG Laptop Serial Number Reported to PMO",
        description: "I have received my BCG laptop, checked its condition, and reported the serial number and Hostname/Computer Name to my PMO."
      },
      {
        id: "cl6",
        label: "Enrolled in All Compliance Trainings",
        description: "I have enrolled in all mandatory compliance trainings (Security, Cultural, POSH) in both BCG and Nagarro systems, and noted their due dates."
      },
      {
        id: "cl7",
        label: "Added to DG BCG GSD Distribution List",
        description: "I have confirmed that my PCEO has added me to the DG BCG GSD (bcg.gsd@nagarro.com) distribution list and the BCG India GSD Teams channel."
      }
    ]
  }
};

const RESOURCES = [
  { icon: "📋", title: "BCG Resource Sheet", desc: "Master sheet with all Nagarro resources on BCG engagement", link: "#" },
  { icon: "📅", title: "Holiday Calendar", desc: "Access via Ginger: type #holidays or chat with Ginger app", link: "#" },
  { icon: "📝", title: "NDA Document", desc: "Non-Disclosure Agreement — to be signed and returned to PMO", link: "#" },
  { icon: "⏱️", title: "Timesheet How-To", desc: "Step-by-step guide for one.nagarro.com timesheet submission", link: "#" },
  { icon: "💻", title: "VDI Setup Guide", desc: "Windows App Desktop Client + Zoom VDI Plugin installation", link: "#" },
  { icon: "🔑", title: "Work Package IDs", desc: "BCG India GSD default: C100164800012369.1.2", link: "#" },
  { icon: "💰", title: "SAP Concur Manual", desc: "User guide for Non-CTC reimbursement claims", link: "https://www.concursolutions.com/" },
  { icon: "📞", title: "IT Support Contacts", desc: "VDI: Yelisetty.KranthiKumar@bcg.com | Yadav.Yashpal@bcg.com", link: "#" },
  { icon: "🏢", title: "BCG Office Address", desc: "17th Floor, Building 10C, DLF CyberHub, Phase III, Gurgaon 122002", link: "#" },
  { icon: "📧", title: "Key Contacts", desc: "PMO, PCEO, DM contacts — check BCG India GSD Teams channel", link: "#" }
];
