const certsList = ["AWS Solutions Architect Associate"];

function Certifications() {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      <ul>
        {certsList.map((cert, index) => (
          <li key={index}>{cert}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certifications;
