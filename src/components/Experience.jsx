const jobs = [
  {
    id: 1,
    title: "Cybersecurity Engineer",
    company: "Cyberfield NET",
    period: "December 2023 – July 2024",
    duties: [
      "Developed and implemented advanced threat detection strategies, utilizing SIEM.",
      "Performed comprehensive vulnerability assessments and penetration testing to identify security weaknesses within the network, applications, and systems.",
      "Conducted regular security audits and compliance checks, producing detailed reports and recommendations to management for continuous improvement.",
    ],
  },
  {
    id: 2,
    title: "DevSecOps Intern",
    company: "SoftServe",
    period: "July 2024 – August 2024",
    duties: [
      "Developed an analog of ELB, load-balancer using NGINX and Apache.",
      "Developed and improved internal tools/scripts to automate repetitive tasks and enhance security measures.",
      "Automated configuration management and application deployment, ensuring environments were consistently set up across different stages.",
      "Worked on automating the CI/CD pipelines using tools like GitLab CI.",
      "Secured MariaDB server utilizing encrypting methods.",
    ],
  },
  {
    id: 3,
    title: "Cybersecurity Engineer",
    company: "UnderDefense",
    period: "August 2024 – Present",
    duties: [
      "Designed, deployed, and managed complex network infrastructures, ensuring optimal performance and security.",
      "Configured and troubleshot routers, switches, and firewalls from vendors including Cisco, Juniper, and pfSense.",
      "Performed as a top incident responder working as part of the MDR team.",
      "Configured and managed EDR and XDR tools like SentinelOne, CrowdStrike, Microsoft Defender, Elastic Defend, CortexXDR.",
      "Strengthened system security in Windows and Linux distributions in different business infrastructures.",
      "Monitored and analyzed logs and alerts from SIEM solutions like Splunk, Elastic, Sentinel, Gurucul, Qradar.",
      "Performed risk assessments and developed comprehensive risk mitigation plans.",
      "Identified vulnerabilities and provided actionable remediation plans to clients.",
      "Designed incident remediation plans for cloud infrastructure (AWS).",
    ],
  },
];

function JobItem({ title, company, period, duties }) {
  return (
    <article>
      <h3>
        {title} — {company}
      </h3>
      <p>{period}</p>
      <ul>
        {duties.map((duty, index) => (
          <li key={index}>{duty}</li>
        ))}
      </ul>
    </article>
  );
}

function Experience() {
  return (
    <section id="experience">
      <h2>Work Experience</h2>
      {jobs.map((job) => (
        <JobItem
          key={job.id}
          title={job.title}
          company={job.company}
          period={job.period}
          duties={job.duties}
        />
      ))}
    </section>
  );
}

export default Experience;
