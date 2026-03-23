const skillsList = [
  "Python, C, Bash (programming languages)",
  "Configuration and management of EDR/XDR and SIEM solutions",
  "English C1",
  "Securing an on-premise and hybrid infrastructure",
  "Incident responding and remediation",
  "AWS master",
  "Strong knowledge in secure networking",
  "Proficiency in Linux/Unix operating systems and command-line tools",
  "Docker, Kubernetes management, and configuration",
  "Remediation of security issues using different operating systems",
  "Detection rules fine-tuning and engineering",
  "Git, Gitlab, CI/CD pipelines, n8n",
  "Excellent communication and organisational skills to work effectively alone and as part of a team",
];

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul>
        {skillsList.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
