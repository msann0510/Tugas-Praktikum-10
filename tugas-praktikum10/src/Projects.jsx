import './Projects.css'

function Projects() {
  const projects = [
    {
      nama: 'Portal Manajemen Inventaris',
      kategori: 'Web App',
      deskripsi:
        'Dashboard sederhana untuk melihat stok barang masuk dan keluar serta ringkasan inventaris.',
      teknologi: 'React, CSS, JavaScript',
      selesai: true,
    },
    {
      nama: 'Katalog Toko Buku Digital',
      kategori: 'E-Commerce',
      deskripsi:
        'Rancangan katalog buku dengan kategori, informasi buku, dan tampilan yang menyesuaikan ukuran layar.',
      teknologi: 'HTML, Tailwind CSS, JavaScript',
      selesai: true,
    },
    {
      nama: 'Aplikasi Catatan & Target Harian',
      kategori: 'Produktivitas',
      deskripsi:
        'Aplikasi untuk menyusun prioritas belajar, menulis catatan, dan memantau progres harian.',
      teknologi: 'React, Vite',
      selesai: true,
    },
    {
      nama: 'Kalkulator Web',
      kategori: 'Praktikum',
      deskripsi:
        'Kalkulator sederhana yang mendukung operasi hitung dasar dengan antarmuka responsif.',
      teknologi: 'HTML, CSS, JavaScript',
      selesai: false,
    },
  ]

  return (
    <section id="proyek" className="card">
      <div className="section-heading">
        <p className="eyebrow">Karya dan latihan</p>
        <h2>Proyek Pilihan</h2>
      </div>
      <div className="projects">
        {projects.map((project) => (
          <article className="project" key={project.nama}>
            <div className="project-meta">
              <span className="project-category">{project.kategori}</span>
              <span className={project.selesai ? 'status-done' : 'status-progress'}>
                {project.selesai ? 'Selesai' : 'Dalam proses'}
              </span>
            </div>
            <h3 className="project-title">{project.nama}</h3>
            <p>{project.deskripsi}</p>
            <p className="project-tech">
              <strong>Teknologi:</strong> {project.teknologi}
            </p>
          </article>
        ))}
      </div>
      <p className="projects-note">
        Saya terus mengembangkan proyek-proyek ini sebagai latihan dan sarana
        untuk mempelajari teknologi baru.
      </p>
    </section>
  )
}

export default Projects
