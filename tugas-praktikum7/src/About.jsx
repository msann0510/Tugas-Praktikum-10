import './About.css'

function About() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'UI/UX Design',
    'Figma',
    'Git & GitHub',
  ]

  return (
    <section id="tentang" className="card about">
      <div className="section-heading">
        <p className="eyebrow">Kenali lebih dekat</p>
        <h2>Tentang Saya</h2>
      </div>
      <div className="about-content">
        <div className="bio">
          <p>
            Saya mahasiswa Program Studi Sistem Informasi di Universitas Ahmad
            Dahlan dan berasal dari Ngawi, Jawa Timur. Saya tertarik pada
            perkembangan teknologi dan bagaimana teknologi bisa membantu
            menyelesaikan kebutuhan sehari-hari.
          </p>
          <p>
            Saya senang membuat halaman web yang rapi, mudah digunakan, dan
            responsif. Saat ini saya sedang memperdalam kemampuan front-end,
            desain antarmuka, serta mencoba berbagai hal baru melalui tugas dan
            proyek kecil.
          </p>
        </div>
        <div className="skills-box">
          <h3>Skills &amp; Tools</h3>
          <ul className="skills">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
