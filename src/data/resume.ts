/**
 * RESUME CONTENT
 * ──────────────
 * All career content lives here as plain data. The page components just
 * loop over these arrays, so adding, removing, or reordering an entry is
 * a matter of editing this file — no component code required.
 *
 * Fields wrapped in [brackets] are placeholders. Search this file for
 * "[Add" to find everything that still needs real content.
 */

export type ExperienceEntry = {
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  /** Optional link, e.g. the company site. */
  href?: string;
};

export const experience: ExperienceEntry[] = [
  {
    company: "Backhaul Direct",
    role: "Systems Administrator",
    location: "Fishers, IN",
    start: "Jun 2026",
    end: "Current",
    bullets: [
      "Sole systems administrator supporting a medium-sized organization, owning Microsoft 365, Azure/Entra ID, Intune, networking, endpoint security, and enterprise IT infrastructure.",
      "Manage the full user account lifecycle and Group Policy Objects, and administer Azure, Entra ID, and Intune for identity management, device compliance, and endpoint policy deployment.",
      "Monitor Entra sign-in logs and audit IAM permission structures, developing least-privilege elevated-access roles to reduce unauthorized access risk and attack surface.",
      "Configure Microsoft Defender for Office 365 mail-filtering rules and Ubiquiti firewall policies to block malicious traffic and strengthen network perimeter security.",
      "Lead a company-wide Microsoft 365 licensing audit and the Microsoft Purview data archiving/retention program, improving compliance posture and reducing software costs.",
      "Single-handedly designed and deployed an enterprise Jira ticketing system — including domain verification, landing page, and Microsoft 365 integration — and authored IT security SOPs and policies.",
      "Independently developed and deployed a Jira-based IT ticketing system to streamline support requests, track incidents, and improve response times, enhancing overall IT service delivery.",
    ],
  },
  {
    company: "uBreakiFix",
    role: "Senior Technician",
    location: "Noblesville, IN",
    start: "Jun 2024",
    end: "Aug 2025",
    bullets: [
      "Diagnosed and repaired a wide range of consumer electronics, including smartphones, tablets, and laptops, ensuring high-quality service and customer satisfaction.",
      "Provided technical support and guidance to customers, educating them on device functionality and best practices for maintenance and security.",
      "Managed inventory and ordered replacement parts, maintaining accurate records and ensuring timely availability of necessary components.",
      "Trained and mentored junior technicians, fostering a collaborative work environment and promoting skill development within the team.",
      "Acted as the stand-in manager for several months due to staffing conflicts, overseeing daily operations and ensuring smooth workflow and customer service.",
    ],
  },
  {
    company: "MasTec",
    role: "Field Service Technician",
    location: "Indianapolis, IN",
    start: "Jan 2023",
    end: "Dec 2023",
    bullets: [
      "Installed and maintained fiber-optic and copper network infrastructure for commercial and residential clients, ensuring high-quality service delivery and customer satisfaction.",
      "Troubleshot and resolved complex network issues, collaborating with team members and clients to implement effective solutions and minimize downtime.",
      "Conducted site surveys and assessments to determine optimal installation strategies, adhering to safety protocols and industry standards.",
      "Provided technical support and guidance to clients, educating them on network functionality and best practices for maintaining their systems.",
    ],
  },
];

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Security Tools",
    items: ["Splunk", "Wireshark", "Nmap", "Nessus", "Snort", "Microsoft Defender"],
  },
  {
    label: "Cloud & IAM",
    items: ["AWS (CloudTrail, IAM, S3, EC2)", "Microsoft Azure", "Entra ID", "RBAC"],
  },
  {
    label: "Programming",
    items: ["Python", "Bash", "C++", "PowerShell"],
  },
  {
    label: "Operating Systems",
    items: ["Windows", "Linux", "macOS"],
  },
  {
    label: "Other",
    items: [
      "VirtualBox",
      "SIEM Log Analysis",
      "Incident Response",
      "Vulnerability Management",
      "NIST CSF",
      "MITRE ATT&CK",
      "Microsoft Suite",
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
};

export const certifications: Certification[] = [
  { name: "CySA+", issuer: "CompTIA" },
  { name: "PenTest+", issuer: "CompTIA" },
  { name: "Security+", issuer: "CompTIA" },
  { name: "Network+", issuer: "CompTIA" },
  { name: "Project+", issuer: "CompTIA" },
  { name: "A+", issuer: "CompTIA" },
  { name: "SSCP", issuer: "ISC2" },
  { name: "ITILv4 Foundation", issuer: "ITIL" },
  { name: "Linux Essentials", issuer: "LPI" },
];

export type Project = {
  title: string;
  date: string;
  description: string;
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "AWS IAM Hardening — Capstone",
    date: "Feb 2026 – Mar 2026",
    description:
      "Audited IAM policies across an AWS environment and implemented least-privilege RBAC controls, cutting unnecessary permissions by roughly 40% in line with NIST and AWS Well-Architected guidance.",
    tags: ["AWS", "IAM", "RBAC", "NIST"],
  },
  {
    title: "SOC Simulation Lab",
    date: "Apr 2026",
    description:
      "Built an AWS-integrated SOC environment with a Splunk SIEM, simulating brute-force, port-scan, and lateral-movement attacks and analyzing the resulting IOCs to develop detection rules.",
    tags: ["AWS", "Splunk", "VirtualBox", "SIEM"],
  },
  {
    title: "AWS Security Monitoring Lab",
    date: "Mar 2026",
    description:
      "Configured CloudTrail for comprehensive API and account activity logging, then validated alerting by simulating unauthorized IAM changes and privilege-escalation scenarios.",
    tags: ["AWS", "CloudTrail", "Monitoring"],
  },
];

export type EducationEntry = {
  degree: string;
  school: string;
  location: string;
  start: string;
  end: string;
  coursework: string[];
};

export const education: EducationEntry[] = [
  {
    degree: "B.S. Cybersecurity and Information Assurance",
    school: "Western Governors University",
    location: "Salt Lake City, UT",
    start: "Oct 2023",
    end: "Mar 2026",
    coursework: [
      "Managing Information Security",
      "Secure Network Design",
      "Incident Response",
      "Cloud Security",
      "Risk Management",
      "Digital Forensics",
      "Penetration Testing and Vulnerability Analysis",
      "Cyber Defense and Countermeasures",
      "Introduction to Cryptography",
      "Linux Foundations",
    ],
  },
];
